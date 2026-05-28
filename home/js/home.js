
    // Home-page only: render tabs & editor picks
    document.addEventListener('DOMContentLoaded', () => {
      renderTab('all');
      renderTab('bestseller');
      renderTab('new');
      renderTab('sale');
      renderEditorsPicks();
      startHero();
      startCountdown();
    });

    function renderTab(tab) {
      const list = tab === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.tags.includes(tab));
      const el = document.getElementById('tab-' + tab);
      if (el) el.innerHTML = list.slice(0, 8).map(productCard).join('');
    }
    function renderEditorsPicks() {
      const picks = [PRODUCTS[5], PRODUCTS[9], PRODUCTS[13], PRODUCTS[6]].filter(Boolean);
      const el = document.getElementById('editors-picks');
      if (el) el.innerHTML = picks.map(productCard).join('');
    }
    function openTab(name, btn) {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ['all','bestseller','new','sale'].forEach(t => {
        document.getElementById('tab-'+t).classList.toggle('hidden', t !== name);
        document.getElementById('tab-'+t).classList.toggle('grid',  t === name);
      });
    }