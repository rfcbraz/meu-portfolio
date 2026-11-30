(function () {
  'use strict';

  var SERVICES = [
    { id: 'corte', name: 'Corte clássico', mins: 30, price: 14 },
    { id: 'barba', name: 'Barba à navalha', mins: 30, price: 12 },
    { id: 'combo', name: 'Corte + barba', mins: 60, price: 23 },
    { id: 'crianca', name: 'Corte criança (até 12)', mins: 30, price: 10 },
    { id: 'degrade', name: 'Degradê com risco', mins: 45, price: 17 }
  ];
  var WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  var WEEKDAYS_LONG = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  var MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  var state = { service: null, day: null, time: null };

  function $(id) { return document.getElementById(id); }
  function euro(n) { return n.toFixed(2).replace('.', ',') + ' €'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function longDate(d) { return WEEKDAYS_LONG[d.getDay()] + ', ' + d.getDate() + ' de ' + MONTHS[d.getMonth()]; }

  function go(step) {
    for (var i = 1; i <= 5; i++) $('step-' + i).hidden = i !== step;
    document.querySelectorAll('.steps li').forEach(function (li) {
      var n = Number(li.getAttribute('data-step'));
      li.className = n < step ? 'is-done' : n === step ? 'is-current' : '';
    });
    renderSummary();
    var heading = document.querySelector('#step-' + step + ' h2');
    if (heading) { heading.tabIndex = -1; heading.focus(); }
  }

  function renderSummary() {
    var box = $('summary');
    box.textContent = '';
    function row(label, value) {
      var div = document.createElement('div');
      var a = document.createElement('span'); a.textContent = label;
      var b = document.createElement('strong'); b.textContent = value;
      div.appendChild(a); div.appendChild(b); box.appendChild(div);
    }
    if (state.service) row('Serviço', state.service.name + ' · ' + euro(state.service.price));
    if (state.day) row('Dia', longDate(state.day));
    if (state.time) row('Hora', state.time);
  }

  /* 1. Serviços */
  SERVICES.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'service';
    var name = document.createElement('strong'); name.textContent = s.name;
    var meta = document.createElement('span'); meta.className = 'meta'; meta.textContent = s.mins + ' minutos';
    var price = document.createElement('span'); price.className = 'price'; price.textContent = euro(s.price);
    b.appendChild(name); b.appendChild(meta); b.appendChild(price);
    b.addEventListener('click', function () { state.service = s; state.day = null; state.time = null; renderDays(); go(2); });
    $('services').appendChild(b);
  });

  /* 2. Dias: as próximas duas semanas */
  function renderDays() {
    var box = $('days');
    box.textContent = '';
    var start = new Date();
    start.setHours(0, 0, 0, 0);
    for (var i = 0; i < 14; i++) {
      var d = new Date(start);
      d.setDate(start.getDate() + i);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'day';
      var closed = d.getDay() === 0 || d.getDay() === 1;
      b.disabled = closed;
      b.setAttribute('aria-label', longDate(d) + (closed ? ' (fechado)' : ''));
      var w = document.createElement('small'); w.textContent = i === 0 ? 'Hoje' : WEEKDAYS[d.getDay()];
      var n = document.createElement('b'); n.textContent = d.getDate();
      var m = document.createElement('small'); m.textContent = MONTHS[d.getMonth()].slice(0, 3);
      b.appendChild(w); b.appendChild(n); b.appendChild(m);
      (function (day) {
        b.addEventListener('click', function () { state.day = day; state.time = null; renderSlots(); go(3); });
      })(d);
      box.appendChild(b);
    }
  }

  /* 3. Horas: 9h às 19h, com algumas ocupadas de forma estável para cada dia */
  function busy(day, minutes) {
    var seed = day.getDate() * 31 + day.getMonth() * 7 + minutes / 30;
    return Math.abs(Math.sin(seed) * 10000) % 1 < 0.35;
  }

  function renderSlots() {
    var box = $('slots');
    box.textContent = '';
    $('day-label').textContent = longDate(state.day) + ' · ' + state.service.name + ' (' + state.service.mins + ' min)';
    var now = new Date();
    var isToday = state.day.toDateString() === now.toDateString();
    for (var t = 9 * 60; t + state.service.mins <= 19 * 60; t += 30) {
      if (t >= 13 * 60 && t < 14 * 60) continue; // almoço
      var label = pad(Math.floor(t / 60)) + ':' + pad(t % 60);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot';
      b.textContent = label;
      var past = isToday && t <= now.getHours() * 60 + now.getMinutes();
      var taken = busy(state.day, t);
      b.disabled = past || taken;
      if (b.disabled) b.setAttribute('aria-label', label + ' (indisponível)');
      (function (time) {
        b.addEventListener('click', function () { state.time = time; go(4); });
      })(label);
      box.appendChild(b);
    }
  }

  /* 4. Dados e confirmação */
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = this.nome.value.trim();
    var tel = this.tel.value.replace(/\s+/g, '');
    if (!name) { $('error').textContent = 'Escreve o teu nome.'; this.nome.focus(); return; }
    if (!/^(\+351)?9\d{8}$/.test(tel)) { $('error').textContent = 'Indica um telemóvel português (9 dígitos, começa por 9).'; this.tel.focus(); return; }
    $('error').textContent = '';
    $('done-text').textContent = name.split(' ')[0] + ', ficas marcado para ' + longDate(state.day) + ' às ' + state.time + ' (' + state.service.name + ', ' + euro(state.service.price) + ').';
    $('ics').href = icsLink();
    go(5);
  });

  function icsLink() {
    var p = state.time.split(':');
    var start = new Date(state.day);
    start.setHours(Number(p[0]), Number(p[1]));
    var end = new Date(start.getTime() + state.service.mins * 60000);
    function stamp(d) {
      return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00';
    }
    var ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//rfcb solutions//demo//PT',
      'BEGIN:VEVENT',
      'UID:' + Date.now() + '@demo.rfcb.pt',
      'DTSTAMP:' + stamp(new Date()),
      'DTSTART:' + stamp(start),
      'DTEND:' + stamp(end),
      'SUMMARY:' + state.service.name + ' · Corte Fino (demonstração)',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    return URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  }

  document.querySelectorAll('[data-back]').forEach(function (b) {
    b.addEventListener('click', function () { go(Number(b.getAttribute('data-back'))); });
  });
  $('restart').addEventListener('click', function () {
    state = { service: null, day: null, time: null };
    $('form').reset();
    go(1);
  });

  renderSummary();
})();
