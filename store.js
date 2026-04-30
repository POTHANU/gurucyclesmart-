// Initial Product Data (Seed)
const defaultProducts = [
    { id: 1, name: "Hero Sprint Pro", price: "14,500", image: "assets/sports_cycle.png", age: "adults", specs: ["Alloy Frame", "21 Shimano Gears"] },
    { id: 2, name: "BSA Ladybird", price: "7,200", image: "assets/commuter_cycle.png", age: "teens", specs: ["Ergonomic Design", "Comfort Seat"] },
    { id: 3, name: "Atlas Kids X", price: "4,800", image: "assets/kids_cycle.png", age: "kids", specs: ["Safety Wheels", "Vibrant Colors"] },
    { id: 4, name: "Hero Lectro E-Bike", price: "28,500", image: "assets/electric_cycle.png", age: "adults", specs: ["40km Range", "Lithium Battery"] },
    { id: 5, name: "Hercules Roadeo", price: "11,900", image: "assets/sports_cycle.png", age: "teens", specs: ["Steel Frame", "Dual Disc Brakes"] },
    { id: 6, name: "Firefox Vento", price: "18,000", image: "assets/commuter_cycle.png", age: "adults", specs: ["Lightweight Alloy", "Premium Tires"] },
    { id: 7, name: "BSA Champ", price: "5,500", image: "assets/kids_cycle.png", age: "kids", specs: ["Chain Guard", "Caliper Brakes"] },
    { id: 8, name: "Emotorad E-Bike", price: "35,000", image: "assets/electric_cycle.png", age: "adults", specs: ["60km Range", "Smart LED Display"] }
];

// Initialize localStorage if empty
if (!localStorage.getItem('guru_products_v3')) {
    localStorage.setItem('guru_products_v3', JSON.stringify(defaultProducts));
}

// Function to get all products
function getProducts() {
    return JSON.parse(localStorage.getItem('guru_products_v3')) || [];
}

// Function to save products
function saveProducts(products) {
    localStorage.setItem('guru_products_v3', JSON.stringify(products));
}

// Helper: Get Orders & Coupons (for storefront checkout validation)
function getOrders() { return JSON.parse(localStorage.getItem('guru_orders_v3')) || []; }
function saveOrders(orders) { localStorage.setItem('guru_orders_v3', JSON.stringify(orders)); }
function getCoupons() { return JSON.parse(localStorage.getItem('guru_coupons_v3')) || []; }

// Inject Checkout Modal Styles dynamically
const style = document.createElement('style');
style.innerHTML = `
    .sf-modal-overlay { position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:9999; display:none; justify-content:center; align-items:center; backdrop-filter:blur(5px); }
    .sf-modal { background:#1a1a24; padding:30px; border-radius:12px; width:90%; max-width:400px; color:#fff; border:1px solid #3a3a4e; box-shadow:0 20px 40px rgba(0,0,0,0.5); font-family:sans-serif; text-align:left; }
    .sf-modal h2 { margin-bottom:20px; font-size:24px; color:#e11d48; text-transform:uppercase; font-weight:800; }
    .sf-group { margin-bottom:15px; }
    .sf-group label { display:block; font-size:12px; color:#888; margin-bottom:5px; text-transform:uppercase; letter-spacing:1px; }
    .sf-input { width:100%; padding:10px 15px; border-radius:6px; border:1px solid #3a3a4e; background:#0f0f16; color:#fff; font-size:14px; outline:none; }
    .sf-input:focus { border-color:#e11d48; }
    .sf-row { display:flex; gap:10px; }
    .sf-btn { background:#e11d48; color:white; padding:12px; border:none; border-radius:6px; width:100%; font-weight:700; cursor:pointer; font-size:16px; text-transform:uppercase; margin-top:10px; transition:0.3s; }
    .sf-btn:hover { background:#be123c; }
    .sf-btn-outline { background:transparent; border:1px solid #3a3a4e; color:#888; margin-top:5px; }
    .sf-btn-outline:hover { color:#fff; border-color:#fff; }
    .sf-summary { background:#0f0f16; padding:15px; border-radius:6px; margin:20px 0; border:1px solid #3a3a4e; }
    .sf-summary-row { display:flex; justify-content:space-between; margin-bottom:8px; font-size:14px; }
    .sf-total { border-top:1px dashed #3a3a4e; padding-top:8px; margin-top:8px; font-size:18px; font-weight:bold; color:#e11d48; }
    .sf-coupon-msg { font-size:12px; margin-top:5px; }
    
    .sf-success-view { display:none; text-align:center; padding:20px 0; }
    .sf-success-icon { font-size:48px; color:#10b981; margin-bottom:15px; }
    .sf-order-code { background:#0f0f16; border:1px dashed #10b981; padding:15px; font-size:24px; font-weight:900; letter-spacing:2px; color:#10b981; margin:20px 0; border-radius:8px; }
`;
document.head.appendChild(style);

