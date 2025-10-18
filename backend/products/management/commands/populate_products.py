from django.core.management.base import BaseCommand
from products.models import Category, Product


class Command(BaseCommand):
    help = 'Populate database with sample products'

    def handle(self, *args, **kwargs):
        self.stdout.write('Creating categories...')
        
        # Create categories
        categories = {
            'Suits & Blazers': 'Men',
            'Shirts': 'Men',
            'Trousers': 'Men',
            'Accessories': 'Men',
            'Shoes': 'Men',
            'Dresses': 'Women',
            'Skirts': 'Women',
            'Women Blazers': 'Women',
            'Women Shoes': 'Women',
        }
        
        category_objects = {}
        for name, gender in categories.items():
            cat, created = Category.objects.get_or_create(
                name=name,
                gender=gender,
                defaults={'description': f'{gender}\'s {name}'}
            )
            category_objects[name] = cat
            if created:
                self.stdout.write(self.style.SUCCESS(f'Created category: {name}'))

        # Sample products data
        products_data = [
            # Men's Products
            {'title': 'Classic Men\'s Suit', 'category': 'Suits & Blazers', 'gender': 'Men', 'price': 299.99, 'description': 'Professional full suit with jacket and trousers'},
            {'title': 'Business Blazer', 'category': 'Suits & Blazers', 'gender': 'Men', 'price': 179.99, 'description': 'Elegant blazer for office wear'},
            {'title': 'Slim Fit Dress Shirt', 'category': 'Shirts', 'gender': 'Men', 'price': 49.99, 'description': 'Modern slim fit shirt'},
            {'title': 'Casual Polo Shirt', 'category': 'Shirts', 'gender': 'Men', 'price': 39.99, 'description': 'Comfortable polo for casual Fridays'},
            {'title': 'Tailored Trousers', 'category': 'Trousers', 'gender': 'Men', 'price': 69.99, 'description': 'Professional tailored pants'},
            {'title': 'Silk Necktie', 'category': 'Accessories', 'gender': 'Men', 'price': 24.99, 'description': 'Premium silk tie'},
            {'title': 'Leather Belt', 'category': 'Accessories', 'gender': 'Men', 'price': 29.99, 'description': 'Genuine leather belt'},
            {'title': 'Formal Oxford Shoes', 'category': 'Shoes', 'gender': 'Men', 'price': 99.99, 'description': 'Classic Oxford dress shoes'},
            
            # Women's Products
            {'title': 'Professional Office Dress', 'category': 'Dresses', 'gender': 'Women', 'price': 89.99, 'description': 'Elegant knee-length office dress'},
            {'title': 'Red Power Blazer', 'category': 'Women Blazers', 'gender': 'Women', 'price': 149.99, 'description': 'Bold red blazer for confidence'},
            {'title': 'Pencil Skirt', 'category': 'Skirts', 'gender': 'Women', 'price': 59.99, 'description': 'Classic professional skirt'},
            {'title': 'Women\'s Pump Heels', 'category': 'Women Shoes', 'gender': 'Women', 'price': 79.99, 'description': 'Comfortable office heels'},
            {'title': 'Business Casual Dress', 'category': 'Dresses', 'gender': 'Women', 'price': 79.99, 'description': 'Versatile office dress'},
            {'title': 'Women\'s Flat Shoes', 'category': 'Women Shoes', 'gender': 'Women', 'price': 69.99, 'description': 'Comfortable flat shoes'},
            {'title': 'Executive Blazer', 'category': 'Women Blazers', 'gender': 'Women', 'price': 139.99, 'description': 'Professional women\'s blazer'},
        ]

        self.stdout.write('Creating products...')
        created_count = 0
        
        for product_data in products_data:
            category_name = product_data.pop('category')
            product, created = Product.objects.get_or_create(
                title=product_data['title'],
                defaults={
                    **product_data,
                    'category': category_objects[category_name],
                    'stock': 50
                }
            )
            if created:
                created_count += 1
                self.stdout.write(self.style.SUCCESS(f'  Created: {product.title}'))

        self.stdout.write(self.style.SUCCESS(f'\nSuccessfully created {created_count} products'))
        self.stdout.write(self.style.SUCCESS(f'Total products in database: {Product.objects.count()}'))
