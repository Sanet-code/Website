from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
import stripe
import requests
from .models import Payment
from orders.models import Order

# Initialize Stripe
stripe.api_key = settings.STRIPE_SECRET_KEY


class CreateStripeCheckoutSession(APIView):
    """
    Create Stripe Checkout Session
    POST /api/payments/stripe/create-checkout-session/
    """
    def post(self, request):
        try:
            cart = request.data.get('cart', {})
            order_id = request.data.get('order_id')
            
            # Calculate total
            line_items = []
            for item_id, item in cart.items():
                line_items.append({
                    'price_data': {
                        'currency': 'usd',
                        'product_data': {
                            'name': item['title'],
                        },
                        'unit_amount': int(float(item['price']) * 100),  # Convert to cents
                    },
                    'quantity': item['quantity'],
                })
            
            # Create Stripe session
            session = stripe.checkout.Session.create(
                payment_method_types=['card'],
                line_items=line_items,
                mode='payment',
                success_url=request.data.get('success_url', 'http://localhost:8080/success.html'),
                cancel_url=request.data.get('cancel_url', 'http://localhost:8080/cancel.html'),
                metadata={'order_id': order_id} if order_id else {}
            )
            
            return Response({'session_id': session.id, 'url': session.url})
            
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )


class InitiateMobileMoneyPayment(APIView):
    """
    Initiate Mobile Money Payment (Flutterwave)
    POST /api/payments/mobile-money/initiate/
    """
    def post(self, request):
        try:
            phone_number = request.data.get('phone_number')
            amount = request.data.get('amount')
            network = request.data.get('network')  # 'mtn' or 'airtel'
            order_id = request.data.get('order_id')
            currency = request.data.get('currency', 'UGX')
            
            if not all([phone_number, amount, network, order_id]):
                return Response(
                    {'error': 'Missing required fields'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Get order
            try:
                order = Order.objects.get(order_id=order_id)
            except Order.DoesNotExist:
                return Response(
                    {'error': 'Order not found'},
                    status=status.HTTP_404_NOT_FOUND
                )
            
            # Flutterwave API endpoint
            url = "https://api.flutterwave.com/v3/charges?type=mobile_money_uganda"
            
            payload = {
                "tx_ref": f"order_{order_id}",
                "amount": str(amount),
                "currency": currency,
                "network": network.upper(),
                "email": order.email,
                "phone_number": phone_number,
                "fullname": order.full_name
            }
            
            headers = {
                "Authorization": f"Bearer {settings.FLUTTERWAVE_SECRET_KEY}",
                "Content-Type": "application/json"
            }
            
            # Make request to Flutterwave
            response = requests.post(url, json=payload, headers=headers)
            data = response.json()
            
            if data.get('status') == 'success':
                # Create payment record
                Payment.objects.create(
                    order=order,
                    payment_method=network,
                    transaction_id=data['data']['tx_ref'],
                    amount=amount,
                    currency=currency,
                    status='processing',
                    provider_response=data
                )
                
                return Response({
                    'status': 'success',
                    'message': 'Payment initiated. Check your phone to authorize.',
                    'transaction_id': data['data']['tx_ref']
                })
            else:
                return Response(
                    {'error': data.get('message', 'Payment initiation failed')},
                    status=status.HTTP_400_BAD_REQUEST
                )
                
        except Exception as e:
            return Response(
                {'error': str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )


class FlutterwaveWebhook(APIView):
    """
    Handle Flutterwave webhooks
    POST /api/payments/flutterwave-webhook/
    """
    def post(self, request):
        # Verify webhook signature
        signature = request.headers.get('verif-hash')
        
        if signature != settings.FLUTTERWAVE_SECRET_KEY:
            return Response(status=status.HTTP_401_UNAUTHORIZED)
        
        payload = request.data
        
        if payload.get('status') == 'successful':
            tx_ref = payload.get('txRef')
            
            # Update payment status
            try:
                payment = Payment.objects.get(transaction_id=tx_ref)
                payment.status = 'completed'
                payment.provider_response = payload
                payment.save()
                
                # Update order status
                order = payment.order
                order.status = 'paid'
                order.payment_id = tx_ref
                order.save()
                
            except Payment.DoesNotExist:
                pass
        
        return Response(status=status.HTTP_200_OK)


class PaymentConfigView(APIView):
    """
    Get payment configuration for frontend
    GET /api/payments/config/
    """
    def get(self, request):
        return Response({
            'stripe': {
                'publishableKey': settings.STRIPE_PUBLIC_KEY,
                'enabled': bool(settings.STRIPE_PUBLIC_KEY)
            },
            'paypal': {
                'clientId': settings.PAYPAL_CLIENT_ID,
                'enabled': bool(settings.PAYPAL_CLIENT_ID)
            },
            'mobileMoney': {
                'enabled': bool(settings.FLUTTERWAVE_PUBLIC_KEY),
                'supportedNetworks': ['mtn', 'airtel'],
                'currency': 'UGX'
            }
        })
