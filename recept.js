/* WorldCuisine — één herbruikbare receptpagina; inhoud komt uit JSON. */
'use strict';

const receptElement = document.getElementById('recept');
const paginaParameters = new URLSearchParams(window.location.search);
const receptSleutel = paginaParameters.get('id');
const terugRegio = paginaParameters.get('regio');
const terugUrl = terugRegio && /^[a-z0-9-]+$/i.test(terugRegio)
    ? `worldmap.html?regio=${encodeURIComponent(terugRegio)}`
    : 'worldmap.html';

document.querySelectorAll('a[href="worldmap.html"]').forEach(link => {
    link.href = terugUrl;
});

function element(naam, klasse, tekst) {
  const el = document.createElement(naam);
  if (klasse) el.className = klasse;
  if (tekst !== undefined && tekst !== null) el.textContent = String(tekst);
  return el;
}

function isAanwezig(waarde) {
  return waarde !== null && waarde !== undefined && waarde !== '';
}

function minutenTekst(minuten) {
  if (!Number.isFinite(minuten) || minuten < 0) return null;
  if (minuten < 60) return `${minuten} min`;
  const uur = Math.floor(minuten / 60);
  const rest = minuten % 60;
  return rest ? `${uur} uur ${rest} min` : `${uur} uur`;
}

function toonFout(bericht) {
  receptElement.replaceChildren(element('h1', 'error-title', 'Recept niet beschikbaar'), element('p', 'error-body', bericht));
  const a = element('a', 'back-link', '← Terug naar de wereldkaart');
  a.href = terugUrl;
  receptElement.append(a);
}

function bronVermelding(bron, type = 'recept') {
  if (!bron || !Object.values(bron).some(isAanwezig)) return null;

  const label = type === 'recept'
    ? 'Receptbron'
    : 'Aanvullende bron';

  const delen = [];

  if (isAanwezig(bron.auteur)) {
    delen.push(bron.auteur);
  }

  if (isAanwezig(bron.receptTitel)) {
    delen.push(`‘${bron.receptTitel}’`);
  }

  if (isAanwezig(bron.kookboek)) {
    delen.push(`uit ${bron.kookboek}`);
  }

  if (isAanwezig(bron.jaar)) {
    delen.push(`(${bron.jaar})`);
  }

  if (isAanwezig(bron.pagina)) {
    delen.push(`p. ${bron.pagina}`);
  }

  const tekst = delen.length
    ? `${label}: ${delen.join(', ')}.`
    : `${label}:`;

  const p = element('p', 'recipe-source', tekst);

  if (isAanwezig(bron.url) && /^https?:\/\//i.test(bron.url)) {
    const a = element('a', '', ' Bekijk bron ↗');
    a.href = bron.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    p.append(a);
  }

  return p;
}

function toonRecept(data) {
  document.title = `${data.titel || 'Recept'} | World Cuisine`;
  receptElement.replaceChildren();

  const artikel = element('article', 'recipe-article');
  if (isAanwezig(data.afbeelding)) {
    const afbeelding = element('img', 'recipe-hero-image');
    afbeelding.src = data.afbeelding;
    afbeelding.alt = `Foto van ${data.titel || 'het gerecht'}`;
    afbeelding.decoding = 'async';
    afbeelding.addEventListener('error', () => afbeelding.remove(), {once: true});
    artikel.append(afbeelding);
  }

  const kop = element('div', 'recipe-intro');
  kop.append(element('p', 'recipe-kicker', 'PROEF DE WERELD'));
  kop.append(element('h1', 'recipe-title', data.titel || 'Onbekend recept'));
  const beschrijving = data.beschrijving || data.korteBeschrijving;
  if (isAanwezig(beschrijving)) kop.append(element('p', 'recipe-description', beschrijving));
  artikel.append(kop);

  const meta = element('div', 'recipe-meta');
  const gegevens = [
    ['Bereidingstijd', minutenTekst(data.bereidingstijdMinuten)],
    ['Porties', Number.isFinite(data.porties) && data.porties > 0 ? `${data.porties} personen` : '4 personen'],
    ['Moeilijkheid', isAanwezig(data.moeilijkheid) ? data.moeilijkheid : null]
  ];
  gegevens.forEach(([label, waarde]) => {
    if (!isAanwezig(waarde)) return;
    const blok = element('div', 'recipe-meta-item');
    const iconen = {'Bereidingstijd':'◷', 'Porties':'♟', 'Moeilijkheid':'♧'};
    blok.append(element('span', 'recipe-meta-icon', iconen[label] || '✧'));
    const tekst = element('div', 'recipe-meta-copy');
    tekst.append(element('strong', 'recipe-meta-label', label), element('span', 'recipe-meta-value', waarde));
    blok.append(tekst);
    meta.append(blok);
  });
  if (meta.children.length) artikel.append(meta);

  const kolommen = element('div', 'recipe-columns');
  const ingredientenSectie = element('section', 'recipe-section recipe-ingredients');
  ingredientenSectie.append(element('h2', '', 'Ingrediënten'));
  ingredientenSectie.append(element('p', 'recipe-serving-note', `Voor ${Number.isFinite(data.porties) && data.porties > 0 ? data.porties : 4} personen`));
  const ingredienten = Array.isArray(data.ingredienten) ? data.ingredienten : [];
  if (ingredienten.length) {
    const lijst = element('ul', 'ingredients-list');
    ingredienten.forEach(ing => {
      let tekst = '';
      if (typeof ing === 'string') tekst = ing;
      else if (ing && typeof ing === 'object') {
        tekst = [ing.hoeveelheid, ing.eenheid, ing.naam || ing.ingredient || ing.id].filter(isAanwezig).join(' ');
      }
      if (tekst) {
        const isGroepskop = typeof ing === 'string' && tekst.trim().endsWith(':');
        lijst.append(element('li', isGroepskop ? 'ingredient-group-heading' : '', tekst));
      }
    });
    ingredientenSectie.append(lijst);
  } else {
    ingredientenSectie.append(element('p', 'missing-data', 'De ingrediënten worden nog aangevuld.'));
  }
  kolommen.append(ingredientenSectie);

  const stappenSectie = element('section', 'recipe-section recipe-method');
  stappenSectie.append(element('h2', '', 'Bereidingswijze'));
  const stappen = Array.isArray(data.bereiding) ? data.bereiding : [];
  if (stappen.length) {
    const lijst = element('ol', 'steps-list');
    stappen.forEach(stap => {
      const tekst = typeof stap === 'string' ? stap : stap && (stap.tekst || stap.instructie);
      if (tekst) lijst.append(element('li', '', tekst));
    });
    stappenSectie.append(lijst);
  } else {
    stappenSectie.append(element('p', 'missing-data', 'De bereidingsstappen worden nog aangevuld.'));
  }
  kolommen.append(stappenSectie);
  artikel.append(kolommen);

  // Historisch weetje, alleen voor recepten die dit veld hebben.
  if (isAanwezig(data.weetje)) {
    const kader = element('aside', 'recipe-history-note');
    kader.append(element('h2', '', 'Wist je dat?'));
    kader.append(element('p', '', data.weetje));
    artikel.append(kader);
  }
  
  // Receptbronnen: nieuw formaat krijgt voorrang; oude recepten blijven werken.
  const receptBronnen = Array.isArray(data.receptBronnen) && data.receptBronnen.length
    ? data.receptBronnen
    : (data.bron ? [data.bron] : []);
  receptBronnen.forEach(bronData => {
    const bron = bronVermelding(bronData, 'recept');
    if (bron) artikel.append(bron);
  });

  // Historische en andere aanvullende bronnen apart weergeven.
  if (Array.isArray(data.extraBronnen)) {
    data.extraBronnen.forEach(bronData => {
      const extra = bronVermelding(bronData, 'aanvullend');
      if (extra) {
        extra.classList.add('recipe-source-extra');
        artikel.append(extra);
      }
    });
  }
  receptElement.append(artikel);
  verrijkIngrediënten(receptSleutel,artikel,data);
}

