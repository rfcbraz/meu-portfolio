(function () {
  'use strict';

  var MENU = {
    manha: [
      ['Torrada de pão caseiro', 'Manteiga dos Açores', '1,80 €'],
      ['Tosta mista', 'Fiambre e queijo da serra', '3,20 €'],
      ['Pastel de nata', 'Acabado de sair do forno', '1,30 €'],
      ['Iogurte com granola', 'Mel e fruta da época', '3,90 €']
    ],
    almoco: [
      ['Sopa do dia', 'Pergunte ao balcão', '2,50 €'],
      ['Bifana no pão', 'Com mostarda da casa', '4,50 €'],
      ['Salada de grão', 'Bacalhau, ovo e salsa', '7,90 €'],
      ['Menu do dia', 'Sopa, prato e café', '9,50 €']
    ],
    doces: [
      ['Bolo de laranja', 'Receita da avó Rosa', '2,40 €'],
      ['Pão de ló', 'Húmido, como deve ser', '2,60 €'],
      ['Arroz doce', 'Com canela', '2,20 €'],
      ['Bola de Berlim', 'Com ou sem creme', '1,90 €']
    ],
    bebidas: [
      ['Café', 'Torrado no bairro', '0,90 €'],
      ['Galão', 'Em copo alto', '1,60 €'],
      ['Sumo de laranja natural', 'Espremido na hora', '3,00 €'],
      ['Chá de cidreira', 'Folhas frescas', '1,50 €']
    ]
  };

  // 0 = domingo. Horas em minutos desde a meia-noite.
  var HOURS = [
    { day: 'Domingo', open: 8 * 60, close: 13 * 60 },
    { day: 'Segunda', open: null, close: null },
    { day: 'Terça', open: 7 * 60 + 30, close: 19 * 60 },
    { day: 'Quarta', open: 7 * 60 + 30, close: 19 * 60 },
    { day: 'Quinta', open: 7 * 60 + 30, close: 19 * 60 },
    { day: 'Sexta', open: 7 * 60 + 30, close: 20 * 60 },
    { day: 'Sábado', open: 8 * 60, close: 20 * 60 }
  ];
  var SPECIALS = ['Bolo de laranja da avó Rosa', 'Pão de ló de Ovar', 'Tarte de amêndoa', 'Queques de cenoura', 'Bolo de bolacha', 'Broas de mel', 'Leite-creme queimado na hora'];

  function time(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return h + ':' + (m < 10 ? '0' : '') + m;
  }

  /* Ementa com separadores */
  var panel = document.getElementById('painel');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  function showCategory(cat) {
    panel.textContent = '';
    MENU[cat].forEach(function (item) {
      var li = document.createElement('li');
      var name = document.createElement('span');
      name.className = 'name';
      name.textContent = item[0];
      var desc = document.createElement('span');
      desc.className = 'desc';
      desc.textContent = item[1];
      name.appendChild(desc);
      var dots = document.createElement('span');
      dots.className = 'dots';
      var price = document.createElement('span');
      price.className = 'price';
      price.textContent = item[2];
      li.appendChild(name);
      li.appendChild(dots);
      li.appendChild(price);
      panel.appendChild(li);
    });
    tabs.forEach(function (tab) {
      tab.setAttribute('aria-selected', String(tab.getAttribute('data-cat') === cat));
      tab.tabIndex = tab.getAttribute('data-cat') === cat ? 0 : -1;
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { showCategory(tab.getAttribute('data-cat')); });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      next.click();
    });
  });
  showCategory('manha');

  /* Horário, com o dia de hoje destacado e o estado "aberto agora" */
  var now = new Date();
  var today = now.getDay();
  var minutes = now.getHours() * 60 + now.getMinutes();
  var body = document.getElementById('hours');
  // A semana começa à segunda, como é habitual em Portugal.
  [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
    var row = document.createElement('tr');
    if (d === today) row.className = 'today';
    var name = document.createElement('td');
    name.textContent = HOURS[d].day + (d === today ? ' (hoje)' : '');
    var when = document.createElement('td');
    when.textContent = HOURS[d].open === null ? 'Encerrado' : time(HOURS[d].open) + ' – ' + time(HOURS[d].close);
    row.appendChild(name);
    row.appendChild(when);
    body.appendChild(row);
  });

  var h = HOURS[today];
  var status = document.getElementById('status');
  if (h.open !== null && minutes >= h.open && minutes < h.close) {
    status.className = 'status open';
    status.textContent = 'Aberto agora · fecha às ' + time(h.close);
  } else {
    status.className = 'status closed';
    // Próxima abertura.
    for (var i = 0; i < 8; i++) {
      var d = (today + i) % 7;
      var o = HOURS[d].open;
      if (o === null || (i === 0 && minutes >= o)) continue;
      status.textContent = 'Fechado · abre ' + (i === 0 ? 'hoje' : i === 1 ? 'amanhã' : HOURS[d].day.toLowerCase()) + ' às ' + time(o);
      break;
    }
  }

  document.getElementById('special').textContent = SPECIALS[now.getDate() % SPECIALS.length];
})();
