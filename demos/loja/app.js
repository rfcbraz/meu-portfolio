(function () {
  'use strict';

  var FREE_FROM = 35;
  var SHIPPING = 3.9;
  var PRODUCTS = [
    { id: 'cenoura', name: 'Cenoura biológica', origin: 'Barcelos', unit: 'kg', price: 1.9, cat: 'legumes', emoji: '🥕', bg: '#fde3cf', stock: 40, season: 'Todo o ano', desc: 'Doce e estaladiça, colhida à mão. Ótima crua, em sopa ou assada no forno.' },
    { id: 'tomate', name: 'Tomate coração de boi', origin: 'Ponte de Lima', unit: 'kg', price: 3.4, cat: 'legumes', emoji: '🍅', bg: '#f9d6d0', stock: 3, season: 'Junho a outubro', desc: 'Carnudo e com pouca semente. O tomate das saladas de verão.' },
    { id: 'couve', name: 'Couve galega', origin: 'Esposende', unit: 'molho', price: 1.5, cat: 'legumes', emoji: '🥬', bg: '#dfe8d2', stock: 25, season: 'Outubro a março', desc: 'A couve do caldo verde. Folhas tenras, cortadas no próprio dia.' },
    { id: 'batata', name: 'Batata nova', origin: 'Montalegre', unit: '2 kg', price: 2.8, cat: 'legumes', emoji: '🥔', bg: '#efe3cc', stock: 30, season: 'Maio a setembro', desc: 'Batata de Trás-os-Montes, de casca fina. Basta lavar e cozer.' },
    { id: 'limao', name: 'Limão do quintal', origin: 'Viana do Castelo', unit: 'kg', price: 2.2, cat: 'fruta', emoji: '🍋', bg: '#fbf0bf', stock: 18, season: 'Todo o ano', desc: 'Sem cera nem tratamentos. Pode usar-se a casca à vontade.' },
    { id: 'maca', name: 'Maçã porta da loja', origin: 'Arcos de Valdevez', unit: 'kg', price: 2.6, cat: 'fruta', emoji: '🍎', bg: '#f9d6d0', stock: 22, season: 'Setembro a fevereiro', isNew: true, desc: 'Variedade antiga do Minho, ácida e perfumada. Excelente assada.' },
    { id: 'kiwi', name: 'Kiwi do vale do Lima', origin: 'Ponte da Barca', unit: 'kg', price: 3.1, cat: 'fruta', emoji: '🥝', bg: '#e3ebc9', stock: 0, season: 'Novembro a abril', desc: 'Kiwi de produção local, colhido no ponto. Volta em breve.' },
    { id: 'azeite', name: 'Azeite virgem extra', origin: 'Trás-os-Montes', unit: '500 ml', price: 8.9, cat: 'mercearia', emoji: '🫒', bg: '#e4e6cf', stock: 12, season: 'Colheita de 2026', desc: 'Prensado a frio, frutado verde e ligeiramente picante.' },
    { id: 'mel', name: 'Mel de urze', origin: 'Gerês', unit: '500 g', price: 7.5, cat: 'mercearia', emoji: '🍯', bg: '#fbe6bf', stock: 2, season: 'Colheita de verão', desc: 'Escuro e intenso, de colmeias na serra. Cristaliza com o frio, é sinal de qualidade.' },
    { id: 'ovos', name: 'Ovos de galinhas felizes', origin: 'Amares', unit: '12 un.', price: 4.2, cat: 'mercearia', emoji: '🥚', bg: '#f1ece2', stock: 20, season: 'Todo o ano', desc: 'Galinhas criadas ao ar livre. Gemas cor de laranja.' },
    { id: 'cabaz-p', name: 'Cabaz pequeno', origin: 'Para 1–2 pessoas', unit: 'semana', price: 15, cat: 'cabazes', emoji: '🧺', bg: '#dfe8d2', stock: 15, season: 'Muda todas as semanas', desc: 'Cerca de 5 kg de legumes e fruta da época, escolhidos por nós.' },
    { id: 'cabaz-g', name: 'Cabaz família', origin: 'Para 3–5 pessoas', unit: 'semana', price: 27, cat: 'cabazes', emoji: '🧺', bg: '#d4e2c4', stock: 10, season: 'Muda todas as semanas', isNew: true, desc: 'Cerca de 10 kg da horta, com ovos e um produto de mercearia surpresa.' }
  ];
  var byId = {};
  PRODUCTS.forEach(function (p, i) { p.rank = i; byId[p.id] = p; });
  var WD = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function euro(n) { return n.toFixed(2).replace('.', ',') + ' €'; }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  // O carrinho fica guardado neste navegador, se o navegador o permitir.
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem('hortaviva-cart') || '{}') || {}; } catch (e) { cart = {}; }
  function save() { try { localStorage.setItem('hortaviva-cart', JSON.stringify(cart)); } catch (e) { /* sem armazenamento */ } }

  /* ---------- Catálogo ---------- */
  var filter = 'todos', query = '', sort = 'destaque';
  var notify = {};

  function stockLabel(p) {
    if (p.stock === 0) return ['Esgotado', 'out'];
    if (p.stock <= 3) return ['Últimas ' + p.stock + ' unidades', 'low'];
    return null;
  }

  function renderGrid() {
    var grid = $('grid');
    grid.textContent = '';
    var q = norm(query.trim());
    var list = PRODUCTS.filter(function (p) {
      return (filter === 'todos' || p.cat === filter) && (!q || norm(p.name + ' ' + p.origin).indexOf(q) >= 0);
    });
    list.sort(function (a, b) {
      if (sort === 'preco-asc') return a.price - b.price;
      if (sort === 'preco-desc') return b.price - a.price;
      if (sort === 'nome') return a.name.localeCompare(b.name, 'pt');
      return a.rank - b.rank;
    });
    $('results').textContent = list.length + (list.length === 1 ? ' produto' : ' produtos') + (q ? ' para "' + query.trim() + '"' : '');
    if (!list.length) {
      grid.appendChild(el('li', 'no-results', 'Não encontrámos nada. Experimenta outra palavra ou limpa os filtros.'));
      return;
    }
    list.forEach(function (p) {
      var li = el('li', 'card');
      var open = el('button', 'thumb');
      open.type = 'button';
      open.style.background = p.bg;
      open.setAttribute('aria-label', 'Ver ficha de ' + p.name);
      open.appendChild(el('span', '', p.emoji));
      open.addEventListener('click', function () { openProduct(p); });
      var body = el('div', 'card-body');
      var badges = el('div', 'badges');
      if (p.isNew) badges.appendChild(el('span', 'label-new', 'Novo'));
      var st = stockLabel(p);
      if (st) badges.appendChild(el('span', 'stock ' + st[1], st[0]));
      if (badges.childNodes.length) body.appendChild(badges);
      var title = el('button', 'title-btn', p.name);
      title.type = 'button';
      title.addEventListener('click', function () { openProduct(p); });
      body.appendChild(title);
      body.appendChild(el('span', 'origin', p.origin));
      var foot = el('div', 'card-foot');
      var price = el('span', 'price', euro(p.price) + ' ');
      price.appendChild(el('small', '', '/ ' + p.unit));
      foot.appendChild(price);
      if (p.stock === 0) {
        var n = el('button', 'notify', notify[p.id] ? 'Avisamos-te ✓' : 'Avisar-me');
        n.type = 'button';
        n.setAttribute('aria-pressed', String(!!notify[p.id]));
        n.addEventListener('click', function () { notify[p.id] = !notify[p.id]; renderGrid(); });
        foot.appendChild(n);
      } else {
        var add = el('button', 'add', 'Adicionar');
        add.type = 'button';
        add.setAttribute('aria-label', 'Adicionar ' + p.name + ' ao carrinho');
        add.addEventListener('click', function () { change(p.id, 1); });
        foot.appendChild(add);
      }
      body.appendChild(foot);
      li.appendChild(open); li.appendChild(body);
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
  $('search').addEventListener('input', function () { query = this.value; renderGrid(); });
  $('sort').addEventListener('change', function () { sort = this.value; renderGrid(); });

  /* ---------- Ficha de produto ---------- */
  var dialog = $('product'), pQty = 1, pCurrent = null;
  function openProduct(p) {
    pCurrent = p; pQty = 1;
    $('p-thumb').textContent = p.emoji;
    $('p-thumb').style.background = p.bg;
    $('p-origin').textContent = p.origin;
    $('p-name').textContent = p.name;
    $('p-price').textContent = euro(p.price) + ' / ' + p.unit;
    $('p-desc').textContent = p.desc;
    var facts = $('p-facts');
    facts.textContent = '';
    [['Época', p.season], ['Origem', p.origin], ['Disponível', p.stock === 0 ? 'Esgotado' : p.stock <= 3 ? 'Últimas ' + p.stock : 'Em stock']].forEach(function (f) {
      facts.appendChild(el('dt', '', f[0])); facts.appendChild(el('dd', '', f[1]));
    });
    $('p-qty').textContent = pQty;
    $('p-add').disabled = p.stock === 0;
    $('p-add').textContent = p.stock === 0 ? 'Esgotado' : 'Adicionar ao carrinho';
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
  }
  function closeProduct() { if (dialog.close) dialog.close(); else dialog.removeAttribute('open'); }
  $('close-product').addEventListener('click', closeProduct);
  dialog.addEventListener('click', function (e) { if (e.target === dialog) closeProduct(); });
  $('p-minus').addEventListener('click', function () { pQty = Math.max(1, pQty - 1); $('p-qty').textContent = pQty; });
  $('p-plus').addEventListener('click', function () { pQty = Math.min(pCurrent.stock || 1, pQty + 1); $('p-qty').textContent = pQty; });
  $('p-add').addEventListener('click', function () { change(pCurrent.id, pQty); closeProduct(); setCart(true); });

  /* ---------- Carrinho ---------- */
  function change(id, delta) {
    var p = byId[id];
    var q = Math.min(p.stock, (cart[id] || 0) + delta);
    if (q <= 0) delete cart[id]; else cart[id] = q;
    save();
    renderCart();
    if (delta > 0) {
      var badge = $('count');
      badge.classList.remove('bump');
      void badge.offsetWidth; // reinicia a animação
      badge.classList.add('bump');
    }
  }

  function totals() {
    var sub = 0, count = 0;
    Object.keys(cart).forEach(function (id) { if (byId[id]) { sub += byId[id].price * cart[id]; count += cart[id]; } });
    var ship = count ? (sub >= FREE_FROM ? 0 : SHIPPING) : 0;
    return { sub: sub, ship: ship, total: sub + ship, count: count };
  }

  function renderCart() {
    var lines = $('lines');
    lines.textContent = '';
    Object.keys(cart).forEach(function (id) {
      var p = byId[id];
      if (!p) { delete cart[id]; return; }
      var q = cart[id];
      var li = el('li');
      li.appendChild(el('span', 'emoji', p.emoji)).setAttribute('aria-hidden', 'true');
      var info = el('div');
      info.appendChild(el('div', 'name', p.name));
      info.appendChild(el('div', 'sub', euro(p.price) + ' / ' + p.unit + ' · ' + euro(p.price * q)));
      var qty = el('div', 'qty');
      var minus = el('button', '', '−'); minus.type = 'button'; minus.setAttribute('aria-label', 'Tirar um ' + p.name);
      var plus = el('button', '', '+'); plus.type = 'button'; plus.setAttribute('aria-label', 'Mais um ' + p.name);
      plus.disabled = q >= p.stock;
      minus.addEventListener('click', function () { change(id, -1); });
      plus.addEventListener('click', function () { change(id, 1); });
      qty.appendChild(minus); qty.appendChild(el('span', '', String(q))); qty.appendChild(plus);
      li.appendChild(info); li.appendChild(qty);
      lines.appendChild(li);
    });
    var t = totals();
    if (!t.count) lines.appendChild(el('li', 'empty', 'O carrinho está vazio.'));
    $('count').textContent = t.count;
    $('subtotal').textContent = euro(t.sub);
    $('shipping').textContent = !t.count ? '—' : t.ship ? euro(t.ship) : 'Grátis';
    $('total').textContent = euro(t.total);
    var missing = FREE_FROM - t.sub;
    $('free-text').textContent = missing > 0 ? 'Faltam ' + euro(missing) + ' para a entrega grátis.' : 'Tens entrega grátis!';
    $('free-bar').style.width = Math.min(100, (t.sub / FREE_FROM) * 100) + '%';
    if (view === 'cart') $('next-btn').disabled = !t.count;
  }

  /* ---------- Checkout em três passos ---------- */
  var view = 'cart';
  var order = {};
  var LABELS = { cart: 'Finalizar compra', delivery: 'Continuar para pagamento', payment: 'Pagar', done: 'Continuar a comprar' };
  var TITLES = { cart: 'O teu carrinho', delivery: 'Entrega', payment: 'Pagamento', done: 'Obrigado!' };

  function show(v) {
    view = v;
    ['cart', 'delivery', 'payment', 'done'].forEach(function (x) { $('view-' + x).hidden = x !== v; });
    $('cart-title').textContent = TITLES[v];
    $('next-btn').textContent = LABELS[v];
    $('next-btn').disabled = v === 'cart' && !totals().count;
    $('back-btn').hidden = v === 'cart' || v === 'done';
    $('checkout-steps').hidden = v === 'done';
    var order3 = ['cart', 'delivery', 'payment'];
    document.querySelectorAll('#checkout-steps li').forEach(function (li) {
      var i = order3.indexOf(li.getAttribute('data-view')), cur = order3.indexOf(v);
      li.className = i < cur ? 'is-done' : i === cur ? 'is-current' : '';
    });
    $('cart-foot').querySelector('.sums').hidden = v === 'done';
    if (v === 'delivery') renderDeliveryDays();
  }

  function renderDeliveryDays() {
    var box = $('delivery-days');
    if (box.childNodes.length) return;
    var d = new Date(), added = 0;
    while (added < 5) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() === 0) continue; // não entregamos ao domingo
      var id = 'dd-' + added;
      var lab = el('label', 'day-pill');
      var input = el('input'); input.type = 'radio'; input.name = 'dia'; input.id = id; input.value = WD[d.getDay()] + ', ' + d.getDate() + '/' + (d.getMonth() + 1);
      if (!added) input.checked = true;
      lab.appendChild(input);
      var span = el('span');
      span.appendChild(el('small', '', added === 0 ? 'Amanhã' : WD[d.getDay()].slice(0, 3)));
      span.appendChild(el('b', '', String(d.getDate())));
      lab.appendChild(span);
      box.appendChild(lab);
      added++;
    }
  }

  // Entregamos no Minho: códigos postais 47xx, 48xx e 49xx.
  var cpInput = $('view-delivery').cp;
  function checkZone() {
    var v = cpInput.value.replace(/[^0-9]/g, '');
    if (v.length > 4) cpInput.value = v.slice(0, 4) + '-' + v.slice(4, 7);
    var zone = $('zone');
    if (!/^\d{4}-\d{3}$/.test(cpInput.value)) { zone.textContent = ''; zone.className = 'zone'; return null; }
    var ok = /^4[789]/.test(cpInput.value);
    zone.textContent = ok ? '✓ Entregamos na tua zona.' : 'Ainda não entregamos nesta zona (só no Minho, códigos 47xx a 49xx).';
    zone.className = 'zone ' + (ok ? 'ok' : 'no');
    return ok;
  }
  cpInput.addEventListener('input', checkZone);

  function validateDelivery() {
    var f = $('view-delivery'), err = $('delivery-error');
    if (!f.nome.value.trim()) { err.textContent = 'Escreve o teu nome.'; f.nome.focus(); return false; }
    if (!f.morada.value.trim()) { err.textContent = 'Falta a morada.'; f.morada.focus(); return false; }
    var zone = checkZone();
    if (zone === null) { err.textContent = 'O código postal tem o formato 0000-000.'; f.cp.focus(); return false; }
    if (!zone) { err.textContent = 'Escolhe uma morada no Minho para esta demonstração (ex.: 4700-000).'; f.cp.focus(); return false; }
    if (!f.local.value.trim()) { err.textContent = 'Falta a localidade.'; f.local.focus(); return false; }
    err.textContent = '';
    order.nome = f.nome.value.trim().split(' ')[0];
    order.dia = f.dia.value;
    order.periodo = f.periodo.value;
    return true;
  }

  var payForm = $('view-payment');
  function syncPayment() {
    $('mbway-field').hidden = payForm.metodo.value !== 'mbway';
    $('nif-field').hidden = !$('nif-toggle').checked;
  }
  payForm.addEventListener('change', syncPayment);

  // Validação do NIF português (dígito de controlo).
  function validNif(n) {
    if (!/^[125689]\d{8}$/.test(n)) return false;
    var sum = 0;
    for (var i = 0; i < 8; i++) sum += Number(n[i]) * (9 - i);
    var check = 11 - (sum % 11);
    if (check >= 10) check = 0;
    return check === Number(n[8]);
  }

  function validatePayment() {
    var err = $('payment-error');
    if (payForm.metodo.value === 'mbway' && !/^9\d{8}$/.test(payForm.mbway.value.replace(/\s+/g, ''))) { err.textContent = 'Indica o telemóvel associado ao MB WAY.'; payForm.mbway.focus(); return false; }
    if ($('nif-toggle').checked && !validNif(payForm.nif.value.trim())) { err.textContent = 'Esse NIF não é válido. Confirma os 9 dígitos.'; payForm.nif.focus(); return false; }
    err.textContent = '';
    order.metodo = payForm.metodo.value;
    return true;
  }

  function finish() {
    var t = totals();
    var num = 'HV-' + String(Date.now()).slice(-6);
    $('done-text').textContent = order.nome + ', a encomenda ' + num + ' (' + euro(t.total) + ') chega ' + order.dia + ', ' + order.periodo.toLowerCase() + '.';
    var ref = $('ref');
    ref.textContent = '';
    ref.hidden = false;
    if (order.metodo === 'multibanco') {
      [['Entidade', '00000'], ['Referência', '000 000 000'], ['Valor', euro(t.total)]].forEach(function (r) {
        var row = el('div'); row.appendChild(el('span', '', r[0])); row.appendChild(el('b', '', r[1])); ref.appendChild(row);
      });
      ref.appendChild(el('p', 'hint', 'Referência de exemplo, não serve para pagar.'));
    } else if (order.metodo === 'mbway') {
      ref.appendChild(el('p', '', 'Numa loja real, recebias agora um pedido de pagamento na app MB WAY.'));
    } else {
      ref.appendChild(el('p', '', 'Numa loja real, seguias para a página segura do banco para pagar com cartão.'));
    }
    cart = {}; save(); renderCart();
    show('done');
  }

  $('next-btn').addEventListener('click', function () {
    if (view === 'cart') show('delivery');
    else if (view === 'delivery') { if (validateDelivery()) show('payment'); }
    else if (view === 'payment') { if (validatePayment()) finish(); }
    else { setCart(false); show('cart'); }
  });
  $('back-btn').addEventListener('click', function () { show(view === 'payment' ? 'delivery' : 'cart'); });

  /* ---------- Abrir e fechar o carrinho ---------- */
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

  renderGrid();
  renderCart();
  syncPayment();
  show('cart');
})();
