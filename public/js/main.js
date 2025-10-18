// Inject component HTML into the page so the static `index.html` shows content
document.addEventListener('DOMContentLoaded', function () {
	var navbar = `
<nav class="navbar navbar-expand-lg navbar-light bg-light py-3">
	<div class="container-fluid px-4">
		<!-- Brand -->
		<a class="navbar-brand me-3" href="index.html">
			<span class="brand-apex">APEX</span>
			<span class="brand-attire">ATTIRE</span>
		</a>
		
		<!-- Search Box (always visible) -->
		<div class="search-container flex-grow-1 me-3" style="max-width: 500px;">
			<div class="search-bar">
				<input type="text" class="search-input" placeholder="Search products...">
				<button class="search-btn">
					<i class="fas fa-search"></i>
				</button>
			</div>
		</div>
		
		<!-- Cart Button (always visible) -->
		<button class="btn btn-outline-success me-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas" aria-controls="cartOffcanvas">
			<i class="fas fa-shopping-cart"></i> Cart <span id="cart-count" class="badge bg-danger ms-2">0</span>
		</button>
		
		<!-- Menu Toggler with Dropdown -->
		<div class="dropdown">
			<button class="navbar-toggler" type="button" data-bs-toggle="dropdown" aria-expanded="false">
				<span class="navbar-toggler-icon"></span>
			</button>
			
			<!-- Dropdown Menu -->
			<ul class="dropdown-menu dropdown-menu-end shadow-lg">
				<li><a class="dropdown-item" data-page="home" href="home.html"><i class="fas fa-home me-2"></i> Home</a></li>
				<li><hr class="dropdown-divider"></li>
				<li><a class="dropdown-item" data-page="products" href="products.html"><i class="fas fa-shopping-bag me-2"></i> Products</a></li>
				<li><hr class="dropdown-divider"></li>
				<li><a class="dropdown-item" data-page="about" href="about.html"><i class="fas fa-info-circle me-2"></i> About</a></li>
				<li><hr class="dropdown-divider"></li>
				<li><a class="dropdown-item" data-page="contact" href="contact.html"><i class="fas fa-envelope me-2"></i> Contact</a></li>
			</ul>
		</div>
	</div>
</nav>
`;

	var hero = `

<section class="hero-section">
    <div class="floating-elements">
        <div class="floating-element"></div>
        <div class="floating-element"></div>
        <div class="floating-element"></div>
        <div class="floating-element"></div>
    </div>

    <div class="hero-content">
        <div class="text-content">
            <h1>Elevate Your Professional Style</h1>
            <p>Discover our premium collection of office wear designed for the modern professional. From boardroom meetings to casual Fridays, we have the perfect attire for every workplace occasion.</p>
            <div class="cta-buttons">
                <a href="#" class="btn btn-primary">Shop Collection</a>
                <a href="#" class="btn btn-secondary">New Arrivals</a>
            </div>
        </div>

        <div class="image-content">
            <div class="product-showcase">
                <div class="product-image active">
                    <img src="assets/products/full-attire.JPG" alt="Professional Business Suit" onerror="this.src='assets/products/classic-blazer.JPG'">
                    <div class="product-info">
                        <h3>Executive Collection</h3>
                        <p>Premium tailored suits</p>
                    </div>
                </div>
                <div class="product-image next">
                    <img src="assets/products/casual-polo.JPG" alt="Business Casual Attire" onerror="this.src='assets/products/fit shirt.JPG'">
                    <div class="product-info">
                        <h3>Business Casual</h3>
                        <p>Comfort meets professionalism</p>
                    </div>
                </div>
                <div class="product-image prev">
                    <img src="assets/products/office-dress.JPG" alt="Professional Blouses" onerror="this.src='assets/products/Dress.JPG'">
                    <div class="product-info">
                        <h3>Women's Collection</h3>
                        <p>Elegant office wear</p>
                    </div>
                </div>
                <div class="navigation-dots">
                    <div class="dot active" data-index="0"></div>
                    <div class="dot" data-index="1"></div>
                    <div class="dot" data-index="2"></div>
                </div>
            </div>
        </div>
    </div>

    <div class="stats-bar">
            <div class="stat-item">
            <div class="stat-value">500+</div>
            <div class="stat-label">Office Styles</div>
        </div>
        <div class="stat-item">
            <div class="stat-value">98%</div>
            <div class="stat-label">Customer Satisfaction</div>
        </div>
        <div class="stat-item">
            <div class="stat-value">24h</div>
            <div class="stat-label">Express Delivery</div>
        </div>
        <div class="stat-item">
            <div class="stat-value">5★</div>
            <div class="stat-label">Rated Quality</div>
        </div>
    </div>
</section>

`;

	// Build PRODUCTS from actual files in public/assets/products
	var IMAGE_FILES = [
		"belt.JPG",
		"black-bow.JPG",
		"bow tie.JPG",
		"casual-polo.JPG",
		"classic-blazer.JPG",
		"coat1.JPG",
		"coatmen.JPG",
		"Dress.JPG",
		"Dress1.JPG",
		"fit shirt.JPG",
		"Flat shoe.JPG",
		"Formal-shoe.JPG",
		"full-attire.JPG",
		"men-coat.JPG",
		"menbelt.JPG",
		"mencoat.JPG",
		"mencoth.JPG",
		"menpant.JPG",
		"office-dress.JPG",
		"Pant.JPG",
		"Pant1.JPG",
		"Pencil-skirt.JPG",
		"Red-blazer2.JPG",
		"Red-blazzer.JPG",
		"red-dress.JPG",
		"shirt..JPG",
		"shirt.JPG",
		"shirts.JPG",
		"shoe.JPG",
		"shoe1.JPG",
		"shoe2.JPG",
		"silk-tie.JPG",
		"skinny-tie.JPG",
		"skirt..JPG",
		"skirt.JPG",
		"slim-fit-shirt.JPG",
		"tailered trouser.JPG",
		"tailored-trouser.JPG",
		"tie.JPG",
		"trouser..JPG",
		"trouser.JPG",
		"whiteshoe.JPG",
		"wine-red bow tie.JPG",
		"woal-coat.JPG",
		"women-blazer.JPG",
		"women-shoe.JPG",
		"women-shoe1.JPG",
		"wshoe.JPG"
	];

	function fileToTitle(name) {
		// remove extension
		var base = name.replace(/\.[^/.]+$/, '');
		// replace dots/multiple spaces/underscores with space
		base = base.replace(/\.+/g, ' ').replace(/[_-]+/g, ' ').trim();
		// collapse multiple spaces
		base = base.replace(/\s+/g, ' ');
		// Title case
		return base.split(' ').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ');
	}

	function slugify(name) {
		return name.replace(/\.[^/.]+$/, '').replace(/\s+/g, '-').replace(/[^a-zA-Z0-9\-]/g, '').toLowerCase();
	}

	function priceFor(name) {
		var n = name.toLowerCase();
		if (n.indexOf('coat') !== -1 || n.indexOf('blazer') !== -1) return 129.99;
		if (n.indexOf('shoe') !== -1) return 99.99;
		if (n.indexOf('dress') !== -1) return 89.99;
		if (n.indexOf('trouser') !== -1 || n.indexOf('pant') !== -1) return 69.99;
		if (n.indexOf('shirt') !== -1 || n.indexOf('polo') !== -1) return 49.99;
		if (n.indexOf('tie') !== -1 || n.indexOf('belt') !== -1) return 24.99;
		return 39.99;
	}

	function getGender(name) {
		var n = name.toLowerCase();
		// Women's keywords
		if (n.indexOf('women') !== -1 || n.indexOf('dress') !== -1 || n.indexOf('skirt') !== -1 || 
		    n.indexOf('pencil') !== -1 || n.indexOf('wshoe') !== -1 || n.indexOf('flat shoe') !== -1) {
			return 'Women';
		}
		// Men's keywords
		if (n.indexOf('men') !== -1 || n.indexOf('tie') !== -1 || n.indexOf('bow') !== -1 || 
		    n.indexOf('formal-shoe') !== -1 || n.indexOf('full-attire') !== -1) {
			return 'Men';
		}
		// Default based on other patterns
		if (n.indexOf('blazer') !== -1 && n.indexOf('red') !== -1) return 'Women';
		if (n.indexOf('coat') !== -1 && n.indexOf('woal') === -1) return 'Men';
		return 'Unisex';
	}

	var PRODUCTS = IMAGE_FILES.map(function (f, idx) {
		var title = fileToTitle(f);
		var gender = getGender(f);
		return {
			id: String(idx + 1),
			slug: slugify(f),
			title: title,
			price: priceFor(f),
			img: 'assets/products/' + f,
			description: 'Product: ' + title + '. Stylish and high quality.',
			gender: gender
		};
	});

	// expose products globally for product detail page
	window.PRODUCTS = PRODUCTS;

	function renderProducts() {
		var container = document.getElementById('product-grid');
		if (!container) return;
		
		// Group products by gender
		var menProducts = PRODUCTS.filter(function(p) { return p.gender === 'Men'; });
		var womenProducts = PRODUCTS.filter(function(p) { return p.gender === 'Women'; });
		var unisexProducts = PRODUCTS.filter(function(p) { return p.gender === 'Unisex'; });
		
		var html = '<div class="container mt-5">';
		html += '<h2 class="text-center mb-5">Our Products</h2>';
		
		// Category filter buttons
		html += '<div class="text-center mb-4">';
		html += '<div class="btn-group" role="group">';
		html += '<button class="btn btn-outline-primary active" onclick="filterProducts(\'all\')">All Products</button>';
		html += '<button class="btn btn-outline-primary" onclick="filterProducts(\'Men\')">Men\'s</button>';
		html += '<button class="btn btn-outline-primary" onclick="filterProducts(\'Women\')">Women\'s</button>';
		html += '<button class="btn btn-outline-primary" onclick="filterProducts(\'Unisex\')">Unisex</button>';
		html += '</div></div>';
		
		// Men's Section
		if (menProducts.length > 0) {
			html += '<div class="category-section" data-category="Men">';
			html += '<h3 class="text-start mb-3 mt-4"><i class="fas fa-male"></i> Men\'s Collection</h3>';
			html += '<div class="row">';
			menProducts.forEach(function (p) {
				html += renderProductCard(p);
			});
			html += '</div></div>';
		}
		
		// Women's Section
		if (womenProducts.length > 0) {
			html += '<div class="category-section" data-category="Women">';
			html += '<h3 class="text-start mb-3 mt-4"><i class="fas fa-female"></i> Women\'s Collection</h3>';
			html += '<div class="row">';
			womenProducts.forEach(function (p) {
				html += renderProductCard(p);
			});
			html += '</div></div>';
		}
		
		// Unisex Section
		if (unisexProducts.length > 0) {
			html += '<div class="category-section" data-category="Unisex">';
			html += '<h3 class="text-start mb-3 mt-4"><i class="fas fa-users"></i> Unisex Collection</h3>';
			html += '<div class="row">';
			unisexProducts.forEach(function (p) {
				html += renderProductCard(p);
			});
			html += '</div></div>';
		}
		
		html += '</div>';
		container.innerHTML = html;
	}
	
	function renderProductCard(p) {
		var html = '<div class="col-lg-4 col-md-6 mb-4 product-item" data-gender="' + p.gender + '">';
		html += '<div class="card h-100">';
		html += '<span class="badge bg-secondary position-absolute top-0 end-0 m-2">' + p.gender + '</span>';
		html += '<a href="product.html?id=' + p.id + '">';
		html += '<img src="' + p.img + '" loading="lazy" class="card-img-top" alt="' + p.title + '">';
		html += '</a>';
		html += '<div class="card-body d-flex flex-column">';
		html += '<h5 class="card-title">' + p.title + '</h5>';
		html += '<p class="card-text fs-4 fw-bold text-primary">' + '$' + Number(p.price).toFixed(2) + '</p>';
		html += '<div class="mt-auto">';
		html += '<button class="btn btn-primary add-to-cart w-100 mb-2" data-id="' + p.id + '" data-title="' + p.title + '" data-price="' + p.price + '">Add to Cart</button>';
		html += '<a class="btn btn-outline-secondary w-100" href="product.html?id=' + p.id + '">View Details</a>';
		html += '</div></div></div></div>';
		return html;
	}
	
	// Global filter function
	window.filterProducts = function(category) {
		// Update button states
		var buttons = document.querySelectorAll('.btn-group .btn');
		buttons.forEach(function(btn) { btn.classList.remove('active'); });
		event.target.classList.add('active');
		
		// Show/hide sections
		var sections = document.querySelectorAll('.category-section');
		if (category === 'all') {
			sections.forEach(function(section) { section.style.display = 'block'; });
		} else {
			sections.forEach(function(section) {
				if (section.getAttribute('data-category') === category) {
					section.style.display = 'block';
				} else {
					section.style.display = 'none';
				}
			});
		}
	};

	var footer = `
<footer class="footer">
    <div class="container">
        <!-- Main Footer Content -->
        <div class="row py-5">
            <!-- Brand & About -->
            <div class="col-lg-4 col-md-6 mb-4">
                <h3 class="footer-brand mb-3">
                    <span class="brand-apex-footer">APEX</span>
                    <span class="brand-attire-footer">ATTIRE</span>
                </h3>
                <p class="footer-text mb-3">Premium office wear crafted to make every workday feel exceptional. Redefining professional fashion for the modern workplace.</p>
                <div class="social-icons-footer mt-3">
                    <a href="#" class="social-icon-footer" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                    <a href="#" class="social-icon-footer" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                    <a href="#" class="social-icon-footer" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                    <a href="#" class="social-icon-footer" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                </div>
            </div>
            
            <!-- Quick Links -->
            <div class="col-lg-2 col-md-6 mb-4">
                <h6 class="footer-heading">Shop</h6>
                <ul class="footer-links">
                    <li><a href="products.html">All Products</a></li>
                    <li><a href="products.html?gender=Men">Men's Collection</a></li>
                    <li><a href="products.html?gender=Women">Women's Collection</a></li>
                    <li><a href="products.html">New Arrivals</a></li>
                    <li><a href="products.html">Best Sellers</a></li>
                </ul>
            </div>
            
            <!-- Company -->
            <div class="col-lg-2 col-md-6 mb-4">
                <h6 class="footer-heading">Company</h6>
                <ul class="footer-links">
                    <li><a href="about.html">About Us</a></li>
                    <li><a href="contact.html">Contact</a></li>
                    <li><a href="#">Careers</a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Store Locator</a></li>
                </ul>
            </div>
            
            <!-- Customer Service -->
            <div class="col-lg-4 col-md-6 mb-4">
                <h6 class="footer-heading">Contact Us</h6>
                <ul class="footer-contact">
                    <li>
                        <i class="fas fa-map-marker-alt"></i>
                        <span>Kampala, Uganda</span>
                    </li>
                    <li>
                        <i class="fas fa-phone"></i>
                        <a href="tel:+256763033659">+256 763 033 659</a>
                    </li>
                    <li>
                        <i class="fas fa-envelope"></i>
                        <a href="mailto:apexAttire@gmail.com">apexAttire@gmail.com</a>
                    </li>
                    <li>
                        <i class="fas fa-clock"></i>
                        <span>Mon-Sat: 9AM - 6PM</span>
                    </li>
                </ul>
            </div>
        </div>
        
        <!-- Newsletter Section -->
        <div class="footer-newsletter py-4">
            <div class="row align-items-center">
                <div class="col-lg-6 mb-3 mb-lg-0">
                    <h5 class="text-white mb-2"><i class="fas fa-envelope-open-text me-2"></i>Subscribe to Our Newsletter</h5>
                    <p class="footer-text mb-0">Get exclusive offers, style tips, and early access to new collections!</p>
                </div>
                <div class="col-lg-6">
                    <form class="newsletter-form">
                        <div class="input-group">
                            <input type="email" class="form-control" placeholder="Enter your email address" required>
                            <button class="btn btn-light" type="submit">
                                <i class="fas fa-paper-plane me-1"></i> Subscribe
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        
        <!-- Payment Methods & Bottom Bar -->
        <div class="footer-bottom py-4">
            <div class="row align-items-center">
                <div class="col-md-6 mb-3 mb-md-0">
                    <div class="payment-methods">
                        <span class="payment-label">We Accept:</span>
                        <i class="fab fa-cc-visa"></i>
                        <i class="fab fa-cc-mastercard"></i>
                        <i class="fab fa-cc-paypal"></i>
                        <i class="fas fa-mobile-alt" title="Mobile Money"></i>
                    </div>
                </div>
                <div class="col-md-6 text-md-end">
                    <div class="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <span class="separator">|</span>
                        <a href="#">Terms of Service</a>
                        <span class="separator">|</span>
                        <a href="#">Shipping & Returns</a>
                    </div>
                </div>
            </div>
            <div class="text-center mt-3">
                <p class="copyright mb-0">© 2025 APEX ATTIRE. All Rights Reserved. Designed with <i class="fas fa-heart text-danger"></i> for Professionals</p>
            </div>
        </div>
    </div>
</footer>
`;

		// Offcanvas cart markup (inserted into body)
		var cartOffcanvas = `
<div class="offcanvas offcanvas-end" tabindex="-1" id="cartOffcanvas" aria-labelledby="cartOffcanvasLabel">
	<div class="offcanvas-header">
		<h5 class="offcanvas-title" id="cartOffcanvasLabel">Shopping Cart</h5>
		<button type="button" class="btn-close text-reset" data-bs-dismiss="offcanvas" aria-label="Close"></button>
	</div>
	<div class="offcanvas-body">
		<div id="cart-items"></div>
		<div class="mt-3 d-flex justify-content-between align-items-center">
			<strong>Total:</strong>
			<div id="cart-total">$0.00</div>
		</div>
		<div class="mt-3">
				<h6 class="mb-3">Choose Payment Method:</h6>
				
				<!-- Mobile Money Options -->
				<div class="mb-3">
					<small class="text-muted d-block mb-2"><i class="fas fa-mobile-alt"></i> Mobile Money</small>
					<div class="d-grid gap-2">
						<button id="mtn-momo-btn" class="btn btn-warning text-white w-100">
							<i class="fas fa-phone"></i> MTN Mobile Money
						</button>
						<button id="airtel-money-btn" class="btn w-100" style="background-color: #E40521; color: white;">
							<i class="fas fa-phone"></i> Airtel Money
						</button>
					</div>
				</div>
				
				<hr>
				
				<!-- Card & Online Payment Options -->
				<div class="mb-3">
					<small class="text-muted d-block mb-2"><i class="fas fa-credit-card"></i> Card & Online Payment</small>
					<button id="stripe-checkout-btn" class="btn btn-primary w-100 mb-2">
						<i class="fab fa-cc-stripe"></i> Pay with Card (Stripe)
					</button>
					<!-- PayPal button will render here -->
					<div id="paypal-button-container" class="mt-2"></div>
				</div>
				
				<hr>
				<button id="checkout-btn" class="btn btn-outline-secondary w-100 mb-2">
					<small>Demo Checkout (No Payment)</small>
				</button>
		</div>
	</div>
</div>
`;

	var navEl = document.getElementById('navbar');
	var heroEl = document.getElementById('hero-section');
	var productsEl = document.getElementById('product-grid');
	var footerEl = document.getElementById('footer');

	if (navEl) navEl.innerHTML = navbar;
	// Set active link based on page attribute (pages set document.documentElement.dataset.currentPage)
	(function setActiveNav(){
		var current = document.documentElement.getAttribute('data-current-page') || '';
		var links = document.querySelectorAll('#navbar .nav-link');
		links.forEach(function(l){
			l.classList.remove('active');
			if (l.getAttribute('data-page') === current) l.classList.add('active');
		});
	})();
	if (heroEl) heroEl.innerHTML = hero;
	if (productsEl) renderProducts();
	if (footerEl) footerEl.innerHTML = footer;
	// append offcanvas to body so Bootstrap JS can find it
	document.body.insertAdjacentHTML('beforeend', cartOffcanvas);

	// Shopping cart logic
	var STORAGE_KEY = 'shoppingCart';

	function getCart() {
		try {
			return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
		} catch (e) {
			return {};
		}
	}

	function saveCart(cart) {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
		updateCartCount();
	}

	function addToCart(item) {
		var cart = getCart();
		if (cart[item.id]) {
			cart[item.id].quantity += 1;
		} else {
			cart[item.id] = {
				id: item.id,
				title: item.title,
				price: item.price,
				quantity: 1
			};
		}
		saveCart(cart);
	}

	function removeFromCart(id) {
		var cart = getCart();
		delete cart[id];
		saveCart(cart);
	}

	function updateQuantity(id, qty) {
		var cart = getCart();
		if (!cart[id]) return;
		cart[id].quantity = qty;
		if (cart[id].quantity <= 0) delete cart[id];
		saveCart(cart);
	}

	function updateCartCount() {
		var cart = getCart();
		var count = 0;
		Object.keys(cart).forEach(function (k) { count += cart[k].quantity; });
		var badge = document.getElementById('cart-count');
		if (badge) badge.textContent = count;
	}

	function formatPrice(n) {
		return '$' + Number(n).toFixed(2);
	}

	function renderCart() {
		var cart = getCart();
		var container = document.getElementById('cart-items');
		var totalEl = document.getElementById('cart-total');
		if (!container) return;
		container.innerHTML = '';
		var total = 0;
		var keys = Object.keys(cart);
		if (keys.length === 0) {
			container.innerHTML = '<p>Your cart is empty.</p>';
			totalEl.textContent = formatPrice(0);
			return;
		}
		var list = document.createElement('div');
		list.className = 'list-group';
		keys.forEach(function (k) {
			var item = cart[k];
			var itemTotal = item.price * item.quantity;
			total += itemTotal;

			var el = document.createElement('div');
			el.className = 'list-group-item d-flex justify-content-between align-items-center';
			el.innerHTML = `
				<div>
					<div class="fw-bold">${item.title}</div>
					<div class="text-muted">${formatPrice(item.price)} x ${item.quantity} = ${formatPrice(itemTotal)}</div>
				</div>
				<div class="text-end">
					<div class="btn-group btn-group-sm" role="group" aria-label="Quantity controls">
						<button class="btn btn-outline-secondary qty-decrease" data-id="${item.id}">-</button>
						<button class="btn btn-light" disabled>${item.quantity}</button>
						<button class="btn btn-outline-secondary qty-increase" data-id="${item.id}">+</button>
					</div>
					<div class="mt-2">
						<button class="btn btn-sm btn-danger remove-item" data-id="${item.id}">Remove</button>
					</div>
				</div>
			`;
			list.appendChild(el);
		});
		container.appendChild(list);
		if (totalEl) totalEl.textContent = formatPrice(total);
	}

	// Event delegation: add to cart buttons
	document.body.addEventListener('click', function (e) {
		var target = e.target;
		// Handle "Add to Cart" button
		if (target.classList.contains('add-to-cart') || target.closest('.add-to-cart')) {
			var btn = target.classList.contains('add-to-cart') ? target : target.closest('.add-to-cart');
			var id = btn.getAttribute('data-id');
			var title = btn.getAttribute('data-title');
			var price = parseFloat(btn.getAttribute('data-price')) || 0;
			addToCart({ id: id, title: title, price: price });
			// Optionally open the cart offcanvas when an item is added
			var offcanvasEl = document.getElementById('cartOffcanvas');
			if (offcanvasEl) {
				var offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
				offcanvas.show();
			}
			renderCart();
		}

		// Handle "Buy Now" button - add to cart and open checkout immediately
		if (target.classList.contains('buy-now-btn') || target.closest('.buy-now-btn')) {
			var buyBtn = target.classList.contains('buy-now-btn') ? target : target.closest('.buy-now-btn');
			var id = buyBtn.getAttribute('data-id');
			var title = buyBtn.getAttribute('data-title');
			var price = parseFloat(buyBtn.getAttribute('data-price')) || 0;
			
			// Clear cart and add only this item for immediate purchase
			localStorage.removeItem(STORAGE_KEY);
			addToCart({ id: id, title: title, price: price });
			
			// Open cart offcanvas for checkout
			var offcanvasEl = document.getElementById('cartOffcanvas');
			if (offcanvasEl) {
				var offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
				offcanvas.show();
			}
			renderCart();
		}

		if (target.classList.contains('qty-increase')) {
			var idInc = target.getAttribute('data-id');
			var cart = getCart();
			if (cart[idInc]) updateQuantity(idInc, cart[idInc].quantity + 1);
			renderCart();
		}

		if (target.classList.contains('qty-decrease')) {
			var idDec = target.getAttribute('data-id');
			var cart2 = getCart();
			if (cart2[idDec]) updateQuantity(idDec, cart2[idDec].quantity - 1);
			renderCart();
		}

		if (target.classList.contains('remove-item')) {
			var idRem = target.getAttribute('data-id');
			removeFromCart(idRem);
			renderCart();
		}
	});

	// Checkout button
	document.body.addEventListener('click', function (e) {
		if (e.target && e.target.id === 'checkout-btn') {
			var cart = getCart();
			var keys = Object.keys(cart);
			if (keys.length === 0) {
				alert('Your cart is empty.');
				return;
			}
			// For now, just clear the cart and show a message.
			// In a real app, you'd send cart data to a server.
			localStorage.removeItem(STORAGE_KEY);
			updateCartCount();
			renderCart();
			alert('Thank you for your purchase! (demo)');
			var offcanvasEl = document.getElementById('cartOffcanvas');
			if (offcanvasEl) {
				var offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
				offcanvas.hide();
			}
		}
	});

	// Render count on load and render cart when offcanvas opens
	updateCartCount();
	var offcanvasEl = document.getElementById('cartOffcanvas');
	if (offcanvasEl) {
		offcanvasEl.addEventListener('show.bs.offcanvas', renderCart);
	}

	// ============================================
	// PAYMENT CONFIGURATION
	// ============================================
	// Replace these with your actual keys for production
	var PAYMENT_CONFIG = {
		stripe: {
			publishableKey: 'pk_test_51234567890abcdefghijklmnopqrstuvwxyz', // Replace with your Stripe publishable key
			enabled: true
		},
		paypal: {
			clientId: 'sb', // Replace 'sb' with your PayPal client-id for production
			enabled: true,
			currency: 'USD'
		},
		mobileMoney: {
			// Use Flutterwave or Paystack API for mobile money processing
			provider: 'flutterwave', // 'flutterwave' or 'paystack'
			publicKey: 'FLWPUBK_TEST-XXXXXXXXXXXXX', // Replace with your public key
			enabled: true,
			supportedNetworks: ['mtn', 'airtel'], // MTN & Airtel
			currency: 'UGX' // UGX for Uganda, GHS for Ghana, etc.
		}
	};

	// ============================================
	// STRIPE PAYMENT INTEGRATION
	// ============================================
	var stripeInstance = null;
	var stripeLoaded = false;

	function loadStripe(callback) {
		if (!PAYMENT_CONFIG.stripe.enabled) return;
		if (window.Stripe && stripeInstance) {
			stripeLoaded = true;
			return callback && callback();
		}
		if (window.Stripe) {
			stripeInstance = Stripe(PAYMENT_CONFIG.stripe.publishableKey);
			stripeLoaded = true;
			return callback && callback();
		}
		var script = document.createElement('script');
		script.src = 'https://js.stripe.com/v3/';
		script.onload = function () {
			stripeInstance = Stripe(PAYMENT_CONFIG.stripe.publishableKey);
			stripeLoaded = true;
			if (callback) callback();
		};
		script.onerror = function () {
			console.error('Failed to load Stripe SDK');
		};
		document.head.appendChild(script);
	}

	function handleStripeCheckout() {
		var cart = getCart();
		var keys = Object.keys(cart);
		if (keys.length === 0) {
			alert('Your cart is empty.');
			return;
		}

		loadStripe(function () {
			if (!stripeInstance) {
				alert('Stripe is not configured properly. Please check your publishable key.');
				return;
			}

			// In a real application, you would:
			// 1. Send cart data to your server
			// 2. Create a Checkout Session on your server
			// 3. Redirect to Stripe Checkout
			//
			// For demo purposes, we'll show an alert
			var total = getCartTotalValue();
			var itemCount = keys.reduce(function(sum, k) { return sum + cart[k].quantity; }, 0);

			alert(
				'Stripe Checkout Demo\n\n' +
				'Total: $' + total.toFixed(2) + '\n' +
				'Items: ' + itemCount + '\n\n' +
				'To enable real payments:\n' +
				'1. Set up a Stripe account at stripe.com\n' +
				'2. Replace the publishableKey in payment config\n' +
				'3. Create a server endpoint to handle Checkout Sessions\n' +
				'4. Update this function to call your server'
			);

			// Example of what real implementation would look like:
			// fetch('/create-checkout-session', {
			//   method: 'POST',
			//   headers: { 'Content-Type': 'application/json' },
			//   body: JSON.stringify({ cart: cart })
			// })
			// .then(function(response) { return response.json(); })
			// .then(function(session) {
			//   return stripeInstance.redirectToCheckout({ sessionId: session.id });
			// })
			// .then(function(result) {
			//   if (result.error) alert(result.error.message);
			// });
		});
	}

	// Add Stripe checkout button handler
	document.body.addEventListener('click', function (e) {
		if (e.target && (e.target.id === 'stripe-checkout-btn' || e.target.closest('#stripe-checkout-btn'))) {
			handleStripeCheckout();
		}
	});

	// ============================================
	// MOBILE MONEY PAYMENT INTEGRATION
	// ============================================

	function handleMobileMoneyPayment(network) {
		var cart = getCart();
		var keys = Object.keys(cart);
		if (keys.length === 0) {
			alert('Your cart is empty.');
			return;
		}

		if (!PAYMENT_CONFIG.mobileMoney.enabled) {
			alert('Mobile Money payments are currently disabled.');
			return;
		}

		var total = getCartTotalValue();
		var itemCount = keys.reduce(function(sum, k) { return sum + cart[k].quantity; }, 0);
		var networkName = network === 'mtn' ? 'MTN Mobile Money' : 'Airtel Money';

		// Prompt for phone number
		var phoneNumber = prompt(
			networkName + ' Payment\n\n' +
			'Total: ' + PAYMENT_CONFIG.mobileMoney.currency + ' ' + (total * 3700).toFixed(0) + '\n' +
			'Items: ' + itemCount + '\n\n' +
			'Enter your ' + networkName + ' phone number:'
		);

		if (!phoneNumber) {
			return; // User cancelled
		}

		// Validate phone number (basic)
		phoneNumber = phoneNumber.replace(/\s+/g, '');
		if (!/^\+?[0-9]{10,15}$/.test(phoneNumber)) {
			alert('Invalid phone number. Please enter a valid mobile number.');
			return;
		}

		// In a real application, you would:
		// 1. Send payment request to your server
		// 2. Server initiates mobile money payment via Flutterwave/Paystack
		// 3. User receives prompt on their phone to authorize payment
		// 4. Server receives webhook confirmation
		// 5. Complete the order

		// Demo implementation
		alert(
			networkName + ' Payment Demo\n\n' +
			'Payment request sent to: ' + phoneNumber + '\n' +
			'Amount: ' + PAYMENT_CONFIG.mobileMoney.currency + ' ' + (total * 3700).toFixed(0) + '\n\n' +
			'To enable real mobile money payments:\n' +
			'1. Sign up at Flutterwave.com or Paystack.com\n' +
			'2. Get your API keys\n' +
			'3. Update PAYMENT_CONFIG in main.js\n' +
			'4. Create server endpoint to process payments\n' +
			'5. Handle payment webhooks\n\n' +
			'See PAYMENT_SETUP.md for details.'
		);

		// Example of what real implementation would look like:
		// fetch('/initiate-mobile-money', {
		//   method: 'POST',
		//   headers: { 'Content-Type': 'application/json' },
		//   body: JSON.stringify({
		//     cart: cart,
		//     phoneNumber: phoneNumber,
		//     network: network,
		//     currency: PAYMENT_CONFIG.mobileMoney.currency
		//   })
		// })
		// .then(function(response) { return response.json(); })
		// .then(function(data) {
		//   if (data.status === 'success') {
		//     alert('Payment initiated! Please check your phone to authorize.');
		//     // Poll for payment status or use webhooks
		//   } else {
		//     alert('Payment failed: ' + data.message);
		//   }
		// });
	}

	// MTN Mobile Money button handler
	document.body.addEventListener('click', function (e) {
		if (e.target && (e.target.id === 'mtn-momo-btn' || e.target.closest('#mtn-momo-btn'))) {
			handleMobileMoneyPayment('mtn');
		}
	});

	// Airtel Money button handler
	document.body.addEventListener('click', function (e) {
		if (e.target && (e.target.id === 'airtel-money-btn' || e.target.closest('#airtel-money-btn'))) {
			handleMobileMoneyPayment('airtel');
		}
	});

	// ============================================
	// PAYPAL PAYMENT INTEGRATION
	// ============================================
	var paypalSdkLoaded = false;
	var paypalRendered = false;

	function loadPayPalSDK(callback) {
		if (!PAYMENT_CONFIG.paypal.enabled) return;
		if (window.paypal) {
			paypalSdkLoaded = true;
			return callback && callback();
		}
		var script = document.createElement('script');
		// Using configured client-id. Replace 'sb' with your live client-id for production.
		script.src = 'https://www.paypal.com/sdk/js?client-id=' + PAYMENT_CONFIG.paypal.clientId + '&currency=' + PAYMENT_CONFIG.paypal.currency;
		script.onload = function () {
			paypalSdkLoaded = true;
			if (callback) callback();
		};
		script.onerror = function () {
			console.error('Failed to load PayPal SDK');
		};
		document.head.appendChild(script);
	}

	function getCartTotalValue() {
		var cart = getCart();
		var total = 0;
		Object.keys(cart).forEach(function (k) { total += cart[k].price * cart[k].quantity; });
		return Number(total.toFixed(2));
	}

	function renderPayPalButtons() {
		var container = document.getElementById('paypal-button-container');
		if (!container) return;
		var total = getCartTotalValue();
		// Clear container if cart empty
		if (total <= 0) {
			container.innerHTML = '';
			paypalRendered = false;
			return;
		}
		// Load SDK then render (only once per container)
		loadPayPalSDK(function () {
			if (paypalRendered) return;
			try {
				paypal.Buttons({
					style: { layout: 'vertical', color: 'gold', shape: 'rect', label: 'paypal' },
					createOrder: function (data, actions) {
						return actions.order.create({
							purchase_units: [{
								amount: {
									value: total.toFixed(2)
								}
							}]
						});
					},
					onApprove: function (data, actions) {
						return actions.order.capture().then(function (details) {
							// Successful capture — clear cart and update UI
							localStorage.removeItem(STORAGE_KEY);
							updateCartCount();
							renderCart();
							paypalRendered = false;
							var offcanvasEl2 = document.getElementById('cartOffcanvas');
							if (offcanvasEl2) {
								var offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl2);
								offcanvas.hide();
							}
							alert('Payment completed by ' + (details.payer.name && details.payer.name.given_name ? details.payer.name.given_name : 'payer') + '. Thank you!');
						});
					},
					onError: function (err) {
						console.error('PayPal Buttons error', err);
						alert('An error occurred with PayPal checkout. See console for details.');
					}
				}).render('#paypal-button-container');
				paypalRendered = true;
			} catch (e) {
				console.error('PayPal render failed', e);
			}
		});
	}

	// When the cart offcanvas is shown, ensure PayPal buttons are rendered with the latest total
	if (offcanvasEl) {
		offcanvasEl.addEventListener('show.bs.offcanvas', function () {
			renderCart();
			renderPayPalButtons();
		});
		// Also when cart changes, re-render PayPal buttons
		document.addEventListener('cart.updated', function () { renderPayPalButtons(); });
	}

	// Emit cart.updated whenever saveCart runs
	var originalSaveCart = saveCart;
	saveCart = function (cart) {
		originalSaveCart(cart);
		try { document.dispatchEvent(new Event('cart.updated')); } catch (e) { /* ignore */ }
	};
});
    document.addEventListener('DOMContentLoaded', function() {
    const productImages = document.querySelectorAll('.product-image');
    const dots = document.querySelectorAll('.dot');
    let currentIndex = 0;
    
    // Function to update the product showcase
     function updateShowcase() {
        productImages.forEach((image, index) => {
            image.classList.remove('active', 'prev', 'next');
            
            if (index === currentIndex) {
                image.classList.add('active');
            } else if (index === (currentIndex - 1 + productImages.length) % productImages.length) {
                image.classList.add('prev');
            } else if (index === (currentIndex + 1) % productImages.length) {
                image.classList.add('next');
            }
        });
                
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
            
    // Auto-rotate the products
    setInterval(() => {
        currentIndex = (currentIndex + 1) % productImages.length;
            updateShowcase();
    }, 5000);
            
    // Dot navigation
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            currentIndex = parseInt(this.getAttribute('data-index'));
            updateShowcase();
        });
    });
            
    // Initialize the showcase
    updateShowcase();
});
    document.addEventListener('DOMContentLoaded', function() {
        const searchInput = document.querySelector('.search-input');
        const searchBtn = document.querySelector('.search-btn');
        
        searchBtn.addEventListener('click', function() {
            const searchTerm = searchInput.value;
            if (searchTerm.trim() !== '') {
                console.log(`Searching for: ${searchTerm}`);
            }
        });
            
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = searchInput.value;
                if (searchTerm.trim() !== '') {
                    console.log(`Searching for: ${searchTerm}`);
                }
            }
        });
    });

    // Newsletter subscription handler
    document.addEventListener('DOMContentLoaded', function() {
        const newsletterForm = document.querySelector('.newsletter-form');
        
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const emailInput = this.querySelector('input[type="email"]');
                const email = emailInput.value;
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                // Change button state
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> Subscribing...';
                submitBtn.disabled = true;
                
                // Simulate API call
                setTimeout(function() {
                    // Success state
                    submitBtn.innerHTML = '<i class="fas fa-check me-1"></i> Subscribed!';
                    submitBtn.classList.add('btn-success');
                    
                    alert('Thank you for subscribing!\n\nWelcome to APEX ATTIRE newsletter. You\'ll receive exclusive offers and style tips at ' + email);
                    
                    // Reset form
                    emailInput.value = '';
                    
                    // Reset button after 3 seconds
                    setTimeout(function() {
                        submitBtn.innerHTML = originalText;
                        submitBtn.classList.remove('btn-success');
                        submitBtn.disabled = false;
                    }, 3000);
                }, 1500);
            });
        }
    });