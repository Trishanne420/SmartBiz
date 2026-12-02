function login() {
    const u = document.getElementById('username').value.trim();
    const p = document.getElementById('password').value.trim();

    if (u !== '' && p !== '') {
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('app').style.display = 'block';
    } else {
        alert('Please enter a username and password.');
    }
}

function logout() {
    document.getElementById('app').style.display = 'none';
    document.getElementById('loginPage').style.display = 'flex';
}

function showPage(id, btn) {
    document.querySelectorAll('.page').forEach(x => x.classList.remove('active'));

    document.getElementById(id).classList.add('active');

    document.querySelectorAll('.nav button').forEach(x => x.classList.remove('active'));

    btn.classList.add('active');

    document.getElementById('pageTitle').textContent =
        id.charAt(0).toUpperCase() + id.slice(1);
}

let productTotal = 35;

function renderProducts() {
    const rows = document.getElementById('productRows');
    const saved = JSON.parse(localStorage.getItem('smartbizProducts') || '[]');

    if (saved.length === 0) {
        saved.push({ name: 'Notebook', price: 50, stock: 40 });
        saved.push({ name: 'Ballpen', price: 15, stock: 80 });

        localStorage.setItem('smartbizProducts', JSON.stringify(saved));
    }

    rows.innerHTML = saved.map((item, index) => `
        <tr>
            <td>${escapeHtml(item.name)}</td>
            <td>₱${Number(item.price).toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
            <td>${Number(item.stock)}</td>
            <td>
                <button onclick="deleteProduct(${index})"
                style="background:#fee2e2;color:#b91c1c;padding:6px 9px;border-radius:6px">
                    Delete
                </button>
            </td>
        </tr>
    `).join('');

    document.getElementById('productCount').textContent = productTotal + saved.length - 2;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function addProduct() {
    const name = document.getElementById('pname').value.trim();
    const price = document.getElementById('pprice').value;
    const stock = document.getElementById('pstock').value;

    if (name === '' || price === '' || stock === '') {
        alert('Please enter the product name, price, and stock.');
        return;
    }

    if (Number(price) < 0 || Number(stock) < 0) {
        alert('Price and stock cannot be negative.');
        return;
    }

    const saved = JSON.parse(localStorage.getItem('smartbizProducts') || '[]');

    saved.push({
        name: name,
        price: Number(price),
        stock: Number(stock)
    });

    localStorage.setItem('smartbizProducts', JSON.stringify(saved));

    renderProducts();

    document.getElementById('pname').value = '';
    document.getElementById('pprice').value = '';
    document.getElementById('pstock').value = '';

    alert('Product added successfully!');
}

function deleteProduct(index) {
    const saved = JSON.parse(localStorage.getItem('smartbizProducts') || '[]');

    saved.splice(index, 1);

    localStorage.setItem('smartbizProducts', JSON.stringify(saved));

    renderProducts();
}

renderProducts();