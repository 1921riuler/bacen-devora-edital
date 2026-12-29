"""Gera dados.js a partir de src/. Uso: python build.py"""
import csv, html, json, re, hashlib
from pathlib import Path

R = Path(__file__).parent
S = R / 'src'

DISC = [  # id, nome curto, pontos na prova, grupo
    ('d1', 'Dados, arquitetura e bancos', 10, 'E'), ('d2', 'Programação', 6, 'E'),
    ('d3', 'Engenharia de dados', 8, 'E'), ('d4', 'Estatística e econometria', 10, 'E'),
    ('d5', 'Análise, BI e visualização', 6, 'E'), ('d6', 'ML e IA', 8, 'E'),
    ('d7', 'Governança, LGPD e segurança', 6, 'E'), ('d8', 'Decisão e setor público', 6, 'E'),
    ('pt', 'Português', 10, 'G'), ('en', 'Inglês', 8, 'G'),
    ('rlm', 'Raciocínio lógico', 6, 'G'), ('leg', 'Legislação e ética', 6, 'G')]

def qid(s): return hashlib.md5(s.encode()).hexdigest()[:8]

# questões: tópico~enunciado~certa~4 erradas~explicação
Q = []
nl = lambda s: s.replace('\\n', '\n')
textos = {f.stem: f.read_text(encoding='utf-8').strip() for f in sorted((S / 'textos').glob('*.txt'))}
for d, *_ in DISC:
    for pasta in ('q', 'fgv'):
        for n, l in enumerate((S / pasta / f'{d}.txt').read_text(encoding='utf-8').splitlines(), 1):
            if not l.strip(): continue
            p = l.split('~')
            assert len(p) == 8, (pasta, d, n, len(p), l)
            assert len(set(p[2:7])) == 5, (pasta, d, n, 'alternativa repetida')
            t, _, tx = p[0].partition('@')
            q = {'id': qid(d + tx + p[1]), 'd': d, 't': t, 'q': nl(p[1]), 'o': p[2:7], 'x': p[7]}
            if tx: assert tx in textos, (d, n, tx); q['tx'] = tx
            if pasta == 'fgv': q['f'] = 1
            Q.append(q)

# diagnóstico (gabarito no fim do arquivo)
md = (S / 'diagnostico.md').read_text(encoding='utf-8')
corpo, gab = md.split('## Gabarito')
key = {int(n): l for n, l in re.findall(r'\b(\d+)([A-E])\b', gab.split('Comentário')[0])}
disc_de = lambda n: next(d for d, a in [('d1', 5), ('d2', 10), ('d3', 15), ('d4', 20), ('d5', 24), ('d6', 29),
                                        ('d7', 34), ('d8', 37), ('rlm', 38), ('leg', 39), ('pt', 40)] if n <= a)
for m in re.finditer(r'\*\*(\d+)\.\*\* (.+)\n(A\) .+)', corpo):
    n = int(m.group(1))
    ops = [o.strip() for o in re.split(r'(?:^|\s)[A-E]\) ', m.group(3))[1:]]
    c = ops.pop('ABCDE'.index(key[n]))
    Q.append({'id': 'dg%02d' % n, 'd': disc_de(n), 't': 'Diagnóstico',
              'q': m.group(2).replace('`', ''), 'o': [c] + ops, 'x': '', 'dg': n})
assert sum('dg' in q for q in Q) == 40

# comentários detalhados: número~por que a certa~4 sobre as erradas (mesma ordem)~como não errar
def linhas_coment(f):
    for l in f.read_text(encoding='utf-8').splitlines():
        if not l.strip(): continue
        p = l.split('~'); assert len(p) == 7, (f.name, p[0], len(p))
        yield int(p[0]), {'c': p[1], 'e': p[2:6], 'd': p[6]}
por_dg = {q['dg']: q for q in Q if 'dg' in q}
for f in sorted((S / 'coment').glob('*.txt')):
    if f.stem == 'diag':
        for n, k in linhas_coment(f): por_dg[n]['k'] = k
        continue
    pasta, d = f.stem.split('_')  # ex.: q_d1.txt, comentário da linha n de src/q/d1.txt
    ls = [l for l in (S / pasta / f'{d}.txt').read_text(encoding='utf-8').splitlines() if l.strip()]
    ids = {}
    for q in Q: ids[q['id']] = q
    for n, k in linhas_coment(f):
        p = ls[n - 1].split('~'); ids[qid(d + p[0].partition('@')[2] + p[1])]['k'] = k
