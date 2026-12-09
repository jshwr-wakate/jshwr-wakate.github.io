for (const id of ['contact-nav-button', 'contact-callout-button', 'footer-contact']) {
  document.getElementById(id).addEventListener('click', () => openContact());
}
for (const id of ['qa-nav-button', 'qa-callout-button']) {
  document.getElementById(id).addEventListener('click', () => showCommunity('qa'));
}
document.getElementById('article-callout-button').addEventListener('click', showArticleLibrary);
function showStaffTools(route = 'manage') {
  openInfo('運営管理', '');
  appendEnglish(document.getElementById('info-title'), 'Manage site');
  const panel = document.getElementById('staff-tools').content.cloneNode(true);
  const office = panel.querySelector('[data-office-link]');
  office.href = serviceURL(route);
  if (route === 'manage/access') {
    office.textContent = '運営メンバーの管理を開く';
    office.dataset.uiEn = 'Open member-site access management';
  } else if (route === 'manage/participation') {
    office.textContent = '申込・日程調整の管理を開く';
    office.dataset.uiEn = 'Open registration management';
  }
  document.getElementById('info-content').append(panel);
}

document.getElementById('staff-tools-button').addEventListener('click', () => showStaffTools());

const staffRoute = /^manage(?:\/(?:participation|access))?$/;
function openServiceRoute() {
  const hash = location.hash.slice(1);
  if (hash === 'members') {
    if (!info.open || !info.querySelector('#member-grid')) showMembers();
    return;
  }
  if (staffRoute.test(hash)) {
    showStaffTools(hash);
    return;
  }
  if (info.open && info.querySelector('[data-office-link], #member-grid')) info.close();
  if (/^(?:contact(?:\/(?:participation|slack|organizing|materials|general))?|join|profile|qa|posts|(?:registration|respond|inquiry)\/[a-zA-Z0-9_-]{1,100})$/.test(hash)) {
    window.location.replace(serviceURL(hash));
  }
}
info.addEventListener('close', () => {
  if (location.hash === '#members' && info.querySelector('#member-grid')) {
    if (history.state?.memberList) history.back();
    else history.replaceState(history.state, '', location.pathname + location.search);
    return;
  }
  if (staffRoute.test(location.hash.slice(1)) && info.querySelector('[data-office-link]')) {
    history.replaceState(history.state, '', location.pathname + location.search);
  }
});
window.addEventListener('hashchange', openServiceRoute);
openServiceRoute();

document.getElementById('organizer-request').addEventListener('click', () => openContact('organizing'));

