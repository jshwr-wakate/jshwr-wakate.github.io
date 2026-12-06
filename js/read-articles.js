// HTML is the source for article text, photos, dates and search results.
function readActivity(article) {
  const { id, category = 'field', label = '活動報告', location = '', cover, completed } = article.dataset;
  const text = selector => article.querySelector(selector)?.textContent.trim() || '';
  const texts = selector => [...article.querySelectorAll(selector)].map(node => node.textContent.trim());
  const photos = [...article.querySelectorAll('img')].map(image => ({
    src: image.getAttribute('src'),
    alt: image.alt,
    ...(image.dataset.en ? { altEn: image.dataset.en } : {})
  }));
  const title = text('h2');
  const intro = text('.intro');
  return {
    visualLabel: label, visual: title, visualText: location,
    ...activityDetails[id],
    id, category, label, location, title, intro, photos,
    cover: cover || photos[0]?.src || (category === 'field' ? 'assets/brand/fieldwork.png' : undefined),
    date: article.querySelector('time')?.dateTime || '',
    dateLabel: text('time'),
    completed: completed === 'true',
    upcoming: article.dataset.upcoming === 'true',
    upcomingThrough: article.dataset.upcomingThrough || '',
    paragraphs: texts(':scope > p:not(.intro)'),
    points: texts(':scope > ul > li'),
    links: [...article.querySelectorAll('a[href]')].map(a => ({
      href: a.getAttribute('href'), label: a.textContent.trim()
    }))
  };
}
const ACTIVITIES = [];
const activityIds = new Set();
for (const article of document.querySelector('#activity-reports').content.querySelectorAll('article')) {
  const activity = readActivity(article);
  if (!/^[a-z0-9][a-z0-9-]*$/.test(activity.id) || !activity.title || activityIds.has(activity.id)) {
    console.warn('活動記事のID・見出しを確認してください。', activity.id);
    continue;
  }
  activityIds.add(activity.id);
  ACTIVITIES.push(activity);
}
const GIFU_PHOTOS = ACTIVITIES.find(activity => activity.id === 'gifu-2026')?.photos || [];
