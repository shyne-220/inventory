// Mock Data
let products = [
    { id: 1, name: "Laptop", price: 8000, qty: 5, supplier: "TechCorp" },
    { id: 2, name: "Mouse", price: 150, qty: 50, supplier: "PeripheralsInc" },
    { id: 3, name: "Keyboard", price: 250, qty: 8, supplier: "PeripheralsInc" }
];

let suppliers = [
    { name: "TechCorp", contact: "024-000-0000" },
    { name: "PeripheralsInc", contact: "055-000-0000" }
];

let salesLog = [];
let dailySalesTotal = 0;

// 1. LOGIN LOGIC
function login() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if(user === "admin" && pass === "admin") {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('sidebar').style.display = 'flex';
        document.getElementById('main-content').style.display = 'block';
        initSystem();
    } else {
        document.getElementById('login-error').style.display = 'block';
    }
}

function logout() {
    location.reload();
}

// NAVIGATION
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(div => div.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    refreshUI();
}

// SYSTEM INITIALIZATION
function initSystem() {
    refreshUI();
    document.getElementById('sale-product').addEventListener('change', updateSaleTotal);
    document.getElementById('sale-qty').addEventListener('input', updateSaleTotal);
}

// UI REFRESHER
function refreshUI() {
    // 1. Update Inventory Table
    const invTable = document.getElementById('inventory-table');
    const saleSelect = document.getElementById('sale-product');
    
    invTable.innerHTML = '';
    saleSelect.innerHTML = '<option value="">-- Select Product --</option>';
    
    let totalStock = 0;
    let lowStockCount = 0;

    products.forEach((p, index) => {
        const row = invTable.insertRow();
        if(p.qty < 10) {
            row.classList.add('low-stock');
            lowStockCount++;
        }
        row.innerHTML = `
            <td>${p.name}</td>
            <td>GH₵ ${p.price.toFixed(2)}</td>
            <td>${p.qty}</td>
            <td>${p.supplier}</td>
            <td>${p.qty < 10 ? 'LOW STOCK' : 'OK'}</td>
        `;

        const option = document.createElement('option');
        option.value = index;
        option.text = `${p.name} (GH₵ ${p.price}) - Stock: ${p.qty}`;
        saleSelect.add(option);

        totalStock += parseInt(p.qty);
    });

    // 2. Update Dashboard
    document.getElementById('dash-total-sales').innerText = `GH₵ ${dailySalesTotal.toFixed(2)}`;
    document.getElementById('dash-stock-count').innerText = totalStock;
    document.getElementById('dash-low-stock').innerText = lowStockCount;

    // 3. Update Supplier Table
    const supTable = document.getElementById('supplier-table');
    supTable.innerHTML = '';
    suppliers.forEach(s => {
        let suppliedProds = products.filter(p => p.supplier === s.name).map(p => p.name).join(", ");
        supTable.innerHTML += `<tr><td>${s.name}</td><td>${s.contact}</td><td>${suppliedProds || 'None'}</td></tr>`;
    });

    // 4. Update Reports Table
    const repTable = document.getElementById('sales-log-table');
    repTable.innerHTML = '';
    salesLog.forEach(log => {
        repTable.innerHTML += `
            <tr>
                <td>${log.time}</td>
                <td>${log.item}</td>
                <td>${log.qty}</td>
                <td>GH₵ ${log.total.toFixed(2)}</td>
            </tr>`;
    });
}

// SALES LOGIC
function updateSaleTotal() {
    const index = document.getElementById('sale-product').value;
    const qty = document.getElementById('sale-qty').value;
    
    if(index !== "") {
        const price = products[index].price;
        document.getElementById('sale-total').innerText = (price * qty).toFixed(2);
    }
}

function processSale() {
    const index = document.getElementById('sale-product').value;
    const qty = parseInt(document.getElementById('sale-qty').value);

    if(index === "" || qty <= 0) {
        alert("Please select a product and valid quantity.");
        return;
    }

    if(products[index].qty < qty) {
        alert("Not enough stock available!");
        return;
    }

    products[index].qty -= qty;
    const total = products[index].price * qty;
    dailySalesTotal += total;

    salesLog.push({
        time: new Date().toLocaleTimeString(),
        item: products[index].name,
        qty: qty,
        total: total
    });

    alert("Sale Saved!");
    document.getElementById('sale-qty').value = 1;
    document.getElementById('sale-total').innerText = "0.00";
    refreshUI();
}

// ADD PRODUCT LOGIC
function addProduct() {
    const name = document.getElementById('new-prod-name').value;
    const qty = document.getElementById('new-prod-qty').value;
    const price = document.getElementById('new-prod-price').value;
    const sup = document.getElementById('new-prod-supplier').value;

    if(name && qty && price) {
        products.push({
            id: products.length + 1,
            name: name,
            qty: parseInt(qty),
            price: parseFloat(price),
            supplier: sup
        });
        alert("Product Added");
        refreshUI();
    } else {
        alert("Please fill all fields");
    }
}

// ADD SUPPLIER LOGIC
function addSupplier() {
    const name = document.getElementById('sup-name').value;
    const contact = document.getElementById('sup-contact').value;
    if(name) {
        suppliers.push({name: name, contact: contact});
        refreshUI();
    }
}