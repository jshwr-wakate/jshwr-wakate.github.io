// 現在の会員・受付サイト。サーバー側で認証、回答保存、管理を行います。
const SERVICE_SITE = 'https://jshwr-wakate-2026.sakiyama-k-cfk.chatgpt.site/';

// 将来、特定の窓口だけ移設するときに HTTPS の URL を記入します。
// 空欄なら上記サイトの既存の受付を利用します。キーは増やせます。
const SERVICE_LINKS = {
  contact: '',
  'contact/participation': '',
  'respond/online-2026-signup': '',
  'respond/study-a': '',
  'respond/study-b': '',
  'respond/study-c': '',
  'qa-callout-button': '',
  'article-callout-button': '',
  profile: '',
  join: '',
  manage: ''
};
