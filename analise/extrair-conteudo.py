"""Extrai do edital (texto de `pdftotext -layout`) o conteúdo programático do cargo 26 e gera conteudo.json.
Uso: python3 -I analise/extrair-conteudo.py <edital.txt> analise/conteudo.json"""
import re, sys, json
BLOCOS = [  # id, cabeçalho do item no edital
    ('portugues_basico', '22.2.2.1 '), ('df_legislacao', '22.2.2.2 '), ('normas_carreira', '22.2.2.3 '),
    ('educacao_especial', '22.2.3.1.1 '), ('equidade', '22.2.3.1.2 '),
    ('fundamentos_legais', '22.2.4.1.1 '), ('praticas_pedagogicas', '22.2.4.1.2 '),
    ('portugues_cargo', '22.2.4.3.26 '),
]
linhas = open(sys.argv[1], encoding='utf-8').read().split('\n')
ini = next(i for i, l in enumerate(linhas) if l.startswith('22. DOS OBJETOS'))
fim = next(i for i, l in enumerate(linhas) if i > ini and l.strip() == 'ANEXO I')
linhas = [l.strip() for l in linhas[ini:fim] if l.strip() and not re.fullmatch(r'\s*\d{1,3}\s*', l)]

def bloco(cab):
    i = next(k for k, l in enumerate(linhas) if l.startswith(cab))
    j = next((k for k in range(i + 1, len(linhas)) if re.match(r'22(\.\d+){2,}\s', linhas[k])), len(linhas))
    txt = ''
    for l in linhas[i:j]:
        txt += l if (not txt or re.search(r'\w-$', txt)) else ' ' + l
    txt = re.sub(r'\s+', ' ', txt)
    return txt[re.search(r':\s*(?=1 )', txt).end():]

def topicos(txt):
    """Percorre a numeração em sequência: o próximo item é o 1º filho, o irmão seguinte ou o irmão seguinte de um ancestral."""
    marcas, atual, pos = [], [], 0
    while True:
        cands = [atual + [1]] + [atual[:k] + [atual[k] + 1] for k in range(len(atual) - 1, -1, -1)]
        achados = []
        for c in cands:
            n = '.'.join(map(str, c))
            m = re.compile(r'(?:^|(?<=[.;:] ))' + re.escape(n) + r' (?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])').search(txt, pos)
            if m: achados.append((m.start(), m.end(), c))
        if not achados: break
        s, e, c = min(achados)
        marcas.append((s, e, c)); atual, pos = c, e
    out = []
    for k, (s, e, c) in enumerate(marcas):
        t = txt[e:(marcas[k + 1][0] if k + 1 < len(marcas) else len(txt))].strip().rstrip(':').strip()
        out.append({'num': '.'.join(map(str, c)), 'nivel': len(c), 'texto': t})
    return out

res = {i: topicos(bloco(c)) for i, c in BLOCOS}
json.dump(res, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for i, t in res.items():
    print(i, len(t), 'tópicos,', sum(1 for x in t if x['nivel'] == 1), 'principais; maior texto', max(len(x['texto']) for x in t))
