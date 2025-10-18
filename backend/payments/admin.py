from django.contrib import admin
from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ['transaction_id', 'order', 'payment_method', 'amount', 'currency', 'status', 'created_at']
    list_filter = ['payment_method', 'status', 'currency', 'created_at']
    search_fields = ['transaction_id', 'order__order_id']
    readonly_fields = ['created_at', 'updated_at', 'provider_response']
    
    fieldsets = (
        ('Payment Information', {
            'fields': ('order', 'payment_method', 'transaction_id', 'amount', 'currency', 'status')
        }),
        ('Provider Response', {
            'fields': ('provider_response',),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
