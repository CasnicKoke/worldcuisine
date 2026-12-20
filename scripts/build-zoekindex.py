#!/usr/bin/env python3
"""Bouw afgeleide zoekgegevens uit gecontroleerde World Cuisine-bronnen.
Vanuit de repository: python3 scripts/build-zoekindex.py
Bewerk de bronbestanden/redactionele bron, niet het gegenereerde JSON.
"""
from pathlib import Path
import csv, json, re
ROOT=Path(__file__).resolve().parents[1]
KB=ROOT/'data/kennis'
def vals(block,prop):
    m=re.search(r'skos:'+prop+r'\s+("(?:\\.|[^"\\])*"@nl(?:\s*,\s*"(?:\\.|[^"\\])*"@nl)*)',block,re.S)
    return re.findall(r'"((?:\\.|[^"\\])*)"@nl',m.group(1)) if m else []
def refs(block,prop):
    m=re.search(r'skos:'+prop+r'\s+([^;]+?)(?:\s*;|\s*\.$)',block,re.S)
    return re.findall(r'(?:ing|cat|functie):[\w-]+',m.group(1)) if m else []
def short(uri):
    base='https://casnickoke.github.io/worldcuisine/id/'
    return uri.replace(base+'ingredient/','ing:').replace(base+'categorie/','cat:').replace(base+'functie/','functie:')
concepts={}
for b in (KB/'ingredienten-v82.ttl').read_text(encoding='utf-8').split('\n\n'):
    m=re.match(r'(ing|cat|functie):([\w-]+) a skos:Concept',b)
    if not m: continue
    id=':'.join(m.groups()); labels=vals(b,'prefLabel')
    if not labels: continue
    concepts[id]={'label':labels[0],'kind':'functie' if id.startswith('functie:') else 'ingrediënt','aliases':vals(b,'altLabel')+vals(b,'hiddenLabel'),'scope':' '.join(vals(b,'scopeNote')),'parents':refs(b,'broader'),'related':refs(b,'related')}
for k,c in list(concepts.items()):
    for r in c['related']:
        if r in concepts and k not in concepts[r]['related']: concepts[r]['related'].append(k)
gt=json.load(open(KB/'gerechtsoorten-v1.json',encoding='utf-8'))
for k,v in gt['concepten'].items(): concepts[k]={'label':v['label'],'kind':'gerechtsoort','aliases':[],'scope':v['scopeNote'],'parents':[],'related':[]}
concepts.update(json.load(open(KB/'regio-labels-v1.json',encoding='utf-8')))
index=json.load(open(ROOT/'data/recepten/index.json',encoding='utf-8'))['recepten']
rec={k:{'types':gt['recepten'].get(k,[]),'rows':[]} for k in index}
functions={v['label']:k for k,v in concepts.items() if v['kind']=='functie'}
for r in csv.DictReader(open(KB/'ingredienten-recepten-v82.csv',encoding='utf-8-sig'),delimiter=';'):
    k=r['receptId'];i=short(r['ingredientURI'])
    if k not in rec or i not in concepts: raise ValueError(f'Onbekende koppeling: {k} / {i}')
    fs=[x.strip() for x in r['functies'].split('|') if x.strip()]
    if any(f not in functions for f in fs): raise ValueError(f'Onbekende functie: {fs}')
    rec[k]['rows'].append({'i':i,'f':[functions[f] for f in fs],'text':r['origineleIngredientregel'],'part':r['onderdeel']})
for k, r in rec.items():
    if not r['rows'] or not r['types']: raise ValueError(f'Ontbrekende kennisindex voor {k}; eerst redactioneel koppelen.')
    if any(t not in concepts for t in r['types']): raise ValueError(f'Onbekende gerechtsoort: {k}')
    if any('reg:'+x not in concepts for x in index[k]['regios']): raise ValueError(f'Onbekende regio: {k}')
out=ROOT/'data/zoeken/index-v1.json';out.parent.mkdir(parents=True,exist_ok=True)
out.write_text(json.dumps({'schemaVersion':1,'sources':{'ingredients':'v82','dishTypes':'v1','regionLabels':'v1'},'concepts':concepts,'recipes':rec},ensure_ascii=False,separators=(',',':')),encoding='utf-8')
print(f'{len(rec)} recepten, {len(concepts)} concepten, {sum(len(r["rows"]) for r in rec.values())} bronregelkoppelingen')