n_lin = lambda f: sum(bool(l.strip()) for l in f.read_text(encoding='utf-8').splitlines())
for pasta in ('q', 'fgv'):
    for d, *_ in DISC:
        f = S / 'coment' / f'{pasta}_{d}.txt'
        nums = [n for n, _ in linhas_coment(f)]
        assert nums == list(range(1, n_lin(S / pasta / f'{d}.txt') + 1)), (f.name, len(nums), n_lin(S / pasta / f'{d}.txt'))
print('comentadas', sum('k' in q for q in Q), 'de', len(Q))
assert len({q['id'] for q in Q}) == len(Q)

# resumos: markdown simples -> HTML
def inline(s):
    s = html.escape(s, quote=False)
    cod = []  # trechos de código ficam fora das outras regras
    s = re.sub(r'`([^`]+)`', lambda m: cod.append(m[1]) or f'\x00{len(cod) - 1}\x00', s)
    s = re.sub(r'\[([^\]]+)\]\((https://[^)\s]+)\)', r'<a href="\2" target="_blank" rel="noopener">\1</a>', s)
    s = re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'(?<![\w*])\*([^*\n]+)\*(?![\w*])', r'<i>\1</i>', s)
    return re.sub(r'\x00(\d+)\x00', lambda m: f'<code>{cod[int(m[1])]}</code>', s)

def md2html(t):
    out, lst, tab = [], False, []
    def fecha():
        nonlocal lst, tab
        if lst: out.append('</ul>'); lst = False
        if tab:
            rows = [[inline(c.strip()) for c in r.strip('|').split('|')] for r in tab if not re.fullmatch(r'[|\-\s:]+', r)]
            out.append('<div class="tw"><table><tr>' + ''.join(f'<th>{c}</th>' for c in rows[0]) + '</tr>' +
                       ''.join('<tr>' + ''.join(f'<td>{c}</td>' for c in r) + '</tr>' for r in rows[1:]) + '</table></div>')
            tab = []
    linhas, i = t.splitlines(), 0
    while i < len(linhas):
        l = linhas[i]; i += 1
        s = l.strip()
        if s.startswith('```') or s.startswith('?? '):
            fim = '```' if s.startswith('```') else '??fim'
            j = next(k for k in range(i, len(linhas)) if linhas[k].strip() == fim)
            bloco, i = linhas[i:j], j + 1
            fecha()
            if fim == '```': out.append('<pre>' + html.escape('\n'.join(bloco), quote=False) + '</pre>')
            else: out.append(f'<div class="ex"><p>{inline(s[3:])}</p><details><summary>Ver solução</summary>{md2html(chr(10).join(bloco))}</details></div>')
            continue
        if s.startswith('|'):
            if lst: out.append('</ul>'); lst = False
            tab.append(s); continue
        if re.match(r'(-|\d+\.) ', s):
            if tab: fecha()
            if not lst: out.append('<ul>'); lst = True
            out.append('<li>' + inline(re.sub(r'^(-|\d+\.) ', '', s)) + '</li>'); continue
        fecha()
        h = re.match(r'(#{1,3}) (.*)', s)
        if h: out.append(f'<h{len(h[1]) + 1}>{inline(h[2])}</h{len(h[1]) + 1}>')
        elif s: out.append(f'<p>{inline(s)}</p>')
    fecha()
    return ''.join(out)

resumos, cards = [], []
for f in sorted((S / 'material').glob('*.md')):
    t = f.read_text(encoding='utf-8')
    titulo = t.splitlines()[0].lstrip('# ').strip()
    d = {'01': 'd1', '02': 'd2', '03': 'd3', '04': 'd4', '05': 'd5', '06': 'd6', '07': 'd7', '08': 'd8', '09': 'ger'}[f.name[:2]]
    resumos.append({'d': d, 't': titulo, 'h': md2html(t)})
    sec = titulo
    for l in t.splitlines():
        if l.startswith('##'): sec = l.lstrip('# ')
        m = re.match(r'- \*\*([^*]{2,60}?):?\*\*:?\s+(.{15,})$', l)
        if m: cards.append({'d': d, 'f': f'{m[1]} ({sec})', 'v': inline(m[2])})
        c = [x.strip() for x in l.strip().strip('|').split('|')] if l.startswith('|') else []
        if len(c) >= 2 and not re.fullmatch(r'[\-\s:]*', c[0]) and len(c[1]) > 8 and c[0] not in (
                'Tipo', 'Forma', 'NoSQL', 'Dimensão', 'Métrica', 'Modelo', 'Critério na incerteza', 'Problema'):
            cards.append({'d': d, 'f': f'{re.sub("[*]", "", c[0])} ({sec})', 'v': inline(' · '.join(c[1:]))})
for c in cards: c['id'] = 'c' + qid(c['f'] + c['v'])

