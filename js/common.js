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

function localizedServiceURL(value) {
  const url = value instanceof URL ? value : new URL(value, window.location.href);
  if ([window.location.origin, 'https://jshwr-wakate.github.io', 'https://jshwr-wakate-ops.pages.dev'].includes(url.origin)) {
    url.searchParams.set('lang', document.documentElement.dataset.uiLanguage === 'en' ? 'en' : 'ja');
  }
  return url.href;
}

function serviceURL(hash) {
  const formerKeys = { qa: 'qa-callout-button', posts: 'article-callout-button' };
  const configured = SERVICE_LINKS[hash] || SERVICE_LINKS[formerKeys[hash]] ||
    (hash.startsWith('contact/') && SERVICE_LINKS.contact);
  if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol === 'https:') return localizedServiceURL(url);
    } catch { /* Keep using the existing service if a replacement URL is incomplete. */ }
  }
  if (hash === 'contact' || hash.startsWith('contact/')) {
    const url = new URL('contact.html', window.location.href);
    url.searchParams.set('type', hash.split('/')[1] || 'general');
    return localizedServiceURL(url);
  }
  const intake = /^(registration|respond)\/([-a-zA-Z0-9_]{1,100})$/.exec(hash);
  if (intake) {
    const url = new URL('registration.html', window.location.href);
    url.searchParams.set(intake[1] === 'registration' ? 'event' : 'form', intake[2]);
    return localizedServiceURL(url);
  }
  if (hash === 'join') return localizedServiceURL(new URL('team-login.html', SERVICE_SITE));
  const url = new URL('office/', SERVICE_SITE);
  url.hash = hash;
  return localizedServiceURL(url);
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
  if (!activity.cmsEvent && !['study-2027', 'hakodate-2027'].includes(activity.id) && !studyEventPreset(activity.id)) return;
  const panel = element('section', 'event-resources');
  panel.id = 'event-resources';
  panel.append(element('h3', '', '参加・関係資料'));
  if(activity.studySeries){appendStudySeriesLinks(panel);document.querySelector('.detail-copy').append(panel);return;}
  if (activity.upcoming && !activity.links?.some(link => link.registration)) {
    panel.append(serviceLink('参加受付を見る（登録不要）', 'registration/' + (activity.cmsId && !activity.baseEvent ? activity.cmsId : activity.id), 'View registration (no account required)'));
  }
  if (activity.id === 'study-2027' || studyEventPreset(activity.id)) {
    const note = element('p', '', '申込完了画面に受付番号と「Zoomに参加する」ボタンが表示されます。運営メンバー登録は不要です。');
    note.dataset.uiEn = 'Your receipt ID and a “Join Zoom” button appear after registration. You do not need an organizer account.';
    panel.append(note);
  }
  panel.append(serviceLink('運営用の関係資料（ログインが必要）', 'activity/' + activity.id, 'Organizer resources (sign-in required)'));
  document.querySelector('.detail-copy').append(panel);
}
