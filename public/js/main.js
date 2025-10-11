// Inject component HTML into the page so the static `index.html` shows content
document.addEventListener('DOMContentLoaded', function () {
	var navbar = `
<nav class="navbar navbar-expand-lg navbar-light bg-light">
	<div class="container">
		<a class="navbar-brand" href="index.html">ApexAttire</a>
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
			<!-- Cart button opens the offcanvas cart -->
			<button class="btn btn-outline-success" type="button" data-bs-toggle="offcanvas" data-bs-target="#cartOffcanvas" aria-controls="cartOffcanvas">
				Cart <span id="cart-count" class="badge bg-danger ms-2">0</span>
			</button>
		</div>
	</div>
</nav>
`;

	var hero = `
<div class="hero-section text-center py-5">
	<div class="container">
		<h1 class="display-4">ApexAttire Office Style</h1>
		<p class="lead">Discover our exclusive collection of office wear for men and women in different sizes and color.</p>
		<a href="products.html" class="btn btn-primary btn-lg">Shop Now</a>
	</div>
</div>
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
<footer class="bg-light text-center text-lg-start">
	<div class="container p-4">
		<div class="row">
			<div class="col-lg-4 col-md-12 mb-4">
				<h5 class="text-uppercase">About Us</h5>
				<p>
					We are ApexAttire brand dedicated to providing stylish and professional office wear for both men and women. Our mission is to empower individuals through fashion.
				</p>
			</div>
			<div class="col-lg-4 col-md-6 mb-4">
				<h5 class="text-uppercase">Links</h5>
				<ul class="list-unstyled">
					<li><a href="home.html" class="text-dark">Home</a></li>
					<li><a href="products.html" class="text-dark">Products</a></li>
					<li><a href="about.html" class="text-dark">About Us</a></li>
					<li><a href="contact.html" class="text-dark">Contact</a></li>
				</ul>
			</div>
			<div class="col-lg-4 col-md-6 mb-4">
				<h5 class="text-uppercase">Contact</h5>
				<p>
					Email: apexattire@gmail.com<br>
					Phone: +256763033659
				</p>
			</div>
		</div>
	</div>
	<div class="text-center p-3" style="background-color: rgba(0, 0, 0, 0.1);">
	© 2025 ApexAttire. Quality cloths.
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