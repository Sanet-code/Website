from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Order
from .serializers import OrderSerializer, OrderCreateSerializer


class OrderViewSet(viewsets.ModelViewSet):
    """
    API endpoint for orders
    POST /api/orders/ - Create new order
    GET /api/orders/{order_id}/ - Get order details
    """
    queryset = Order.objects.all()
    lookup_field = 'order_id'
    
    def get_serializer_class(self):
        if self.action == 'create':
            return OrderCreateSerializer
        return OrderSerializer
    
    @action(detail=True, methods=['post'])
    def confirm_payment(self, request, order_id=None):
        """Confirm payment for an order"""
        order = self.get_object()
        payment_id = request.data.get('payment_id')
        
        if payment_id:
            order.payment_id = payment_id
            order.status = 'paid'
            order.save()
            
            serializer = self.get_serializer(order)
            return Response(serializer.data)
        
        return Response(
            {'error': 'Payment ID is required'},
            status=status.HTTP_400_BAD_REQUEST
        )
