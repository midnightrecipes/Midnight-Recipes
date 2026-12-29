(function(){
'use strict';
const recipes=window.MIDNIGHT_RECIPES||[]; {const FULL=window.MIDNIGHT_RECIPE_FULL||{};recipes.forEach((x,i)=>{if(FULL[x.slug])recipes[i]=FULL[x.slug]})}
const sources=window.MIDNIGHT_SOURCES||[];
function cutieText(value){return String(value??'').replace(/&/g,' and ').replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[–—]/g,'-').replace(/…/g,'...').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\x00-\x7F]/g,'').replace(/\s+/g,' ').trim()}
const courses=window.MIDNIGHT_COURSES||[];
const cuisineGroups=window.MIDNIGHT_CUISINES||{};
const usualsCategories=window.MIDNIGHT_USUALS_CATEGORIES||[];
const depth=Number(document.body.dataset.depth||0), root=depth?'../'.repeat(depth):'./';
let imageManifest={};
function imageData(r){const slug=String(r?.slug||'').toLowerCase();const auto=imageManifest[slug]||(window.MIDNIGHT_IMAGES_EMBEDDED?{hero:r.heroImage,recipe:r.recipeImage,steps:(r.imageInfo||{}).steps||{}}:{});const base=slug?`images/recipes/${slug}/`:'';return {heroImage:auto.hero||r.heroImage||(base?base+'hero.jpg':''),recipeImage:Object.keys(auto).length?(auto.recipe||''):(r.recipeImage||(base?base+'recipe.jpg':'')),steps:auto.steps||{}}}
function resolvedStepImages(s,r,index){const stepNo=String(s?.number||index+1).replace(/\D/g,'')||String(index+1);const auto=imageData(r).steps?.[stepNo.padStart(2,'0')];if(Array.isArray(auto)&&auto.length)return auto.filter(Boolean);return Array.isArray(s?.stepImages)?s.stepImages.filter(Boolean):(Array.isArray(s?.stepPhotos)?s.stepPhotos.filter(Boolean):[])}
const page=document.body.dataset.page, app=document.getElementById('app');
const SITE_NAME='MIDNIGHT RECIPES';
const SITE_URL='https://midnightrecipes.com';
const DEFAULT_SHARE_IMAGE=SITE_URL+'/images/og-default.jpg';
const defaultDesc=document.querySelector('meta[name="description"]')?.content||'';
const reviewsEnabled=!!window.MIDNIGHT_SITE?.reviewsEnabled;
const SUPABASE_URL='https://jlblqtsaevwzyfpvedhu.supabase.co';
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_4mZYNelWFm_RWqSyeHO_wA_14wWRSfd';
const TURNSTILE_SITE_KEY='0x4AAAAAAFZACCseCGSSHBOl';
const reviewStatsCache=new Map();
async function fetchSharedReviews(slug){
  const url=SUPABASE_URL+'/rest/v1/recipe_reviews?select=id,rating,reviewer_name,comment,created_at,admin_reply,admin_reply_at&recipe_slug=eq.'+encodeURIComponent(slug)+'&is_visible=eq.true&order=created_at.desc&limit=100';  const response=await fetch(url,{headers:{apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+SUPABASE_PUBLISHABLE_KEY}});
  if(!response.ok)throw new Error('Unable to load reviews ('+response.status+').');
  return await response.json();
}
let turnstileScriptPromise;
function ensureTurnstile(){
  if(window.turnstile)return Promise.resolve();
  if(turnstileScriptPromise)return turnstileScriptPromise;
  turnstileScriptPromise=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async=true;
    script.onload=()=>window.turnstile?resolve():reject(new Error('Turnstile unavailable'));
    script.onerror=()=>reject(new Error('Turnstile failed to load'));
    document.head.appendChild(script);
  });
  return turnstileScriptPromise;
}

const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const getFavs=()=>{try{const a=JSON.parse(store.get('mr-favorites')||'[]');return Array.isArray(a)?a:[]}catch(e){return []}};
const setFavs=a=>store.set('mr-favorites',JSON.stringify(a));
function setMeta(title,desc){const full=title?`${title} | ${SITE_NAME}`:SITE_NAME;const d=desc||defaultDesc;document.title=full;document.querySelector('meta[name="description"]')?.setAttribute('content',d);document.querySelector('meta[property="og:title"]')?.setAttribute('content',full);document.querySelector('meta[property="og:description"]')?.setAttribute('content',d)}
function setCanonical(url){let link=document.querySelector('link[rel="canonical"]');if(!link){link=document.createElement('link');link.rel='canonical';document.head.appendChild(link)}link.href=url;let og=document.querySelector('meta[property="og:url"]');if(!og){og=document.createElement('meta');og.setAttribute('property','og:url');document.head.appendChild(og)}og.setAttribute('content',url)}
const CANONICAL_PARAMS={'pages/source.html':['value'],'pages/cuisine.html':['value'],'pages/meal.html':['value'],'pages/usuals.html':['category'],'recipes/index.html':['tag'],'recipes/':['tag']};
function setCanonicalFromLocation(){const m=location.pathname.match(/((?:pages|recipes)\/[^/]*)$/);const path=m?m[1]:'';const q=new URLSearchParams();(CANONICAL_PARAMS[path]||[]).forEach(k=>{const v=new URLSearchParams(location.search).get(k);if(v)q.set(k,v)});const qs=q.toString();setCanonical(SITE_URL+'/'+path+(qs?'?'+qs:''))}
function setShareImage(url,portrait=false){const put=(attr,key,val)=>{let m=document.querySelector(`meta[${attr}="${key}"]`);if(!m){m=document.createElement('meta');m.setAttribute(attr,key);document.head.appendChild(m)}m.setAttribute('content',val)};put('property','og:image',url);put('name','twitter:image',url);put('name','twitter:card',portrait?'summary':'summary_large_image')}
function setNoindex(){if(document.querySelector('meta[name="robots"]'))return;const m=document.createElement('meta');m.name='robots';m.content='noindex';document.head.appendChild(m)}
const slugify=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
const hasMeaningfulValue=v=>{if(v===null||v===undefined)return false;const t=String(v).trim().toLowerCase();return t!==''&&t!=='n/a'&&t!=='na';};
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const href=(path,q)=>root+path+(q?('?'+new URLSearchParams(q).toString()):'');
const star=()=>'<svg class="mrstar" aria-hidden="true"><use href="#mrstar"></use></svg>';
const canonicalCourse=r=>r.course||'';
const courseValues=r=>Array.isArray(r.categories)?r.categories.filter(Boolean):[canonicalCourse(r)].filter(Boolean);
const courseFilterValue=value=>courses.find(c=>String(c).toLowerCase()===String(value).toLowerCase()||String(c).toLowerCase().replace(/s$/,'')===String(value).toLowerCase().replace(/s$/,''))||value;
const cuisineValues=r=>[r.cuisine,r.cuisineSecondary,r.cuisineTertiary,...(Array.isArray(r.cuisines)?r.cuisines:[]),...splitFooterValues(r.footerCuisine)].filter(Boolean);
const courseDisplay=r=>r.courseDisplay||courseValues(r).join(', ');
const searchText=r=>[
  r.title,r.slug,r.source,r.sourceSecondary,r.original,r.dish,r.cuisine,r.cuisineSecondary,r.cuisineTertiary,...(Array.isArray(r.cuisines)?r.cuisines:[]),
  canonicalCourse(r),r.footerInspiredBy,r.footerCuisine,r.footerCourse,
  ...(r.categories||[]),...(r.tags||[]),r.description,
  ...(r.ingredients||[]).map(x=>x.item||''),
  ...(r.mainIngredients||[]),r.usualsCategory
].filter(hasMeaningfulValue).join(' ').toLowerCase();
/* ---------- Japanese version ----------
   A page with <html lang="ja"> shows a translated copy of the recipe. Quantities, times, photos and links always come from the
   English data; only the words come from assets/js/ja/<slug>.js, plus a few fixed labels from assets/js/ja-ui.js. */
const LANG=(document.documentElement&&document.documentElement.lang==='ja')?'ja':'en';
const JA_UI=window.MIDNIGHT_JA_UI||{ui:{},attrs:{},names:{}};
function jaTime(s){return String(s).replace(/(\d+)\s*(?:hrs?|hours?)/gi,'$1時間').replace(/(\d+)\s*(?:mins?|minutes?)/gi,'$1分').replace(/時間\s+(?=\d)/g,'時間').replace(/\s*\+\s*$/,'以上').replace(/\s*\(optional\)/i,'（お好みで）')}
function jaServes(s){return /^[\d\s.,–—\-/]+$/.test(String(s).trim())?String(s).trim().replace(/\s*[-–—]\s*/,'〜')+'人分':s}
function jaUnits(t){const N='(\\d+(?: \\d+\\/\\d+)?|\\d+\\/\\d+|\\d+\\.\\d+)',R=`${N}(?:\\s?[–-]\\s?${N})?`;
  return t.replace(new RegExp(`\\b(${R}) cups?\\b`,'g'),'$1カップ').replace(new RegExp(`\\b(${R}) tbsp\\b`,'g'),'大さじ$1').replace(new RegExp(`\\b(${R}) tsp\\b`,'g'),'小さじ$1')
    .replace(/\b1 pinch\b/g,'ひとつまみ').replace(new RegExp(`\\b(${R}) pinch(?:es)?\\b`,'g'),'$1つまみ').replace(new RegExp(`\\b(${R}) large\\b`,'g'),'$1個')}
