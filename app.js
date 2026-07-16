// Ahamed Traders - Reverted & Refined Application JS

// 1. Unified Product Catalog
const products = [
    {
        id: 1,
        title: "Teak Wood Luxury Sofa Set (3+1+1)",
        category: "furniture",
        price: 48500,
        comparePrice: 62000,
        rating: 4.8,
        reviewsCount: 120,
        image: "assets/wooden_sofa.png",
        vendor: "AHAMED CRAFTS",
        badge: "22% OFF",
        description: "Experience royal luxury in your living room with our premium teak wood sofa set. Hand-carved by expert artisans, featuring plush cream cushions, ergonomic armrests, and high-density foam for long-lasting comfort. Crafted with premium solid teak wood and coated with walnut polyurethane finish.",
        specifications: {
            "Material": "Solid Teak Wood (Sagwan)",
            "Configuration": "5 Seater (3 Seater Sofa + 2 Single Armchairs)",
            "Cushion Foam": "40 Density Super Soft",
            "Polishing": "Melamine Matte Finish",
            "Warranty": "5 Years Warranty against termites & manufacturing defects"
        }
    },
    {
        id: 2,
        title: "Royal Teak Carved King Bed Frame",
        category: "furniture",
        price: 55000,
        comparePrice: 75000,
        rating: 4.9,
        reviewsCount: 98,
        image: "assets/wooden_bed.png",
        vendor: "AHAMED CRAFTS",
        badge: "26% OFF",
        description: "Transform your bedroom into a sanctuary of relaxation. This king-size bed frame features a stunning headboard with hand-carved floral motifs in solid teak wood. The hydraulic storage mechanism provides ample space to keep your bedroom organized. Built to last for generations.",
        specifications: {
            "Material": "Premium Grade-A Teak Wood",
            "Size": "King Size (72 x 78 inches mattress size)",
            "Storage": "Hydraulic Box Storage (MDF/Ply bottom)",
            "Finish": "Natural Teak Finish with gloss sealant",
            "Assembly": "Provided free of charge by Ahamed Traders"
        }
    },
    {
        id: 3,
        title: "Solid Teak 6-Seater Dining Table Set",
        category: "furniture",
        price: 42000,
        comparePrice: 58000,
        rating: 4.7,
        reviewsCount: 85,
        image: "assets/dining_table.png",
        vendor: "AHAMED CRAFTS",
        badge: "27% OFF",
        description: "Gather your family around this beautiful, solid teak wood dining set. Contains a spacious rectangular table and 6 chairs with high-grade cushions matching modern home decor. Built using robust joints that ensure stability and durability.",
        specifications: {
            "Material": "100% Solid Teak Wood",
            "Table Dimensions": "60 L x 36 W x 30 H inches",
            "Seating capacity": "6 Persons",
            "Upholstery": "Premium Stain-resistant fabric",
            "Polishing": "Honey Teak Matte Finish"
        }
    },
    {
        id: 4,
        title: "Smart Double-Door Refrigerator (350L, 3 Star)",
        category: "appliances",
        price: 32499,
        comparePrice: 39999,
        rating: 4.6,
        reviewsCount: 145,
        image: "assets/refrigerator.png",
        vendor: "LG / SAMSUNG AUTH",
        badge: "18% OFF",
        description: "Keep your food fresh longer with advanced cooling systems. Features a smart inverter compressor that adjusts speed based on cooling demand, saving energy. Frost-free operation with convertible freezer mode to suit all your storage needs.",
        specifications: {
            "Capacity": "350 Liters",
            "Energy Rating": "3 Star (BEE Certified)",
            "Compressor": "Smart Digital Inverter",
            "Convertible": "Yes (5-in-1 Modes)",
            "Warranty": "1 Year on Product, 10 Years on Compressor"
        }
    },
    {
        id: 5,
        title: "Front-Load Smart Washing Machine (8kg)",
        category: "appliances",
        price: 28999,
        comparePrice: 34999,
        rating: 4.7,
        reviewsCount: 112,
        image: "assets/washing_machine.png",
        vendor: "LG / IFB AUTH",
        badge: "17% OFF",
        description: "Enjoy spotless laundry at the touch of a button. Features steam wash cycle which removes 99.9% allergens. Smart AI Direct Drive detects fabric type and weight to automatically optimize washing motion, saving water and power.",
        specifications: {
            "Capacity": "8.0 Kilograms",
            "Drive Type": "Direct Drive (Less noise & vibrations)",
            "Motor Speed": "1400 RPM",
            "Inbuilt Heater": "Yes (Up to 60°C)",
            "Smart App": "Wi-Fi Enabled Control"
        }
    },
    {
        id: 6,
        title: "Handcrafted Tripod Wooden Floor Lamp",
        category: "decor",
        price: 4500,
        comparePrice: 6500,
        rating: 4.8,
        reviewsCount: 64,
        image: "assets/decor_lamp.png",
        vendor: "AHAMED DECOR",
        badge: "30% OFF",
        description: "Add a warm, cozy ambience to your living room or study corner. Features a sturdy, height-adjustable wooden tripod stand with high-quality brass hardware and a natural jute fabric drum shade. Suitable for LED bulbs.",
        specifications: {
            "Material": "Teak finish Mango Wood & Jute Fabric",
            "Height": "Adjustable (40 to 60 inches)",
            "Base Type": "E27 Thread (Bulb not included)",
            "Wire Length": "2.5 Meters with foot-switch",
            "Style": "Modern Farmhouse / Rustic Industrial"
        }
    }
];

