from rest_framework import serializers
from .models import Order, OrderItem
from products.serializers import ProductListSerializer


class OrderItemSerializer(serializers.ModelSerializer):
    subtotal = serializers.ReadOnlyField()
    product_details = ProductListSerializer(source='product', read_only=True)
    
    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'product_details', 'title', 'price', 'quantity', 'subtotal']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    order_id = serializers.UUIDField(read_only=True)
    
    class Meta:
        model = Order
        fields = [
            'id', 'order_id', 'email', 'phone', 'full_name',
            'address_line1', 'address_line2', 'city', 'postal_code', 'country',
            'total', 'status', 'payment_method', 'payment_id',
            'items', 'created_at', 'updated_at'
        ]
        read_only_fields = ['order_id', 'status', 'created_at', 'updated_at']


class OrderCreateSerializer(serializers.ModelSerializer):
    items = serializers.ListField(write_only=True)
    
    class Meta:
        model = Order
        fields = [
            'email', 'phone', 'full_name',
            'address_line1', 'address_line2', 'city', 'postal_code', 'country',
            'total', 'payment_method', 'items'
        ]
    
    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = Order.objects.create(**validated_data)
        
        for item_data in items_data:
            OrderItem.objects.create(
                order=order,
                product_id=item_data['product_id'],
                title=item_data['title'],
                price=item_data['price'],
                quantity=item_data['quantity']
            )
        
        return order
