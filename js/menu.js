(function () {
  if (document.querySelector('.iddm')) return;
  var GH = 'https://iddportugaldefence.github.io/';
  var SITE = 'https://www.iddportugal.pt';
  var FILHAS = ['entidades', 'oportunidades', 'registo', 'legislacao', 'entrar-no-setor', 'numeros', 'noticias', 'agenda'];

  /* Base das páginas novas: tudo o que vem antes da primeira página "filha" */
  var seg = location.pathname.replace(/\/+$/, '').split('/'), cut = seg.length;
  for (var i = 1; i < seg.length; i++) if (FILHAS.indexOf(seg[i]) > -1) { cut = i; break; }
  var BASE = window.IDDM_BASE || (seg.slice(0, cut).join('/') + '/');

  function url(u) { if (!u) return ''; return /^(https?:|mailto:)/.test(u) ? u : (u.charAt(0) === '/' ? SITE + u : BASE + u); }

  var IC = {
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5h0"/>',
    rede: '<circle cx="12" cy="5" r="2.4"/><circle cx="5" cy="18" r="2.4"/><circle cx="19" cy="18" r="2.4"/><circle cx="12" cy="13" r="1.8"/><path d="M12 7.4V11M10.5 14.2l-3.4 2.4M13.5 14.2l3.4 2.4"/>',
    escudo: '<path d="M12 3l7 3v5.5c0 4.3-3 7.8-7 9.5-4-1.7-7-5.2-7-9.5V6z"/><path d="M9 12.5l2 2 4-4.5"/>',
    pessoas: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.3"/><path d="M16 14.2c2.9.4 5 2.8 5 5.8"/>',
    doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    mala: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
    fabrica: '<path d="M3 20h18M4 20V10l5 3v-3l5 3V6h5v14"/>',
    seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    lei: '<path d="M12 4v16M6 20h12M5 8h14M7 8l-3 6h6zM17 8l-3 6h6z"/>',
    grafico: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
    mais: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
    globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    estrelas: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z"/>',
    pt: '<path d="M12 3c4 0 7 3.5 7 8 0 5-7 10-7 10s-7-5-7-10c0-4.5 3-8 7-8z"/><circle cx="12" cy="11" r="2.5"/>',
    livro: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
    jornal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h4M7 16h4M14 12h3v4h-3z"/>',
    agenda: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'
  };
  function ic(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (IC[k] || IC.info) + '</svg>'; }

  /* Conteúdo do menu: u vazio = página ainda em construção ("Em breve") */
  var M = [
    { k: 'idd', t: 'A idD', eb: 'idD Portugal Defence', h: 'Quem somos', d: 'Gerimos as participações do Estado em empresas de Defesa e aproximamos a indústria de Defesa portuguesa das Forças Armadas.',
      it: [
        { n: 'Grupo idD', d: 'As empresas participadas, incluindo a desmilitarização', u: 'entidades/?grupo=1', ic: 'rede' },
        { n: 'Órgãos Sociais', d: 'Administração e fiscalização', u: '/a-idd/orgaos-sociais/', ic: 'pessoas' },
        { n: 'Transparência', d: 'Informação de gestão e documentos', u: '/a-idd/informacao-de-gestao/', ic: 'doc' },
        { n: 'Recrutamento', d: 'Oportunidades para trabalhar na idD', u: '/recrutamento/', ic: 'mala' }
      ],
      f: { eb: 'Grupo idD', t: 'Um grupo multidomínio', d: 'Naval, aeronáutica, simulação e treino, comunicações e sistemas críticos.', u: 'entidades/?grupo=1', c: 'Ver empresas do grupo' } },
    { k: 'ind', t: 'Indústria', eb: 'Indústria de Defesa', h: 'A indústria de Defesa portuguesa', d: 'Entidades, números e o caminho para quem quer entrar no setor.',
      it: [
        { n: 'Entidades', d: 'Empresas, I&D, academia e associações, com mapa', u: 'entidades/', ic: 'fabrica' },
        { n: 'Entrar no setor', d: 'Licenciamento, credenciação e primeiros passos', u: 'entrar-no-setor/', ic: 'seta' },
        { n: 'Legislação', d: 'Enquadramento legal e fontes oficiais', u: 'legislacao/', ic: 'lei' },
        { n: 'Números e estudos', d: 'A indústria em dados', u: 'numeros/', ic: 'grafico' }
      ],
      f: { eb: 'Para as empresas', t: 'A sua entidade ainda não aparece?', d: 'Registe-a e passe a constar da página e do catálogo da indústria de Defesa.', u: 'entidades/registo/', c: 'Registar entidade' } },
    { k: 'op', t: 'Oportunidades', eb: 'Oportunidades', h: 'Concursos e financiamento', d: 'Oportunidades da NATO, da UE e nacionais, atualizadas de hora a hora.',
      it: [
        { n: 'NATO', d: 'NSPA, NCIA, sede e comandos', u: 'oportunidades/#nato', ic: 'globo' },
        { n: 'UE', d: 'FED, EDIP e concursos das agências', u: 'oportunidades/#ue', ic: 'estrelas' },
        { n: 'Nacionais', d: 'Forças Armadas e Ministério da Defesa', u: 'oportunidades/#nacionais', ic: 'pt' },
        { n: 'Agências, programas e guias', d: 'NFDI, NSPA, FED e outros, e guias de procurement', u: 'oportunidades/#guias', ic: 'livro' }
      ],
      f: { eb: 'Guia', t: 'Concorrer na NATO', d: 'Entidades, registo, Declaração de Elegibilidade e procedimentos.', u: 'https://www.iddportugal.pt/wp-content/uploads/2026/05/Guia-Aquisicao-NATO-2023.pdf', c: 'Abrir o guia (PDF)' } },
    { k: 'at', t: 'Atualidade', eb: 'Atualidade', h: 'Notícias e agenda', d: 'O que a idD está a fazer e os próximos eventos para a indústria.',
      it: [
        { n: 'Notícias', d: 'Atividade da idD e do setor', u: 'noticias/', ic: 'jornal' },
        { n: 'Agenda', d: 'Feiras, conferências e eventos para empresas', u: 'agenda/', ic: 'agenda' }
      ],
      f: { eb: 'Agenda', t: 'Próximos eventos', d: 'Feiras internacionais, missões e sessões para a indústria de Defesa.', u: 'agenda/', c: 'Ver agenda' } }
  ];

  /* Ler o menu do WordPress (Aparência > Menus), se esta página tiver o "Menu novo" escolhido */
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }
  var ICK = [[/agenda|evento/, 'agenda'], [/noticia/, 'jornal'], [/contact/, 'info'], [/quem|sobre|idd$/, 'info'], [/grupo|particip/, 'rede'], [/desmilit/, 'escudo'], [/orgaos|equipa|administra/, 'pessoas'], [/transpar|gestao|document/, 'doc'], [/recrut|emprego/, 'mala'],
    [/entidade|empresa|industria/, 'fabrica'], [/entrar|primeiros|licenc|credenc/, 'seta'], [/legisl|lei/, 'lei'], [/numero|estud|dado/, 'grafico'], [/regist/, 'mais'], [/nato|otan|nspa|ncia/, 'globo'],
    [/\bue\b|europ|fed\b|edip/, 'estrelas'], [/nacion|portugal|diario/, 'pt'], [/nfdi|front door/, 'rede'], [/guia|agencia|programa/, 'livro'], [/noticia/, 'jornal'], [/agenda|evento/, 'agenda'], [/contact/, 'info']];
  function icDe(n) { var t = norm(n); for (var i = 0; i < ICK.length; i++) if (ICK[i][0].test(t)) return ICK[i][1]; return 'seta'; }
  function wpMenu() {
    var re = window.IDDM_MENU ? new RegExp(window.IDDM_MENU, 'i') : /novo|teste/i;
    var ul = [].filter.call(document.querySelectorAll('ul[id^="menu-"]'), function (u) { return re.test(u.id) && !u.closest('.iddm-root'); })[0];
    if (!ul) return null;
    function txt(a) { var s = a.querySelector('.menu-text'); var t = (s || a).cloneNode(true); [].forEach.call(t.querySelectorAll('.fusion-menu-description,.menu-item-description,.description,.fusion-megamenu-icon,.fusion-caret,.fusion-dropdown-indicator'), function (x) { x.remove(); }); return t.textContent.replace(/\s+/g, ' ').trim(); }
    function des(a, li) { var d = (li.querySelector('.fusion-menu-description,.menu-item-description,.description') || {}).textContent || a.getAttribute('title') || ''; return d.replace(/\s+/g, ' ').trim(); }
    function href(a) { var h = a.getAttribute('href') || ''; return (!h || h === '#' || /^javascript/i.test(h)) ? '' : a.href; }
    var tops = [].filter.call(ul.children, function (li) { return li.tagName === 'LI' && !/lang-item|wpml|pll|search|fusion-menu-cart|fusion-custom-menu-item/.test(li.className); });
    var R = tops.map(function (li) {
      var a = li.querySelector('a'); if (!a) return null;
      var t = txt(a), base = M.filter(function (s) { return norm(s.t) === norm(t); })[0] || {};
      var subs = [].filter.call(li.querySelectorAll('li'), function (x) { var b = x.querySelector('a'); return b && x.closest('ul') !== ul; });
      var it = subs.map(function (x) {
        var b = x.querySelector('a'), n = txt(b); if (!n) return null;
        var old = (base.it || []).filter(function (y) { return norm(y.n) === norm(n); })[0] || {};
        return { n: n, d: des(b, x) || old.d || '', u: href(b), ic: old.ic || icDe(n) };
      }).filter(Boolean);
      return { k: 'w' + Math.random().toString(36).slice(2, 7), t: t, eb: base.eb || t, h: base.h || t, d: des(a, li) || base.d || '', it: it, f: base.f, u: it.length ? '' : href(a) };
    }).filter(function (s) { return s && s.t; });
    return R.length >= 2 ? R : null;
  }
  var W = wpMenu(); if (W) M = W;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ext(u) { return (/^https?:/.test(u) && u.indexOf(location.host) < 0) || /\.pdf([?#]|$)/i.test(u); }
  function a(u, cls, inner) {
    var h = url(u);
    if (!h) return '<span class="' + cls + ' iddm-soon" aria-disabled="true">' + inner + '</span>';
    return '<a class="' + cls + '" href="' + esc(h) + '"' + (ext(h) ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
  }
  function item(x) {
    return a(x.u, 'iddm-it', '<span class="iddm-ic">' + ic(x.ic) + '</span><span class="iddm-tx"><b>' + esc(x.n) + (x.u ? '' : ' <em>Em breve</em>') + '</b><small>' + esc(x.d) + '</small></span>');
  }
  function painel(s) {
    return '<div class="iddm-pn" id="iddm-pn-' + s.k + '" role="region" aria-label="' + esc(s.t) + '"><div class="iddm-pw">' +
      '<div class="iddm-in"><span class="iddm-eb">' + esc(s.eb) + '</span><h3>' + esc(s.h) + '</h3><p>' + esc(s.d) + '</p></div>' +
      '<div class="iddm-ls' + (s.it.length > 3 ? ' iddm-2c' : '') + '">' + s.it.map(item).join('') + '</div>' +
      (s.f ? a(s.f.u, 'iddm-ft', '<span class="iddm-eb">' + esc(s.f.eb) + '</span><b>' + esc(s.f.t) + '</b><small>' + esc(s.f.d) + '</small><span class="iddm-cta">' + (s.f.u ? esc(s.f.c) + ' <i>→</i>' : 'Em breve') + '</span>') : '<span></span>') +
      '</div></div>';
  }

  /* Página ativa */
  var aqui = location.pathname;
  function ativa(s) { return s.it.some(function (x) { var h = url(x.u); if (!h || ext(h) || x.u.indexOf('?') > -1) return false; var p = h.replace(/^https?:\/\/[^/]+/, '').split('#')[0].split('?')[0]; return p.length > BASE.length && aqui.indexOf(p) === 0; }); }

  var logo = GH + 'assets/logo-idd.png';
  var html =
    '<div class="iddm-sp"></div><header class="iddm" role="banner"><div class="iddm-bar"><div class="iddm-w">' +
    '<a class="iddm-logo" href="' + esc(BASE) + '" aria-label="idD Portugal Defence, página inicial"><img src="' + logo + '" alt="idD Portugal Defence"></a>' +
    '<nav class="iddm-nav" aria-label="Menu principal"><ul>' +
    M.map(function (s) { if (!s.it.length) return '<li>' + a(s.u, 'iddm-tp', esc(s.t)) + '</li>'; return '<li><button type="button" class="iddm-tp' + (ativa(s) ? ' iddm-cur' : '') + '" data-k="' + s.k + '" aria-expanded="false" aria-controls="iddm-pn-' + s.k + '">' + esc(s.t) + '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3"/></svg></button></li>'; }).join('') +
    '</ul></nav>' +
    '<div class="iddm-ac">' +
    '<button type="button" class="iddm-sb" data-search aria-label="Pesquisar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button>' +
    '<span class="iddm-lg"><b>PT</b><a href="' + SITE + '/en/">EN</a></span>' +
    '<a class="iddm-btn" href="' + esc(url('entidades/registo/')) + '">Registar entidade</a>' +
    '<button type="button" class="iddm-bg" data-burger aria-label="Abrir menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '</div></div></div>' +
    '<div class="iddm-mg">' + M.filter(function (s) { return s.it.length; }).map(painel).join('') + '</div>' +
    '<div class="iddm-sr" data-sr hidden><form class="iddm-w" action="' + SITE + '/" method="get"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input type="search" name="s" placeholder="Pesquisar no site da idD" aria-label="Pesquisar"><button type="submit">Pesquisar</button><button type="button" class="iddm-x" data-search aria-label="Fechar pesquisa">×</button></form></div>' +
    '</header><div class="iddm-ov" data-ov></div>' +
    '<div class="iddm-mb" data-mb aria-hidden="true"><div class="iddm-mb-in">' +
    M.map(function (s) { if (!s.it.length) return '<div class="iddm-mbs">' + a(s.u, 'iddm-mbt', esc(s.t)) + '</div>'; return '<div class="iddm-mbs"><button type="button" class="iddm-mbt" aria-expanded="false">' + esc(s.t) + '<i></i></button><div class="iddm-mbl"><div>' + s.it.map(item).join('') + '</div></div></div>'; }).join('') +
    '<div class="iddm-mbf"><a class="iddm-btn" href="' + esc(url('entidades/registo/')) + '">Registar entidade</a><span class="iddm-lg"><b>PT</b><a href="' + SITE + '/en/">EN</a></span></div>' +
    '</div></div>';

  var box = document.createElement('div'); box.className = 'iddm-root'; box.innerHTML = html;
  document.body.insertBefore(box, document.body.firstChild);
  /* Esconder o contentor do Avada onde está o Code Block do menu (evita o espaço branco por cima do 1.º bloco) */
  [].forEach.call(document.querySelectorAll('script[src*="menu.js"],link[href*="menu.css"]'), function (el) { var c = el.closest('.fusion-fullwidth'); if (c && !c.textContent.trim() && !c.querySelector('img,iframe,video,section')) c.style.display = 'none'; });
  /* Bloco "Explore o site" no fundo das páginas: <div class="iddm-ex"></div> num Code Block. Usa o mesmo menu (WordPress ou reserva). */
  (function () {
    var alvos = document.querySelectorAll('.iddm-ex'); if (!alvos.length) return;
    var aqui = location.pathname.replace(/\/?$/, '/');
    function item(x) {
      var h = url(x.u), on = h && !ext(h) && h.replace(/^https?:\/\/[^\/]+/, '').replace(/[?#].*$/, '').replace(/\/?$/, '/') === aqui && !/[?#]/.test(x.u);
      var nome = a(x.u, 'iddm-ex-a' + (on ? ' iddm-ex-on' : ''), esc(x.n) + (url(x.u) ? '' : ' <i>Em breve</i>'));
      return '<li>' + nome + (x.d ? '<small>' + esc(x.d) + '</small>' : '') + '</li>';
    }
    var cols = M.map(function (s) {
      var its = s.it && s.it.length ? s.it : (s.u ? [{ n: s.t, d: s.d, u: s.u }] : []);
      return '<div class="iddm-ex-c"><h3>' + esc(s.t) + '</h3><ul>' + its.map(item).join('') + '</ul></div>';
    }).join('');
    var html = '<section class="iddm-ex-s"><div class="iddm-ex-w"><div class="iddm-ex-hd"><div><span class="iddm-ex-eb">idD Portugal Defence</span><h2>Explore <b>o site</b></h2></div>' +
      '<a class="iddm-ex-lg" href="' + esc(BASE) + '" aria-label="Página inicial"><img src="https://iddportugaldefence.github.io/assets/logo-idd-white.png" alt="idD Portugal Defence" loading="lazy"></a></div>' +
      '<div class="iddm-ex-g" style="grid-template-columns:repeat(' + Math.min(M.length, 4) + ',minmax(0,1fr))">' + cols + '</div></div></section>';
    [].forEach.call(alvos, function (el) { el.innerHTML = html; var c = el; while (c && c !== document.body) { if (/fusion-(fullwidth|layout-column|column-wrapper|builder-row)/.test(c.className)) { c.style.paddingTop = '0'; c.style.paddingBottom = '0'; c.style.marginTop = '0'; c.style.marginBottom = '0'; } c = c.parentElement; } var mn = document.getElementById('main'); if (mn) mn.style.paddingBottom = '0'; });
  })();
  document.documentElement.classList.add('iddm-on');

  var hd = box.querySelector('.iddm'), mg = box.querySelector('.iddm-mg'), ov = box.querySelector('[data-ov]'), mb = box.querySelector('[data-mb]'), sr = box.querySelector('[data-sr]');
  var aberto = null, tH, tF;

  function topo() { var wb = document.getElementById('wpadminbar'); var t = wb && getComputedStyle(wb).position === 'fixed' ? wb.offsetHeight : 0; hd.style.top = t + 'px'; mb.style.top = t + 'px'; }
  function abre(k) {
    clearTimeout(tF); if (aberto === k) return; aberto = k;
    box.querySelectorAll('.iddm-tp').forEach(function (b) { var on = b.getAttribute('data-k') === k; b.setAttribute('aria-expanded', on); b.classList.toggle('iddm-op', on); });
    box.querySelectorAll('.iddm-pn').forEach(function (p) { p.classList.toggle('iddm-vis', p.id === 'iddm-pn-' + k); });
    hd.classList.toggle('iddm-open', !!k); ov.classList.toggle('iddm-vis', !!k);
  }
  function fecha() { if (!aberto) return; aberto = null; box.querySelectorAll('.iddm-tp').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); b.classList.remove('iddm-op'); }); box.querySelectorAll('.iddm-pn').forEach(function (p) { p.classList.remove('iddm-vis'); }); hd.classList.remove('iddm-open'); ov.classList.remove('iddm-vis'); }
  var rato = window.matchMedia('(hover:hover) and (pointer:fine)');

  box.querySelectorAll('.iddm-tp').forEach(function (b) {
    var k = b.getAttribute('data-k');
    b.addEventListener('mouseenter', function () { if (!rato.matches) return; clearTimeout(tF); clearTimeout(tH); tH = setTimeout(function () { abre(k); }, aberto ? 0 : 90); });
    b.addEventListener('mouseleave', function () { clearTimeout(tH); });
    b.addEventListener('click', function () { if (aberto === k) fecha(); else abre(k); });
  });
  hd.addEventListener('mouseleave', function () { if (!rato.matches) return; clearTimeout(tH); tF = setTimeout(fecha, 220); });
  hd.addEventListener('mouseenter', function () { clearTimeout(tF); });
  ov.addEventListener('click', fecha);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (aberto) { var b = box.querySelector('.iddm-tp[data-k="' + aberto + '"]'); fecha(); if (b) b.focus(); } if (!sr.hidden) pesquisa(false); if (mb.classList.contains('iddm-vis')) menuM(false); } });
  box.addEventListener('focusin', function (e) { if (aberto && !hd.contains(e.target)) fecha(); });

  function pesquisa(on) { sr.hidden = !on; hd.classList.toggle('iddm-sopen', on); if (on) { fecha(); setTimeout(function () { sr.querySelector('input').focus(); }, 30); } }
  box.querySelectorAll('[data-search]').forEach(function (b) { b.addEventListener('click', function () { pesquisa(sr.hidden); }); });

  var bg = box.querySelector('[data-burger]');
  function menuM(on) { mb.classList.toggle('iddm-vis', on); mb.setAttribute('aria-hidden', !on); bg.setAttribute('aria-expanded', on); bg.classList.toggle('iddm-x2', on); document.documentElement.classList.toggle('iddm-lock', on); }
  bg.addEventListener('click', function () { menuM(!mb.classList.contains('iddm-vis')); });
  box.querySelectorAll('.iddm-mbt').forEach(function (b) { b.addEventListener('click', function () { var s = b.parentNode, on = !s.classList.contains('iddm-on'); box.querySelectorAll('.iddm-mbs').forEach(function (x) { x.classList.remove('iddm-on'); x.querySelector('.iddm-mbt').setAttribute('aria-expanded', 'false'); }); s.classList.toggle('iddm-on', on); b.setAttribute('aria-expanded', on); }); });

  /* Encolhe ao descer, esconde ao descer depressa, volta ao subir */
  var ultimo = 0, raf = 0;
  function rolar() {
    raf = 0; var y = window.pageYOffset || 0;
    hd.classList.toggle('iddm-sm', y > 40);
    if (!aberto && sr.hidden) hd.classList.toggle('iddm-hide', y > 260 && y > ultimo + 4);
    if (y < ultimo - 4 || y < 260) hd.classList.remove('iddm-hide');
    ultimo = y;
  }
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(rolar); }, { passive: true });
  window.addEventListener('resize', function () { topo(); if (window.innerWidth > 1080) menuM(false); });
  topo(); setTimeout(topo, 600); rolar();
})();
