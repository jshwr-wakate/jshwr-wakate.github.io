// The three sessions have separate articles but retain their existing registration records.
// This file contains public descriptions only; meeting URLs stay in the organizer settings.
const STUDY_EVENT_PRESETS = Object.freeze([
  {
    "id": "study-a-2027",
    "group": "A",
    "topic": "農学（農業水利）",
    "topicEn": "Agriculture (agricultural water management)",
    "date": "2027-03-02",
    "shortDate": "3月2日",
    "dateEn": "Tue 2 Mar 2027",
    "icon": "rice",
    "end": "19:00",
    "title": "A班・農学（農業水利） オンライン勉強会",
    "titleEn": "Group A · Agriculture (agricultural water management) online study session",
    "dateLabel": "2027年3月2日（火）17:00～19:00（日本時間）",
    "intro": "農学（農業水利）をテーマに、オンラインで研究発表と意見交換を行います。",
    "paragraphs": [
      "参加をご希望の方は、このページの参加受付からお申し込みください。申込完了後の画面に、当日のZoom参加先が表示されます。"
    ],
    "summaryEn": "Join us online on Tue 2 Mar 2027 from 17:00 to 19:00 JST for research presentations and discussion on agriculture (agricultural water management). Register from this event page; the Zoom link is shown on your registration receipt."
  },
  {
    "id": "study-b-2027",
    "group": "B",
    "topic": "気象",
    "topicEn": "Meteorology",
    "date": "2027-05-18",
    "shortDate": "5月18日",
    "dateEn": "Tue 18 May 2027",
    "icon": "cloud",
    "end": "20:00",
    "note": "発表後に、函館で計画中の現地見学会について30～60分ほどご紹介します（19:30～20:00終了予定）。",
    "noteEn": "After the presentations, we will introduce the proposed Hakodate field visit for a further 30–60 minutes, ending between 19:30 and 20:00 JST.",
    "title": "B班・気象 オンライン勉強会",
    "titleEn": "Group B · Meteorology online study session",
    "dateLabel": "2027年5月18日（火）17:00～19:00（日本時間）",
    "intro": "気象をテーマに、オンラインで研究発表と意見交換を行います。",
    "paragraphs": [
      "参加をご希望の方は、このページの参加受付からお申し込みください。申込完了後の画面に、当日のZoom参加先が表示されます。",
      "発表後に、函館で計画中の現地見学会について30～60分ほどご紹介します（19:30～20:00終了予定）。"
    ],
    "summaryEn": "Join us online on Tue 18 May 2027 from 17:00 to 19:00 JST for research presentations and discussion on meteorology. Register from this event page; the Zoom link is shown on your registration receipt. After the presentations, we will introduce the proposed Hakodate field visit for a further 30–60 minutes, ending between 19:30 and 20:00 JST."
  },
  {
    "id": "study-c-2027",
    "group": "C",
    "topic": "治水",
    "topicEn": "Flood management",
    "date": "2027-08-24",
    "shortDate": "8月24日",
    "dateEn": "Tue 24 Aug 2027",
    "icon": "dam",
    "end": "19:00",
    "title": "C班・治水 オンライン勉強会",
    "titleEn": "Group C · Flood management online study session",
    "dateLabel": "2027年8月24日（火）17:00～19:00（日本時間）",
    "intro": "治水をテーマに、オンラインで研究発表と意見交換を行います。",
    "paragraphs": [
      "参加をご希望の方は、このページの参加受付からお申し込みください。申込完了後の画面に、当日のZoom参加先が表示されます。"
    ],
    "summaryEn": "Join us online on Tue 24 Aug 2027 from 17:00 to 19:00 JST for research presentations and discussion on flood management. Register from this event page; the Zoom link is shown on your registration receipt."
  }
]);
function studyEventPreset(id) { return STUDY_EVENT_PRESETS.find(session => session.id === id); }
function isUnchangedStudySession(activity) {
 const seed=studyEventPreset(activity?.id);if(!seed)return false;
 return activity.title===seed.title && activity.intro===seed.intro && activity.date===seed.date && activity.dateLabel===seed.dateLabel && activity.location==='オンライン（Zoom）' && JSON.stringify(activity.paragraphs||[])===JSON.stringify(seed.paragraphs);
}
function studyEnglishText(activity,text) {
 const seed=studyEventPreset(activity?.id);if(!seed||!isUnchangedStudySession(activity))return '';
 if(text===seed.title)return seed.titleEn;
 if(text===seed.intro)return 'Online research presentations and discussion on '+seed.topicEn.toLowerCase()+'.';
 if(text===seed.dateLabel)return seed.dateEn+' · 17:00–19:00 JST';
 if(text===seed.paragraphs[0])return 'Please register from this event page. The Zoom link will appear on your registration receipt.';
 if(seed.note&&text===seed.note)return seed.noteEn;
 return '';
}
function studyCopyAttribute(activity,text) { const en=studyEnglishText(activity,text);return en?' data-ui-en="'+esc(en)+'"':''; }
function hasSeedEnglish(activity) { return (!activity.cmsId&&!activity.revised)||isUnchangedStudySession(activity); }
for (const session of STUDY_EVENT_PRESETS) {
 if (ACTIVITIES.some(activity=>activity.id===session.id))continue;
 ACTIVITIES.push({
  id:session.id,title:session.title,intro:session.intro,paragraphs:[...session.paragraphs],points:[],photos:[],gallery:false,
  category:'online',label:'開催予定',date:session.date,dateLabel:session.dateLabel,location:'オンライン（Zoom）',
  symbol:session.icon,cover:'assets/icons/'+session.icon+'.png',visualLabel:'ONLINE STUDY SESSION',visual:session.title,visualText:session.dateLabel,
  upcoming:true,upcomingThrough:session.date,upcomingUntil:session.date,completed:false,
  event:{startAt:session.date+'T17:00:00+09:00',endAt:session.date+'T'+session.end+':00+09:00',timezone:'Asia/Tokyo',formUrl:'',pollUrl:''},
  studyNote:session.note||'',studyNoteEn:session.noteEn||'',relatedIds:STUDY_EVENT_PRESETS.filter(other=>other.id!==session.id).map(other=>other.id),
  links:[{href:'registration.html?event='+session.id,label:'この勉強会に申し込む',registration:true}],
  publicDocuments:[]
 });
}
// Keep the former series URL as a compatibility index and the common meeting settings.
// It does not compete with the three individual announcements in activity listings.
const studySeriesIndex=ACTIVITIES.find(activity=>activity.id==='study-2027');
if(studySeriesIndex){studySeriesIndex.studySeries=true;studySeriesIndex.upcoming=false;}
function appendStudySeriesLinks(panel) {
 for(const seed of STUDY_EVENT_PRESETS){
  const link=document.createElement('a');link.className='primary-link';link.href='#activity/'+seed.id;
  link.textContent=seed.title+' ↗';link.dataset.uiEn=seed.titleEn+' ↗';
  link.addEventListener('click',event=>{event.preventDefault();openActivity(seed.id);});panel.append(link);
 }
}
