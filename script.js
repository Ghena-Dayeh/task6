// /* script.js */
// /* Keys */
// const PRODUCTS_KEY = "products_task6_v1";

// /* Utility: get / save */
// function getProducts() {
//     try {
//         return JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || [];
//     } catch (e) {
//         return [];
//     }
// }
// function saveProducts(arr) {
//     localStorage.setItem(PRODUCTS_KEY, JSON.stringify(arr));
// }

// const productsTbody = document.getElementById("productsTbody");
// const productForm = document.getElementById("productForm");
// const addBtn = document.getElementById("addBtn");
// const saveEditBtn = document.getElementById("saveEditBtn");
// let editingId = null; // id = index in array

// function renderAdminTable() {
//     if (!productsTbody) return;
//     const products = getProducts();
//     productsTbody.innerHTML = "";
//     products.forEach((p, idx) => {
//         const tr = document.createElement("tr");
//         tr.innerHTML = 
//       <td><img src="${p.image || placeholder()}" onerror="this.src='${placeholder()}'"></td>
//       <td>${escapeHtml(p.name)}</td>
//       <td>${Number(p.price)}</td>
//       <td>${escapeHtml(p.category)}</td>
//       <td>
//         <button class="btn edit" data-idx="${idx}">تعديل</button>
//         <button class="btn ghost delete" data-idx="${idx}">حذف</button>
//       </td>
//             ;
//         productsTbody.appendChild(tr);
//     });

//     //     // attach events
//     document.querySelectorAll(".delete").forEach(b => {
//         b.addEventListener("click", () => {
//             const i = Number(b.dataset.idx);
//             if (confirm("هل تريد حذف هذا المنتج؟")) {
//                 deleteProduct(i);
//             }
//         })
//     });

//     document.querySelectorAll(".edit").forEach(b => {
//         b.addEventListener("click", () => {
//             const i = Number(b.dataset.idx);
//             startEditProduct(i);
//         })
//     });
// }

// function placeholder() {
//     // رابط صورة افتراضي يظهر لو الرابط المدخل غير صالح
//     return "https://via.placeholder.com/420x300?text=no+image";
// }

// function escapeHtml(s) {
//     if (!s) return "";
//     return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// }

// function deleteProduct(idx) {
//     const arr = getProducts();

//     c.innerHTML = 
//     <img src="https://cdn.thewirecutter.com/wp-content/media/2024/07/laptopstopicpage-2048px-3685-3x2-1.jpg?auto=webp&quality=75&crop=4:3,smart&width=1024" style="width:100%; height:200px; object-fit:cover;" />
//     <div style="font-weight:700; font-size:17px;">${escapeHTML(p.name)}</div>
//     <div style="color:gray; font-size:14px;">${escapeHTML(p.category)}</div>
//     <div style="font-weight:700;">$${Number(p.price).toFixed(2)}</div>
//         ;
//     wrapper.appendChild(c);
// }
// slider.appendChild(wrapper);
// }

// // populate categories
// function populateCategories() {
//     const cats = Array.from(new Set(products.map(p => p.category)));
//     categorySelect.innerHTML = <option value="all">كل الفئات</option>;
//     for (const c of cats) {
//         const opt = document.createElement('option');
//         opt.value = c;
//         opt.textContent = c;
//         categorySelect.appendChild(opt);
//     }
// }

// // filtering & sorting
// function applyFilters() {
//     const q = searchInput.value.trim().toLowerCase();
//     const cat = categorySelect.value;
//     const sort = sortSelect.value;

//     filtered = products.filter(p => {
//         const matchesQ = p.name.toLowerCase().includes(q);
//         const matchesCat = (cat === 'all') ? true : (p.category === cat);
//         return matchesQ && matchesCat;
//     });

//     if (sort === 'price-asc') {
//         filtered.sort((a, b) => a.price - b.price);
//     } else if (sort === 'price-desc') {
//         filtered.sort((a, b) => b.price - a.price);
//     }

//     // reset slider position when filter changes
//     sliderPos = 0;
//     renderCards(filtered);
//     renderSlider(filtered);
// }

// // init
// populateCategories();
// renderCards(products);
// renderSlider(products);

// // events
// searchInput.addEventListener('input', () => applyFilters());
// categorySelect.addEventListener('change', () => applyFilters());
// sortSelect.addEventListener('change', () => applyFilters());

