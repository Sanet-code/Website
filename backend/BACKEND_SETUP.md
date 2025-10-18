# Django Backend Setup Guide

## Overview
This Django REST API backend provides:
- Product management with categories and gender filtering
- Order processing and tracking
- Multiple payment methods (Stripe, PayPal, Mobile Money)
- Admin panel for managing products and orders

---

## Prerequisites

- Python 3.8 or higher
- pip (Python package installer)
- Virtual environment (recommended)

---

## Installation Steps

### 1. Create and Activate Virtual Environment

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` with your actual keys:
```env
SECRET_KEY=your-django-secret-key
DEBUG=True
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
PAYPAL_CLIENT_ID=...
FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-...
FLUTTERWAVE_SECRET_KEY=FLWSECK_TEST-...
```

### 4. Run Database Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Create Superuser (Admin Account)

```bash
python manage.py createsuperuser
```

Follow the prompts to create your admin account.

### 6. Load Sample Data (Optional)

```bash
python manage.py loaddata sample_products.json
```

### 7. Run Development Server

```bash
python manage.py runserver
```

The API will be available at: `http://localhost:8000`

---

## API Endpoints

### Products

- `GET /api/products/` - List all products
- `GET /api/products/{id}/` - Get product details
- `GET /api/products/by-gender/?gender=Men` - Filter by gender
- `GET /api/products/featured/` - Get featured products
- `GET /api/products/categories/` - List all categories

### Orders

- `POST /api/orders/` - Create new order
- `GET /api/orders/{order_id}/` - Get order details
- `POST /api/orders/{order_id}/confirm_payment/` - Confirm payment

### Payments

- `GET /api/payments/config/` - Get payment configuration
- `POST /api/payments/stripe/create-checkout-session/` - Create Stripe session
- `POST /api/payments/mobile-money/initiate/` - Initiate mobile money payment
- `POST /api/payments/flutterwave-webhook/` - Webhook endpoint

---

## Admin Panel

Access the admin panel at: `http://localhost:8000/admin`

Log in with the superuser credentials you created.

### Managing Products

1. Go to **Products** → **Products**
2. Click **Add Product** to create new products
3. Fill in:
   - Title
   - Description
   - Price
   - Gender (Men/Women/Unisex)
   - Category
   - Stock quantity
   - Upload image
4. Save the product

### Managing Orders

1. Go to **Orders** → **Orders**
2. View all orders with their status
3. Click on an order to see details and update status

---

## Database Schema

### Product Model
- `title` - Product name
- `slug` - URL-friendly identifier
- `description` - Product description
- `price` - Decimal field
- `gender` - Men/Women/Unisex
- `category` - Foreign key to Category
- `image` - Image upload
- `stock` - Integer
- `is_active` - Boolean

### Order Model
- `order_id` - UUID
- `email`, `phone`, `full_name` - Customer info
- `address_line1/2`, `city`, `postal_code`, `country` - Shipping
- `total` - Order total
- `status` - pending/paid/shipped/etc.
- `payment_method` - stripe/paypal/mtn/airtel

### OrderItem Model
- `order` - Foreign key to Order
- `product` - Foreign key to Product
- `title`, `price`, `quantity` - Item details

---

## Testing the API

### Using cURL

```bash
# Get all products
curl http://localhost:8000/api/products/

# Get men's products
curl http://localhost:8000/api/products/by-gender/?gender=Men

# Get payment config
curl http://localhost:8000/api/payments/config/
```

### Using Postman

Import these endpoints into Postman for testing.

---

## Production Deployment

### 1. Update Settings

- Set `DEBUG=False`
- Add your domain to `ALLOWED_HOSTS`
- Use PostgreSQL instead of SQLite
- Set secure `SECRET_KEY`
- Configure static files with WhiteNoise or S3

### 2. Collect Static Files

```bash
python manage.py collectstatic
```

### 3. Use Gunicorn

```bash
pip install gunicorn
gunicorn apex_attire.wsgi:application
```

### 4. Set Up HTTPS

Use Let's Encrypt with Nginx or Apache.

---

## Troubleshooting

### Import Error: No module named 'products'

Make sure all apps have `__init__.py` files and are in `INSTALLED_APPS`.

### CORS Issues

Update `CORS_ALLOWED_ORIGINS` in `settings.py` with your frontend URL.

### Payment Errors

Verify your API keys are correct in `.env` file.

### Database Locked (SQLite)

Use PostgreSQL for production or ensure no other processes are accessing the database.

---

## Next Steps

1. **Populate Products**: Add real products through admin panel
2. **Test Payments**: Use test API keys to test payment flows
3. **Connect Frontend**: Update frontend API URLs to point to Django backend
4. **Deploy**: Follow production deployment steps

---

## Support

For issues or questions:
- Check Django logs: Console output when running `runserver`
- Review API responses in browser DevTools
- Check Django admin for data verification
