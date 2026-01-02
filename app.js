document.addEventListener('DOMContentLoaded', () => {
    auth.onAuthStateChanged(user => {
        renderNavbar(user);
        updateCartCount();
    });

    const path = window.location.pathname.split("/").pop() || 'index.html';
    
    // renderFooter();

    switch (path) {
        case 'index.html':
            renderFeaturedProducts();
            break;
        case 'products.html':
            displayAllProducts();
            populateCategories();
            addFilterEventListeners();
            break;
        case 'product-detail.html':
            renderProductDetailPage();
            break;
        case 'cart.html':
            renderCartPage();
            break;
        case 'admin.html':
            setupAdminPage();
            break;
    }
});

const getCart = () => {
    const cart = localStorage.getItem('shreeGopalCart');
    return cart ? JSON.parse(cart) : [];
};

const saveCart = (cart) => {
    localStorage.setItem('shreeGopalCart', JSON.stringify(cart));
    updateCartCount();
};

const addToCart = (productId) => {
    const cart = getCart();
    const productsData = getInitialData().products;
    const product = productsData.find(p => p.id.toString() === productId.toString());
    if (!product) {
        console.error("Product not found!");
        return;
    }

    const existingItem = cart.find(item => item.id.toString() === productId.toString());
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images ? product.images[0] : product.image, // Use first image from array
            quantity: 1
        });
    }
    saveCart(cart);
    showToast(`${product.name} added to cart!`);
};

const updateQuantity = (productId, quantity) => {
    let cart = getCart();
    const itemIndex = cart.findIndex(item => item.id.toString() === productId.toString());

    if (itemIndex > -1) {
        if (quantity > 0) {
            cart[itemIndex].quantity = quantity;
        } else {
            cart.splice(itemIndex, 1);
        }
        saveCart(cart);
        renderCartPage();
    }
};

const removeFromCart = (productId) => {
    let cart = getCart();
    cart = cart.filter(item => item.id.toString() !== productId.toString());
    saveCart(cart);
    renderCartPage();
};

const updateCartCount = () => {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-count-badge');
    if (badge) {
        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.style.display = 'inline-block';
        } else {
            badge.style.display = 'none';
        }
    }
};

const handleCheckout = () => {
    const cart = getCart();
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const businessPhoneNumber = "9321633746";
    let message = "Hello Shree Gopal Agency, I would like to place the following order:\n\n";
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        message += `*${item.name}*\n`;
        message += `  - Quantity: ${item.quantity}\n`;
        message += `  - Subtotal: ₹${itemTotal.toFixed(2)}\n\n`;
        total += itemTotal;
    });

    message += `*Total Amount: ₹${total.toFixed(2)}*\n\n`;
    message += "Please confirm my order and provide payment details.";

    const whatsappUrl = `https://wa.me/${businessPhoneNumber}?text=${encodeURIComponent(message)}`;
    
    localStorage.removeItem('shreeGopalCart');
    window.open(whatsappUrl, '_blank');
    
    alert("You are being redirected to WhatsApp to complete your order. Your cart has now been cleared.");
    renderCartPage();
    updateCartCount();
};

