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
  const configured = SERVICE_LINKS[hash] || (hash.startsWith('contact/') && SERVICE_LINKS.contact);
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
  const isQA = kind === 'qa';
  const key = isQA ? 'qa-callout-button' : 'article-callout-button';
  if (SERVICE_LINKS[key]) {window.location.assign(serviceURL(key));return;}
  openInfo(isQA ? 'Q&A・質問と対話' : '投稿記事・返信', '');
  const content = document.querySelector('#info-content');
  const description = element('p', '', isQA
    ? '若手会の会員サイトで「Q&A・質問と対話」を選ぶと、投稿を閲覧・返信できます。'
    : '会員サイトの「活動記事を読む」から「投稿型の記事・返信を見る」を選んでください。');
  description.dataset.uiEn = isQA
    ? 'Choose Questions & discussion on the member site to read or reply.'
    : 'Choose Activity reports on the member site, then open member posts and replies.';
  content.append(description, serviceLink('会員サイトへ', isQA ? 'qa-callout-button' : 'article-callout-button', 'Open the member site'));
}

function attachEventResources(activity) {
  if (!['online-2026', 'study-2027', 'hakodate-2027'].includes(activity.id)) return;
  const panel = element('section', 'event-resources');
  panel.id = 'event-resources';
  panel.append(element('h3', '', '参加・関係資料'));
  if (activity.id === 'online-2026') {
    panel.append(serviceLink('参加受付を確認', 'respond/online-2026-signup', 'Open registration'));
    const documentLink = element('a', 'event-resource-link', '活動記録・会合案内（PDF）');
    documentLink.href = 'assets/docs/wakate-public-activities-20261102.pdf';
    documentLink.target = '_blank';
    documentLink.rel = 'noopener';
    panel.append(documentLink, serviceLink('会合の参加リンクを見る', 'activity/online-2026', 'Meeting access'));
  } else if (activity.id === 'study-2027') {
    const sessions = [['study-a', '農学', 'Agriculture'], ['study-b', '気象', 'Meteorology'], ['study-c', '土木', 'Civil engineering']];
    for (const [id, label, english] of sessions) {
      panel.append(serviceLink(label + 'の日程調整', 'respond/' + id, english + ' scheduling'));
    }
    panel.append(serviceLink('受付・関係者向け資料を確認', 'activity/' + activity.id, 'Registration and resources'));
  } else {
    panel.append(serviceLink('受付・関係者向け資料を確認', 'activity/' + activity.id, 'Registration and resources'));
  }
  document.querySelector('.detail-copy').append(panel);
}
