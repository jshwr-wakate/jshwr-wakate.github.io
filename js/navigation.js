for (const id of ['contact-nav-button', 'contact-callout-button', 'footer-contact']) {
  document.getElementById(id).addEventListener('click', () => openContact());
}
for (const id of ['qa-nav-button', 'qa-callout-button']) {
  document.getElementById(id).addEventListener('click', () => showCommunity('qa'));
}
document.getElementById('article-callout-button').addEventListener('click', showArticleLibrary);
document.getElementById('admin-entry-button').addEventListener('click', () => window.location.assign(serviceURL('manage')));

function openServiceRoute() {
  const hash = location.hash.slice(1);
  if (/^(?:manage(?:\/(?:participation|access))?|contact(?:\/(?:participation|slack|organizing|materials|general))?|join|profile|(?:respond|inquiry)\/[a-zA-Z0-9_-]{1,100})$/.test(hash)) {
    window.location.replace(serviceURL(hash));
  }
}
window.addEventListener('hashchange', openServiceRoute);
openServiceRoute();

document.getElementById('organizer-request').addEventListener('click', () => window.location.assign(serviceURL('join')));