// 2. Global State variables
let cart = JSON.parse(localStorage.getItem('at_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('at_wishlist')) || [];
let activeCategory = 'all';
let searchQuery = '';
let activeCoupon = null;
let discountPercent = 0;
let discountFlat = 0;

// Order Database (seeds order history for local search tracking)
let orders = JSON.parse(localStorage.getItem('at_orders')) || [
    {
        orderId: "AT-542197",
        customerName: "Karthikeyan S.",
        phone: "+91 98765 43210",
        address: "2/45, Bharathi Nagar, near Aathuppalam, Paramakudi - 623707",
        paymentMethod: "Cash on Delivery",
        slot: "Standard Delivery (Anytime)",
        assemblyBooked: true,
        amount: 48500,
        status: "Shipped", // Confirmed, Packed, Shipped, Delivered
        productDetails: "Teak Wood Luxury Sofa Set (3+1+1)"
    }
];

const chatbotAnswers = {
    wood: "Ahamed Traders uses 100% genuine solid Grade-A Teak Wood (Sagwan) and Sheesham Wood sourced sustainably. We offer 5 years warranty against any warping or termite damage.",
    warranty: "We provide 5 Years warranty on all teak furniture frame joints, termites, and manufacturing defects. Smart appliances come with 1 year product warranty and 10 years compressor/motor warranty.",
    delivery: "We offer FREE delivery and professional assembly slot bookings in Paramakudi and nearby areas (like Ramanathapuram, Madurai, Sivaganga). You can choose morning, afternoon, or evening slots at checkout.",
    custom: "Yes! In our Quick View customizer, you can select premium finishes (Walnut/Rosewood) and fabrics (Linen/Velvet/Leather) for immediate price quotes. For custom sizes, contact us at +91 98765 43210.",
    hi: "Hello! Welcome to Ahamed Traders. How can I help you choose the best solid wood furniture or home appliances today?",
    default: "Thanks for your query. For detailed quotes or specific delivery timelines near Paramakudi, feel free to visit our showroom at Bharathi Nagar or call our support team directly at +91 98765 43210."
};

// Checkout state payloads
let shippingData = {};
let selectedPaymentMethod = 'cod';

// DOM selectors caching
let cartIconBtn, cartCloseBtn, cartDrawerOverlay, checkoutTriggerBtn;
let checkoutCloseBtn, checkoutModalOverlay, placeOrderBtn, successContinueBtn;
let steps, panels, checkoutForm, themeBtn;

document.addEventListener('DOMContentLoaded', () => {
    // Select checkout/cart elements
    cartIconBtn = document.getElementById('cart-icon-btn');
    cartCloseBtn = document.getElementById('cart-close-btn');
    cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
    checkoutTriggerBtn = document.getElementById('checkout-trigger-btn');
    checkoutCloseBtn = document.getElementById('checkout-close-btn');
    checkoutModalOverlay = document.getElementById('checkout-modal-overlay');
    placeOrderBtn = document.getElementById('place-order-btn');
    successContinueBtn = document.getElementById('success-continue-btn');
    checkoutForm = document.getElementById('shipping-form');
    themeBtn = document.getElementById('theme-toggle-btn');

    steps = {
        shipping: document.getElementById('step-shipping'),
        payment: document.getElementById('step-payment'),
        confirm: document.getElementById('step-confirm')
    };

    panels = {
        shipping: document.getElementById('panel-shipping'),
        payment: document.getElementById('panel-payment'),
        success: document.getElementById('panel-success')
    };

    // Render initial catalog & cart
    renderCatalog();
    updateHeaderCounts();
    renderCart();
    initCarousel();
    initCountdown();
    initDarkTheme();

    // ==============================================
    // A. CATEGORY TRIGGER FILTERING
    // ==============================================
    document.querySelectorAll('.nav-cat-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const cat = trigger.dataset.cat;
            activeCategory = cat;
            
            // Sync navigation active class
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            if (trigger.classList.contains('nav-link')) {
                trigger.classList.add('active');
            }
            
            document.getElementById('filter-category-select').value = cat;
            renderCatalog();
            
            // Scroll to catalog section
            document.getElementById('catalog-listing').scrollIntoView({ behavior: 'smooth' });
        });
    });

    document.getElementById('filter-category-select').addEventListener('change', (e) => {
        activeCategory = e.target.value;
        renderCatalog();
    });

    document.getElementById('filter-sort-select').addEventListener('change', () => {
        renderCatalog();
    });

    // ==============================================
    // B. REAL-TIME SEARCH BAR ACTION
    // ==============================================
    const searchInp = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    const handleSearch = () => {
        searchQuery = searchInp.value;
        renderCatalog();
        document.getElementById('catalog-listing').scrollIntoView({ behavior: 'smooth' });
    };

    searchBtn.addEventListener('click', handleSearch);
    searchInp.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // ==============================================
    // C. DELIVERABILITY PIN CODE CHECKER
    // ==============================================
    const pinCheckBtn = document.getElementById('pin-check-btn');
    const pinInput = document.getElementById('pin-input');
    const pinResult = document.getElementById('pin-check-result');

    pinCheckBtn.addEventListener('click', () => {
        const pin = pinInput.value.trim();
        if (pin.length !== 6 || isNaN(pin)) {
            pinResult.innerHTML = '<i class="fa-solid fa-circle-xmark" style="margin-right: 6px;"></i> Please enter a valid 6-digit PIN code.';
            pinResult.style.color = "#d93333";
            return;
        }

        if (pin.startsWith("623")) {
            pinResult.innerHTML = '<i class="fa-solid fa-circle-check" style="margin-right: 6px;"></i> Delivery Available! Free shipping & installation (Arrives in 1-2 days).';
            pinResult.style.color = "var(--color-success)";
        } else if (pin.startsWith("600") || pin.startsWith("625") || pin.startsWith("624")) {
            pinResult.innerHTML = '<i class="fa-solid fa-circle-check" style="margin-right: 6px;"></i> Shipping Available! Delivery in 3-4 days (₹750 delivery fee apply).';
            pinResult.style.color = "var(--color-secondary)";
        } else {
            pinResult.innerHTML = '<i class="fa-solid fa-triangle-exclamation" style="margin-right: 6px;"></i> Delivery available via premium cargo. Delivery time 5-7 days (Estimated charge: ₹1,500).';
            pinResult.style.color = "var(--color-accent)";
        }
    });

    // ==============================================
    // D. DARK MODE THEME SWITCHER
    // ==============================================
    themeBtn.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-theme');
        localStorage.setItem('at_dark_theme', isDark ? 'enabled' : 'disabled');
        themeBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        showToast(isDark ? 'Dark Mode Enabled' : 'Light Mode Enabled');
    });

    function initDarkTheme() {
        const themePref = localStorage.getItem('at_dark_theme');
        if (themePref === 'enabled') {
            document.body.classList.add('dark-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            document.body.classList.remove('dark-theme');
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    }

    // ==============================================
    // E. CART DRAWER & COUPON APPLY
    // ==============================================
    cartIconBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openCartDrawer();
    });
    
    const wishlistBtn = document.getElementById('wishlist-btn');
    wishlistBtn.addEventListener('click', (e) => {
        e.preventDefault();
        activeCategory = 'wishlist';
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        document.getElementById('filter-category-select').value = 'all';
        renderCatalog();
        document.getElementById('catalog-listing').scrollIntoView({ behavior: 'smooth' });
    });
    cartCloseBtn.addEventListener('click', closeCartDrawer);
    cartDrawerOverlay.addEventListener('click', (e) => {
        if (e.target === cartDrawerOverlay) closeCartDrawer();
    });

    const qvCloseBtn = document.getElementById('quickview-close-btn');
    const qvOverlay = document.getElementById('quickview-modal-overlay');
    qvCloseBtn.addEventListener('click', closeQuickView);
    qvOverlay.addEventListener('click', (e) => {
        if (e.target === qvOverlay) closeQuickView();
    });

    document.getElementById('cart-coupon-apply').addEventListener('click', () => {
        const code = document.getElementById('cart-coupon-input').value.trim().toUpperCase();
        if (code === 'AHAMED5') {
            discountPercent = 5;
            activeCoupon = code;
            showToast("Promo Applied: 5% Opening Discount!");

        } else {
            showToast("Invalid promo coupon code.");
            return;
        }
        renderCart();
    });

    document.getElementById('deal-cta-btn').addEventListener('click', () => {
        openQuickView(2); // King Bed
    });


    // ==============================================
    // G. ORDER TRACKING TIMELINE MODAL LOOKUP
    // ==============================================
    const trackOverlay = document.getElementById('track-modal-overlay');
    const trackClose = document.getElementById('track-close-btn');
    const trackInp = document.getElementById('track-order-input');
    const trackSubmit = document.getElementById('btn-track-submit');
    const trackResultBox = document.getElementById('track-result-box');

    const openTrackModal = (e) => {
        if(e) e.preventDefault();
        trackOverlay.classList.add('active');
        trackResultBox.style.display = 'none';
        trackInp.value = '';
        document.body.style.overflow = 'hidden';
    };

    const closeTrackModal = () => {
        trackOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    document.getElementById('nav-track-trigger').addEventListener('click', openTrackModal);
    document.getElementById('footer-track-trigger').addEventListener('click', openTrackModal);
    trackClose.addEventListener('click', closeTrackModal);
    trackOverlay.addEventListener('click', (e) => {
        if (e.target === trackOverlay) closeTrackModal();
    });

    trackSubmit.addEventListener('click', () => {
        const orderId = trackInp.value.trim().toUpperCase();
        if (orderId === '') return;

        const order = orders.find(o => o.orderId === orderId);
        if (!order) {
            showToast("Order ID not found.");
            return;
        }

        // Display results
        trackResultBox.style.display = 'block';
        document.getElementById('track-res-id').textContent = order.orderId;
        document.getElementById('track-res-amount').textContent = `₹${order.amount.toLocaleString('en-IN')}`;
        document.getElementById('track-res-desc').innerHTML = `<strong>Items:</strong> ${order.productDetails}<br><strong>Delivery Slot:</strong> ${order.slot}`;

        // Reset step indicators
        const steps = ['confirmed', 'packed', 'shipped', 'delivered'];
        steps.forEach(s => document.getElementById(`t-step-${s}`).classList.remove('done'));

        const status = order.status;
        document.getElementById('t-step-confirmed').classList.add('done');
        if (['Packed', 'Shipped', 'Delivered'].includes(status)) {
            document.getElementById('t-step-packed').classList.add('done');
        }
        if (['Shipped', 'Delivered'].includes(status)) {
            document.getElementById('t-step-shipped').classList.add('done');
        }
        if (status === 'Delivered') {
            document.getElementById('t-step-delivered').classList.add('done');
        }
    });

    // ==============================================
    // H. FLOATING SUPPORT CHATBOT SYSTEM
    // ==============================================
    const chatBubble = document.getElementById('chat-widget-bubble');
    const chatDrawer = document.getElementById('chat-widget-drawer');
    const chatMessagesLog = document.getElementById('chat-messages-log');
    const chatTextInput = document.getElementById('chat-text-input');
    const chatSendBtn = document.getElementById('chat-send-btn');

    chatBubble.addEventListener('click', () => chatDrawer.classList.toggle('active'));
    chatDrawer.querySelector('#chat-close-btn').addEventListener('click', () => chatDrawer.classList.remove('active'));

    const handleChatSend = () => {
        const text = chatTextInput.value.trim();
        if (text === '') return;

        appendMsg(text, 'user');
        chatTextInput.value = '';

        setTimeout(() => {
            const query = text.toLowerCase();
            let botReply = chatbotAnswers.default;
            
            if (query.includes("wood") || query.includes("material") || query.includes("quality")) {
                botReply = chatbotAnswers.wood;
            } else if (query.includes("warranty") || query.includes("guarantee")) {
                botReply = chatbotAnswers.warranty;
            } else if (query.includes("delivery") || query.includes("slot") || query.includes("ship")) {
                botReply = chatbotAnswers.delivery;
            } else if (query.includes("custom") || query.includes("fabric") || query.includes("wood type")) {
                botReply = chatbotAnswers.custom;
            } else if (query.includes("hi") || query.includes("hello")) {
                botReply = chatbotAnswers.hi;
            }
            
            appendMsg(botReply, 'bot');
        }, 800);
    };

    chatSendBtn.addEventListener('click', handleChatSend);
    chatTextInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChatSend();
    });

    function appendMsg(msg, sender) {
        const div = document.createElement('div');
        div.className = `chat-msg ${sender}`;
        div.textContent = msg;
        chatMessagesLog.appendChild(div);
        chatMessagesLog.scrollTop = chatMessagesLog.scrollHeight;
    }

    // ==============================================
    // I. Checkout modal logic
    // ==============================================
    checkoutTriggerBtn.addEventListener('click', () => {
        openCheckoutModal();
    });

    checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
    checkoutModalOverlay.addEventListener('click', (e) => {
        if (e.target === checkoutModalOverlay) closeCheckoutModal();
    });

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        shippingData = {
            name: document.getElementById('shipping-name').value,
            phone: document.getElementById('shipping-phone').value,
            email: document.getElementById('shipping-email').value,
            address: document.getElementById('shipping-address').value,
            city: document.getElementById('shipping-city').value,
            pin: document.getElementById('shipping-pin').value,
            slot: document.getElementById('delivery-slot').value,
            assembly: document.getElementById('assembly-check').checked
        };
        
        panels.shipping.classList.remove('active');
        panels.payment.classList.add('active');
        
        steps.shipping.className = 'step-item completed';
        steps.payment.className = 'step-item active';
        
        renderCheckoutSummary();
    });

    document.getElementById('shipping-cancel-btn').addEventListener('click', closeCheckoutModal);
    document.getElementById('payment-back-btn').addEventListener('click', () => {
        panels.payment.classList.remove('active');
        panels.shipping.classList.add('active');
        
        steps.shipping.className = 'step-item active';
        steps.payment.className = 'step-item';
    });

    // Payment method selector
    const paymentCards = document.querySelectorAll('.payment-option-card');
    paymentCards.forEach(card => {
        card.addEventListener('click', () => {
            paymentCards.forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            
            const radio = card.querySelector('input[type="radio"]');
            radio.checked = true;
            selectedPaymentMethod = card.dataset.method;
        });
    });

    placeOrderBtn.addEventListener('click', () => {
        panels.payment.classList.remove('active');
        panels.success.classList.add('active');
        
        steps.payment.className = 'step-item completed';
        steps.confirm.className = 'step-item active';
        
        const orderId = "AT-" + Math.floor(100000 + Math.random() * 900000);
        
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        let discount = Math.round(subtotal * (discountPercent / 100)) + discountFlat;
        const total = subtotal - discount;
        
        let itemsSummary = cart.map(item => {
            const product = products.find(p => p.id === item.id);
            return `${product ? product.title : 'Item'} (x${item.quantity})`;
        }).join(', ');

        const newOrder = {
            orderId: orderId,
            customerName: shippingData.name,
            phone: shippingData.phone,
            address: `${shippingData.address}, ${shippingData.city} - ${shippingData.pin}`,
            paymentMethod: selectedPaymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI Payment',
            slot: shippingData.slot === 'morning' ? 'Morning Slot (9:00 AM - 12:00 PM)' : 
                  shippingData.slot === 'afternoon' ? 'Afternoon Slot (1:00 PM - 5:00 PM)' : 
                  shippingData.slot === 'evening' ? 'Evening Slot (6:00 PM - 9:00 PM)' : 'Standard Delivery (Anytime)',
            assemblyBooked: shippingData.assembly,
            amount: total,
            status: "Confirmed",
            productDetails: itemsSummary
        };

        // Append to order timeline tracker database
        orders.unshift(newOrder);
        localStorage.setItem('at_orders', JSON.stringify(orders));

        // Fill Invoice UI
        document.getElementById('success-order-id').textContent = orderId;
        document.getElementById('success-name').textContent = shippingData.name;
        document.getElementById('success-slot').textContent = newOrder.slot;
        document.getElementById('success-assembly').textContent = shippingData.assembly ? "Booked (FREE)" : "Not Booked";
        document.getElementById('success-amount').textContent = `₹${total.toLocaleString('en-IN')}`;

        // Clear bag state
        cart = [];
        discountFlat = 0;
        discountPercent = 0;
        activeCoupon = null;
        document.getElementById('cart-coupon-input').value = '';
        localStorage.removeItem('at_cart');
        
        updateHeaderCounts();
        renderCart();
    });

    successContinueBtn.addEventListener('click', () => {
        closeCheckoutModal();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Global Modal Close Event Delegation
    document.addEventListener('click', (e) => {
        if (e.target.closest('#quickview-close-btn')) {
            closeQuickView();
        }
        if (e.target.closest('#checkout-close-btn')) {
            closeCheckoutModal();
        }
        if (e.target.closest('#track-close-btn')) {
            closeTrackModal();
        }
    });
});

