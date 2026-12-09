const CATEGORIES={all:'新しい活動とお知らせ',field:'見学会',online:'オンライン勉強会',news:'お知らせ・Slack',archive:'過去の活動記録'};
let showAllActivities=false,showAllPhotos=false;
const $=s=>document.querySelector(s);const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let filter='all',query='',savedOnly=false,currentActivity=null,currentPhoto=0,routePushed=false;let saved=new Set();try{saved=new Set(JSON.parse(localStorage.getItem('wakate-saved')||'[]'));}catch{}
const bookmark='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4Z"/></svg>';
let toastTimer;function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2200);}
function dateLabel(a){return a.dateLabel||a.date.replaceAll('-','.');}
const categorySymbols = { field: 'map', online: 'computer', news: 'dialogue', archive: 'book' };
const themeSymbols = [
  [/農業水利|農学|灌漑|かんがい|irrigation|agriculture/i, 'rice'],
  [/気象|降水|meteorology|weather/i, 'rain'],
  [/治水|河川管理|flood management|flood control/i, 'dam']
];

function symbolForTitle(title) {
  return themeSymbols.find(([pattern]) => pattern.test(title || ''))?.[1];
}

function activitySymbol(activity, session) {
  const byId = id => WAKATE_ICON_OPTIONS.find(icon => icon.id === id);
  const sessionSymbol = session && byId(symbolForTitle(session.title));
  if (sessionSymbol) return sessionSymbol;

  // Older entries often carry a generic brand selection. Resolve those from their content.
  const selected = byId(activity.cmsIcon);
  if (selected && selected.category !== 'brand') return selected;
  const editorial = byId(activity.symbol) || WAKATE_ICON_OPTIONS.find(icon =>
    icon.category !== 'brand' && activity.cover === icon.src);
  if (editorial) return editorial;
  const topic = byId(symbolForTitle(activity.title));
  if (topic) return topic;
  const legacy = { field: 'map', online: 'computer', harbor: 'bus' };
  return byId(legacy[selected?.id] || categorySymbols[activity.category]) || byId('mother');
}