// Inject Modal HTML
const modalHTML = `
    <div class="sf-modal-overlay" id="checkoutModal">
        <div class="sf-modal">
            
            <div id="checkoutFormView">
                <h2>Complete Order</h2>
                <div id="checkoutProductInfo" style="margin-bottom:15px; font-weight:bold; font-size:18px;"></div>
                
                <div class="sf-group">
                    <label>Full Name</label>
                    <input type="text" id="coName" class="sf-input" placeholder="Rahul Sharma" required>
                </div>
                <div class="sf-group">
                    <label>WhatsApp Number</label>
                    <input type="tel" id="coPhone" class="sf-input" placeholder="+91 9876543210" required>
                </div>
                <div class="sf-row">
                    <div class="sf-group" style="flex:1;">
                        <label>Quantity</label>
                        <input type="number" id="coQty" class="sf-input" value="1" min="1">
                    </div>
                    <div class="sf-group" style="flex:2;">
                        <label>Promo Code</label>
                        <div class="sf-row">
                            <input type="text" id="coCoupon" class="sf-input" placeholder="SAVE10" style="text-transform:uppercase;">
                            <button class="sf-btn" id="coApplyBtn" style="width:auto; margin:0; padding:0 15px; font-size:12px;">Apply</button>
                        </div>
                        <div id="coCouponMsg" class="sf-coupon-msg"></div>
                    </div>
                </div>

                <div class="sf-summary">
                    <div class="sf-summary-row"><span>Price per unit:</span> <span id="coPriceLabel">₹0</span></div>
                    <div class="sf-summary-row"><span>Quantity:</span> <span id="coQtyLabel">1</span></div>
                    <div class="sf-summary-row" id="coDiscountRow" style="display:none; color:#10b981;"><span>Discount:</span> <span id="coDiscountLabel">-₹0</span></div>
                    <div class="sf-summary-row sf-total"><span>Total to Pay:</span> <span id="coTotalLabel">₹0</span></div>
                </div>

                <button class="sf-btn" id="coSubmitBtn">Place Order</button>
                <button class="sf-btn sf-btn-outline" id="coCancelBtn">Cancel</button>
            </div>

            <div id="checkoutSuccessView" class="sf-success-view">
                <i class="fa-solid fa-circle-check sf-success-icon"></i>
                <h2 style="color:#fff; font-size:22px;">Order Reserved!</h2>
                <p style="color:#888; font-size:14px;">Please take a screenshot or note down your Order ID:</p>
                <div class="sf-order-code" id="coOrderCodeDisplay">#GURU-0000</div>
                <p style="color:#888; font-size:13px; margin-bottom:20px;">We need to finalize the payment via WhatsApp.</p>
                
                <button class="sf-btn" id="coProceedWaBtn" style="background:#25D366;"><i class="fa-brands fa-whatsapp"></i> Proceed to WhatsApp</button>
                <button class="sf-btn sf-btn-outline" id="coCloseSuccessBtn">Close</button>
            </div>

        </div>
    </div>
`;
document.body.insertAdjacentHTML('beforeend', modalHTML);

