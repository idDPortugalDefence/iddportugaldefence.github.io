// Controlo da captura: verifica se a recolha continua a conseguir ler a informação
// que aparece nas páginas de origem (DR, NSPA, NATO, UE e NCIA).
// Quando deteta um problema que se repete, o passo "Alerta" do workflow falha e o
// GitHub envia um e-mail à conta. O mesmo problema só volta a gerar alerta 24 horas depois.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dados = path.join(raiz, 'dados');
const agora = new Date();
const horas = (iso) => (agora - new Date(iso)) / 36e5;
const ler = (f) => { try { return JSON.parse(fs.readFileSync(path.join(dados, f), 'utf8')); } catch (e) { return null; } };
const pc = (a, b) => (b ? Math.round((a / b) * 100) : 0);

let run = {};
try { run = JSON.parse(fs.readFileSync(path.join(raiz, 'recolha-execucao.json'), 'utf8')); } catch (e) {}
const exec = run.execucao || {}, cap = run.captura || {};
const anterior = ler('estado-recolha.json') || {};
const historico = anterior.historico || {};

const problemas = [];
const add = (fonte, tipo, texto) => problemas.push({ chave: fonte + ':' + tipo, fonte, texto });

// 1) A recolha conseguiu ler a página de origem?
for (const [nome, e] of Object.entries(exec)) if (!e.ok) add(nome, 'erro', `${nome}: não foi possível ler a página de origem (${e.erro}). O site continua a mostrar a recolha anterior.`);

// 2) O que a página de origem mostra vs o que conseguimos ler
const c = cap;
if (c['Diário da República']) {
  const d = c['Diário da República'];
  if (d.naOrigem > 0 && d.lidas === 0) add('Diário da República', 'formato', `Diário da República: o RSS tem ${d.naOrigem} anúncios mas não foi possível ler nenhum. O formato do RSS mudou.`);
  else if (d.naOrigem > 5 && d.lidas < d.naOrigem * 0.8) add('Diário da República', 'parcial', `Diário da República: só foi possível ler ${d.lidas} de ${d.naOrigem} anúncios do RSS (${pc(d.lidas, d.naOrigem)}%).`);
  if (d.detalheFalhou >= 1 && d.detalheFalhou >= d.defesa / 2) add('Diário da República', 'detalhe', `Diário da República: não foi possível abrir o detalhe de ${d.detalheFalhou} de ${d.defesa} anúncios da Defesa. A página de detalhe do DR pode ter mudado.`);
}
for (const [nome, lim] of [['NATO', '50 páginas de 200'], ['UE', '30 páginas de 100'], ['UE concursos', '40 páginas de 100']])
  if (c[nome] && c[nome].limiteAtingido) add(nome, 'limite', `${nome}: a origem tem mais resultados do que o limite da recolha (${lim}) e pode haver oportunidades por ler. É preciso aumentar o limite no recolher.mjs.`);
if (c['NSPA']) {
  const d = c['NSPA'];
  if (d.limiteAtingido) add('NSPA', 'limite', `NSPA: a recolha chegou ao limite de ${d.paginas} páginas e pode haver oportunidades em aberto por ler. É preciso aumentar o limite no recolher.mjs.`);
  if (d.naOrigem === 0) add('NSPA', 'formato', 'NSPA: a página de oportunidades não devolveu nenhuma linha. O formato da página pode ter mudado.');
  else {
    if (d.malformadas > d.naOrigem * 0.2) add('NSPA', 'colunas', `NSPA: ${d.malformadas} de ${d.naOrigem} linhas têm colunas diferentes do esperado. A tabela da página mudou.`);
    if (d.lidas > 10 && d.semTitulo > d.lidas * 0.1) add('NSPA', 'titulos', `NSPA: ${d.semTitulo} de ${d.lidas} oportunidades sem título.`);
    if (d.lidas > 10 && d.semPrazo > d.lidas * 0.3) add('NSPA', 'prazos', `NSPA: ${d.semPrazo} de ${d.lidas} oportunidades sem prazo legível. O formato das datas pode ter mudado.`);
  }
}
if (c['NATO']) {
  const d = c['NATO'];
  if (d.naOrigem > 0 && d.lidas === 0) add('NATO', 'formato', `NATO: a página devolveu ${d.naOrigem} registos mas não foi possível ler nenhum. O formato mudou.`);
  else if (d.naOrigem > 10 && d.lidas < d.naOrigem * 0.8) add('NATO', 'parcial', `NATO: só foi possível ler ${d.lidas} de ${d.naOrigem} registos (${pc(d.lidas, d.naOrigem)}%).`);
}
if (c['UE']) {
  const d = c['UE'];
  if (d.fed > 0 && d.lidas < d.fed * 0.8) add('UE', 'parcial', `UE (FED/EDIP): só foi possível ler ${d.lidas} de ${d.fed} concursos do portal (${pc(d.lidas, d.fed)}%).`);
}
if (c['UE concursos']) {
  const d = c['UE concursos'];
  if (d.naOrigem > 20 && d.semEntidade > d.naOrigem * 0.3) add('UE concursos', 'entidade', `UE concursos: ${d.semEntidade} de ${d.naOrigem} concursos sem entidade compradora. O campo mudou e o filtro de defesa deixa de funcionar.`);
  if (d.naOrigem > 20 && d.semTitulo > d.naOrigem * 0.1) add('UE concursos', 'titulos', `UE concursos: ${d.semTitulo} de ${d.naOrigem} concursos sem título.`);
}