function jaNames(t){const parts=t.split(/,\s*/);const n=JA_UI.names||{};return parts.every(p=>n[p])?parts.map(p=>n[p]).join('、'):(n[t]!==undefined?n[t]:undefined)}
function localizeHtml(html){
  if(LANG!=='ja')return html;
  const U=JA_UI.ui||{},A=JA_UI.attrs||{};
  html=html.replace(/>([^<>]+)</g,(m,text)=>{const k=text.trim();if(!k)return m;let v=U[k];if(v===undefined)v=jaNames(k);
    if(v===undefined){const colon=k.match(/^(:\s*)(.*)$/);if(colon&&!/[぀-ヿ一-鿿]/.test(colon[2])){const u=jaUnits(colon[2]);if(u!==colon[2])return '>'+text.replace(colon[2],u)+'<'}
      const u=jaUnits(k);return u!==k?'>'+text.replace(k,u)+'<':m}
    return '>'+text.replace(k,v)+'<'});
  html=html.replace(/\b(aria-label|title|placeholder)="([^"]*)"/g,(m,attr,val)=>{let v=A[val];
    if(v===undefined){const s=val.match(/^(\d) stars?$/);if(s)v='星'+s[1];const f=val.match(/^Ingredient File: (.*)$/);if(f)v='材料ファイル：'+f[1]}
    return v===undefined?m:`${attr}="${v}"`});
  return html;
}
function translateRecipe(r,t){
  const o=Object.assign({},r);
  for(const k of ['description','dish','heroImageAlt','recipeImageAlt','story','storyQuote','usualIntro','foundInIntro'])if(t[k]!==undefined)o[k]=t[k];
  o.titleJa=t.title||r.title;
  o.statsEn=r.stats;
  const st=Object.assign({},r.stats||{});
  for(const k of ['prep','cook','chill','total'])if(st[k])st[k]=jaTime(st[k]);
  if(st.serves)st.serves=(t.stats&&t.stats.serves)||jaServes(st.serves);
  if(t.stats&&t.stats.pan)st.pan=t.stats.pan;
  o.stats=st;
  o.ingredients=(r.ingredients||[]).map(i=>(i.group!==undefined&&i.item===undefined)?Object.assign({},i,{groupJa:(t.ingredientGroups||{})[i.group]||i.group}):Object.assign({},i,{itemJa:(t.ingredientItems||{})[i.item]||i.item}));
  if(Array.isArray(t.ingredientFile)&&Array.isArray(r.ingredientFile)){
    o.ingredientFile=r.ingredientFile.map((g,i)=>{const x=t.ingredientFile[i];return x?Object.assign({},g,{nameJa:x.name,tag:x.tag!==undefined?x.tag:g.tag,details:x.details||g.details}):g});
    o._fileJa=Object.fromEntries(r.ingredientFile.map((g,i)=>[g.name,(t.ingredientFile[i]||{}).name||g.name]));
  }
  o.steps=(r.steps||[]).map((s,i)=>{const x=(t.steps||[])[i];if(!x)return s;const n=Object.assign({},s,{title:x.title||s.title,paragraphs:x.paragraphs||s.paragraphs});if(x.stepNote!==undefined)n.stepNote=x.stepNote;if(x.stepImageAlts)n.stepImageAlts=x.stepImageAlts;return n});
  if(t.notes)o.notes=t.notes;
  if(t.finePrint)o.finePrint=Object.fromEntries(t.finePrint);
  return o;
}
function langSwitchHtml(r){
  if(LANG==='ja')return `<a class="lang-switch" href="${href('recipes/'+encodeURIComponent(r.slug)+'/')}" hreflang="en" lang="en">English</a>`;
  return (window.MIDNIGHT_JA_LIVE||[]).includes(r.slug)?`<a class="lang-switch" href="${href('ja/recipes/'+encodeURIComponent(r.slug)+'/')}" hreflang="ja" lang="ja">日本語</a>`:'';
}
const pageUrl=r=>`${SITE_URL}${LANG==='ja'?'/ja':''}/recipes/${encodeURIComponent(r.slug)}/`;
/* Search text (descriptions, ingredient names, times ...) lives in recipes-search.js and is fetched the first time Search is used. */
let searchState=(recipes.length&&recipes[0].description!==undefined)?true:null;   // full objects (build scripts) already have everything
function searchReady(){return searchState===true}
function applySearchData(){const S=window.MIDNIGHT_SEARCH||{};recipes.forEach(r=>{const x=S[r.slug];if(x)for(const k in x)if(r[k]===undefined)r[k]=x[k]});searchState=true}
function loadSearchData(){
  if(searchState===true)return Promise.resolve();
  if(searchState)return searchState;
  if(window.MIDNIGHT_SEARCH){applySearchData();return Promise.resolve()}
  searchState=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=root+'assets/js/recipes-search.js';
    s.onload=()=>{applySearchData();resolve()};s.onerror=()=>{searchState=null;reject(new Error('search data missing'))};document.head.appendChild(s)});
  return searchState;
}
const searchMatches=(r,query)=>{
  const text=searchText(r);
  const tokens=String(query||'').trim().toLowerCase().split(/\s+/).filter(Boolean);
  if(!tokens.length)return false;
  return tokens.every(token=>{
    const escaped=token.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`,'i').test(text);
  });
};
function imageErrorHandler(fallbackClass='',optional=false){return `const pic=this.closest('picture'),srcEl=pic&&pic.querySelector('source');if(srcEl){srcEl.remove();const u=this.getAttribute('src');this.removeAttribute('src');this.setAttribute('src',u);return;}let i=Number(this.dataset.extI||0);if(this.dataset.origExt===undefined){const mm=this.src.match(/\\.(?:jpe?g)$/i);this.dataset.origExt=mm?mm[0]:'';}const E=['.jpg','.JPG','.jpeg','.JPEG'].filter(x=>x!==this.dataset.origExt);if(i<E.length){this.dataset.extI=String(i+1);this.src=this.src.replace(/\\.(?:jpe?g)$/i,E[i]);}else{const f=this.closest('.photo-frame');if(f){${optional?`f.remove();`:`f.outerHTML='<div class=\\'ph ${fallbackClass}\\'></div>';`}}}`}


function listPhoto(r,eager=false,alt=''){
  const source=imageData(r).heroImage;
  if(!source)return '<div class="ph"></div>';
  const optimized=/^images\/recipes\/[^/]+\/hero\.jpg$/i.test(source);
  const webp=optimized?source.replace(/\.jpg$/i,'-list.webp'):'';
  return `<div class="photo-frame"><picture>${webp?`<source srcset="${esc(root+webp)}" type="image/webp">`:''}<img class="photo" ${eager?'loading="eager" fetchpriority="high"':'loading="lazy"'} decoding="async" src="${esc(root+source)}" alt="${esc(alt)}" onerror="${imageErrorHandler('',false)}"></picture></div>`;
}

function cardPhoto(r,eager=false,alt=''){return listPhoto(r,eager,alt)}

function card(r,usualsContext=false,eager=false,heading='h3'){
  const media=usualsContext
    ? listPhoto(r,eager,r.heroImageAlt||r.title)
    : cardPhoto(r,eager,'');

  return `<article class="category-card card"><a href="${(root+'recipes/'+encodeURIComponent(r.slug)+'/')}">${media}<${heading} class="name">${esc(r.title)}</${heading}></a></article>`;
}

function cards(list,usualsContext=false,eagerFirst=false,heading='h3'){
  return list.length
    ? `<div class="category-grid">${list.map((r,i)=>card(r,usualsContext,eagerFirst&&i===0,heading)).join('')}</div>`
    : '<p class="empty-state">No recipes here yet</p>';
}
function sortedAll(){return recipes.map((r,index)=>({r,index})).sort((a,b)=>String(b.r.dateAdded||'').localeCompare(String(a.r.dateAdded||''))||b.index-a.index).map(x=>x.r)}
function sorted(){return sortedAll().filter(r=>!r.isUsuals)}
function reviewStats(r){return reviewStatsCache.get(r.slug)||{avg:0,count:0}}
function sortRecipes(list,sort='latest'){
  const base=list.map((r,index)=>({r,index}));
  if(sort==='az')return base.sort((a,b)=>a.r.title.localeCompare(b.r.title,undefined,{sensitivity:'base'})||a.index-b.index).map(x=>x.r);
  if(sort==='za')return base.sort((a,b)=>b.r.title.localeCompare(a.r.title,undefined,{sensitivity:'base'})||a.index-b.index).map(x=>x.r);
  if(sort==='popular')return base.map(x=>{const s=reviewStats(x.r);return {...x,avg:s.avg,count:s.count}}).sort((a,b)=>b.avg-a.avg||b.count-a.count||String(b.r.dateAdded||'').localeCompare(String(a.r.dateAdded||''))||b.index-a.index).map(x=>x.r);
  if(sort==='oldest')return base.sort((a,b)=>String(a.r.dateAdded||'').localeCompare(String(b.r.dateAdded||''))||a.index-b.index).map(x=>x.r);
  return base.sort((a,b)=>String(b.r.dateAdded||'').localeCompare(String(a.r.dateAdded||''))||b.index-a.index).map(x=>x.r);
}
function filterRecipes(type,value){const v=String(value||'').trim().toLowerCase();if(type==='usuals'){return recipes.filter(r=>r.isUsuals&&(!v||String(r.usualsCategory||'').toLowerCase()===v))}const pool=type==='search'?recipes:recipes.filter(r=>!r.isUsuals);if(!v)return pool;return pool.filter(r=>{if(type==='source')return [r.source,r.sourceSecondary,...(Array.isArray(r.sources)?r.sources:[])].filter(Boolean).some(x=>String(x).toLowerCase()===v);if(type==='course'){const target=String(courseFilterValue(value)).toLowerCase();return courseValues(r).some(x=>String(x).toLowerCase()===target)||splitFooterValues(r.footerCourse).some(x=>String(courseFilterValue(x)).toLowerCase()===target)}if(type==='cuisine')return cuisineValues(r).some(x=>String(x).toLowerCase()===v);return searchMatches(r,v)})}
function listSortValue(){const value=new URLSearchParams(location.search).get('sort')||'latest';return ['popular','latest','oldest','az','za'].includes(value)?value:'latest'}
function bindListSort(){const select=document.querySelector('[data-sort]');if(!select)return;select.addEventListener('change',()=>{const p=new URLSearchParams(location.search);p.set('sort',select.value);location.href=location.pathname+'?'+p.toString()})}
function sortControl(sort){return `<div class="sort-control" style="display:flex;align-items:center;justify-content:flex-end;gap:8px;margin:0 0 18px;font-size:15px"><label for="recipeSort">Sort:</label><select id="recipeSort" data-sort aria-label="Sort recipes" style="font:inherit;background:transparent;border:1px solid var(--line);padding:6px 9px"><option value="popular"${sort==='popular'?' selected':''}>Popular</option><option value="latest"${sort==='latest'?' selected':''}>Latest</option><option value="oldest"${sort==='oldest'?' selected':''}>Oldest</option><option value="az"${sort==='az'?' selected':''}>A–Z</option><option value="za"${sort==='za'?' selected':''}>Z–A</option></select></div>`}
function top(){const latest=sortedAll().slice(0,4);const holidayStaples=sorted().filter(r=>Array.isArray(r.tags)&&r.tags.includes('Holiday Staples')).slice(0,4);
app.innerHTML=`<div class="wrap"><h1 class="visually-hidden">MIDNIGHT RECIPES</h1>
<div class="home-tagline"><p>Food we find. Recipes we recreate.</p><p>Stories from our midnight kitchen.</p></div>${holidayStaples.length?`<section class="section"><h2 class="h2">${star()}Holiday Staples</h2><p class="filter-subtitle">Midnight before the party? Don't panic. There's still time to make these holiday favourites!</p>${cards(holidayStaples,true,true)}<p class="viewall"><a href="${href('recipes/index.html',{tag:'Holiday Staples'})}">View all</a></p></section>`:''}<section class="section"><h2 class="h2">${star()}Midnight Dispatches</h2>
${cards(latest,true,true)}<p class="viewall"><a href="${href('recipes/index.html')}">View all</a></p></section><section class="section"><h2 class="h2">${star()}Where did the idea come from?</h2><p class="filter-subtitle">Browse recipes by what inspired them.</p><div class="sources">${sources.map(s=>{const r=sorted().find(x=>x.source===s||x.sourceSecondary===s||(Array.isArray(x.sources)&&x.sources.includes(s)));return `<div class="tile"><a href="${categoryLink('source',s)}">${r&&imageData(r).heroImage?`<div class="photo-frame"><img class="photo" loading="lazy" decoding="async" src="${esc(root+imageData(r).heroImage)}" alt="${esc(r.title)}" onerror="${imageErrorHandler('sm')}"></div>`:'<div class="ph sm"></div>'}<p class="source-name">${esc(cutieText(s))}</p></a>${r?`<p class="source-latest"><a href="${(root+'recipes/'+encodeURIComponent(r.slug)+'/')}">${esc(r.title)}</a></p>`:'<p class="source-empty">No recipes here yet</p>'}</div>`}).join('')}</div></section><section class="section"><h2 class="h2">${star()}About</h2><div class="about"><div class="about-photo home-about-photo">${window.MIDNIGHT_SITE?.aboutImages?.aboutRecipes?`<img class="photo" loading="lazy" decoding="async" src="${esc(root+window.MIDNIGHT_SITE.aboutImages.aboutRecipes)}" alt="MIDNIGHT KITCHEN">`:''}</div><div><p>Hi, my name is Mitsuka. I cook after dark. This is a collection of recipes inspired by restaurants, travels, memories, traditions, and whatever catches my curiosity late at night.</p><p class="more"><a href="${href('pages/about.html')}">Learn more</a></p></div></div></section></div>`}
function listPage(title,list,sub='',opts={}){setMeta(opts.metaTitle||title,opts.metaDesc||`${title}: ${list.length} recipe${list.length===1?'':'s'} from ${SITE_NAME}.`);setCanonicalFromLocation();const sort=listSortValue();const usualsContext=list.length>0&&list.every(r=>r.isUsuals);app.innerHTML=`<div class="wrap"><section class="section">${opts.crumb||''}<h1 class="h2">${star()}${esc(title)}</h1>${sub?`<p class="filter-subtitle">${esc(sub)}</p>`:''}${sortControl(sort)}${cards(sortRecipes(list,sort),usualsContext,false,'h2')}</section></div>`;bindListSort()}
function notFound(msg){setMeta('Page not found');const m=document.createElement('meta');m.name='robots';m.content='noindex';document.head.appendChild(m);app.innerHTML=`<div class="wrap"><section class="section"><h1 class="h2">${star()}Page not found</h1><p class="body-copy">${esc(msg)}</p><p class="body-copy"><a href="${href('recipes/index.html')}">View all recipes</a> · <a href="${root||'./'}">Home</a></p></section></div>`}
// Structured data only: keep recipe-page presentation unchanged.

function isoDuration(t){
  let value=String(t||'').toLowerCase().replace(/[–—]/g,'-').trim();
  if(/^\d+(?:\.\d+)?$/.test(value))value+=' mins';

  // For a range, use the stated minimum. Ignore a trailing "+".
  const h=value.match(/(\d+(?:\.\d+)?)(?:\s*-\s*\d+(?:\.\d+)?)?\s*(?:hrs?|hours?|h)\b/);
  const m=value.match(/(\d+(?:\.\d+)?)(?:\s*-\s*\d+(?:\.\d+)?)?\s*(?:mins?|minutes?|m)\b/);

  if(!h&&!m)return '';

  const minutes=Math.round((h?Number(h[1])*60:0)+(m?Number(m[1]):0));

  return minutes>0
    ?'PT'+(Math.floor(minutes/60)?Math.floor(minutes/60)+'H':'')+(minutes%60?minutes%60+'M':'')
    :'';
}
function schemaIngredient(x){
  if(!x||!x.item||x.hideFromIngredients)return '';
  let amount='';
  if(x.minAmount!=null&&x.maxAmount!=null)amount=`${x.minAmount}–${x.maxAmount}`;
  else if(x.amount!=null)amount=((x.unit==='g'||x.unit==='ml')&&Number(x.amount)>=1)?String(Math.round(Number(x.amount))):String(x.amount);
  else if(x.minAmount!=null)amount=String(x.minAmount);
  else if(x.maxAmount!=null)amount=String(x.maxAmount);
  return [amount,x.unit,x.itemJa||x.item].filter(v=>v!==undefined&&v!==null&&String(v).trim()!=='').join(' ');
}
function schemaStepText(t,r){
  if(t&&typeof t==='object'&&typeof t.text==='string')t=structuredInstructionText(t,r,1,'metric','');

  return String(t||'')
    .replace(/\{\{fixed:([^}]*)\}\}/g,'$1')
    .replace(/\{\{approx:([^}]+)\}\}/g,(m,key)=>{
      const ing=(r.ingredients||[]).find(i=>i&&String(i.item).toLowerCase()===String(key).toLowerCase());
      const g=ing&&String(ing.item).match(/approx\.\s*(\d+(?:\.\d+)?)\s*g\b/i);
      return g?`${g[1]} g`:'';
    })
    .replace(/\{\{divide:([^/}]+)\/(\d+(?:\.\d+)?)\}\}/g,(m,item,divisor)=>{
      const candidate=instructionIngredientCandidates(r,item,'')[0];
      if(!candidate)return '';

      const amount=qtyNumber(candidate.amount);
      const divisorValue=Number(divisor);

      if(!Number.isFinite(amount)||!Number.isFinite(divisorValue)||divisorValue===0)return '';

      return formatQuantity(amount/divisorValue,'');
    })
    .replace(/\{\{qty:([^}]+)\}\}/g,(_,key)=>{
      const match=instructionIngredientCandidates(r,key,'')[0];
      return match?instructionQuantityFromIngredient(match,1,'metric',r):'';
    })
    .replace(/\*+/g,'')
    .replace(/\s+/g,' ')
    .trim();
}
function schemaDate(value){
  const s=String(value||'').trim();
  if(/^\d{4}-\d{2}-\d{2}$/.test(s))return s;
  const match=s.match(/·\s*([A-Z]{3})\s+(\d{1,2}),\s+(\d{4})\s*·/i);
  if(!match)return undefined;
  const months={JAN:'01',FEB:'02',MAR:'03',APR:'04',MAY:'05',JUN:'06',JUL:'07',AUG:'08',SEP:'09',OCT:'10',NOV:'11',DEC:'12'};
  const month=months[match[1].toUpperCase()];
  return month?`${match[3]}-${month}-${match[2].padStart(2,'0')}`:undefined;
}
function breadcrumbTrail(r){
  const nm=r.titleJa||r.title;
  const home={name:'Home',url:`${SITE_URL}/`};
  return r.isUsuals?[home,{name:'The Usuals',url:`${SITE_URL}/pages/usuals.html`},{name:nm}]:[home,{name:'Recipes',url:`${SITE_URL}/recipes/index.html`},{name:nm}];
}
function breadcrumbLd(r){
  return {'@type':'BreadcrumbList',itemListElement:breadcrumbTrail(r).map((c,i)=>Object.assign({'@type':'ListItem',position:i+1,name:c.name},c.url?{item:c.url}:{}))};
}
function breadcrumbHtml(r){
  const t=breadcrumbTrail(r),link=n=>n==='Home'?(root||'./'):n==='Recipes'?href('recipes/index.html'):href('pages/usuals.html');
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${t.map((c,i)=>i===t.length-1?`<li aria-current="page">${esc(c.name)}</li>`:`<li><a href="${link(c.name)}">${esc(c.name)}</a></li>`).join('')}</ol>${langSwitchHtml(r)}</nav>`;
}
function recipeKeywords(r){
  const lc=v=>String(v||'').trim().toLowerCase();
  const skip=new Set([...courseValues(r),...cuisineValues(r),r.course,r.cuisine,...(window.MIDNIGHT_SOURCES||[])].map(lc).filter(Boolean));
  const out=[];
  for(const k of [...(Array.isArray(r.tags)?r.tags:[]),...ingredientLabels(r)]){const t=String(k||'').trim();if(t&&!skip.has(lc(t))&&!out.some(o=>lc(o)===lc(t)))out.push(t)}
  return out.join(', ')||undefined;
}
function addRecipeJsonLd(r){
  document.getElementById('recipe-jsonld')?.remove();
  const abs=p=>p?`${SITE_URL}/${p}`:undefined;
  const ing=(r.ingredients||[]).map(schemaIngredient).filter(Boolean);
  const steps=(r.steps||[]).map((st,i)=>{
    const text=(Array.isArray(st.paragraphs)?st.paragraphs:[]).map(t=>schemaStepText(t,r)).filter(Boolean).join(' ');
    return text?{'@type':'HowToStep',name:st.title||st.label||`Step ${i+1}`,text}:null;
  }).filter(Boolean);
  if(!ing.length||!steps.length)return;
  const st=r.statsEn||r.stats||{};
  const data={'@context':'https://schema.org','@type':'Recipe',inLanguage:LANG,name:r.titleJa||r.title,alternateName:(r.dish&&String(r.dish).trim()&&r.dish!==r.title)?String(r.dish).trim():undefined,description:r.description||undefined,url:pageUrl(r),image:[...(((imageManifest[String(r.slug||'').toLowerCase()]||{}).schema)||[]).map(abs),abs((imageManifest[String(r.slug||'').toLowerCase()]||{}).recipe||r.recipeImage),abs(imageData(r).heroImage)].filter(Boolean),datePublished:schemaDate(r.dateAdded),author:{'@type':'Person',name:'Mitsuka',url:`${SITE_URL}/pages/about.html`},recipeCategory:r.course||undefined,recipeCuisine:r.cuisine||undefined,keywords:recipeKeywords(r),prepTime:isoDuration(st.prep)||undefined,cookTime:isoDuration(st.cook)||undefined,totalTime:isoDuration(st.total)||undefined,recipeYield:st.serves!==undefined?String(st.serves):undefined,recipeIngredient:ing,recipeInstructions:steps};
  const rating=reviewStats(r);
if(rating.count>0){data.aggregateRating={'@type':'AggregateRating',ratingValue:Number(rating.avg.toFixed(1)),ratingCount:rating.count};}
  const el=document.createElement('script');el.type='application/ld+json';el.id='recipe-jsonld';const ctxUrl=data['@context'];delete data['@context'];el.textContent=JSON.stringify({'@context':ctxUrl,'@graph':[data,breadcrumbLd(r)]});document.head.appendChild(el);
}

/* ---- ingredient cleanup for the search filter (rules live in data.js: MIDNIGHT_INGREDIENT_RULES) ---- */
const INGREDIENT_RULES=window.MIDNIGHT_INGREDIENT_RULES||{};
function ingredientLabel(raw){
  let s=String(raw||'').replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
  const strip=(INGREDIENT_RULES.strip||[]).map(x=>String(x).toLowerCase());
  for(let moved=true;moved;){moved=false;for(const w of strip){if(s.startsWith(w+' ')){s=s.slice(w.length+1);moved=true}}}
  if(!s||(INGREDIENT_RULES.hide||[]).includes(s))return '';
  const alias=INGREDIENT_RULES.alias||{};
  if(alias[s])return alias[s];
  return s.replace(/(^|[\s-])([a-zà-ÿ])/g,(m,p,c)=>p+c.toUpperCase()).replace(/\b(Of|And|Or|De|La)\b/g,x=>x.toLowerCase());
}
function ingredientLabels(r){return [...new Set((Array.isArray(r.mainIngredients)?r.mainIngredients:[]).map(ingredientLabel).filter(Boolean))]}
function searchFilterHit(r,f){
  const lc=v=>String(v).toLowerCase(),have=new Set(ingredientLabels(r).map(lc)),cu=new Set(cuisineValues(r).map(lc));
  return (!f.q||searchMatches(r,f.q))&&(!f.time||recipeFitsQuickFilter(r))
    &&(!f.ings.length||(f.mode==='any'?f.ings.some(i=>have.has(lc(i))):f.ings.every(i=>have.has(lc(i)))))
    &&(!f.cuis.length||f.cuis.some(c=>cu.has(lc(c))));
}
function relatedRecipes(r){
  if(r.isUsuals)return [];
  const lc=v=>String(v??'').trim().toLowerCase();
  const cuisines=new Set(cuisineValues(r).map(lc).filter(Boolean));
  const ingredients=new Set(ingredientLabels(r).map(lc).filter(Boolean));
  const courses=new Set(courseValues(r).map(lc).filter(Boolean));
  return recipes
    .filter(x=>x!==r&&!x.isUsuals)
    .map(x=>{
      const xc=cuisineValues(x).map(lc).filter(Boolean);
      const xi=ingredientLabels(x).map(lc).filter(Boolean);
      const xco=courseValues(x).map(lc).filter(Boolean);
      const sameCuisine=xc.some(v=>cuisines.has(v));
      const sameIngredient=xi.some(v=>ingredients.has(v));
      const sameCourse=xco.some(v=>courses.has(v));
      let score=0;
      // 同じ国・Cuisine
      if(sameCuisine)score+=4;
      // 同じ主要材料
      if(sameIngredient)score+=3;
      // 国と材料の両方が一致
      if(sameCuisine&&sameIngredient)score+=5;
      // 同じCourseは補助的な判断材料
      if(sameCourse)score+=1;
      return {x,score};
    })
    .filter(o=>o.score>0)
    .sort((a,b)=>
      b.score-a.score||
      String(b.x.dateAdded||'').localeCompare(String(a.x.dateAdded||''))
    )
    .slice(0,3)
    .map(o=>o.x);
}
function loadFullRecipe(slug){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=root+'assets/js/recipes/'+encodeURIComponent(slug)+'.js';s.onload=resolve;s.onerror=()=>reject(new Error('recipe file missing'));document.head.appendChild(s)})}
function recipe(){const slug=(document.body.dataset.slug||new URLSearchParams(location.search).get('slug')||'').trim();let r=slug?recipes.find(x=>String(x.slug||'').toLowerCase()===slug.toLowerCase()):null;if(!r){notFound(slug?'We could not find that recipe. It may have been moved or renamed.':'No recipe was selected.');return}
  if(!Array.isArray(r.steps)){/* index entry only: fetch the full recipe file, then draw the page */ app.innerHTML='<div class="wrap"><p class="body-copy">Loading recipe…</p></div>';loadFullRecipe(r.slug).then(()=>{const full=(window.MIDNIGHT_RECIPE_FULL||{})[r.slug];if(!full)throw new Error('empty');const i=recipes.indexOf(r);if(i>=0)recipes[i]=full;recipe()}).catch(()=>notFound('We could not load that recipe. Please try again.'));return}if(LANG==='ja'){const tr=(window.MIDNIGHT_JA||{})[r.slug];if(!tr){notFound('This recipe is not available in Japanese yet.');return}r=translateRecipe(r,tr)}
  setMeta(LANG==='ja'?r.titleJa:(r.seoTitle||r.title),r.description);setCanonical(pageUrl(r));{const heroPath=imageData(r).heroImage;setShareImage(heroPath?`${SITE_URL}/${heroPath}`:DEFAULT_SHARE_IMAGE,!!heroPath)}app.innerHTML=recipeHtml(r);bindRecipe(r);addRecipeJsonLd(r)}