function activityLogo(activity) {
  return activitySymbol(activity).src;
}
function setHighlightSymbol(card, activity) {
  const image = card.querySelector('.highlight-image img');
  if (!image) return;
  card.dataset.category = activity.category;
  image.src = activityLogo(activity);
}
for (const card of document.querySelectorAll('.activity-highlights a[data-open]')) {
  const activity = ACTIVITIES.find(item => item.id === card.dataset.open);
  if (activity) setHighlightSymbol(card, activity);
}
function activityMark(activity) {
  return `<img class="detail-activity-mark" src="${esc(activityLogo(activity))}" alt="" aria-hidden="true">`;
}
function illustration(a){return `<div class="illustration ${a.red?'red':''}"><small${uiTranslationAttributes(a.visualLabel)}>${esc(a.visualLabel)}</small><b${uiTranslationAttributes(a.visual)}>${esc(a.visual)}</b><span${uiTranslationAttributes(a.visualText)}>${esc(a.visualText)}</span></div>`;}
function saveActivity(id){if(saved.has(id))saved.delete(id);else saved.add(id);try{localStorage.setItem('wakate-saved',JSON.stringify([...saved]));}catch{}renderGrid();if(currentActivity?.id===id){const b=$('#detail-save');if(b){b.classList.toggle('saved',saved.has(id));b.textContent=saved.has(id)?'保存済み':'この端末に保存';}}toast(saved.has(id)?'この端末に保存しました':'保存を解除しました');}
function renderGrid(){let list=ACTIVITIES.filter(a=>!a.studySeries&&(filter==='all'||a.category===filter||(filter==='archive'&&a.completed))&&(!savedOnly||saved.has(a.id))&&(!query||[a.title,a.location,a.label,a.intro,...a.paragraphs,...[a.title,a.location,a.label,a.intro,...a.paragraphs].map(uiEnglishText)].join(' ').toLowerCase().includes(query.toLowerCase())));const sort=$('#sort').value;if(sort==='new')list.sort((a,b)=>(b.date||'').localeCompare(a.date||''));if(sort==='old')list.sort((a,b)=>(a.date||'').localeCompare(b.date||''));setUiText($('#grid-title'),savedOnly?'この端末に保存した活動':query?`「${query}」の検索結果`:CATEGORIES[filter],savedOnly?'Activities saved on this device':query?`Search results for “${query}”`:uiEnglishText(CATEGORIES[filter]));$('#grid-title').classList.toggle('visually-hidden',filter==='all'&&!query&&!savedOnly);setUiText($('#result-count'),`${list.length}件${savedOnly?' ／ このブラウザのみ':''}`,`${list.length} ${list.length===1?'activity':'activities'}${savedOnly?' / this browser only':''}`);$('#empty').hidden=!!list.length;$('#clear-filter').hidden=filter==='all'&&!query&&!savedOnly;$('#activities-more').hidden=true;
const saveButton=a=>`<button class="card-save" data-save="${a.id}" aria-label="${esc(a.title)}を${saved.has(a.id)?'保存から削除':'保存'}" data-ui-aria-en="${esc((saved.has(a.id)?'Remove saved activity: ':'Save activity: ')+(uiEnglishText(a.title)||a.title))}" aria-pressed="${saved.has(a.id)}">${bookmark}</button>`;
const row=a=>`<article class="activity-row"><a class="row-link" href="#activity/${a.id}" data-activity="${a.id}"><div class="row-date"><img class="activity-row-symbol" src="${esc(activityLogo(a))}" alt=""><strong${uiTranslationAttributes(dateLabel(a))}>${esc(dateLabel(a))}</strong><span class="row-status">${esc(a.label)}</span></div><div class="row-copy"><h3${uiTranslationAttributes(a.title)}>${esc(a.title)}</h3><p${uiTranslationAttributes(a.intro)}>${esc(a.intro)}</p></div><span class="row-arrow" aria-hidden="true">→</span></a>${saveButton(a)}</article>`;
const card=a=>`<article class="activity-card"><a class="card-link" href="#activity/${a.id}" data-activity="${a.id}"><div class="card-image logo-thumbnail"><img src="${esc(activityLogo(a))}" alt="" loading="lazy"></div><div><p class="card-meta"${` data-ui-en="${esc(uiEnglishText(a.label)||a.label)}${a.photos?.length?` · ${a.photos.length} photos`:""}"`}>${esc(a.label)}${a.photos?.length ? ` · ${a.photos.length}枚の写真` : ''}</p><h3${uiTranslationAttributes(a.title)}>${esc(a.title)}</h3><p class="card-date"${` data-ui-en="${esc(uiEnglishText(dateLabel(a))||dateLabel(a))} · ${esc(uiEnglishText(a.location)||a.location)}"`}>${esc(dateLabel(a))} · ${esc(a.location)}</p><p class="card-excerpt"${uiTranslationAttributes(a.intro)}>${esc(a.intro)}</p></div></a>${saveButton(a)}</article>`;
const groups=[['予定・お知らせ',list.filter(a=>(a.category==='online'&&!a.completed)||a.category==='news'),false],['現地見学のレポート',list.filter(a=>a.category==='field'),true],['これまでの活動記録',list.filter(a=>a.category==='archive'||(a.completed&&a.category==='online')),false]];
$('#activity-grid').innerHTML=groups.filter(g=>g[1].length).map(([label,items,photo])=>`<section class="listing-group"><h4>${label}</h4><div class="${photo?'report-cards':'activity-list'}">${items.map(photo?card:row).join('')}</div></section>`).join('');$('#activity-grid').querySelectorAll('[data-activity]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openActivity(a.dataset.activity);}));$('#activity-grid').querySelectorAll('[data-save]').forEach(b=>b.addEventListener('click',()=>saveActivity(b.dataset.save)));$('#saved-button').setAttribute('aria-pressed',savedOnly);document.querySelectorAll('[data-filter]').forEach(b=>{const active=b.dataset.filter===filter&&!savedOnly;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',active);});}
function clearFilters(){showAllActivities=false;filter='all';query='';savedOnly=false;$('#search').value='';renderGrid();}
function changeCategory(value){showAllActivities=false;filter=value;savedOnly=false;query='';$('#search').value='';renderGrid();}
$('#search-form').addEventListener('submit',e=>{e.preventDefault();query=$('#search').value.trim();renderGrid();$('#browse').scrollIntoView({behavior:'smooth',block:'start'});});let searchTimer;$('#search').addEventListener('input',e=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{query=e.target.value.trim();renderGrid();},160);});
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>changeCategory(b.dataset.filter)));document.querySelectorAll('[data-category]:not([data-open])').forEach(b=>b.addEventListener('click',()=>{changeCategory(b.dataset.category);$('#browse').scrollIntoView({behavior:'smooth'});}));document.querySelectorAll('[data-query]').forEach(b=>b.addEventListener('click',()=>{query=b.dataset.query;filter='all';savedOnly=false;$('#search').value=query;renderGrid();}));$('#clear-filter').addEventListener('click',clearFilters);$('#reset-search').addEventListener('click',clearFilters);$('#sort').addEventListener('change',renderGrid);$('#saved-button').addEventListener('click',()=>{$('#activity-browser').open=true;savedOnly=!savedOnly;query='';filter='all';$('#search').value='';renderGrid();$('#browse').scrollIntoView({behavior:'smooth'});});
const detail=$('#detail-dialog');let activityTrail=[];
function openActivity(id,push=true,photoIndex=null){if(push&&currentActivity&&detail.open&&currentActivity.id!==id)activityTrail.push({id:currentActivity.id,photo:currentPhoto,scroll:detail.scrollTop});const legacy=['waju-museum','agricultural-water','science-museum','nagara-water','ukai-museum','bus-conversation','weather-field','science-visit','inside-devices','balloon-experiment','gifu-city-view','nagara-riverside','river-model-discussion','wooden-waterworks','raised-stone-wall','waju-life-model','organizer-team','community-gathering','flow-under-gate','intake-landscape','weir-and-water','kotsu-water-history','waterworks-monument'];if(legacy.includes(id))id='gifu-2026';const a=ACTIVITIES.find(x=>x.id===id);if(!a)return;currentActivity=a;currentPhoto=0;if(push){history.pushState({activity:id},'',`#activity/${id}`);routePushed=true;}$('#detail-type').textContent=a.label;renderDetail(a);$('#detail-back').textContent=activityTrail.length?'← 前の記事へ':'← 閉じて戻る';if(a.photos?.length>1)showPhoto(photoIndex??(a.id==='gifu-2026'?4:0));if(!detail.open)detail.showModal();detail.scrollTop=0;}
function renderHakodatePlan(a){const p=a.plan;return `<div class="hakodate-plan"><div class="plan-chips" aria-label="企画概要" data-ui-aria-en="Event overview">${p.chips.map(c=>`<div><img src="${esc('assets/icons/'+c.icon+'.png')}" alt=""><span><small${uiTranslationAttributes(c.label)}>${esc(c.label)}</small><strong${uiTranslationAttributes(c.value)}>${esc(c.value)}</strong></span></div>`).join('')}</div><section aria-labelledby="plan-visits-title"><h3 id="plan-visits-title"><span data-ui-en="Connect three field sites">3つの現場を、つなぐ。</span><small data-ui-en="Proposed visits">見学候補</small></h3><div class="plan-visits">${p.visits.map(v=>`<article><img src="${esc('assets/icons/'+v.icon+'.png')}" alt=""><div><h4${uiTranslationAttributes(v.title)}>${esc(v.title)}</h4><p${uiTranslationAttributes(v.caption)}>${esc(v.caption)}</p></div></article>`).join('')}</div></section><section aria-labelledby="plan-flow-title"><h3 id="plan-flow-title"><span data-ui-en="Observe, discuss and learn">見て、話して、持ち帰る。</span><small data-ui-en="Proposed schedule">当日の流れ・案</small></h3><ol class="plan-flow">${p.flow.map((v,i)=>`<li><span class="plan-step-number">0${i+1}</span><img src="${esc('assets/icons/'+v.icon+'.png')}" alt=""><small${uiTranslationAttributes(v.time)}>${esc(v.time)}</small><strong${uiTranslationAttributes(v.title)}>${esc(v.title)}</strong><p${uiTranslationAttributes(v.caption)}>${esc(v.caption)}</p>${i<2?'<span class="plan-step-arrow" aria-hidden="true">→</span>':''}</li>`).join('')}</ol></section><p class="plan-pending"${uiTranslationAttributes(a.sourceNote)}>${esc(a.sourceNote)}</p></div>`;}
function activityDocumentURL(value,preview=false){if(typeof value!=='string')return '';if(/^\/api\/cms\/public\/documents\/[a-z0-9-]+$/.test(value))return new URL(value,SERVICE_SITE).href;if(/^assets\/docs\/[a-z0-9-]+\.pdf$/.test(value))return value;try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||!u.pathname.toLowerCase().endsWith('.pdf'))return '';const host=u.hostname.toLowerCase();if(host==='localhost'||/\.(localhost|local|internal)$/.test(host)||host.includes(':')||/^(127\.|10\.|192\.168\.|169\.254\.|0\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host))return '';return u.href;}catch{return '';}}
function activityRecordIcon(id){const list=typeof WAKATE_ICON_OPTIONS==='undefined'?[]:WAKATE_ICON_OPTIONS;return list.find(x=>x.id===id)?.src||('assets/icons/'+(['map','pencil','meeting','dialogue','presentation','bus','book','camera','report'].includes(id)?id:'report')+'.png');}
function renderActivityDiscussion(a){const custom=Array.isArray(a.recordSections),items=custom?a.recordSections:(a.discussion||[]);if(!items.length)return '';const heading=custom?'活動の経過':'岐阜見学会の活動記録';return `<section class="activity-discussion"><span class="eyebrow">ACTIVITY RECORDS</span><h3 data-ui-en="${custom?'Activity process':'Gifu field-trip activity record'}">${heading}</h3><div>${items.map((x,i)=>`<details><summary><img src="${esc(activityRecordIcon(x.icon))}" alt=""><span><small>${String(i+1).padStart(2,'0')}${x.label?' · '+esc(x.label):''}</small><b${!custom&&x.enTitle?` data-ui-en="${esc(x.enTitle)}"`:''}>${esc(x.title)}</b></span><i aria-hidden="true">＋</i></summary><p${!custom&&x.en?` data-ui-en="${esc(x.en)}"`:''}>${esc(x.body)}</p></details>`).join('')}</div>${a.id==='gifu-2026'?'<nav aria-label="関連する活動記録" data-ui-aria-en="Related activity records"><a class="primary-link" href="#gallery" data-ui-en="View the field-trip photos">当日の写真を見る ↗</a><a class="primary-link" href="#activity/study-2027" data-ui-en="Explore the next study sessions">次の勉強会へ ↗</a></nav>':''}</section>`;}
function renderActivityDocuments(a){
 const custom=Array.isArray(a.publicDocuments);const docs=(custom?a.publicDocuments:ACTIVITY_RECORD_DOCUMENTS.filter(d=>d.activities.includes(a.id)&&/^assets\/docs\/[a-z0-9-]+\.pdf$/.test(d.href))).filter(d=>activityDocumentURL(d.href,!!a.adminPreview));
 if(!docs.length)return '';
 const translate=(key,value)=>!custom&&value?` data-ui-en="${esc(value)}"`:'';
 const card=d=>{const size=Number.isSafeInteger(d.bytes)&&d.bytes>0?(d.bytes>=1000000?(d.bytes/1000000).toFixed(1)+' MB':Math.ceil(d.bytes/1000)+' KB'):'';const pages=Number.isSafeInteger(d.pages)&&d.pages>0?d.pages:null;return `<a href="${esc(activityDocumentURL(d.href,!!a.adminPreview))}" class="activity-document-card" target="_blank" rel="noopener noreferrer"><img src="${esc(activityRecordIcon(d.icon))}" alt=""><span>${d.label?`<small${translate('label',d.enLabel)}>${esc(d.label)}</small>`:''}<b${translate('title',d.enTitle)}>${esc(d.title)}</b>${d.note?`<span${translate('note',d.enNote)}>${esc(d.note)}</span>`:''}<em data-ui-en="PDF${pages?' · '+pages+(pages===1?' page':' pages'):''}${size?' · '+esc(size):''}">PDF${pages?' '+pages+'頁':''}${size?' · '+esc(size):''}</em></span><i aria-hidden="true">↗</i></a>`;};
 const sections=[{group:'preparation',title:'打合せ・準備の資料',enTitle:'Meeting & preparation documents'},{group:'summary',title:'活動記録の資料',enTitle:'Activity documents'}];
 return sections.map(section=>{const items=docs.filter(d=>(d.group||'summary')===section.group);if(!items.length)return '';return `<section class="activity-documents" data-document-group="${section.group}"><h3 data-ui-en="${section.enTitle}">${section.title}</h3><div>${items.map(card).join('')}</div></section>`;}).join('');
}
function renderDetail(a){const visualPlan=a.id==='hakodate-2027'&&a.plan&&hasSeedEnglish(a);const related=ACTIVITIES.filter(r=>(a.relatedIds||['gifu-2026','online-2026','study-2027']).includes(r.id)&&r.id!==a.id).slice(0,2);$('#detail-content').innerHTML=`<div class="detail-body"><div><div class="detail-photo${a.recordScreen&&a.photos?.[0]?.src?.endsWith('/online-study-20260515.jpeg')?' record-screen':''}">${a.photos?.length?`<img id="detail-image" src="${esc(a.photos[0].src)}" alt="${esc(a.photos[0].alt)}"${a.photos[0].altEn?` data-ui-alt-en="${esc(a.photos[0].altEn)}"`:''}>${a.photos.length>1?'<button class="photo-nav prev" aria-label="前の写真" data-ui-aria-en="Previous photo">‹</button><button class="photo-nav next" aria-label="次の写真" data-ui-aria-en="Next photo">›</button><span class="photo-position" id="photo-position"></span>':''}`:illustration(a)}</div>${a.photos?.length?`<p class="photo-caption" id="photo-caption"${a.photos[0].altEn?` data-ui-en="${esc(englishPhotoCaption(a.photos[0]))}"`:''}>${esc(photoCaption(a.photos[0]))}</p>`:''}${a.photos?.length>1?`<div class="detail-thumbs">${a.photos.map((p,i)=>`<button data-photo="${i}" class="${i===0?'active':''}" aria-label="写真${i+1}: ${esc(p.alt)}" data-ui-aria-en="Photo ${i+1}: ${esc(p.altEn||p.alt)}"><img src="${esc(p.src)}" alt=""></button>`).join('')}</div>`:''}</div><div class="detail-copy">${a.category==='online'&&!a.photos?.length?`<img class="detail-illustration" src="${a.completed?esc(a.cover):a.id==='study-2027'?'assets/brand/research.png':'assets/brand/dialogue.png'}" alt="${a.id==='study-2027'?'研究ノートと図を使って学ぶイメージ':'オンラインで対話するイメージ'}" data-ui-alt-en="${a.id==='study-2027'?'Learning with research notes and diagrams':'People exchanging ideas online'}" width="160" height="107">`:''}<div class="detail-kicker">${a.completed?'':activityMark(a)}<span>JSHWR WAKATE / ${a.category==='archive'?'ACTIVITY RECORDS':a.category==='field'?'FIELD NOTES':a.category==='online'?'STUDY SESSIONS':'NEWS'}</span></div><h2 id="detail-title"${uiTranslationAttributes(a.title)}>${visualPlan?a.title.split("、").map((t,i)=>`<span class="plan-title-part">${esc(t)}${i===0?"、":""}</span>`).join(''):esc(a.title)}</h2>${visualPlan?'':`<div class="detail-meta"><span${uiTranslationAttributes(dateLabel(a))}>${esc(dateLabel(a))}</span><span class="tag"${uiEnglishText(a.label)?` data-ui-en="${esc(uiEnglishText(a.label))}"`:""}>${esc(a.label)}</span></div>`}<p><strong${uiTranslationAttributes(a.intro)}>${esc(a.intro)}</strong></p>${visualPlan?renderHakodatePlan(a):a.paragraphs.map(p=>`<p${uiTranslationAttributes(p)}>${esc(p)}</p>`).join('')}${a.points?.length?`<h3 data-ui-en="${a.category==='online'?'At a glance':'Highlights'}">${a.category==='online'?'開催概要':'この活動のポイント'}</h3><ul>${a.points.map(p=>`<li${uiTranslationAttributes(p)}>${esc(p)}</li>`).join('')}</ul>`:''}<div class="detail-actions">${a.id==='slack-guide'?'<button class="primary-link" id="slack-contact-button" data-ui-en="Ask to join Slack">Slackへの参加を希望する →</button>':''}${a.source?`<a class="primary-link" href="${esc(a.source)}" target="_blank" rel="noopener">${esc(a.sourceLabel)} ↗</a>`:''}${a.calendar?`<a class="primary-link" href="${esc(a.calendar)}" download data-ui-en="Calendar file">カレンダーファイル ↓</a>`:''}<button id="detail-save" class="${saved.has(a.id)?'saved':''}">${saved.has(a.id)?'保存済み':'この端末に保存'}</button><button id="copy-link">ページのリンクをコピー</button></div>${a.sourceNote&&!visualPlan?`<p class="detail-source"${uiTranslationAttributes(a.sourceNote)}>${esc(a.sourceNote)}</p>`:''}</div></div>${renderActivityDiscussion(a)}${renderActivityDocuments(a)}${a.id==='gifu-2026'&&!a.cmsId?'<figure class="gifu-members-figure"><img src="assets/gallery/organizer-team.webp" alt="岐阜見学会をともにつくった9人の若手会メンバー" data-ui-alt-en="Nine members who helped organize the Gifu field visit" loading="lazy"><figcaption data-ui-en="Members who helped organize the Gifu field visit">岐阜見学会をともにつくった若手会メンバー</figcaption></figure>':''}<nav class="detail-crosslinks" aria-label="関連する案内" data-ui-aria-en="Related information"><button id="detail-members-link">メンバーを見る ↗</button><button id="detail-cycle-link">若手会の1年 ↗</button><button id="detail-contact-link">若手会へ連絡 ↗</button></nav>${related.length?`<div class="detail-next"><h3>こちらの活動も</h3><div class="related-list">${related.map(r=>`<button class="related-card" data-related="${r.id}"><img src="${esc(activityLogo(r))}" alt="" loading="lazy"><span class="related-card-text"><small${uiTranslationAttributes(dateLabel(r))}>${esc(dateLabel(r))}</small><b${uiTranslationAttributes(r.title)}>${esc(r.title)}</b></span><span class="related-arrow" aria-hidden="true">→</span></button>`).join('')}</div></div>`:''}`;document.querySelector('.detail-body').classList.toggle('text-only',!a.photos?.length);document.querySelector('.detail-body').classList.toggle('has-visual-plan',!!visualPlan);$('#slack-contact-button')?.addEventListener('click',()=>{detail.close();openContact('slack');});$('#detail-save').addEventListener('click',()=>saveActivity(a.id));$('#copy-link').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);toast('この活動のリンクをコピーしました');}catch{toast('アドレスバーのリンクをコピーしてください');}});document.querySelectorAll('[data-related]').forEach(b=>b.addEventListener('click',()=>openActivity(b.dataset.related)));document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>showPhoto(Number(b.dataset.photo))));$('.photo-nav.prev')?.addEventListener('click',()=>showPhoto(currentPhoto-1));$('.photo-nav.next')?.addEventListener('click',()=>showPhoto(currentPhoto+1));if(a.photos?.length>1)showPhoto(0);const publicLinkGroups=new Map();for(const item of a.links){const link=element('a','primary-link',item.label);let url;try{url=new URL(item.href,document.baseURI);}catch{continue;}if(!['https:','http:'].includes(url.protocol)&&!(url.protocol==='file:'&&location.protocol==='file:'))continue;link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';if(item.labelEn)link.dataset.uiEn=item.labelEn;let target=$('.detail-actions');if(item.group){if(!publicLinkGroups.has(item.group)){const section=element('section','detail-public-links'),heading=element('h3','',item.group),links=element('div','detail-actions');if(item.groupEn)heading.dataset.uiEn=item.groupEn;section.append(heading,links);$('.detail-copy').append(section);publicLinkGroups.set(item.group,links);}target=publicLinkGroups.get(item.group);}target.append(link);}if(typeof attachEventResources==='function')attachEventResources(a);$('#detail-members-link').addEventListener('click',()=>{detail.close();showMembers();});$('#detail-cycle-link').addEventListener('click',()=>{detail.close();showAbout();$('.annual-cycle').scrollIntoView({block:'start'});});$('#detail-contact-link').addEventListener('click',()=>{detail.close();openContact();});}
function showPhoto(index){const photos=currentActivity?.photos;if(!photos?.length)return;currentPhoto=(index+photos.length)%photos.length;$('#detail-image').src=photos[currentPhoto].src;$('#detail-image').alt=photos[currentPhoto].alt;delete $('#detail-image').dataset.uiAltJa;if(photos[currentPhoto].altEn)$('#detail-image').dataset.uiAltEn=photos[currentPhoto].altEn;else delete $('#detail-image').dataset.uiAltEn;setUiText($('#photo-caption'),photoCaption(photos[currentPhoto]),englishPhotoCaption(photos[currentPhoto]));$('#photo-position').textContent=`${currentPhoto+1} / ${photos.length}`;document.querySelectorAll('[data-photo]').forEach(b=>b.classList.toggle('active',Number(b.dataset.photo)===currentPhoto));}
function closeDetail(){activityTrail=[];if(detail.open)detail.close();currentActivity=null;if(location.hash.startsWith('#activity/')){history.replaceState({},'',location.pathname+location.search);routePushed=false;}}
$('#detail-close').addEventListener('click',closeDetail);$('#detail-back').addEventListener('click',()=>{const previous=activityTrail.pop();if(previous){openActivity(previous.id,false,previous.photo);history.replaceState({activity:previous.id},'',`#activity/${previous.id}`);detail.scrollTop=previous.scroll;}else closeDetail();});detail.addEventListener('cancel',e=>{e.preventDefault();closeDetail();});detail.addEventListener('click',e=>{if(e.target===detail)closeDetail();});detail.addEventListener('keydown',e=>{if(!currentActivity?.photos||currentActivity.photos.length<2)return;if(e.key==='ArrowRight'){e.preventDefault();showPhoto(currentPhoto+1);}if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(currentPhoto-1);}});function syncRoute(){if(typeof handleParticipationInfoBack==='function'&&handleParticipationInfoBack())return;if(document.querySelector('#participation-dialog[open],#participation-dialog[data-restoring="true"]'))return;const id=location.hash.startsWith('#activity/')?decodeURIComponent(location.hash.slice(10)):null;if(id){if(currentActivity?.id===id&&detail.open)return;openActivity(id,false);}else if(detail.open){detail.close();currentActivity=null;}}window.addEventListener('popstate',syncRoute);document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openActivity(b.dataset.open);}));
const info=$('#info-dialog');function openInfo(title,html){$('#info-title').textContent=title;$('#info-content').innerHTML=html;if(!info.open)info.showModal();info.scrollTop=0;}
$('#info-close').addEventListener('click',()=>info.close());info.addEventListener('click',e=>{if(e.target===info)info.close();});
function showAbout(){openInfo('若手会について',`<div class="about-logo"><img src="assets/wakate-logo.png" alt="若手会の合流シンボル" data-ui-alt-en="The Young Researchers Group’s confluence symbol"><div><b data-ui-en="JSHWR Young Researchers Group">水文・水資源学会 若手会</b><small data-ui-en="Research exchange across disciplines">分野を越えた研究交流の場</small></div></div><p class="english-note" lang="en">Young researchers, engineers and students exchange ideas across hydrology and water resources. Field visits, study sessions and everyday dialogue connect our different disciplines.</p><div class="about-story"><p class="authored-ja">水文・水資源学に関わる若手研究者・技術者・学生が、分野や所属を越えて交流する会です。土木・農学・気象など、それぞれの研究背景や現場から見える課題を持ち寄り、学び合う機会をつくっています。</p><img src="assets/brand/fieldwork.png" alt="流域の地図と水位標を描いた現場観測のイメージ" data-ui-alt-en="Field observation illustrated with a basin map and water-level gauge" width="330" height="220"></div><div class="about-points"><div><small data-ui-en="Field visits">現地見学</small><h3 data-ui-en="Visit facilities and observation sites">施設と観測の現場へ</h3><p data-ui-en="Visit facilities and communities to learn about flood management, water use and monitoring.">実際の施設や地域を訪れ、治水・利水・観測の取り組みを学びます。</p></div><div><small data-ui-en="Research exchange">研究交流</small><h3 data-ui-en="Understand different perspectives">背景から話し合う</h3><p data-ui-en="Our online study sessions cover irrigation, meteorology and flood management.">オンライン勉強会で、農業水利・気象・治水を取り上げます。</p></div><div><small data-ui-en="Ongoing conversations">日々の対話</small><h3 data-ui-en="Talk across institutions">所属を越えて相談する</h3><p data-ui-en="Build connections for discussing research and activities across universities, companies and regions.">大学や企業、地域の垣根を越えて、気軽に研究や活動の話ができる関係を育みます。</p></div></div><section class="annual-roadmap annual-cycle" aria-labelledby="annual-plan-title"><div class="annual-heading"><span>OUR YEAR</span><h3 id="annual-plan-title" data-ui-en="Our annual activity cycle">若手会の1年</h3></div><ol><li><button data-cycle="online-2026"><span class="cycle-number">01</span><img src="assets/icons/dialogue.png" alt=""><b>顔合わせ</b></button></li><li><button data-cycle="study-2027"><span class="cycle-number">02</span><img src="assets/icons/book.png" alt=""><b data-ui-en="Cross-disciplinary study sessions">分野別の勉強会</b></button></li><li><button data-cycle="gifu-2026"><span class="cycle-number">03</span><img src="assets/icons/binoculars.png" alt=""><b>現地見学・交流</b></button></li><li><button data-cycle="articles"><span class="cycle-number">04</span><img src="assets/icons/presentation.png" alt=""><b>成果の共有</b></button></li><li><button data-cycle="contact"><span class="cycle-number">05</span><img src="assets/icons/pencil.png" alt=""><b>次の企画</b></button></li></ol><p class="cycle-return" data-ui-en="Keep connecting, meeting and learning. ↺">次の出会いと学びへ、またつながっていく。 ↺</p></section><div class="materials-teaser"><div><h3 data-ui-en="Designs for your group activities">活動に使える、若手会の素材。</h3><p data-ui-en="Logos, 30 icons, illustrations and decorative elements.">ロゴ・30のアイコン・イラストと飾り。</p><button id="about-materials" class="primary-link" data-ui-en="Browse design materials">素材ダウンロードへ <span aria-hidden="true">↓</span></button></div><img src="assets/icons/camera.png" alt=""></div><p class="note-box" data-ui-en="The Hakodate field visit is being planned. Dates and destinations are not yet confirmed. Check the event page for registration details.">函館での現地活動は企画段階で、開催日時・訪問先は未確定です。参加受付はイベントの案内でご確認ください。</p>`);if(typeof renderAnnualCycle==='function')renderAnnualCycle();$('#about-materials')?.addEventListener('click',showMaterials);document.querySelectorAll("[data-cycle]").forEach(b=>b.addEventListener("click",()=>{info.close();if(b.dataset.cycle==="contact")openContact();else if(b.dataset.cycle==="articles")showArticleLibrary();else openActivity(b.dataset.cycle);}));document.querySelectorAll("[data-roadmap]").forEach(b=>b.addEventListener("click",()=>{info.close();openActivity(b.dataset.roadmap);}));}
function showMembers(){
  if (location.hash !== '#members') history.pushState({ memberList: true }, '', '#members');
  openInfo('メンバー',`<p class="authored-ja" data-ui-en="Meet the people shaping our activities across institutions and disciplines.">所属も、専門も、さまざま。活動をともにつくるメンバーを紹介します。</p><p class="english-note" lang="en">Meet the people shaping our activities. Links lead to official institutions or verified research introductions; names are kept in their original form.</p><input class="member-search" id="member-search" type="search" placeholder="名前・所属でさがす" data-ui-placeholder-en="Search names or affiliations" aria-label="メンバーを名前・所属で検索" data-ui-aria-en="Search members by name or affiliation"><div class="member-grid" id="member-grid"></div><p id="member-count" aria-live="polite"></p>`);const render=q=>{const members=siteDisplay.members;const count=renderDisplayMembers($('#member-grid'),members,q);$('#member-count').textContent=`${count} / ${members.length} members`;};render('');$('#member-search').addEventListener('input',e=>render(e.target.value));const profileEntry=cmsButton('自分の登録情報を確認する →',showMyProfile,true);$('#info-content').prepend(profileEntry);}
