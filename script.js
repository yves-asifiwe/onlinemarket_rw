// Auth Modal Functions
function openLoginModal() {
    document.getElementById('loginModal').classList.add('active');
    document.getElementById('signupModal').classList.remove('active');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

function openSignupModal() {
    document.getElementById('signupModal').classList.add('active');
    document.getElementById('loginModal').classList.remove('active');
}

function closeSignupModal() {
    document.getElementById('signupModal').classList.remove('active');
}

function switchToSignup() {
    closeLoginModal();
    openSignupModal();
}

function switchToLogin() {
    closeSignupModal();
    openLoginModal();
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    showNotification(`Welcome back! Logged in as ${email}`);
    closeLoginModal();
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    showNotification(`Welcome ${name}! Your account has been created successfully.`);
    closeSignupModal();
    document.getElementById('signupName').value = '';
    document.getElementById('signupEmail').value = '';
    document.getElementById('signupPassword').value = '';
    document.getElementById('signupConfirmPassword').value = '';
}

// Close modals when clicking outside
document.getElementById('loginModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeLoginModal();
    }
});

document.getElementById('signupModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeSignupModal();
    }
});

// Shopping Cart Functionality
let cart = [];
let currentCategory = 'all';
let currentSort = 'default';

// Search and Filter Functions
function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const products = document.querySelectorAll('[data-name]');
    const container = document.getElementById('productsContainer');
    let visibleCount = 0;

    products.forEach(product => {
        const name = product.getAttribute('data-name').toLowerCase();
        const category = product.getAttribute('data-category');
        
        const matchSearch = name.includes(searchTerm);
        const matchCategory = currentCategory === 'all' || category === currentCategory;
        
        if (matchSearch && matchCategory) {
            product.style.display = '';
            visibleCount++;
        } else {
            product.style.display = 'none';
        }
    });

    if (visibleCount === 0) {
        if (!document.getElementById('noResults')) {
            const noResults = document.createElement('div');
            noResults.id = 'noResults';
            noResults.className = 'no-results';
            noResults.innerHTML = `
                <i class="fas fa-search"></i>
                <p>No products found</p>
                <small>Try adjusting your search or filters</small>
            `;
            container.appendChild(noResults);
        }
    } else {
        const noResults = document.getElementById('noResults');
        if (noResults) noResults.remove();
    }

    sortProducts(currentSort);
}

function filterByCategory(category) {
    currentCategory = category;
    
    // Update button styles
    document.querySelectorAll('.filter-button').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    filterProducts();
}

function sortProducts(value) {
    currentSort = value;
    const products = Array.from(document.querySelectorAll('[data-name]'))
        .filter(p => p.style.display !== 'none');
    const container = document.getElementById('productsContainer');

    if (value === 'price-low') {
        products.sort((a, b) => parseInt(a.getAttribute('data-price')) - parseInt(b.getAttribute('data-price')));
    } else if (value === 'price-high') {
        products.sort((a, b) => parseInt(b.getAttribute('data-price')) - parseInt(a.getAttribute('data-price')));
    } else if (value === 'name') {
        products.sort((a, b) => a.getAttribute('data-name').localeCompare(b.getAttribute('data-name')));
    }

    // Reorder products in DOM
    products.forEach(product => {
        container.appendChild(product);
    });
}

function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    updateCartCount();
    showNotification(`${productName} added to cart!`);
}

function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.length;
    localStorage.setItem('cart', JSON.stringify(cart));
}

function showNotification(message) {
    const notification = document.getElementById('cartNotification');
    notification.textContent = message;
    notification.style.display = 'block';
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

document.getElementById('cartBtn').addEventListener('click', function(e) {
    e.preventDefault();
    showCartSummary();
});

function showCartSummary() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    let total = cart.reduce((sum, item) => sum + item.price, 0);
    let cartItems = cart.map(item => `${item.name} - ${item.price.toLocaleString()} RWF`).join('\n');
    alert(`Cart Summary:\n\n${cartItems}\n\nTotal: ${total.toLocaleString()} RWF`);
}

function handleSubmit(event) {
    event.preventDefault();
    showNotification('Message sent successfully! We will be in touch soon.');
    event.target.reset();
}

// Load cart from localStorage on page load
window.addEventListener('load', function() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});