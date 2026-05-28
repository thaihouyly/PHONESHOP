 

  
  
    let currentProduct = null;
    let qty = 1;

    document.addEventListener('DOMContentLoaded', () => {
      const params = new URLSearchParams(window.location.search);
      const id = parseInt(params.get('id')) || 1;
      loadProduct(id);
    });

    function loadProduct(id) {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) { document.body.innerHTML = '<p class="p-20 text-center">Product not found.</p>'; return; }
      currentProduct = p;

      // SEO
      document.getElementById('page-title').textContent = `${p.name} — LUXE Fashion`;
      document.getElementById('page-desc').setAttribute('content', `Buy ${p.name} at LUXE Fashion. Premium quality fashion from Cambodia.`);
      document.getElementById('crumb-name').textContent = p.name;

      // Content
      document.getElementById('p-name').textContent     = p.name;
      document.getElementById('p-badge').textContent    = p.badge;
      document.getElementById('p-price').textContent    = `$${p.price}`;
      document.getElementById('p-oldprice').textContent = `$${p.old}`;
      const save = Math.round((1 - p.price / p.old) * 100);
      document.getElementById('p-save').textContent = `Save ${save}%`;
      document.getElementById('main-img').src = p.img;
      document.getElementById('main-img').alt = p.name;

      // Thumbnails (4 views from same image)
      const thumbs = [p.img, p.img + '&sat=-40', p.img + '&bri=-20', p.img + '&con=-10'];
      document.getElementById('thumbs').innerHTML = thumbs.map((url, i) => `
        <div class="aspect-square overflow-hidden cursor-pointer border-2 ${i===0?'thumb-active border-luxe-500':'border-transparent'} hover:border-luxe-300 transition-colors"
             onclick="setMainImg(this,'${url}')">
          <img src="${url}" alt="View ${i+1}" class="w-full h-full object-cover"/>
        </div>`).join('');

      // Wishlist state
      updateWishBtn();

      // Related
      const related = PRODUCTS.filter(x => x.id !== id && x.cat === p.cat).slice(0, 4);
      document.getElementById('related-grid').innerHTML = related.map(productCard).join('');
    }

    function setMainImg(el, url) {
      document.querySelectorAll('#thumbs > div').forEach(d => { d.classList.remove('thumb-active','border-luxe-500'); d.classList.add('border-transparent'); });
      el.classList.add('thumb-active','border-luxe-500');
      el.classList.remove('border-transparent');
      document.getElementById('main-img').style.opacity = '0';
      setTimeout(() => { document.getElementById('main-img').src = url; document.getElementById('main-img').style.opacity = '1'; }, 150);
    }

    function selectSize(btn) {
      document.querySelectorAll('#size-btns .size-pill').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    }

    function selectColor(btn) {
      document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('swatch-active'));
      btn.classList.add('swatch-active');
    }

    function changeQty(d) {
      qty = Math.max(1, Math.min(99, qty + d));
      document.getElementById('qty-val').textContent = qty;
    }

    function handleAddCart() {
      if (currentProduct) addToCart(currentProduct.id);
    }

    function handleWish() {
      if (!currentProduct) return;
      const idx = wishlist.indexOf(currentProduct.id);
      if (idx === -1) { wishlist.push(currentProduct.id); showToast('Added to wishlist ❤️'); }
      else            { wishlist.splice(idx,1);           showToast('Removed from wishlist'); }
      localStorage.setItem('luxe_wish', JSON.stringify(wishlist));
      updateBadges();
      updateWishBtn();
    }

    function updateWishBtn() {
      if (!currentProduct) return;
      const isWish = wishlist.includes(currentProduct.id);
      const btn = document.getElementById('wish-btn');
      btn.innerHTML = `<i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
      btn.className = `w-14 h-14 border flex items-center justify-center transition-all ${isWish ? 'border-luxe-400 text-luxe-600' : 'border-stone-200 dark:border-dark-600 text-stone-400 hover:text-luxe-600 hover:border-luxe-400'}`;
    }
 