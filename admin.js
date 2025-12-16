const LS_KEY = 'products_v1';

const productForm = document.getElementById('productForm');
const nameInput = document.getElementById('name');
const priceInput = document.getElementById('price');
const categoryInput = document.getElementById('category');
const imageInput = document.getElementById('image');
const productIdInput = document.getElementById('productId');
const resetBtn = document.getElementById('resetBtn');

const productsTableBody = document.querySelector('#productsTable tbody');

let products = loadProducts();

function loadProducts() {
    try {
        const raw = localStorage.getItem(LS_KEY);
        if (!raw) {
            const init = [
                { id: idGen(), name: "T-Shirt", price: 25, category: "ملابس", image :"https://www.cscsw.com/wp-content/uploads/2022/03/shutterstock_1540979699-scaled-1.jpeg"}
                { id: idGen(), name: "Laptop", price: 999, category: "إلكترونيات", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4rXS5QOKIXLjPmKhCE3Vz21eaWVr583pH8w&s" },
                { id: idGen(), name: "Jacket", price: 70, category: "ملابس", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTtmEtCX9dJu62GRvid-z4dn2NiOsbfBLPlQ&s" }
            ];
            localStorage.setItem(LS_KEY, JSON.stringify(init));
            return init;
        }
        return JSON.parse(raw);
    } catch (e) {
        console.error(e);
        return [];
    }
}

function saveProducts() {
    localStorage.setItem(LS_KEY, JSON.stringify(products));
    renderTable();
}



function renderTable() {
    productsTableBody.innerHTML = '';
    if (!products.length) {
        const tr = document.createElement('tr');
        tr.innerHTML = <td colspan="5">لا توجد منتجات</td>;
        productsTableBody.appendChild(tr);
        return;
    }
    for (const p of products) {
        const tr = document.createElement('tr');
        tr.innerHTML = 
        productsTableBody.appendChild(tr);
    }
    attachRowHandlers();
}

function attachRowHandlers() {
    productsTableBody.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const id = e.currentTarget.dataset.id;
            startEdit(id);
        });
    });
    productsTableBody.querySelectorAll('.del-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const id = e.currentTarget.dataset.id;
            if (confirm('ه حذف هذا المنتج؟')) {
                products = products.filter(p => p.id !== id);
                saveProducts();
                // نحدث localStorage بنفس المفتاح لكي تتلقى index.html الحدث
                localStorage.setItem(LS_KEY, JSON.stringify(products));
            }
        });
    });
}

function startEdit(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    productIdInput.value = p.id;
    nameInput.value = p.name;
    priceInput.value = p.price;
    categoryInput.value = p.category;
    imageInput.value = p.image;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

productForm.addEventListener('submit', e => {
    e.preventDefault();
    const id = productIdInput.value;
    const name = nameInput.value.trim();
    const price = Number(priceInput.value);
    const category = categoryInput.value.trim();
    const image = imageInput.value.trim();

    if (name category image || isNaN(price)){
    alert('تأكد من تعبئة الحقول بشكل صحيح.');
    return;
}
if (id) {
localStorage.setItem(LS_KEY, JSON.stringify(products));
});

resetBtn.addEventListener('click', () => {
    resetForm();
});

function resetForm() {
    productIdInput.value = '';
    productForm.reset();
}

renderTable();