function favorites(){setMeta('Favorites','Recipes you have saved on this device.');setNoindex();const favs=getFavs();const list=sorted().filter(r=>favs.includes(r.slug));if(!list.length){app.innerHTML=`<div class="wrap"><section class="section"><h1 class="h2">${star()}Favorites</h1><p class="body-copy">No favorites yet. Tap “Favorite” on a recipe to keep it here.</p><p class="body-copy"><a href="${href('recipes/index.html')}">Browse all recipes</a></p></section></div>`;return}listPage('Favorites',list,'Saved on this device only.')}
function photo(src,alt,cls='',optional=false,eager=false){
  if(!src)return '';
  const jpgPath=String(src);
  const useWebP=false; /* was: chocolate-cream-comfort-pie hero/recipe .webp - those files do not exist, so every visit produced a 404 */
  const img=`<img class="photo" ${eager?'fetchpriority="high" ':'loading="lazy" '}decoding="async" src="${esc(root+jpgPath)}" alt="${esc(alt)}" onerror="${imageErrorHandler(cls,optional)}"/>`;
  if(!useWebP)return `<div class="photo-frame ${cls}">${img}</div>`;
  const webpPath=jpgPath.replace(/\.jpg$/i,'.webp');
  return `<div class="photo-frame ${cls}"><picture><source srcset="${esc(root+webpPath)}" type="image/webp">${img}</picture></div>`;
}
function stepPhoto(src,alt){return src?`<div class="photo-frame step-photo-frame"><img class="photo" loading="lazy" decoding="async" src="${esc(root+src)}" alt="${esc(alt)}" onerror="const g=this.closest('.step-photos');if(this.dataset.origExt===undefined){const mm=this.src.match(/\\.(?:jpe?g)$/i);this.dataset.origExt=mm?mm[0]:'';}const E=['.jpg','.JPG','.jpeg','.JPEG'].filter(x=>x!==this.dataset.origExt);let i=Number(this.dataset.extI||0);if(i<E.length){this.dataset.extI=String(i+1);this.src=this.src.replace(/\\.(?:jpe?g)$/i,E[i]);}else{this.closest('.photo-frame')?.remove();if(g&&!g.querySelector('img'))g.remove();}"></div>`:''}

