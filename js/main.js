// --- Theme Management ---
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Retrieve saved theme or default to dark
const savedTheme = localStorage.getItem('hhas-theme') || 'dark-theme';
body.className = savedTheme;
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const isDark = body.classList.contains('dark-theme');
    const newTheme = isDark ? 'light-theme' : 'dark-theme';
    
    body.className = newTheme;
    localStorage.setItem('hhas-theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'light-theme') {
        icon.className = 'fa-solid fa-moon';
    } else {
        icon.className = 'fa-solid fa-sun';
    }
}

// --- Mobile Navigation ---
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('show')) {
        icon.className = 'fa-solid fa-xmark';
    } else {
        icon.className = 'fa-solid fa-bars';
    }
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
        mobileMenuBtn.querySelector('i').className = 'fa-solid fa-bars';
    });
});

// --- Scroll Reveal Animation ---
const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe hardcoded elements
document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));

// --- Dynamic Product Catalog ---
const catalog = [
    { name: "Monolithic Ceramic Basin", category: "sanitaryware", price: "₹4,500 - ₹12,000", icon: "fa-sink", specs: "High-grade architectural ceramic" },
    { name: "Brushed Steel Vanity", category: "sanitaryware", price: "₹8,000 - ₹25,000", icon: "fa-sink", specs: "304 grade steel, anti-fingerprint" },
    { name: "Matte Black Faucet", category: "bath-fittings", price: "₹3,500 - ₹9,000", icon: "fa-faucet", specs: "Solid brass core, PVD finish" },
    { name: "Rainfall Shower System", category: "bath-fittings", price: "₹12,500 - ₹28,000", icon: "fa-shower", specs: "Thermostatic control, ambient glow" },
    { name: "Minimalist Wardrobe Pull", category: "designer-hardware", price: "₹800 - ₹2,500", icon: "fa-door-open", specs: "Machined zinc alloy, invisible mount" },
    { name: "Smart Interior Lock", category: "designer-hardware", price: "₹4,800 - ₹15,500", icon: "fa-lock", specs: "Biometric access, seamless design" },
    { name: "Acoustic UPVC Pipes", category: "pipes", price: "Request Quote", icon: "fa-faucet-drip", specs: "Sound-dampening, extreme durability" },
    { name: "Industrial Pipe Fittings", category: "pipes", price: "Request Quote", icon: "fa-wrench", specs: "High-pressure certified" },
    { name: "Ambient Sconce Light", category: "electricals", price: "₹2,600 - ₹8,000", icon: "fa-lightbulb", specs: "Dimmable LED, cast brass fixture" },
    { name: "Glass Touch Switch Panel", category: "electricals", price: "₹1,400 - ₹4,200", icon: "fa-toggle-on", specs: "Tempered glass, haptic feedback" },
    { name: "Silent Hub Ceiling Fan", category: "electricals", price: "₹6,800 - ₹14,500", icon: "fa-fan", specs: "BLDC motor, architectural blades" },
    { name: "Ultra-Fine White Cement", category: "construction", price: "₹1,250", icon: "fa-trowel-bricks", specs: "Superior bonding, marble finish" }
];

const productGrid = document.getElementById('productGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderCatalog(filter = 'all') {
    productGrid.innerHTML = '';
    
    const filtered = filter === 'all' 
        ? catalog 
        : catalog.filter(p => p.category === filter);

    filtered.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card reveal-up';
        
        // Stagger animation for items
        card.style.transitionDelay = `${(index % 3) * 0.15}s`;
        
        card.innerHTML = `
            <div class="product-visual">
                <div class="fallback-icon">
                    <i class="fa-solid ${product.icon}"></i>
                </div>
                <img src="assets/images/products/${product.category}/placeholder.jpg" alt="${product.name} Image" onerror="this.style.opacity='0'">
            </div>
            <div class="product-details">
                <span class="product-tag">${product.category.replace('-', ' ')}</span>
                <h3>${product.name}</h3>
                <p class="product-price">${product.price}</p>
                <p class="product-spec">${product.specs}</p>
            </div>
        `;
        
        productGrid.appendChild(card);
        revealObserver.observe(card); // Animate as they enter viewport
    });
}

// Initial render
renderCatalog();

// Filter Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Fade out grid, re-render, fade in
        productGrid.style.opacity = '0';
        setTimeout(() => {
            renderCatalog(btn.dataset.filter);
            productGrid.style.opacity = '1';
        }, 300);
    });
});