const renderNavbar = (user) => {
    const navbars = document.querySelectorAll('.navbar');
    
    const adminLink = `<li class="nav-item"><a class="nav-link" href="admin.html">Admin</a></li>`;

    const cartLink = `
        <li class="nav-item">
            <a class="nav-link" href="cart.html">
                <i class="bi bi-cart-fill"></i> Cart
                <span id="cart-count-badge" class="badge bg-warning text-dark rounded-pill" style="display: none;">0</span>
            </a>
        </li>`;

    let authLinks = '';
    if (user) {
        const displayName = user.displayName || user.email;
        authLinks = `
            <li class="nav-item"><span class="nav-link text-warning">Welcome, ${displayName}</span></li>
            <li class="nav-item"><a class="nav-link" id="logout-btn" href="#" style="cursor: pointer;">Logout</a></li>
        `;
    } 
    else {
        authLinks = `
            <li class="nav-item"><a class="nav-link" href="login.html">Login</a></li>
            <li class="nav-item"><a class="nav-link" href="register.html">Register</a></li>
        `;
    }

    const navbarHTML = `
    <div class="container">
        <a class="navbar-brand" href="index.html">
            <img src="assets/images/logo.png" alt="Shree Gopal Agency Logo" style="height: 40px;">
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto align-items-center">
                <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
                <li class="nav-item"><a class="nav-link" href="products.html">Products</a></li>
                ${adminLink}
                ${cartLink}
                ${authLinks}
            </ul>
        </div>
    </div>
    `;

    navbars.forEach(nav => {
        nav.innerHTML = navbarHTML;
        const logoutBtn = nav.querySelector('#logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                auth.signOut().then(() => {
                    window.location.href = 'index.html';
                }).catch(error => console.error('Logout Error:', error));
            });
        }
    });
    updateCartCount();
};

// const renderFooter = () => {
//     const footers = document.querySelectorAll('.footer');
//     const footerHTML = `
//         <div class="container">
//             <p class="text-center mb-0">&copy; ${new Date().getFullYear()} Shree Gopal Agency. All Rights Reserved.</p>
//         </div>
//     `;
//     footers.forEach(footer => footer.innerHTML = footerHTML);
// };

const showToast = (message) => {
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    toastContainer.innerHTML = `
        <div class="toast show align-items-center text-white bg-primary border-0" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex">
                <div class="toast-body">
                    <i class="bi bi-check-circle-fill me-2"></i> ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    `;
    document.body.appendChild(toastContainer);
    setTimeout(() => {
        toastContainer.remove();
    }, 3000);
};

const renderProductCard = (product) => {
    // Get the first image from images array, fallback to single image if exists
    const mainImage = product.images ? product.images[0] : product.image;
    
    return `
    <div class="col">
        <div class="card h-100 product-card">
            <a href="product-detail.html?id=${product.id}" class="stretched-link">
                <img src="${mainImage}" class="card-img-top" alt="${product.name}">
            </a>
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text text-white-50 small">${product.description}</p>
            </div>
            <div class="card-footer bg-transparent border-top-0 d-flex justify-content-between align-items-center">
                <span class="fw-bold fs-5 text-primary">₹${product.price.toFixed(2)}</span>
                <button class="btn btn-sm btn-outline-warning add-to-cart-btn" onclick="event.stopPropagation(); addToCart('${product.id}')">
                    <i class="bi bi-cart-plus-fill me-1"></i> Add to Cart
                </button>
            </div>
        </div>
    </div>
    `;
};

const renderFeaturedProducts = () => {
    const grid = document.getElementById('featured-products-grid');
    if (!grid) return;
    const products = getInitialData().products;
    const featured = products.slice(0, 4);
    grid.innerHTML = featured.map(renderProductCard).join('');
};