function stepPhotoMarkup(s,r,i){
  const list=resolvedStepImages(s,r,i);
  if(!list.length)return '';

  const stepTitle=s.title||s.label||`Step ${i+1}`;
  const alts=Array.isArray(s.stepImageAlts)?s.stepImageAlts:[];

  return `<div class="step-photos step-photos-${list.length}">${list.map((src,n)=>stepPhoto(
    src,
    alts[n]||`${r.title} — ${stepTitle}${list.length>1?` (photo ${n+1})`:''}`
  )).join('')}</div>`;
}
const HUB_MIN=3,hubCache=new Map();
/* A theme (course, cuisine or source) with at least HUB_MIN recipes gets its own static, indexable page: collections/<type>-<name>/ */
function hubSlug(type,value){return type+'-'+String(value).toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')}
function isHub(type,value){const k=type+'|'+String(value).toLowerCase();if(!hubCache.has(k))hubCache.set(k,filterRecipes(type,value).length>=HUB_MIN);return hubCache.get(k)}
function hubList(){const vals={source:sources,course:courses,cuisine:[...new Set(recipes.filter(r=>!r.isUsuals).flatMap(r=>cuisineValues(r)))]};const out=[];
  for(const type of ['course','cuisine','source'])for(const v of vals[type]){if(v&&isHub(type,v))out.push({type,value:v,slug:hubSlug(type,v),list:filterRecipes(type,v)})}return out}
function hubInfo(type,value,list){const all=sortRecipes(list,'latest').map(r=>r.title);
  const title=type==='cuisine'?`${value} Recipes`:`Recipes: ${value}`;const what=type==='source'?`recipes from the “${value}” collection of ${SITE_NAME}`:type==='course'?`recipes in the ${value} category of ${SITE_NAME}`:`${value} recipes from ${SITE_NAME}`;
  const build=n=>{const names=all.slice(0,n);const nice=names.length>1?names.slice(0,-1).join(', ')+' and '+names[names.length-1]:names[0]||'';return `${list.length} ${what}${nice?`, including ${nice}`:''}.`};
  let sub=build(3);if(sub.length>158)sub=build(2);if(sub.length>158)sub=build(1);if(sub.length>158)sub=`${list.length} ${what}.`;
  return {title,sub}}
function categoryLink(type,value){if(isHub(type,value))return href('collections/'+hubSlug(type,value)+'/');const map={source:'pages/source.html',course:'pages/meal.html',cuisine:'pages/cuisine.html'};return href(map[type],{value})}
function normalizeIngredientFile(value){
  if(!value)return {groups:[],name:'',items:[]};
  if(Array.isArray(value)&&value.some(x=>x&&typeof x==='object'&&!Array.isArray(x)&&('details' in x||'items' in x))){
    const groups=value.map(g=>{const name=g?.name||g?.label||'';const details=g?.details||g?.items||[];const items=Array.isArray(details)?details.map(item=>{if(Array.isArray(item))return [String(item[0]||''),String(item[1]??'')];const label=item?.label||item?.name;const text=item?.text??item?.value??item?.description;return label&&text!=null?[String(label),String(text)]:null}).filter(Boolean).filter(([k])=>!/^\d+$/.test(k.trim())):[];return {name:String(name),nameJa:String(g?.nameJa||''),tag:String(g?.tag||g?.role||''),items};}).filter(g=>g.name||g.items.length||g.tag);
    return {groups,name:'',items:[]};
  }
  if(Array.isArray(value)){
    const items=value.map(item=>{if(!item)return null;if(Array.isArray(item)){const label=item[0],text=item[1];if(typeof label==='string'&&label.trim()&&!/^\d+$/.test(label.trim())&&text!=null)return [label,String(text)];return null}if(typeof item==='object'){const label=item.label||item.name;const text=item.text??item.value??item.description;if(typeof label==='string'&&label.trim()&&!/^\d+$/.test(label.trim())&&text!=null)return [label,String(text)];}return null}).filter(Boolean).filter(([k])=>!['ingredient name','ingredient'].includes(k.toLowerCase()));
    return {groups:[],name:'',items};
  }
  const entries=Object.entries(value).filter(([k,v])=>v!=null&&v!==''&&k.toLowerCase()!=='ingredient name');const nameEntry=entries.find(([k])=>k.toLowerCase()==='ingredient');return {groups:[],name:nameEntry?String(nameEntry[1]):'',items:entries.filter(([k])=>k.toLowerCase()!=='ingredient')};
}
function richText(value){
  let text=esc(String(value??''));
  // Support the site's authored Markdown subset while escaping all source text.
  text=text.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(match,label,url)=>{
    const target=String(url||'').trim();
    if(!/^(https?:\/\/|\/?[a-z0-9_.-]+\/|\/?#)/i.test(target)||/^\/\//.test(target))return label;
    const resolvedTarget=/^https?:\/\//i.test(target)||target.startsWith('#')||target.startsWith('/')||target.startsWith('../')?target:(root+target);
    return `<a href="${resolvedTarget}"${/^https?:\/\//i.test(target)?' target="_blank" rel="noopener noreferrer"':''}>${label}</a>`;
  });
  return text.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\n\s*\n/g,'<br><br>').replace(/\n/g,'<br>')
}
function plainRichText(value){
  return esc(String(value??'')).replace(/\*\*([^*]+)\*\*/g,'$1').replace(/\*([^*]+)\*/g,'$1').replace(/\n\s*\n/g,'\n').replace(/\n/g,'<br>')
}
function parseQuantity(value){
  const s=String(value??'').trim();
  if(/^\d+\s+\d+\/\d+$/.test(s)){const [w,f]=s.split(/\s+/);const [a,b]=f.split('/').map(Number);return Number(w)+a/b}
  if(/^\d+\/\d+$/.test(s)){const [a,b]=s.split('/').map(Number);return a/b}
  return Number(s);
}
function normalizeStepUnit(value){
  const u=String(value||'').toLowerCase().trim();
  if(/^tablespoons?$/.test(u))return 'tbsp';
  if(/^teaspoons?$/.test(u))return 'tsp';
  if(/^cups?$/.test(u))return 'cup';
  if(/^ounces?$/.test(u))return 'oz';
  if(/^pounds?$/.test(u)||u==='lbs')return 'lb';
  if(u==='c')return 'cup';
  return u;
}
function instructionIngredientCandidates(r,item,rawUnit,context=''){
  const ref=String(item??'').split('::');
  const requestedGroup=ref.length>1?normalizeQuantityIngredient(ref[0]):'';
  const requestedItem=ref.length>1?ref.slice(1).join('::'):String(item??'');
  const key=ingredientKey(requestedItem);
  const list=[]; let currentGroup='';
  (r?.ingredients||[]).forEach(x=>{
    if(x&&typeof x==='object'&&x.group){currentGroup=String(x.group);return;}
    if(x&&typeof x==='object'&&!x.group&&x.item)list.push({ingredient:x,group:currentGroup});
  });
  const matching=list.filter(({ingredient,group})=>{
    if(requestedGroup&&normalizeQuantityIngredient(group)!==requestedGroup)return false;
    const xKey=ingredientKey(ingredient.item);
    return xKey===key || xKey.includes(key) || key.includes(xKey) || normalizeQuantityIngredient(ingredient.item).includes(normalizeQuantityIngredient(requestedItem));
  }).map(x=>x.ingredient);
  if(matching.length<=1)return matching;
  const raw=normalizeStepUnit(rawUnit);
  return matching.slice().sort((a,b)=>{
    const score=x=>{
      const xKey=ingredientKey(x.item);
      const contextText=normalizeQuantityIngredient(context);
      const finishingMatch=/finish|finishing/.test(contextText)&&/finish|finishing/.test(normalizeQuantityIngredient(x.item));
      const nonFinishingMatch=!/finish|finishing/.test(contextText)&&!/finish|finishing/.test(normalizeQuantityIngredient(x.item));
      const source=normalizeStepUnit(x.unit);
      const imperial=normalizeStepUnit(x.imperialUnit||'');
      const desired=normalizeStepUnit(desiredUnit(x.item,'imperial',x.unit,'',r)||'');
      return (xKey===key?10000:0)+(finishingMatch?900:0)+(nonFinishingMatch?800:0)+(source===raw?400:0)+(imperial===raw?300:0)+(desired===raw?200:0)+Math.max(normalizeQuantityIngredient(x.item).length,ingredientKey(x.item).length)/1000;
    };
    return score(b)-score(a);
  });
}
function applyScaleMinimum(amount,item,unit,r){
  const key=`${ingredientKey(item)}|${normalizeStepUnit(unit)}`;
  const minimum=r?.scaleMinimums?.[key];
  if(minimum===undefined||minimum===null||minimum==='')return amount;
  return Math.max(Number(amount),Number(minimum));
}
const SINGULAR_ITEMS={'egg yolks':'egg yolk','eggs':'egg','egg whites':'egg white','bananas':'banana','firm-ripe bananas':'firm-ripe banana','whole cloves':'whole clove','leaves':'leaf'};
function qtyNumber(str){const m=String(str).trim().match(/^(\d+)(?:\s+(\d+)\/(\d+))?$|^(\d+)\/(\d+)$/);if(!m)return NaN;if(m[4])return Number(m[4])/Number(m[5]);return Number(m[1])+(m[2]?Number(m[2])/Number(m[3]):0)}
function fixPlurals(text){
  return String(text).replace(/((?:\d+\s+)?\d+(?:\/\d+)?)(\s+(?:large\s+)?)(egg yolks|egg whites|eggs|firm-ripe bananas|bananas|whole cloves)\b/gi,(m,q,mid,noun)=>{
    const v=qtyNumber(q);
    if(!Number.isFinite(v)||v>1+1e-9)return m;
    return q+mid+(SINGULAR_ITEMS[noun.toLowerCase()]||noun);
  });
}
function scaleApprox(t,scale){return String(t).replace(/(approx\.\s*)(\d+(?:\.\d+)?)(\s*g\b)/i,(m,a,n,g)=>`${a}${Math.round(Number(n)*scale)}${g}`)}
function compactSameUnit(s){const m=String(s).match(/^(.+?)\s+(\S+)–(.+?)\s+(\S+)$/);return m&&m[2]===m[4]&&!/^[\d/]+$/.test(m[2])?`${m[1]}–${m[3]} ${m[4]}`:s}
function rangeCompact(x,unit){return !!(x.compactRange||(unit==='imperial'&&x.imperialCompactRange))}
function instructionQuantityFromIngredient(x,scale,unit,r){
  if(!x)return '';
  if(x.minAmount!==undefined&&x.maxAmount!==undefined){
    const min=applyScaleMinimum(Number(x.minAmount)*scale,x.item,x.unit,r),max=applyScaleMinimum(Number(x.maxAmount)*scale,x.item,x.unit,r);
    if(unit==='imperial'&&x.imperialMinAmount!==undefined&&x.imperialMaxAmount!==undefined){
      const min=applyScaleMinimum(Number(x.imperialMinAmount)*scale,x.item,x.imperialMinUnit||x.unit,r);
      const max=applyScaleMinimum(Number(x.imperialMaxAmount)*scale,x.item,x.imperialMaxUnit||x.unit,r);
      return rangeCompact(x,unit)?formatCompactRange(min,max,x.imperialMinUnit||x.unit,x.imperialMaxUnit||x.unit,r):`${formatTargetValue(min,x.imperialMinUnit||x.unit,r)}–${formatTargetValue(max,x.imperialMaxUnit||x.unit,r)}`;
    }
    if(rangeCompact(x,unit)&&unit!=='imperial')return formatCompactRange(min,max,x.unit,x.unit,r);
    const target=desiredUnit(x.item,unit,x.unit,'',r);
    if(target)return rangeCompact(x,unit)?formatCompactTextRange(convertToUnit(min,x.unit,target,x.item,'',r),convertToUnit(max,x.unit,target,x.item,'',r)):`${convertToUnit(min,x.unit,target,x.item,'',r)}–${convertToUnit(max,x.unit,target,x.item,'',r)}`;
    if(unit==='imperial'){const a=convert(min,x.unit,'imperial',x.item,'',r),b=convert(max,x.unit,'imperial',x.item,'',r);return rangeCompact(x,unit)?formatCompactRange(min,max,x.unit,x.unit,r):`${a}–${b}`}return rangeCompact(x,unit)?formatCompactRange(min,max,x.unit,x.unit,r):`${formatQuantity(min,x.unit)}–${formatQuantity(max,x.unit)}`;
  }
  if(x.amount!==undefined&&x.amount!==null&&x.amount!==''){
    if(unit==='imperial'&&x.imperialMinAmount!==undefined&&x.imperialMaxAmount!==undefined){const min=applyScaleMinimum(Number(x.imperialMinAmount)*scale,x.item,x.imperialMinUnit||x.unit,r),max=applyScaleMinimum(Number(x.imperialMaxAmount)*scale,x.item,x.imperialMaxUnit||x.unit,r);return rangeCompact(x,unit)?formatCompactRange(min,max,x.imperialMinUnit||x.unit,x.imperialMaxUnit||x.unit,r):`${formatTargetValue(min,x.imperialMinUnit||x.unit,r)}–${formatTargetValue(max,x.imperialMaxUnit||x.unit,r)}`;}
    if(unit==='imperial'&&x.imperialAmount!==undefined&&x.imperialAmount!==null&&x.imperialAmount!==''){const amount=applyScaleMinimum(Number(x.imperialAmount)*scale,x.item,x.imperialUnit,r);return formatTargetValue(amount,x.imperialUnit,r);}
    const scaledAmount=applyScaleMinimum(Number(x.amount)*scale,x.item,x.unit,r);
    const target=desiredUnit(x.item,unit,x.unit,'',r);
    const formatted=target?convertToUnit(scaledAmount,x.unit,target,x.item,'',r):convert(scaledAmount,x.unit,unit,x.item,'',r);
    return `${formatted}${unit!=='imperial'?(x.instructionMetricSuffix||''):''}`;
  }
  return '';
}
function scaleInstructionQuantity(num,rawUnit,scale,unit,context='',pos=0,ingredientContext='',r=null){
  const amount=parseQuantity(num)*scale;
  const unitCanInferBefore=/^(g|kg|ml|l|oz|ounces?|lbs?|pounds?|tsp|teaspoons?|tbsp|tablespoons?|cups?|cup)$/i.test(String(rawUnit||''));
  const activeRecipe=r?.stepQuantityConversion?r:null;
  const item=ingredientContext||inferIngredientFromText(context,pos,ingredientContext,unitCanInferBefore,activeRecipe);
  const candidate=instructionIngredientCandidates(r,item,rawUnit,ingredientContext)[0];
  if(candidate){
    const synced=instructionQuantityFromIngredient(candidate,scale,unit,r);
    if(synced)return synced;
  }
  return convert(amount,rawUnit,unit,item,ingredientContext,r);
}
function scaleInstructionText(value,r,scale,unit,ingredientContext=''){return fixPlurals(scaleInstructionTextRaw(value,r,scale,unit,ingredientContext))}
function scaleInstructionTextRaw(value,r,scale,unit,ingredientContext=''){
  /* {{fixed:1 tbsp / 8 g}} = a typed amount that must never be scaled, converted or linked to an ingredient. */
  const keep=[];
  const masked=String(value??'').replace(/\{\{fixed:([^}]*)\}\}/g,(m,t)=>{keep.push(t);return `\uE000${String.fromCharCode(97+(keep.length-1)%26)}\uE001`;});
  const out=scaleInstructionTextCore(masked,r,scale,unit,ingredientContext);
  return keep.length?out.replace(/\uE000([a-z])\uE001/g,(m,c)=>keep[c.charCodeAt(0)-97]):out;
}
function scaleInstructionTextCore(value,r,scale,unit,ingredientContext=''){
  let text=String(value??'');
  if(r?.stepQuantityConversion){
    let usedQuantityTokens=false;
    text=text.replace(/\{\{approx:([^}]+)\}\}/g,(m,key)=>{const ing=(r.ingredients||[]).find(i=>i&&String(i.item).toLowerCase()===String(key).toLowerCase());const g=ing&&String(ing.item).match(/approx\.\s*(\d+(?:\.\d+)?)\s*g\b/i);if(!g)return m;usedQuantityTokens=true;return `${Math.round(Number(g[1])*scale)} g`;});
    text=text.replace(/\{\{divide:([^/}]+)\/(\d+(?:\.\d+)?)\}\}/g,(m,item,divisor)=>{
  const candidate=instructionIngredientCandidates(r,item,'',ingredientContext)[0];
  if(!candidate)return m;

  const amount=qtyNumber(candidate.amount);
  const divisorValue=Number(divisor);

  if(!Number.isFinite(amount)||!Number.isFinite(divisorValue)||divisorValue===0)return m;

  const result=amount*scale/divisorValue;
  usedQuantityTokens=true;

  return formatQuantity(result,'');
});
    text=text.replace(/\{\{qty:([^}]+)\}\}/g,(m,item)=>{
      const candidate=instructionIngredientCandidates(r,item,'',ingredientContext)[0];
      const synced=candidate?instructionQuantityFromIngredient(candidate,scale,unit,r):'';
      if(synced){usedQuantityTokens=true;return compactSameUnit(synced);}
      return m;
    });
    text=text.replace(/½/g,'1/2').replace(/¼/g,'1/4').replace(/¾/g,'3/4').replace(/⅓/g,'1/3').replace(/⅔/g,'2/3').replace(/⅛/g,'1/8').replace(/⅜/g,'3/8').replace(/⅝/g,'5/8').replace(/⅞/g,'7/8');
    if(usedQuantityTokens){
      return text;
    }
  }
  const atom='(?:\\d+\\s+\\d+\\/\\d+|\\d+\\/\\d+|\\d+(?:\\.\\d+)?)';
  const range=`${atom}(?:\\s*[–-]\\s*${atom})?`;
  const units='g|kg|ml|l|oz|ounces?|lbs?|pounds?|tsp|teaspoons?|tbsp|tablespoons?|cups?|cup|large\\s+eggs?|eggs?';
  const conversionUnits=r?.stepQuantityConversion?'g|kg|ml|l|oz|ounces?|lbs?|pounds?|tsp|teaspoons?|tbsp|tablespoons?|cups?|cup':units;
  const quantityPattern=new RegExp(r?.stepQuantityConversion?`(^|[^\\d])(${range})\\s*((?<![A-Za-z])(?:${conversionUnits})\\b)(?=\\s|$|[,.])`:`(^|[^\\d])(${range})\\s*(\\b(?:${units})\\b)(?=\\b|[,.])`,'gi');
  text=text.replace(quantityPattern,(match,prefix,num,rawUnit,offset)=>{
    const rangeParts=num.match(new RegExp(`^(${atom})(?:\\s*[–-]\\s*(${atom}))?$`));
    if(!rangeParts)return match;
    if(r?.stepQuantityConversion){
      const unitCanInferBefore=/^(g|kg|ml|l|oz|ounces?|lbs?|pounds?|tsp|teaspoons?|tbsp|tablespoons?|cups?|cup)$/i.test(String(rawUnit||''));
      const item=inferIngredientFromText(text,offset+prefix.length,ingredientContext,unitCanInferBefore,r);
      const candidate=instructionIngredientCandidates(r,item,rawUnit,ingredientContext)[0];
      const synced=instructionQuantityFromIngredient(candidate,scale,unit,r);
      if(synced)return prefix+synced;
    }
    const first=scaleInstructionQuantity(rangeParts[1],rawUnit,scale,unit,text,offset+prefix.length,ingredientContext,r);
    if(!rangeParts[2])return prefix+first;
    const second=scaleInstructionQuantity(rangeParts[2],rawUnit,scale,unit,text,offset+prefix.length,ingredientContext,r);
    return `${prefix}${first}–${second}`;
  });
  return text;
}
function instructionAmount(a,scale,unit,context='',r=null){
  const ingredientContext=a?.ingredient||'';
  if(a&&a.min!==undefined&&a.max!==undefined){
    const candidate=ingredientContext?instructionIngredientCandidates(r,ingredientContext,a.unit,context)[0]:null;
    if(candidate){
      const minValue={...candidate,amount:unit==='imperial'&&candidate.imperialMinAmount!==undefined?candidate.imperialMinAmount:a.min,unit:unit==='imperial'&&candidate.imperialMinUnit?candidate.imperialMinUnit:candidate.unit,minAmount:undefined,maxAmount:undefined,imperialAmount:undefined,imperialMinAmount:undefined,imperialMaxAmount:undefined};
      const maxValue={...candidate,amount:unit==='imperial'&&candidate.imperialMaxAmount!==undefined?candidate.imperialMaxAmount:a.max,unit:unit==='imperial'&&candidate.imperialMaxUnit?candidate.imperialMaxUnit:candidate.unit,minAmount:undefined,maxAmount:undefined,imperialAmount:undefined,imperialMinAmount:undefined,imperialMaxAmount:undefined};
      const rangeText=`${instructionQuantityFromIngredient(minValue,scale,unit,r)}–${instructionQuantityFromIngredient(maxValue,scale,unit,r)}`;
      return compactSameUnit(rangeText);
    }
    return `${scaleInstructionQuantity(String(a.min),a.unit,scale,unit,context,0,ingredientContext,r)}–${scaleInstructionQuantity(String(a.max),a.unit,scale,unit,context,0,ingredientContext,r)}`;
  }
  if(a&&a.value!==undefined)return scaleInstructionQuantity(String(a.value),a.unit,scale,unit,context,0,ingredientContext,r);
  return '';
}
function instructionModeParts(value){
  const raw=String(value??'').trim();
  const m=raw.match(/^\*\*((?:Midnight Shortcut|Midnight Compromise)(?:\s*[—-]\s*[^:*]+)?|Food Processor \(Fastest\)|Quiet Mode(?: \(Silent\))?)\s*:\*\*\s*(.*)$/i)
    || raw.match(/^((?:Midnight Shortcut|Midnight Compromise)(?:\s*[—-]\s*[^:*]+)?|Food Processor \(Fastest\)|Quiet Mode(?: \(Silent\))?)\s*:\s*(.*)$/i);
  if(m)return {label:m[1],body:m[2]};
  const title=raw.match(/^(Midnight Shortcut|Midnight Compromise|Food Processor|Quiet Mode)(?:\s*[—-]\s*(Fastest|Silent|Microwave|Boil))?\s*:?\s*$/i);
  if(title){
    const label=title[2]&&/^(Food Processor|Quiet Mode)$/i.test(title[1])?`${title[1]} (${title[2]})`:title[2]&&/^Midnight Shortcut$/i.test(title[1])?`${title[1]} — ${title[2]}`:title[2]&&/^Midnight Compromise$/i.test(title[1])?`${title[1]} — ${title[2]}`:title[1];
    return {label,body:'',titleOnly:true};
  }
  return null;
}
function instructionIsModeTitle(value){return !!instructionModeParts(value);}
function structuredInstructionText(value,r,scale,unit,context=''){
  if(!value||typeof value!=='object'||typeof value.text!=='string')return '';
  let text=value.text;
  const amounts=Array.isArray(value.amounts)?value.amounts:[];
  text=text.replace(/\{\{amount:(\d+)\}\}/g,(m,i)=>instructionAmount(amounts[Number(i)],scale,unit,context,r));
  return text;
}
function instructionParagraph(value,isNote=false,r=null,scale=1,unit='metric',mode=false,context=''){
  if(value&&typeof value==='object'){
    const text=structuredInstructionText(value,r,scale,unit,context);
    return `<p class="${isNote?'step-note':''}${mode?' instruction-mode-body':''}">${richText(text)}</p>`;
  }
  const parts=instructionModeParts(value);
  if(parts){
    const body=parts.body?scaleInstructionText(parts.body,r,scale,unit,context):'';
    return `<p class="instruction-mode" style="margin-left:1rem;font-weight:400"><strong>${esc(parts.label)}:</strong>${body?` ${richText(body)}`:''}</p>`;
  }
  const text=scaleInstructionText(value,r,scale,unit,context);
  let rendered=richText(text);
  if(!isNote&&r?.usesUsual){
    const u=recipes.find(x=>x.slug===r.usesUsual);
    if(u?.title){const link=(root+'recipes/'+encodeURIComponent(u.slug)+'/');rendered=rendered.split(esc(u.title)).join(`<a href="${link}"><u>${esc(u.title)}</u></a>`);}
  }
  return `<p class="${isNote?'step-note':''}${mode?' instruction-mode-body':''}">${rendered}</p>`;
}
function instructionBlock(paragraphs,r,scale,unit,context=''){
  let mode=false;
  return paragraphs.map(p=>{
    const isTitle=instructionIsModeTitle(p);
    const html=instructionParagraph(p,false,r,scale,unit,mode,context);
    mode=isTitle&&!!instructionModeParts(p)?.titleOnly;
    return html;
  }).join('');
}
function normalizeIngredientText(value){return String(value??'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9%.]+/g,' ').replace(/\bfinely crushed\b|\bfinely minced\b|\bchopped\b|\bminced\b|\bcut into 3 4 cm pieces\b|\bto taste\b|\bfor finishing\b|\bfor finish\b/g,'').replace(/\s+/g,' ').trim()}
function ingredientFileKey(value){
  const n=normalizeIngredientText(value);

  if(n.includes('graham cracker'))return 'graham crackers';
  if(n.includes('dark chocolate'))return 'dark chocolate';
  if(n.includes('espresso powder'))return 'espresso powder';
  if(n.includes('unsweetened cocoa powder')||n==='cocoa powder')return 'unsweetened cocoa powder';
  if(n.includes('3 25 milk')||n.includes('3.25 milk'))return '3.25% milk';
  if(n.includes('fatty ground pork')||n.includes('ground pork'))return 'ground pork';
  if(n.includes('fresh red chili'))return 'fresh red chili';
  if(n.includes('makrut lime leaf'))return 'makrut lime leaf';
  if(n==='garlic'||n.includes(' garlic'))return 'garlic';
  if(n.includes('doubanjiang'))return 'doubanjiang';
  if(n==='apple'||n==='apples')return 'apple';
  if(n==='whole milk')return 'whole milk';
  if(n.includes('35% whipping cream')||n.includes('whipping cream'))return '35% whipping cream';

  // Pumpkin Pie Spice
  if(['ground cinnamon','ground ginger','ground nutmeg','ground cloves'].includes(n))return 'pumpkin pie spice';

  return n;
}
function ingredientFileAnchorMap(r){const map={};normalizeIngredientFile(r.ingredientFile).groups.forEach(g=>{map[ingredientFileKey(g.name)]=g.name});return map}
function ingredientInfoLink(r,item,enabled=true){
  if(!enabled)return '';

  const key=ingredientFileKey(item);
  if(!key)return '';

  const map=ingredientFileAnchorMap(r);

  const sharedMeatEntry =
    (key==='ground beef'||key==='ground pork')
      ? map['ground meat beef pork mix']
      : undefined;

  const actual=
    map[key]||
    sharedMeatEntry||
    Object.entries(map).find(([k])=>
      key===k||key.includes(k)||k.includes(key)
    )?.[1];

  if(!actual)return '';

  return ` <a class="ingredient-info" href="#ingredient-file-${slugify(actual)}" aria-label="Ingredient File: ${esc((r._fileJa||{})[actual]||actual)}">ⓘ</a>`;
}
function ingredientFileMarkup(r,ingredientFile){
  const groups=ingredientFile.groups;
  return groups.map(g=>`<article class="ingredient-file-group" id="ingredient-file-${slugify(g.name)}">
    ${g.tag?`<p class="ingredient-file-tag">${esc(g.tag)}</p>`:''}
    <h3 class="ingredient-file-name">${esc(g.nameJa||g.name)}</h3>
    <div class="ingredient-file-details">${g.items.filter(([k,v])=>hasMeaningfulValue(k)&&hasMeaningfulValue(v)&&!/^origin$/i.test(k.trim())).map(([k,v])=>`<div class="ingredient-file-detail"><div class="ingredient-file-subtitle"><strong>${esc(k)}</strong></div><p>${richText(v)}</p></div>`).join('')}</div>
  </article>`).join('')
}
function splitFooterValues(value){return String(value??'').split(/\s*(?:·|,|\/)\s*/).map(x=>x.trim()).filter(Boolean)}
function footerFilterLink(type,value){
  if(!hasMeaningfulValue(value))return '';
  const target=type==='course'?courseFilterValue(value):value;
  const known=type==='source'?sources.includes(value):type==='course'?courses.includes(target):type==='cuisine'?recipes.some(x=>cuisineValues(x).some(v=>String(v).toLowerCase()===String(value).toLowerCase())):false;
  return known?categoryLink(type,target):href('recipes/index.html',{q:value});
}
function footerLinks(type,value){
  const values=splitFooterValues(value);
  return values.map((x,i)=>`<a href="${footerFilterLink(type,x)}">${esc(x)}</a>${i<values.length-1?' · ':''}`).join('');
}
function footerIngredientValues(r){
  if(Array.isArray(r.footerMainIngredients)&&r.footerMainIngredients.length)return r.footerMainIngredients;
  if(Array.isArray(r.mainIngredients)&&r.mainIngredients.length)return r.mainIngredients;
  return [];
}
function recipeHtml(r){return localizeHtml(recipeHtmlRaw(r))}
function recipeHtmlRaw(r){
  const ingredientFile=normalizeIngredientFile(r.ingredientFile);
  const file=ingredientFile.items;
  const fileGroups=ingredientFile.groups;
  const isUsual=!!r.isUsuals;
  const foundTitles=recipes.filter(x=>!x.isUsuals&&x.usesUsual===r.slug).map(x=>x.title);
  const foundIn=foundTitles.map(title=>{const found=recipes.find(x=>x.title===title&&!x.isUsuals);return found?`<a href="${(root+'recipes/'+encodeURIComponent(found.slug)+'/')}">${esc(title)}</a>`:`<span>${esc(title)}</span>`;}).join('<br>');
  const intro=isUsual&&hasMeaningfulValue(r.usualIntro)?`<section class="usual-intro">${String(r.usualIntro).split(/\n\s*\n/).filter(Boolean).map(x=>`<p class="body-copy">${richText(x)}</p>`).join('')}</section>`:'';
  const statsPan=(isUsual||r.showPan)&&r.stats?.pan?`<br><b>Pan</b>: ${esc(r.stats.pan)}`:'';const statsChill=r.stats?.chill?` <b>Chill</b>: ${esc(r.stats.chill)}`:'';
  return `<div class="recipe-card${r.fixedStepPhotoCells?' fixed-step-photo-cells':''}">${breadcrumbHtml(r)}<div class="rtop"><div><h1 class="rtitle">${esc(cutieText(r.title))}</h1><div id="recipeRating" class="recipe-rating" aria-live="polite"></div><div class="meta-line"><span>${r.timeStamp?`📍 ${esc(r.timeStamp)}${r.dateAdded?` · ${esc(new Date(r.dateAdded+'T00:00:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'}).toUpperCase())}`:''}<span> · TORONTO</span>`:'The Usuals'}</span></div><div class="recipe-meta-divider"></div><p class="facts">${isUsual?`<b>The Usuals</b>: <a href="${href('pages/usuals.html',{category:r.usualsCategory})}">${esc(r.usualsCategory)}</a>`:`<b>Source</b>: <a href="${categoryLink('source',r.source)}">${esc(r.source)}</a>${r.sourceSecondary?` / <a href="${categoryLink('source',r.sourceSecondary)}">${esc(r.sourceSecondary)}</a>`:''}${hasMeaningfulValue(r.original) ? `<br><b>Inspired by</b>: ${
  /<[a-z][\s\S]*>/i.test(r.original) 
    ? r.original 
    : (r.originalUrl 
        ? `<a class="original-link" href="${esc(r.originalUrl)}" target="_blank" rel="noopener noreferrer">${esc(r.original)}</a>` 
        : esc(r.original))
}` : ''}　${r.dish?`<br><b>Dish</b>: ${esc(r.dish)}`:''}<br><b>Cuisine</b>: ${
  cuisineValues(r).map(c =>
    `<a href="${categoryLink('cuisine',c)}">${esc(c)}</a>`
  ).join(', ')
}<br><b>Course</b>: <a href="${categoryLink('course',canonicalCourse(r))}">${esc(courseDisplay(r))}</a>`}</p>${r.stats&&(r.stats.prep||r.stats.total)?`<dl class="rglance">${[['Prep',r.stats.prep],['Cook',r.stats.cook],['Chill',r.stats.chill],['Total',r.stats.total],['Serves',r.stats.serves]].filter(x=>x[1]&&String(x[1]).length<=24).map(x=>`<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>`:''}<div class="recipe-jump-top"><button class="btn" data-jump="the-recipe">Jump To Recipe</button></div></div>${photo(imageData(r).heroImage,r.heroImageAlt||r.title,'',false,true)}</div>${intro}${!isUsual&&(r.story||r.storyQuote)?`<section><h2 class="h3">THE STORY</h2>${r.storyQuote?`<p class="story-quote"><em>${esc(r.storyQuote)}</em></p>`:''}${r.story?`<p class="body-copy${r.compactStory?' story-compact':''}">${r.compactStory?richText(r.story).replace(/<br><br>/g,'<br>'):richText(r.story)}</p>`:''}</section>`:''}${(ingredientFile.name||file.length||fileGroups.length)?`<section id="ingredient-file-section"><h2 class="h3">INGREDIENT FILE</h2><div class="ingredient-file">${ingredientFileMarkup(r,ingredientFile)}${ingredientFile.name?`<div class="ingredient-file-name">${esc(ingredientFile.name)}</div>`:''}${file.length?`<div class="ingredient-file-details">${file.map(([k,v])=>`<div class="ingredient-file-detail"><div class="ingredient-file-subtitle"><strong>${esc(k)}</strong></div><p>${esc(v)}</p></div>`).join('')}</div>`:''}</div></section>`:''}<div class="recipe-practical-box"><section id="the-recipe"><h2 class="h3">THE RECIPE</h2><div class="recipe-inner"><div>${imageData(r).recipeImage?photo(imageData(r).recipeImage,r.recipeImageAlt||r.title,'',true):''}<h3 class="rname">${esc(r.titleJa||r.recipeTitle||r.title)}</h3><p class="stats"><b>Total</b>: ${esc(r.stats?.total||'—')}　<b>Serves</b>: ${esc(r.stats?.serves||'—')}<br><b>Prep</b>: ${esc(r.stats?.prep||'—')}${r.stats?.cook?` <b>Cook</b>: ${esc(r.stats.cook)}`:''}${statsChill}${statsPan}<br><b>Quiet level</b>: ${esc(r.stats?.quiet||'—')}</p><div class="recipe-actions recipe-action-row"><div class="stay-awake-control"><div class="stay-awake-main"><span class="stay-awake-label">Stay Awake</span><button type="button" id="cookOpen" class="cook-switch" role="switch" aria-checked="false" aria-label="Keep your screen on while cooking"><span class="cook-switch-knob"></span></button></div><p class="stay-awake-help">Keep your screen on while cooking.</p></div><div class="recipe-action-icons"><button class="btn recipe-icon-btn" id="shareRecipe" aria-label="Share recipe" title="Share recipe"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.6 6.6-4.1M8.7 13.4l6.6 4.1"/></svg><span class="visually-hidden">Share</span></button><button class="btn recipe-icon-btn" id="printRecipe" aria-label="Print recipe" title="Print recipe"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6zM18 12h.01"/></svg><span class="visually-hidden">Print</span></button><button class="btn recipe-icon-btn" id="favRecipe" aria-label="Add to favorites" aria-pressed="false" title="Favorite"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></svg><span class="visually-hidden">Favorite</span></button></div></div><div class="ingredient-heading-row"><h4 class="block-title" style="margin:0">INGREDIENTS</h4></div><div class="toggle-row" id="unitToggle"><button data-unit="imperial" aria-pressed="true">Canadian</button><button data-unit="metric" aria-pressed="false">Metric</button></div><div class="toggle-row small" id="scaleToggle"><span aria-hidden="true">×</span><div class="scale-stepper"><button type="button" class="scale-step-button" data-scale-step="down" aria-label="Decrease quantity multiplier">−</button><input id="recipeScale" data-scale type="number" inputmode="decimal" min="0.5" step="0.5" value="1" aria-label="Quantity multiplier"><button type="button" class="scale-step-button" data-scale-step="up" aria-label="Increase quantity multiplier">+</button></div></div><ul class="ing" id="ingredientsList"></ul>${fileGroups.length?`<p class="ingredient-file-guide">ⓘ <a href="#ingredient-file-section">Click for substitutions &amp; ingredient tips</a></p>`:''}</div><div><h4 class="block-title" style="margin-top:34px">INSTRUCTIONS</h4>${(r.steps||[]).map((s,i)=>{const label=s.number&&s.title?`${s.number} — ${s.title}`:(s.title||s.label||'');const paragraphs=Array.isArray(s.paragraphs)?s.paragraphs:(s.text||'').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);return `<div class="step"><div class="step-head"><span>${esc(label)}</span><span>${esc(s.clock||'')}</span></div><div class="step-copy">${instructionBlock(paragraphs,r,window.__recipeScale||1,window.__recipeUnit||'metric',s.title||'')}${s.stepNote?instructionParagraph(s.stepNote,true,r,window.__recipeScale||1,window.__recipeUnit||'metric',false,s.title||''):''}</div>${stepPhotoMarkup(s,r,i)}</div>`}).join('')}</div></div></section></div>${r.notes?.length?`<section><h2 class="h3">MIDNIGHT NOTES</h2><p class="note-sub">How I made it work in my kitchen.</p><div class="notes-list">${r.notes.map(n=>`<div class="note-item"><div class="note-title"><b>${esc(n[0])}</b></div><div class="note-body">${r.richTextNotes?richText(n[1]):plainRichText(n[1])}</div></div>`).join('')}</div></section>`:''}${isUsual&&foundTitles.length?`<section class="found-in"><h2 class="h3">FOUND IN</h2><p class="note-sub">${esc(r.foundInIntro||'Recipes that use this usual...')}</p><div class="body-copy found-in-list">${foundIn}</div></section>`:''}${r.finePrint?`<section><h2 class="h3">THE FINE PRINT</h2><p class="note-sub">Tonight or tomorrow?</p><p class="body-copy">${Object.entries(r.finePrint).filter(([k,v])=>hasMeaningfulValue(k)&&hasMeaningfulValue(v)).map(([k,v])=>`<b>${esc(k)}</b>: ${richText(v)}<br>`).join('')}</p></section>`:''}${(r.footerRating||reviewsEnabled)?`<footer class="recipe-footer">${r.footerRating?`<p class="footer-rating">${esc(r.footerRating)}</p>`:''}${reviewsEnabled?`<div class="review-form"><h2 class="h3">THE AFTERTASTE</h2><p class="review-intro">Made it? Tell us how it turned out.</p><div class="star-picker" id="starPicker" aria-label="Choose a rating">${[1,2,3,4,5].map(n=>`<button type="button" data-star="${n}" aria-label="${n} stars" aria-pressed="false">☆</button>`).join('')}</div><input id="reviewName" maxlength="60" placeholder="Name (optional)"><textarea id="reviewComment" maxlength="2000" placeholder="Comment (optional)"></textarea><div id="reviewTurnstile" style="margin:12px 0"></div><button class="btn" id="submitReview" type="button">SUBMIT</button><p class="review-status" id="reviewStatus" role="status" aria-live="polite">Loading shared reviews…</p><div id="reviewList" class="review-list"></div></div>`:''}</footer>`:''}${(()=>{const rel=relatedRecipes(r);return rel.length?`<section class="related"><h2 class="h3">YOU MIGHT ALSO LIKE</h2>${cards(rel)}</section>`:''})()}</div>`
}
function normalizeQuantityIngredient(value){
  return String(value??'').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9%.]+/g,' ').replace(/\s+/g,' ').trim();
}
const unitIngredientMap={
  metric:{
    'white sugar':'g','granulated sugar':'g','brown sugar':'g','dark brown sugar':'g','ground nutmeg':'g','ground cloves':'g','black pepper':'g','cream of tartar':'g','finely grated lime zest':'g','palm sugar or granulated sugar':'g','espresso powder':'g','salt':'g','unsweetened cocoa powder':'g','cornstarch':'g','ground ginger':'g','ground cinnamon':'g','cinnamon':'g','ginger':'g','plain biscuits':'g','sugar':'g','chicken bouillon powder':'g',
    'sesame oil':'ml','10% cream':'ml','half & half / 10% cream':'ml','half & half':'ml','half half':'ml','cold water':'ml'
  },
  imperial:{
    'ground pork':'lb','cooked sweet potato':'cup','cornstarch':'cup','3.25% milk':'cup','half & half / 10% cream':'cup','half & half':'cup','half half':'cup','10% cream':'cup','whole milk':'cup','unsalted butter':'cup','unsalted butter melted':'cup','graham crackers':'cup','graham crackers finely crushed':'cup','dark brown sugar':'cup','molasses':'cup','finely crushed':'cup','dark chocolate chopped':'cup','dark chocolate':'cup','sugar':'cup','white sugar':'cup','35% whipping cream':'cup','brown sugar':'cup','whipped cream':'cup','water':'cup','granulated sugar':'cup','apples':'cup','chives':'cup',
    'garlic':'tbsp','fresh ginger':'tbsp','ground cinnamon':'tbsp','cinnamon':'tbsp','ground ginger':'tbsp','ginger':'tbsp','salt':'tbsp','kosher salt':'tbsp'
  }
};
const orangeSyrupIngredients={'dark brown sugar':'tbsp','molasses':'tbsp','orange juice':'tbsp','water':'tbsp'};
/* One conversion record for the whole site: MIDNIGHT_INGREDIENT_METRICS in data.js (also used by the Recipe Builder).
   Values are metric per cup / tbsp / tsp. Liquids use the site cup (basis.cup, 250 ml). */
const METRICS=window.MIDNIGHT_INGREDIENT_METRICS||{basis:{cup:250,tbsp:15,tsp:5},items:[]};
const CUP_ML=(METRICS.basis&&METRICS.basis.cup)||250;
/* ml -> cups. Up to 1/4 cup (60 ml) the amount is read in 15 ml tablespoons and 5 ml teaspoons (1/4 cup = 4 tbsp = 60 ml);
   above that it is read against the 250 ml cup. This keeps small amounts exact (22.5 ml = 1 1/2 tbsp). */
const mlToCups=ml=>ml<=60+1e-9?ml/240:ml/CUP_ML;
const densityPerUnit=(()=>{
  const B=METRICS.basis||{cup:250,tbsp:15,tsp:5},d={};
  for(const it of METRICS.items||[]){
    const per={};
    if(it.metric==='ml'){per.cup=B.cup;per.tbsp=B.tbsp;per.tsp=B.tsp}
    else{per.cup=it.cup!=null?it.cup:it.tbsp!=null?it.tbsp*16:it.tsp!=null?it.tsp*48:undefined;
      per.tbsp=it.tbsp!=null?it.tbsp:it.cup!=null?it.cup/16:it.tsp!=null?it.tsp*3:undefined;
      per.tsp=it.tsp!=null?it.tsp:it.tbsp!=null?it.tbsp/3:it.cup!=null?it.cup/48:undefined}
    for(const n of [it.name].concat(it.aliases||[]))for(const u of ['cup','tbsp','tsp'])if(per[u]!=null)d[`${String(n).toLowerCase()}|${u}`]=per[u];
  }
  /* a few conversions that are not ingredients in the table */
  for(const [k,v] of Object.entries({'sugar|ml':0.833,'ground pork|lb':453.592,'chives|cup':16,'palm sugar or granulated sugar|tsp':4,'finely crushed|cup':100}))if(d[k]===undefined)d[k]=v;
  return d;
})();
function ingredientKey(value){
  let s=normalizeQuantityIngredient(value);
  s=s.replace(/\bfinely\s+(?:crushed|minced|grated)\b/g,'').replace(/\bchopped\b|\bminced\b|\bpeeled\b|\bcored\b|\bvery ripe\b|\bripe\b|\bmashed\b|\bfor finishing\b|\bfor finish\b|\bto taste\b/g,'').replace(/\band\s+cut\s+into\b.*$/,'').replace(/\bcut\s+into\b.*$/,'');
  s=s.replace(/\s+/g,' ').trim();
  const aliases={
    'espresso powder':'espresso powder','espresso powder':'espresso powder','graham crackers finely crushed':'graham crackers finely crushed','graham crackers finely crushed':'graham crackers finely crushed',
    'unsalted butter melted':'unsalted butter','unsalted butter cubed':'unsalted butter','melted butter':'unsalted butter','dark chocolate chopped':'dark chocolate chopped','half half 10% cream':'half & half / 10% cream','half half 10 cream':'half & half / 10% cream','half and half 10% cream':'half & half / 10% cream','half and half 10 cream':'half & half / 10% cream','fatty ground pork':'ground pork','white sugar':'sugar','unsweetened cocoa powder':'unsweetened cocoa powder','plain biscuits finely crushed':'plain biscuits','cooked sweet potato flesh':'cooked sweet potato','garlic chives or green onion cut into 3 4 cm pieces':'garlic chives or green onion','garlic chives or green onion':'garlic chives or green onion'
  };
  return aliases[s]||s;
}
function desiredUnit(item,mode,rawUnit,context='',r=null){
  if(!String(rawUnit??'').trim())return null;
  const key=ingredientKey(item);
  const contextText=normalizeQuantityIngredient(context);
  const overrides=r?.unitOverrides?.[mode]||{};
  const overrideKey=Object.keys(overrides).find(k=>ingredientKey(k)===key);
  if(overrideKey)return overrides[overrideKey];
  if(contextText.includes('orange molasses syrup')&&orangeSyrupIngredients[key])return orangeSyrupIngredients[key];
  const map=unitIngredientMap[mode]||{};
  if(map[key])return map[key];
  const candidates=Object.keys(map).sort((a,b)=>b.length-a.length);
  const matched=candidates.find(k=>key===k||key.startsWith(k+' '));
  if(matched)return map[matched];
  const u=String(rawUnit||'').toLowerCase();
  if(mode==='imperial'&&['tsp','teaspoon','teaspoons'].includes(u))return 'tsp';
  return null;
}
function fraction8(n){return formatFractionMin(n,8)}
function formatFractionMin(n,den=8){
  const v=Number(n); if(!Number.isFinite(v))return String(n);
  let rounded=Math.round(v*den)/den;
  if(rounded<=0&&v>0)rounded=1/den;
  return formatFraction(rounded,den);
}
function densityValue(key,targetUnit,r=null){
  const recipeDensity=r?.densityOverrides?.[`${key}|${targetUnit}`];
  if(recipeDensity)return recipeDensity;
  const exact=densityPerUnit[`${key}|${targetUnit}`];
  if(exact)return exact;
  const entries=Object.keys(densityPerUnit).filter(k=>k.endsWith(`|${targetUnit}`)).sort((a,b)=>b.length-a.length);
  const match=entries.find(k=>key===k.slice(0,-targetUnit.length-1)||key.startsWith(k.slice(0,-targetUnit.length-1)+' '));
  return match?densityPerUnit[match]:null;
}
const NICE_CUPS=[0,1/8,1/4,1/3,3/8,1/2,5/8,2/3,3/4,7/8,1];
const CUP_TEXT=['','1/8','1/4','1/3','3/8','1/2','5/8','2/3','3/4','7/8',''];
function formatCupValue(n,forceCup=false){
  const value=Number(n); if(!Number.isFinite(value))return `${n} cup`;
  // Exact-to-the-teaspoon quantities: when a value is not a "nice" fraction of a cup (1/8, 1/4, 1/3 ...), write it as
  // cups + tbsp + tsp (e.g. "1 cup 1 tbsp") instead of rounding it. Scaling a recipe then never drifts.
  const TSP_PER_CUP=48,NICE_TSP=[[36,'3/4'],[32,'2/3'],[24,'1/2'],[16,'1/3'],[12,'1/4']];
  const totalTsp=Math.round(value*TSP_PER_CUP);
  const nearestNice=list=>list.reduce((best,f)=>Math.abs(f-value)<Math.abs(best-value)?f:best,list[0]);
  const exact=(a,b)=>Math.abs(a-b)<=0.5/TSP_PER_CUP+1e-9; // within half a teaspoon
  const tbspTsp=t=>{const tb=Math.floor(t/3),ts=t%3;return [tb?`${tb} tbsp`:'',ts?`${ts} tsp`:''].filter(Boolean).join(' ')};
  const near=nearestNice(NICE_CUPS.slice(1));
  if(value<=0.25+1e-9){
    if(forceCup&&exact(near,value))return `${CUP_TEXT[NICE_CUPS.indexOf(near)]} cup`;
    const tb=value*16;
    if(Math.abs(tb-Math.round(tb*4)/4)<=0.05&&tb>0.25)return `${formatFractionMin(tb,4)} tbsp`;
    if(tb<=0.25+1e-9)return `${formatFractionMin(tb*3,8)} tsp`;
    return tbspTsp(totalTsp)||`${formatFractionMin(tb*3,8)} tsp`;
  }
  if(value<0.5&&!exact(near,value)){
    const tb=value*16;
    if(Math.abs(tb-Math.round(tb*2)/2)<=0.1)return `${formatFractionMin(tb,2)} tbsp`;
    return tbspTsp(totalTsp);
  }
  const steps=value>=1?[0,1/4,1/3,1/2,2/3,3/4,1]:NICE_CUPS;
  let whole=Math.floor(value+1e-9),rem=value-whole,best=steps[0];
  steps.forEach(f=>{if(Math.abs(rem-f)<Math.abs(rem-best)-1e-9)best=f});
  if(exact(rem,best)||exact(rem,best-1)){
    if(best===1){whole+=1;best=0}
    const frac=best?CUP_TEXT[NICE_CUPS.indexOf(best)]:'';
    const text=whole?(frac?`${whole} ${frac}`:String(whole)):frac;
    return `${text} ${whole+best>1+1e-9?'cups':'cup'}`;
  }
  // compound: whole cups + largest nice fraction + tbsp + tsp
  let t=totalTsp,cups=Math.floor(t/TSP_PER_CUP);t-=cups*TSP_PER_CUP;
  let frac='',fracCup=0;
  for(const [ts,txt] of NICE_TSP){if(t>=ts){frac=txt;fracCup=ts/TSP_PER_CUP;t-=ts;break}}
  const cupText=cups?(frac?`${cups} ${frac}`:String(cups)):frac;
  const unit=(cups+fracCup)>1+1e-9?'cups':'cup';
  return [cupText?`${cupText} ${unit}`:'',tbspTsp(t)].filter(Boolean).join(' ');
}
function formatFraction(n,denominator=8){
  const d=Math.max(1,Math.round(Number(denominator)||8));
  const rounded=Math.round(Number(n)*d)/d;
  if(Math.abs(rounded)<0.0001)return '0';
  const whole=Math.floor(rounded+1e-9), numerator=Math.round((rounded-whole)*d);
  if(numerator===0)return String(whole);
  const gcd=(a,b)=>{while(b){const t=a%b;a=b;b=t}return a||1};
  const g=gcd(numerator,d), num=numerator/g, den=d/g;
  return whole?`${whole} ${num}/${den}`:`${num}/${den}`;
}
function formatCompactRange(min,max,minUnit,maxUnit,r=null){const left=formatTargetValue(min,minUnit,r),right=formatTargetValue(max,maxUnit||minUnit,r);const suffix=` ${minUnit||''}`;const first=minUnit&&String(minUnit).toLowerCase()===String(maxUnit||minUnit).toLowerCase()&&left.toLowerCase().endsWith(suffix.toLowerCase())?left.slice(0,-suffix.length):left;return `${first}–${right}`;}
function formatCompactTextRange(left,right){left=String(left);right=String(right);const match=right.match(/^(.*?)(\s+[^\s]+)$/);if(match&&left.endsWith(match[2]))left=left.slice(0,-match[2].length);return `${left}–${right}`;}
function formatTargetValue(n,u,r=null){
  const unit=String(u||'').toLowerCase();
  if(r?.usCupFractions&&['cup','cups'].includes(unit))return formatCupValue(n,!!r.forceCupUnits);
  return formatUnitValue(n,u);
}
const UNIT_PLURALS={pinch:'pinches',strip:'strips',stick:'sticks',clove:'cloves',bunch:'bunches','small bunch':'small bunches',slice:'slices',piece:'pieces',sprig:'sprigs',leaf:'leaves',leaves:'leaves'};
function pluralUnit(u,n){const key=String(u).toLowerCase();return Number(n)>1+1e-9&&UNIT_PLURALS[key]?UNIT_PLURALS[key]:u}
function formatUnitValue(n,u){
  const v=Number(n);
  if(!u)return Number.isInteger(v)?String(v):formatFractionMin(v,4);
  const unit=String(u).toLowerCase();
  if(unit==='tbsp')return `${formatFractionMin(v,4)} ${u}`;
  if(unit==='tsp')return `${formatFractionMin(v,8)} ${u}`;
  if(unit==='g'||unit==='ml'){if(v>0&&v<1)return `${formatFractionMin(v,8)} ${u}`;return `${Math.round(v)} ${u}`}
  if(unit==='lb')return `${formatFractionMin(v,8)} ${u}`;
  if(['oz','fl oz','l','kg'].includes(unit))return `${formatFractionMin(v,4)} ${u}`;
  if(['cup','cups'].includes(unit))return formatCupValue(v,true);
  return `${formatFractionMin(v,4)} ${pluralUnit(u,v)}`;
}
function convertToUnit(amount,from,to,item='',context='',r=null){
  const n=Number(amount); if(!Number.isFinite(n))return `${amount} ${to||from||''}`.trim();
  const f=String(from||'').toLowerCase(); const t=String(to||'').toLowerCase();
  if(!t||f===t){
    const sameKey=ingredientKey(item);
    if(t==='cup'||t==='cups')return r?.usCupFractions?formatCupValue(n,!!r.forceCupUnits):formatUnitValue(n,to||from);
    if(r?.integerUnits?.metric?.includes(sameKey))return formatUnitValue(n,to||from);
    return formatUnitValue(n,to||from);
  }
  const key=ingredientKey(item);
  const formatConverted=(value,target)=>{
    if(r?.integerUnits?.metric?.includes(key)&&['g','ml'].includes(String(target).toLowerCase()))return formatUnitValue(value,target);
    return formatUnitValue(value,target);
  };
  if(f==='g'&&t==='lb')return formatUnitValue(n/453.592,'lb');
  if(f==='g'&&t==='cup'){
    const density=densityValue(key,'cup',r); if(density)return formatTargetValue(n/density,'cup',r);
  }
  if(f==='tbsp'&&t==='cup'){
    const density=densityValue(key,'tbsp',r); if(density)return formatTargetValue(n*density/ (densityValue(key,'cup',r)||CUP_ML),'cup',r);
    return formatTargetValue(n/16,'cup',r);
  }
  if(f==='ml'&&t==='cup')return formatTargetValue(mlToCups(n),'cup',r);
  if(f==='g'&&t==='tbsp'){
    const density=densityValue(key,'tbsp',r); if(density)return formatUnitValue(n/density,'tbsp');
  }
  if(f==='g'&&t==='tsp'){
    const density=densityValue(key,'tsp',r); if(density)return formatUnitValue(n/density,'tsp');
  }
  if(f==='tbsp'&&t==='g'){
    const density=densityValue(key,'tbsp',r); if(density)return formatConverted(n*density,'g');
  }
  if(f==='tsp'&&t==='g'){
    const density=densityValue(key,'tsp',r); if(density)return formatConverted(n*density,'g');
  }
  if(f==='g'&&t==='ml'){
    if(key==='10% cream'||key==='half & half / 10% cream')return formatUnitValue(n/1.01,'ml');
    if(key==='sesame oil')return formatUnitValue(n/0.92,'ml');
  }
  if(f==='ml'&&t==='g'){
    const density=densityValue(key,'ml'); if(density)return formatConverted(n*density,'g');
    if(key==='10% cream'||key==='half & half / 10% cream')return formatUnitValue(n*1.01,'g');
    if(key==='sesame oil')return formatUnitValue(n*0.92,'g');
  }
  if(f==='cup'&&t==='ml')return formatUnitValue(n*CUP_ML,'ml');
  if(f==='lb'&&t==='g')return formatUnitValue(n*453.592,'g');
  if(f==='oz'&&t==='g')return formatUnitValue(n*28.3495,'g');
  if(f==='tbsp'&&t==='tsp')return formatUnitValue(n*3,'tsp');
  if(f==='tsp'&&t==='tbsp')return formatUnitValue(n/3,'tbsp');
  if(f==='tbsp'&&t==='ml')return formatConverted(n*15,'ml');
  if(f==='tsp'&&t==='ml')return formatConverted(n*5,'ml');
  if(f==='ml'&&t==='tbsp')return formatUnitValue(n/15,'tbsp');
  if(f==='tbsp'&&t==='cup')return formatTargetValue(n/16,'cup',r);
  if(f==='tsp'&&t==='cup')return formatUnitValue(n/48,'cup');
  if(f==='cup'&&t==='tbsp')return formatUnitValue(n*16,'tbsp');
  if(f==='cup'&&t==='tsp')return formatUnitValue(n*48,'tsp');
  if(f==='cup'&&t==='fl oz')return formatUnitValue(n*8,'fl oz');
  if(f==='g'&&t==='oz')return formatUnitValue(n/28.3495,'oz');
  if(f==='ml'&&t==='fl oz')return formatUnitValue(n/29.5735,'fl oz');
  return formatUnitValue(n,to);
}
function inferIngredientFromText(text,pos,context='',allowBefore=true,r=null){
  const source=String(text||'');
  const after=source.slice(pos,pos+90).toLowerCase();
  const before=source.slice(Math.max(0,pos-90),pos).toLowerCase();
  const afterSegment=after.split(/[,;]/,1)[0];
  const ingredientAfter=afterSegment.replace(/^\s*(?:\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)(?:\s*[–-]\s*(?:\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?))?\s*(?:g|kg|ml|l|oz|ounces?|lbs?|pounds?|tsp|teaspoons?|tbsp|tablespoons?|cups?|cup|large\s+eggs?|eggs?)\s*/i,'');
  const normalizedAfter=normalizeQuantityIngredient(ingredientAfter);
  const normalizedAfterCanonical=normalizeQuantityIngredient(ingredientKey(ingredientAfter));
  const normalizedBefore=normalizeQuantityIngredient(before);
  const contextText=normalizeQuantityIngredient(context);
  if(contextText.includes('orange molasses syrup')){const orangeCandidates=Object.keys(orangeSyrupIngredients).sort((a,b)=>b.length-a.length);const orangeMatch=orangeCandidates.find(k=>normalizedAfter.includes(normalizeQuantityIngredient(k))||normalizedBefore.includes(normalizeQuantityIngredient(k)));if(orangeMatch)return orangeMatch;}
  if(!r){const legacyCandidates=Object.keys({...unitIngredientMap.metric,...unitIngredientMap.imperial}).map(k=>({key:k,normalized:normalizeQuantityIngredient(k)})).sort((a,b)=>b.normalized.length-a.normalized.length);const legacyAfter=legacyCandidates.find(x=>normalizedAfter.includes(x.normalized));if(legacyAfter)return legacyAfter.key;if(normalizedAfter.includes('sweet potato'))return 'cooked sweet potato';if(allowBefore)return legacyCandidates.find(x=>normalizedBefore.includes(x.normalized))?.key||'';return '';}
  const overrideKeys=Object.values(r?.unitOverrides||{}).flatMap(x=>Object.keys(x||{}));
  const recipeItems=(r?.ingredients||[]).map(x=>typeof x==='object'?x.item:'').filter(Boolean);
  const recipeKeys=recipeItems.map(x=>ingredientKey(x));
  const candidates=Array.from(new Set([...Object.keys({...unitIngredientMap.metric,...unitIngredientMap.imperial}),...overrideKeys,...recipeItems,...recipeKeys])).map(k=>({key:k,normalized:normalizeQuantityIngredient(k),canonical:normalizeQuantityIngredient(ingredientKey(k))})).filter(x=>x.normalized||x.canonical).sort((a,b)=>Math.max(b.normalized.length,b.canonical.length)-Math.max(a.normalized.length,a.canonical.length));
  const recipePhraseMatch=recipeItems.map(raw=>({raw,n:normalizeQuantityIngredient(raw)})).filter(x=>x.n).sort((a,b)=>b.n.length-a.n.length).find(x=>{
    const words=x.n.split(' ');
    const variants=[x.n,words.slice(0,3).join(' '),words.slice(0,2).join(' ')].filter(v=>v.length>=8);
    return variants.some(v=>normalizedAfter.includes(v));
  });
  if(recipePhraseMatch)return recipePhraseMatch.raw;
  const phraseMatch=candidates.filter(x=>x.normalized&&normalizedAfter.includes(x.normalized)||x.canonical&&normalizedAfterCanonical.includes(x.canonical)).sort((a,b)=>Math.max(b.normalized.length,b.canonical.length)-Math.max(a.normalized.length,a.canonical.length))[0];
  if(phraseMatch)return phraseMatch.key;
  const recipeWordMatch=recipeItems.find(raw=>{const k=ingredientKey(raw);return k&&normalizedAfter&&normalizedAfter.includes(k.split(' ').slice(-1)[0])});
  if(recipeWordMatch)return recipeWordMatch;
  const afterMatch=candidates.find(x=>normalizedAfter.includes(x.normalized)||(x.canonical&&(normalizedAfterCanonical.includes(x.canonical)||x.canonical===normalizedAfter||x.canonical.endsWith(' '+normalizedAfter))));
  if(afterMatch)return afterMatch.key;
  if(normalizedAfter.includes('sweet potato'))return 'cooked sweet potato';
  if(allowBefore){
    if(normalizedBefore.includes('sweet potato'))return 'cooked sweet potato';
    const recentBefore=normalizedBefore.slice(-24);
    const beforeMatch=candidates.find(x=>x.normalized&&recentBefore.endsWith(x.normalized));
    if(beforeMatch)return beforeMatch.key;
  }
  return '';
}
function format(n,u){return formatUnitValue(n,u)}
function formatQuantity(n,u){return formatUnitValue(n,u)}
function convert(amount,unit,mode,item='',context='',r=null){
  const target=desiredUnit(item,mode,unit,context,r);
  if(target)return convertToUnit(amount,unit,target,item,context,r);
  const u=String(unit||'').toLowerCase();
  if(!u)return format(amount,'');
  if(mode==='metric'){
    if(['g','kg','ml','l'].includes(u))return format(amount,unit);
    if(['oz','ounce','ounces'].includes(u))return format(amount*28.3495,'g');
    if(['lb','lbs','pound','pounds'].includes(u))return format(amount*453.592,'g');
    if(['tsp','teaspoon','teaspoons'].includes(u))return convertToUnit(amount,'tsp',desiredUnit(item,'metric','tsp',context,r)||'ml',item,context,r);
    if(['tbsp','tablespoon','tablespoons'].includes(u))return convertToUnit(amount,'tbsp',desiredUnit(item,'metric','tbsp',context,r)||'ml',item,context,r);
    if(['c','cup','cups'].includes(u))return format(amount*CUP_ML,'ml');
    return format(amount,unit);
  }
  if(u==='g')return format(amount/28.3495,'oz');
  if(u==='kg')return format(amount*2.20462,'lb');
  if(u==='ml')return formatCupValue(mlToCups(amount),false);
  if(['c','cup','cups'].includes(u))return format(amount*8,'fl oz');
  if(['tbsp','tablespoon','tablespoons'].includes(u))return format(amount,'tbsp');
  if(['tsp','teaspoon','teaspoons'].includes(u))return format(amount,'tsp');
  return format(amount,unit);
}
function renderIngredients(r,scale=1,unit='metric'){
  const list=document.getElementById('ingredientsList');
  if(!list)return;
  let currentGroup='';
  list.innerHTML=localizeHtml((r.ingredients||[]).map(x=>{
    if(x&&typeof x==='object'&&x.hideFromIngredients)return '';
    if(typeof x==='string')return `<li><label class="ingredient-check"><input type="checkbox"><span>${esc(x)}</span></label></li>`;
    if(x.group){currentGroup=String(x.group);return `<li><span class="group"><b>${esc(x.groupJa||x.group)}</b>${x.usualSlug?`<span class="usual-reference">One of our usuals: <a href="${(root+'recipes/'+encodeURIComponent(x.usualSlug)+'/')}">${esc(x.usualLabel||x.usualSlug)}</a></span>`:''}</span></li>`;}
    const item=String(x.item??'').trim();
    const hasRange=x.minAmount!==undefined&&x.maxAmount!==undefined;
    const hasAmount=x.amount!==undefined&&x.amount!==null&&x.amount!=='';
    let v='';
    if(hasRange){
      const min=applyScaleMinimum(Number(x.minAmount)*scale,x.item,x.unit,r),max=applyScaleMinimum(Number(x.maxAmount)*scale,x.item,x.unit,r);
      if(rangeCompact(x,unit)&&unit!=='imperial'){
        v=formatCompactRange(min,max,x.unit,x.unit,r);
      }else if(unit==='imperial'&&rangeCompact(x,unit)&&x.imperialMinAmount!==undefined&&x.imperialMaxAmount!==undefined){
        v=formatCompactRange(Number(x.imperialMinAmount)*scale,Number(x.imperialMaxAmount)*scale,x.imperialMinUnit||x.unit,x.imperialMaxUnit||x.unit,r);
      }else {
        const target=desiredUnit(item,unit,x.unit,currentGroup,r);
        if(target){
          v=rangeCompact(x,unit)?formatCompactTextRange(convertToUnit(min,x.unit,target,item,currentGroup,r),convertToUnit(max,x.unit,target,item,currentGroup,r)):`${convertToUnit(min,x.unit,target,item,currentGroup,r)}–${convertToUnit(max,x.unit,target,item,currentGroup,r)}`;
        }else if(unit==='imperial'&&x.imperialMinAmount!==undefined&&x.imperialMaxAmount!==undefined){
          v=`${formatQuantity(Number(x.imperialMinAmount)*scale,x.imperialMinUnit||x.unit)}–${formatQuantity(Number(x.imperialMaxAmount)*scale,x.imperialMaxUnit||x.unit)}`;
        }else if(unit==='imperial'){
          v=`${convert(min,x.unit,'imperial',item,currentGroup)}–${convert(max,x.unit,'imperial',item,currentGroup)}`;
        }else{
          v=`${formatQuantity(min,x.unit)}–${formatQuantity(max,x.unit)}`;
        }
      }
    }else if(hasAmount){
      if(unit==='imperial'&&x.imperialMinAmount!==undefined&&x.imperialMaxAmount!==undefined){const min=applyScaleMinimum(Number(x.imperialMinAmount)*scale,item,x.imperialMinUnit||x.unit,r),max=applyScaleMinimum(Number(x.imperialMaxAmount)*scale,item,x.imperialMaxUnit||x.unit,r);v=rangeCompact(x,unit)?formatCompactRange(min,max,x.imperialMinUnit||x.unit,x.imperialMaxUnit||x.unit,r):`${formatTargetValue(min,x.imperialMinUnit||x.unit,r)}–${formatTargetValue(max,x.imperialMaxUnit||x.unit,r)}`;}
      else if(unit==='imperial'&&x.imperialAmount!==undefined&&x.imperialAmount!==null&&x.imperialAmount!==''){const amount=applyScaleMinimum(Number(x.imperialAmount)*scale,item,x.imperialUnit,r);v=formatTargetValue(amount,x.imperialUnit,r);}
      else {
        const scaledAmount=applyScaleMinimum(Number(x.amount)*scale,item,x.unit,r);
        const target=desiredUnit(item,unit,x.unit,currentGroup,r);
        if(target)v=convertToUnit(scaledAmount,x.unit,target,item,currentGroup,r);
        else v=convert(scaledAmount,x.unit,unit,item,currentGroup,r);
      }
    }
    if(hasRange)v=compactSameUnit(v);
    return `<li><label class="ingredient-check"><input type="checkbox"><span>${v?`<strong class="ingredient-quantity">${esc(v)}</strong> `:''}${esc(fixPlurals(`${v} ${scaleApprox(LANG==='ja'&&x.itemJa?x.itemJa:item,scale)}`).slice(String(v).length+1))}</span></label>${ingredientInfoLink(r,item,!x.hideIngredientInfo)}</li>`
  }).join(''))
}
function renderInstructionSteps(r,scale,unit){document.querySelectorAll('.step').forEach((stepEl,i)=>{const s=r.steps?.[i];if(!s)return;const paragraphs=Array.isArray(s.paragraphs)?s.paragraphs:(s.text||'').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);const copy=stepEl.querySelector('.step-copy');if(copy)copy.innerHTML=localizeHtml(instructionBlock(paragraphs,r,scale,unit,s.title||'')+(s.stepNote?instructionParagraph(s.stepNote,true,r,scale,unit,false,s.title||''):''));});}
function bindStepPhotoLightbox(){
  const photos=document.querySelectorAll('.step-photos .step-photo-frame img');
  if(!photos.length)return;

  const overlay=document.createElement('div');
  overlay.className='step-lightbox';
  overlay.hidden=true;
  overlay.innerHTML=`
    <button type="button" class="step-lightbox-close" aria-label="Close image">×</button>
    <img class="step-lightbox-image" alt="">
    <p class="step-lightbox-caption"></p>
  `;
  document.body.appendChild(overlay);

  const largeImage=overlay.querySelector('.step-lightbox-image');
  const caption=overlay.querySelector('.step-lightbox-caption');
  const closeButton=overlay.querySelector('.step-lightbox-close');

  let previousImage=null;
  let previousOverflow='';

  const close=()=>{
    if(overlay.hidden)return;
    overlay.hidden=true;
    document.body.style.overflow=previousOverflow;
    previousImage?.focus();
  };

  const open=img=>{
    previousImage=img;
    previousOverflow=document.body.style.overflow;

    largeImage.src=img.currentSrc||img.src;
    largeImage.alt=img.alt;
    caption.textContent=img.alt;

    overlay.hidden=false;
    document.body.style.overflow='hidden';
    closeButton.focus();
  };

  photos.forEach(img=>{
    img.tabIndex=0;
    img.setAttribute('role','button');
    img.setAttribute('aria-label','Enlarge step photo');

    img.addEventListener('click',()=>open(img));

    img.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){
        e.preventDefault();
        open(img);
      }
    });
  });

  closeButton.addEventListener('click',close);

  overlay.addEventListener('click',e=>{
    if(e.target===overlay)close();
  });

  document.addEventListener('keydown',e=>{
    if(!overlay.hidden&&e.key==='Escape')close();
  });
}
function bindRecipe(r){let scale=1,unit=store.get('mr-unit')==='metric'?'metric':'imperial';window.__recipeScale=scale;window.__recipeUnit=unit;document.querySelectorAll('#unitToggle button').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.unit===unit)));renderIngredients(r,scale,unit);renderInstructionSteps(r,scale,unit);bindStepPhotoLightbox();document.querySelectorAll('#unitToggle button').forEach(b=>b.onclick=()=>{unit=b.dataset.unit;window.__recipeUnit=unit;store.set('mr-unit',unit);document.querySelectorAll('#unitToggle button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderIngredients(r,scale,unit);renderInstructionSteps(r,scale,unit)});const scaleInput=document.getElementById('recipeScale');const updateScale=()=>{const value=Number(scaleInput.value);if(!Number.isFinite(value)||value<0.5||Math.abs(value*2-Math.round(value*2))>1e-9)return;scale=value;window.__recipeScale=scale;renderIngredients(r,scale,unit);renderInstructionSteps(r,scale,unit)};scaleInput?.addEventListener('input',updateScale);document.querySelectorAll('[data-scale-step]').forEach(b=>b.addEventListener('click',()=>{const current=Number(scaleInput.value);const base=Number.isFinite(current)&&current>0?current:1;const next=Math.max(0.5,Number((base+(b.dataset.scaleStep==='up'?0.5:-0.5)).toFixed(2)));scaleInput.value=String(next);updateScale();}));document.querySelector('[data-jump]')?.addEventListener('click',()=>document.getElementById('the-recipe')?.scrollIntoView({behavior:'smooth'}));document.getElementById('shareRecipe')?.addEventListener('click',async()=>{const data={title:r.title,url:location.href};try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(location.href);alert('Recipe link copied.')}}catch(e){}});document.getElementById('printRecipe')?.addEventListener('click',async()=>{const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);const isChromeIOS=/CriOS/i.test(navigator.userAgent);if(isIOS&&isChromeIOS){try{if(navigator.share){await navigator.share({title:r.title,url:location.href});return;}}catch(e){if(e?.name==='AbortError')return;}alert('To print on iPhone: tap Chrome’s Share button, then choose Print. If Print is not available, open this recipe in Safari and select Share → Print.');return;}try{window.print();}catch(e){alert('Printing is not available in this browser. Open this recipe in Safari and choose Share → Print.');}});bindReviews(r);bindCook();}

function bindReviews(r){
  let rating=0,turnstileWidget=null,turnstileToken='';
  const status=document.getElementById('reviewStatus');
  const submit=document.getElementById('submitReview');
  const resetStars=()=>document.querySelectorAll('[data-star]').forEach(x=>{x.setAttribute('aria-pressed','false');x.textContent='☆'});

  document.querySelectorAll('[data-star]').forEach(b=>b.onclick=()=>{
    rating=Number(b.dataset.star);
    document.querySelectorAll('[data-star]').forEach(x=>{
      const on=Number(x.dataset.star)<=rating;
      x.setAttribute('aria-pressed',String(on));
      x.textContent=on?'★':'☆';
    });
  });

  (()=>{const fb=document.getElementById('favRecipe');if(fb){const paint=()=>{const on=getFavs().includes(r.slug);fb.setAttribute('aria-pressed',String(on));fb.setAttribute('aria-label',on?'Remove from favorites':'Add to favorites');fb.title=on?'Remove from favorites':'Add to favorites';document.getElementById('favBtn')?.classList.toggle('has-favs',getFavs().length>0)};paint();fb.addEventListener('click',()=>{const f=getFavs();setFavs(f.includes(r.slug)?f.filter(x=>x!==r.slug):f.concat(r.slug));paint()})}})();

  if(!reviewsEnabled)return;

  ensureTurnstile().then(()=>{
    const holder=document.getElementById('reviewTurnstile');
    if(!holder)return;
    turnstileWidget=window.turnstile.render(holder,{
      sitekey:TURNSTILE_SITE_KEY,
      callback:token=>{turnstileToken=token},
      'expired-callback':()=>{turnstileToken=''},
      'error-callback':()=>{turnstileToken='';status.textContent='Verification failed. Please try again.'}
    });
  }).catch(()=>{status.textContent='Verification could not load. Please refresh the page.'});

  submit?.addEventListener('click',async()=>{
    if(!rating){status.textContent='Please choose a star rating.';return}
    if(!turnstileToken){status.textContent='Please complete the verification before submitting.';return}
    submit.disabled=true;
    status.textContent='Submitting your review…';
    try{
      const response=await fetch(SUPABASE_URL+'/functions/v1/submit-review',{
        method:'POST',
        headers:{'Content-Type':'application/json',apikey:SUPABASE_PUBLISHABLE_KEY,Authorization:'Bearer '+SUPABASE_PUBLISHABLE_KEY},
        body:JSON.stringify({recipe_slug:r.slug,rating,name:document.getElementById('reviewName').value.trim(),comment:document.getElementById('reviewComment').value.trim(),turnstile_token:turnstileToken})
      });
      const result=await response.json().catch(()=>({}));
      if(!response.ok||!result.success)throw new Error(result.error||'Could not submit review ('+response.status+').');
      document.getElementById('reviewName').value='';
      document.getElementById('reviewComment').value='';
      rating=0;resetStars();
      status.textContent='Thank you! Your review was shared.';
      await showReviews(r,false);
    }catch(e){status.textContent=e.message||'Could not submit review. Please try again.'}
    finally{
      submit.disabled=false;
      turnstileToken='';
      if(window.turnstile&&turnstileWidget!==null)window.turnstile.reset(turnstileWidget);
    }
  });

  showReviews(r,true);
}

function updateRecipeRating(r){
  const el=document.getElementById('recipeRating');
  if(!el)return;

  const {avg,count}=reviewStats(r);

  if(!count){
    el.innerHTML='';
    return;
  }

  const rounded=Math.round(avg*10)/10;
  const full=Math.floor(rounded);
  const half=rounded-full>=0.5?1:0;
  const empty=5-full-half;
  const stars='★'.repeat(full)+(half?'½':'')+'☆'.repeat(empty);

  el.innerHTML=`<span class="rating-stars" aria-label="${rounded} out of 5 stars">${stars}</span><span class="rating-number">${rounded.toFixed(1)} / 5</span><span class="rating-count">(${count} ${count===1?'review':'reviews'})</span>`;
}

async function showReviews(r,initial=false){
  const box=document.getElementById('reviewList');
  if(!box)return;

  const status=document.getElementById('reviewStatus');

  try{
    const arr=await fetchSharedReviews(r.slug);
    const ratings=arr.map(x=>Number(x.rating)).filter(x=>Number.isInteger(x)&&x>=1&&x<=5);

    reviewStatsCache.set(r.slug,{
      avg:ratings.length?ratings.reduce((a,b)=>a+b,0)/ratings.length:0,
      count:ratings.length
    });
    addRecipeJsonLd(r);
    updateRecipeRating(r);

    box.innerHTML=arr.length?arr.map(x=>{
      const n=Number(x.rating);
      if(!Number.isInteger(n)||n<1||n>5)return '';
      return `<div class="review-item"><div class="review-stars">${'★'.repeat(n)}${'☆'.repeat(5-n)}</div>${x.reviewer_name?`<b>${esc(x.reviewer_name)}</b>`:''}${x.comment?`<p>${esc(x.comment)}</p>`:''}${x.admin_reply?`<div class="review-admin-reply"><div class="review-admin-reply-label">mitsuka</div><p>${esc(x.admin_reply)}</p></div>`:''}</div>`;
    }).join(''):'<p>No reviews yet. Be the first to rate this recipe!</p>';

    if(initial)status.textContent='';
  }catch(e){
    if(initial)status.textContent='Unable to load shared reviews. Please try again later.';
    else throw e;
  }
}
let wakeLock=null;async function setWakeLock(on){if(!on){if(wakeLock){try{await wakeLock.release()}catch(e){}wakeLock=null}return}if(!('wakeLock' in navigator))return;try{wakeLock=await navigator.wakeLock.request('screen')}catch(e){wakeLock=null}}

function bindCook(){
  const b=document.getElementById('cookOpen');
  if(!b)return;

  b.onclick=async()=>{
    const on=b.getAttribute('aria-checked')!=='true';
    b.setAttribute('aria-checked',String(on));
    await setWakeLock(on);
  };

  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible'&&b.getAttribute('aria-checked')==='true'){
      setWakeLock(true);
    }
  });
}

function about(){setMeta('About','About MIDNIGHT RECIPES: home-style recipes from a midnight kitchen in Toronto, and the person who cooks after dark.');setCanonicalFromLocation();const imgs=window.MIDNIGHT_SITE?.aboutImages||{};const aboutImg=(src,alt)=>src?`<div class="about-photo"><img class="photo" loading="lazy" decoding="async" src="${esc(root+src)}" alt="${esc(alt)}" onerror="this.closest('.about-photo').remove()"></div>`:'';app.innerHTML=`<div class="wrap"><h1 class="h2">${star()}About</h1><section class="about-block"><h2 class="h3">ABOUT ME</h2><div class="about-grid">${aboutImg(imgs.aboutMe,'About me')}<div class="about-text"><p class="body-copy">Hi, my name is Mitsuka! I cook after dark.</p><p class="body-copy">I was born and raised in Japan and moved to Canada in 2023. I currently live in Toronto, where so many different cultures and food traditions come together.</p><p class="body-copy">I love cooking and trying new food because I believe you can learn about a place — its traditions, history, and culture — through what people eat.</p><p class="body-copy">I also believe food has the power to make someone’s day, or even their life, a little better. You don’t need special skills or a big gesture. Sometimes simply making something for someone is enough to show them that you care.</p><p class="body-copy">My family, who live far away, often worry about me and ask, “Are you eating well?” instead of “How are you?”</p><p class="body-copy">Food is a love language — a simple way of showing someone that you care. Cooking is how you speak that language.</p><p class="body-copy">Some recipes on this website are my own experiments and interpretations. But whether I’m recreating something I ate at a restaurant, trying to capture a flavor from a childhood memory, or creating something entirely new, I never want to lose sight of the people behind the food.</p><p class="body-copy">I have great respect for the cooks, families, and food traditions that create flavours people remember. Every recipe has a story, and I want to honour those stories while sharing my own.</p></div></div></section><section class="about-block about-block-reverse about-recipes-section"><h2 class="h3">ABOUT MIDNIGHT RECIPES</h2><div class="about-grid">${aboutImg(imgs.aboutRecipes,'About MIDNIGHT RECIPES')}<div class="about-text"><p class="body-copy">There’s something about cooking at midnight.</p><p class="body-copy">When the day is finally over and I have a quiet moment to myself, I often find myself drawn to the kitchen. Midnight feels like a special time — the world slows down, and the kitchen becomes a calm, private space that feels a little different from any other time of day.</p><p class="body-copy">And somehow, the things I want to make are rarely random.</p><p class="body-copy">They’re usually foods that have stayed in my memory — something I ate once and never forgot, something that made me wonder:<br><strong>“How’d they make that?”</strong></p><p class="body-copy">I find food that makes me curious, recreate it in my kitchen, and share the recipe and the story behind it.</p><p class="body-copy">This website is a collection of those discoveries — from restaurants, movies, books, grocery stores, travels, family recipes, traditions, memories, and anywhere else good food can be found.</p><p class="body-copy">But Midnight Recipes is about more than simply recreating a dish. It’s about making these recipes work in a real kitchen.</p><p class="body-copy">Because these recipes often begin late at night, I don’t always have every ingredient on hand. That’s why some recipes include an <strong>Ingredient File</strong> — a quick guide to interesting or unfamiliar ingredients, with practical information such as where to find them and what to use when you can’t.</p><p class="body-copy">You’ll also find <strong>Midnight Notes</strong> — the things I discover only by actually making the recipe. What I changed, what worked, what didn’t, and the little tricks that made the dish better.</p><p class="body-copy">And because cooking at midnight doesn’t always mean eating at midnight, <strong>The Fine Print</strong> covers what happens after the cooking is done: when the food is best eaten, whether it can be made ahead, how to store or freeze it, and how to reheat and serve it.</p><p class="body-copy">I want these recipes to work with real ingredients, real kitchens, and real life — even when you’re cooking late at night with whatever happens to be in the fridge.</p><p class="body-copy">I hope something you find here makes you want to cook for someone you love, share a meal, and spread a little joy★彡</p></div></div></section></div>`}
function contact(){setMeta('Contact','Questions, corrections or collaborations — get in touch with MIDNIGHT RECIPES.');setCanonicalFromLocation();app.innerHTML=`<div class="wrap"><section class="section contact-section"><h1 class="h2">${star()}Contact</h1><div class="contact-copy"><p class="body-copy">Have a question about a recipe, spotted something that needs correcting, or want to work together?</p><p class="body-copy">We would love to hear from you. You can reach us by email for recipe questions, corrections, collaborations, or simply to say hello.</p></div><div class="contact-signoff"><p class="contact-star">★彡</p><p class="body-copy contact-email"><a href="mailto:from.midnightkitchen@gmail.com">from.midnightkitchen@gmail.com</a></p></div></section></div>`}
function usuals(){const q=new URLSearchParams(location.search).get('category')||'';if(q){listPage(cutieText(q),filterRecipes('usuals',q));return}setMeta('The Usuals','The sauces, bases, toppings & little things we keep coming back to.');setCanonicalFromLocation();
  const notes={'SAUCES & DRESSINGS':'Sauces, dressings and things to drizzle','BASES & CRUSTS':'Crusts and bases to build on','SWEET STAPLES':'Sweet little things to keep on hand','MAYBE MORE…':'Whatever else turns out to be a usual'};
  const cats=(window.MIDNIGHT_USUALS_CATEGORIES||[]).map((c,i)=>{const n=recipes.filter(r=>r.isUsuals&&String(r.usualsCategory||'')===c).length;return `<a class="usuals-category" href="${href('pages/usuals.html',{category:c})}"><span class="usuals-num">${String(i+1).padStart(2,'0')}</span><span class="usuals-name">${esc(c)}</span><span class="usuals-note">${esc(notes[c]||'')}${notes[c]?' · ':''}<span class="usuals-count">${n?`${n} recipe${n===1?'':'s'}`:'Coming soon'}</span></span><span class="usuals-arrow" aria-hidden="true">→</span></a>`}).join('');
  const usualRecipes=sortedAll().filter(r=>r.isUsuals);
  app.innerHTML=`<div class="wrap"><h1 class="h2">${star()}The Usuals</h1><div class="usuals-layout"><div class="usuals-main"><p class="usuals-lede">The sauces, bases, toppings & little things we keep coming back to.</p><p class="usuals-sub">The things that quietly show up again and again in our kitchen. Recipes within recipes — the sauces, crusts, bases, and little extras that make everything else easier.</p><nav class="usuals-index" aria-label="The Usuals categories">${cats}</nav></div><figure class="usuals-photo"><img src="${root}images/usuals-kitchen.jpg" width="1365" height="910" alt="Refrigerator shelves stocked with eggs, mushrooms, apples, a lemon, coconut milk, butter, fresh herbs and jars of pantry staples" loading="eager" decoding="async" onerror="this.closest('.usuals-photo').remove()"></figure></div>${usualRecipes.length?`<section class="usuals-recipes" aria-labelledby="usuals-all"><h2 class="h3" id="usuals-all">ALL USUALS</h2>${cards(usualRecipes,true,false,'h3')}</section>`:''}</div>`}
function usual(){usuals()}
function activeCuisineTree(){const out={};Object.entries(cuisineGroups).forEach(([group,vals])=>{const present=vals.filter(v=>recipes.some(r=>cuisineValues(r).some(c=>String(c).toLowerCase()===v.toLowerCase())));if(present.length)out[group]=present});return out}
function setupMenu(){const src=document.getElementById('src'),cui=document.getElementById('cui'),course=document.getElementById('course');if(src)src.innerHTML=sources.map(v=>`<a href="${categoryLink('source',v)}">${esc(v)}</a>`).join('');if(course)course.innerHTML=courses.map(v=>`<a href="${categoryLink('course',v)}">${esc(v)}</a>`).join('');if(cui)cui.innerHTML=Object.entries(activeCuisineTree()).map(([group,vals])=>`<div class="menu-group"><button class="menu-group-title acc" data-acc="cuisine-${esc(group).replace(/[^a-z0-9]+/gi,'-')}">${esc(group)}</button><div class="sub menu-group-sub" id="cuisine-${esc(group).replace(/[^a-z0-9]+/gi,'-')}">${vals.map(v=>`<a href="${categoryLink('cuisine',v)}">${esc(v)}</a>`).join('')}</div></div>`).join('');document.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{const s=document.getElementById(b.dataset.acc);if(!s)return;const open=s.classList.toggle('open');b.setAttribute('aria-expanded',String(open))});document.querySelectorAll('[data-go="all"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();location.href=href('recipes/index.html')}));document.querySelector('[data-recipes-toggle]')?.addEventListener('click',e=>{const s=document.getElementById('recipesSub');const open=s.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open))})}
function recipeMinutes(value){
  const raw=String(value||'').toLowerCase().replace(/[–—]/g,'-');
  if(!raw)return null;
  const hour=raw.match(/(\d+)\s*(?:hrs?|hours?|h)\b/);
  const minute=raw.match(/(\d+)\s*(?:mins?|minutes?|m)\b/);
  if(!hour&&!minute)return null;
  const hourRange=raw.match(/(\d+)\s*-\s*(\d+)\s*(?:hrs?|hours?|h)\b/);
  const minuteRange=raw.match(/(\d+)\s*-\s*(\d+)\s*(?:mins?|minutes?|m)\b/);
  const hours=hourRange?Number(hourRange[2]):(hour?Number(hour[1]):0);
  const minutes=minuteRange?Number(minuteRange[2]):(minute?Number(minute[1]):0);
  return hours*60+minutes;
}

function recipeFitsQuickFilter(r){
  const prep=recipeMinutes(r.stats?.prep),cook=r.stats?.cook?recipeMinutes(r.stats.cook):0;
  return prep!==null&&cook!==null&&prep+cook<=30;
}
function setupOverlay(){
  const menu=document.getElementById('menuOverlay'),search=document.getElementById('searchOverlay');
  const input=document.getElementById('searchInput'),results=document.getElementById('searchResults');

  document.getElementById('menuBtn').onclick=()=>{menu.dataset.open=String(menu.dataset.open!=='true')};
    const mainEl=document.getElementById('app');if(mainEl)mainEl.setAttribute('tabindex','-1');
    const syncExpanded=(btn,overlay)=>{if(!btn||!overlay)return;const f=()=>btn.setAttribute('aria-expanded',overlay.dataset.open==='true'?'true':'false');new MutationObserver(f).observe(overlay,{attributes:true,attributeFilter:['data-open']});f()};
    syncExpanded(document.getElementById('menuBtn'),menu);syncExpanded(document.getElementById('searchBtn'),search);
    /* Menu and search behave like dialogs: the page behind is inert, focus moves in and comes back, only one is open at a time. */
    search.setAttribute('role','dialog');search.setAttribute('aria-modal','true');search.setAttribute('aria-label','Search recipes');
    menu.setAttribute('role','dialog');menu.setAttribute('aria-modal','true');menu.setAttribute('aria-label','Menu');
    const behind=()=>[document.getElementById('app'),document.querySelector('.site-footer'),document.querySelector('.skip-link')].filter(Boolean);
    const refreshBehind=()=>{const any=menu.dataset.open==='true'||search.dataset.open==='true';behind().forEach(e=>any?e.setAttribute('inert',''):e.removeAttribute('inert'))};
    const watchOverlay=(overlay,btn,other,firstFocus)=>new MutationObserver(()=>{
      const open=overlay.dataset.open==='true';
      if(open&&other.dataset.open==='true')other.dataset.open='false';
      refreshBehind();
      if(open){const t=firstFocus&&firstFocus();if(t)t.focus()}
      else{const ae=document.activeElement;if((!ae||ae===document.body||overlay.contains(ae))&&other.dataset.open!=='true'&&btn)btn.focus()}
    }).observe(overlay,{attributes:true,attributeFilter:['data-open']});
    watchOverlay(menu,document.getElementById('menuBtn'),search,()=>menu.querySelector('a,button,summary'));
    watchOverlay(search,document.getElementById('searchBtn'),menu,()=>input);

  document.getElementById('searchBtn').onclick=()=>{
    const open=search.dataset.open==='true';search.dataset.open=String(!open);
    const btn=document.getElementById('searchBtn');
    btn.setAttribute('aria-label',open?'Open search':'Close search');
    if(!open){input.focus();loadSearchData().catch(()=>{})}
  };

  [menu,search].forEach(o=>o.addEventListener('click',e=>{
    if(e.target===o)o.dataset.open='false'
  }));

  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      menu.dataset.open='false';
      search.dataset.open='false';
    }
  });

  document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',e=>{
    const g=a.dataset.go;
    if(!['home','all','usuals','about','contact'].includes(g))return;
    e.preventDefault();
    const target={home:'index.html',all:'recipes/index.html',usuals:'pages/usuals.html',about:'pages/about.html',contact:'pages/contact.html'}[g];
    location.href=href(target);
  }));

 /* styles for the multi-select filters (kept here so no CSS file needs editing) */
  if(!document.getElementById('mr-filter-css')){const st=document.createElement('style');st.id='mr-filter-css';st.textContent=`/* --- search filters (multi-select) --- */
.search-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:14px 0 18px;align-items:start}
.sf-field{display:grid;gap:5px;font-size:13px}
.sf-select,.msel-find,.msel-mode select{width:100%;min-width:0;padding:9px 10px;border:1px solid var(--line);border-radius:4px;background:var(--paper);color:var(--ink);font:inherit;box-sizing:border-box}
.sf-select{height:40px;font-size:13px;font-weight:600;cursor:pointer}
.sf-select,.msel>summary{appearance:none;-webkit-appearance:none;padding-right:28px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%23151b1f' stroke-width='1.6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 10px center;background-size:10px 6px}
.msel>summary{height:38px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between}
.msel>summary::after{content:none}
.msel{border:1px solid var(--line);border-radius:4px;background:var(--paper);font-size:13px}
.msel>summary{cursor:pointer;padding:9px 10px;list-style:none;font-weight:600}

.msel[open]{grid-column:span 2}
.msel-body{padding:0 10px 10px;display:grid;gap:8px}
.msel-list{max-height:240px;overflow:auto;display:grid;gap:4px;columns:2 150px;display:block}
.msel-list label{display:block;padding:2px 0;break-inside:avoid}
.msel-list label[hidden]{display:none}
.sf-clear{justify-self:start;padding:5px 0;border:0;background:none;color:inherit;text-decoration:underline;cursor:pointer;font:inherit;font-size:13px}
.sf-count{font-size:13px;margin:0 0 10px}`;document.head.appendChild(st)}
  const tally=(rows)=>{const m=new Map();rows.forEach(list=>new Set(list.map(v=>String(v).trim()).filter(Boolean).map(v=>v.toLowerCase())).forEach(k=>{const label=list.map(v=>String(v).trim()).find(v=>v.toLowerCase()===k);const o=m.get(k)||{label,n:0};o.n++;m.set(k,o)}));return [...m.values()].sort((x,y)=>x.label.localeCompare(y.label))};
  const ingredients=tally(recipes.map(ingredientLabels)),cuisines=tally(recipes.map(cuisineValues));
  const panel=document.createElement('div');
  panel.className='search-filters';
  const makeSelect=(label,id,options)=>{
    const wrap=document.createElement('label');wrap.className='sf-field';
    const select=document.createElement('select');select.id=id;select.className='sf-select';select.setAttribute('aria-label',label);
    const initial=document.createElement('option');initial.value='';initial.textContent=label;select.appendChild(initial);
    options.forEach(value=>{const option=document.createElement('option');option.value=value;option.textContent=value;select.appendChild(option)});
    wrap.append(select);panel.appendChild(wrap);return select;
  };
  /* multi-select: a drop-down with check boxes and a small "find in list" box */
  const makeMulti=(label,id,options,extra)=>{
    const box=document.createElement('details');box.className='msel';box.id=id;
    const sum=document.createElement('summary');sum.textContent=label;
    const body=document.createElement('div');body.className='msel-body';
    const find=document.createElement('input');find.type='search';find.className='msel-find';find.placeholder='Find in list…';find.setAttribute('aria-label','Find in '+label);
    const list=document.createElement('div');list.className='msel-list';
    const rows=options.map(o=>{const row=document.createElement('label');const cb=document.createElement('input');cb.type='checkbox';cb.value=o.label;row.append(cb,document.createTextNode(' '+o.label+' ('+o.n+')'));list.appendChild(row);return {row,cb,label:o.label}});
    const get=()=>rows.filter(x=>x.cb.checked).map(x=>x.label);
    const refresh=()=>{const n=get().length;sum.textContent=label+(n?' ('+n+')':'')};
    find.addEventListener('input',()=>{const q=find.value.trim().toLowerCase();rows.forEach(x=>{x.row.hidden=!!q&&!x.label.toLowerCase().includes(q)})});
    list.addEventListener('change',()=>{refresh();updateResults()});
    body.append(find);if(extra)body.append(extra);body.append(list);box.append(sum,body);panel.appendChild(box);
    return {get,clear(){rows.forEach(x=>{x.cb.checked=false});find.value='';rows.forEach(x=>{x.row.hidden=false});refresh()}};
  };
  const timeFilter=makeSelect('COOKING TIME','searchTimeFilter',['30 mins or less']);
  const modeWrap=document.createElement('label');modeWrap.className='msel-mode';
  const mode=document.createElement('select');mode.id='searchIngredientMode';
  [['all','Recipes with ALL selected'],['any','Recipes with ANY selected']].forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;mode.appendChild(o)});
  modeWrap.append(mode);
  const ingredientFilter=makeMulti('INGREDIENT','searchIngredientFilter',ingredients,modeWrap);
  const cuisineFilter=makeMulti('CUISINE','searchCuisineFilter',cuisines);
  const clear=document.createElement('button');clear.type='button';clear.className='sf-clear';clear.textContent='Clear filters';
  panel.appendChild(clear);
  results.parentNode.insertBefore(panel,results);
  function updateResults(){if(!searchReady()){loadSearchData().then(updateResults).catch(()=>{results.innerHTML='<p class="sf-count">Search is unavailable right now. Please try again.</p>'});return}
    const f={q:input.value.trim().toLowerCase(),time:timeFilter.value,ings:ingredientFilter.get(),cuis:cuisineFilter.get(),mode:mode.value};
    const filtering=!!(f.q||f.time||f.ings.length||f.cuis.length);
    const hits=filtering?recipes.filter(r=>searchFilterHit(r,f)):[];
    results.innerHTML=filtering?`<p class="sf-count">${hits.length} recipe${hits.length===1?'':'s'}</p>${hits.length?cards(hits):''}`:'';
  }
  input.addEventListener('input',updateResults);
  timeFilter.addEventListener('change',updateResults);
  mode.addEventListener('change',updateResults);
  clear.addEventListener('click',()=>{input.value='';timeFilter.value='';mode.value='all';ingredientFilter.clear();cuisineFilter.clear();updateResults();input.focus()});
}
function category(){const p=new URLSearchParams(location.search),v=p.get('value')||document.body.dataset.value||'';
  const type={source:'source',cuisine:'cuisine',meal:'course'}[page];if(!type)return;
  const list=filterRecipes(type,v);
  if(v&&document.body.dataset.value&&isHub(type,v)){const h=hubInfo(type,v,list);
    const crumb=`<nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="${root||'./'}">Home</a></li><li><a href="${href('recipes/index.html')}">Recipes</a></li><li aria-current="page">${esc(h.title)}</li></ol></nav>`;
    listPage(h.title,list,h.sub,{crumb,metaTitle:h.title,metaDesc:h.sub});return}
  listPage(cutieText(v)||({source:'By Source',cuisine:'By Cuisine',course:'By Course'}[type]),list)}
function all(){const q=new URLSearchParams(location.search).get('q')||'';const tag=(new URLSearchParams(location.search).get('tag')||'').trim();if(tag&&!q){const tl=tag.toLowerCase();const list=sortedAll().filter(r=>!r.isUsuals&&Array.isArray(r.tags)&&r.tags.some(t=>String(t).toLowerCase()===tl));const tagIntro={'holiday staples':'The pies, bakes and festive dishes we come back to every holiday season. Make-ahead friendly and tested for a busy table.'}[tl]||'';listPage(tag,list,tagIntro);setMeta(tag,tagIntro?`${tagIntro} ${list.length} recipes from ${SITE_NAME}.`:`${tag}: ${list.length} recipe${list.length===1?'':'s'} from ${SITE_NAME}.`);return}if(q&&!searchReady()){app.innerHTML='<div class="wrap"><p class="body-copy">Searching…</p></div>';loadSearchData().then(all).catch(()=>listPage('View All',sortedAll()));return}listPage(q?`Recipes: ${q}`:'View All',q?filterRecipes('search',q):sortedAll());if(!q)setMeta('All Recipes','Every recipe from MIDNIGHT RECIPES: pies and bakes, comfort food all over the world, and the last-night cooking stories.')}
async function init(){try{setupMenu();setupOverlay();if(!window.MIDNIGHT_IMAGES_EMBEDDED){try{const res=await fetch(root+'assets/js/image-manifest.json');if(res.ok)imageManifest=await res.json();}catch(e){imageManifest={}}}if(page==='home')top();else if(page==='all')all();else if(page==='latest')listPage('Latest Recipes',recipes.filter(r=>!r.isUsuals));else if(page==='recipe')recipe();else if(['source','cuisine','meal'].includes(page))category();else if(page==='about')about();else if(page==='contact')contact();else if(page==='favorites')favorites();else if(page==='usuals')usuals();else if(page==='usual')usual()}finally{revealPage()}}
function revealPage(){document.body.classList.add('mr-ready');const a=document.getElementById('app');if(a)a.removeAttribute('data-prerender')}
init();
})();