// 3) Qualidade do que fica no site, quedas bruscas e atualização
const FONTES = [
  ['Diário da República', 'oportunidades.json', 6, 0.9],
  ['NSPA', 'nspa.json', 6, 0.7],
  ['NATO', 'nato.json', 6, 0.8],
  ['UE', 'ue.json', 6, 0.8],
  ['UE concursos', 'ue-concursos.json', 6, 0],
  ['NCIA', 'ncia.json', 12, 0.8]
];
const resumo = {};
const novoHist = {};
for (const [nome, ficheiro, maxHoras, minPrazo] of FONTES) {
  const j = ler(ficheiro);
  const L = j && Array.isArray(j.lista) ? j.lista : [];
  const n = L.length;
  const semTitulo = L.filter((o) => !o.titulo).length, semLink = L.filter((o) => !o.link).length;
  const comPrazo = L.filter((o) => o.prazo || o.semPrazo || o.prazoFBO).length;
  if (n >= 5 && semTitulo > n * 0.1) add(nome, 'q-titulo', `${nome}: ${semTitulo} de ${n} oportunidades no site sem título.`);
  if (n >= 5 && semLink > n * 0.1) add(nome, 'q-link', `${nome}: ${semLink} de ${n} oportunidades no site sem link para a origem.`);
  if (n >= 5 && minPrazo && comPrazo < n * minPrazo) add(nome, 'q-prazo', `${nome}: só ${comPrazo} de ${n} oportunidades têm prazo (${pc(comPrazo, n)}%). O formato das datas pode ter mudado.`);
  const h = (historico[nome] || []).slice(-72);
  const med = h.length >= 6 ? h.slice().sort((a, b) => a - b)[Math.floor(h.length / 2)] : null;
  if (med !== null && med >= 8 && n < med * 0.5) add(nome, 'queda', `${nome}: o número de oportunidades caiu de cerca de ${med} para ${n}. Pode ser uma mudança na página de origem.`);
  if (j && j.gerado && horas(j.gerado) > maxHoras) add(nome, 'antigo', nome === 'NCIA'
    ? `NCIA: não é atualizada há ${Math.round(horas(j.gerado))} horas. O computador pode estar desligado ou a tarefa agendada parou.`
    : `${nome}: não é atualizada há ${Math.round(horas(j.gerado))} horas.`);
  if (!j) add(nome, 'ficheiro', `${nome}: o ficheiro ${ficheiro} não existe ou está estragado.`);
  novoHist[nome] = h.concat([n]).slice(-72);
  resumo[nome] = { oportunidades: n, atualizado: (j && j.gerado) || null, captura: cap[nome] || null };
}
for (const nome of Object.keys(resumo)) resumo[nome].ok = !problemas.some((p) => p.fonte === nome);

// 4) Alerta: só à segunda verificação seguida com o mesmo problema; repete 24 h depois
const avisados = anterior.avisados || {}, seguidosAnt = anterior.seguidos || {};
const avisos = {}, seguidos = {}, paraAlertar = [];
for (const p of problemas) {
  seguidos[p.chave] = (seguidosAnt[p.chave] || 0) + 1;
  if (seguidos[p.chave] < 2) continue;
  // Se a fonte não se consegue ler, o aviso "não é atualizada há X horas" é a mesma falha: não gera um segundo alerta.
  if (p.chave === p.fonte + ':antigo' && problemas.some((x) => x.chave === p.fonte + ':erro')) continue;
  const ultimo = avisados[p.chave];
  if (!ultimo || horas(ultimo) >= 24) { avisos[p.chave] = agora.toISOString(); paraAlertar.push(p); }
  else avisos[p.chave] = ultimo;
}
const resolvidos = [...new Set(Object.keys(avisados).filter((k) => !problemas.some((p) => p.chave === k)).map((k) => k.split(':')[0]))];

// 5) Aviso no site: fontes que não se conseguem ler. Em manutenção avisa logo; outros erros só à segunda recolha seguida.
for (const [nome, e] of Object.entries(exec)) {
  if (e.ok || !resumo[nome]) continue;
  const manutencao = /manuten/i.test(e.erro || '');
  if (manutencao || seguidos[nome + ':erro'] >= 2) resumo[nome].indisponivel = manutencao ? 'manutencao' : 'erro';
}

fs.writeFileSync(path.join(dados, 'estado-recolha.json'), JSON.stringify({
  verificado: agora.toISOString(), tudoBem: problemas.length === 0, problemas: problemas.map((p) => p.texto),
  fontes: resumo, historico: novoHist, seguidos, avisados: avisos
}, null, 1));

const linhas = [problemas.length ? '## ⚠️ Problemas na captura das oportunidades' : '## ✅ Captura das oportunidades sem problemas', ''];
linhas.push('| Fonte | No site | Na origem → lidas | Atualizado |', '|---|---|---|---|');
for (const [nome, f] of Object.entries(resumo)) {
  const cp = f.captura;
  const orig = cp ? (cp.naOrigem != null ? `${cp.naOrigem} → ${cp.lidas != null ? cp.lidas : '—'}` : cp.fed != null ? `${cp.fed} → ${cp.lidas}` : '—') : '—';
  linhas.push(`| ${f.ok ? '✅' : '⚠️'} ${nome} | ${f.oportunidades} | ${orig} | ${f.atualizado ? f.atualizado.replace('T', ' ').slice(0, 16) + ' UTC' : '—'} |`);
}
if (problemas.length) { linhas.push(''); problemas.forEach((p) => linhas.push(`- ${p.texto}`)); }
if (resolvidos.length) linhas.push('', 'Resolvido desde o último aviso: ' + resolvidos.join(', '));
const txt = linhas.join('\n');
console.log(txt);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, txt + '\n');
if (paraAlertar.length) {
  fs.writeFileSync(path.join(raiz, 'recolha-alerta.txt'), paraAlertar.map((p) => p.texto).join('\n'));
  paraAlertar.forEach((p) => console.log(`::error title=Captura das oportunidades::${p.texto}`));
}