const renderCartPage = () => {
    const cart = getCart();
    const container = document.getElementById('cart-container');
    const summaryContainer = document.getElementById('cart-summary');
    const emptyMsg = document.getElementById('empty-cart-message');

    if (!container || !summaryContainer || !emptyMsg) return;

    if (cart.length === 0) {
        container.innerHTML = '';
        summaryContainer.innerHTML = '';
        emptyMsg.style.display = 'block';
        return;
    }

    emptyMsg.style.display = 'none';
    let total = 0;
    let cartHTML = '<div class="list-group">';

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        cartHTML += `
            <div class="list-group-item list-group-item-action flex-column align-items-start bg-dark-tint mb-3 rounded-3 border-secondary p-3">
                <div class="row align-items-center g-3">
                    <div class="col-md-2 col-3">
                        <img src="${item.image}" alt="${item.name}" class="img-fluid rounded">
                    </div>
                    <div class="col-md-4 col-9">
                        <h5 class="mb-1">${item.name}</h5>
                        <p class="mb-1 text-white-50">Price: ₹${item.price.toFixed(2)}</p>
                    </div>
                    <div class="col-md-3 col-7 mt-2 mt-md-0">
                        <div class="input-group input-group-sm" style="max-width: 130px;">
                            <button class="btn btn-outline-secondary" type="button" onclick="updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                            <input type="number" class="form-control text-center bg-dark text-white" value="${item.quantity}" onchange="updateQuantity('${item.id}', parseInt(this.value))" min="1">
                            <button class="btn btn-outline-secondary" type="button" onclick="updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <div class="col-md-2 col-3 mt-2 mt-md-0 text-md-end">
                        <span class="fw-bold fs-5">₹${itemTotal.toFixed(2)}</span>
                    </div>
                    <div class="col-md-1 col-2 mt-2 mt-md-0 text-end">
                         <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart('${item.id}')" title="Remove Item"><i class="bi bi-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
    });

    cartHTML += '</div>';
    container.innerHTML = cartHTML;

    summaryContainer.innerHTML = `
        <h3 class="fw-bold">Total: <span class="text-primary">₹${total.toFixed(2)}</span></h3>
        <button class="btn btn-lg btn-success mt-2" id="checkout-btn">
            <i class="bi bi-whatsapp me-2"></i> Proceed to Checkout via WhatsApp
        </button>
    `;

    document.getElementById('checkout-btn').addEventListener('click', handleCheckout);
};

let allProducts = [...getInitialData().products];

const displayAllProducts = (productsToDisplay = allProducts) => {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    if (productsToDisplay.length === 0) {
        grid.innerHTML = '<p class="text-center col-12">No products found matching your criteria.</p>';
        return;
    }
    grid.innerHTML = productsToDisplay.map(renderProductCard).join('');
};

const populateCategories = () => {
    const categoryList = document.getElementById('category-list');
    if (!categoryList) return;
    const products = getInitialData().products;
    const categories = ['All', ...new Set(products.map(p => p.category))];
    categoryList.innerHTML = categories.map(cat =>
        `<a href="#" class="list-group-item list-group-item-action" data-category="${cat}">${cat}</a>`
    ).join('');
};

const addFilterEventListeners = () => {
    document.getElementById('search-product')?.addEventListener('input', applyFilters);
    document.getElementById('category-list')?.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            e.preventDefault();
            document.querySelectorAll('#category-list a').forEach(a => a.classList.remove('active'));
            e.target.classList.add('active');
            applyFilters();
        }
    });
    document.getElementById('sort-products')?.addEventListener('change', applyFilters);
};

const applyFilters = () => {
    let filteredProducts = [...getInitialData().products];
    const searchTerm = document.getElementById('search-product').value.toLowerCase();
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p =>
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm)
        );
    }
    const activeCategory = document.querySelector('#category-list a.active');
    const category = activeCategory ? activeCategory.dataset.category : 'All';
    if (category && category !== 'All') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    const sortValue = document.getElementById('sort-products').value;
    switch (sortValue) {
        case 'price-asc': filteredProducts.sort((a, b) => a.price - b.price); break;
        case 'price-desc': filteredProducts.sort((a, b) => b.price - a.price); break;
        case 'name-asc': filteredProducts.sort((a, b) => a.name.localeCompare(b.name)); break;
        case 'name-desc': filteredProducts.sort((a, b) => b.name.localeCompare(a.name)); break;
    }
    displayAllProducts(filteredProducts);
};

// Image Slider State
let currentImageIndex = 0;
let productImages = [];

const initializeImageSlider = (images) => {
    productImages = images;
    currentImageIndex = 0;
    updateSliderImage();
};

const updateSliderImage = () => {
    const sliderImage = document.getElementById('slider-image');
    const imageCounter = document.getElementById('image-counter');
    
    if (sliderImage && productImages.length > 0) {
        sliderImage.src = productImages[currentImageIndex];
        sliderImage.alt = `Product image ${currentImageIndex + 1}`;
    }
    
    if (imageCounter) {
        imageCounter.textContent = `${currentImageIndex + 1} / ${productImages.length}`;
    }
    
    // Hide arrows if only one image
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    if (productImages.length <= 1) {
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
    } else {
        if (prevBtn) prevBtn.style.display = 'flex';
        if (nextBtn) nextBtn.style.display = 'flex';
    }
};

const showPreviousImage = () => {
    currentImageIndex = (currentImageIndex - 1 + productImages.length) % productImages.length;
    updateSliderImage();
};

const showNextImage = () => {
    currentImageIndex = (currentImageIndex + 1) % productImages.length;
    updateSliderImage();
};

const renderProductDetailPage = () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const product = allProducts.find(p => p.id.toString() === productId);
    if (!product) {
        document.querySelector('main').innerHTML = '<h2>Product not found</h2>';
        return;
    }
    
    // Get product images array
    const images = product.images || [product.image];
    
    const breadcrumbContainer = document.getElementById('breadcrumb-container');
    if (breadcrumbContainer) {
        breadcrumbContainer.innerHTML = `
        <nav aria-label="breadcrumb">
            <ol class="breadcrumb">
                <li class="breadcrumb-item"><a href="index.html">Home</a></li>
                <li class="breadcrumb-item"><a href="products.html">Products</a></li>
                <li class="breadcrumb-item active" aria-current="page">${product.name}</li>
            </ol>
        </nav>
        `;
    }

    const content = document.getElementById('product-detail-content');
    if (content) {
        content.innerHTML = `
        <div class="row g-5">
            <div class="col-lg-6">
                <div class="image-slider-container">
                    <button class="slider-arrow slider-arrow-left" id="slider-prev" onclick="showPreviousImage()">
                        <i class="bi bi-chevron-left"></i>
                    </button>
                    <div class="slider-image-wrapper">
                        <img id="slider-image" src="${images[0]}" alt="${product.name}" class="slider-image">
                        <div class="image-counter" id="image-counter">1 / ${images.length}</div>
                    </div>
                    <button class="slider-arrow slider-arrow-right" id="slider-next" onclick="showNextImage()">
                        <i class="bi bi-chevron-right"></i>
                    </button>
                </div>
            </div>
            <div class="col-lg-6">
                <h2 class="display-5">${product.name}</h2>
                <p class="text-white-50">${product.category}</p>
                <h3 class="text-primary my-3">₹${product.price.toFixed(2)}</h3>
                <p class="lead">${product.description}</p>
                <div class="mt-4">
                    <button class="btn btn-primary btn-lg" onclick="addToCart('${product.id}')">
                        <i class="bi bi-cart-plus-fill me-2"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
        `;
    }
    
    // Initialize the slider
    initializeImageSlider(images);
    
    document.getElementById('description-pane').innerHTML = `<p>${product.longDescription || product.description}</p>`;
    const specsPane = document.getElementById('specs-pane');
    let specsHTML = '<p>No specifications available.</p>';
    if (product.specifications && Object.keys(product.specifications).length > 0) {
        specsHTML = '<ul class="list-group list-group-flush">';
        for (const key in product.specifications) {
            specsHTML += `<li class="list-group-item bg-transparent d-flex justify-content-between"><strong>${key}:</strong> <span>${product.specifications[key]}</span></li>`;
        }
        specsHTML += '</ul>';
    }
    specsPane.innerHTML = specsHTML;

    const relatedGrid = document.getElementById('related-products-grid');
    if (relatedGrid) {
        const related = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
        relatedGrid.innerHTML = related.map(renderProductCard).join('');
    }
};

const handleRemoveProduct = (e) => {
    e.preventDefault();
    const productId = document.getElementById('product-to-remove-select').value;
    const alertContainer = document.getElementById('remove-alert-container');

    if (!productId) {
        if(alertContainer) alertContainer.innerHTML = `<div class="alert alert-danger">Please select a product to remove.</div>`;
        return;
    }

    const productIndex = allProducts.findIndex(p => p.id.toString() === productId.toString());
    
    if (productIndex > -1) {
        const removedProduct = allProducts.splice(productIndex, 1)[0];
        console.log("Product removed (simulation):", removedProduct);
        if(alertContainer) alertContainer.innerHTML = `<div class="alert alert-success">Product "${removedProduct.name}" has been removed (simulation).</div>`;
        renderRemoveProductForm();
    } else {
         if(alertContainer) alertContainer.innerHTML = `<div class="alert alert-danger">Error: Product not found.</div>`;
    }
};

const renderRemoveProductForm = () => {
    const container = document.getElementById('manage-products-list');
    if (!container) return;

    let optionsHTML = allProducts.map(p => `<option value="${p.id}">${p.name}</option>`).join('');

    container.innerHTML = `
        <form id="remove-product-form" class="mt-4">
            <div class="mb-3">
                <label for="product-to-remove-select" class="form-label">Select a product to remove</label>
                <select id="product-to-remove-select" class="form-select" required>
                    ${optionsHTML ? optionsHTML : '<option value="">No products available</option>'}
                </select>
            </div>
            <button type="submit" class="btn btn-danger w-100" ${!optionsHTML ? 'disabled' : ''}>Remove Selected Product</button>
        </form>
        <div id="remove-alert-container" class="mt-3"></div>
    `;

    const removeForm = document.getElementById('remove-product-form');
    removeForm?.addEventListener('submit', handleRemoveProduct);
};

const setupAdminPage = () => {
    const enteredPassword = prompt("Admin Access Required. Please enter password:");
    
    if (enteredPassword === 'adminpassword') {
        renderRemoveProductForm();

        const addSpecBtn = document.getElementById('add-spec-btn');
        addSpecBtn?.addEventListener('click', () => {
            const container = document.getElementById('specifications-container');
            const specRow = document.createElement('div');
            specRow.className = 'row g-2 mb-2';
            specRow.innerHTML = `
                <div class="col"><input type="text" class="form-control spec-key" placeholder="Key"></div>
                <div class="col"><input type="text" class="form-control spec-value" placeholder="Value"></div>
                <div class="col-auto"><button type="button" class="btn btn-sm btn-outline-danger" onclick="this.parentElement.parentElement.remove()">X</button></div>
            `;
            container.appendChild(specRow);
        });

        const addProductForm = document.getElementById('add-product-form');
        addProductForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            const newProduct = {
                id: 'prod' + Date.now(),
                name: document.getElementById('product-name').value,
                price: parseFloat(document.getElementById('product-price').value),
                category: document.getElementById('product-category').value,
                images: [document.getElementById('product-image').value], // Store as array
                description: document.getElementById('product-description').value,
                longDescription: document.getElementById('product-long-description').value,
                specifications: {}
            };

            const specKeys = document.querySelectorAll('.spec-key');
            const specValues = document.querySelectorAll('.spec-value');
            specKeys.forEach((keyInput, index) => {
                const key = keyInput.value;
                const value = specValues[index].value;
                if (key && value) {
                    newProduct.specifications[key] = value;
                }
            });
            
            console.log("New Product Added (Simulated):", newProduct);
            allProducts.push(newProduct);

            const alertContainer = document.getElementById('alert-container');
            alertContainer.innerHTML = `<div class="alert alert-success">Product "${newProduct.name}" has been added (simulation).</div>`;
            addProductForm.reset();
            document.getElementById('specifications-container').innerHTML = `
                <div class="row g-2 mb-2">
                    <div class="col"><input type="text" class="form-control spec-key" placeholder="Key (e.g., Material)"></div>
                    <div class="col"><input type="text" class="form-control spec-value" placeholder="Value (e.g., Steel)"></div>
                </div>`;
            
            renderRemoveProductForm();
        });
    } else {
        if (enteredPassword !== null) {
             document.querySelector('main').innerHTML = '<div class="alert alert-danger">Access Denied. Incorrect Password.</div>';
        } else {
             document.querySelector('main').innerHTML = '<div class="alert alert-warning">Access Canceled.</div>';
        }
    }
};