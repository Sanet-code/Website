# Payment Integration Setup Guide

This e-commerce site supports multiple payment methods: **Stripe** and **PayPal**.

## Features

- ✅ **Stripe Checkout** - Card payments, Apple Pay, Google Pay
- ✅ **PayPal** - PayPal balance, credit cards, debit cards
- ✅ **Mobile Money** - MTN Mobile Money & Airtel Money (Africa)
- ✅ **Buy Now** - Quick checkout for single products
- ✅ **Shopping Cart** - Traditional cart with multiple items
- ✅ **Demo Mode** - Test without real payment processors

---

## Current Status

**The site is currently in DEMO mode** with sandbox/test credentials. Follow the steps below to enable real payments.

---

## 🔷 Stripe Setup

### Step 1: Create a Stripe Account
1. Go to [stripe.com](https://stripe.com) and sign up
2. Complete account verification

### Step 2: Get Your API Keys
1. Log in to [Stripe Dashboard](https://dashboard.stripe.com)
2. Go to **Developers** → **API Keys**
3. Copy your **Publishable key** (starts with `pk_live_` or `pk_test_`)

### Step 3: Configure Your Site
Open `public/js/main.js` and update the payment configuration:

```javascript
var PAYMENT_CONFIG = {
    stripe: {
        publishableKey: 'pk_live_YOUR_ACTUAL_KEY_HERE', // Replace with your key
        enabled: true
    },
    // ... rest of config
};
```

### Step 4: Create Server Endpoint (Required for Production)

Stripe requires a server-side component for security. You need to:

1. **Create a backend server** (Node.js, Python, PHP, etc.)
2. **Install Stripe SDK** on your server
3. **Create a checkout session endpoint**

Example with Node.js + Express:

```javascript
// server.js
const express = require('express');
const stripe = require('stripe')('sk_live_YOUR_SECRET_KEY');
const app = express();

app.use(express.json());

app.post('/create-checkout-session', async (req, res) => {
  const { cart } = req.body;
  
  // Convert cart to Stripe line items
  const lineItems = Object.values(cart).map(item => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.title,
      },
      unit_amount: Math.round(item.price * 100), // Stripe uses cents
    },
    quantity: item.quantity,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: lineItems,
    mode: 'payment',
    success_url: 'https://yoursite.com/success.html',
    cancel_url: 'https://yoursite.com/cancel.html',
  });

  res.json({ id: session.id });
});

app.listen(3000);
```

### Step 5: Update Client-Side Code

Update the `handleStripeCheckout` function in `main.js`:

```javascript
function handleStripeCheckout() {
    var cart = getCart();
    if (Object.keys(cart).length === 0) {
        alert('Your cart is empty.');
        return;
    }

    loadStripe(function () {
        fetch('/create-checkout-session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cart: cart })
        })
        .then(function(response) { return response.json(); })
        .then(function(session) {
            return stripeInstance.redirectToCheckout({ sessionId: session.id });
        })
        .then(function(result) {
            if (result.error) alert(result.error.message);
        });
    });
}
```

---

## 💙 PayPal Setup

### Step 1: Create a PayPal Business Account
1. Go to [paypal.com/businessaccount](https://www.paypal.com/businessaccount)
2. Sign up for a business account

### Step 2: Get Your Client ID
1. Log in to [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/)
2. Go to **Apps & Credentials**
3. Create an app or select existing app
4. Copy your **Client ID** from the Live section

### Step 3: Configure Your Site
Open `public/js/main.js` and update:

```javascript
var PAYMENT_CONFIG = {
    // ... stripe config
    paypal: {
        clientId: 'YOUR_PAYPAL_CLIENT_ID_HERE', // Replace 'sb' with your client ID
        enabled: true,
        currency: 'USD'
    }
};
```

### Step 4: Test Your Integration
PayPal works client-side, so no server is required for basic integration! Just update the client ID and it will work.

---

## 📱 Mobile Money Setup (MTN & Airtel)

Mobile Money is popular in African countries like Uganda, Ghana, Kenya, etc. This integration uses **Flutterwave** or **Paystack** to process mobile money payments.

### Step 1: Choose Your Payment Provider

#### Option A: Flutterwave (Recommended)
- Supports: Uganda, Ghana, Kenya, Nigeria, Rwanda, Tanzania, Zambia
- Go to [flutterwave.com](https://flutterwave.com) and create an account

#### Option B: Paystack
- Supports: Nigeria, Ghana, South Africa, Kenya
- Go to [paystack.com](https://paystack.com) and create an account

### Step 2: Get Your API Keys

**For Flutterwave:**
1. Log in to [Flutterwave Dashboard](https://dashboard.flutterwave.com)
2. Go to **Settings** → **API Keys**
3. Copy your **Public Key** (starts with `FLWPUBK_`)

**For Paystack:**
1. Log in to [Paystack Dashboard](https://dashboard.paystack.com)
2. Go to **Settings** → **API Keys & Webhooks**
3. Copy your **Public Key** (starts with `pk_`)

### Step 3: Configure Your Site

Open `public/js/main.js` and update the mobile money configuration:

```javascript
var PAYMENT_CONFIG = {
    // ... other config
    mobileMoney: {
        provider: 'flutterwave', // or 'paystack'
        publicKey: 'FLWPUBK_YOUR_ACTUAL_KEY_HERE', // Replace with your key
        enabled: true,
        supportedNetworks: ['mtn', 'airtel'],
        currency: 'UGX' // UGX=Uganda, GHS=Ghana, KES=Kenya, NGN=Nigeria
    }
};
```

### Step 4: Create Server Endpoint (Required)

Mobile money requires server-side processing for security. Create a backend endpoint:

#### Example with Node.js + Flutterwave:

```javascript
// server.js
const express = require('express');
const Flutterwave = require('flutterwave-node-v3');
const app = express();

const flw = new Flutterwave(
    process.env.FLW_PUBLIC_KEY,
    process.env.FLW_SECRET_KEY
);

app.use(express.json());

app.post('/initiate-mobile-money', async (req, res) => {
    const { cart, phoneNumber, network, currency } = req.body;
    
    // Calculate total
    const amount = Object.values(cart).reduce(
        (sum, item) => sum + (item.price * item.quantity), 0
    );
    
    try {
        const payload = {
            tx_ref: 'order_' + Date.now(),
            amount: amount,
            currency: currency || 'UGX',
            email: 'customer@example.com',
            phone_number: phoneNumber,
            fullname: 'Customer Name',
            redirect_url: 'https://yoursite.com/payment-success'
        };
        
        // For MTN
        if (network === 'mtn') {
            const response = await flw.MobileMoney.uganda({ 
                ...payload,
                network: 'MTN'
            });
            res.json(response);
        }
        // For Airtel
        else if (network === 'airtel') {
            const response = await flw.MobileMoney.uganda({ 
                ...payload,
                network: 'Airtel'
            });
            res.json(response);
        }
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// Webhook to handle payment confirmation
app.post('/flutterwave-webhook', (req, res) => {
    const signature = req.headers['verif-hash'];
    if (signature !== process.env.FLW_SECRET_HASH) {
        return res.status(401).end();
    }
    
    const payload = req.body;
    if (payload.status === 'successful') {
        // Payment successful - complete the order
        console.log('Payment successful:', payload);
    }
    res.status(200).end();
});

app.listen(3000);
```

### Step 5: Install Dependencies

```bash
npm install flutterwave-node-v3
# or for Paystack:
# npm install paystack
```

### Step 6: Update Client-Side Code

The mobile money buttons are already configured in `main.js`. Just update the fetch endpoint:

```javascript
function handleMobileMoneyPayment(network) {
    // ... existing code ...
    
    fetch('/initiate-mobile-money', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            cart: cart,
            phoneNumber: phoneNumber,
            network: network,
            currency: PAYMENT_CONFIG.mobileMoney.currency
        })
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
        if (data.status === 'success') {
            alert('Payment initiated! Check your phone to authorize.');
            // Customer receives push notification on their phone
        } else {
            alert('Payment failed: ' + data.message);
        }
    });
}
```

### Supported Countries & Currencies

| Country  | Currency | MTN | Airtel |
|----------|----------|-----|--------|
| Uganda   | UGX      | ✅  | ✅     |
| Ghana    | GHS      | ✅  | ✅     |
| Kenya    | KES      | ✅  | ✅     |
| Nigeria  | NGN      | ❌  | ✅     |
| Rwanda   | RWF      | ✅  | ✅     |
| Tanzania | TZS      | ❌  | ✅     |
| Zambia   | ZMW      | ✅  | ✅     |

### How Mobile Money Works

1. **Customer clicks** MTN or Airtel button
2. **Enters phone number** in the prompt
3. **Server initiates payment** via Flutterwave/Paystack
4. **Customer receives push** notification on their phone
5. **Customer authorizes** payment by entering PIN
6. **Webhook confirms** payment to your server
7. **Order completed** automatically

---

## 🧪 Testing

### Test Mode
- **Stripe**: Use test keys (`pk_test_...`) and [test card numbers](https://stripe.com/docs/testing)
  - Card: `4242 4242 4242 4242`
  - Expiry: Any future date
  - CVC: Any 3 digits
  
- **PayPal**: Use sandbox mode with sandbox account credentials

### Demo Mode
The site includes a "Demo Checkout" button that simulates a purchase without processing actual payments.

---

## 🔒 Security Best Practices

1. **Never commit real API keys** to version control
2. **Use environment variables** for sensitive data
3. **Enable Stripe webhooks** to handle payment confirmations
4. **Validate all amounts server-side**
5. **Use HTTPS** in production
6. **Keep API keys secure** - never expose secret keys to the client

---

## 🎨 Customization

### Disable a Payment Method
Set `enabled: false` in the payment config:

```javascript
var PAYMENT_CONFIG = {
    stripe: {
        publishableKey: 'pk_test_...',
        enabled: false  // Disables Stripe
    },
    paypal: {
        clientId: 'sb',
        enabled: true   // PayPal still works
    },
    mobileMoney: {
        provider: 'flutterwave',
        publicKey: 'FLWPUBK_...',
        enabled: false  // Disables Mobile Money
    }
};
```

### Change Currency
Update the PayPal currency:

```javascript
paypal: {
    clientId: 'sb',
    enabled: true,
    currency: 'EUR'  // Change to EUR, GBP, etc.
}
```

---

## 📞 Support

- **Stripe**: [stripe.com/docs](https://stripe.com/docs)
- **PayPal**: [developer.paypal.com/docs](https://developer.paypal.com/docs)

---

## ✅ Quick Checklist

### Card & Online Payments
- [ ] Created Stripe account and got publishable key
- [ ] Created PayPal business account and got client ID
- [ ] Updated payment config in `main.js`
- [ ] Created server endpoint for Stripe (if using production)

### Mobile Money (Optional)
- [ ] Created Flutterwave or Paystack account
- [ ] Got API keys (public and secret)
- [ ] Updated mobile money config in `main.js`
- [ ] Created server endpoint for mobile money processing
- [ ] Set up webhook endpoint for payment confirmation
- [ ] Tested with your mobile number

### Production Deployment
- [ ] Tested all payments with test credentials
- [ ] Switched to live credentials for production
- [ ] Enabled HTTPS on your website
- [ ] Set up success/cancel pages
- [ ] Configured webhook URLs in payment provider dashboards
