/* Indústria de Defesa · entidades · site idD (fase de testes: participadas) */
(function () {
  'use strict';
  var mount = document.getElementById('pde-app');
  if (!mount || mount.getAttribute('data-init')) return;
  mount.setAttribute('data-init', '1');
  var BASE = mount.getAttribute('data-base') || 'https://iddportugaldefence.github.io/';
  var MP = window.MAPPT;
  var FICH = mount.getAttribute('data-dados') || 'entidades.json';
  var SEMDOM = mount.getAttribute('data-dominios') === 'nao';
  var SETE = mount.getAttribute('data-setores') === 'e';

  var DOMS = [
    { id: 'mar', nome: 'Marítimo', ic: '<path d="M3 17c2 1.6 4 1.6 6 0s4-1.6 6 0 4 1.6 6 0"/><path d="M5 14l1.5-5h11L19 14"/><path d="M9 9V5h5l1.5 4"/>' },
    { id: 'ter', nome: 'Terrestre', ic: '<rect x="3" y="10" width="14" height="6" rx="1.5"/><path d="M17 12h3l1 4h-4"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="14" cy="17.5" r="1.8"/><path d="M7 10V7h6l2 3"/>' },
    { id: 'aer', nome: 'Aéreo', ic: '<path d="M2 14l20-6-2-2-7 2-5-4-2 1 3 4-4 1-2-1-1 1 3 3z"/>' },
    { id: 'esp', nome: 'Espaço', ic: '<circle cx="12" cy="12" r="3.5"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-25 12 12)"/>' },
    { id: 'cib', nome: 'Ciberespaço', ic: '<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1.5"/>' }
  ];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function svg(p) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>'; }
  function host(u) { return String(u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, ''); }
  function n(x) { return x === 1 ? '1 entidade' : x + ' entidades'; }
  function part(e) { return e.pctIdD != null && e.pctIdD !== ''; }
  function pct(v) { return String(v).replace('.', ',') + '%'; }

  var TIPN = { empresa: 'Empresas', assoc: 'Associações e clusters', ens: 'Ensino e investigação', pub: 'Entidades públicas' }, TEMT = false;
  function tipo(e) { return e.tipo || 'empresa'; }
  var S = { lista: [], dom: [], set: [], tipo: '', setAll: false, dist: null, q: '', soSel: false, grp: false, lic: false };
  var MESL = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function lic(e) { return !!e.lic; }
  function licData(e) { var m = String(e.lic || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? +m[3] + ' de ' + MESL[+m[2] - 1] + ' de ' + m[1] : ''; }
  var SK = 'idd-entidades-selecao', OK = 'idd-entidades-catalogo', SEL = {}, OPT = { num: true, grp: true, idx: true };
  try { (JSON.parse(localStorage.getItem(SK) || '[]') || []).forEach(function (x) { SEL[x] = 1; }); } catch (e) {}
  try { var oo = JSON.parse(localStorage.getItem(OK) || 'null'); if (oo) OPT = oo; } catch (e) {}
  function guarda() { try { localStorage.setItem(SK, JSON.stringify(Object.keys(SEL))); } catch (e) {} }
  var MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function hoje() { var d = new Date(); return d.getDate() + ' de ' + MES[d.getMonth()] + ' de ' + d.getFullYear(); }
  function dnomes(e) { return e.dominios.map(function (d) { var x = DOMS.filter(function (y) { return y.id === d; })[0]; return x ? x.nome : ''; }).filter(Boolean); }

  mount.innerHTML =
    '<div class="pde-doms" data-doms></div><div class="pde-sets pde-tps" data-tipos hidden></div><div class="pde-sets" data-sets hidden></div>' +
    '<div class="pde-bar"><label class="pde-q"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" placeholder="Pesquisar por nome, setor ou concelho" data-q aria-label="Pesquisar entidades"></label><div class="pde-act" data-act></div><span class="pde-res"><span data-res></span><button type="button" class="pde-lnk" data-pickall></button></span></div>' +
    '<div class="pde-grid" data-grid><div class="pde-sk"></div><div class="pde-sk"></div><div class="pde-sk"></div></div><div class="pde-more"><button type="button" data-more hidden></button></div>' +
    '<div class="pde-map-wrap"><div class="pde-map" data-map></div><div class="pde-panel" data-panel></div></div>' +
    '<div class="pde-selbar" data-selbar hidden><div><b data-seltot></b><small data-selsub></small></div><div class="pde-selbar-a"><button type="button" class="pde-sb-l" data-selview></button><button type="button" class="pde-sb-l" data-selclear>Limpar seleção</button><button type="button" class="pde-sb-p" data-pdf>Catálogo PDF</button></div></div>' +
    '<div class="pde-dlg" data-opts hidden><div class="pde-dlg-bg" data-oclose></div><div class="pde-dlg-in pde-op-in" role="dialog" aria-modal="true"><button type="button" class="pde-x pde-x-d" data-oclose aria-label="Fechar">×</button>' +
      '<div class="pde-op"><span class="pde-eb">Catálogo PDF</span><h3>O que quer incluir?</h3><p data-optxt></p>' +
      '<label class="pde-ck"><input type="checkbox" data-o="num"><span><b>Números da indústria de Defesa</b><small>Entidades, volume de negócios, exportações e trabalhadores</small></span></label>' +
      '<label class="pde-ck"><input type="checkbox" data-o="grp"><span><b>Grupo idD</b><small>Números do grupo e empresas participadas</small></span></label>' +
      '<label class="pde-ck"><input type="checkbox" data-o="idx"><span><b>Índice</b><small>Lista das entidades com ligação para cada ficha</small></span></label>' +
      '<p class="pde-op-n">O catálogo inclui sempre a capa, as fichas das entidades selecionadas e a contracapa. Na janela de impressão escolha "Guardar como PDF" e ative "Gráficos de fundo".</p>' +
      '<button type="button" class="pde-btn pde-btn-w" data-go>Gerar catálogo PDF</button></div></div></div>' +
    '<div class="pde-dlg" data-dlg hidden><div class="pde-dlg-bg" data-close></div><div class="pde-dlg-in" role="dialog" aria-modal="true"><div class="pde-xw"><button type="button" class="pde-x" data-close aria-label="Fechar">×</button></div><div data-body></div></div></div>';
  var $ = function (s) { return mount.querySelector(s); };

  function filtradas(semDist) {
    return S.lista.filter(function (e) {
      return (!S.soSel || SEL[e.id]) && (!S.grp || part(e)) && (!S.lic || lic(e)) && (!S.tipo || tipo(e) === S.tipo) && (!S.dom.length || S.dom.some(function (d) { return e.dominios.indexOf(d) > -1; })) && (!S.set.length || (SETE ? S.set.every(function (x) { return e.setores.indexOf(x) > -1; }) : S.set.some(function (x) { return e.setores.indexOf(x) > -1; }))) &&
        (semDist || !S.dist || e.distrito === S.dist) &&
        (!S.q || norm([e.nome, e.curto, e.tag, e.setores.join(' '), e.concelho, e.distrito, e.resumo, lic(e) ? 'licenciada licenciamento DGAPDN' : ''].join(' ')).indexOf(norm(S.q)) > -1);
    });
  }

  /* ---------- domínios ---------- */
  function renderDoms() {
    if (SEMDOM) { var bx = $('[data-doms]'); bx.innerHTML = ''; bx.hidden = true; return; }
    $('[data-doms]').innerHTML = DOMS.map(function (d) {
      var c = S.lista.filter(function (e) { return e.dominios.indexOf(d.id) > -1; }).length, on = S.dom.indexOf(d.id) > -1;
      return '<button type="button" class="pde-dom' + (on ? ' pde-on' : '') + '" data-dom="' + d.id + '" aria-pressed="' + on + '"><span class="pde-ic">' + svg(d.ic) + '</span><b>' + d.nome + '</b><span>' + n(c) + '</span></button>';
    }).join('');
  }

  var SETN = { 'Metalomecânica & Processos Produtivos': 'Metalomecânica e processos produtivos', 'Robótica & Automatização & Eletrónica': 'Robótica, automação e eletrónica', 'Têxtil & Vestuário & Calçado & EPI': 'Têxtil, vestuário, calçado e EPI', 'Inteligência Artificial & Realidade Aumentada': 'IA e realidade aumentada', 'Construção & Engenharia Civil': 'Construção e engenharia civil', 'Formação & Consultoria': 'Formação e consultoria', 'Saúde & NBQR': 'Saúde e NBQR', 'TTO': 'Transferência de tecnologia', 'C4i': 'C4I' };
  function setNome(x) { return SETN[x] || x; }
  function renderTipos() {
    var box = $('[data-tipos]'); if (!box) return;
    if (!TEMT) { box.hidden = true; return; } box.hidden = false;
    var base = S.lista.filter(function (e) { return !S.dom.length || S.dom.some(function (d) { return e.dominios.indexOf(d) > -1; }); }), c = {};
    base.forEach(function (e) { c[tipo(e)] = (c[tipo(e)] || 0) + 1; });
    box.innerHTML = '<span class="pde-sets-t">Tipo de entidade</span><div class="pde-sets-l">' + Object.keys(TIPN).map(function (k) { var on = S.tipo === k; return '<button type="button" class="pde-st' + (on ? ' pde-on' : '') + '" data-tipo="' + k + '" aria-pressed="' + on + '">' + TIPN[k] + '<span>' + (c[k] || 0) + '</span></button>'; }).join('') + (S.lista.some(lic) ? '<button type="button" class="pde-st pde-st-lic' + (S.lic ? ' pde-on' : '') + '" data-lic aria-pressed="' + S.lic + '" title="Segundo a lista pública de entidades habilitadas da DGAPDN">Licenciadas pela DGAPDN<span>' + base.filter(lic).length + '</span></button>' : '') + (S.lista.some(part) ? '<button type="button" class="pde-st pde-st-lic' + (S.grp ? ' pde-on' : '') + '" data-grp aria-pressed="' + S.grp + '" title="Empresas participadas do Grupo idD">Grupo idD<span>' + base.filter(part).length + '</span></button>' : '') + '</div>';
  }
  function renderSets() {
    var box = $('[data-sets]'); if (!box) return;
    if (S.tipo && S.tipo !== 'empresa') { box.hidden = true; return; }
    var base = S.lista.filter(function (e) { return (!S.dom.length || S.dom.some(function (d) { return e.dominios.indexOf(d) > -1; })) && (!SETE || S.set.every(function (x) { return e.setores.indexOf(x) > -1; })); });
    var c = {}; base.forEach(function (e) { e.setores.forEach(function (x) { c[x] = (c[x] || 0) + 1; }); });
    var uni = {}; if (SETE) S.lista.forEach(function (e) { e.setores.forEach(function (x) { uni[x] = 1; }); });
    var all = Object.keys(SETE ? uni : c).concat(S.set.filter(function (x) { return !c[x]; })).sort(function (a, b) { if (SETE && (a === 'Por classificar' || b === 'Por classificar')) return a === 'Por classificar' ? 1 : -1; return setNome(a).localeCompare(setNome(b), 'pt'); });
    if (all.length < 2) { box.hidden = true; return; } box.hidden = false;
    var lim = (S.setAll || SETE) ? all.length : 12, mostra = all.filter(function (x, i) { return i < lim || S.set.indexOf(x) > -1; });
    box.innerHTML = '<span class="pde-sets-t">Setores de atividade' + (S.set.length ? ' <em>' + S.set.length + ' selecionado' + (S.set.length > 1 ? 's' : '') + '</em>' : '') + '</span><div class="pde-sets-l">' +
      mostra.map(function (x) { var on = S.set.indexOf(x) > -1; return '<button type="button" class="pde-st' + (on ? ' pde-on' : '') + (SETE && !on && !c[x] ? ' pde-st-z' : '') + '" data-set="' + esc(x) + '" aria-pressed="' + on + '"' + (SETE && !on && !c[x] ? ' disabled' : '') + '>' + esc(setNome(x)) + '<span>' + (c[x] || 0) + '</span></button>'; }).join('') +
      (all.length > 12 ? '<button type="button" class="pde-st-m" data-setall>' + (S.setAll ? 'Ver menos' : 'Ver todos (' + all.length + ')') + '</button>' : '') +
      (S.set.length ? '<button type="button" class="pde-st-m" data-setclr>Limpar setores</button>' : '') + '</div>';
  }

  /* ---------- mapa ---------- */
  function grupos() {
    var g = {};
    filtradas(true).forEach(function (e) {
      if (!e.distrito) return; var k = e.distrito;
      if (!g[k]) { var c = MP && MP.dc && MP.dc[k], p = MP && MP.pts[e.concelho]; g[k] = { n: 0, x: c ? c[0] : (p ? p[0] : 300), y: c ? c[1] : (p ? p[1] : 400) }; }
      g[k].n++;
    });
    return g;
  }
  function renderMap() {
    if (!MP) { $('[data-map]').innerHTML = ''; return; }
    if (!$('[data-map] svg')) {
      $('[data-map]').innerHTML = '<svg viewBox="0 0 600 820" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapa de Portugal com as entidades por distrito">' +
        '<defs><linearGradient id="pde-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f1f5ec"/></linearGradient></defs>' +
        '<rect x="-2000" y="-2000" width="5000" height="5000" class="pde-sea"/><path class="pde-es" d="' + MP.es + '"/><path class="pde-pt" d="' + MP.main + '"/>' +
        '<rect class="pde-inset" x="12" y="62" width="198" height="124" rx="6"/><path class="pde-pt" d="' + MP.az + '"/>' +
        '<rect class="pde-inset" x="58" y="248" width="104" height="94" rx="6"/><path class="pde-pt" d="' + MP.ma + '"/>' +
        '<text class="pde-il" x="22" y="80">Açores</text><text class="pde-il" x="68" y="266">Madeira</text><g data-pins></g></svg>';
    }
    var G = grupos(), it = Object.keys(G).map(function (k) { return { k: k, n: G[k].n, x: G[k].x, y: G[k].y, r: 13 + Math.sqrt(G[k].n) * 4 }; });
    it.sort(function (a, b) { return b.n - a.n; });
    for (var t = 0; t < 60; t++) { var mv = false; for (var i = 0; i < it.length; i++) for (var j = i + 1; j < it.length; j++) { var a = it[i], b = it[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, m = a.r + b.r + 6; if (d < m) { var p = (m - d) / 2; dx /= d; dy /= d; a.x -= dx * p; a.y -= dy * p; b.x += dx * p; b.y += dy * p; mv = true; } } if (!mv) break; }
    $('[data-pins]').innerHTML = it.map(function (p) {
      return '<g class="pde-pin' + (S.dist === p.k ? ' pde-on' : '') + '" data-dist="' + esc(p.k) + '" transform="translate(' + p.x + ' ' + p.y + ')" tabindex="0" role="button" aria-label="' + esc(p.k) + ': ' + n(p.n) + '"><title>' + esc(p.k) + ' · ' + p.n + '</title>' +
        '<circle class="pde-halo" r="' + p.r * 1.5 + '"/><circle class="pde-dot" r="' + p.r + '"/><text dy="' + p.r * .35 + '" font-size="' + p.r * .95 + '">' + p.n + '</text><text class="pde-lbl" y="' + (p.r + 14) + '">' + esc(p.k) + '</text></g>';
    }).join('');
  }
  function renderPanel() {
    var G = grupos(), ks = Object.keys(G).sort(function (a, b) { return G[b].n - G[a].n; }), mx = ks.length ? G[ks[0]].n : 1, tot = ks.reduce(function (s, k) { return s + G[k].n; }, 0);
    if (!S.dist) {
      $('[data-panel]').innerHTML = '<span class="pde-eb">Presença no território</span><h3>Onde está a <b>indústria de Defesa</b></h3><p>' + n(tot) + ' em ' + ks.length + (ks.length === 1 ? ' distrito' : ' distritos') + '. Toque num distrito para ver as entidades aí sediadas.</p>' +
        ks.map(function (k) { return '<button type="button" class="pde-row" data-dist="' + esc(k) + '"><span>' + esc(k) + '</span><i><em style="width:' + (G[k].n / mx * 100) + '%"></em></i><b>' + G[k].n + '</b></button>'; }).join('');
      return;
    }
    var L = filtradas().filter(function (e) { return e.distrito === S.dist; });
    $('[data-panel]').innerHTML = '<button type="button" class="pde-back" data-dist="">← Todo o país</button><span class="pde-eb">Distrito</span><h3>' + esc(S.dist) + ' · ' + n(L.length) + '</h3>' +
      '<div class="pde-ml">' + L.map(function (e) { return '<button type="button" class="pde-mi" data-ent="' + e.id + '">' + logoBox(e) + '<span><b>' + esc(e.curto) + '</b><small>' + esc(e.concelho) + '</small></span></button>'; }).join('') + '</div>';
  }
  function inic(n) { var w = String(n || '').replace(/\(.*?\)/g, '').split(/[\s\-–,.&]+/).filter(function (x) { return x && /[A-Za-zÀ-ÿ0-9]/.test(x[0]) && !/^(a|o|de|da|do|das|dos|e|the|of|lda|sa|ltd|unipessoal)$/i.test(x); }); return (w.length > 1 ? w[0][0] + w[1][0] : (w[0] || n || '').slice(0, 2)).toUpperCase(); }
  function logoBox(e) { return '<span class="pde-lg">' + (e.logo ? '<img src="' + BASE + 'assets/' + esc(e.logo) + '" alt="" loading="lazy">' : '<i>' + esc(inic(e.curto)) + '</i>') + '</span>'; }

  /* ---------- lista ---------- */
  var DCUR = { mar: 'Mar', ter: 'Terra', aer: 'Ar', esp: 'Espaço', cib: 'Ciber' };
  function curtoLocal(t) {
    t = String(t || '');
    if (t.length <= 14) return t;
    var w = t.split(' ');
    return w.map(function (x, i) { return i === w.length - 1 || /^(de|do|da|dos|das|e)$/i.test(x) ? x : x.charAt(0) + '.'; }).join(' ');
  }
  function cartao(e) {
    var on = SEL[e.id];
    var doms = DOMS.map(function (d) {
      var a = e.dominios.indexOf(d.id) > -1;
      return '<span class="pde-dt' + (a ? ' pde-dt-on' : '') + '" title="' + esc(d.nome) + (a ? '' : ' (não)') + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + d.ic + '</svg><em>' + DCUR[d.id] + '</em></span>';
    }).join('');
    return '<div class="pde-cw' + (on ? ' pde-picked' : '') + '">' +
      '<div class="pde-band"><button type="button" class="pde-pick' + (on ? ' pde-on' : '') + '" data-pick="' + e.id + '" aria-pressed="' + !!on + '">' + (on ? '✓ Selecionada' : '+ Selecionar') + '</button>' + '<div class="pde-bs">' + (lic(e) ? '<span class="pde-lic" title="Licenciada pela DGAPDN, segundo a lista de ' + licData(e) + '">Licenciada DGAPDN</span>' : '') + (part(e) ? '<span>Grupo idD</span>' : '') + '</div></div>' +
      '<button type="button" class="pde-c" data-ent="' + e.id + '" aria-label="Ver ' + esc(e.curto) + '">' +
      '<span class="pde-ph' + (e.foto ? ' pde-ph-img' : '') + '"' + (e.foto ? ' style="background-image:url(\'' + BASE + 'assets/' + esc(e.foto) + '\')"' : '') + '>' + (e.foto ? '' : '<em class="pde-ph-w">' + esc(e.tag) + '</em>') + '</span>' +
      '<span class="pde-cb">' + logoBox(e) + '<b>' + esc(e.curto) + '</b>' + (e.resumo ? '<small>' + esc(e.resumo) + '</small>' : '') +
      '<span class="pde-kvs"><span><i>' + (e.tipo ? 'Tipo' : 'Setor') + '</i><u></u><strong>' + esc(e.tag) + '</strong></span><span><i>Sede</i><u></u><strong title="' + esc(e.concelho) + '">' + esc(curtoLocal(e.concelho)) + '</strong></span>' + (part(e) ? '<span><i>Participação idD</i><u></u><strong>' + pct(e.pctIdD) + '</strong></span>' : '<span><i>Website</i><u></u><strong>' + (e.url ? esc(host(e.url)) : '—') + '</strong></span>') + '</span>' +
      '<span class="pde-dts" aria-label="Domínios: ' + esc(e.dominios.map(function (d) { return DCUR[d]; }).join(', ')) + '">' + doms + '</span></span></button></div>';
  }
  var PASSO = window.innerWidth <= 700 ? 6 : 24;
  function cartaoRegisto() {
    return '<a class="pde-c-reg" href="' + location.pathname.replace(/\/?$/, '/') + 'registo/"><span class="pde-c-reg-p">+</span><b>Registe a sua entidade</b><small>Empresas, associações e centros de I&amp;D que trabalham para a Defesa.</small></a>';
  }
  function fixo(t, fn) {
    var w = t.closest('.pde-map-wrap'); if (!w) { fn(); return; }
    var a = w.getBoundingClientRect().top; fn();
    var d = w.getBoundingClientRect().top - a; if (Math.abs(d) > 1) window.scrollTo({ top: window.scrollY + d, behavior: 'instant' });
  }
  function render() {
    renderDoms(); renderTipos(); renderSets(); renderMap(); renderPanel();
    var L = filtradas();
    $('[data-res]').textContent = n(L.length);
    var act = [];
    if (S.grp) act.push('<button type="button" class="pde-fc" data-ungrp>Só o Grupo idD ×</button>');
    if (S.tipo) act.push('<button type="button" class="pde-fc" data-untipo>' + TIPN[S.tipo] + ' ×</button>');
    if (S.lic) act.push('<button type="button" class="pde-fc" data-unlic>Licenciadas pela DGAPDN ×</button>');
    S.dom.forEach(function (d) { var x = DOMS.filter(function (y) { return y.id === d; })[0]; act.push('<button type="button" class="pde-fc" data-undom="' + d + '">' + x.nome + ' ×</button>'); });
    S.set.forEach(function (x) { act.push('<button type="button" class="pde-fc" data-unset="' + esc(x) + '">' + esc(setNome(x)) + ' ×</button>'); });
    if (S.dist) act.push('<button type="button" class="pde-fc" data-dist="">' + esc(S.dist) + ' ×</button>');
    if (act.length > 1) act.push('<button type="button" class="pde-clr" data-clear>Limpar filtros</button>');
    $('[data-act]').innerHTML = act.join('');
    var falta = L.filter(function (e) { return !SEL[e.id]; }).length, pa = $('[data-pickall]');
    pa.hidden = !L.length || S.soSel; pa.disabled = !falta; pa.textContent = falta ? '+ Selecionar todas (' + L.length + ')' : '✓ Todas selecionadas';
    var ns = S.lista.filter(function (e) { return SEL[e.id]; });
    $('[data-selbar]').hidden = !ns.length && !S.soSel;
    $('[data-seltot]').textContent = 'A minha seleção · ' + n(ns.length);
    var dc = {}; ns.forEach(function (e) { dnomes(e).forEach(function (d) { dc[d] = (dc[d] || 0) + 1; }); });
    $('[data-selsub]').textContent = Object.keys(dc).map(function (d) { return d + ' ' + dc[d]; }).join(' · ');
    $('[data-selview]').textContent = S.soSel ? 'Ver todas' : 'Ver só a seleção';
    $('[data-pdf]').textContent = 'Catálogo PDF (' + ns.length + ')'; $('[data-pdf]').disabled = !ns.length;
    var lim = S.lim || PASSO, vis = L.slice(0, lim), mb = $('[data-more]');
    mb.hidden = L.length <= lim; mb.textContent = 'Mostrar mais ' + Math.min(PASSO, L.length - lim) + ' (' + n(L.length - lim) + ' por ver)';
    $('[data-grid]').innerHTML = L.length ? vis.map(cartao).join('') + (S.soSel || L.length > lim ? '' : cartaoRegisto()) : '<div class="pde-empty"><b>Sem entidades com estes critérios.</b><span>Experimente limpar os filtros ou a pesquisa.</span></div>';
  }
  function abrir(id) {
    var e = S.lista.filter(function (x) { return String(x.id) === String(id); })[0]; if (!e) return;
    var dn = e.dominios.map(function (d) { var x = DOMS.filter(function (y) { return y.id === d; })[0]; return x ? x.nome : ''; }).filter(Boolean);
    var bloco = function (l, v) { return v ? '<div class="pde-ds"><span>' + l + '</span><div>' + v + '</div></div>' : ''; };
    var chips = function (arr, ic) { return arr.length ? '<div class="pde-chips">' + arr.map(function (x) { return '<span class="pde-chip">' + (ic && x.ic ? '<svg viewBox="0 0 24 24" aria-hidden="true">' + x.ic + '</svg>' : '') + esc(x.n || x) + '</span>'; }).join('') + '</div>' : ''; };
    var dob = e.dominios.map(function (d) { var x = DOMS.filter(function (y) { return y.id === d; })[0]; return x ? { n: x.nome, ic: x.ic } : null; }).filter(Boolean);
    var txt = String(e.descricao || e.resumo || '').replace(/\s+/g, ' ').trim();
    var fr = txt.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý"“(])/), ps = [], cur = '';
    fr.forEach(function (f) { cur = cur ? cur + ' ' + f : f; if (cur.length > 220) { ps.push(cur); cur = ''; } }); if (cur) ps.push(cur);
    if (ps.length > 1 && ps[ps.length - 1].length < 90) { ps[ps.length - 2] += ' ' + ps.pop(); }
    $('[data-body]').innerHTML = '<div class="pde-dh"' + (e.foto ? ' style="background-image:linear-gradient(0deg,rgba(20,48,30,.95),rgba(20,48,30,.35)),url(\'' + BASE + 'assets/' + esc(e.foto) + '\')"' : '') + '>' + logoBox(e) + '<span class="pde-tg">' + esc(e.tag) + (part(e) ? ' · Grupo idD' : '') + '</span><h2>' + esc(e.nome) + '</h2></div>' +
      '<div class="pde-db"><div class="pde-db-m">' + '<h3>Sobre a entidade</h3>' + (ps.length ? ps.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') : '<p class="pde-nd">Descrição em atualização.</p>') + '</div>' +
      '<aside class="pde-db-s">' +
      (e.tipo ? bloco('Tipo', esc(e.tag)) : '') +
      (lic(e) ? bloco('Licenciamento', '<b>Licenciada pela DGAPDN</b><small>Segundo a lista de entidades habilitadas de ' + licData(e) + '</small>') : '') +
      bloco('Localização', '<b>' + esc(e.concelho) + '</b>' + (e.distrito && e.distrito !== e.concelho ? '<small>' + esc(e.distrito) + '</small>' : '')) +
      bloco('Domínios', chips(dob, true)) +
      bloco('Setores', chips(e.setores, false)) +
      (part(e) ? bloco('Participação da idD', '<span class="pde-pc"><i><em style="width:' + e.pctIdD + '%"></em></i>' + pct(e.pctIdD) + '</span>' + (e.outros ? '<small>' + esc(e.outros) + '</small>' : '')) : '') +
      bloco('E-mail', e.email ? '<a href="mailto:' + esc(e.email) + '">' + esc(e.email) + '</a>' : '') +
      (e.url ? '<a class="pde-btn pde-btn-w" href="' + esc(e.url) + '" target="_blank" rel="noopener">Visitar ' + esc(host(e.url)) + ' ↗</a>' : '') +
      '<a class="pde-upd" href="' + location.pathname.replace(/\/?$/, '/') + 'registo/?entidade=' + encodeURIComponent(e.nome) + '#atualizar">É a sua entidade? <b>Atualizar dados →</b></a></aside></div>';
    $('[data-dlg]').hidden = false; document.documentElement.classList.add('pde-lock'); if (!HIST) { try { history.pushState({ pdedlg: 1 }, ''); HIST = true; } catch (er) {} } var x = $('[data-dlg] .pde-x'); if (x) x.focus();
  }
  function abreOpcoes() {
    var k = S.lista.filter(function (e) { return SEL[e.id]; }).length; if (!k) return;
    $('[data-optxt]').textContent = n(k) + (k === 1 ? ' selecionada.' : ' selecionadas.');
    Array.prototype.forEach.call(mount.querySelectorAll('[data-o]'), function (c) { c.checked = OPT[c.getAttribute('data-o')] !== false; });
    $('[data-opts]').hidden = false; document.documentElement.classList.add('pde-lock');
  }

  /* ---------- catálogo PDF ---------- */
  var RODAPE = null;
  function rodape() {
    if (RODAPE) return Promise.resolve(RODAPE);
    return fetch(BASE + 'assets/logo-idd-rodape.svg').then(function (r) { return r.text(); }).then(function (t) { RODAPE = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(t))); return RODAPE; }).catch(function () { return ''; });
  }
  var NUM = [['444', '', 'Entidades', 'Empresas e instituições de I&D e ensino, em 47 setores de atividade'], ['10,97', 'mil M€', 'Volume de negócios', 'Vendas somadas das empresas, das quais 4,39 mil M€ para a Defesa'], ['3,31', 'mil M€', 'Exportações', 'Cerca de 30% do volume de negócios; mais do que duplicaram desde 2012'], ['54.184', '', 'Trabalhadores', 'Mão de obra qualificada, com forte base em engenharia']];
  var GRP = [['8', '', 'Empresas'], ['440', 'M€', 'Volume de negócios'], ['3.000', '', 'Colaboradores'], ['350', 'M€', 'Exportações']];
  function catalogo() {
    var L = S.lista.filter(function (e) { return SEL[e.id]; }).sort(function (a, b) { return a.curto.localeCompare(b.curto, 'pt'); }); if (!L.length) return;
    var IMG = function (p) { return BASE + 'assets/' + p; }, logo = function (e) { return e.logo ? '<img src="' + IMG(e.logo) + '" alt="">' : '<i>' + esc(inic(e.curto)) + '</i>'; };
    var secs = {}, dist = {}; L.forEach(function (e) { e.setores.forEach(function (x) { secs[x] = (secs[x] || 0) + 1; }); if (e.distrito) dist[e.distrito] = 1; });
    var partes = S.dom.map(function (d) { return ['Domínio', DOMS.filter(function (y) { return y.id === d; })[0].nome]; })
      .concat(S.tipo ? [['Tipo', TIPN[S.tipo]]] : []).concat(S.set.map(function (x) { return ['Setor', setNome(x)]; })).concat(S.grp ? [['Filtro', 'Grupo idD']] : []).concat(S.lic ? [['Filtro', 'Licenciadas pela DGAPDN']] : []).concat(S.dist ? [['Distrito', S.dist]] : []).concat(S.q ? [['Pesquisa', S.q]] : []);
    var cab = partes[0], resto = partes.slice(1), ano = new Date().getFullYear();
    var ic = cab && cab[0] === 'Domínio' ? '<i class="cv-ic">' + svg(DOMS.filter(function (y) { return y.nome === cab[1]; })[0].ic) + '</i>' : '';
    var BG = '<img class="cat-bg" src="' + IMG('cat-fundo.jpg') + '" alt="">';
    var h = '<section class="cv">' + BG + '<div class="cv-top"><img src="' + IMG('logo-idd-white.png') + '" alt=""><span>' + hoje() + '</span></div>' +
      '<div class="cv-mid"><div class="cv-ey">Catálogo · ' + ano + '</div><h1>Indústria de Defesa <b>portuguesa</b></h1>' +
      '<div class="cv-sel"><span>' + ic + esc(cab ? cab[0] : 'Seleção') + '</span><b>' + esc(cab ? cab[1] : (L.length === 1 ? '1 entidade selecionada' : L.length + ' entidades selecionadas')) + '</b></div>' +
      (resto.length ? '<div class="cv-chips">' + resto.map(function (p) { return '<span><em>' + esc(p[0]) + '</em>' + esc(p[1]) + '</span>'; }).join('') + '</div>' : '') + '</div>' +
      '<img class="cv-mosaic" src="' + IMG('mosaic.webp') + '" alt="">' +
      '<div class="cv-stats"><div><b>' + L.length + '</b><span>' + (L.length === 1 ? 'entidade' : 'entidades') + '</span></div><div><b>' + Object.keys(secs).length + '</b><span>setores de atividade</span></div><div><b>' + Object.keys(dist).length + '</b><span>distritos e regiões</span></div></div>' +
      '<div class="cv-bot"><a href="https://www.iddportugal.pt">iddportugal.pt</a></div></section>';
    if (OPT.num) h += '<section class="pg pg-dark">' + BG + '<div class="pg-in"><div class="pg-head"><div><div class="pg-ey">Indústria de Defesa portuguesa</div><h2 class="pg-h">Os números da <b>indústria de Defesa</b></h2></div><div class="pg-date"><span>Dados atualizados</span><b>março 2026</b></div></div>' +
      '<p class="pg-lead">Empresas, universidades e centros de I&amp;D que intervêm em todo o ciclo de vida dos sistemas de defesa, da conceção ao apoio, integrados em cadeias de abastecimento globais.</p>' +
      '<div class="pg-kpis">' + NUM.map(function (k) { return '<div><b>' + k[0] + (k[1] ? '<small>' + k[1] + '</small>' : '') + '</b><h3>' + k[2] + '</h3><p>' + k[3] + '</p></div>'; }).join('') + '</div>' +
      '<div class="pg-doms">' + DOMS.map(function (d) { return '<span>' + d.nome + '</span>'; }).join('') + '</div>' +
      '<div class="pg-foot"><img src="' + IMG('logo-idd-white.png') + '" alt=""><p>Números da indústria da factsheet "Economia de Defesa em Portugal" (março de 2026). Fontes: idD, INFORMA, IES, INE e Banco de Portugal. A lista de entidades deste catálogo vem da base de dados da idD, pelo que o número de entidades pode ser diferente.</p></div></div></section>';
    if (OPT.grp) {
      var P = S.lista.filter(part).sort(function (a, b) { return b.pctIdD - a.pctIdD; });
      h += '<section class="pg pg-light"><div class="pg-in"><div class="pg-head"><div><div class="pg-ey">Grupo idD Portugal Defence</div><h2 class="pg-h">O grupo <b>em números</b></h2></div><div class="pg-date"><span>Dados</span><b>2025</b></div></div>' +
        '<div class="pg-nums">' + GRP.map(function (k) { return '<div><b>' + k[0] + (k[1] ? '<small>' + k[1] + '</small>' : '') + '</b><span>' + k[2] + '</span></div>'; }).join('') + '</div>' +
        '<h3 class="pg-sub">Empresas <b>participadas</b></h3><div class="pg-parts">' + P.map(function (e) {
          return '<div class="pp"><div class="pp-ph' + (e.foto ? '' : ' noimg') + '">' + (e.foto ? '<img class="pp-im" src="' + IMG(e.foto) + '" alt=""><img class="pp-sh" src="' + IMG('cat-sombra.png') + '" alt="">' : '') + '<span>' + esc(e.tag) + '</span><b>' + esc(e.curto) + '</b></div>' +
            (e.resumo ? '<p>' + esc(e.resumo) + '</p>' : '') + '<div class="pp-s"><b>' + pct(e.pctIdD) + '</b><small>idD Portugal Defence</small></div><i><em style="width:' + e.pctIdD + '%"></em></i>' + (e.outros ? '<div class="pp-o">' + esc(e.outros) + '</div>' : '') + '</div>'; }).join('') + '</div>' +
        '<div class="pg-foot dark"><img src="' + IMG('logo-idd.png') + '" alt=""></div></div></section>';
    }
    var IX = [];
    var ultima = '';
    var itens = L.map(function (e) {
      var loc = [e.concelho, e.distrito].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(', ');
      var l0 = (norm(e.nome).match(/[a-z0-9]/) || ['#'])[0].toUpperCase(), letra = /[0-9]/.test(l0) ? '0–9' : l0, nova = letra !== ultima, div = nova ? '<div class="cp-letter"><span>' + letra + '</span></div>' : ''; ultima = letra;
      IX.push({ e: e, letra: letra, nova: nova, loc: e.concelho || e.distrito || '', doms: dnomes(e).join(', ') });
      var d = e.descricao || e.resumo;
      var doms = DOMS.map(function (dd) { var on = e.dominios.indexOf(dd.id) > -1; return '<span class="fx-dt' + (on ? ' on' : '') + '">' + svg(dd.ic) + '<em>' + DCUR[dd.id] + '</em></span>'; }).join('');
      return '<div class="fx-u">' + div + '<article id="fx-' + e.id + '" class="fx' + ((d || '').length < 1300 ? ' fx-short' : '') + '">' +
        '<div class="fx-hd"><div class="fx-lg">' + (e.logo ? '<img src="' + IMG(e.logo) + '" alt="">' : '<b>' + esc(inic(e.curto)) + '</b>') + '</div>' +
          '<div class="fx-ttl"><span>' + esc(e.tag) + (part(e) ? ' <em>Grupo idD · ' + pct(e.pctIdD) + '</em>' : '') + (lic(e) ? ' <em>Licenciada DGAPDN</em>' : '') + '</span><h2>' + esc(e.nome) + '</h2></div><div class="fx-dts">' + doms + '</div></div>' +
        (d ? '<p class="fx-p">' + esc(d) + '</p>' : '') +
        '<div class="fx-ft"><div class="fx-sets">' + e.setores.map(function (x) { return '<span>' + esc(setNome(x)) + '</span>'; }).join('') + '</div>' +
          '<div class="fx-mt">' + (loc ? '<span>' + esc(loc) + '</span>' : '') + (e.url ? '<a href="' + esc(e.url) + '">' + esc(host(e.url)) + '</a>' : '') + (e.email ? '<a href="mailto:' + esc(e.email) + '">' + esc(e.email) + '</a>' : '') + '</div></div></article></div>';
    });
    var cauda = '<section class="cb">' + BG + '<div class="cb-foot"><img src="' + IMG('logo-idd-white.png') + '" alt=""><div class="cv-ey">Catálogo · ' + ano + '</div><p class="cb-t">Indústria de Defesa <b>portuguesa</b></p>' +
      '<div class="cb-l"><a href="https://www.iddportugal.pt">www.iddportugal.pt</a><a href="mailto:geral@iddportugal.pt">geral@iddportugal.pt</a></div>' +
      '<p class="cb-n">Informação disponibilizada pelas entidades e compilada pela idD Portugal Defence · ' + hoje() + '</p></div></section>';
    var box = document.getElementById('pde-print'); if (!box) { box = document.createElement('div'); box.id = 'pde-print'; document.body.appendChild(box); }
    var queroIx = OPT.idx && L.length > 1;
    box.innerHTML = h + '<div data-ixslot></div><section class="cp-list">' + itens.join('') + '</section>' + cauda;
    box.style.cssText = 'display:block;position:absolute;left:-30000px;top:0;width:180mm;visibility:hidden'; void box.offsetHeight;
    var fontes = document.fonts ? Promise.all(['300', '400', '500', '600', '700', '800'].map(function (w) { return document.fonts.load(w + ' 12px Montserrat').catch(function () {}); })).then(function () { return document.fonts.ready; }) : null;
    var imgs = Array.prototype.slice.call(box.querySelectorAll('img')), bgs = [];
    Array.prototype.forEach.call(box.querySelectorAll('[style*="background-image"]'), function (el) { var m = el.getAttribute('style').match(/url\('([^']+)'\)/); if (m) bgs.push(m[1]); });
    var espera = imgs.map(function (im) { return im.complete ? 1 : new Promise(function (r) { im.onload = im.onerror = r; }); }).concat(bgs.map(function (u) { return new Promise(function (r) { var i2 = new Image(); i2.onload = i2.onerror = r; i2.src = u; }); }));
    var ov = document.getElementById('pde-prep'); if (!ov) { ov = document.createElement('div'); ov.id = 'pde-prep'; ov.setAttribute('role', 'status'); ov.style.cssText = 'position:fixed;inset:0;z-index:100002;display:flex;align-items:center;justify-content:center;background:rgba(20,48,30,.55);font:600 15px Montserrat,Arial,sans-serif;color:#1d4229'; document.body.appendChild(ov); }
    var tot = espera.length, feitos = 0, pinta = function () { ov.innerHTML = '<div style="background:#fff;border-radius:10px;padding:26px 34px;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25);min-width:260px">A preparar o catálogo…<div style="margin-top:12px;height:6px;border-radius:3px;background:#e6ece7;overflow:hidden"><i style="display:block;height:100%;width:' + Math.round(100 * feitos / Math.max(tot, 1)) + '%;background:#8cc63f;transition:width .2s"></i></div><small style="display:block;margin-top:10px;font-weight:500;font-size:12px;color:#6b7a70">' + L.length + (L.length === 1 ? ' entidade' : ' entidades') + '</small></div>'; };
    ov.style.display = 'flex'; pinta();
    espera = espera.map(function (x) { return Promise.resolve(x).then(function () { feitos++; pinta(); }); });
    var limite = new Promise(function (r) { setTimeout(r, 12000); });
    Promise.all([rodape(), fontes, Promise.race([Promise.all(espera), limite])]).then(function (res) {
      ov.style.display = 'none';
      paginar(box, IX, queroIx, (OPT.num ? 1 : 0) + (OPT.grp ? 1 : 0));
      var lg = res[0], st = document.getElementById('pde-print-st');
      if (!st) { st = document.createElement('style'); st.id = 'pde-print-st'; document.head.appendChild(st); }
      var WK = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || (/Safari/.test(navigator.userAgent) && !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Android/.test(navigator.userAgent));
      box.classList.toggle('wk', WK);
      st.textContent = WK ? '@page{size:A4;margin:0}' : '@page{size:A4;margin:16mm 15mm 18mm;' + (lg ? '@bottom-left{content:url("' + lg + '");vertical-align:middle}' : '') + '@bottom-center{content:"Indústria de Defesa portuguesa · catálogo idD · ' + hoje() + '";font:500 6.5pt Montserrat,Arial,sans-serif;color:#8a978d;vertical-align:middle}@bottom-right{content:counter(page);font:600 8pt Montserrat,Arial,sans-serif;color:#5d6b61;vertical-align:middle}}@page pecdk{margin:0;@bottom-left{content:none}@bottom-center{content:none}@bottom-right{content:none}}' + ['cover', 'back', 'dark'].map(function (n) { return '@page ' + n + '{size:A4;margin:0;@bottom-left{content:none}@bottom-center{content:none}@bottom-right{content:none}}'; }).join('');
      if (lg) { var pre = new Image(); pre.className = 'pec-pre'; pre.src = lg; box.insertBefore(pre, box.firstChild); }
      document.body.classList.add('pde-printing');
      var tit = document.title; document.title = 'Indústria de Defesa · catálogo idD · ' + new Date().toISOString().slice(0, 10);
      var fim = function () { document.body.classList.remove('pde-printing'); document.title = tit; window.removeEventListener('afterprint', fim); };
      window.addEventListener('afterprint', fim);
      setTimeout(function () { window.print(); }, 250);
    });
  }
  function paginar(box, IX, queroIx, extra) {
    var MM = 96 / 25.4, H = (297 - 16 - 18) * MM * 0.95 - 16;
    box.style.cssText = 'display:block;position:absolute;left:-30000px;top:0;width:180mm;visibility:hidden';
    var alt = function (el) { var c = getComputedStyle(el); return el.getBoundingClientRect().height + parseFloat(c.marginTop) + parseFloat(c.marginBottom); };
    var us = Array.prototype.slice.call(box.querySelectorAll('.cp-list > .fx-u')), pag = [], cur = 0, p = 0;
    var hs = us.map(alt);
    us.forEach(function (u, i) {
      var h = hs[i];
      if (cur > 0 && cur + h > H) { p++; cur = 0; u.classList.add('pg-br'); }
      if (h > H) { p += Math.floor(h / H); cur = h % H; } else cur += h;
      pag[i] = p;
    });
    var slot = box.querySelector('[data-ixslot]');
    if (!queroIx) { slot.remove(); box.style.cssText = ''; return; }
    var item = function (x, n) {
      return (x.nova ? '<div class="ix-l"><span>' + x.letra + (x.cont ? ' <small>(cont.)</small>' : '') + '</span></div>' : '') + '<a class="ix-r" href="#fx-' + x.e.id + '"><span class="ix-n"><b>' + esc(x.e.nome) + '</b><small>' + esc([x.loc, x.doms].filter(Boolean).join(' · ')) + '</small></span><i></i><em>' + (n == null ? '000' : n) + '</em></a>';
    };
    var cab = '<header class="ix-hd"><span class="ix-ey">Índice</span><h2>Entidades <b>neste catálogo</b></h2><p>' + IX.length + ' entidades por ordem alfabética, com o número da página de cada ficha.</p></header>';
    var RL = 7, RR = 8.6, HP = 259, pgs = [[[]]], col = 0, c = 0, cap = HP - 34;
    IX.forEach(function (x, i) {
      var h = (x.nova ? RL : 0) + RR;
      if (c > 0 && c + h > cap) { c = 0; if (col === 0) col = 1; else { pgs.push([[]]); col = 0; cap = HP - 11; } if (!pgs[pgs.length - 1][col]) pgs[pgs.length - 1][col] = []; }
      if (c === 0 && !x.nova) { x = IX[i] = Object.assign({}, x, { nova: true, cont: true }); h += RL; }
      pgs[pgs.length - 1][col].push(i); c += h;
    });
    var ini = 1 + extra + pgs.length + 1;
    slot.innerHTML = pgs.map(function (pg, k) {
      return '<section class="ix-pg">' + (k === 0 ? cab : '<header class="ix-hd ix-hd2"><span class="ix-ey">Índice · continuação</span></header>') + '<div class="ix-cols">' +
        [0, 1].map(function (ci) { return '<div class="ix-col">' + (pg[ci] || []).map(function (i) { return item(IX[i], ini + pag[i]); }).join('') + '</div>'; }).join('') + '</div></section>';
    }).join('');
    box.style.cssText = '';
  }
  var HIST = false;
  function fechar(doHist) { $('[data-dlg]').hidden = true; document.documentElement.classList.remove('pde-lock'); if (HIST && doHist !== false) { HIST = false; try { history.back(); } catch (er) {} } }
  window.addEventListener('popstate', function () { if (HIST) { HIST = false; if (!$('[data-dlg]').hidden) fechar(false); } });

  mount.addEventListener('click', function (ev) {
    var t = ev.target;
    var d = t.closest('[data-dom]'); if (d) { var id = d.getAttribute('data-dom'), i = S.dom.indexOf(id); if (i > -1) S.dom.splice(i, 1); else S.dom.push(id); S.lim = 0; render(); return; }
    var tp = t.closest('[data-tipo]'); if (tp) { var tv = tp.getAttribute('data-tipo'); S.tipo = S.tipo === tv ? '' : tv; if (S.tipo && S.tipo !== 'empresa') S.set = []; S.lim = 0; render(); return; }
    if (t.closest('[data-untipo]')) { S.tipo = ''; S.lim = 0; render(); return; }
    if (t.closest('[data-grp]')) { S.grp = !S.grp; S.lim = 0; render(); return; }
    if (t.closest('[data-lic]')) { S.lic = !S.lic; S.lim = 0; render(); return; }
    if (t.closest('[data-unlic]')) { S.lic = false; S.lim = 0; render(); return; }
    var st = t.closest('[data-set]'); if (st) { var sv = st.getAttribute('data-set'), si = S.set.indexOf(sv); if (si > -1) S.set.splice(si, 1); else S.set.push(sv); S.lim = 0; render(); return; }
    if (t.closest('[data-setall]')) { S.setAll = !S.setAll; renderSets(); return; }
    if (t.closest('[data-setclr]')) { S.set = []; S.lim = 0; render(); return; }
    var us = t.closest('[data-unset]'); if (us) { S.set = S.set.filter(function (x) { return x !== us.getAttribute('data-unset'); }); S.lim = 0; render(); return; }
    var u = t.closest('[data-undom]'); if (u) { S.dom = S.dom.filter(function (x) { return x !== u.getAttribute('data-undom'); }); render(); return; }
    var di = t.closest('[data-dist]'); if (di) { var k = di.getAttribute('data-dist'); S.dist = k && S.dist !== k ? k : null; S.lim = 0; fixo(t, render); return; }
    if (t.closest('[data-ungrp]')) { S.grp = false; S.lim = 0; render(); try { history.replaceState(null, '', location.pathname + location.hash); } catch (x) {} return; }
    if (t.closest('[data-clear]')) { S.grp = false; S.lic = false; S.tipo = ''; S.dom = []; S.set = []; S.dist = null; S.q = ''; $('[data-q]').value = ''; render(); return; }
    var pk = t.closest('[data-pick]'); if (pk) { var pid = pk.getAttribute('data-pick'); if (SEL[pid]) delete SEL[pid]; else SEL[pid] = 1; guarda(); render(); return; }
    if (t.closest('[data-pickall]')) { filtradas().forEach(function (x) { SEL[x.id] = 1; }); guarda(); render(); return; }
    if (t.closest('[data-selclear]')) { SEL = {}; S.soSel = false; guarda(); render(); return; }
    if (t.closest('[data-selview]')) { S.soSel = !S.soSel; render(); return; }
    if (t.closest('[data-more]')) { S.lim = (S.lim || PASSO) + PASSO; render(); return; }
    if (t.closest('[data-pdf]')) { abreOpcoes(); return; }
    if (t.closest('[data-oclose]')) { $('[data-opts]').hidden = true; document.documentElement.classList.remove('pde-lock'); return; }
    if (t.closest('[data-go]')) { Array.prototype.forEach.call(mount.querySelectorAll('[data-o]'), function (c) { OPT[c.getAttribute('data-o')] = c.checked; }); try { localStorage.setItem(OK, JSON.stringify(OPT)); } catch (er) {} $('[data-opts]').hidden = true; document.documentElement.classList.remove('pde-lock'); catalogo(); return; }
    var e = t.closest('[data-ent]'); if (e) { abrir(e.getAttribute('data-ent')); return; }
    if (t.closest('[data-close]')) fechar();
  });
  mount.addEventListener('keydown', function (ev) { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.closest('.pde-pin')) { ev.preventDefault(); ev.target.closest('.pde-pin').dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
  document.addEventListener('keydown', function (ev) { if (ev.key !== 'Escape') return; if (!$('[data-dlg]').hidden) fechar(); if (!$('[data-opts]').hidden) { $('[data-opts]').hidden = true; document.documentElement.classList.remove('pde-lock'); } });
  var tq; $('[data-q]').addEventListener('input', function (ev) { clearTimeout(tq); var v = ev.target.value; tq = setTimeout(function () { S.q = v; S.lim = 0; render(); }, 160); });

  var dq = new URLSearchParams(location.search).get('dominio');
  S.grp = new URLSearchParams(location.search).has('grupo') || /^#grupo$/.test(location.hash);
  S.lic = new URLSearchParams(location.search).has('licenciadas');
  var pImg = window.PDE_IMG ? Promise.resolve(window.PDE_IMG) : fetch(BASE + 'dados/imagens.js', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) { var i = t.indexOf('{'), k = t.lastIndexOf('}'); return i > -1 ? JSON.parse(t.slice(i, k + 1)) : {}; }).catch(function () { return {}; });
  var pDados = window.PDE_DADOS ? Promise.resolve(window.PDE_DADOS) : fetch(BASE + 'dados/' + FICH, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); });
  Promise.all([pDados, pImg]).then(function (res) {
    var j = res[0], IM = res[1] || {};
    (j.lista || []).forEach(function (e) { var x = IM[e.id]; if (!x) return; if (!e.logo && x.l) e.logo = x.l; if (!e.foto && x.c) e.foto = x.c; });
    if (SEMDOM) (j.lista || []).forEach(function (e) { e.dominios = []; });
    TEMT = (j.lista || []).some(function (e) { return e.tipo; });
    S.lista = (j.lista || []).sort(function (a, b) { return a.curto.localeCompare(b.curto, 'pt'); });
    var kn = document.querySelector('.pde-hd-k div'); if (kn && kn.querySelector('b')) { kn.querySelector('b').textContent = S.lista.length.toLocaleString('pt-PT'); var ks = kn.querySelector('small'); if (ks) ks.textContent = 'da indústria de Defesa, nesta página'; }
    if (dq) DOMS.forEach(function (d) { if (d.id === dq || norm(d.nome) === norm(dq)) S.dom = [d.id]; });
    render();
    var vq = new URLSearchParams(location.search).get('ver');
    if (vq) { var ve = S.lista.filter(function (e) { return String(e.id) === vq || norm(e.curto) === norm(vq); })[0]; if (ve) abrir(ve.id); }
  }).catch(function () { $('[data-grid]').innerHTML = '<div class="pde-empty"><b>Não foi possível carregar as entidades.</b><span>Tente novamente dentro de alguns minutos.</span></div>'; });
})();
