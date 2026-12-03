"""Proposta automática de domínios e setores (modelo novo) para as 473 entidades.
Lê dados/entidades.json e escreve dados/entidades-v2.json. Só para teste e revisão pelos colegas."""
import json, re, sys, unicodedata, collections

SRC, DST = sys.argv[1], sys.argv[2]

SETORES = [
    'Sistemas não tripulados e robótica',
    'Comando, controlo e comunicações',
    'Sensores, vigilância e reconhecimento (ISR)',
    'Eletrónica e sistemas embebidos',
    'Software e sistemas de informação',
    'Inteligência artificial e dados',
    'Simulação, treino e formação',
    'Armamento, munições e explosivos',
    'Proteção e equipamento do combatente',
    'Plataformas e veículos',
    'Manutenção, reparação e modernização',
    'Metalomecânica e fabrico',
    'Materiais avançados e compósitos',
    'Energia e propulsão',
    'Infraestruturas e engenharia civil',
    'Logística, abastecimento e alimentação',
    'Saúde, NBQR e fator humano',
    'Ambiente e desmilitarização',
    'Engenharia, consultoria e certificação',
]
S = {i + 1: n for i, n in enumerate(SETORES)}

def norm(s):
    s = unicodedata.normalize('NFD', s or '').encode('ascii', 'ignore').decode().lower()
    return ' ' + re.sub(r'\s+', ' ', s) + ' '

# setores antigos -> setores novos (ligação direta)
VELHO = {
    'Drones': [1], 'C4i': [2], 'Software': [5], 'Armamento': [8], 'Materiais energéticos': [8],
    'Têxtil & Vestuário & Calçado & EPI': [9], 'Veículos': [10], 'Metalomecânica & Processos Produtivos': [12],
    'Materiais': [13], 'Energia': [14], 'Construção & Engenharia Civil': [15], 'Logística': [16],
    'Alimentação': [16], 'Saúde & NBQR': [17], 'Ambiente': [18],
}
# setores antigos que passam a domínio
VELHO_DOM = {'Aeronáutica': 'aer', 'Naval': 'mar', 'Espaço': 'esp', 'Ciber': 'cib'}