// ==============================================
// 12. DYNAMIC LAYOUT GENERATOR FUNCTIONS
// ==============================================
function renderCatalog() {
    const grid = document.getElementById('catalog-grid');
    grid.innerHTML = '';
    
    let filtered = products;
    
    if (activeCategory === 'wishlist') {
        filtered = filtered.filter(p => wishlist.includes(p.id));
    } else if (activeCategory !== 'all') {
        filtered = filtered.filter(p => p.category === activeCategory);
    }
    
    if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query)
        );
    }

    const sortVal = document.getElementById('filter-sort-select').value;
    if (sortVal === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
        const noMatchMsg = activeCategory === 'wishlist' 
            ? 'Your wishlist is currently empty. Click the heart icon on any product to add it here!' 
            : 'No products matches search filter settings.';
        grid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding: 50px 0; color:var(--color-text-light);">
            <i class="fa-solid fa-box-open" style="font-size: 44px; margin-bottom:15px; display:block;"></i>
            <h3>${noMatchMsg}</h3>
        </div>`;
        return;
    }

    filtered.forEach(p => {
        const isWish = wishlist.includes(p.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-badge">${p.badge}</div>
            <button class="product-wishlist-btn" onclick="toggleWish(${p.id})">
                <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart" style="${isWish ? 'color: var(--color-accent);' : ''}"></i>
            </button>
            <div class="product-image-wrapper">
                <img src="${p.image}" alt="${p.title}">
                <div class="product-hover-actions">
                    <button class="hover-btn" onclick="openQuickView(${p.id})"><i class="fa-regular fa-eye"></i> Details</button>
                    <button class="hover-btn" onclick="addToCart(${p.id})"><i class="fa-solid fa-basket-shopping"></i> Add</button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-vendor">${p.vendor}</span>
                <h3 class="product-title" onclick="openQuickView(${p.id})">${p.title}</h3>
                <div class="product-rating">
                    ${getStars(p.rating)}
                    <span style="color:var(--color-text-light); font-size:11px; margin-left:5px;">(${p.reviewsCount})</span>
                </div>
                <div class="product-price-row">
                    <span class="product-price">₹${p.price.toLocaleString('en-IN')}</span>
                    <span class="product-compare-price">₹${p.comparePrice.toLocaleString('en-IN')}</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function getStars(rating) {
    let html = '';
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    for (let i = 1; i <= 5; i++) {
        if (i <= full) html += '<i class="fa-solid fa-star"></i>';
        else if (i === full + 1 && half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
        else html += '<i class="fa-regular fa-star"></i>';
    }
    return html;
}

function updateHeaderCounts() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;
    document.getElementById('cart-drawer-count').textContent = totalItems;
    document.getElementById('wishlist-count').textContent = wishlist.length;
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty-message">
                <i class="fa-solid fa-bag-shopping" style="font-size:36px; color:var(--color-border); margin-bottom:12px; display:block;"></i>
                <p>Shopping bag drawer is empty.</p>
            </div>
        `;
        document.getElementById('cart-subtotal').textContent = "₹0";
        checkoutTriggerBtn.disabled = true;
        checkoutTriggerBtn.style.opacity = 0.5;
        return;
    }

    checkoutTriggerBtn.disabled = false;
    checkoutTriggerBtn.style.opacity = 1;
    let subtotal = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;

        const itemPrice = item.price || product.price;
        subtotal += itemPrice * item.quantity;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-image"><img src="${product.image}" alt="${product.title}"></div>
            <div class="cart-item-details">
                <h4 class="cart-item-title">${product.title}</h4>
                ${item.wood ? `<p style="font-size:10px; color:var(--color-text-light); text-transform:uppercase;">Wood: ${item.wood} | Upholstery: ${item.fabric}</p>` : ''}
                <div class="cart-item-price">₹${itemPrice.toLocaleString('en-IN')}</div>
                <div class="cart-item-actions">
                    <div class="quantity-selector">
                        <button class="quantity-btn" onclick="updateQty(${item.id}, -1)">-</button>
                        <span class="quantity-val">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeCartItem(${item.id})">Remove</button>
                </div>
            </div>
        `;
        container.appendChild(div);
    });

    let discount = Math.round(subtotal * (discountPercent / 100)) + discountFlat;
    document.getElementById('cart-subtotal').textContent = `₹${(subtotal - discount).toLocaleString('en-IN')}`;
}

window.addToCart = function(productId, qty = 1, wood = null, fabric = null, customPrice = null) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId && item.wood === wood && item.fabric === fabric);
    const finalPrice = customPrice || product.price;

    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({
            id: productId,
            quantity: qty,
            price: finalPrice,
            wood: wood,
            fabric: fabric
        });
    }

    localStorage.setItem('at_cart', JSON.stringify(cart));
    updateHeaderCounts();
    renderCart();
    showToast(`Added "${product.title}" to Shopping Bag.`);
    openCartDrawer();
};

window.updateQty = function(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        window.removeCartItem(productId);
    } else {
        localStorage.setItem('at_cart', JSON.stringify(cart));
        updateHeaderCounts();
        renderCart();
    }
};

window.removeCartItem = function(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('at_cart', JSON.stringify(cart));
    updateHeaderCounts();
    renderCart();
    showToast("Item removed.");
};

window.toggleWish = function(productId) {
    const idx = wishlist.indexOf(productId);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        showToast("Removed from wishlist.");
    } else {
        wishlist.push(productId);
        showToast("Added to wishlist.");
    }
    localStorage.setItem('at_wishlist', JSON.stringify(wishlist));
    updateHeaderCounts();
    renderCatalog();
};

function openCartDrawer() {
    document.getElementById('cart-drawer-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeCartDrawer() {
    document.getElementById('cart-drawer-overlay').classList.remove('active');
    document.body.style.overflow = 'auto';
}

window.openQuickView = function(productId) {
    const p = products.find(prod => prod.id === productId);
    if (!p) return;

    const modalContent = document.getElementById('quickview-modal-content');
    
    // Product Customizer Option (Only show for Teak Furniture products)
    const isFurniture = p.category === 'furniture';
    const customizerHTML = isFurniture ? `
        <div class="customizer-box">
            <h4><i class="fa-solid fa-palette" style="color: var(--color-secondary); margin-right: 8px;"></i>Solid Wood & Fabric Customizer</h4>
            
            <div class="customizer-option">
                <label>Wood Finish Choice</label>
                <div class="customizer-btns" id="cust-wood-opts">
                    <button class="customizer-btn active" data-add="0">Standard Teak</button>
                    <button class="customizer-btn" data-add="5000">Premium Walnut (+₹5k)</button>
                    <button class="customizer-btn" data-add="8000">Royal Rosewood (+₹8k)</button>
                </div>
            </div>

            <div class="customizer-option">
                <label>Fabric / Upholstery Choice</label>
                <div class="customizer-btns" id="cust-fabric-opts">
                    <button class="customizer-btn active" data-add="0">Cream Linen</button>
                    <button class="customizer-btn" data-add="2000">Royal Velvet (+₹2k)</button>
                    <button class="customizer-btn" data-add="4000">Classic Leather (+₹4k)</button>
                </div>
            </div>
        </div>
    ` : '';

    let specsHtml = '<table style="width:100%; border-collapse: collapse; margin-top:15px; font-size:12px;">';
    for (const [key, val] of Object.entries(p.specifications)) {
        specsHtml += `<tr style="border-bottom: 1px solid var(--color-border);"><td style="padding:6px 0; font-weight:700; color:var(--color-primary); width:35%;">${key}</td><td style="padding:6px 0; color:var(--color-text-light);">${val}</td></tr>`;
    }
    specsHtml += '</table>';

    modalContent.innerHTML = `
        <div class="quickview-image-panel">
            <img src="${p.image}" alt="${p.title}">
        </div>
        <div class="quickview-info-panel">
            <span class="product-vendor">${p.vendor}</span>
            <h2 style="margin: 5px 0 10px; font-family:var(--font-heading);">${p.title}</h2>
            
            <div class="product-rating">
                ${getStars(p.rating)}
                <span style="color:var(--color-text-light); font-size:11px; margin-left:8px;">(${p.reviewsCount} Reviews)</span>
            </div>

            <div class="quickview-price-row">
                <span class="quickview-price" id="qv-price-val">₹${p.price.toLocaleString('en-IN')}</span>
                <span class="quickview-compare-price">₹${p.comparePrice.toLocaleString('en-IN')}</span>
            </div>

            <div class="quickview-description">${p.description}</div>
            
            ${customizerHTML}

            <h4 style="margin-top:20px; font-size:13px;">Specifications Table:</h4>
            ${specsHtml}

            <div class="quickview-actions" style="margin-top: 25px;">
                <div class="quickview-quantity">
                    <button id="qv-dec-btn">-</button>
                    <input type="text" id="qv-qty-input" value="1" readonly>
                    <button id="qv-inc-btn">+</button>
                </div>
                <button class="quickview-add-btn" id="qv-add-bag-btn"><i class="fa-solid fa-basket-shopping"></i> Add to Bag</button>
            </div>
        </div>
    `;

    // Calculate dynamic customizer pricing
    let basePrice = p.price;
    let woodAddon = 0;
    let fabricAddon = 0;
    let selectedWood = "Standard Teak";
    let selectedFabric = "Cream Linen";

    if (isFurniture) {
        const woodBtns = modalContent.querySelectorAll('#cust-wood-opts .customizer-btn');
        const fabricBtns = modalContent.querySelectorAll('#cust-fabric-opts .customizer-btn');

        woodBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                woodBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                woodAddon = parseInt(btn.dataset.add);
                selectedWood = btn.textContent.split(" (+")[0];
                updatePrice();
            });
        });

        fabricBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                fabricBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                fabricAddon = parseInt(btn.dataset.add);
                selectedFabric = btn.textContent.split(" (+")[0];
                updatePrice();
            });
        });
    }

    function updatePrice() {
        const priceVal = document.getElementById('qv-price-val');
        const total = basePrice + woodAddon + fabricAddon;
        priceVal.textContent = `₹${total.toLocaleString('en-IN')}`;
    }

    const qtyInp = document.getElementById('qv-qty-input');
    document.getElementById('qv-dec-btn').addEventListener('click', () => {
        let val = parseInt(qtyInp.value);
        if (val > 1) qtyInp.value = val - 1;
    });
    document.getElementById('qv-inc-btn').addEventListener('click', () => {
        qtyInp.value = parseInt(qtyInp.value) + 1;
    });

    document.getElementById('qv-add-bag-btn').addEventListener('click', () => {
        const qty = parseInt(qtyInp.value);
        const finalPrice = basePrice + woodAddon + fabricAddon;
        
        window.addToCart(
            p.id, 
            qty, 
            isFurniture ? selectedWood : null, 
            isFurniture ? selectedFabric : null, 
            finalPrice
        );
        closeQuickView();
    });

    document.getElementById('quickview-modal-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
};

function closeQuickView() {
    document.getElementById('quickview-modal-overlay').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function openCheckoutModal() {
    closeCartDrawer();
    panels.shipping.classList.add('active');
    panels.payment.classList.remove('active');
    panels.success.classList.remove('active');

    steps.shipping.className = 'step-item active';
    steps.payment.className = 'step-item';
    steps.confirm.className = 'step-item';

    checkoutForm.reset();
    document.getElementById('shipping-city').value = "Paramakudi";
    document.getElementById('shipping-pin').value = "623707";
    document.getElementById('assembly-check').checked = true;

    document.getElementById('checkout-modal-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
    document.getElementById('checkout-modal-overlay').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function renderCheckoutSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('summary-subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;

    let discount = Math.round(subtotal * (discountPercent / 100)) + discountFlat;
    document.getElementById('summary-discount').textContent = `-₹${discount.toLocaleString('en-IN')}`;

    const total = subtotal - discount;
    document.getElementById('summary-total').textContent = `₹${total.toLocaleString('en-IN')}`;
    placeOrderBtn.textContent = `Place Order (₹${total.toLocaleString('en-IN')})`;
}

// Carousel Carousel logic
const slider = document.getElementById('hero-slider');
let currentSlide = 0;
let slideInterval;

function initCarousel() {
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('slider-dots');
    
    dotsContainer.innerHTML = '';
    slides.forEach((_, idx) => {
        const dot = document.createElement('div');
        dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => showSlide(idx));
        dotsContainer.appendChild(dot);
    });
    
    startTimer();
    
    document.getElementById('slider-prev').addEventListener('click', () => showSlide(currentSlide - 1));
    document.getElementById('slider-next').addEventListener('click', () => showSlide(currentSlide + 1));
}

function showSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = (index + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    
    clearInterval(slideInterval);
    startTimer();
}

function startTimer() {
    slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
    }, 6000);
}

// Countdown timer Deal of the week
function initCountdown() {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 3); 
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minsEl = document.getElementById('mins');
    const secsEl = document.getElementById('secs');
    
    function updateCountdown() {
        const diff = targetDate - new Date().getTime();
        
        if (diff <= 0) {
            targetDate.setDate(targetDate.getDate() + 3);
            return;
        }
        
        daysEl.textContent = Math.floor(diff / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
        hoursEl.textContent = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
        minsEl.textContent = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
        secsEl.textContent = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-bell"></i> ${message}`;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s forwards reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
