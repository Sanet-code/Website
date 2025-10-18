# Fashion E-commerce Project

## Overview
This project is a responsive e-commerce website for a fashion brand specializing in office wear for men and women. The website is built using Bootstrap 5 for layout and styling, ensuring a modern and mobile-friendly design.

## Project Structure
```
apex-attire-ecommerce
├── backend/                 # Django REST API backend
│   ├── apex_attire/         # Django project settings
│   ├── products/            # Products app (models, API)
│   ├── orders/              # Orders app
│   ├── payments/            # Payments app (Stripe, PayPal, Mobile Money)
│   ├── manage.py            # Django management
│   └── requirements.txt     # Python dependencies
├── public/                  # Frontend static files
│   ├── index.html           # Main HTML file
│   ├── css/
│   │   └── styles.css       # Custom styles
│   ├── js/
│   │   └── main.js          # JavaScript functionality
│   └── assets/
│       └── products/        # Product images
├── src/                     # Component templates
├── package.json             # NPM configuration
├── DJANGO_QUICKSTART.md     # Django setup guide
└── README.md                # Project documentation
```

## Features
- **Modern Navigation Bar**: A clean and responsive navigation bar that includes links to different sections of the website and a shopping cart button.
- **Hero Section**: A visually appealing hero section with a full-width banner and a strong call-to-action to engage users.
- **Product Grid**: A grid layout showcasing products using Bootstrap cards, displaying images, titles, and prices.
- **Shopping Cart**: Full-featured cart with add/remove items, quantity adjustment, and persistent storage.
- **Multiple Payment Methods**: Integrated Stripe, PayPal, MTN Mobile Money, and Airtel Money.
- **Buy Now**: Quick checkout feature for immediate single-product purchases.
- **Footer**: A footer that contains links and contact information for customer inquiries.

## Setup Instructions

### Frontend Setup
1. Clone the repository to your local machine.
2. Navigate to the project directory.
3. Install the necessary dependencies using npm:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm start
   ```
5. Open your browser to view the website (live-server will auto-open).

### Backend Setup (Django API)
1. Navigate to backend directory:
   ```
   cd backend
   ```
2. Install Python dependencies:
   ```
   pip install -r requirements.txt
   ```
3. Run database migrations:
   ```
   python manage.py migrate
   ```
4. Create admin user:
   ```
   python manage.py createsuperuser
   ```
5. Populate sample products:
   ```
   python manage.py populate_products
   ```
6. Start Django server:
   ```
   python manage.py runserver
   ```

**Quick Start**: See [DJANGO_QUICKSTART.md](backend/DJANGO_QUICKSTART.md) for detailed steps.

## Payment Integration

The site includes multiple payment methods ready to use:

### 🔷 Stripe (Card Payments)
- Supports credit/debit cards, Apple Pay, Google Pay
- **Demo Mode Active**: Update `PAYMENT_CONFIG` in `public/js/main.js` with your Stripe publishable key
- See `PAYMENT_SETUP.md` for detailed instructions

### 💙 PayPal
- Supports PayPal balance and cards
- **Demo Mode Active**: Update `PAYMENT_CONFIG` in `public/js/main.js` with your PayPal client ID
- See `PAYMENT_SETUP.md` for detailed instructions

### 📱 Mobile Money (MTN & Airtel)
- Popular in African countries (Uganda, Ghana, Kenya, etc.)
- Requires Flutterwave or Paystack integration
- **Demo Mode Active**: Update `PAYMENT_CONFIG` with your Flutterwave/Paystack keys
- Requires server-side implementation
- See `PAYMENT_SETUP.md` for detailed instructions

### Quick Setup
1. Open `public/js/main.js`
2. Find the `PAYMENT_CONFIG` object (around line 539)
3. Replace the placeholder keys with your actual API keys
4. For Stripe and Mobile Money, you'll need a backend server (see `PAYMENT_SETUP.md`)
5. Mobile Money supports: MTN, Airtel (via Flutterwave or Paystack)

**For detailed payment setup instructions, see [PAYMENT_SETUP.md](PAYMENT_SETUP.md)**

## Technologies Used

### Frontend
- HTML5
- CSS (Bootstrap 5)
- JavaScript (ES5)
- Font Awesome 6.4 (Icons)
- Stripe.js SDK (Payment Processing)
- PayPal SDK (Payment Processing)
- NPM & live-server

### Backend
- Python 3.8+
- Django 4.2.7
- Django REST Framework
- SQLite (Development) / PostgreSQL (Production)
- Stripe API
- Flutterwave API (Mobile Money)
- CORS Headers

## Contribution
Feel free to contribute to this project by submitting issues or pull requests. Your feedback and suggestions are welcome!