# palavras-chave na descrição -> setor novo
K = {
    1: r'drone|\buav|\buas\b|\busv|\bugv|\bauv|\brov\b|nao tripulad|unmanned|robot|autonom',
    2: r'c4i|c4isr|\bc2\b|comando e control|command and control|comunicac|telecomunic|\bradio|satcom|rede[s]? tatica|tactical network|datalink|interoperab',
    3: r'sensor|radar|sonar|optronic|optoelectr|infravermelh|termograf|lidar|vigilancia|surveillance|reconhecimento|reconnaissance|\bisr\b|observacao da terra|earth observation|imagem de satelite|satelites? de observacao|anti-drone|antidrone|c-uav|c-uas|guerra eletronica|guerra electronica|electronic warfare|detecao|detecc',
    4: r'eletronic|electronic|\bpcb|embebid|embedded|hardware|microeletron|semicondut|placas? de circuito|fpga|eletronica de potencia',
    5: r'software|aplicac(ao|oes) informatic|plataforma digital|sistemas de informac|tecnologias de informac|\bti\b|\bit\b|\berp\b|cloud|desenvolvimento web|transformacao digital|digitaliza',
    6: r'inteligencia artificial|\bia\b|\bai\b|machine learning|aprendizagem automatica|deep learning|big data|ciencia de dados|data science|analise de dados|data analytics|visao computacional|computer vision|quantic|quantum',
    7: r'simula|simulador|\btreino|training|realidade virtual|realidade aumentada|\bvr\b|serious game|\bformacao|\bcursos|\bensino|academia',
    8: r'armament|\barmas?\b|\bmunic|explosiv|pirotecn|energetic|propelente|polvora|balistica terminal|misse|missil|weapon|ammunition',
    9: r'colete|balistic|blindagem pessoal|\bepi\b|equipamento de protecao individual|fardament|uniforme|vestuario|calcado|textil|capacete|mochila|equipamento do combatente|protecao individual',
    10: r'veicul|viatura|vehicle|blindad|construcao naval|estaleiro|shipyard|navio|embarcac|lancha|aeronave|aviao|helicoptero|plataforma(s)? (naval|terrestre|aerea)|integracao de plataformas|carrocari',
    11: r'manutenc|reparac|\bmro\b|moderniza|overhaul|retrofit|revisao geral|sustentacao|apoio logistico integrado|\bils\b|ciclo de vida',
    12: r'metalomecan|maquinac|maquinag|\bcnc\b|fundic|soldad|estampag|torneament|fresagem|caldeirar|serralhar|fabrico de componentes|componentes mecanic|processos produtivos|moldes|injecao de plastic',
    13: r'compositos?|composite|ceramic|polimer|revestiment|coating|nanomateria|materiais avancados|fibra de carbono|carbon fibre|ligas? metalic',
    14: r'energia|energy|bateria|battery|propuls|motor(es)?\b|hidrogenio|hydrogen|fotovolta|solar|geradores?|armazenamento de energia',
    15: r'construcao civil|engenharia civil|infraestrutura|obras|edificios|edificacao|instalacoes militares|empreitada',
    16: r'logistic|transporte|armazenagem|armazem|abastecimento|supply chain|cadeia de abastecimento|aliment|catering|racoes|distribuicao',
    17: r'saude|medic|hospital|farmac|biotecnolog|nbqr|cbrn|nrbq|quimic|biologic|radiologic|descontamin|fator humano|human factors|ergonom|desempenho humano',
    18: r'ambient|residuo|reciclag|desmilitariz|sustentab|descarboniz|tratamento de aguas|purificacao de agua',
    19: r'consultor|engenharia de sistemas|projeto de engenharia|engineering services|servicos de engenharia|certificac|qualidade|auditoria|ensaios|testes e ensaios|metrologia|normaliza|gestao de projetos|assessoria',
}
# domínios por palavras-chave
D = {
    'mar': r'naval|maritim|marinha|navio|embarcac|estaleiro|shipyard|subaquat|submarin|underwater|oceano|portuar|sonar|\busv|\bauv|\brov\b|costeir|offshore',
    'aer': r'aeronaut|aeronave|aeroespacial|aerospace|aviao|aviacao|aviation|\baereo|aerea|helicoptero|\buav|drone|avionic|forca aerea|air force|aerodinam',
    'esp': r'(?<!aero)espaco|(?<!aero)espacial|satelit|satellite|(?<!aero)space|orbit|lancador|constelac|cubesat|observacao da terra|earth observation|ground segment|segmento terrestre',
    'ter': r'terrestre|viatura|veicul|blindad|exercito|army|combatente|soldado|infantaria|artilharia|\bugv|fardament|capacete|colete|\bmunic|armamento ligeiro',
    'cib': r'ciberseguranca|ciber-seguranca|cyber|ciberdefesa|ciberespaco|criptograf|encryption|seguranca da informacao|seguranca informatica|\bsoc\b|pentest|ameacas digitais|threat intelligence',
}
DOM_VELHO_SETOR = {'Drones': 'aer', 'Veículos': 'ter', 'Têxtil & Vestuário & Calçado & EPI': 'ter'}