let currentCheckoutProduct = null;
let currentDiscountAmt = 0;
let basePrice = 0;
let generatedWhatsAppMsg = "";

// Function to render products in the main storefront (products.html & index.html)
function renderStorefrontProducts(limit = null) {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;
    
    let products = getProducts();
    if (limit) products = products.slice(0, limit);
    
    productGrid.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-age', product.age);
        
        const isOutOfStock = product.stock <= 0;
        const stockBadge = isOutOfStock ? `<div class="product-tag" style="background:#e11d48; color:white;">Out of Stock</div>` : `<div class="product-tag" style="text-transform: capitalize;">${product.age}</div>`;
        const btnHtml = isOutOfStock 
            ? `<button class="btn btn-outline" disabled style="opacity:0.5; cursor:not-allowed;">Out of Stock</button>`
            : `<button class="btn btn-outline buy-now-btn" data-id="${product.id}"><i class="fa-brands fa-whatsapp"></i> Buy Now</button>`;

        card.innerHTML = `
            ${stockBadge}
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <ul class="product-specs">
                    <li><i class="fa-solid fa-check"></i> ${product.specs[0]}</li>
                    <li><i class="fa-solid fa-check"></i> ${product.specs[1]}</li>
                </ul>
                <div class="product-bottom">
                    <div class="product-price">₹${product.price}</div>
                    ${btnHtml}
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });

    // Attach Checkout Handlers
    document.querySelectorAll('.buy-now-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const prodId = parseInt(btn.getAttribute('data-id'));
            const prods = getProducts();
            const p = prods.find(x => x.id === prodId);
            if(!p) return;

            currentCheckoutProduct = p;
            basePrice = parseInt(p.price.toString().replace(/,/g,''));
            currentDiscountAmt = 0;

            document.getElementById('checkoutProductInfo').textContent = p.name;
            document.getElementById('coPriceLabel').textContent = `₹${basePrice.toLocaleString('en-IN')}`;
            document.getElementById('coQty').value = 1;
            document.getElementById('coQty').max = p.stock;
            document.getElementById('coCoupon').value = '';
            document.getElementById('coCouponMsg').textContent = '';
            document.getElementById('coDiscountRow').style.display = 'none';
            
            document.getElementById('checkoutFormView').style.display = 'block';
            document.getElementById('checkoutSuccessView').style.display = 'none';
            
            updateCheckoutTotals();
            document.getElementById('checkoutModal').style.display = 'flex';
        });
    });
}

function updateCheckoutTotals() {
    let qty = parseInt(document.getElementById('coQty').value) || 1;
    if(currentCheckoutProduct && qty > currentCheckoutProduct.stock) {
        qty = currentCheckoutProduct.stock;
        document.getElementById('coQty').value = qty;
        alert(`Only ${qty} units available in stock.`);
    }

    const subtotal = basePrice * qty;
    const finalTotal = subtotal - currentDiscountAmt;

    document.getElementById('coQtyLabel').textContent = qty;
    document.getElementById('coTotalLabel').textContent = `₹${finalTotal.toLocaleString('en-IN')}`;
}

document.getElementById('coQty').addEventListener('input', () => {
    currentDiscountAmt = 0; // Reset coupon if qty changes
    document.getElementById('coDiscountRow').style.display = 'none';
    document.getElementById('coCouponMsg').textContent = '';
    updateCheckoutTotals();
});

document.getElementById('coApplyBtn').addEventListener('click', () => {
    const code = document.getElementById('coCoupon').value.toUpperCase();
    const qty = parseInt(document.getElementById('coQty').value) || 1;
    const subtotal = basePrice * qty;
    const msgEl = document.getElementById('coCouponMsg');
    
    const coupons = getCoupons();
    const cp = coupons.find(c => c.code === code && c.active);

    if(!cp) {
        msgEl.textContent = 'Invalid or expired coupon';
        msgEl.style.color = '#e11d48';
        currentDiscountAmt = 0;
    } else if(cp.minOrder && subtotal < cp.minOrder) {
        msgEl.textContent = `Requires minimum purchase of ₹${cp.minOrder}`;
        msgEl.style.color = '#e11d48';
        currentDiscountAmt = 0;
    } else {
        msgEl.textContent = 'Coupon applied successfully!';
        msgEl.style.color = '#10b981';
        
        if(cp.type === 'percentage') currentDiscountAmt = subtotal * (cp.value / 100);
        else currentDiscountAmt = cp.value;
        
        document.getElementById('coDiscountRow').style.display = 'flex';
        document.getElementById('coDiscountLabel').textContent = `-₹${currentDiscountAmt.toLocaleString('en-IN')}`;
    }
    updateCheckoutTotals();
});

document.getElementById('coCancelBtn').addEventListener('click', () => {
    document.getElementById('checkoutModal').style.display = 'none';
});

document.getElementById('coSubmitBtn').addEventListener('click', () => {
    const name = document.getElementById('coName').value.trim();
    const phone = document.getElementById('coPhone').value.trim();
    const qty = parseInt(document.getElementById('coQty').value) || 1;

    if(!name || !phone) {
        alert("Please enter your name and phone number.");
        return;
    }

    const subtotal = basePrice * qty;
    const finalTotal = subtotal - currentDiscountAmt;
    const orderId = `#GURU-${Math.floor(1000 + Math.random() * 9000)}`;

    // Generate Order in Admin Dashboard
    const newOrd = {
        id: orderId,
        customer: name,
        email: '-',
        phone: phone,
        product: currentCheckoutProduct.name,
        qty: qty,
        amount: finalTotal > 0 ? finalTotal : 0,
        date: new Date().toISOString(),
        status: 'pending' // Defaults to unfulfilled in admin
    };

    const orders = getOrders();
    orders.push(newOrd);
    saveOrders(orders);

    // Deduct Stock from Product
    const prods = getProducts();
    const pIdx = prods.findIndex(p => p.id === currentCheckoutProduct.id);
    if(pIdx > -1) {
        prods[pIdx].stock -= qty;
        saveProducts(prods);
    }

    // Prepare WhatsApp Message globally for the next step
    let msg = `*NEW ORDER: ${orderId}*\n\n`;
    msg += `*Customer:* ${name}\n`;
    msg += `*Phone:* ${phone}\n\n`;
    msg += `*Product:* ${currentCheckoutProduct.name}\n`;
    msg += `*Quantity:* ${qty}\n`;
    if(currentDiscountAmt > 0) {
        msg += `*Discount Applied:* ₹${currentDiscountAmt}\n`;
    }
    msg += `*Total Amount:* ₹${finalTotal.toLocaleString('en-IN')}\n\n`;
    msg += `Please confirm my order. Thank you!`;
    
    generatedWhatsAppMsg = msg;

    // Show Success View instead of instant redirect
    document.getElementById('checkoutFormView').style.display = 'none';
    document.getElementById('coOrderCodeDisplay').textContent = orderId;
    document.getElementById('checkoutSuccessView').style.display = 'block';
    
    renderStorefrontProducts(); // Re-render to update stock badges if it hit 0
});

document.getElementById('coProceedWaBtn').addEventListener('click', () => {
    const adminPhone = "918688750044";
    document.getElementById('checkoutModal').style.display = 'none';
    window.open(`https://wa.me/${adminPhone}?text=${encodeURIComponent(generatedWhatsAppMsg)}`, '_blank');
});

document.getElementById('coCloseSuccessBtn').addEventListener('click', () => {
    document.getElementById('checkoutModal').style.display = 'none';
});
