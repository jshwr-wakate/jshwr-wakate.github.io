for (const id of ['contact-nav-button', 'contact-callout-button', 'footer-contact']) {
  document.getElementById(id).addEventListener('click', () => openContact());
}
for (const id of ['qa-nav-button', 'qa-callout-button']) {
  document.getElementById(id).addEventListener('click', () => showCommunity('qa'));
}
document.getElementById('article-callout-button').addEventListener('click', showArticleLibrary);
function showStaffTools(route = 'manage') {
  openInfo('編集・運営担当の方へ', '');
  appendEnglish(document.getElementById('info-title'), 'For site editors and organizers');
  const panel = document.getElementById('staff-tools').content.cloneNode(true);
  const office = panel.querySelector('[data-office-link]');
  office.href = serviceURL(route);
  if (route === 'manage/access') {
    office.textContent = '会員サイトの権限管理を開く';
    office.dataset.uiEn = 'Open member-site access management';
  } else if (route === 'manage/participation') {
    office.textContent = '会員サイトの参加受付管理を開く';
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
  if (/^(?:contact(?:\/(?:participation|slack|organizing|materials|general))?|join|profile|qa|posts|(?:respond|inquiry)\/[a-zA-Z0-9_-]{1,100})$/.test(hash)) {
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

document.getElementById('organizer-request').addEventListener('click', () => window.location.assign(serviceURL('join')));