// The official site overlays explicitly published records on the portable HTML edition.
async function publishedData(path) {
  const response = await fetch(new URL(path, SERVICE_SITE), {
    credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) throw Error('公開情報を読み込めませんでした。');
  return response.json();
}
function publishedMedia(path) {
  if (typeof path !== 'string') return '';
  if (/^\/?assets\/[\w./-]+$/.test(path) && !path.includes('..')) return path.replace(/^\//, '');
  return /^\/api\/cms\/public\/media\/[\w-]+$/.test(path) ? new URL(path, SERVICE_SITE).href : '';
}
function applyPublishedActivity(entry) {
  const id = entry.baseActivityId || entry.id;
  if (!/^[a-z0-9][a-z0-9-]{0,99}$/.test(id) || typeof entry.title !== 'string') return;
  const position = ACTIVITIES.findIndex(activity => activity.id === id);
  const original = ACTIVITIES[position];
  const isEvent = entry.kind === 'event';
  const active = isEvent && !['completed','cancelled'].includes(entry.eventState);
  const stateLabels = {planned:'企画中',confirmed:'開催予定',completed:'開催報告',cancelled:'中止'};
  const photos = (entry.images || []).flatMap(image => {
    const src = publishedMedia(image.url);
    if (!src) return [];
    const prior = original?.photos?.find(photo => photo.src === src);
    const alt=image.caption || entry.title,place=prior?.place || entry.location || '';
    return [{src, alt, place, altEn:uiEnglishText(alt)||(prior?.alt===alt?prior.altEn:''), placeEn:uiEnglishText(place)||(prior?.place===place?prior.placeEn:''),
      gallery:!image.activityId && (Array.isArray(entry.galleryImageIds)
        ? entry.galleryImageIds.includes(image.id)
        : (prior?.gallery ?? entry.category === 'field'))}];
  });
  const activity = {
    ...original, id, cmsId:entry.id, baseEvent:!!entry.baseActivityId,
    cmsEvent:isEvent, cmsIcon:entry.icon, revised:true, title:entry.title,
    intro:entry.summary || '', paragraphs:(entry.body || '').split(/\n\s*\n/).filter(Boolean), points:[],
    links:(original?.links || []).filter(link => !link.registration || active),
    date:entry.date || '', dateLabel:entry.dateLabel || entry.date || '', location:entry.location || '',
    category:entry.category || 'news', cmsIcon:entry.icon || null, label:isEvent ? stateLabels[entry.eventState] || 'イベント' : '活動記事',
    completed:entry.eventState === 'completed', upcoming:active, photos, event:entry.event,
    upcomingThrough:entry.event?.endAt?.slice(0,10) || original?.upcomingThrough || '',
    cover:publishedMedia(entry.coverImage?.url) || photos[0]?.src || 'assets/wakate-logo.png',
    visualLabel:'水文・水資源学会 若手会', visual:entry.title, visualText:entry.location || ''
  };
  if (Array.isArray(entry.recordSections)) activity.recordSections = entry.recordSections;
  if (Array.isArray(entry.publicDocuments)) activity.publicDocuments = entry.publicDocuments.map(doc => ({
    ...doc, href:typeof doc.href === 'string' && doc.href.startsWith('/assets/') ? doc.href.slice(1) : doc.href
  }));
  if (position < 0) ACTIVITIES.unshift(activity);
  else ACTIVITIES[position] = activity;
  for (const card of document.querySelectorAll('.activity-highlights a[data-open]')) {
    if (card.dataset.open !== id) continue;
    const title = card.querySelector('h3');
    title.removeAttribute('data-ui-en');
    title.replaceChildren(document.createTextNode(activity.title + ' '), element('span','','↗'));
    if(uiEnglishText(activity.title))title.dataset.uiEn=uiEnglishText(activity.title);
    const meta=card.querySelector('small'); meta.removeAttribute('data-ui-en');
    meta.textContent=dateLabel(activity);
    if(uiEnglishText(dateLabel(activity)))meta.dataset.uiEn=uiEnglishText(dateLabel(activity));
    setHighlightSymbol(card, activity);
  }
  if (id === 'gifu-2026') {
    const title=document.getElementById('home-title'); title.removeAttribute('data-ui-en');
    title.replaceChildren(document.createTextNode(activity.title+' '),element('span','','↗'));
    if(uiEnglishText(activity.title))title.dataset.uiEn=uiEnglishText(activity.title);
    document.querySelector('.opening-bottom small').textContent=dateLabel(activity);
  }
}
function updatePublishedContent(data) {
  if (data.scope !== 'published' || !Array.isArray(data.entries) || !data.entries.length) return;
  for (const entry of data.entries.slice().reverse()) applyPublishedActivity(entry);
  renderGrid();renderPhotos();renderUpcomingActivities();
  if (location.hash.startsWith('#activity/')) syncRoute();
}
function updatePublishedProfiles(data) {
  if (data.scope !== 'published_display' || data.source !== 'published' ||
      !Array.isArray(data.members) || !Array.isArray(data.annualCycle)) return;
  siteDisplay.members=data.members;
  siteDisplay.annualCycle=data.annualCycle;
  const input=document.getElementById('member-search');
  if (input) input.dispatchEvent(new Event('input'));
  if (document.querySelector('.annual-cycle ol')) renderAnnualCycle();
}
if (/^https?:$/.test(location.protocol) && typeof fetch==='function') {
  publishedData('api/cms/public/content').then(updatePublishedContent).catch(()=>{});
  publishedData('api/site-info').then(updatePublishedProfiles).catch(()=>{});
}
