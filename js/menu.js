(function () {
  if (document.querySelector('.iddm')) return;
  var GH = 'https://iddportugaldefence.github.io/';
  var SITE = 'https://www.iddportugal.pt';
  var FILHAS = ['entidades', 'oportunidades', 'registo', 'legislacao', 'entrar-no-setor', 'marcas-de-qualificacao', 'numeros', 'noticias', 'agenda', 'transparencia', 'falar-com-a-idd'];

  /* Base das páginas novas: tudo o que vem antes da primeira página "filha" */
  var seg = location.pathname.replace(/\/+$/, '').split('/'), cut = seg.length;
  for (var i = 1; i < seg.length; i++) if (FILHAS.indexOf(seg[i]) > -1) { cut = i; break; }
  var pd = seg.indexOf('pd-8k3x7q'); if (pd > -1) cut = pd + 1;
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
    { k: 'idd', t: 'A idD', eb: 'idD Portugal Defence', h: 'Quem somos', d: 'A idD gere as participações do Estado em empresas de Defesa e aproxima a indústria de Defesa portuguesa das Forças Armadas.',
      it: [
        { n: 'Grupo idD', d: 'As empresas participadas, incluindo a desmilitarização', u: '/a-idd/participadas/', ic: 'rede' },
        { n: 'Órgãos Sociais', d: 'Administração e fiscalização', u: '/a-idd/orgaos-sociais/', ic: 'pessoas' },
        { n: 'Transparência', d: 'Informação de gestão e documentos', u: '/a-idd/informacao-de-gestao/', ic: 'doc' },
        { n: 'Recrutamento', d: 'Oportunidades para trabalhar na idD', u: '/recrutamento/', ic: 'mala' }
      ],
      f: { eb: 'Grupo idD', t: 'Um grupo multidomínio', d: 'Naval, aeronáutica, simulação e treino, comunicações e sistemas críticos.', u: '/a-idd/participadas/', c: 'Ver empresas do grupo' } },
    { k: 'ind', t: 'Indústria', eb: 'Indústria de Defesa', h: 'A indústria de Defesa portuguesa', d: 'Entidades, números e o caminho para quem quer entrar no setor.',
      it: [
        { n: 'Entidades', d: 'Empresas, I&D, academia e associações, com mapa', u: 'entidades/', ic: 'fabrica' },
        { n: 'Entrar no setor', d: 'Licenciamento, credenciação e primeiros passos', u: 'entrar-no-setor/', ic: 'seta' },
        { n: 'Legislação', d: 'Enquadramento legal e fontes oficiais', u: 'legislacao/', ic: 'lei' },
        { n: 'Números e estudos', d: 'A indústria em dados', u: 'numeros/', ic: 'grafico' }
      ],
      f: { eb: 'Para as empresas', t: 'A sua entidade ainda não aparece?', d: 'Registe-a para aparecer no diretório e no catálogo, ou peça só para receber as comunicações da idD.', u: 'entidades/registo/', c: 'Registar entidade' } },
    { k: 'op', t: 'Oportunidades', eb: 'Oportunidades', h: 'Concursos e financiamento', d: 'Oportunidades da NATO, da UE e nacionais, atualizadas de hora a hora.',
      it: [
        { n: 'NATO', d: 'NSPA, NCIA, sede e comandos', u: 'oportunidades/#nato', ic: 'globo' },
        { n: 'UE', d: 'FED, EDIP e concursos das agências', u: 'oportunidades/#ue', ic: 'estrelas' },
        { n: 'Nacionais', d: 'Forças Armadas e Ministério da Defesa', u: 'oportunidades/#nacionais', ic: 'pt' },
        { n: 'Agências, programas e guias', d: 'NFDI, NSPA, FED e outros, e guias de procurement', u: 'oportunidades/#guias', ic: 'livro' },
        { n: 'Marcas de Qualificação', d: 'Exército e Marinha: candidatura e produtos qualificados', u: 'marcas-de-qualificacao/', ic: 'seta' }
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
    '<button type="button" class="iddm-btn" data-falar>Falar com a idD</button>' +
    '<button type="button" class="iddm-bg" data-burger aria-label="Abrir menu" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '</div></div></div>' +
    '<div class="iddm-mg">' + M.filter(function (s) { return s.it.length; }).map(painel).join('') + '</div>' +
    '<div class="iddm-sr" data-sr hidden><form class="iddm-w" role="search" autocomplete="off"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input type="search" name="q" placeholder="Pesquisar no site da idD" aria-label="Pesquisar" aria-controls="iddm-rs"><button type="button" class="iddm-x" data-search aria-label="Fechar pesquisa">×</button></form><div class="iddm-rs" id="iddm-rs" data-rs aria-live="polite"></div></div>' +
    '</header><div class="iddm-ov" data-ov></div>' +
    '<div class="iddm-mb" data-mb aria-hidden="true"><div class="iddm-mb-in">' +
    M.map(function (s) { if (!s.it.length) return '<div class="iddm-mbs">' + a(s.u, 'iddm-mbt', esc(s.t)) + '</div>'; return '<div class="iddm-mbs"><button type="button" class="iddm-mbt" aria-expanded="false">' + esc(s.t) + '<i></i></button><div class="iddm-mbl"><div>' + s.it.map(item).join('') + '</div></div></div>'; }).join('') +
    '<div class="iddm-mbf"><button type="button" class="iddm-btn" data-falar>Falar com a idD</button><span class="iddm-lg"><b>PT</b><a href="' + SITE + '/en/">EN</a></span></div>' +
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

  function pesquisa(on) { sr.hidden = !on; hd.classList.toggle('iddm-sopen', on); document.documentElement.classList.toggle('iddm-slock', on); if (on) { fecha(); menuM(false); hd.classList.remove('iddm-hide'); carregaDados(); setTimeout(function () { sr.querySelector('input').focus(); }, 30); } }

  /* ---------- Pesquisa: páginas novas, entidades, oportunidades, notícias e agenda ---------- */
  var PAL = {
    'grupo idd': 'participadas empresas do grupo arsenal do alfeite extra desmilitarizacao holding',
    'orgaos sociais': 'administracao conselho de administracao presidente fiscal conselho fiscal revisor oficial de contas',
    'transparencia': 'relatorio e contas contas plano de atividades orcamento documentos governo societario informacao de gestao',
    'recrutamento': 'emprego vagas carreiras trabalhar candidatura estagio',
    'entidades': 'empresas diretorio mapa catalogo industria fornecedores distrito setor dominio academia associacoes centros de investigacao',
    'entrar no setor': 'licenciamento licenca credenciacao seguranca ncage primeiros passos certificacao certificado aqap dgapdn gns',
    'legislacao': 'lei decreto-lei diretiva portaria regulamento contratacao publica exportacao exportar controlo transferencias diplomas',
    'numeros e estudos': 'estatisticas dados volume de negocios emprego exportacoes estudos factsheet economia de defesa',
    'nato': 'nspa ncia concursos procurement nopo act aco declaracao de elegibilidade',
    'ue': 'uniao europeia fed fundo europeu de defesa edip eda financiamento candidaturas concursos agencias',
    'nacionais': 'diario da republica forcas armadas exercito marinha forca aerea emgfa concursos publicos',
    'agencias, programas e guias': 'nato ue nfdi diana guia guias procurement como concorrer agencias programas',
    'noticias': 'novidades imprensa atividade',
    'agenda': 'eventos feiras conferencias missoes pavilhao',
    'marcas de qualificacao': 'army tested combat proven navy tested navy mission proved selo selos qualificacao qualificado produtos qualificados exercito marinha ramos',
    'falar com a idd': 'contacto contactos contactar pergunta duvida mensagem ajuda apoio email telefone',
    'registar entidade': 'registar registo entidade inscrever aparecer atualizar dados formulario',
    'receber as comunicacoes da idd': 'newsletter newsletters comunicacoes oportunidades convites email subscrever receber entidades lista'
  };
  function paginas() {
    var L = [{ n: 'Página inicial', d: 'idD Portugal Defence', u: '' }, { n: 'Registar entidade', d: 'Registo e atualização de dados da entidade', u: 'entidades/registo/' }, { n: 'Receber as comunicações da idD', d: 'Newsletters para entidades, oportunidades e convites, sem aparecer no diretório', u: 'entidades/registo/#comunicacoes' }, { n: 'Falar com a idD', d: 'Envie uma mensagem à idD', u: '#falar' }];
    M.forEach(function (s) { s.it.forEach(function (x) { if (x.u) L.push({ n: x.n, d: s.t + ' · ' + (x.d || ''), u: x.u }); }); });
    return L.map(function (x) { return { t: x.n, s: x.d, h: x.u === '#falar' ? '#falar' : x.u ? url(x.u) : BASE, k: norm(x.n + ' ' + x.d + ' ' + (PAL[norm(x.n)] || '')) }; });
  }
  var DADOS = null, WPC = {};
  function carregaDados() {
    if (DADOS) return; DADOS = { ent: [], op: [] };
    var j = function (f) { return fetch(GH + 'dados/' + f, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }); };
    var dt = function (d) { return d ? new Date(d).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' }) : ''; };
    var ab = function (o) { return o.prazo ? new Date(o.prazo) >= Date.now() : !!o.semPrazo; };
    DADOS.ag = [];
    fetch(SITE + '/?mec-ical-feed=1', { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var MA = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'], hj = new Date(); hj = new Date(hj.getFullYear(), hj.getMonth(), hj.getDate());
      var un = function (v) { return String(v || '').replace(/\\n/gi, ' ').replace(/\\([,;\\])/g, '$1').replace(/\s+/g, ' ').trim(); };
      var dd = function (v) { var m = String(v || '').match(/(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/); return m ? { d: new Date(+m[1], +m[2] - 1, +m[3]), h: m[4] ? m[4] + m[5] : '' } : null; };
      t = t.replace(/\r\n/g, '\n').replace(/\n[ \t]/g, '');
      t.split('BEGIN:VEVENT').slice(1).forEach(function (b) {
        var o = {}; b.split('END:VEVENT')[0].split('\n').forEach(function (l) { var i = l.indexOf(':'); if (i < 1) return; var k = l.slice(0, i).split(';')[0]; if (!(k in o)) o[k] = l.slice(i + 1); });
        var a = dd(o.DTSTART), e = dd(o.DTEND); if (!a || !o.SUMMARY || a.d < new Date(2025, 0, 1)) return;
        var f = e ? e.d : a.d; if (e && e.h === '0000' && e.d > a.d) f = new Date(f.getFullYear(), f.getMonth(), f.getDate() - 1); if (f < a.d) f = a.d;
        var q = +a.d === +f ? a.d.getDate() + ' ' + MA[a.d.getMonth()] : (a.d.getMonth() === f.getMonth() ? a.d.getDate() + '–' + f.getDate() + ' ' + MA[a.d.getMonth()] : a.d.getDate() + ' ' + MA[a.d.getMonth()] + ' – ' + f.getDate() + ' ' + MA[f.getMonth()]);
        var fut = f >= hj, tt = un(o.SUMMARY);
        DADOS.ag.push({ t: tt, s: q + ' ' + f.getFullYear() + (a.d <= hj && fut ? ' · a decorrer' : fut ? '' : ' · já decorreu'), h: (o.URL || '').trim() || url('agenda/'), k: norm(tt), p: fut ? '0' + (+a.d + 1e13) : '1' + (9e13 - a.d) });
      });
      corre();
    }).catch(function () {});
    j('entidades.json').then(function (d) { DADOS.ent = (d.lista || []).map(function (e) { return { t: e.curto || e.nome, s: (e.setores || []).join(' · '), h: url('entidades/?ver=' + encodeURIComponent(e.id)), k: norm([e.nome, e.curto, (e.setores || []).join(' '), e.pctIdD != null && e.pctIdD !== '' ? 'grupo idd participada participadas' : ''].join(' ')), k2: norm(e.descricao) }; }); corre(); });
    [['oportunidades.json', 'nacionais', 'Nacionais', function (o) { return o.emitente; }, function (o) { return [o.titulo, o.emitente, o.emitenteNome, o.servico, o.cpv, o.ref, o.id]; }],
     ['nato.json', 'nato', 'NATO', function (o) { return o.entidade; }, function (o) { return [o.titulo, o.ref, o.tipo, o.entidade, o.entidadeNome]; }],
     ['ue.json', 'ue', 'UE', function (o) { return o.programa === 'Concurso' ? o.entidade : o.programa; }, function (o) { return [o.titulo, o.concurso, o.id, o.call, o.programa, o.tipoAcao, o.entidade, o.entidadeNome, o.ref]; }]
    ].forEach(function (F) {
      j(F[0]).then(function (d) { (d.lista || []).filter(ab).forEach(function (o) { DADOS.op.push({ t: o.titulo && o.titulo === o.titulo.toUpperCase() ? o.titulo.charAt(0) + o.titulo.slice(1).toLowerCase() : o.titulo, s: F[2] + ' · ' + (F[3](o) || '') + (o.prazo ? ' · prazo ' + dt(o.prazo) : ''), h: url('oportunidades/?ver=' + F[1] + '|' + encodeURIComponent(o.id)), k: norm(F[4](o).join(' ')), p: o.prazo || '9' }); }); corre(); });
    });
  }
  function procura(L, q, max, soData) {
    var w = q.split(' ');
    var R = L.map(function (x) { var t = norm(x.t), sc = 0; for (var i = 0; i < w.length; i++) { var hit = x.k.indexOf(w[i]) > -1; if (!hit && !(x.k2 && x.k2.indexOf(w[i]) > -1)) return null; sc += t.indexOf(w[i]) === 0 ? 6 : (' ' + t).indexOf(' ' + w[i]) > -1 ? 5 : (' ' + x.k).indexOf(' ' + w[i]) > -1 ? 3 : hit ? 1 : 0; } return { x: x, sc: sc }; }).filter(Boolean);
    R.sort(function (a, b) { return (soData ? 0 : b.sc - a.sc) || String(a.x.p || '').localeCompare(String(b.x.p || '')); });
    return { n: R.length, L: R.slice(0, max).map(function (r) { return r.x; }) };
  }
  function wp(tipo, q) {
    var c = tipo + '|' + q; if (WPC[c]) return WPC[c];
    WPC[c] = fetch(SITE + '/wp-json/wp/v2/' + tipo + '?search=' + encodeURIComponent(q) + '&per_page=4&_fields=title,link,date').then(function (r) { return r.ok ? r.json() : []; }).then(function (L) {
      return (L || []).map(function (p) { var d = document.createElement('textarea'); d.innerHTML = (p.title && p.title.rendered) || ''; return { t: d.value, s: tipo === 'posts' ? new Date(p.date).toLocaleDateString('pt-PT', { day: 'numeric', month: 'long', year: 'numeric' }) : '', h: p.link }; });
    }).catch(function () { return []; });
    return WPC[c];
  }
  var rs = box.querySelector('[data-rs]'), inp = sr.querySelector('input'), QA = '', tw;
  function grupo(tit, R, mais) {
    if (!R || !R.L.length) return '';
    return '<div class="iddm-rg"><h4>' + tit + (R.n ? ' <small>' + R.n + '</small>' : '') + '</h4>' + R.L.map(function (x) { var e = ext(x.h); return '<a class="iddm-ri" href="' + esc(x.h) + '"' + (e ? ' target="_blank" rel="noopener"' : '') + '><b>' + esc(x.t) + '</b>' + (x.s ? '<small>' + esc(x.s) + '</small>' : '') + '</a>'; }).join('') +
      (mais && R.n > R.L.length ? '<a class="iddm-rm" href="' + esc(url(mais[0])) + '">' + mais[1] + ' →</a>' : '') + '</div>';
  }
  function corre() {
    var q = norm(inp.value).replace(/[^a-z0-9 \-]/g, ' ').replace(/\s+/g, ' ').trim(); QA = q;
    if (q.length < 2) { rs.innerHTML = ''; rs.classList.remove('iddm-rs-on'); return; }
    var P = procura(paginas(), q, 5), E = procura(DADOS ? DADOS.ent : [], q, 5), O = procura(DADOS ? DADOS.op : [], q, 5);
    var pinta = function (N, A) {
      if (QA !== q) return;
      var h = grupo('Páginas', P) + grupo('Entidades', E, ['entidades/', 'Ver todas as entidades']) + grupo('Oportunidades', O, ['oportunidades/', 'Ver todas as oportunidades']) + grupo('Notícias', N, ['noticias/', 'Ver todas as notícias']) + grupo('Agenda', A, ['agenda/', 'Ver a agenda']);
      rs.innerHTML = '<div class="iddm-w">' + (h ? '<div class="iddm-rgs">' + h + '</div>' : '<div class="iddm-r0"><b>Sem resultados para «' + esc(inp.value.trim()) + '».</b><span>Experimente outra palavra ou veja <a href="' + esc(url('entidades/')) + '">Entidades</a>, <a href="' + esc(url('oportunidades/')) + '">Oportunidades</a> ou <a href="' + esc(url('entrar-no-setor/')) + '">Entrar no setor</a>. Também pode escrever para <a href="mailto:geral@iddportugal.pt">geral@iddportugal.pt</a>.</span></div>') + '</div>';
      rs.classList.add('iddm-rs-on');
    };
    var A = procura(DADOS ? DADOS.ag : [], q, 4, true);
    pinta(null, A);
    wp('posts', q).then(function (r) { pinta({ n: 0, L: r }, A); });
  }
  inp.addEventListener('input', function () { clearTimeout(tw); tw = setTimeout(corre, 200); });
  sr.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var a1 = rs.querySelector('.iddm-ri'); if (a1) a1.click(); else corre(); });

  /* ---------- Falar com a idD: janela com o formulário (página escondida com WPForms) ---------- */
  var FALAR = BASE + 'falar-com-a-idd/';
  var fl = document.createElement('div'); fl.className = 'iddm-fl'; fl.hidden = true;
  fl.innerHTML = '<div class="iddm-fl-bg" data-flx></div><div class="iddm-fl-d" role="dialog" aria-modal="true" aria-labelledby="iddm-fl-t">' +
    '<div class="iddm-fl-hd"><span class="iddm-fl-ey">idD Portugal Defence</span><h2 id="iddm-fl-t">Falar com a idD</h2><p>Escolha o assunto e deixe a sua mensagem. A idD responde por e-mail.</p>' +
    '<button type="button" class="iddm-fl-x" data-flx aria-label="Fechar">×</button></div>' +
    '<div class="iddm-fl-b"><div class="iddm-fl-ld">A carregar o formulário…</div><iframe class="fitvidsignore" title="Formulário Falar com a idD" scrolling="no"></iframe></div></div>';
  document.body.appendChild(fl);
  var ifr = fl.querySelector('iframe'), flAnt = null;
  /* e-mails geral@ abrem o formulário, com o assunto que faz sentido em cada página */
  function assuntoDe(t) {
    var p = location.pathname;
    if (t.closest('[data-bd="procurar"]')) return 'Procurar empresas';
    if (/\/registo\//.test(p)) return 'Registo';
    if (/\/oportunidades\//.test(p)) return 'Oportunidades';
    if (/\/marcas-de-qualificacao\//.test(p)) return 'Oportunidades';
    if (/\/(entrar-no-setor|legislacao)\//.test(p)) return 'Entrar no setor';
    if (/\/agenda\//.test(p)) return 'Eventos';
    if (/\/entidades\//.test(p)) return 'Procurar empresas';
    return '';
  }
  function falar(on, assunto) {
    if (on) {
      flAnt = document.activeElement; fecha(); menuM(false); if (!sr.hidden) pesquisa(false);
      /* fecha as janelas das páginas (percursos, entidades, oportunidades) para não ficar uma janela em cima de outra */
      Array.prototype.forEach.call(document.querySelectorAll('.pdp-dlg:not([hidden]) [data-fx], .pde-dlg:not([hidden]) .pde-dlg-bg, .pdx-dlg:not([hidden]) .pdx-dlg-bg'), function (b) { b.click(); flAnt = null; });
      var src = FALAR + (assunto ? '?assunto=' + encodeURIComponent(assunto) : '');
      if (ifr.getAttribute('data-src') !== src) { fl.classList.remove('iddm-fl-ok'); ifr.setAttribute('data-src', src); ifr.src = src; }
      fl.hidden = false; document.documentElement.classList.add('iddm-fllock');
      setTimeout(function () { fl.querySelector('.iddm-fl-x').focus(); }, 30);
    } else {
      fl.hidden = true; document.documentElement.classList.remove('iddm-fllock');
      if (location.hash === '#falar') history.replaceState(null, '', location.pathname + location.search);
      if (flAnt && flAnt.focus) flAnt.focus();
    }
  }
  ['display:block', 'width:100%', 'max-width:100%', 'min-width:0', 'border:0', 'margin:0', 'padding:0'].forEach(function (d) { var k = d.split(':'); ifr.style.setProperty(k[0], k[1], 'important'); });
  ifr.addEventListener('load', function () {
    fl.classList.add('iddm-fl-ok');
    try {
      var d = ifr.contentDocument; if (!d || d.getElementById('iddm-fl-fix')) return;
      var st = d.createElement('style'); st.id = 'iddm-fl-fix';
      st.textContent = 'html,body{width:100%!important;max-width:100%!important;min-width:0!important;overflow-x:hidden!important;margin:0!important}.idf{position:absolute!important;top:0!important;left:0!important;right:0!important;width:auto!important;max-width:100%!important;margin:0!important}.idf *{max-width:100%!important;box-sizing:border-box!important}.idf div.wpforms-container-full .wpforms-form .wpforms-field,.idf div.wpforms-container-full .wpforms-form .wpforms-field-container{width:auto!important;max-width:100%!important}';
      d.head.appendChild(st);
      var w = d.documentElement.scrollWidth, v = ifr.clientWidth; if (w > v + 2) console.warn('Falar com a idD: formulário mais largo do que a janela', w, v);
    } catch (er) {}
  });
  window.addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || !e.data.iddFalar) return; ifr.style.height = Math.max(200, e.data.iddFalar) + 'px'; fl.classList.add('iddm-fl-ok'); });
  fl.addEventListener('click', function (e) { if (e.target.closest('[data-flx]')) falar(false); });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-falar], a[href$="#falar"], a[href^="mailto:geral@iddportugal.pt"]:not([href*="subject="])'); if (!t || fl.contains(t) || t.closest('.wpforms-container')) return;
    e.preventDefault(); falar(true, t.hasAttribute('data-falar') ? t.getAttribute('data-falar') : /^mailto:/i.test(t.getAttribute('href')) ? assuntoDe(t) : '');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !fl.hidden) falar(false); });
  window.addEventListener('hashchange', function () { if (location.hash === '#falar') falar(true); });
  if (location.hash === '#falar' || new URLSearchParams(location.search).has('falar')) falar(true, new URLSearchParams(location.search).get('falar') || '');

  (function () { var q0 = new URLSearchParams(location.search).get('s'); if (q0) { inp.value = q0; pesquisa(true); setTimeout(corre, 400); } })();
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
