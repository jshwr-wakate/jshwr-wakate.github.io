// 会員・受付サイト。認証、役割の確認、回答の保存は移動先のサーバーで行います。
// 公式HPと受付を別々に配信する場合は、ここに稼働を確認した受付サーバーのHTTPS URLを設定します。
const SERVICE_SITE = 'https://jshwr-wakate-ops.pages.dev/';

// 将来、特定の窓口だけ移設するときに HTTPS の URL を記入します。
// 空欄なら一般のお問い合わせは contact.html、それ以外は会員・受付サイトを利用します。
const SERVICE_LINKS = {
  contact: '',
  'contact/participation': '',
  'respond/online-2026-signup': '',
  'respond/study-a': '',
  'respond/study-b': '',
  'respond/study-c': '',
  qa: '',
  posts: '',
  profile: '',
  join: '',
  manage: ''
};
