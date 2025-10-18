# Django Backend Quick Start

## 🚀 Get Started in 5 Minutes

### Step 1: Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### Step 2: Create Environment File

```bash
# Copy the example file
copy .env.example .env

# Edit .env with your keys (optional for development)
```

### Step 3: Setup Database

```bash
# Create database tables
python manage.py migrate

# Create admin user
python manage.py createsuperuser
# Enter: username, email, password

# Load sample products
python manage.py populate_products
```

### Step 4: Run Server

```bash
python manage.py runserver
```

✅ Backend is now running at: **http://localhost:8000**

---

## 📊 Access Admin Panel

Go to: **http://localhost:8000/admin**

Login with your superuser credentials to:
- Manage products
- View orders
- Track payments

---

## 🔌 Test API Endpoints

Open browser or use curl:

```bash
# Get all products
http://localhost:8000/api/products/

# Get men's products
http://localhost:8000/api/products/by-gender/?gender=Men

# Get payment config
http://localhost:8000/api/payments/config/
```

---

## 🎨 Connect Frontend

1. Make sure Django backend is running (port 8000)
2. In another terminal, start frontend:
   ```bash
   npm start
   ```
3. Frontend will automatically connect to the API

---

## 📁 Project Structure

```
backend/
├── apex_attire/          # Django project settings
│   ├── settings.py       # Configuration
│   └── urls.py           # Main URL routing
├── products/             # Products app
│   ├── models.py         # Product & Category models
│   ├── views.py          # API endpoints
│   └── serializers.py    # JSON serialization
├── orders/               # Orders app
│   ├── models.py         # Order & OrderItem models
│   └── views.py          # Order API
├── payments/             # Payments app
│   ├── views.py          # Payment processing
│   └── models.py         # Payment records
├── manage.py             # Django management script
└── requirements.txt      # Python dependencies
```

---

## 🎯 Next Steps

1. **Add Products**: Use admin panel to add/edit products
2. **Upload Images**: Add product images through admin
3. **Test Payments**: Configure payment API keys in `.env`
4. **Customize**: Modify models/views as needed

---

## ❓ Common Issues

**"No module named 'django'"**
- Run: `pip install -r requirements.txt`

**"Table doesn't exist"**
- Run: `python manage.py migrate`

**"Port 8000 already in use"**
- Kill the process or run on different port: `python manage.py runserver 8001`

**CORS errors in browser**
- Ensure backend is running
- Frontend must be on port 8080 or update CORS_ALLOWED_ORIGINS in settings.py

---

## 📖 Full Documentation

- [Backend Setup](BACKEND_SETUP.md) - Detailed setup guide
- [API Integration](API_INTEGRATION.md) - Connect frontend to API
- [Payment Setup](../PAYMENT_SETUP.md) - Configure payment gateways
