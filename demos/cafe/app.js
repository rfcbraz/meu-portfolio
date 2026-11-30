(function () {
  'use strict';

  /* ---------- Textos em português e inglês ---------- */
  var T = {
    pt: {
      ribbon: 'Demonstração · marca fictícia ·', ribbonLink: 'feito pela rfcb solutions', navLabel: 'Secções',
      navMenu: 'Ementa', navEvents: 'Agenda', navBook: 'Reservar', navVisit: 'Visitar',
      kicker: 'Café de bairro desde 1987', title: 'O café da esquina, <em>como deve ser.</em>',
      lead: 'Pão do dia, pastéis acabados de sair do forno e café torrado aqui ao lado. Senta-te à janela e vê o rio passar.',
      ctaBook: 'Reservar mesa', ctaMenu: 'Ver ementa',
      todayLabel: 'Hoje na casa', lunchLabel: 'Menu do dia', lunch: 'Sopa, prato e café · <strong>9,50 €</strong>',
      terraceLabel: 'Esplanada', terrace: '12 lugares ao sol, com vista para o rio',
      menuTitle: 'Ementa', dietV: 'Vegetariano', dietG: 'Sem glúten',
      legend: 'Alergénios: pergunta ao balcão. Preços com IVA incluído.', empty: 'Nada nesta categoria com estes filtros.',
      eventsTitle: 'Esta semana', bookTitle: 'Reservar mesa',
      bookText: 'Preenche os dados e enviamos o pedido por WhatsApp. Confirmamos em poucos minutos.',
      fName: 'Nome', fPeople: 'Pessoas', fDay: 'Dia', fTime: 'Hora', fNotes: 'Notas (opcional)', fNotesPh: 'Cadeira de bebé, esplanada…',
      fSubmit: 'Preparar pedido', previewLabel: 'Mensagem que seria enviada por WhatsApp',
      previewNote: 'Demonstração: num site real, o botão abria o WhatsApp do café com esta mensagem já escrita.',
      errName: 'Escreve o teu nome.', errClosed: 'Nesse dia estamos fechados. Escolhe outro.',
      msg: 'Olá! Queria reservar mesa para {p} pessoa(s), {d} às {h}. Nome: {n}.', msgNotes: ' Notas: {x}.',
      hoursTitle: 'Horário', closed: 'Encerrado', today: '(hoje)',
      openNow: 'Aberto agora · fecha às {t}', closedNow: 'Fechado · abre {w} às {t}', todayWord: 'hoje', tomorrow: 'amanhã',
      faqTitle: 'Perguntas frequentes',
      q1: 'Há Wi-Fi?', a1: 'Sim, grátis. A palavra-passe está no talão.',
      q2: 'Posso levar o meu cão?', a2: 'Na esplanada, sempre. Lá dentro, se for pequeno e sossegado.',
      q3: 'Aceitam cartão e MB WAY?', a3: 'Aceitamos cartão, MB WAY e dinheiro.',
      q4: 'Fazem bolos por encomenda?', a4: 'Sim, com 48 horas de antecedência. Pede ao balcão ou por WhatsApp.',
      visitTitle: 'Visitar', addressNote: 'Morada fictícia, criada para esta demonstração.', directions: 'Como chegar',
      footBrand: '© Ribeira Café (marca fictícia)', footLink: 'Demonstração criada pela rfcb solutions',
      days: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
      cats: { manha: 'Pequeno-almoço', almoco: 'Almoço', doces: 'Doces', bebidas: 'Bebidas' },
      specials: ['Bolo de laranja da avó Rosa', 'Pão de ló de Ovar', 'Tarte de amêndoa', 'Queques de cenoura', 'Bolo de bolacha', 'Broas de mel', 'Leite-creme queimado na hora']
    },
    en: {
      ribbon: 'Demo · fictional brand ·', ribbonLink: 'made by rfcb solutions', navLabel: 'Sections',
      navMenu: 'Menu', navEvents: 'What’s on', navBook: 'Book', navVisit: 'Visit',
      kicker: 'Neighbourhood café since 1987', title: 'The corner café, <em>done right.</em>',
      lead: 'Fresh bread, pastries straight from the oven and coffee roasted next door. Take the window seat and watch the river go by.',
      ctaBook: 'Book a table', ctaMenu: 'See the menu',
      todayLabel: 'Today’s bake', lunchLabel: 'Lunch deal', lunch: 'Soup, main and coffee · <strong>€9.50</strong>',
      terraceLabel: 'Terrace', terrace: '12 seats in the sun, overlooking the river',
      menuTitle: 'Menu', dietV: 'Vegetarian', dietG: 'Gluten-free',
      legend: 'Allergens: please ask at the counter. Prices include VAT.', empty: 'Nothing in this category with these filters.',
      eventsTitle: 'This week', bookTitle: 'Book a table',
      bookText: 'Fill in your details and we send the request on WhatsApp. We confirm within minutes.',
      fName: 'Name', fPeople: 'Guests', fDay: 'Day', fTime: 'Time', fNotes: 'Notes (optional)', fNotesPh: 'High chair, terrace…',
      fSubmit: 'Prepare request', previewLabel: 'Message that would be sent on WhatsApp',
      previewNote: 'Demo: on a real site, the button would open the café’s WhatsApp with this message ready to send.',
      errName: 'Please enter your name.', errClosed: 'We are closed that day. Please pick another.',
      msg: 'Hi! I’d like a table for {p}, {d} at {h}. Name: {n}.', msgNotes: ' Notes: {x}.',
      hoursTitle: 'Opening hours', closed: 'Closed', today: '(today)',
      openNow: 'Open now · closes at {t}', closedNow: 'Closed · opens {w} at {t}', todayWord: 'today', tomorrow: 'tomorrow',
      faqTitle: 'FAQ',
      q1: 'Is there Wi-Fi?', a1: 'Yes, free. The password is on your receipt.',
      q2: 'Can I bring my dog?', a2: 'On the terrace, always. Inside, if small and calm.',
      q3: 'Do you take cards?', a3: 'Cards, MB WAY and cash.',
      q4: 'Do you take cake orders?', a4: 'Yes, with 48 hours’ notice. Ask at the counter or on WhatsApp.',
      visitTitle: 'Visit', addressNote: 'Fictional address, made up for this demo.', directions: 'Get directions',
      footBrand: '© Ribeira Café (fictional brand)', footLink: 'Demo made by rfcb solutions',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      cats: { manha: 'Breakfast', almoco: 'Lunch', doces: 'Sweets', bebidas: 'Drinks' },
      specials: ['Grandma Rosa’s orange cake', 'Ovar sponge cake', 'Almond tart', 'Carrot muffins', 'Biscuit cake', 'Honey cornbread', 'Torched custard']
    }
  };

  // [pt, en, descrição pt, descrição en, preço, dietas]
  var MENU = {
    manha: [
      ['Torrada de pão caseiro', 'Homemade toast', 'Manteiga dos Açores', 'Azorean butter', 1.8, 'v'],
      ['Tosta mista', 'Ham & cheese toastie', 'Fiambre e queijo da serra', 'Ham and mountain cheese', 3.2, ''],
      ['Pastel de nata', 'Custard tart', 'Acabado de sair do forno', 'Fresh from the oven', 1.3, 'v'],
      ['Iogurte com granola', 'Yoghurt & granola', 'Mel e fruta da época', 'Honey and seasonal fruit', 3.9, 'vg'],
      ['Ovos mexidos', 'Scrambled eggs', 'Com cebolinho, no pão de milho', 'With chives, on cornbread', 4.5, 'v']
    ],
    almoco: [
      ['Sopa do dia', 'Soup of the day', 'Pergunte ao balcão', 'Ask at the counter', 2.5, 'vg'],
      ['Bifana no pão', 'Pork sandwich', 'Com mostarda da casa', 'With house mustard', 4.5, ''],
      ['Salada de grão', 'Chickpea salad', 'Bacalhau, ovo e salsa', 'Salt cod, egg and parsley', 7.9, 'g'],
      ['Quiche de legumes', 'Vegetable quiche', 'Com salada verde', 'With green salad', 6.9, 'v'],
      ['Menu do dia', 'Lunch deal', 'Sopa, prato e café', 'Soup, main and coffee', 9.5, '']
    ],
    doces: [
      ['Bolo de laranja', 'Orange cake', 'Receita da avó Rosa', 'Grandma Rosa’s recipe', 2.4, 'v'],
      ['Pão de ló', 'Sponge cake', 'Húmido, como deve ser', 'Moist, as it should be', 2.6, 'v'],
      ['Arroz doce', 'Rice pudding', 'Com canela', 'With cinnamon', 2.2, 'vg'],
      ['Bolo de chocolate sem farinha', 'Flourless chocolate cake', 'Denso e escuro', 'Dense and dark', 3.2, 'vg']
    ],
    bebidas: [
      ['Café', 'Espresso', 'Torrado no bairro', 'Roasted in the neighbourhood', 0.9, 'vg'],
      ['Galão', 'Galão (milky coffee)', 'Em copo alto', 'In a tall glass', 1.6, 'vg'],
      ['Sumo de laranja natural', 'Fresh orange juice', 'Espremido na hora', 'Squeezed to order', 3.0, 'vg'],
      ['Chá de cidreira', 'Lemon balm tea', 'Folhas frescas', 'Fresh leaves', 1.5, 'vg']
    ]
  };

  // 0 = domingo; minutos desde a meia-noite.
  var HOURS = [[8 * 60, 13 * 60], null, [450, 1140], [450, 1140], [450, 1140], [450, 1200], [480, 1200]];
  var EVENTS = {
    2: ['Clube de leitura', 'Book club', '18:30'],
    4: ['Noite de fado à guitarra', 'Fado night', '21:00'],
    5: ['Prova de cafés de especialidade', 'Specialty coffee tasting', '17:00'],
    6: ['Mercado de produtores na esplanada', 'Producers’ market on the terrace', '10:00']
  };

  var lang = 'pt';
  try { lang = localStorage.getItem('ribeira-lang') === 'en' ? 'en' : 'pt'; } catch (e) { /* sem armazenamento */ }
  var cat = 'manha';
  var diets = { v: false, g: false };

  function t(k) { return T[lang][k]; }
  function fill(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k]; }); }
  function hm(min) { var h = Math.floor(min / 60), m = min % 60; return h + ':' + (m < 10 ? '0' : '') + m; }
  function euro(n) { return lang === 'pt' ? n.toFixed(2).replace('.', ',') + ' €' : '€' + n.toFixed(2); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  /* ---------- Ementa ---------- */
  var tabsBox = document.getElementById('tabs');
  var panel = document.getElementById('painel');

  function renderTabs() {
    tabsBox.textContent = '';
    Object.keys(MENU).forEach(function (c, i, all) {
      var b = el('button', '', t('cats')[c]);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(c === cat));
      b.setAttribute('aria-controls', 'painel');
      b.tabIndex = c === cat ? 0 : -1;
      b.addEventListener('click', function () { cat = c; renderTabs(); renderMenu(); });
      b.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        cat = all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
        renderTabs(); renderMenu();
        tabsBox.querySelector('[aria-selected="true"]').focus();
      });
      tabsBox.appendChild(b);
    });
  }

  function renderMenu() {
    panel.textContent = '';
    var items = MENU[cat].filter(function (it) {
      return (!diets.v || it[5].indexOf('v') >= 0) && (!diets.g || it[5].indexOf('g') >= 0);
    });
    if (!items.length) { panel.appendChild(el('li', 'empty', t('empty'))); return; }
    items.forEach(function (it) {
      var li = el('li');
      var name = el('span', 'name', lang === 'pt' ? it[0] : it[1]);
      var tags = el('span', 'tags');
      if (it[5].indexOf('v') >= 0) { var v = el('span', 'dot v'); v.title = t('dietV'); v.setAttribute('aria-label', t('dietV')); tags.appendChild(v); }
      if (it[5].indexOf('g') >= 0) { var g = el('span', 'dot g'); g.title = t('dietG'); g.setAttribute('aria-label', t('dietG')); tags.appendChild(g); }
      name.appendChild(tags);
      name.appendChild(el('span', 'desc', lang === 'pt' ? it[2] : it[3]));
      li.appendChild(name);
      li.appendChild(el('span', 'dots'));
      li.appendChild(el('span', 'price', euro(it[4])));
      panel.appendChild(li);
    });
  }

  document.querySelectorAll('#diet .chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var d = chip.getAttribute('data-diet');
      diets[d] = !diets[d];
      chip.setAttribute('aria-pressed', String(diets[d]));
      renderMenu();
    });
  });

  /* ---------- Horário e estado ---------- */
  var now = new Date();
  var todayIdx = now.getDay();
  var minutes = now.getHours() * 60 + now.getMinutes();

  function renderHours() {
    var body = document.getElementById('hours');
    body.textContent = '';
    [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
      var row = el('tr', d === todayIdx ? 'is-today' : '');
      row.appendChild(el('td', '', t('days')[d] + (d === todayIdx ? ' ' + t('today') : '')));
      row.appendChild(el('td', '', HOURS[d] ? hm(HOURS[d][0]) + ' – ' + hm(HOURS[d][1]) : t('closed')));
      body.appendChild(row);
    });
    var status = document.getElementById('status');
    var h = HOURS[todayIdx];
    if (h && minutes >= h[0] && minutes < h[1]) {
      status.className = 'status open';
      status.textContent = fill(t('openNow'), { t: hm(h[1]) });
      return;
    }
    status.className = 'status closed';
    for (var i = 0; i < 8; i++) {
      var d = (todayIdx + i) % 7;
      if (!HOURS[d] || (i === 0 && minutes >= HOURS[d][0])) continue;
      var w = i === 0 ? t('todayWord') : i === 1 ? t('tomorrow') : t('days')[d].toLowerCase();
      status.textContent = fill(t('closedNow'), { w: w, t: hm(HOURS[d][0]) });
      break;
    }
  }

  /* ---------- Agenda dos próximos 7 dias ---------- */
  function renderEvents() {
    var box = document.getElementById('events');
    box.textContent = '';
    for (var i = 0; i < 7; i++) {
      var d = new Date(now); d.setDate(now.getDate() + i);
      var ev = EVENTS[d.getDay()];
      if (!ev) continue;
      var li = el('li');
      var when = el('span', 'when');
      when.appendChild(el('b', '', String(d.getDate())));
      when.appendChild(el('small', '', t('days')[d.getDay()].slice(0, 3)));
      li.appendChild(when);
      li.appendChild(el('span', 'what', lang === 'pt' ? ev[0] : ev[1]));
      li.appendChild(el('span', 'time', ev[2]));
      box.appendChild(li);
    }
  }

  /* ---------- Reserva de mesa ---------- */
  var daySel = document.getElementById('book-day');
  var timeSel = document.getElementById('book-time');

  function renderBookingDays() {
    var keep = daySel.value;
    daySel.textContent = '';
    for (var i = 0; i < 10; i++) {
      var d = new Date(now); d.setDate(now.getDate() + i);
      var o = el('option', '', (i === 0 ? t('todayWord') : i === 1 ? t('tomorrow') : t('days')[d.getDay()]) + ', ' + d.getDate() + '/' + (d.getMonth() + 1));
      o.value = String(i);
      if (!HOURS[d.getDay()]) o.disabled = true;
      daySel.appendChild(o);
    }
    if (keep) daySel.value = keep;
    if (daySel.selectedOptions[0] && daySel.selectedOptions[0].disabled) {
      var firstOpen = daySel.querySelector('option:not([disabled])');
      if (firstOpen) daySel.value = firstOpen.value;
    }
    renderTimes();
  }

  function renderTimes() {
    var keep = timeSel.value;
    timeSel.textContent = '';
    var d = new Date(now); d.setDate(now.getDate() + Number(daySel.value || 0));
    var h = HOURS[d.getDay()];
    if (!h) return;
    var isToday = Number(daySel.value) === 0;
    for (var m = h[0]; m <= h[1] - 60; m += 30) {
      if (isToday && m <= minutes + 30) continue;
      var o = el('option', '', hm(m)); o.value = hm(m); timeSel.appendChild(o);
    }
    if (keep) timeSel.value = keep;
  }
  daySel.addEventListener('change', renderTimes);

  document.getElementById('book').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = this, err = document.getElementById('book-error');
    var name = f.nome.value.trim();
    if (!name) { err.textContent = t('errName'); f.nome.focus(); return; }
    if (!timeSel.value) { err.textContent = t('errClosed'); daySel.focus(); return; }
    err.textContent = '';
    var msg = fill(t('msg'), { p: f.pessoas.value, d: daySel.selectedOptions[0].textContent, h: timeSel.value, n: name });
    if (f.notas.value.trim()) msg += fill(t('msgNotes'), { x: f.notas.value.trim() });
    document.getElementById('preview-text').textContent = msg;
    var pv = document.getElementById('preview');
    pv.hidden = false;
    pv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  /* ---------- Idioma ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(function (n) { n.textContent = t(n.getAttribute('data-t')); });
    document.querySelectorAll('[data-t-html]').forEach(function (n) { n.innerHTML = t(n.getAttribute('data-t-html')); }); // só textos fixos deste ficheiro
    document.querySelectorAll('[data-t-ph]').forEach(function (n) { n.placeholder = t(n.getAttribute('data-t-ph')); });
    document.querySelectorAll('[data-t-aria]').forEach(function (n) { n.setAttribute('aria-label', t(n.getAttribute('data-t-aria'))); });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    document.getElementById('special').textContent = t('specials')[now.getDate() % 7];
    renderTabs(); renderMenu(); renderHours(); renderEvents(); renderBookingDays();
    var pv = document.getElementById('preview');
    if (!pv.hidden) document.getElementById('book').requestSubmit();
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.getAttribute('data-lang');
      try { localStorage.setItem('ribeira-lang', lang); } catch (e) { /* sem armazenamento */ }
      applyLang();
    });
  });

  applyLang();
})();
