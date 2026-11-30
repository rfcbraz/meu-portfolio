/*
 * Movimento do site: scroll suave, títulos, cores das secções e a lente da abertura
 * que revela o código. Se este ficheiro falhar, o site continua legível e funcional.
 */
(function () {
  'use strict';

  if (!window.gsap || !window.ScrollTrigger) return;

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var root = document.documentElement;
  var body = document.body;
  var hero = document.querySelector('.hero');
  var reveal = document.querySelector('.hero-reveal');

  root.classList.add('motion');

  var CODE = [
    'const rfcb = new Solutions({',
    '  stack: ["React", "Node.js", "TypeScript", "Flutter"],',
    '  entrega: ["web", "api", "ios", "android"],',
    '});',
    '',
    'async function criarProduto(ideia) {',
    '  const plano = await rfcb.perceber(ideia);',
    '  const app = await rfcb.construir(plano);',
    '',
    '  while (!app.testes.passam()) {',
    '    await rfcb.corrigir(app);',
    '  }',
    '',
    '  return app.publicar({ dominio: cliente.site });',
    '}',
    '',
    'export const contacto = () => "Vamos falar?";',
    ''
  ].join('\n');

  /* ---------- Scroll suave ---------- */

  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.11, wheelMultiplier: 1, autoRaf: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  document.addEventListener('site:modal', function (e) {
    if (!lenis) return;
    if (e.detail.open) lenis.stop(); else lenis.start();
  });

  document.addEventListener('click', function (e) {
    var link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!link || link.classList.contains('email-trigger')) return;
    var hash = link.getAttribute('href');
    var target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
    if (!target) return;
    e.preventDefault();
    window.history.pushState(null, '', hash);
    // docTop: a secção pode estar presa (fixed) neste momento.
    var y = target === body ? 0 : Math.max(0, docTop(target) - (target.tagName === 'SECTION' ? 0 : 70));
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo(0, y);
    if (target !== body) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });

  /* ---------- Títulos palavra a palavra ---------- */

  function splitWords(el) {
    var text = el.textContent.trim();
    el.textContent = '';
    text.split(/\s+/).forEach(function (word, i) {
      if (i) el.appendChild(document.createTextNode(' '));
      var outer = document.createElement('span');
      outer.className = 'w';
      var inner = document.createElement('span');
      inner.className = 'wi';
      inner.textContent = word;
      outer.appendChild(inner);
      el.appendChild(outer);
    });
  }

  var titles = gsap.utils.toArray('main h2');
  titles.forEach(splitWords);

  if (!reduce) {
    titles.forEach(function (title) {
      gsap.from(title.querySelectorAll('.wi'), {
        yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.06,
        scrollTrigger: { trigger: title, start: 'top 88%', once: true }
      });
    });
    // Cartões e textos entram de fora do ecrã, cada um pelo lado mais próximo, e saem ao voltar para cima.
    var slideGroups = [
      '#services .section-label', '.service-card',
      '#projects .section-label', '.project-card', '.demo-card',
      '#process .section-label', '.process-step',
      '#skills .section-label', '.skill-card',
      '#about .section-label', '.about-text p', '.stat-card'
    ];
    var NAV_CLEARANCE = 90;
    var slides = [];
    var alternate = 0;

    // O elemento tem de estar no sítio quando esta referência chega ao topo da página.
    function limitFor(selector, el, index) {
      if (selector === '.service-card') return document.querySelector('#services h2');
      if (selector === '.process-step') return document.querySelector('#process h2');
      if (selector === '.skill-card') return document.querySelector('#skills h2');
      if (selector === '.project-card') {
        // Cada cartão fica no lugar quando o projeto em destaque acima dele chega ao topo.
        if (index === 0) return document.querySelector('#projects h2');
        var cards = document.querySelectorAll('.project-card');
        for (var i = index - 1; i >= 0; i--) if (cards[i].classList.contains('featured')) return cards[i];
      }
      if (selector === '.about-text p' || selector === '.stat-card') return document.querySelector('#about h2');
      return null;
    }

    function pageTop(el) {
      var y = 0;
      while (el) { y += el.offsetTop; el = el.offsetParent; }
      return y;
    }

    function measureSlide(item) {
      var el = item.el;
      var offCentre = el.offsetLeft + el.offsetWidth / 2 - window.innerWidth / 2;
      // Elementos centrados ou a toda a largura não têm lado próximo: alternam.
      item.side = Math.abs(offCentre) < window.innerWidth * 0.06 ? item.fallbackSide : (offCentre < 0 ? -1 : 1);
      item.distance = item.side < 0 ? el.offsetLeft + el.offsetWidth + 40 : window.innerWidth - el.offsetLeft + 40;
      item.drawn = -1;
    }

    function drawSlide(item) {
      var t = item.trigger ? item.trigger.progress : 0;
      if (t === item.drawn) return;
      item.drawn = t;
      if (t >= 1) {
        item.el.style.transform = '';
        return;
      }
      var rest = (1 - t) * (1 - t);
      item.el.style.transform = 'translate3d(' + (item.side * item.distance * rest).toFixed(1) + 'px,0,0) rotate(' + (item.side * 3 * rest).toFixed(2) + 'deg)';
    }

    slideGroups.forEach(function (selector) {
      gsap.utils.toArray(selector).forEach(function (el, index) {
        var item = { el: el, fallbackSide: alternate++ % 2 === 0 ? -1 : 1 };
        var limit = limitFor(selector, el, index);
        // Os cartões da mesma fila chegam um a seguir ao outro.
        var stagger = 0;
        if (selector === '.skill-card' || selector === '.process-step') stagger = (3 - index) * 24;
        else if (selector === '.service-card') stagger = (3 - index % 4) * 24;
        else if (selector === '.stat-card') stagger = (3 - index) * 16;
        measureSlide(item);
        item.trigger = ScrollTrigger.create({
          trigger: el,
          // Começa antes de entrar no ecrã: assim a parte visível do percurso é mais lenta.
          start: function () { return pageTop(el) - window.innerHeight * 1.25; },
          end: function () {
            var vh = window.innerHeight;
            var top = pageTop(el);
            var start = top - vh * 1.25;
            // Sem referência, ou numa só coluna, termina quando o elemento está bem visível.
            var end = top - vh * 0.55;
            if (limit && window.innerWidth > 900) {
              // Mas nunca antes de o elemento estar dentro do ecrã.
              end = Math.max(pageTop(limit) - NAV_CLEARANCE - stagger, top - vh * 0.85);
            }
            // O que se vê ao chegar ao topo da secção já está no lugar nesse momento:
            // é onde o indicador de secção e o menu levam a página.
            var section = el.closest('section');
            if (section && top - pageTop(section) < vh) end = Math.min(end, pageTop(section) - 1);
            return Math.max(start + 20, end);
          }
        });
        slides.push(item);
        drawSlide(item);
      });
    });

    // O movimento segue apenas o scroll, incluindo o regresso ao subir.
    gsap.ticker.add(function () {
      slides.forEach(drawSlide);
    });

    ScrollTrigger.addEventListener('refresh', function () {
      slides.forEach(function (item) {
        measureSlide(item);
        drawSlide(item);
      });
    });
    gsap.utils.toArray('.stat-num[data-count]').forEach(function (el) {
      var end = Number(el.getAttribute('data-count'));
      var counter = { v: 0 };
      gsap.to(counter, {
        v: end, duration: 1.3, ease: 'power2.out', snap: { v: 1 },
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        onUpdate: function () { el.textContent = counter.v + (el.getAttribute('data-suffix') || ''); }
      });
    });
    gsap.from('.hero-line > span', { yPercent: 112, duration: 1.1, ease: 'expo.out', stagger: 0.09, delay: 0.1,
      onComplete: function () { hero.classList.add('intro-done'); } });
    gsap.from('.hero-inner:not(.is-clone) .hero-badge, .hero-inner:not(.is-clone) .hero-foot > *', { y: 26, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08, delay: 0.55 });
  } else {
    hero.classList.add('intro-done');
  }

  /* ---------- Página a página ---------- */

  // Posição no documento. Uma secção presa fica "fixed"; o seu invólucro (pin-spacer) não se mexe.
  function docTop(el) {
    var box = el.parentElement && el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el;
    return box.getBoundingClientRect().top + window.scrollY;
  }

  var pages = gsap.utils.toArray('main > section');
  var stacked = !reduce && pages.length > 1;
  var pageTops = [];
  var sceneNav = null;
  var sceneButtons = [];
  var activeScene = -1;

  if (stacked) {
    root.classList.add('stack');
    // Cada elemento de main fica por cima do anterior; o rodapé por cima de tudo.
    Array.prototype.forEach.call(document.querySelector('main').children, function (el, i) {
      el.style.zIndex = String(i + 1);
    });
    var footer = document.querySelector('footer');
    footer.style.position = 'relative';
    footer.style.zIndex = '60';

    function pinEnd() { return '+=' + window.innerHeight; }

    // A secção fica presa quando o seu fundo chega ao fundo do ecrã; a seguinte sobe por cima,
    // enquanto esta recua e escurece. Assim as secções altas continuam a ler-se até ao fim.
    pages.slice(0, -1).forEach(function (page) {
      var shade = document.createElement('div');
      shade.className = 'page-shade';
      shade.setAttribute('aria-hidden', 'true');
      page.appendChild(shade);

      // Uma secção mais baixa do que o ecrã (a abertura no telemóvel) prende-se pelo topo.
      var pinStart = function () { return page.offsetHeight >= window.innerHeight ? 'bottom bottom' : 'top top'; };
      ScrollTrigger.create({ trigger: page, start: pinStart, end: pinEnd, pin: true, pinSpacing: false });
      gsap.timeline({
        scrollTrigger: { trigger: page, start: pinStart, end: pinEnd, scrub: true, invalidateOnRefresh: true }
      })
        .fromTo(page, { scale: 1 }, {
          scale: 0.92, ease: 'none',
          transformOrigin: function () { return '50% ' + Math.max(page.offsetHeight / 2, page.offsetHeight - window.innerHeight / 2) + 'px'; }
        }, 0)
        .fromTo(shade, { opacity: 0 }, { opacity: 0.65, ease: 'none' }, 0);
    });

    /* Indicador de secção */
    var tr = function (key) {
      var all = window.TRANSLATIONS || {};
      var lang = root.lang;
      return (all[lang] && all[lang][key]) || (all.pt && all.pt[key]) || key;
    };
    sceneNav = document.createElement('nav');
    sceneNav.className = 'scene-nav';
    var count = document.createElement('div');
    count.className = 'scene-count';
    count.setAttribute('aria-hidden', 'true');
    var countNow = document.createElement('b');
    count.appendChild(countNow);
    count.appendChild(document.createTextNode(' / ' + String(pages.length).padStart(2, '0')));
    var list = document.createElement('ul');
    list.className = 'scene-ticks';
    pages.forEach(function (page, i) {
      var item = document.createElement('li');
      var button = document.createElement('button');
      button.type = 'button';
      button.addEventListener('click', function (e) {
        // Com o rato, sem moldura de foco a ficar no traço; com o teclado, o foco mantém-se.
        if (e.detail > 0) button.blur();
        var y = i === 0 ? 0 : docTop(page);
        if (lenis) lenis.scrollTo(y);
        else window.scrollTo(0, y);
      });
      item.appendChild(button);
      list.appendChild(item);
      sceneButtons.push(button);
    });
    sceneNav.appendChild(count);
    sceneNav.appendChild(list);
    body.appendChild(sceneNav);

    var labelScenes = function () {
      sceneNav.setAttribute('aria-label', tr('navSections'));
      sceneButtons.forEach(function (button, i) {
        var label = tr(pages[i].getAttribute('data-scene'));
        button.setAttribute('aria-label', label);
        button.title = label;
      });
    };
    labelScenes();
    document.addEventListener('site:language', labelScenes);

    setScene(0);
  }

  function setScene(index) {
    if (!sceneNav || index === activeScene) return;
    activeScene = index;
    sceneNav.querySelector('.scene-count b').textContent = String(index + 1).padStart(2, '0');
    sceneButtons.forEach(function (button, i) {
      if (i === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    // Escondido na abertura, onde não faz falta.
    sceneNav.classList.toggle('is-visible', index > 0);
  }

  function updateScene(y, vh) {
    if (!sceneNav) return;
    var line = y + vh * 0.5;
    var index = 0;
    for (var i = 0; i < pageTops.length; i++) {
      if (pageTops[i] <= line) index = i;
    }
    setScene(index);
  }

  /* ---------- Cor da página por secção ---------- */

  // Calculada pela posição do scroll, para acertar também em saltos diretos e links internos.
  var themed = gsap.utils.toArray('[data-section-theme]');
  var themeTops = [];
  var activeTheme = body.getAttribute('data-theme');

  function measureThemes() {
    themeTops = themed.map(docTop);
    pageTops = pages.map(docTop);
  }

  function updateTheme(y, vh) {
    var line = y + vh * 0.55;
    var index = 0;
    for (var i = 0; i < themeTops.length; i++) {
      if (themeTops[i] <= line) index = i;
    }
    var theme = themed[index].getAttribute('data-section-theme');
    if (theme !== activeTheme) {
      activeTheme = theme;
      body.setAttribute('data-theme', theme);
    }
  }

  /* ---------- Faixa de tecnologias reage à velocidade do scroll ---------- */

  if (!reduce) {
    var setSkew = gsap.quickTo('.ticker-inner', 'skewX', { duration: 0.4, ease: 'power3' });
    ScrollTrigger.create({
      trigger: '.ticker',
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: function (self) {
        setSkew(gsap.utils.clamp(-12, 12, self.getVelocity() / -160));
      }
    });
  }

  /* ---------- Botões com reação ao rato ---------- */

  if (finePointer && !reduce) {
    gsap.utils.toArray('.btn-primary:not(.modal-content *), .nav-cta, .contact-link').forEach(function (el) {
      var toX = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
      var toY = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        toX((e.clientX - r.left - r.width / 2) * 0.28);
        toY((e.clientY - r.top - r.height / 2) * 0.28);
      });
      el.addEventListener('pointerleave', function () { toX(0); toY(0); });
    });
  }

  /* ---------- Abertura: uma lente segue o rato e revela o código ---------- */

  var codeLayer = document.createElement('pre');
  codeLayer.className = 'hero-code';
  // Blocos desfasados lado a lado, para haver código em toda a largura da abertura.
  var codeLines = CODE.split('\n');
  var codeWidth = Math.max.apply(null, codeLines.map(function (line) { return line.length; })) + 4;
  // Só o texto que cabe no maior tamanho possível: esta camada é redesenhada a cada frame.
  var codeBlocks = Math.ceil(Math.max(window.screen.width, window.innerWidth) / (codeWidth * 7.6));
  var codeRowCount = Math.ceil(Math.max(window.screen.height, hero.offsetHeight * 1.3) / 19);
  var codeRows = [];
  for (var row = 0; row < codeRowCount; row++) {
    var codeRow = '';
    for (var block = 0; block < codeBlocks; block++) {
      var line = codeLines[(row + block * 7) % codeLines.length];
      codeRow += line + new Array(codeWidth - line.length + 1).join(' ');
    }
    codeRows.push(codeRow);
  }
  codeLayer.textContent = codeRows.join('\n');
  reveal.appendChild(codeLayer);

  var clone = null;
  function syncClone() {
    var inner = hero.querySelector('.hero-inner:not(.is-clone)');
    var fresh = inner.cloneNode(true);
    fresh.classList.add('is-clone');
    fresh.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
    fresh.querySelectorAll('[data-i18n],[data-i18n-html]').forEach(function (el) {
      el.removeAttribute('data-i18n');
      el.removeAttribute('data-i18n-html');
    });
    fresh.querySelectorAll('[style]').forEach(function (el) { el.removeAttribute('style'); });
    if (clone) clone.remove();
    clone = fresh;
    reveal.appendChild(clone);
  }
  syncClone();

  // Uma só lente; a máscara do CSS aceita até seis, as restantes ficam fechadas.
  var HOLE_RADII = [13];
  var holes = HOLE_RADII.map(function () { return { x: 0, y: 0 }; });
  var pointer = { x: 0, y: 0, last: -1e4 };
  var holeState = { open: reduce ? 1 : 0 };
  if (!reduce) gsap.to(holeState, { open: 1, duration: 1.2, ease: 'back.out(1.6)', delay: 1 });

  var lastHoleTime = 0;
  function placeHoles(time) {
    var dt = Math.min(0.1, time - lastHoleTime);
    lastHoleTime = time;
    var w = hero.offsetWidth, h = hero.offsetHeight;
    var unit = Math.min(window.innerWidth, window.innerHeight) / 100;
    var idle = reduce || time - pointer.last > 2.2;
    var tx = idle ? w * (0.26 + Math.sin(time * 0.42) * 0.2) : pointer.x;
    var ty = idle ? h * (0.58 + Math.cos(time * 0.57) * 0.22) : pointer.y;
    holes.forEach(function (hole, i) {
      var from = i === 0 ? { x: tx, y: ty } : holes[i - 1];
      // Baseado no tempo, para ter a mesma velocidade em qualquer taxa de atualização.
      var ease = reduce ? 1 : 1 - Math.exp(-dt * (i === 0 ? 8.4 : 13.4));
      if (reduce && i) { from = { x: holes[i - 1].x + unit * 13 / i, y: holes[i - 1].y + unit * 9 / i }; }
      hole.x += (from.x - hole.x) * ease;
      hole.y += (from.y - hole.y) * ease;
      reveal.style.setProperty('--x' + i, hole.x.toFixed(1) + 'px');
      reveal.style.setProperty('--y' + i, hole.y.toFixed(1) + 'px');
      reveal.style.setProperty('--r' + i, (HOLE_RADII[i] * unit * holeState.open).toFixed(1) + 'px');
    });
  }

  hero.addEventListener('pointermove', function (e) {
    var r = hero.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.last = gsap.ticker.time;
  }, { passive: true });

  /* ---------- Ciclo de animação ---------- */

  function measure() {
    measureThemes();
  }

  function frame(time) {
    var y = window.scrollY;
    updateTheme(y, window.innerHeight);
    updateScene(y, window.innerHeight);
    if (y < hero.offsetHeight) {
      placeHoles(time);
      hero.style.setProperty('--hero-shift', (y * -0.16).toFixed(1) + 'px');
    }
  }

  measure();
  gsap.ticker.add(frame);

  ScrollTrigger.addEventListener('refresh', measure);
  window.addEventListener('resize', function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });

  document.addEventListener('site:language', function () {
    titles.forEach(splitWords);
    syncClone();
    ScrollTrigger.refresh();
  });
})();
