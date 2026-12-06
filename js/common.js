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
  const url = new URL(SERVICE_SITE);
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
  if (!['study-2027', 'hakodate-2027'].includes(activity.id)) return;
  const panel = element('section', 'event-resources');
  panel.id = 'event-resources';
  panel.append(element('h3', '', '参加・関係資料'));
  if (activity.id === 'study-2027') {
    panel.append(serviceLink('参加者向けのZoomリンク・資料を確認', 'activity/' + activity.id, 'Zoom access and materials for participants'));
    const responses = element('details');
    const summary = element('summary', '', '日程調整の回答を確認');
    summary.dataset.uiEn = 'Review availability responses';
    responses.append(summary);
    for (const [key, label] of [['study-a', 'A'], ['study-b', 'B'], ['study-c', 'C']]) {
      responses.append(serviceLink(label + '班の回答', 'respond/' + key, 'Group ' + label + ' responses'));
    }
    panel.append(responses);
  } else {
    panel.append(serviceLink('受付・関係者向け資料を確認', 'activity/' + activity.id, 'Registration and resources'));
  }
  document.querySelector('.detail-copy').append(panel);
}
