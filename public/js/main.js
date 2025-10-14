// Inject component HTML into the page so the static `index.html` shows content
document.addEventListener('DOMContentLoaded', function () {
	var navbar = `
<nav class="navbar navbar-expand-lg navbar-light bg-light">
	<div class="container">
		<a class="navbar-brand" href="index.html"><b> APEX ATTIRE</b></a>
		<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
			<span class="navbar-toggler-icon"></span>
		</button>
		<div class="collapse navbar-collapse" id="navbarNav">
			<ul class="navbar-nav me-auto mb-2 mb-lg-0">
				<li class="nav-item">
					<a class="nav-link" data-page="home" href="home.html">Home</a>
				</li>
				<li class="nav-item">
					<a class="nav-link" data-page="products" href="products.html">Products</a>
				</li>
				<li class="nav-item">
					<a class="nav-link" data-page="about" href="about.html">About</a>
				</li>
				<li class="nav-item">
					<a class="nav-link" data-page="contact" href="contact.html">Contact</a>
				</li>
			</ul>
            <div class="search-container">
                <div class="search-bar">
                    <input type="text" class="search-input" placeholder="Search for products, brands, or categories...">
                    <button class="search-btn">
                        <i class="fas fa-search"></i>
                    </button>
                </div>
            </div>
			<!-- Cart button opens the offcanvas cart -->
			<button class="btn btn-outline-success" type="button" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas" aria-controls="cartOffcanvas">
				Cart <span id="cart-count" class="badge bg-danger ms-2">0</span>
			</button>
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
                    <img src="https://images.unsplash.com/photo-1593030103066-0093718efeb9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Professional Business Suit">
                    <div class="product-info">
                        <h3>Executive Collection</h3>
                        <p>Premium tailored suits</p>
                    </div>
                </div>
                <div class="product-image next">
                    <img src="https://images.unsplash.com/photo-1583496661160-fb5886a13d77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Business Casual Attire">
                    <div class="product-info">
                        <h3>Business Casual</h3>
                        <p>Comfort meets professionalism</p>
                    </div>
                </div>
                <div class="product-image prev">
                    <img src="https://images.unsplash.com/photo-1582142306909-195724d1a6ee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Professional Blouses">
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

	var PRODUCTS = IMAGE_FILES.map(function (f, idx) {
		var title = fileToTitle(f);
		return {
			id: String(idx + 1),
			slug: slugify(f),
			title: title,
			price: priceFor(f),
			img: 'assets/products/' + f,
			description: 'Product: ' + title + '. Stylish and high quality.'
		};
	});

	// expose products globally for product detail page
	window.PRODUCTS = PRODUCTS;

	function renderProducts() {
		var container = document.getElementById('product-grid');
		if (!container) return;
		var html = '<div class="container mt-5">';
		html += '<h2 class="text-center mb-4">Our Products</h2>';
		html += '<div class="row">';
		PRODUCTS.forEach(function (p) {
			html += '<div class="col-md-4 mb-4">';
			html += '<div class="card">';
			// Link to product detail page and use lazy loading on images
			html += '<a href="product.html?id=' + p.id + '">';
			html += '<img src="' + p.img + '" loading="lazy" class="card-img-top" alt="' + p.title + '">';
			html += '</a>';
			html += '<div class="card-body">';
			html += '<h5 class="card-title">' + p.title + '</h5>';
			html += '<p class="card-text">' + '$' + Number(p.price).toFixed(2) + '</p>';
			html += '<button class="btn btn-primary add-to-cart" data-id="' + p.id + '" data-title="' + p.title + '" data-price="' + p.price + '">Add to Cart</button>';
			html += ' <a class="btn btn-outline-secondary" href="product.html?id=' + p.id + '">View</a>';
			html += '</div></div></div>';
		});
		html += '</div></div>';
		container.innerHTML = html;
	}

	var footer = `
<footer class="footer">
    <div class="container">
        <div class="row">
            <div class="col-md-4 mb-4">
                <h5 class="text-white">Fashion Brand</h5>
                <p class="small">Premium office wear crafted to make every workday feel exceptional.</p>
                <div class="mt-3">
                    <a href="#" class="me-2 text-muted">Privacy</a>
                    <a href="#" class="me-2 text-muted">Terms</a>
                </div>
            </div>
            <div class="col-md-3 mb-4">
                <h6 class="text-white">Shop</h6>
                <ul class="list-unstyled small">
                    <li><a href="#" class="text-muted">Suits</a></li>
                    <li><a href="#" class="text-muted">Blazers</a></li>
                    <li><a href="#" class="text-muted">Trousers</a></li>
                </ul>
            </div>
            <div class="col-md-3 mb-4">
                <h6 class="text-white">Company</h6>
                <ul class="list-unstyled small">
                    <li><a href="#" class="text-muted">About</a></li>
                    <li><a href="#" class="text-muted">Careers</a></li>
                    <li><a href="#" class="text-muted">Contact</a></li>
                </ul>
            </div>
            <div class="col-md-2 mb-4">
                <h6 class="text-white">Connect</h6>
                <div class="d-flex gap-2">
                    <a href="#" class="text-muted">Twitter</a>
                    <a href="#" class="text-muted">Instagram</a>
                </div>
            </div>
        </div>
        <div class="text-center small mt-3">© 2025 Fashion Brand. All rights reserved.</div>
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
				<button id="checkout-btn" class="btn btn-success w-100 mb-2">Checkout (Demo)</button>
				<!-- PayPal button will render here -->
				<div id="paypal-button-container" class="mt-2"></div>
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
		if (target.classList.contains('add-to-cart')) {
			var id = target.getAttribute('data-id');
			var title = target.getAttribute('data-title');
			var price = parseFloat(target.getAttribute('data-price')) || 0;
			addToCart({ id: id, title: title, price: price });
			// Optionally open the cart offcanvas when an item is added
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

	// PayPal integration (sandbox demo)
	var paypalSdkLoaded = false;
	var paypalRendered = false;

	function loadPayPalSDK(callback) {
		if (window.paypal) {
			paypalSdkLoaded = true;
			return callback && callback();
		}
		var script = document.createElement('script');
		// Using sandbox client-id 'sb' for demo. Replace with your live client-id for production.
		script.src = 'https://www.paypal.com/sdk/js?client-id=sb&currency=USD';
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