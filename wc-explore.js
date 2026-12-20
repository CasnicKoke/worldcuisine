(async function initWorldCuisineExplore() {
'use strict';
const statusElement=document.querySelector('#status');
try {
const response=await fetch('data/zoeken/index-v1.json');
if(!response.ok)throw new Error('Zoekindex HTTP '+response.status);
const D=await response.json();
if(D.schemaVersion!==1)throw new Error('Onbekende zoekindexversie');
await receptenGereed;
const C=D.concepts,R={};
for(const [id,info] of Object.entries(regioBeschrijving)){const c=C['reg:'+id];if(c){c.label=info.titel;c.scope=info.beschrijving;c.characteristic=info.ingredienten}}
for(const [id,r] of Object.entries(recepten)){
 const k=D.recipes[id];
 if(!k)continue; // Nieuwe recepten zonder koppelingen mogen geen onjuiste zoekgarantie krijgen.
 R[id]={title:r.titel,description:r.korteBeschrijving,photo:r.afbeelding,url:r.url,regions:(r.regios||[]).map(x=>'reg:'+x),types:k.types,rows:k.rows};
 C['recipe:'+id]={label:r.titel,kind:'gerecht',aliases:[],scope:r.korteBeschrijving,parents:[],related:[]};
}
const IDS=Object.keys(R),BASE='';
if(!IDS.length)throw new Error('Geen gekoppelde recepten beschikbaar');
const SESSION_KEY='worldcuisine:atlas-return-v1';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/\s+/g,' '), label=k=>C[k]?.label||k;
let criteria=[], view='map', exploring=false, lastRegion=null, detail=null, limit=24, cardLayout="4", suggestionIds=[], selectedSuggestion=-1, detailScope='selection', ingredientFromRecipe=null;
const parentCache=new Map();
function saveReturn(){try{sessionStorage.setItem(SESSION_KEY,JSON.stringify({refinementModel:2,criteria,view,exploring,lastRegion,cardLayout,detail,detailScope,functionContext,ingredientFromRecipe,ts:Date.now()}))}catch(e){/* session storage optional */}}
function restoreReturn(){try{const raw=sessionStorage.getItem(SESSION_KEY);sessionStorage.removeItem(SESSION_KEY);if(!raw)return;const x=JSON.parse(raw);if(Date.now()-x.ts>3600000)return;criteria=(Array.isArray(x.criteria)?x.criteria:[]).filter(c=>['must','pref','exclude'].includes(c.mode)&&Array.isArray(c.keys)&&c.keys.length&&c.keys.every(k=>C[k]));if(x.refinementModel!==2){const oldParents=new Set(criteria.filter(c=>c.refineParent).map(c=>c.refineParent));criteria=criteria.filter(c=>!(c.mode==='must'&&c.keys.length===1&&oldParents.has(c.keys[0])))}removeOrphanRefinements();if(isConcreteRegion(x.lastRegion))lastRegion=x.lastRegion;if(['map','dishes','ingredients'].includes(x.view))view=x.view;exploring=!!x.exploring||criteria.length>0||view!=='map';if(['2','3','4','list'].includes(x.cardLayout))cardLayout=x.cardLayout;if(x.detail&&C[x.detail]&&C[x.detail].kind!=='gerecht')detail=x.detail;detailScope=x.detailScope==='all'?'all':'selection';if(x.ingredientFromRecipe&&R[x.ingredientFromRecipe])ingredientFromRecipe=x.ingredientFromRecipe;if(x.functionContext&&C[x.functionContext.f]?.kind==='functie'&&C[x.functionContext.i]?.kind==='ingrediënt')functionContext=x.functionContext}catch(e){/* fall back to atlas */}}
function openRecipe(id){if(!R[id])return;exploring=true;saveReturn();location.assign(R[id].url);}

function ancestors(id){if(parentCache.has(id))return parentCache.get(id);const seen=new Set(),pending=[id];while(pending.length){let k=pending.pop();if(seen.has(k))continue;seen.add(k);pending.push(...(C[k]?.parents||[]))}parentCache.set(id,seen);return seen}
const desc=(actual,wanted)=>ancestors(actual).has(wanted);
function matches(id,k){let r=R[id];if(!r||!C[k])return false;switch(C[k].kind){case 'gerecht':return id===k.slice(7);case 'regio':return r.regions.some(x=>desc(x,k));case 'gerechtsoort':return r.types.includes(k);case 'functie':return r.rows.some(row=>row.f.some(x=>desc(x,k)));default:return r.rows.some(row=>desc(row.i,k))}}
function rowMatchesScope(row,ingredients){
 return ingredients.some(k=>desc(row.i,k));
}
function functionRows(id,c){
 return (R[id]?.rows||[]).filter(row=>rowMatchesScope(row,c.functionIngredients)&&row.f.some(f=>c.keys.some(k=>desc(f,k))));
}
function matchKeys(id,c){
 return c.functionIngredients?functionRows(id,c).length>0:c.keys.some(k=>matches(id,k));
}
function criterionLabel(c){
 return c.functionIngredients?c.functionIngredients.map(label).join(' of ')+' als '+c.keys.map(k=>label(k).toLocaleLowerCase('nl')).join(' of '):c.keys.map(label).join(' of ');
}
function candidate(id){return criteria.every(c=> c.mode==='pref'||(c.mode==='exclude'?!matchKeys(id,c):matchKeys(id,c)))}
function score(id){return criteria.filter(c=>c.mode==='pref'&&matchKeys(id,c)).length}
function found(){let a=IDS.filter(candidate);if(criteria.some(c=>c.mode==='pref'))a=a.filter(id=>score(id)>0 || criteria.some(c=>c.mode==='must'));return a.sort((a,b)=>score(b)-score(a)||R[a].title.localeCompare(R[b].title,'nl'))}
const regionNames=id=>R[id].regions.map(label).join(' · ');
function status(x=''){ $('#status').textContent=x}
function setView(v,engage=true){exploring=engage||criteria.length>0;view=v;detail=null;detailScope='selection';limit=24;render();window.scrollTo({top:0,behavior:'smooth'})}
function add(k,mode=$('#mode').value,keepView=false,country=null){if(!C[k])return;if(mode!=='exclude'&&isConcreteRegion(k))lastRegion=k;exploring=true;let typed=$('#q').value.trim().split(',').pop().trim();let origin=country||C[k].countryAliases?.find(a=>norm(a)===norm(typed));if(k.startsWith('recipe:')){openDetail(k);return}if(mode==='or'){let last=[...criteria].reverse().find(c=>c.mode==='must');if(!last){criteria.push({mode:'must',keys:[k]})}else if(last.functionIngredients){status('Voeg eerst een nieuw vereist zoekcriterium toe voordat je een OF-alternatief invoert.');return}else if(!last.keys.includes(k)){last.keys.push(k);delete last.origin;if(last.facetKind&&C[k].kind!==last.facetKind)delete last.facetKind;if(last.refineParent&&!C[k].parents.includes(last.refineParent))delete last.refineParent;removeOrphanRefinements()}}else if(!criteria.some(c=>c.mode===mode&&!c.functionIngredients&&c.keys.includes(k)))criteria.push({mode,keys:[k],...(origin?{origin}: {})});if(!keepView)view='dishes';detail=null;detailScope='selection';limit=24;$('#q').value='';$('#suggest').innerHTML='';status();render()}
function mapSelect(k,multi=false){if(isConcreteRegion(k))lastRegion=k;exploring=true;let isRegionGroup=c=>c.mode==='must'&&c.keys.every(x=>C[x].kind==='regio');let old=[...new Set(criteria.filter(isRegionGroup).flatMap(c=>c.keys))];let keys=multi?(old.includes(k)?old.filter(x=>x!==k):[...old,k]):[k];criteria=criteria.filter(c=>!isRegionGroup(c));if(keys.length)criteria.push({mode:'must',keys});detail=null;view='map';limit=24;status();render()}
function openDetail(k,previousCriteria=null){if(!C[k])return;if(k.startsWith('recipe:')){openRecipe(k.slice(7));return;}if(detail||previousCriteria)detailHistory.push({detail,functionContext,detailScope,ingredientFromRecipe,previousCriteria});functionContext=null;ingredientFromRecipe=null;detail=k;detailScope='selection';$('#q').value='';$('#suggest').innerHTML='';status();render();window.scrollTo({top:0,behavior:'smooth'})}
// Ontologienavigatie op de ingrediëntfiche vervangt het bezochte actieve
// zoekconcept. Losse kennisverkenning verandert geen zoekcriteria.
function navigateIngredient(from,to) {
    if(C[from]?.kind!=='ingrediënt'||C[to]?.kind!=='ingrediënt')return;
    if(!C[from].parents.includes(to)&&!C[to].parents.includes(from))return;
    const groups=criteria.filter(c=>c.mode!=='exclude'&&!c.functionIngredients&&c.keys.includes(from));
    if(!groups.length){openDetail(to);return}
    const previousCriteria=JSON.parse(JSON.stringify(criteria));
    for(const c of groups) {
        c.keys=[...new Set(c.keys.map(k=>k===from?to:k))];
        delete c.origin;
        if(c.refineParent&&!c.keys.every(k=>C[k]?.parents.includes(c.refineParent)))delete c.refineParent;
        if(c.mode==='must'&&C[to].parents.includes(from)&&c.keys.every(k=>C[k]?.parents.includes(from)))c.refineParent=from;
    }
    // Functiefilters die specifiek aan het oude ingrediënt gekoppeld zijn
    // worden niet stilzwijgend op een ander ingrediënt toegepast.
    removeOrphanRefinements();
    limit=24;
    openDetail(to,previousCriteria);
}
function goBack() {
    const prior=detailHistory.pop();
    if(prior) {
        if(prior.previousCriteria)criteria=prior.previousCriteria;
        detail=prior.detail;
        functionContext=prior.functionContext;
        detailScope=prior.detailScope;
        ingredientFromRecipe=prior.ingredientFromRecipe;
    } else {
        detail=null;
        functionContext=null;
        ingredientFromRecipe=null;
        detailScope='selection';
    }
    status();
    render();
}
function card(id){let r=R[id];let ev=criteria.map(c=>{let hit=matchKeys(id,c);const matchedKeys=hit&&c.mode!=='exclude'&&!c.functionIngredients?c.keys.filter(k=>matches(id,k)):c.keys;const actualScope=hit&&c.functionIngredients?c.functionIngredients.filter(k=>functionRows(id,c).some(row=>desc(row.i,k))):c.functionIngredients;let txt=criterionLabel({...c,keys:matchedKeys,functionIngredients:actualScope});let extra=[];if(hit&&c.functionIngredients)extra=functionRows(id,c).map(row=>label(row.i)).filter(n=>!c.functionIngredients.map(label).includes(n));if(hit&&c.mode!=='exclude'&&!c.functionIngredients)for(let k of matchedKeys){if(C[k].kind==='ingrediënt')extra.push(...r.rows.filter(row=>desc(row.i,k)).map(row=>label(row.i)).filter(n=>n!==label(k)));if(C[k].kind==='functie')extra.push(...r.rows.filter(row=>row.f.some(f=>desc(f,k))).map(row=>label(row.i)))}extra=[...new Set(extra)];return '<span class="tag '+(c.mode==='exclude'?'exclude':hit?'':'no')+'">'+esc(c.mode==='exclude'?'Zonder '+txt:(hit?'✓ ':'– ')+txt+(extra.length?' → '+extra.join(', '):''))+'</span>'}).join('');
return '<a class="recept-card" data-recipe="'+esc(id)+'" href="'+esc(r.url)+'"><div class="recept-card-photo"><img loading="lazy" decoding="async" src="'+esc(r.photo)+'" alt="'+esc(r.title)+'"></div><div class="recept-card-content"><span class="recept-card-region">'+esc(regionNames(id))+'</span><h3>'+esc(r.title)+'</h3><p>'+esc(r.description)+'</p><div class="evidence">'+ev+'</div></div></a>'}

function density(compact=false){return '<div class="density'+(compact?' density-compact':'')+'" aria-label="Receptweergave"><span>Weergave</span><div class="density-options">'+['4','3','2','mobile','list'].map(n=>{const mobile=n==='mobile',layout=mobile?(cardLayout==='list'?'4':cardLayout):n,active=mobile?cardLayout!=='list':cardLayout===n,title=mobile?'Kaarten':n==='list'?'Lijst':n+' naast elkaar';return '<button type="button" data-layout="'+layout+'" aria-label="'+title+'" title="'+title+'" aria-pressed="'+active+'" class="'+(mobile?'density-mobile-cards ':'')+(active?'active':'')+'">'+(compact&&n!=='list'&&!mobile?n:title)+'</button>'}).join('')+'</div></div>'}
function recipeGrid(ids,showDensity=true,layout=cardLayout){if(!ids.length)return '<p class="empty">Geen passende gerechten in de collectie.</p>';return (showDensity?density():'')+'<div class="cards recept-grid '+(layout==='list'?'list':'')+'" style="--card-cols:'+(layout==='list'?'1':layout)+'">'+ids.map(card).join('')+'</div>'}
function tally(ids,kind){let m=new Map();for(let id of ids){let r=R[id],keys=kind==='regio'?r.regions:kind==='gerechtsoort'?r.types:kind==='functie'?[...new Set(r.rows.flatMap(x=>x.f))]:[...new Set(r.rows.map(x=>x.i))];for(let k of keys)m.set(k,(m.get(k)||0)+1)}return [...m].sort((a,b)=>b[1]-a[1]||label(a[0]).localeCompare(label(b[0]),'nl'))}
// Specificaties binnen één categorie zijn OF-alternatieven.
// Andere criteria blijven onafhankelijk en worden gecombineerd met EN.
function refinementGroup(parent){
 return criteria.find(c=>c.mode==='must'&&c.refineParent===parent);
}
function removeOrphanRefinements(){
 // De ouder is alleen navigatiecontext, niet langer een extra zoekcriterium.
 for(const c of criteria)if(c.refineParent&&!c.keys.every(k=>C[k]?.parents.includes(c.refineParent)))delete c.refineParent;
 const scopes=functionScopes();
 criteria=criteria.filter(c=>!c.functionIngredients||scopes.some(scope=>sameScope(scope,c.functionIngredients)));
}
function toggleRefinement(parent,child){
 if(C[child]?.kind!=='ingrediënt'||!C[child].parents.includes(parent))return;
 let group=refinementGroup(parent);
 if(!group){
  group=criteria.find(c=>c.mode==='must'&&c.keys.length===1&&c.keys[0]===parent&&!c.functionIngredients);
  if(!group)return;
  group.keys=[child];group.refineParent=parent;delete group.origin;
 }else{
  if(group.keys.includes(child))group.keys=group.keys.filter(k=>k!==child);
  else group.keys.push(child);
  if(!group.keys.length){group.keys=[parent];delete group.refineParent}
 }
 removeOrphanRefinements();
 limit=24;status();render();
}
function resetRefinement(parent){
 const group=refinementGroup(parent);
 if(!group)return;
 group.keys=[parent];delete group.refineParent;
 removeOrphanRefinements();limit=24;status();render();
}
// Een expliciete klik op een directe ouder vervangt het actuele concept.
function broadenIngredient(from,to){
 if(C[to]?.kind!=='ingrediënt'||!C[from]?.parents.includes(to))return;
 const source=refinementGroup(from)||criteria.find(c=>c.mode==='must'&&c.keys.length===1&&c.keys[0]===from&&!c.functionIngredients);
 if(!source)return;
 source.keys=[to];delete source.origin;delete source.refineParent;
 removeOrphanRefinements();limit=24;status();render();
}
function ontologyOptions(k,ids,group=null){
 const selected=group?.keys||[];
 const otherCriteria=criteria.filter(c=>c!==group&&!(group&&c.functionIngredients&&sameScope(c.functionIngredients,group.keys)));
 const available=group?IDS.filter(id=>otherCriteria.every(c=>c.mode==='pref'||(c.mode==='exclude'?!matchKeys(id,c):matchKeys(id,c)))):ids;
 const options=Object.keys(C).filter(child=>C[child].kind==='ingrediënt'&&C[child].parents.includes(k)).map(child=>[child,available.filter(id=>matches(id,child)).length]).sort((a,b)=>label(a[0]).localeCompare(label(b[0]),'nl'));
 return {count:options.length,html:options.map(([child,n])=>'<button type="button" class="refinement-option" data-refine-parent="'+esc(k)+'" data-refine-child="'+esc(child)+'" aria-pressed="'+selected.includes(child)+'"'+(!n&&!selected.includes(child)?' disabled':'')+'><span class="refinement-arrow" aria-hidden="true">↳</span><span class="refinement-label">'+esc(label(child))+(selected.includes(child)?' <span class="refinement-selected" aria-hidden="true">✓</span>':'')+'</span><small>'+n+'</small></button>').join('')};
}
function ontologyBranch(k,ids,group=null){
 const parents=C[k].parents.filter(p=>C[p]?.kind==='ingrediënt').sort((a,b)=>label(a).localeCompare(label(b),'nl'));
 let html='<div class="ontology-branch">';
 if(parents.length)html+='<p class="ontology-label">'+(parents.length>1?'Bredere concepten':'Breder concept')+'</p>'+parents.map(p=>'<button type="button" class="ontology-parent" data-broaden-from="'+esc(k)+'" data-broaden-to="'+esc(p)+'" title="Zoek breder op '+esc(label(p))+'"><span aria-hidden="true">↑</span><span>'+esc(label(p))+'</span></button>').join('');
 html+=group?'<button type="button" class="ontology-current ontology-reset" data-reset-refinement="'+esc(k)+'" title="Zoek weer op alle '+esc(label(k).toLocaleLowerCase('nl'))+'">'+esc(label(k))+' <span aria-hidden="true">↑</span></button>':'<p class="ontology-current">'+esc(label(k))+'</p>';
 const options=ontologyOptions(k,ids,group);
 if(options.count)html+='<p class="ontology-label">Specifiekere concepten</p><p class="ontology-label ontology-help">Meerdere opties = OF</p>'+options.html;
 return html;
}
function ingredientRefinements(ids){
 let branches='',seen=new Set();
 for(const c of criteria.filter(c=>c.mode==='must'&&!c.functionIngredients)){
  const single=c.keys.length===1&&C[c.keys[0]]?.kind==='ingrediënt'?c.keys[0]:null;
  if(single){
   if(seen.has(single))continue;
   seen.add(single);
   // Het gekozen concept is de enige geopende navigatiecontext.
   branches+=ontologyBranch(single,ids);
   if(c.refineParent){
    const options=ontologyOptions(c.refineParent,ids,c);
    if(options.count>1)branches+='<details class="ontology-alternatives"><summary>Alternatieven binnen '+esc(label(c.refineParent).toLocaleLowerCase('nl'))+'</summary><p class="ontology-label ontology-help">Meerdere opties = OF</p>'+options.html+'</details>';
   }
   branches+='</div>';
  }else if(c.refineParent&&!seen.has(c.refineParent)){
   // Bij meerdere gekozen kinderen is het gemeenschappelijke ouderconcept
   // de actieve context; alle gekozen alternatieven blijven herkenbaar.
   seen.add(c.refineParent);
   branches+=ontologyBranch(c.refineParent,ids,c)+'</div>';
  }
 }
 return branches?'<div class="ontology-nav"><h3>Ingrediëntnavigatie</h3>'+branches+'</div>':'';
}
function sameScope(a,b){return a.length===b.length&&a.every(k=>b.includes(k))}
function functionScopes(){
 const out=[];
 for(const c of criteria){
  if(c.mode==='exclude'||c.functionIngredients)continue;
  const keys=c.keys.filter(k=>C[k]?.kind==='ingrediënt');
  if(!keys.length)continue;
  if(keys.length===1&&refinementGroup(keys[0]))continue;
  if(!out.some(other=>sameScope(other,keys)))out.push(keys);
 }
 return out;
}
function functionOptions(ids,ingredients){
 const counts=new Map();
 for(const id of ids){
  const functions=new Set(R[id].rows.filter(row=>rowMatchesScope(row,ingredients)).flatMap(row=>row.f));
  for(const f of functions)counts.set(f,(counts.get(f)||0)+1);
 }
 return [...counts].sort((a,b)=>b[1]-a[1]||label(a[0]).localeCompare(label(b[0]),'nl'));
}
function scopedFunctionFacet(ids){
 return functionScopes().map(ingredients=>{
  const options=functionOptions(ids,ingredients).filter(([f])=>!criteria.some(c=>c.functionIngredients&&sameScope(c.functionIngredients,ingredients)&&c.keys.includes(f)));
  if(!options.length)return '';
  const title='Functies van '+ingredients.map(k=>label(k).toLocaleLowerCase('nl')).join(' of ');
  return '<details class="scoped-functions"><summary>'+esc(title)+'</summary>'+options.map(([f,n])=>'<button type="button" data-scoped-function="'+esc(f)+'" data-function-ingredients="'+esc(JSON.stringify(ingredients))+'">'+esc(label(f))+' <small>'+n+'</small></button>').join('')+'</details>';
 }).join('');
}
function addScopedFunction(f,ingredients){
 if(C[f]?.kind!=='functie'||!Array.isArray(ingredients)||!functionScopes().some(scope=>sameScope(scope,ingredients)))return;
 if(!criteria.some(c=>c.functionIngredients&&sameScope(c.functionIngredients,ingredients)&&c.keys.includes(f)))criteria.push({mode:'must',keys:[f],functionIngredients:[...ingredients]});
 detail=null;limit=24;status();render();
}
// Regio's en gerechtsoorten zijn binnen hun eigen facet OF-alternatieven.
function multiFacetGroup(kind){
 const groups=criteria.filter(c=>c.mode==='must'&&!c.functionIngredients&&!c.refineParent&&c.keys.every(k=>C[k]?.kind===kind));
 return groups.find(c=>c.facetKind===kind)||groups[groups.length-1]||null;
}
function toggleMultiFacet(kind,k){
 if(!['regio','gerechtsoort'].includes(kind)||C[k]?.kind!==kind)return;
 let group=multiFacetGroup(kind);
 if(!group){
  group={mode:'must',keys:[k],facetKind:kind};criteria.push(group);
 }else{
  group.facetKind=kind;
  if(group.keys.includes(k))group.keys=group.keys.filter(x=>x!==k);
  else group.keys.push(k);
  delete group.origin;
  if(!group.keys.length)criteria=criteria.filter(c=>c!==group);
 }
 if(isConcreteRegion(k))lastRegion=k;
 exploring=true;detail=null;limit=24;status();render();
}
function multiFacetOptions(ids,kind,group){
 const otherCriteria=criteria.filter(c=>c!==group);
 const available=group?IDS.filter(id=>otherCriteria.every(c=>c.mode==='pref'||(c.mode==='exclude'?!matchKeys(id,c):matchKeys(id,c)))):ids;
 const selected=group?.keys||[];
 const options=new Map(tally(available,kind));
 for(const k of selected)options.set(k,available.filter(id=>matches(id,k)).length);
 return [...options].sort((a,b)=>Number(selected.includes(b[0]))-Number(selected.includes(a[0]))||b[1]-a[1]||label(a[0]).localeCompare(label(b[0]),'nl'));
}
function facet(ids){
 const refinement=ingredientRefinements(ids);
 let html='<aside class="facet">'+refinement+'<h3 class="facet-heading">Verfijn je selectie</h3>';
 for(const [kind,title,open] of [['regio','Culinaire regio',true],['gerechtsoort','Gerechtsoort',true],['ingrediënt','Ingrediënten',false]]){
  const multi=kind!=='ingrediënt',group=multi?multiFacetGroup(kind):null,selected=group?.keys||[];
  const arr=multi?multiFacetOptions(ids,kind,group):tally(ids,kind).filter(([k])=>!criteria.some(c=>c.keys.includes(k)));
  if(!arr.length)continue;
  const option=([k,n])=>multi?'<button type="button" class="multi-facet-option" data-facet-kind="'+esc(kind)+'" data-facet-key="'+esc(k)+'" aria-pressed="'+selected.includes(k)+'"><span class="facet-selected" aria-hidden="true">'+(selected.includes(k)?'✓':'')+'</span><span class="facet-option-label">'+esc(label(k).replace('Driecomponentenmaaltijd','Driecomponenten\u00admaaltijd'))+'</span><small>'+n+'</small></button>':'<button data-stay="1" data-add="'+esc(k)+'">'+esc(label(k))+' <small>'+n+'</small></button>';
  const cutoff=Math.max(12,selected.length);
  html+='<details '+(selected.length||open&&!refinement.includes('data-refine-child=')?'open':'')+'><summary>'+title+'</summary>'+arr.slice(0,cutoff).map(option).join('')+(arr.length>cutoff?'<details class="facet-more"><summary>Meer ('+(arr.length-cutoff)+')</summary>'+arr.slice(cutoff).map(option).join('')+'</details>':'')+'</details>';
 }
 return html+scopedFunctionFacet(ids)+'</aside>';
}
function removeChip(index,key=null){
 const c=criteria[index];
 if(!c||(key!==null&&!c.keys.includes(key)))return;
 if(key!==null&&c.keys.length>1)c.keys=c.keys.filter(k=>k!==key);
 else criteria.splice(index,1);
 removeOrphanRefinements();limit=24;status();render();
}
function chips(){
 if(!criteria.length)return '';
 const html=criteria.map((c,i)=>{
  const mode=c.mode==='exclude'?'Zonder ':c.mode==='pref'?'Liefst ':'';
  const origin=c.origin?c.origin+' → ':'';
  if(c.mode==='must'&&c.keys.length>1&&!c.functionIngredients){
   return '<div class="chip-group" role="group" aria-label="OF-alternatieven">'+c.keys.map(k=>'<div class="chip '+c.mode+'"><span class="chip-label">'+esc(label(k))+'</span><button type="button" aria-label="Verwijder '+esc(label(k))+'" data-remove-option="'+i+'" data-option-key="'+esc(k)+'">×</button></div>').join('<span class="chip-operator">OF</span>')+'</div>';
  }
  return '<div class="chip '+c.mode+'"><span class="chip-label">'+esc(mode+origin+criterionLabel(c))+'</span><button type="button" aria-label="Verwijder '+esc(criterionLabel(c))+'" data-remove="'+i+'">×</button></div>';
 }).join('');
 return html+'<button id="reset">Wis selectie</button>';
}
function zero(){let actions=criteria.map((c,i)=>[c,i]).filter(([c,i])=>IDS.some(id=>criteria.every((q,j)=>i===j||q.mode==='pref'||(q.mode==='exclude'?!matchKeys(id,q):matchKeys(id,q)))));return '<div class="panel empty"><h2>Geen passende gerechten</h2><p>De criteria blijven ongewijzigd.</p>'+actions.map(([c,i])=>'<button data-remove="'+i+'">Zoek zonder '+esc(criterionLabel(c))+'</button> ').join('')+'</div>'}
function results(){let ids=found(), show=ids;if(!criteria.length&&view==='map')show=['rendang','paella','jollofRice','ceviche'].filter(x=>R[x]);let scope=criteria.length?ids.length+' gerechten gevonden':'196 gerechten uit de wereld';if(view==='ingredients'){let selectedIngredients=activeIngredients();if(selectedIngredients.length===1)return detailPage(selectedIngredients[0],true);if(selectedIngredients.length>1)return '<div class="headrow"><h2>Gezochte ingrediënten</h2><span class="caption">'+selectedIngredients.length+' geselecteerd</span></div><div class="panel item-list">'+selectedIngredients.map(k=>'<button data-detail="'+esc(k)+'">'+esc(label(k))+' <small>Bekijk</small></button>').join('')+'</div>';let rows=tally(ids,'ingrediënt');return '<div class="headrow"><h2>Ingrediënten in '+(criteria.length?'de selectie':'World Cuisine')+'</h2><span class="caption">'+rows.length+' ingrediënten</span></div><div class="panel item-list">'+rows.map(([k,n])=>'<button data-detail="'+esc(k)+'">'+esc(label(k))+' <small>'+n+'</small></button>').join('')+'</div>'}if(!ids.length)return (ingredientRefinements(ids)||multiFacetGroup('regio')||multiFacetGroup('gerechtsoort'))?'<div class="split">'+facet(ids)+'<div>'+zero()+'</div></div>':zero();const homeShowcase=!criteria.length&&view==='map';let prefs=criteria.filter(c=>c.mode==='pref').length;let head=homeShowcase?'<div class="recipes-heading"><div><p class="recipes-kicker">Proef de wereld</p><h2 id="receptTitel">Vier smaken uit de wereld</h2></div></div>':'<div class="headrow result-head"><div class="result-title"><h2>'+esc(scope)+'</h2>'+(prefs?'<span class="caption">Gesorteerd op aantal passende voorkeuren</span>':'')+'</div>'+density(true)+'</div>';let content=prefs?(()=>{let full=show.filter(id=>score(id)===prefs),part=show.filter(id=>score(id)<prefs);return (full.length?'<h3>Alle voorkeuren</h3>'+recipeGrid(full,false):'')+(part.length?'<h3>Niet alle voorkeuren</h3>'+recipeGrid(part,false):'')})():recipeGrid(show,false,homeShowcase?'4':cardLayout);return homeShowcase?head+content:'<div class="split">'+facet(ids)+'<div>'+head+content+'</div></div>'}
function detailButtons(keys){return '<div class="tags">'+[...new Set(keys)].filter(k=>C[k]).map(k=>'<button data-detail="'+esc(k)+'">'+esc(label(k))+'</button>').join('')+'</div>'}
// Ingrediëntfoto's zijn optioneel en gekoppeld aan een ontologieconcept.
const ingredientPhotos = {
    'ing:tamarindepasta': {
        src: 'images/ingredienten/tamarindepasta.webp',
        alt: 'Tamarindepasta in een aardewerken schaaltje met tamarindepeulen'
    }
};
function activeIngredients() {
    return [...new Set(criteria.filter(c => c.mode !== 'exclude')
        .flatMap(c => c.keys).filter(k => C[k]?.kind === 'ingrediënt'))];
}
function ingredientPage(k, backHtml) {
    const c = C[k];
    const parents = c.parents.filter(x => C[x]?.kind === 'ingrediënt');
    const children = Object.keys(C).filter(x => C[x].kind === 'ingrediënt' && C[x].parents.includes(k))
        .sort((a,b) => label(a).localeCompare(label(b),'nl'));
    const funcs = c.related.filter(x => C[x]?.kind === 'functie');
    const photo = ingredientPhotos[k];
    // Een concept telt elk passend gerecht één keer, inclusief onderliggende concepten.
    // De aantallen geven het totaal van de collectie, ook als de zoekselectie smaller is.
    const idsFor = key => IDS.filter(id => matches(id,key));
    const ids = idsFor(k).sort((a,b)=>R[a].title.localeCompare(R[b].title,'nl'));
    const countLabel = n => '<small class="ingredient-nav-count" title="'+n+(n===1?' gerecht':' gerechten')+' in de collectie" aria-label="'+n+(n===1?' gerecht':' gerechten')+' in de collectie">'+n+'</small>';
    const navButton = (key, arrow, cls) => '<button class="'+cls+'" data-ontology-from="'+esc(k)+'" data-detail="'+esc(key)+'"><span class="refinement-arrow" aria-hidden="true">'+arrow+'</span><span>'+esc(label(key))+'</span>'+countLabel(idsFor(key).length)+'</button>';
    const nav = '<aside class="facet ingredient-page-nav"><h3>Ingrediëntnavigatie</h3>'+
        (parents.length ? '<p class="ontology-label">'+(parents.length===1?'Breder concept':'Bredere concepten')+'</p>'+
            parents.map(p => navButton(p,'↑','ontology-parent')).join('') : '')+
        '<p class="ontology-current"><span>'+esc(c.label)+'</span>'+countLabel(ids.length)+'</p>'+
        (children.length ? '<p class="ontology-label">Specifiekere concepten</p>'+
            children.map(ch => navButton(ch,'↳','ontology-parent ingredient-child')).join('') : '')+
        '</aside>';
    const functionLinks = keys => '<div class="ingredient-links">'+keys.map(f =>
        '<button data-function="'+esc(f)+'" data-ingredient="'+esc(k)+'">'+esc(label(f))+'</button>').join('')+'</div>';
    let copy = '<h1>'+esc(c.label)+'</h1>'+
        (c.scope ? '<p class="ingredient-description">'+esc(c.scope)+'</p>' : '')+
        (funcs.length ? '<h2>Culinaire functies</h2>'+functionLinks(funcs) : '');
    if (ingredientFromRecipe && R[ingredientFromRecipe]) {
        const rr = R[ingredientFromRecipe];
        const roles = [...new Set(rr.rows.filter(row => desc(row.i,k)).flatMap(row => row.f))];
        copy += '<div class="ingredient-recipe-context"><h2>Toepassing in '+esc(rr.title)+'</h2>'+
            (roles.length ? functionLinks(roles) : '<p>Voor dit ingrediënt is in dit recept geen functie vastgelegd.</p>')+
            '</div>';
        // Eén teruglink bovenaan, naar het recept dat deze ingrediëntfiche opende.
        backHtml = '<a data-recipe="'+esc(ingredientFromRecipe)+'" href="'+esc(rr.url)+'">← Terug naar '+esc(rr.title)+'</a>';
    }
    if (!criteria.some(x => x.mode==='must' && !x.functionIngredients && x.keys.length===1 && x.keys[0]===k)) {
        copy += '<p class="ingredient-search-action"><button data-add="'+esc(k)+'">Zoek gerechten met '+esc(c.label)+'</button></p>';
    }
    const hero = '<div class="ingredient-hero'+(photo?' has-photo':'')+'"><div class="ingredient-copy">'+copy+'</div>'+
        (photo ? '<figure class="ingredient-photo"><img src="'+esc(photo.src)+'" alt="'+esc(photo.alt)+'" width="768" height="576"><figcaption>AI-gegenereerde ingrediëntfoto</figcaption></figure>' : '')+
        '</div>';
    const selected = found().filter(id => matches(id,k));
    const showScope = criteria.length > 0 && selected.length !== ids.length;
    const inSelection = showScope && detailScope === 'selection';
    const shown = inSelection ? selected : ids;
    const scope = showScope ? '<div class="ingredient-scope" aria-label="Receptselectie">'+
        '<button data-scope="selection" aria-pressed="'+inSelection+'" class="'+(inSelection?'active':'')+'">Binnen je selectie ('+selected.length+')</button>'+
        '<button data-scope="all" aria-pressed="'+(!inSelection)+'" class="'+(!inSelection?'active':'')+'">Alle gerechten ('+ids.length+')</button></div>' : '';
    const regions = tally(ids,'regio').map(x=>x[0]);
    const heading = '<div class="headrow result-head ingredient-dishes-head"><div class="result-title"><h2>'+shown.length+
        (shown.length===1?' gerecht met ':' gerechten met ')+esc(c.label)+'</h2>'+scope+'</div>'+
        (shown.length ? density(true) : '')+'</div>';
    return '<div class="split ingredient-page">'+nav+'<article class="ingredient-content">'+
        (backHtml ? '<div class="ingredient-back">'+backHtml+'</div>' : '')+hero+heading+(inSelection&&!shown.length?'<p class="empty">Geen gerechten met dit ingrediënt binnen je huidige selectie. Kies Alle gerechten om de collectie te bekijken.</p>':recipeGrid(shown,false))+
        (regions.length ? '<section class="ingredient-regions"><h2>Culinaire regio’s</h2><div class="ingredient-links">'+
            regions.map(r=>'<button data-detail="'+esc(r)+'">'+esc(label(r))+'</button>').join('')+'</div></section>' : '')+
        '</article></div>';
}
function detailPage(k,inline=false){let c=C[k], html=inline?'':'<button id="back">← Terug'+(detailHistory.length?'':' naar '+(view==='map'?'wereldkaart':view==='ingredients'?'ingrediënten':'gerechten'))+'</button>';if(c.kind==='gerecht'){return html+'<a href="'+esc(R[k.slice(7)].url)+'">Bekijk recept</a>'}

if(c.kind==='ingrediënt')return ingredientPage(k,html);
html+='<h1>'+esc(c.label)+'</h1><p class="caption">'+esc(c.kind)+'</p>'+(c.scope?'<p>'+esc(c.scope)+'</p>':'');
if(c.kind==='functie')return functionOverviewPage(k,inline);
else if(c.kind==='regio'){let ids=IDS.filter(id=>matches(id,k));if(c.characteristic)html+='<b>Redactioneel kenmerkende ingrediënten:</b><p>'+esc(c.characteristic)+'</p>';html+='<button data-add="'+esc(k)+'">Verfijn zoekselectie met deze regio</button><h2>Gerechten in onze collectie ('+ids.length+')</h2>'+recipeGrid(ids)+'<h2>Ingrediënten in onze recepten</h2>'+detailButtons(tally(ids,'ingrediënt').map(x=>x[0]).slice(0,48))+'<h2>Gerechtsoorten in onze recepten</h2>'+detailButtons(tally(ids,'gerechtsoort').map(x=>x[0]))}
else{let ids=IDS.filter(id=>matches(id,k));html+='<button data-add="'+esc(k)+'">Zoek op deze gerechtsoort</button><h2>Gerechten ('+ids.length+')</h2>'+recipeGrid(ids)}return html}
let functionContext=null,detailHistory=[];
function openFunction(k,i){if(detail)detailHistory.push({detail,functionContext,detailScope,ingredientFromRecipe});ingredientFromRecipe=null;detail=k;functionContext={f:k,i};limit=24;render();window.scrollTo({top:0,behavior:'smooth'})}
// De functiepagina's delen dezelfde atlasindeling als de ingrediëntfiche.
function functionRecipeIds(f,i=null) {
    return IDS.filter(id => R[id].rows.some(row =>
        (!i || desc(row.i,i)) && row.f.some(x=>desc(x,f))))
        .sort((a,b)=>R[a].title.localeCompare(R[b].title,'nl'));
}
function functionResultHead(ids) {
    return '<div class="headrow result-head"><div class="result-title"><h2>'+
        ids.length+(ids.length===1?' gerecht':' gerechten')+' in de collectie</h2></div>'+
        (ids.length?density(true):'')+'</div>';
}
function functionDetailLayout(nav,title,description,ids,inline=false) {
    return '<div class="split ingredient-page function-detail-page">'+nav+
        '<article class="ingredient-content">'+
        (inline?'':'<div class="ingredient-back"><button id="back">← Terug</button></div>')+
        '<div class="ingredient-hero"><div class="ingredient-copy"><h1>'+esc(title)+'</h1>'+
        (description?'<p class="ingredient-description">'+esc(description)+'</p>':'')+
        '</div></div>'+functionResultHead(ids)+recipeGrid(ids,false)+'</article></div>';
}
function functionNavCount(n) {
    return '<small class="ingredient-nav-count" title="'+n+(n===1?' gerecht':' gerechten')+' in de collectie">'+n+'</small>';
}
function functionPage(){
    const {f,i}=functionContext;
    const ids=functionRecipeIds(f,i);
    const roles=[...new Set([f,...C[i].related.filter(x=>C[x]?.kind==='functie')])]
        .sort((a,b)=>label(a).localeCompare(label(b),'nl'));
    const nav='<aside class="facet ingredient-page-nav function-page-nav"><h3>Culinaire functies</h3>'+
        '<p class="ontology-label">Ingrediënt</p>'+
        '<button class="ontology-parent" data-detail="'+esc(i)+'"><span class="refinement-arrow" aria-hidden="true">↑</span><span>'+esc(label(i))+'</span></button>'+
        '<p class="ontology-label">Functies van '+esc(label(i).toLowerCase())+'</p>'+
        roles.map(role=>{
            const n=functionRecipeIds(role,i).length;
            if(role===f)return '<p class="ontology-current"><span>'+esc(label(role))+'</span>'+functionNavCount(n)+'</p>';
            return '<button class="ontology-parent ingredient-child" data-function="'+esc(role)+'" data-ingredient="'+esc(i)+'"><span class="refinement-arrow" aria-hidden="true">↳</span><span>'+esc(label(role))+'</span>'+functionNavCount(n)+'</button>';
        }).join('')+
        '<div class="function-overview-link"><button data-detail="'+esc(f)+'">Bekijk alle ingrediënten voor deze functie</button></div></aside>';
    return functionDetailLayout(nav,label(i)+' als '+label(f).toLowerCase(),
        'In deze gerechten vervult '+label(i).toLowerCase()+' deze culinaire functie.',ids);
}
function functionOverviewPage(f,inline=false) {
    const ids=functionRecipeIds(f);
    const ingredients=[...new Set(ids.flatMap(id=>R[id].rows.filter(row=>row.f.some(x=>desc(x,f))).map(row=>row.i)))]
        .sort((a,b)=>label(a).localeCompare(label(b),'nl'));
    const nav='<aside class="facet ingredient-page-nav function-page-nav"><h3>Ingrediënten</h3>'+
        '<p class="ontology-label">Ingrediënten met deze functie</p>'+
        ingredients.map(i=>'<button class="ontology-parent ingredient-child" data-function="'+esc(f)+'" data-ingredient="'+esc(i)+'"><span class="refinement-arrow" aria-hidden="true">↳</span><span>'+esc(label(i))+'</span>'+functionNavCount(functionRecipeIds(f,i).length)+'</button>').join('')+
        '</aside>';
    return functionDetailLayout(nav,label(f),C[f].scope,ids,inline);
}
function render(){
 if(!detail){functionContext=null;detailHistory=[];ingredientFromRecipe=null}
 $('#chips').innerHTML=chips()+criteria.filter(c=>c.origin).map(c=>'<div class="country-notice">'+esc(c.origin)+' valt op onze kaart binnen '+esc(criterionLabel(c))+'. '+(c.mode==='exclude'?'De hele regio wordt uitgesloten.':'De zoekselectie betreft de hele culinaire regio, niet alleen dit land.')+'</div>').join('');
 const mapVisible=!detail&&view==='map';
 const searchActive=!!detail||exploring||criteria.length>0||view!=='map';
 const dishResults=!detail&&view==='dishes'&&(found().length>0||multiFacetGroup('regio')||multiFacetGroup('gerechtsoort')||criteria.some(c=>c.mode==='must'&&(c.refineParent||c.keys.length===1&&C[c.keys[0]]?.kind==='ingrediënt')));
 const ingredientResults=detail ? ['ingrediënt','functie'].includes(C[detail]?.kind) : view==='ingredients'&&activeIngredients().length===1;
 $('#detail').classList.toggle('ingredient-detail-mode',!!detail&&ingredientResults);
 $('#wc-controls').classList.toggle('wc-search-active',searchActive);
 $('#wc-controls').classList.toggle('wc-dish-results',!!(dishResults||ingredientResults));
 $('#wc-content').classList.toggle('wc-search-active',searchActive);
 $('#wc-content').classList.toggle('wc-dish-results',!!(dishResults||ingredientResults));
 $('#wc-map-controls').classList.toggle('wc-hidden',!mapVisible||(!exploring&&!criteria.length));
 $('#wc-mode-controls').classList.toggle('wc-hidden',!criteria.length);
 $('#wc-start-hint').classList.toggle('wc-hidden',criteria.length>0);
 if(!criteria.length)$('#mode').value='must';
 for(const el of document.querySelectorAll('.hero-atlas,.landscape-divider,.featured-region'))el.classList.toggle('wc-hidden',!mapVisible);
 $('#results').classList.toggle('hidden',!!detail);
 $('#detail').classList.toggle('hidden',!detail);
 document.querySelectorAll('[data-view]').forEach(x=>{x.classList.toggle('active',x.dataset.view===view);x.setAttribute('aria-current',x.dataset.view===view?'page':'false')});
 if(detail){$('#detail').innerHTML=functionContext?functionPage():detailPage(detail);return}
 $('#results').innerHTML=results();
 const ids=found(),regs=new Set(ids.flatMap(id=>R[id].regions));
 document.querySelectorAll('#world-map [data-reg]').forEach(el=>{
  el.classList.toggle('dim',criteria.length>0&&!regs.has(el.dataset.reg));
  el.classList.toggle('hit',criteria.length>0&&regs.has(el.dataset.reg));
  el.classList.toggle('selected',criteria.some(c=>c.mode==='must'&&c.keys.some(k=>C[k].kind==='regio'&&desc(el.dataset.reg,k))));
 });
 $('#mapinfo').textContent=criteria.length?ids.length+' gerechten in '+regs.size+' culinaire regio’s · selecteer een regio om te verfijnen.':'Kies een regio. Gebruik Ctrl/Cmd-klik of de optie Meerdere regio’s selecteren.';
 const current=criteria.flatMap(c=>c.mode==='must'?c.keys:[]).filter(k=>C[k].kind==='regio');
 if(current.length===1){$('#mapinfo').insertAdjacentHTML('beforeend',' <button data-detail='+JSON.stringify(current[0])+'>Bekijk regio</button>')}
 else if(current.length>1)$('#mapinfo').insertAdjacentHTML('beforeend',' <span class="caption">'+esc(current.map(label).join(' of '))+'</span>');
 if(mapVisible){if(!lastRegion)lastRegion=current.filter(isConcreteRegion).at(-1)||null;if(lastRegion)toonRegioInfo(lastRegion.slice(4));}
}
function editDistance(a,b){let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(n[j-1]+1,p[j]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=n}return p[b.length]}
function suggestions(q){q=norm(q);if(!q)return [];let ranks=Object.entries(C).map(([k,c])=>{let n=norm(c.label),as=c.aliases.map(norm);let rank=n===q?0:as.includes(q)?1:n.startsWith(q)?2:as.some(a=>a.startsWith(q))?3:n.includes(q)?4:as.some(a=>a.includes(q))?5:99;return [k,rank]}).filter(x=>x[1]<99).sort((a,b)=>a[1]-b[1]||label(a[0]).localeCompare(label(b[0]),'nl'));if(ranks.length||q.length<4)return ranks.map(x=>x[0]);return Object.keys(C).filter(k=>[C[k].label,...C[k].aliases].some(x=>{let n=norm(x);return [n,n.split(' ')[0]].some(v=>Math.abs(v.length-q.length)<=1&&editDistance(q,v)<=1)})).sort((a,b)=>label(a).localeCompare(label(b),'nl')).slice(0,12)}
function countryMatch(k,term){let c=C[k],q=norm(term);if(!c||!q)return null;let exact=c.countryAliases?.find(a=>norm(a)===q);if(exact)return exact;if(norm(c.label).startsWith(q))return null;let hits=c.countryAliases?.filter(a=>norm(a).startsWith(q))||[];return hits.length===1?hits[0]:null}
function showSuggestions(){let q=$('#q').value, term=q.split(',').pop().trim(), all=suggestions(term), html='', groups=[['ingrediënt','Ingrediënten en categorieën'],['gerecht','Gerechten'],['regio','Culinaire regio’s'],['gerechtsoort','Gerechtsoorten'],['functie','Culinaire functies']];suggestionIds=[];for(let [kind,title] of groups){let list=all.filter(k=>C[k].kind===kind).slice(0,5);if(!list.length)continue;html+='<h4>'+title+'</h4>'+list.map(k=>{suggestionIds.push(k);let country=kind==='regio'?countryMatch(k,term):null;let r=kind==='gerecht'?regionNames(k.slice(7)):'';return country?'<button class="country-suggestion" data-suggest="'+esc(k)+'" data-country="'+esc(country)+'"><span><strong>'+esc(country)+' → '+esc(label(k))+'</strong><small>Op onze wereldkaart valt '+esc(country)+' binnen deze culinaire regio. Je zoekt in de hele regio.</small></span></button>':'<button data-suggest="'+esc(k)+'"><span>'+esc(label(k))+'</span><small>'+esc(r)+'</small></button>'}).join('')}$('#suggest').innerHTML=html;selectedSuggestion=-1}
// Alleen een eerste zoekopdracht vanaf Home opent automatisch Gerechten.
function keepSearchView(){return exploring||criteria.length>0}
function submit(){let q=$('#q').value.trim();if(!q)return;let parts=q.split(',').map(s=>s.trim()).filter(Boolean),keys=[];for(let p of parts){let hits=suggestions(p).filter(k=>[C[k].label,...C[k].aliases].some(x=>norm(x)===norm(p)));if(hits.length!==1){status('Kies een suggestie voor “'+p+'”. Volledige natuurlijke-taalvragen zijn nog niet geïmplementeerd.');showSuggestions();return}keys.push(hits[0])}for(let k of keys)add(k,$('#mode').value,keepSearchView());$('#q').value='';$('#suggest').innerHTML=''}
$('#q').addEventListener('input',()=>{status();showSuggestions()});$('#q').addEventListener('keydown',e=>{if(e.key==='Escape')$('#suggest').innerHTML='';if(e.key==='Enter'){e.preventDefault();submit()}if(e.key==='ArrowDown'){e.preventDefault();let b=$('#suggest button');if(b)b.focus()}});
$('#suggest').addEventListener('keydown',e=>{let buttons=[...$('#suggest').querySelectorAll('button')],i=buttons.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();buttons[(i+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus()}else if(e.key==='Escape'){e.preventDefault();$('#suggest').innerHTML='';$('#q').focus()}});
$('#submit').onclick=submit;$('#home').onclick=e=>{e.preventDefault();criteria=[];detail=null;functionContext=null;cardLayout='4';$('#multi-region').checked=false;try{sessionStorage.removeItem(SESSION_KEY)}catch(_){};setView('map',false)};
document.addEventListener('click',e=>{
 let nav=e.target.closest('.atlas-nav [data-view]');
 if(nav){e.preventDefault();setView(nav.dataset.view);return}
 let recipe=e.target.closest('a[data-recipe]');
 if(recipe){saveReturn();return}
 let b=e.target.closest('.wc-ui button');if(!b){if(!e.target.closest('.search-wrap'))$('#suggest').innerHTML='';return}let d=b.dataset;
if(d.layout){cardLayout=d.layout;render();return}if(d.view){setView(d.view);return}if(d.suggest){add(d.suggest,$('#mode').value,keepSearchView(),d.country||null);return}if(d.resetRefinement){resetRefinement(d.resetRefinement);return}if(d.broadenFrom&&d.broadenTo){broadenIngredient(d.broadenFrom,d.broadenTo);return}if(d.refineParent&&d.refineChild){toggleRefinement(d.refineParent,d.refineChild);return}if(d.scopedFunction&&d.functionIngredients){try{addScopedFunction(d.scopedFunction,JSON.parse(d.functionIngredients))}catch(e){status('Dit functiefilter kon niet worden toegepast.')}return}if(d.facetKind&&d.facetKey){toggleMultiFacet(d.facetKind,d.facetKey);return}if(d.add){add(d.add,'must',d.stay==='1');return}if(d.ontologyFrom&&d.detail){navigateIngredient(d.ontologyFrom,d.detail);return}if(d.detail){openDetail(d.detail);return}if(d.function){openFunction(d.function,d.ingredient);return}if(d.scope){detailScope=d.scope;render();return}if(d.removeOption!==undefined&&d.optionKey){removeChip(+d.removeOption,d.optionKey);return}if(d.remove!==undefined){removeChip(+d.remove);return}if(b.id==='reset'){criteria=[];detail=null;detailScope='selection';limit=24;status();render()}if(b.id==='back'){goBack();return}if(d.more){limit+=24;render()}});
let rs=Object.keys(C).filter(k=>k.startsWith('reg:')&&C[k].parents.length).sort((a,b)=>label(a).localeCompare(label(b),'nl'));$('#region-select').innerHTML+='<optgroup label="Culinaire regio’s">'+rs.map(k=>'<option value="'+esc(k)+'">'+esc(label(k))+'</option>').join('')+'</optgroup>';
function mapMulti(e){return !!(e?.ctrlKey||e?.metaKey||$('#multi-region').checked)}$('#region-select').onchange=e=>{if(e.target.value)mapSelect(e.target.value,mapMulti(e));e.target.value=''};$('#world-map').addEventListener('click',e=>{let el=e.target.closest('[data-reg]');if(el)mapSelect(el.dataset.reg,mapMulti(e))});let hoveredRegion=null;
function isConcreteRegion(k){return C[k]?.kind==='regio'&&C[k].parents.length>0}
function hoverRegion(k){if(hoveredRegion===k)return;hoveredRegion=k;document.querySelectorAll('#world-map [data-reg]').forEach(el=>el.classList.toggle('hover-region',!!k&&el.dataset.reg===k));let el=$('#maphover');if(!k){el.textContent='';return}if(isConcreteRegion(k)){lastRegion=k;toonRegioInfo(k.slice(4))}let n=found().filter(id=>R[id].regions.includes(k)).length;el.textContent=label(k)+' · '+n+' '+(n===1?'gerecht':'gerechten')+(criteria.length?' in je selectie':' in World Cuisine')}
function targetRegion(node){return node?.closest?.('[data-reg]')?.dataset.reg||null}
$('#world-map').addEventListener('pointerover',e=>hoverRegion(targetRegion(e.target)));
$('#world-map').addEventListener('pointerout',e=>{let next=targetRegion(e.relatedTarget);if(next!==hoveredRegion)hoverRegion(next)});
$('#world-map').addEventListener('pointerleave',()=>hoverRegion(null));
$('#world-map').addEventListener('focusin',e=>hoverRegion(targetRegion(e.target)));
$('#world-map').addEventListener('focusout',e=>hoverRegion(targetRegion(e.relatedTarget)));
$('#world-map').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){let el=e.target.closest('[data-reg]');if(el){e.preventDefault();mapSelect(el.dataset.reg,mapMulti(e))}}});restoreReturn();
const params=new URLSearchParams(location.search), hash=new URLSearchParams(location.hash.slice(1));
const legacy=params.get('regio');
if(legacy&&C['reg:'+legacy]&&!criteria.length)criteria=[{mode:'must',keys:['reg:'+legacy]}];
const concept=hash.get('concept');
if(concept&&C[concept]&&C[concept].kind!=='gerecht'){detail=concept;functionContext=null;detailScope='selection';const referring=hash.get('recept');if(C[concept].kind==='ingrediënt'&&R[referring]&&matches(referring,concept))ingredientFromRecipe=referring}
if(location.hash==='#zoek'){detail=null;functionContext=null;view='dishes';exploring=true}
document.addEventListener('wc-map-ready',render);
$('#q').disabled=false;$('#submit').disabled=false;status();
render();
if(location.hash==='#zoek')$('#q').focus();
if(location.hash==='#zoek'||concept)history.replaceState(null,'',location.pathname+location.search);
} catch(error) {
 console.error('World Cuisine zoekmodule:',error);
 statusElement.textContent='De zoekindex is tijdelijk niet beschikbaar. Recepten blijven bereikbaar.';
 try {
  await receptenGereed;
  const renderFallback=ids=>{document.querySelector('#results').innerHTML='<div class="recept-grid">'+ids.map(id=>{const r=recepten[id];const a=document.createElement('a');a.className='recept-card';a.href=r.url;a.textContent=r.titel;return a.outerHTML}).join('')+'</div>'};
  renderFallback(Object.keys(recepten));
  document.querySelector('#world-map').addEventListener('click',e=>{const reg=e.target.closest('[data-reg]')?.dataset.reg?.slice(4);if(reg){toonRegioInfo(reg);renderFallback(regioRecepten[reg]||[])}});
 } catch(_) {statusElement.textContent='De recepten konden niet worden geladen. Controleer de verbinding.'}
}
})();
