// Página 404: mostra o endereço pedido e escolhe a língua do navegador.
(function () {
  var TEXT = {
    en: { title1: 'This page', title2: "doesn't exist.", text: 'The link may be wrong or the page may have moved. The rest of the site is still here.', home: 'Back to home', projects: 'See projects', contact: 'Get a quote', doc: 'Page not found' },
    de: { title1: 'Diese Seite', title2: 'gibt es nicht.', text: 'Der Link ist vielleicht falsch oder die Seite wurde verschoben. Der Rest der Website ist weiterhin da.', home: 'Zur Startseite', projects: 'Projekte ansehen', contact: 'Angebot anfragen', doc: 'Seite nicht gefunden' },
    es: { title1: 'Esta página', title2: 'no existe.', text: 'Puede que el enlace esté mal o que la página haya cambiado de sitio. El resto de la web sigue aquí.', home: 'Volver al inicio', projects: 'Ver proyectos', contact: 'Pedir presupuesto', doc: 'Página no encontrada' }
  };
  var LANG_ATTR = { en: 'en', de: 'de', es: 'es' };

  var path = document.getElementById('lost-path');
  if (path) path.textContent = location.pathname.length > 60 ? location.pathname.slice(0, 57) + '…' : location.pathname;

  var lang = (navigator.language || 'pt').slice(0, 2).toLowerCase();
  var t = TEXT[lang];
  if (!t) return;
  document.documentElement.lang = LANG_ATTR[lang];
  document.title = t.doc + ' | rfcb solutions';
  var suffix = '?lang=' + lang;
  document.querySelectorAll('[data-t]').forEach(function (el) {
    var key = el.getAttribute('data-t');
    if (t[key]) el.textContent = t[key];
    if (el.tagName === 'A') el.setAttribute('href', el.getAttribute('href').replace(/^\/(#.*)?$/, function (_, hash) { return '/' + suffix + (hash || ''); }));
  });
})();
