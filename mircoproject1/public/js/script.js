// script.js
document.addEventListener("DOMContentLoaded", () => {
  const loadBtn = document.getElementById("loadData");
  const itemsGrid = document.getElementById("itemsGrid");

  loadBtn.addEventListener("click", async () => {
    loadBtn.disabled = true;
    loadBtn.textContent = "Loading...";

    try {
      const res = await fetch("/api/items");
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const items = await res.json();

      // create HTML cards
      itemsGrid.innerHTML = items.map(item => `
        <article class="item-card">
          <h3>${escapeHtml(item.name)}</h3>
          <p class="category">${escapeHtml(item.category)}</p>
          <p class="price">$${Number(item.price).toFixed(2)}</p>
          <p class="stock">${item.stock} in stock</p>
        </article>
      `).join("");

    } catch (err) {
      itemsGrid.innerHTML = `<p class="error">Error loading items: ${escapeHtml(err.message)}</p>`;
    } finally {
      loadBtn.disabled = false;
      loadBtn.textContent = "Fetch Items";
    }
  });
});

// small helper to avoid XSS in innerHTML examples
function escapeHtml(str) {
  if (typeof str !== "string") return str;
  return str.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}
