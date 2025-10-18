# Frontend API Integration Guide

## Overview
This guide explains how to connect your existing frontend to the Django backend API.

---

## API Base URL

**Development**: `http://localhost:8000/api/`

Update this in your frontend configuration:

```javascript
// In main.js or a config file
const API_BASE_URL = 'http://localhost:8000/api/';
```

---

## Updating Frontend to Use API

### 1. Fetch Products from API

Replace the hardcoded `PRODUCTS` array in `main.js` with API calls:

```javascript
// OLD: Hardcoded products
var PRODUCTS = IMAGE_FILES.map(function (f, idx) { ... });

// NEW: Fetch from API
var PRODUCTS = [];

function loadProducts() {
    fetch('http://localhost:8000/api/products/')
        .then(response => response.json())
        .then(data => {
            PRODUCTS = data.map(function(p) {
                return {
                    id: String(p.id),
                    slug: p.slug,
                    title: p.title,
                    price: p.price,
                    img: p.image_url || 'assets/products/default.jpg',
                    description: p.description,
                    gender: p.gender
                };
            });
            window.PRODUCTS = PRODUCTS;
            renderProducts();
        })
        .catch(error => console.error('Error loading products:', error));
}

// Call on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    // ... rest of your code
});
```

### 2. Filter Products by Gender (Using API)

```javascript
function loadProductsByGender(gender) {
    const url = gender === 'all' 
        ? 'http://localhost:8000/api/products/'
        : `http://localhost:8000/api/products/by-gender/?gender=${gender}`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            PRODUCTS = data.map(p => ({
                id: String(p.id),
                slug: p.slug,
                title: p.title,
                price: p.price,
                img: p.image_url || 'assets/products/default.jpg',
                description: p.description,
                gender: p.gender
            }));
            renderProducts();
        });
}
```

### 3. Create Order via API

```javascript
function createOrder(orderData) {
    fetch('http://localhost:8000/api/orders/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: orderData.email,
            phone: orderData.phone,
            full_name: orderData.fullName,
            address_line1: orderData.address,
            city: orderData.city,
            postal_code: orderData.postalCode,
            country: orderData.country,
            total: orderData.total,
            payment_method: orderData.paymentMethod,
            items: orderData.items // Array of {product_id, title, price, quantity}
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Order created:', data);
        return data.order_id;
    })
    .catch(error => console.error('Error creating order:', error));
}
```

### 4. Stripe Payment Integration

```javascript
function handleStripeCheckout() {
    var cart = getCart();
    if (Object.keys(cart).length === 0) {
        alert('Your cart is empty.');
        return;
    }
    
    // First create an order
    const orderData = {
        email: 'customer@example.com', // Get from form
        fullName: 'Customer Name',
        // ... other fields
        total: getCartTotalValue(),
        paymentMethod: 'stripe',
        items: Object.values(cart).map(item => ({
            product_id: item.id,
            title: item.title,
            price: item.price,
            quantity: item.quantity
        }))
    };
    
    // Create order and get Stripe session
    fetch('http://localhost:8000/api/payments/stripe/create-checkout-session/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            cart: cart,
            success_url: window.location.origin + '/success.html',
            cancel_url: window.location.origin + '/cancel.html'
        })
    })
    .then(response => response.json())
    .then(data => {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Payment initiation failed.');
    });
}
```

### 5. Mobile Money Integration

```javascript
function handleMobileMoneyPayment(network) {
    var cart = getCart();
    if (Object.keys(cart).length === 0) {
        alert('Your cart is empty.');
        return;
    }
    
    var phoneNumber = prompt('Enter your mobile number:');
    if (!phoneNumber) return;
    
    var total = getCartTotalValue();
    
    fetch('http://localhost:8000/api/payments/mobile-money/initiate/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            phone_number: phoneNumber,
            amount: total * 3700, // Convert USD to UGX
            network: network,
            order_id: 'temp-order-id', // Create order first in production
            currency: 'UGX'
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'success') {
            alert('Payment initiated! Check your phone to authorize.');
        } else {
            alert('Payment failed: ' + data.error);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Payment initiation failed.');
    });
}
```

### 6. Load Payment Configuration

```javascript
function loadPaymentConfig() {
    fetch('http://localhost:8000/api/payments/config/')
        .then(response => response.json())
        .then(config => {
            // Update frontend config
            PAYMENT_CONFIG.stripe.publishableKey = config.stripe.publishableKey;
            PAYMENT_CONFIG.stripe.enabled = config.stripe.enabled;
            PAYMENT_CONFIG.paypal.clientId = config.paypal.clientId;
            PAYMENT_CONFIG.mobileMoney = config.mobileMoney;
        });
}
```

---

## CORS Configuration

The backend is already configured to accept requests from:
- `http://localhost:8080`
- `http://127.0.0.1:8080`

If you use a different port, update `CORS_ALLOWED_ORIGINS` in `backend/apex_attire/settings.py`.

---

## Complete Integration Example

Here's a complete example of updating `main.js`:

```javascript
// API Configuration
const API_BASE_URL = 'http://localhost:8000/api/';

// Load products from API on page load
document.addEventListener('DOMContentLoaded', function() {
    loadProductsFromAPI();
    loadPaymentConfig();
    // ... rest of initialization
});

function loadProductsFromAPI() {
    fetch(API_BASE_URL + 'products/')
        .then(response => response.json())
        .then(data => {
            PRODUCTS = data.map(p => ({
                id: String(p.id),
                slug: p.slug,
                title: p.title,
                price: parseFloat(p.price),
                img: p.image_url || 'assets/products/default.jpg',
                description: p.description,
                gender: p.gender
            }));
            window.PRODUCTS = PRODUCTS;
            renderProducts();
        })
        .catch(error => {
            console.error('Error loading products:', error);
            // Fallback to existing hardcoded products if API fails
        });
}

function loadPaymentConfig() {
    fetch(API_BASE_URL + 'payments/config/')
        .then(response => response.json())
        .then(config => {
            if (config.stripe.enabled) {
                PAYMENT_CONFIG.stripe.publishableKey = config.stripe.publishableKey;
            }
            if (config.paypal.enabled) {
                PAYMENT_CONFIG.paypal.clientId = config.paypal.clientId;
            }
            if (config.mobileMoney.enabled) {
                PAYMENT_CONFIG.mobileMoney = config.mobileMoney;
            }
        })
        .catch(error => console.error('Error loading payment config:', error));
}
```

---

## Testing

1. **Start Django backend**:
   ```bash
   cd backend
   python manage.py runserver
   ```

2. **Start frontend** (in separate terminal):
   ```bash
   npm start
   ```

3. **Test API connection**:
   - Open browser DevTools → Network tab
   - Navigate to your site
   - Verify API calls to `localhost:8000`
   - Check for successful 200 responses

---

## Troubleshooting

### CORS Errors
- Ensure Django server is running
- Check `CORS_ALLOWED_ORIGINS` includes your frontend URL
- Clear browser cache

### Products Not Loading
- Verify products exist in Django admin
- Check console for error messages
- Test API directly: `http://localhost:8000/api/products/`

### Payment Failures
- Verify API keys in `.env` file
- Check Django console for errors
- Test payment endpoints with Postman first

---

## Production Deployment

When deploying to production:

1. **Update API_BASE_URL** to your production domain
2. **Enable HTTPS** for all API calls
3. **Update CORS settings** in Django
4. **Use environment variables** for configuration
5. **Implement proper error handling**

Example production config:
```javascript
const API_BASE_URL = 'https://api.apexattire.com/api/';
```
