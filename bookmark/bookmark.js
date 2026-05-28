
    let currentFilter = 'all';

    document.addEventListener('DOMContentLoaded', () => {
      renderBookmarks('all');
    });

    function renderBookmarks(filter) {
      currentFilter = filter;
      const grid      = document.getElementById('bm-grid');
      const empty     = document.getElementById('bm-empty');
      const count     = document.getElementById('bm-count');
      const wishAllBtn = document.getElementById('wish-all-btn');
      const clearBtn  = document.getElementById('clear-bm-btn');
      const filterTabs = document.getElementById('filter-tabs');

      if (!bookmarks.length) {
        grid.classList.add('hidden');
        empty.classList.remove('hidden');
        wishAllBtn.classList.add('hidden');
        clearBtn.classList.add('hidden');
        filterTabs.classList.add('hidden');
        count.textContent = '';
        return;
      }

      grid.classList.remove('hidden');
      empty.classList.add('hidden');
      wishAllBtn.classList.remove('hidden');
      clearBtn.classList.remove('hidden');
      filterTabs.classList.remove('hidden');

      let items = PRODUCTS.filter(p => bookmarks.includes(p.id));
      if (filter !== 'all') {
        items = items.filter(p => p.cat === filter);
      }

      count.textContent = `${bookmarks.length} bookmarked item${bookmarks.length !== 1 ? 's' : ''}${filter !== 'all' ? ` · showing ${items.length} in "${filter}"` : ''}`;

      if (items.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-stone-500 font-body">No bookmarks in this category.</div>`;
      } else {
        grid.innerHTML = items.map(p => bookmarkCard(p)).join('');
      }
    }

    function filterBookmarks(cat, btn) {
      document.querySelectorAll('.bm-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderBookmarks(cat);
    }

    function bookmarkCard(p) {
      const discount = Math.round((1 - p.price / p.old) * 100);
      const inCart   = cart.includes(p.id);
      const inWish   = wishlist.includes(p.id);
      return `
        <article class="product-card group bg-white dark:bg-dark-800 border border-stone-200 dark:border-dark-700">
          <a href="product.html?id=${p.id}" class="block relative overflow-hidden aspect-3-4 bg-stone-100 dark:bg-dark-700">
            <img src="${p.img}" alt="${p.name}" class="product-img w-full h-full object-cover" loading="lazy" width="400" height="533"/>
            <div class="absolute top-3 left-3 flex flex-col gap-1">
              <span class="${p.badge === 'New' ? 'badge-new' : 'badge-sale'}">${p.badge}</span>
              ${discount > 0 ? `<span class="text-[10px] font-sans tracking-widest uppercase px-2 py-1 bg-green-600 text-white">-${discount}%</span>` : ''}
            </div>
            <!-- Remove bookmark -->
            <button onclick="event.preventDefault(); removeBookmark(${p.id})"
              class="absolute top-3 right-3 w-8 h-8 bg-white dark:bg-dark-700 flex items-center justify-center shadow-sm text-luxe-600 hover:text-red-500 transition-all"
              aria-label="Remove bookmark">
              <i class="fa-solid fa-bookmark text-sm"></i>
            </button>
            <!-- Wishlist btn -->
            <button onclick="event.preventDefault(); toggleWishFromBm(${p.id}, this)"
              class="absolute bottom-14 right-3 w-8 h-8 bg-white dark:bg-dark-700 flex items-center justify-center shadow-sm hover:text-luxe-600 transition-all ${inWish ? 'text-luxe-600' : 'text-stone-400'}"
              aria-label="${inWish ? 'Remove from wishlist' : 'Add to wishlist'}">
              <i class="${inWish ? 'fa-solid' : 'fa-regular'} fa-heart text-sm"></i>
            </button>
            <!-- Quick add -->
            <div class="quick-add absolute inset-x-0 bottom-0 p-3">
              <button onclick="event.preventDefault(); addToCartFromBm(${p.id}, this)"
                class="w-full py-2.5 ${inCart ? 'bg-luxe-600' : 'bg-dark-900 dark:bg-luxe-500'} text-white text-[10px] font-sans tracking-widest uppercase hover:bg-luxe-600 transition-colors">
                ${inCart ? '✓ In Cart' : 'Quick Add'}
              </button>
            </div>
          </a>
          <div class="p-4">
            <div class="flex items-center justify-between mb-1">
              <div class="stars text-xs">★★★★★</div>
              <span class="text-[10px] font-sans text-stone-400 uppercase tracking-widest">${p.cat}</span>
            </div>
            <p class="font-body text-sm text-stone-700 dark:text-stone-300 mb-1 leading-snug">${p.name}</p>
            <div class="flex items-center gap-2">
              <span class="font-sans font-bold text-sm text-luxe-600 dark:text-luxe-400">$${p.price}</span>
              <span class="text-xs text-stone-400 line-through font-body">$${p.old}</span>
              ${discount > 0 ? `<span class="text-xs text-green-600 font-sans">-${discount}%</span>` : ''}
            </div>
          </div>
        </article>`;
    }

    function removeBookmark(id) {
      const idx = bookmarks.indexOf(id);
      if (idx !== -1) bookmarks.splice(idx, 1);
      localStorage.setItem('luxe_bookmarks', JSON.stringify(bookmarks));
      updateBadges();
      renderBookmarks(currentFilter);
      showToast('Bookmark removed');
    }

    function addToCartFromBm(id, btn) {
      if (!cart.includes(id)) {
        cart.push(id);
        localStorage.setItem('luxe_cart', JSON.stringify(cart));
        updateBadges();
        btn.textContent = '✓ In Cart';
        btn.classList.add('bg-luxe-600');
        btn.classList.remove('bg-dark-900');
        showToast('Added to cart 🛍️');
      }
    }

    function toggleWishFromBm(id, btn) {
      const idx = wishlist.indexOf(id);
      if (idx === -1) {
        wishlist.push(id);
        btn.innerHTML = '<i class="fa-solid fa-heart text-sm"></i>';
        btn.classList.add('text-luxe-600');
        btn.classList.remove('text-stone-400');
        showToast('Added to wishlist ❤️');
      } else {
        wishlist.splice(idx, 1);
        btn.innerHTML = '<i class="fa-regular fa-heart text-sm"></i>';
        btn.classList.remove('text-luxe-600');
        btn.classList.add('text-stone-400');
        showToast('Removed from wishlist');
      }
      localStorage.setItem('luxe_wish', JSON.stringify(wishlist));
      updateBadges();
    }

    function wishlistAllBookmarks() {
      let added = 0;
      bookmarks.forEach(id => {
        if (!wishlist.includes(id)) { wishlist.push(id); added++; }
      });
      localStorage.setItem('luxe_wish', JSON.stringify(wishlist));
      updateBadges();
      renderBookmarks(currentFilter);
      showToast(added > 0 ? `${added} item${added !== 1 ? 's' : ''} added to wishlist ❤️` : 'All already in wishlist');
    }

    function clearBookmarks() {
      bookmarks.length = 0;
      localStorage.setItem('luxe_bookmarks', JSON.stringify(bookmarks));
      updateBadges();
      renderBookmarks('all');
      showToast('Bookmarks cleared');
    }
