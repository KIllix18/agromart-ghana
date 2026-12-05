// Product catalogue. To use real photos, add an `image` path to any product,
// e.g. image: "images/mug.jpg" — otherwise a coloured placeholder is shown.
const PRODUCTS = [
{ id: 1, name: "Fortifier Compost", category: "organic", price: 233.00,
hue: 24, featured: true, image: "images/fortifier.jpg", description: "locally produced  organic compost by Jekora Ventures" },
{ id: 2, name: "Asaase Nofosuo", category: "organic", price: 242.00,
hue: 140, featured: false, image: "images/asaase nuf.jpg", description: "Ghana made organic fertilizer by Farmers Hope." },
{ id: 3, name: "Charlee NPK 20:10:10+75", category: "NPK", price: 432.00,
hue: 32, featured: true, image: "images/20 10.jpg", description: "Locally blended compound fertilizer." },
{ id: 4, name: "Charlee Urea 46%N 24%S", category: "Nitrogen", price: 232.00,
hue: 210, featured: false, image: "images/urea.jpg", description: "Nitrogen fertilizer supplied by Invess Agric." },
{ id: 5, name: "Sulphate of Ammonia", category: "Nitrogen", price: 169, salePrice: 150,
hue: 10, featured: true, image: "images/ammonia.jpg", description: "Nitrogen and Sulpher fertilizer." },
{ id: 6, name: "NPK 15-15-15", category: "NPK", price: 190,
hue: 45, featured: false, image: "images/npk15 15.jpg", description: "Compound fertilizer made in Ghana." },
{ id: 7, name: "NPK 25-10-10", category: "NPK", price: 224,
hue: 38, featured: false, image: "images/npk 25.jpg", description: "Compound fertilizer from AMG." },
{ id: 8, name: "Organic vegetable Fertilizer", category: "organic", price: 126,
hue: 330, featured: true, image: "images/vegetable.jfif", description: "organic fertilizer for your vegetables." }
];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
function formatPrice(n) {
return "$" + n.toFixed(2);
}
// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
if (p.image) {
return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
}
return `<div class="placeholder" style="--h:${p.hue}" aria-
hidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p) {
return `
<article class="card">
<div class="card-media">${productMedia(p)}</div>
<div class="card-body">
<p class="card-cat">${p.category}</p>
<h3 class="card-title">${p.name}</h3>
<p class="card-desc">${p.description}</p>
<div class="card-foot">
${p.salePrice
  ? `<span class="old-price">${formatPrice(p.price)}</span>
     <strong>${formatPrice(p.salePrice)}</strong>`
  : `<strong>${formatPrice(p.price)}</strong>`}
<button class="btn btn-small" data-add="${p.id}">Add to
cart</button>
</div>
</div>
</article>`;
}

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const product = PRODUCTS.find(p => p.id === productId);

const container = document.getElementById("product-details");

if (!product) {
  container.innerHTML = "<h2>Product not found</h2>";
} else {
  const displayPrice = product.salePrice || product.price;

  container.innerHTML = `
    <div class="product-details">
      <div class="product-image">
        ${productMedia(product)}
      </div>

      <div class="product-info">
        <p>${product.category}</p>
        <h2>${product.name}</h2>
        <p>${product.description}</p>

        <div class="product-price">
          ${product.salePrice
            ? `<span class="old-price">${formatPrice(product.price)}</span>`
            : ""}
          <strong>${formatPrice(displayPrice)}</strong>
        </div>

        <button class="btn" data-add="${product.id}">
          Add to Cart
        </button>
      </div>
    </div>
  `;
}
