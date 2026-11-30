(function () {
  'use strict';

  var FREE_FROM = 35;
  var PRODUCTS = [
    { id: 'cenoura', name: 'Cenoura biológica', origin: 'Barcelos', unit: 'kg', price: 1.9, cat: 'legumes', emoji: '🥕', bg: '#fde3cf' },
    { id: 'tomate', name: 'Tomate coração de boi', origin: 'Ponte de Lima', unit: 'kg', price: 3.4, cat: 'legumes', emoji: '🍅', bg: '#f9d6d0' },
    { id: 'couve', name: 'Couve galega', origin: 'Esposende', unit: 'molho', price: 1.5, cat: 'legumes', emoji: '🥬', bg: '#dfe8d2' },
    { id: 'batata', name: 'Batata nova', origin: 'Montalegre', unit: '2 kg', price: 2.8, cat: 'legumes', emoji: '🥔', bg: '#efe3cc' },
    { id: 'limao', name: 'Limão do quintal', origin: 'Viana do Castelo', unit: 'kg', price: 2.2, cat: 'fruta', emoji: '🍋', bg: '#fbf0bf' },
    { id: 'maca', name: 'Maçã porta da loja', origin: 'Arcos de Valdevez', unit: 'kg', price: 2.6, cat: 'fruta', emoji: '🍎', bg: '#f9d6d0', isNew: true },
    { id: 'azeite', name: 'Azeite virgem extra', origin: 'Trás-os-Montes', unit: '500 ml', price: 8.9, cat: 'mercearia', emoji: '🫒', bg: '#e4e6cf' },
    { id: 'mel', name: 'Mel de urze', origin: 'Gerês', unit: '500 g', price: 7.5, cat: 'mercearia', emoji: '🍯', bg: '#fbe6bf' },
    { id: 'ovos', name: 'Ovos de galinhas felizes', origin: 'Amares', unit: '12 un.', price: 4.2, cat: 'mercearia', emoji: '🥚', bg: '#f1ece2' },
    { id: 'cabaz-p', name: 'Cabaz pequeno', origin: 'Para 1–2 pessoas', unit: 'semana', price: 15, cat: 'cabazes', emoji: '🧺', bg: '#dfe8d2' },
    { id: 'cabaz-g', name: 'Cabaz família', origin: 'Para 3–5 pessoas', unit: 'semana', price: 27, cat: 'cabazes', emoji: '🧺', bg: '#d4e2c4', isNew: true }
  ];
  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  function $(id) { return document.getElementById(id); }
  function euro(n) { return n.toFixed(2).replace('.', ',') + ' €'; }

  // O carrinho fica guardado no navegador desta pessoa, se o navegador o permitir.
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem('hortaviva-cart') || '{}') || {}; } catch (e) { cart = {}; }
  function save() { try { localStorage.setItem('hortaviva-cart', JSON.stringify(cart)); } catch (e) { /* sem armazenamento */ } }

  /* Catálogo */
  var filter = 'todos';
  function renderGrid() {
    var grid = $('grid');
    grid.textContent = '';
    PRODUCTS.filter(function (p) { return filter === 'todos' || p.cat === filter; }).forEach(function (p) {
      var li = document.createElement('li');
      li.className = 'card';
      var thumb = document.createElement('div');
      thumb.className = 'thumb';
      thumb.style.background = p.bg;
      thumb.setAttribute('aria-hidden', 'true');
      thumb.textContent = p.emoji;
      var body = document.createElement('div');
      body.className = 'card-body';
      if (p.isNew) {
        var tag = document.createElement('span'); tag.className = 'label-new'; tag.textContent = 'Novo';
        body.appendChild(tag);
      }
      var h = document.createElement('h3'); h.textContent = p.name;
      var o = document.createElement('span'); o.className = 'origin'; o.textContent = p.origin;
      var foot = document.createElement('div'); foot.className = 'card-foot';
      var price = document.createElement('span'); price.className = 'price'; price.textContent = euro(p.price) + ' ';
      var unit = document.createElement('small'); unit.textContent = '/ ' + p.unit; price.appendChild(unit);
      var add = document.createElement('button'); add.type = 'button'; add.className = 'add'; add.textContent = 'Adicionar';
      add.setAttribute('aria-label', 'Adicionar ' + p.name + ' ao carrinho');
      add.addEventListener('click', function () { change(p.id, 1); });
      foot.appendChild(price); foot.appendChild(add);
      body.appendChild(h); body.appendChild(o); body.appendChild(foot);
      li.appendChild(thumb); li.appendChild(body);
      grid.appendChild(li);
    });
  }

  document.querySelectorAll('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      filter = chip.getAttribute('data-filter');
      document.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      renderGrid();
    });
  });

  /* Carrinho */
  function change(id, delta) {
    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) delete cart[id];
    save();
    renderCart();
    if (delta > 0) {
      var badge = $('count');
      badge.classList.remove('bump');
      void badge.offsetWidth; // reinicia a animação
      badge.classList.add('bump');
    }
  }

  function renderCart() {
    var lines = $('lines');
    lines.textContent = '';
    var total = 0, count = 0;
    Object.keys(cart).forEach(function (id) {
      var p = byId[id];
      if (!p) { delete cart[id]; return; }
      var q = cart[id];
      total += p.price * q;
      count += q;
      var li = document.createElement('li');
      var e = document.createElement('span'); e.className = 'emoji'; e.setAttribute('aria-hidden', 'true'); e.textContent = p.emoji;
      var info = document.createElement('div');
      var n = document.createElement('div'); n.className = 'name'; n.textContent = p.name;
      var s = document.createElement('div'); s.className = 'sub'; s.textContent = euro(p.price) + ' / ' + p.unit + ' · ' + euro(p.price * q);
      info.appendChild(n); info.appendChild(s);
      var qty = document.createElement('div'); qty.className = 'qty';
      var minus = document.createElement('button'); minus.type = 'button'; minus.textContent = '−'; minus.setAttribute('aria-label', 'Tirar um ' + p.name);
      var num = document.createElement('span'); num.textContent = q;
      var plus = document.createElement('button'); plus.type = 'button'; plus.textContent = '+'; plus.setAttribute('aria-label', 'Mais um ' + p.name);
      minus.addEventListener('click', function () { change(id, -1); });
      plus.addEventListener('click', function () { change(id, 1); });
      qty.appendChild(minus); qty.appendChild(num); qty.appendChild(plus);
      li.appendChild(e); li.appendChild(info); li.appendChild(qty);
      lines.appendChild(li);
    });
    if (!count) {
      var empty = document.createElement('li'); empty.className = 'empty'; empty.textContent = 'O carrinho está vazio.';
      lines.appendChild(empty);
    }
    $('count').textContent = count;
    $('total').textContent = euro(total);
    var missing = FREE_FROM - total;
    $('free-text').textContent = missing > 0 ? 'Faltam ' + euro(missing) + ' para a entrega grátis.' : 'Tens entrega grátis!';
    $('free-bar').style.width = Math.min(100, (total / FREE_FROM) * 100) + '%';
    $('checkout').disabled = !count;
    $('checkout-msg').textContent = '';
  }

  /* Abrir e fechar o carrinho */
  var cartEl = $('cart'), overlay = $('overlay'), openBtn = $('open-cart');
  function setCart(open) {
    cartEl.classList.toggle('is-open', open);
    cartEl.setAttribute('aria-hidden', String(!open));
    overlay.hidden = !open;
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('cart-open', open);
    if (open) $('close-cart').focus(); else openBtn.focus();
  }
  openBtn.addEventListener('click', function () { setCart(true); });
  $('close-cart').addEventListener('click', function () { setCart(false); });
  overlay.addEventListener('click', function () { setCart(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cartEl.classList.contains('is-open')) setCart(false); });

  $('checkout').addEventListener('click', function () {
    $('checkout-msg').textContent = 'Isto é uma demonstração: numa loja real, aqui seguia para o pagamento (cartão, MB WAY ou Multibanco).';
  });

  renderGrid();
  renderCart();
})();