['#about-button','#footer-about'].forEach(s=>$(s).addEventListener('click',showAbout));['#members-button','#community-members','#footer-members'].forEach(s=>$(s).addEventListener('click',showMembers));renderGrid();window.addEventListener('DOMContentLoaded',syncRoute,{once:true});

$('#activities-more').addEventListener('click',()=>{showAllActivities=true;renderGrid();});
function englishPhotoCaption(photo){return [photo.placeEn,photo.altEn].filter(Boolean).join(' | ');}
function photoCaption(photo) {
  return [photo.place, photo.alt].filter(Boolean).join(' ｜ ');
}

function renderPhotos() {
  const entries = ACTIVITIES.filter(activity => activity.photos?.length)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .flatMap(activity => activity.photos.flatMap((photo, index) =>
      (photo.gallery ?? activity.gallery ?? false) ? [{ activity, photo, index }] : []));
  const visible = showAllPhotos ? entries : entries.slice(0, 6);
  const grid = $('#photo-grid');
  grid.replaceChildren();
  grid.classList.toggle('expanded', showAllPhotos);
  for (const { activity, photo, index } of visible) {
    const card = document.createElement('button');
    card.className = 'photo-card';
    card.type = 'button';
    card.setAttribute('aria-label', [activity.title, photoCaption(photo)].join(' ｜ '));if(photo.altEn)card.dataset.uiAriaEn=[uiEnglishText(activity.title)||activity.title,englishPhotoCaption(photo)].join(' | ');
    const frame = document.createElement('div');
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt;if(photo.altEn)image.dataset.uiAltEn=photo.altEn;
    image.loading = 'lazy';
    frame.append(image);
    const place = document.createElement('strong');
    setUiText(place,photo.place || photo.alt,photo.placeEn || photo.altEn || '');
    const caption = document.createElement('span');
    setUiText(caption,[photo.place && photo.alt, activity.title].filter(Boolean).join(' ｜ '),photo.altEn?[photo.placeEn&&photo.altEn,uiEnglishText(activity.title)||activity.title].filter(Boolean).join(' | '):'');
    card.append(frame, place, caption);
    card.addEventListener('click', () => openActivity(activity.id, true, index));
    grid.append(card);
  }
  const more = $('#gallery-more');
  more.hidden = showAllPhotos || entries.length <= 6;
  setUiText($('#photo-count'),entries.length ? visible.length + ' / ' + entries.length + ' 枚' : '',entries.length ? visible.length + ' / ' + entries.length + ' photos' : '');
}
$('#gallery-more').addEventListener('click',()=>{showAllPhotos=true;renderPhotos();});renderPhotos();

