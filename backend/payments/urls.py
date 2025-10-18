from django.urls import path
from .views import (
    CreateStripeCheckoutSession,
    InitiateMobileMoneyPayment,
    FlutterwaveWebhook,
    PaymentConfigView
)

urlpatterns = [
    path('config/', PaymentConfigView.as_view(), name='payment-config'),
    path('stripe/create-checkout-session/', CreateStripeCheckoutSession.as_view(), name='stripe-checkout'),
    path('mobile-money/initiate/', InitiateMobileMoneyPayment.as_view(), name='mobile-money-initiate'),
    path('flutterwave-webhook/', FlutterwaveWebhook.as_view(), name='flutterwave-webhook'),
]
