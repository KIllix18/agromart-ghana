document.addEventListener("DOMContentLoaded", () => {

  // Display featured products (Bestsellers)
  const featured = document.getElementById("featured-grid");

  if (featured) {
    featured.innerHTML = PRODUCTS
      .filter(p => p.featured)
      .slice(0, 4)
      .map(productCard)
      .join("");
  }

  // Display product categories
  const cats = document.getElementById("category-grid");

  if (cats) {
    cats.innerHTML = CATEGORIES.map(cat => {
      const sample = PRODUCTS.find(p => p.category === cat);
      const count = PRODUCTS.filter(p => p.category === cat).length;

      return `
        <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${sample.hue}">
          <img class="category-image" src="${sample.image}" alt="${cat} fertiliser">
          <span class="category-name">${cat}</span>
          <span class="category-count">${count} items</span>
        </a>`;
    }).join("");
  }

});
