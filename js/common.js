function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function cmsButton(label, action, secondary = false) {
  const button = element('button', 'admin-action' + (secondary ? ' secondary' : ''), label);
  button.type = 'button';
  button.addEventListener('click', action);
  return button;
}

function cmsIcon(name) {
  return WAKATE_ICON_OPTIONS.find(icon => icon.id === name) || WAKATE_ICON_OPTIONS[0];
}

function serviceURL(hash) {
  const formerKeys = { qa: 'qa-callout-button', posts: 'article-callout-button' };
  const configured = SERVICE_LINKS[hash] || SERVICE_LINKS[formerKeys[hash]] ||
    (hash.startsWith('contact/') && SERVICE_LINKS.contact);
  if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol === 'https:') return url.href;
    } catch { /* Keep using the existing service if a replacement URL is incomplete. */ }
  }
  if (hash === 'contact' || hash.startsWith('contact/')) {
    const url = new URL('contact.html', window.location.href);
    url.searchParams.set('type', hash.split('/')[1] || 'general');
    return url.href;
  }
  const intake = /^(registration|respond)\/([-a-zA-Z0-9_]{1,100})$/.exec(hash);
  if (intake) {
    const url = new URL('registration.html', window.location.href);
    url.searchParams.set(intake[1] === 'registration' ? 'event' : 'form', intake[2]);
    return url.href;
  }
  if (hash === 'join') return new URL('team-login.html', SERVICE_SITE).href;
  const url = new URL('office/', SERVICE_SITE);
  url.hash = hash;
  return url.href;
}

function serviceLink(label, hash, english) {
  const link = element('a', 'primary-link', label);
  link.href = serviceURL(hash);
  if (english) link.dataset.uiEn = english;
  return link;
}

function openContact(type = 'general') {
  const types = ['general', 'participation', 'slack', 'organizing', 'materials'];
  const hash = types.includes(type) ? 'contact/' + type : 'contact';
  window.location.assign(serviceURL(hash));
}

function showMyProfile() {
  window.location.assign(serviceURL('profile'));
}

function showCommunity(kind) {
  const key = kind === 'qa' ? 'qa' : 'posts';
  window.location.assign(serviceURL(key));
}

function attachEventResources(activity) {
  if (!activity.cmsEvent && !['study-2027', 'hakodate-2027'].includes(activity.id)) return;
  const panel = element('section', 'event-resources');
  panel.id = 'event-resources';
  panel.append(element('h3', '', '参加・関係資料'));
  if (activity.upcoming && !activity.links?.some(link => link.registration)) {
    panel.append(serviceLink('参加受付を見る（登録不要）', 'registration/' + (activity.cmsId && !activity.baseEvent ? activity.cmsId : activity.id), 'View registration (no account required)'));
  }
  panel.append(serviceLink('会員向け資料を開く（会員サイト）', 'activity/' + activity.id, 'Resources (member site)'));
  document.querySelector('.detail-copy').append(panel);
}
