 
    let currentList = [...PRODUCTS];

    document.addEventListener('DOMContentLoaded', () => { renderGrid(PRODUCTS); });

    function renderGrid(list) {
      const el = document.getElementById('collection-grid');
      document.getElementById('product-count').textContent = list.length;
      el.innerHTML = list.map(productCard).join('');
    }

    function filterCat(cat, btn) {
      document.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentList = cat === 'all' ? [...PRODUCTS] : PRODUCTS.filter(p => p.cat === cat);
      renderGrid(currentList);
    }

    function filterPrice(min, max, btn) {
      document.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentList = PRODUCTS.filter(p => p.price >= min && p.price <= max);
      renderGrid(currentList);
    }

    function sortProducts(val) {
      let sorted = [...currentList];
      if (val === 'price-asc')  sorted.sort((a,b) => a.price - b.price);
      if (val === 'price-desc') sorted.sort((a,b) => b.price - a.price);
      if (val === 'new')        sorted = sorted.filter(p => p.tags.includes('new')).concat(sorted.filter(p => !p.tags.includes('new')));
      renderGrid(sorted);
    }
  