// Escolhe a versão PT ou EN: primeiro ?lang=, depois a língua do navegador.
(function () {
  var param = new URLSearchParams(location.search).get('lang');
  var lang = param || (navigator.language || 'pt').slice(0, 2).toLowerCase();
  // DE e ES ficam com a versão em inglês; o resto com a portuguesa.
  var shown = lang === 'pt' ? 'pt' : (['en', 'de', 'es'].indexOf(lang) >= 0 ? 'en' : 'pt');

  document.querySelectorAll('[data-lang-block]').forEach(function (el) {
    el.hidden = el.getAttribute('data-lang-block') !== shown;
  });
  document.querySelectorAll('[data-lang]').forEach(function (a) {
    a.setAttribute('aria-current', String(a.getAttribute('data-lang') === shown));
  });
  document.documentElement.lang = shown === 'pt' ? 'pt-PT' : 'en';
  if (shown === 'en') {
    document.title = 'Privacy policy | rfcb solutions';
    var c = document.querySelector('[data-t-complaints]');
    if (c) c.textContent = 'Complaints Book (Livro de Reclamações)';
  }
  // O logótipo volta ao site na mesma língua em que se chegou.
  var home = document.querySelector('[data-home]');
  if (home && param && param !== 'pt') home.setAttribute('href', '/?lang=' + param);
})();