// De oorspronkelijke receptregels blijven altijd zichtbaar; verrijking is optioneel.
async function verrijkIngrediënten(id, artikel, data) {
  try {
    const response = await fetch('data/zoeken/index-v1.json');
    if (!response.ok) return;
    const index = await response.json();
    const rows = index.recipes?.[id]?.rows || [];
    const key = text => String(text).normalize('NFC').trim().replace(/\s+/g,' ');
    const byLine = new Map();
    for (const row of rows) {
      const k = key(row.text);
      if (!byLine.has(k)) byLine.set(k, new Set());
      byLine.get(k).add(row.i);
    }
    function ingredientHref(concept) {
      return 'worldmap.html#concept=' + encodeURIComponent(concept) + '&recept=' + encodeURIComponent(id);
    }
    artikel.querySelectorAll('.ingredients-list li:not(.ingredient-group-heading)').forEach(li => {
      const original=li.textContent;
      const keys=[...(byLine.get(key(original))||[])].filter(k=>index.concepts?.[k]);
      if(keys.length===1) {
        const a=element('a','wc-ingredient-link',original);
        a.href=ingredientHref(keys[0]);
        a.title='Bekijk '+index.concepts[keys[0]].label+' in World Cuisine';
        li.replaceChildren(a);
      } else if(keys.length>1) {
        const links=element('span','wc-ingredient-links');
        for(const k of keys) {
          const a=element('a','wc-ingredient-link',index.concepts[k].label);
          a.href=ingredientHref(k);links.append(a);
        }
        li.append(links);
      }
    });
    const tags=element('div','wc-recipe-tags');
    for(const k of [...(index.recipes?.[id]?.types||[]), ...(Array.isArray(data.regios)?data.regios.map(r=>'reg:'+r):[])]) {
      if(!index.concepts?.[k])continue;
      const a=element('a','wc-recipe-tag',index.concepts[k].label);
      a.href=ingredientHref(k);tags.append(a);
    }
    if(tags.children.length) artikel.querySelector('.recipe-intro')?.append(tags);
  } catch(error) {
    console.warn('World Cuisine: kennislinks niet beschikbaar; origineel recept blijft bruikbaar.',error);
  }
}

async function start() {
  if (!receptSleutel || !/^[a-z0-9][a-z0-9_-]*$/i.test(receptSleutel)) {
    toonFout('Er is geen geldig recept geselecteerd.');
    return;
  }
  try {
    const response = await fetch(`data/recepten/${encodeURIComponent(receptSleutel)}.json`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (data.sleutel !== receptSleutel) throw new Error('Recept-ID komt niet overeen.');
    toonRecept(data);
  } catch (fout) {
    console.error('WorldCuisine: recept laden mislukt:', fout);
    toonFout('Controleer of het receptbestand bestaat en of je de website via Live Server opent.');
  }
}

start();