# aulas completas
aulas = []
ordem = [x[0] for x in DISC]
for f in sorted((S / 'aulas').glob('*.md'), key=lambda f: (ordem.index(f.stem.split('_')[0]), f.stem)):
    t = f.read_text(encoding='utf-8')
    titulo, corpo_aula = t.split('\n', 1)
    aulas.append({'id': f.stem, 'd': f.stem.split('_')[0], 't': titulo.lstrip('# '), 'h': md2html(corpo_aula),
                  'min': max(1, round(len(corpo_aula.split()) / 130))})
print('aulas', len(aulas))

# liga cada questão ao trecho de aula que a explica
import math, collections
mapa = json.loads((S / 'mapa.json').read_text(encoding='utf-8'))
def termos(t): return set(re.findall(r'[a-zà-ú0-9_]{3,}', t.lower()))
secoes = {}
for f in (S / 'aulas').glob('*.md'):
    for bloco in re.split(r'(?m)^(?=## )', f.read_text(encoding='utf-8')):
        m = re.match(r'## (\d+)\. (.+)', bloco)
        if m: secoes[f.stem, int(m[1])] = termos(bloco)
freq = collections.Counter(w for s in secoes.values() for w in s)
for q in Q:
    if 'dg' in q:
        aula, sec = mapa['diag'][q['dg'] - 1].split(':'); cand = [(aula, int(sec))]
    else:
        n, ss = mapa['assuntos'][q['d']][q['t']].split(':'); cand = [(f"{q['d']}_{int(n):02d}", int(x)) for x in ss.split(',')]
    assert all(c in secoes for c in cand), (q['d'], q['t'], cand)
    alvo = termos(' '.join([q['q'], q['o'][0], q['x'], q.get('k', {}).get('c', '')]))
    q['a'], q['s'] = max(cand, key=lambda c: sum(math.log(len(secoes) / freq[w]) for w in alvo & secoes[c]))
print('ligadas a aulas', len(Q), '| aulas sem questão:', [a['id'] for a in aulas if not any(q['a'] == a['id'] for q in Q)])

# edital
topicos = []
atual = None
for l in (S / 'checklist.md').read_text(encoding='utf-8').splitlines():
    m = re.match(r'## (\S+?)\.? (.+)', l)
    if m: atual = m[1] if not m[1].isdigit() else 'd' + m[1]
    elif l.startswith('- [ ] '):
        x = l[6:].strip()
        topicos.append({'id': 't' + qid(atual + x), 'd': atual, 'x': x})

# cronograma
crono = []
with open(S / 'cronograma.csv', encoding='utf-8-sig') as f:
    for r in csv.DictReader(f, delimiter=';'):
        dia, m, a = r['data'].split('/')
        t = r['tarefa']
        t = t.replace('DIAGNOSTICO.md:', 'Diagnóstico (aba Treino):').replace('PROVAS_FGV.md', 'aba Provas FGV')
        t = t.replace('ERROS.md', 'seu caderno de erros').replace('Ler README.md e o edital; marcar CHECKLIST_EDITAL.md', 'Ler o edital e marcar a aba Edital')
        t = re.sub(r'\. Decidir sobre IMPUGNACAO[^·]*', '', t).replace('Baixar as provas de aba Provas FGV', 'Conhecer a aba Provas FGV')
        t = t.replace('INSCRIÇÃO na FGV + pedir certificado da Pós e declarações de experiência', 'Inscrição na FGV + separar documentos de títulos')
        crono.append({'d': f'{a}-{m}-{dia}', 's': int(r['semana']), 't': t, 'h': float(r['horas'].replace(',', '.'))})

# discursiva
disc_md = (S / 'discursiva.md').read_text(encoding='utf-8')
temas = re.findall(r'^\d+\. (.+)$', disc_md.split('## Temas para treinar')[1].split('## Grade')[0], re.M)
guia = md2html(disc_md.split('## Temas para treinar')[0] + '## Exemplo' + disc_md.split('## Exemplo')[1].split('Se quiser')[0])

provas = json.loads((S / 'provas.json').read_text(encoding='utf-8'))

dados = dict(aulas=aulas, textos=textos, disc=[{'id': a, 'n': b, 'p': c, 'g': g} for a, b, c, g in DISC], q=Q, resumos=resumos,
             cards=cards, topicos=topicos, crono=crono, temas=temas, guia=guia, provas=provas)
(R / 'dados.js').write_text('window.D=' + json.dumps(dados, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
print('questões', len(Q), '| cards', len(cards), '| tópicos', len(topicos), '| dias', len(crono), '| temas', len(temas))
for d, n, p, _ in DISC: print(f'  {d:4} {sum(q["d"] == d for q in Q):3} q, {sum(t["d"] == d for t in topicos):3} tópicos')