def classificar(e):
    t = norm(' '.join([e.get('nome') or '', e.get('descricao') or '', e.get('resumo') or '']))
    velhos = e.get('setores') or []
    old = collections.Counter(); kw = collections.Counter()
    for v in velhos:
        for x in VELHO.get(v, []): old[x] += 1
        if v == 'Robótica & Automatização & Eletrónica':
            old[1 if re.search(r'robot|autonom|drone|nao tripulad', t) else 4] += 1
        if v == 'Inteligência Artificial & Realidade Aumentada':
            old[6] += 1
            if re.search(r'realidade (virtual|aumentada)|simula|\bvr\b', t): old[7] += 1
        if v == 'Formação & Consultoria':
            old[7 if re.search(r'\bformac|\btreino|training|\bcurso|\bensino', t) else 19] += 1
    for k, rx in K.items():
        m = re.findall(rx, t)
        if m: kw[k] = len(m)
    # entra o que a descrição refere; o registo antigo só serve para ordenar ou quando não há descrição
    cand = [k for k in kw] or [k for k in old]
    escolhidos = sorted(cand, key=lambda k: -(min(kw[k], 3) * 2 + old[k]))[:3]
    setores = [S[k] for k in escolhidos]

    doms = set()
    for d, rx in D.items():
        if re.search(rx, t): doms.add(d)
    for v in velhos:
        if v in VELHO_DOM: doms.add(VELHO_DOM[v])
        if v in DOM_VELHO_SETOR and not doms: doms.add(DOM_VELHO_SETOR[v])
    # cibersegurança só entra no domínio Ciberespaço se a descrição falar de segurança digital
    if 'cib' in doms and not re.search(D['cib'], t) and 'Ciber' not in velhos: doms.discard('cib')
    # drones navais não são do domínio Ar
    if 'aer' in doms and not re.search(r'aeronaut|aeronave|aeroespacial|aerospace|aviao|aviacao|aviation|\baereo|aerea|helicoptero|\buav|avionic|forca aerea|air force', t) and re.search(r'\busv|\bauv|naval|maritim|subaquat', t) and 'Aeronáutica' not in velhos:
        doms.discard('aer')
    # domínios antigos que não contrariam a descrição ficam (menos ciberespaço)
    for d in e.get('dominios') or []:
        if d != 'cib': doms.add(d)
    ordem = ['ter', 'mar', 'aer', 'esp', 'cib']
    return setores, [d for d in ordem if d in doms]

d = json.load(open(SRC))
import os
REVF = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'classificacao-revista.json')
REVJ = json.load(open(REVF)) if os.path.exists(REVF) else {}
REV = REVJ.get('lista', {})
TIPOS = REVJ.get('tipos', {})
TNOME = {'assoc': 'Associação ou cluster', 'ens': 'Ensino e investigação', 'pub': 'Entidade pública'}
out = []
for e in d['lista']:
    x = dict(e)
    x['setores'], x['dominios'] = classificar(e)
    r = REV.get(str(e['id']))
    if r:
        if 'setores' in r: x['setores'] = r['setores'][:3]
        x['dominios'] = [k for k in ['ter', 'mar', 'aer', 'esp', 'cib'] if k in r['dominios']]
    if not x['setores']: x['setores'] = ['Por classificar']
    x['tag'] = x['setores'][0]
    tp = TIPOS.get(str(e['id']))
    if tp:
        x['tipo'] = tp
        x['setores'] = []
        x['tag'] = TNOME[tp]
    out.append(x)
nd = {k: v for k, v in d.items() if k != 'lista'}
nd['nota'] = 'Modelo novo em teste: domínios e 19 setores propostos automaticamente a partir da descrição e dos setores antigos. Para revisão.'
nd['lista'] = out
json.dump(nd, open(DST, 'w'), ensure_ascii=False, separators=(',', ':'))

cs = collections.Counter(s for e in out for s in e['setores'])
cd = collections.Counter(x for e in out for x in e['dominios'])
print('entidades', len(out))
print('tipos', dict(collections.Counter(e.get('tipo', 'empresa') for e in out)), '| por classificar', sum(1 for e in out if e['setores'] == ['Por classificar']), '| sem domínio', sum(1 for e in out if not e['dominios']))
print('domínios', dict(cd))
for s in SETORES: print(f'{cs[s]:4d}  {s}')
