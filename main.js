let products = [];
let filteredProducts = [];

let productContainer = document.querySelector('.products');
let categoryFilter = document.querySelector('.categoryFilter');
let priceSort = document.querySelector('.priceSort');
let searchBox = document.querySelector('.searchBox');

async function fetchProducts() {
  let res = await fetch('https://fakestoreapi.com/products');
  products = await res.json();
  filteredProducts = [...products];

  renderProducts(products);
  loadCategories();
}


function loadCategories() {
  let categories = [...new Set(products.map(p => p.category))];
  categories.forEach(cat => {
    let option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}


function renderProducts(list) {
  productContainer.innerHTML = "";
  list.forEach(item => {
    let card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>Kategoriya: ${item.category}</p>
      <p class="price">Narxi: $${item.price}</p>
    `;
    productContainer.appendChild(card);
  });
}

categoryFilter.addEventListener('change', applyFilters);
priceSort.addEventListener('change', applyFilters);
searchBox.addEventListener('input', applyFilters);

function applyFilters() {
  let category = categoryFilter.value;
  let sort = priceSort.value;
  let search = searchBox.value.toLowerCase();

  filteredProducts = products.filter(p => {
    let matchCategory = (category === "all" || p.category === category);
    let matchSearch = p.title.toLowerCase().includes(search);
    return matchCategory && matchSearch;
  });

  if (sort === "asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  renderProducts(filteredProducts);
}

fetchProducts();