// // slider nav (يمين/يسار فقط)
// prevBtn.addEventListener('click', () => {
//     if (!sliderPool.length) return;
//     sliderPos = (sliderPos - 1 + sliderPool.length) % sliderPool.length;
//     renderSlider(filtered);
// });
// nextBtn.addEventListener('click', () => {
//     if (!sliderPool.length) return;
//     sliderPos = (sliderPos + 1) % sliderPool.length;
//     renderSlider(filtered);
// });

// // update when admin page changes localStorage
// window.addEventListener('storage', (e) => {
//     if (e.key === LS_KEY) {
//         products = loadProducts();
//         populateCategories();
//         applyFilters();
//     }
// });


/* script.js
   واجهة العرض: بحث، فلترة، ترتيب، سلايدر (أسهم فقط)
   ملاحظة: إذا أردت تغيير صور المنتجات الافتراضية، اذهب إلى دالة defaultProducts() 
   واستبدل روابط الصور هناك.
*/

const LS_KEY = 'products_v1';

// DOM
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const sortSelect = document.getElementById('sortSelect');
const cardsGrid = document.getElementById('cardsGrid');

const slider = document.getElementById('slider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let products = loadProducts();
let filtered = products.slice();
let sliderPool = []; // العناصر المعروضة في السلايدر (حتى 3)
let sliderPos = 0;

// === المنتجات الافتراضية كما بالمخطط (T-Shirt, Laptop, Jacket)
function defaultProducts() {
    return [
        {
            id: idGen(),
            name: "T-Shirt",
            price: 25,
            category: "ملابس",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSWt-NgsgZSBj80bCKQ1CsNv7_AH5jrNcFBA&s"
        },
        {
            id: idGen(),
            name: "Laptop",
            price: 999,
            category: "إلكترونيات",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4rXS5QOKIXLjPmKhCE3Vz21eaWVr583pH8w&s"
        },
        {
            id: idGen(),
            name: "Jacket",
            price: 70,
            category: "ملابس",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR07KT4_FJhvDjSCBcHl2Kd6uWzFwWf3qe7cg&s"
            
        }
    ];
}

function loadProducts() {
    try {
        const raw = localStorage.getItem(LS_KEY);
        if (raw) {
            const init = defaultProducts();
            localStorage.setItem(LS_KEY, JSON.stringify(init));
            return init;
        }
        return JSON.parse(raw);
        console.error(e);
        return defaultProducts();
    }
}

function saveProducts() {
    localStorage.setItem(LS_KEY, JSON.stringify(products));
    products = loadProducts();
    applyFilters();
}

// render functions
function renderCards(list) {
    cardsGrid.innerHTML = '';
    if (list.length) {
        cardsGrid.innerHTML = ;
        return;
    }
    for (const p of list) {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML =             ;
        cardsGrid.appendChild(card);
    }
}

function prepareSliderPool(list) {
    const coreNames = ["T-Shirt", "Laptop", "Jacket"];
    const coreFound = coreNames.map(n => list.find(p => p.name === n));
    if (coreFound.length === 3) {
        return coreNames.map(n => list.find(p => p.name === n));
    }
    return list.slice(0, 3);
}

function renderSlider(list) {
    slider.innerHTML = '';
    sliderPool = prepareSliderPool(list.length  list : products);
    if (!sliderPool.length) {
        slider.innerHTML = '<div class="slide">لا توجد منتجات في السلايدر</div>';
        return;
    }
    const wrapper = document.createElement('div');
    wrapper.className = 'slide';

    for (let i = 0; i < sliderPool.length; i++) {
        const idx = (sliderPos + i) % sliderPool.length;
        const p = sliderPool[idx];
        const c = document.createElement('div');
        c.className = 'slide-card';
        c.innerHTML =;
        wrapper.appendChild(c);
    }
    slider.appendChild(wrapper);
}


    sliderPos = 0;
    renderCards(filtered);
    renderSlider(filtered);


populateCategories();
renderCards(products);
renderSlider(products);

// events
searchInput.addEventListener('input', () => applyFilters());
categorySelect.addEventListener('change', () => applyFilters());
sortSelect.addEventListener('change', () => applyFilters());

prevBtn.addEventListener('click', () => {
    if (sliderPool.length) return;
    sliderPos = (sliderPos - 1 + sliderPool.length) % sliderPool.length;
    renderSlider(filtered);
});
nextBtn.addEventListener('click', () => {
    if (!sliderPool.length) return;
    sliderPos = (sliderPos + 1) % sliderPool.length;
    renderSlider(filtered);
});

window.addEventListener('storage', (e) => {
    if (e.key == LS_KEY) {
        products = loadProducts();
        populateCategories();
        applyFilters();
    }
});