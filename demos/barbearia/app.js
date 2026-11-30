(function () {
  'use strict';

  var SERVICES = [
    { id: 'corte', name: 'Corte clássico', mins: 30, price: 14, desc: 'Tesoura e máquina, lavagem incluída' },
    { id: 'barba', name: 'Barba à navalha', mins: 30, price: 12, desc: 'Toalha quente e óleo de barba' },
    { id: 'combo', name: 'Corte + barba', mins: 60, price: 23, desc: 'O serviço completo, com desconto' },
    { id: 'degrade', name: 'Degradê com risco', mins: 45, price: 17, desc: 'Acabamento à navalha' },
    { id: 'crianca', name: 'Corte criança (até 12)', mins: 30, price: 10, desc: 'Com paciência e um chupa no fim' }
  ];
  // off: dias da semana em que não trabalha (0 = domingo)
  var BARBERS = [
    { id: 'any', name: 'Sem preferência', role: 'O primeiro livre', initials: '★', off: [] },
    { id: 'rui', art: 'o', name: 'Rui', role: 'Clássicos e barba', initials: 'R', off: [6] },
    { id: 'tiago', art: 'o', name: 'Tiago', role: 'Degradês e desenhos', initials: 'T', off: [2] },
    { id: 'marta', art: 'a', name: 'Marta', role: 'Cortes de criança', initials: 'M', off: [4] }
  ];
  var CLOSED = [0, 1]; // domingo e segunda
  var WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  var WEEKDAYS_LONG = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  var MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var STORE = 'cortefino-marcacoes';

  var state = { service: null, barber: null, day: null, time: null };
  var bookings = [];
  try { bookings = JSON.parse(localStorage.getItem(STORE) || '[]') || []; } catch (e) { bookings = []; }
  // Só interessam marcações futuras.
  bookings = bookings.filter(function (b) { return new Date(b.start) > new Date(); });

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function euro(n) { return n.toFixed(2).replace('.', ',') + ' €'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function hm(min) { return pad(Math.floor(min / 60)) + ':' + pad(min % 60); }
  function toMin(s) { var p = s.split(':'); return Number(p[0]) * 60 + Number(p[1]); }
  function longDate(d) { return WEEKDAYS_LONG[d.getDay()] + ', ' + d.getDate() + ' de ' + MONTHS[d.getMonth()]; }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(bookings)); } catch (e) { /* sem armazenamento */ } }

  /* ---------- Navegação entre passos ---------- */
  var current = 1;
  function go(step) {
    current = step;
    document.querySelectorAll('.step').forEach(function (s) { s.hidden = true; });
    $(step === 'mine' ? 'step-mine' : 'step-' + step).hidden = false;
    document.querySelectorAll('.steps li').forEach(function (li) {
      var n = Number(li.getAttribute('data-step'));
      li.className = step === 'mine' ? '' : n < step ? 'is-done' : n === step ? 'is-current' : '';
    });
    renderSummary();
    var heading = document.querySelector((step === 'mine' ? '#step-mine' : '#step-' + step) + ' h2');
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    if (window.innerWidth < 820) heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderSummary() {
    var box = $('summary');
    box.textContent = '';
    function row(label, value) {
      var div = el('div');
      div.appendChild(el('span', '', label));
      div.appendChild(el('strong', '', value));
      box.appendChild(div);
    }
    if (state.service) row('Serviço', state.service.name + ' · ' + euro(state.service.price));
    if (state.barber) row('Barbeiro', state.barber.name);
    if (state.day) row('Dia', longDate(state.day));
    if (state.time) row('Hora', state.time + ' – ' + hm(toMin(state.time) + state.service.mins));
    $('mine-count').textContent = bookings.length;
  }

  /* ---------- 1. Serviços ---------- */
  SERVICES.forEach(function (s) {
    var b = el('button', 'service');
    b.type = 'button';
    b.appendChild(el('strong', '', s.name));
    b.appendChild(el('span', 'meta', s.desc));
    var foot = el('span', 'service-foot');
    foot.appendChild(el('span', 'price', euro(s.price)));
    foot.appendChild(el('span', 'meta', s.mins + ' min'));
    b.appendChild(foot);
    b.addEventListener('click', function () {
      state = { service: s, barber: null, day: null, time: null };
      renderBarbers(); go(2);
    });
    $('services').appendChild(b);
  });

  /* ---------- 2. Barbeiros ---------- */
  function renderBarbers() {
    var box = $('barbers');
    box.textContent = '';
    BARBERS.forEach(function (p) {
      var b = el('button', 'barber');
      b.type = 'button';
      b.appendChild(el('span', 'avatar', p.initials));
      var info = el('span', 'barber-info');
      info.appendChild(el('strong', '', p.name));
      info.appendChild(el('span', 'meta', p.role));
      if (p.off.length) info.appendChild(el('span', 'meta off', 'Folga à ' + WEEKDAYS_LONG[p.off[0]]));
      b.appendChild(info);
      b.addEventListener('click', function () { state.barber = p; state.day = null; state.time = null; renderDays(); go(3); });
      box.appendChild(b);
    });
  }

  /* ---------- 3. Dias ---------- */
  function worksOn(barber, day) { return CLOSED.indexOf(day.getDay()) < 0 && barber.off.indexOf(day.getDay()) < 0; }

  function renderDays() {
    var box = $('days');
    box.textContent = '';
    $('days-hint').textContent = 'Fechamos ao domingo e à segunda.' + (state.barber.off.length ? ' ' + (state.barber.art === 'a' ? 'A ' : 'O ') + state.barber.name + ' folga à ' + WEEKDAYS_LONG[state.barber.off[0]] + '.' : '');
    var start = new Date(); start.setHours(0, 0, 0, 0);
    for (var i = 0; i < 14; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i);
      var b = el('button', 'day');
      b.type = 'button';
      var free = worksOn(state.barber, d) && freeSlots(d).length > 0;
      b.disabled = !free;
      b.setAttribute('aria-label', longDate(d) + (free ? '' : ' (indisponível)'));
      b.appendChild(el('small', '', i === 0 ? 'Hoje' : WEEKDAYS[d.getDay()]));
      b.appendChild(el('b', '', String(d.getDate())));
      b.appendChild(el('small', '', free ? freeSlots(d).length + ' vagas' : 'fechado'));
      (function (day) { b.addEventListener('click', function () { state.day = day; state.time = null; renderSlots(); go(4); }); })(d);
      box.appendChild(b);
    }
  }

  /* ---------- 4. Horas ---------- */
  // Ocupação estável por dia e barbeiro, mais as marcações feitas aqui.
  function busy(day, minutes, barberId) {
    var seed = day.getDate() * 31 + day.getMonth() * 7 + minutes / 30 + barberId.length * 13;
    if (Math.abs(Math.sin(seed) * 10000) % 1 < 0.33) return true;
    return bookings.some(function (b) {
      var s = new Date(b.start);
      if (s.toDateString() !== day.toDateString()) return false;
      if (barberId !== 'any' && b.barberId !== barberId) return false;
      var bs = s.getHours() * 60 + s.getMinutes();
      return minutes < bs + b.mins && minutes + 30 > bs;
    });
  }

  function slotFree(day, t) {
    if (state.barber.id !== 'any') return !busy(day, t, state.barber.id);
    // Sem preferência: basta um barbeiro a trabalhar e livre.
    return BARBERS.slice(1).some(function (p) { return worksOn(p, day) && !busy(day, t, p.id); });
  }

  function freeSlots(day) {
    var out = [];
    var now = new Date();
    var isToday = day.toDateString() === now.toDateString();
    for (var t = 9 * 60; t + state.service.mins <= 19 * 60; t += 30) {
      if (t < 14 * 60 && t + state.service.mins > 13 * 60) continue; // almoço 13h–14h
      if (isToday && t <= now.getHours() * 60 + now.getMinutes()) continue;
      var ok = true;
      for (var m = t; m < t + state.service.mins; m += 30) if (!slotFree(day, m)) { ok = false; break; }
      if (ok) out.push(t);
    }
    return out;
  }

  function renderSlots() {
    var box = $('slots');
    box.textContent = '';
    $('day-label').textContent = longDate(state.day) + ' · ' + state.service.name + ' (' + state.service.mins + ' min) com ' + (state.barber.id === 'any' ? 'qualquer barbeiro' : state.barber.name);
    var free = freeSlots(state.day);
    [['Manhã', 9 * 60, 13 * 60], ['Tarde', 14 * 60, 19 * 60]].forEach(function (g) {
      var group = el('div', 'slot-group');
      group.appendChild(el('h3', '', g[0]));
      var grid = el('div', 'slots');
      for (var t = g[1]; t < g[2]; t += 30) {
        if (t + state.service.mins > g[2]) break;
        var b = el('button', 'slot', hm(t));
        b.type = 'button';
        var ok = free.indexOf(t) >= 0;
        b.disabled = !ok;
        if (!ok) b.setAttribute('aria-label', hm(t) + ' (indisponível)');
        (function (time) { b.addEventListener('click', function () { state.time = time; go(5); }); })(hm(t));
        grid.appendChild(b);
      }
      group.appendChild(grid);
      box.appendChild(group);
    });
  }

  /* ---------- 5. Dados e confirmação ---------- */
  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = this;
    var name = f.nome.value.trim();
    var tel = f.tel.value.replace(/\s+/g, '');
    if (!name) { $('error').textContent = 'Escreve o teu nome.'; f.nome.focus(); return; }
    if (!/^(\+351)?9\d{8}$/.test(tel)) { $('error').textContent = 'Indica um telemóvel português (9 dígitos, começa por 9).'; f.tel.focus(); return; }
    $('error').textContent = '';

    var start = new Date(state.day);
    var tm = toMin(state.time);
    start.setHours(Math.floor(tm / 60), tm % 60, 0, 0);
    // Sem preferência: fica com o primeiro barbeiro livre a essa hora.
    var barber = state.barber;
    if (barber.id === 'any') {
      barber = BARBERS.slice(1).filter(function (p) {
        if (!worksOn(p, state.day)) return false;
        for (var m = tm; m < tm + state.service.mins; m += 30) if (busy(state.day, m, p.id)) return false;
        return true;
      })[0] || BARBERS[1];
    }
    var reminder = f.lembrete.value;
    bookings.push({ id: Date.now(), start: start.toISOString(), mins: state.service.mins, service: state.service.name, price: state.service.price, barberId: barber.id, barber: barber.name, name: name });
    bookings.sort(function (a, b) { return new Date(a.start) - new Date(b.start); });
    save();

    $('done-text').textContent = name.split(' ')[0] + ', a tua marcação com ' + (barber.art === 'a' ? 'a ' : 'o ') + barber.name + ' está feita para ' + longDate(state.day) + ', das ' + state.time + ' às ' + hm(tm + state.service.mins) + ' (' + state.service.name + ', ' + euro(state.service.price) + ').' + (reminder !== 'nenhum' ? ' Na véspera recebias um lembrete por ' + reminder + '.' : '');
    $('ics').href = icsLink(start, state.service, barber);
    go(6);
  });

  function stamp(d) { return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00'; }
  function icsLink(start, service, barber) {
    var end = new Date(start.getTime() + service.mins * 60000);
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//rfcb solutions//demo//PT', 'BEGIN:VEVENT',
      'UID:' + Date.now() + '@demo.rfcb.pt', 'DTSTAMP:' + stamp(new Date()), 'DTSTART:' + stamp(start), 'DTEND:' + stamp(end),
      'SUMMARY:' + service.name + ' com ' + barber.name + ' · Corte Fino (demonstração)',
      'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:Corte Fino daqui a 2 horas', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    return URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  }

  /* ---------- As minhas marcações ---------- */
  function renderMine() {
    var box = $('mine');
    box.textContent = '';
    if (!bookings.length) { box.appendChild(el('li', 'empty', 'Ainda não tens marcações.')); return; }
    bookings.forEach(function (b) {
      var s = new Date(b.start);
      var li = el('li');
      var when = el('div', 'mine-when');
      when.appendChild(el('b', '', String(s.getDate())));
      when.appendChild(el('small', '', MONTHS[s.getMonth()].slice(0, 3)));
      var info = el('div', 'mine-info');
      info.appendChild(el('strong', '', b.service + ' · ' + b.barber));
      info.appendChild(el('span', 'meta', WEEKDAYS_LONG[s.getDay()] + ', ' + hm(s.getHours() * 60 + s.getMinutes()) + ' – ' + hm(s.getHours() * 60 + s.getMinutes() + b.mins) + ' · ' + euro(b.price)));
      var cancel = el('button', 'cancel', 'Cancelar');
      cancel.type = 'button';
      cancel.setAttribute('aria-label', 'Cancelar ' + b.service + ' de ' + longDate(s));
      cancel.addEventListener('click', function () {
        if (cancel.getAttribute('data-confirm')) {
          bookings = bookings.filter(function (x) { return x.id !== b.id; });
          save(); renderMine(); renderSummary();
        } else {
          cancel.setAttribute('data-confirm', '1');
          cancel.textContent = 'Confirmar cancelamento';
        }
      });
      li.appendChild(when); li.appendChild(info); li.appendChild(cancel);
      box.appendChild(li);
    });
  }

  function openMine() { renderMine(); go('mine'); }
  $('open-mine').addEventListener('click', openMine);
  $('see-mine').addEventListener('click', openMine);
  function restart() { state = { service: null, barber: null, day: null, time: null }; $('form').reset(); go(1); }
  $('new-booking').addEventListener('click', restart);
  $('home').addEventListener('click', function (e) { e.preventDefault(); restart(); });

  document.querySelectorAll('[data-back]').forEach(function (b) {
    b.addEventListener('click', function () { go(Number(b.getAttribute('data-back'))); });
  });

  save();
  renderSummary();
})();