info.addEventListener('close',()=>{if(currentActivity&&location.hash==='#activity/'+currentActivity.id&&!detail.open&&!(typeof cmsDialog!=='undefined'&&cmsDialog.open))detail.showModal();});

function isUpcomingActivity(activity, today) {
  if (activity.studySeries) return false;
  if (!(activity.upcoming || activity.cmsEvent) || activity.completed) return false;
  if (['開催済み', '開催記録', '開催報告', '中止', '終了'].includes(activity.label)) return false;
  // A series can specify its last planned month while keeping its first month for sorting.
  const lastDay = activity.upcomingThrough || activity.date || '';
  const period = lastDay.match(/^(\d{4}(?:-\d{2}(?:-\d{2})?)?)(?:T.*)?$/);
  return !period || period[1] >= today.slice(0, period[1].length);
}

let upcomingRefreshTimer;
function renderUpcomingActivities() {
  const root = $('#upcoming-more');
  if (!root) return;
  const now = Date.now();
  // Calendar days for the group's meetings use Japan Standard Time (UTC+09:00).
  const today = new Date(now + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const entries = [];
  let nextRefresh = Date.parse(today + 'T00:00:00+09:00') + 24 * 60 * 60 * 1000;
  for (const activity of ACTIVITIES.filter(item => isUpcomingActivity(item, today))) {
    if (!activity.sessions?.length) {
      entries.push({ activity, date: activity.date || '9999' });
      continue;
    }
    const remaining = activity.sessions.filter(session => session.end > now)
      .sort((a, b) => a.date.localeCompare(b.date));
    for (const [index, session] of remaining.entries()) {
      entries.push({ activity, date: session.date, session, nextInSeries: index === 0 });
      nextRefresh = Math.min(nextRefresh, session.end);
    }
  }
  entries.sort((left, right) => left.date.localeCompare(right.date));
  root.replaceChildren();
  for (const { activity, session, nextInSeries } of entries) {
    const button = element('button', 'upcoming-item');
    button.type = 'button';
    const image = element('img');
    const symbol = activitySymbol(activity, session);
    button.dataset.symbol = symbol.id;
    image.src = symbol.src;
    image.alt = '';
    const copy = element('span', 'upcoming-copy');
    const meta = element('span', 'upcoming-meta');
    const status = element('small', 'upcoming-status', nextInSeries ? '次回のオンライン勉強会' : activity.label);
    const date = element('small', '', session?.dateLabel || activity.dateLabel || activity.date || '日時未定');
    const title = element('strong', '', session?.title || activity.title);
    meta.append(status, date);
    copy.append(meta, title);
    if (session) {
      status.dataset.uiEn = nextInSeries ? 'Next online study session' : 'Confirmed online study session';
      date.dataset.uiEn = session.dateEn;
      title.dataset.uiEn = session.titleEn;
      if (session.note) {
        const note = element('small', '', session.note);
        note.dataset.uiEn = session.noteEn;
        copy.append(note);
      }
    } else if (uiEnglishText(activity.title)) {
      if(uiEnglishText(date.textContent))date.dataset.uiEn=uiEnglishText(date.textContent);
      title.dataset.uiEn=uiEnglishText(activity.title);
    }
    if(activity.studyNote&&!activity.completed){const note=element('small','',activity.studyNote);note.dataset.uiEn=activity.studyNoteEn;copy.append(note);}
    const arrow = element('span', 'upcoming-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    button.append(image, copy, arrow);
    button.addEventListener('click', () => openActivity(activity.id));
    root.append(button);
  }
  if (!entries.length) {
    const empty = element('p', 'archive-intro', '現在、開催予定の行事は掲載されていません。');
    empty.dataset.uiEn = 'There are no upcoming events listed.';
    root.append(empty);
  }
  window.clearTimeout(upcomingRefreshTimer);
  upcomingRefreshTimer = window.setTimeout(renderUpcomingActivities, Math.max(1, nextRefresh - Date.now()));
}
window.addEventListener('DOMContentLoaded',renderUpcomingActivities);
