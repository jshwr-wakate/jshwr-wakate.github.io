const memberResearchExamples = `<ul>
  <li data-ui-en="How can weather radar show us where and how rain and snow are falling?">気象レーダーで、雨や雪の降り方をどう捉えるか。</li>
  <li data-ui-en="How can irrigation ponds store water for farming and also reduce flooding?">農業用水を確保しながら、ため池で洪水をどう和らげるか。</li>
  <li data-ui-en="How can we predict how rain soaks into the soil and eventually reaches a river?">降った雨が土にしみ込み、川へ流れ出る過程をどう予測するか。</li>
</ul>`;

function normalizeMemberSearch(value) {
  return value.normalize('NFKC').replace(/\s+/g, '').replace(/[邊邉]/g, '辺').replace(/﨑/g, '崎').toLowerCase();
}
function renderDisplayMembers(container, members, query = '') {
  const needle = normalizeMemberSearch(query);
  const list = members.filter(member =>
    normalizeMemberSearch([member.name, member.primaryAffiliation, member.secondaryAffiliation].join('')).includes(needle));
  container.replaceChildren();
  for (const member of list) {
    const card = element('div', 'member');
    const body = element('div');
    body.append(element('b', '', member.name), element('small', '', member.primaryAffiliation));
    if (member.secondaryAffiliation) body.append(element('small', '', member.secondaryAffiliation));
    if (member.researchTopic) {
      const topic = element('p', '', member.researchTopic);
      if (member.researchTopicEn) topic.dataset.uiEn = member.researchTopicEn;
      body.append(topic);
    }
    for (const [kind, link] of [['institution', member.institution], ['research', member.research]]) {
      if (!link?.url || (kind === 'research' && link.url === member.institution?.url)) continue;
      const anchor = element('a', 'member-profile' + (kind === 'institution' ? ' member-institution' : ''), link.label + ' ↗');
      anchor.href = link.url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      body.append(anchor);
    }
    card.append(body);
    container.append(card);
  }
  return list.length;
}
function renderAnnualCycle(){const ol=$('.annual-cycle ol');if(!ol)return;ol.replaceChildren();for(const [i,item]of(siteDisplay.annualCycle).entries()){const li=element('li'),b=element('button');b.dataset.cycleTarget=item.target;const icon=element('img');icon.src=cmsIcon(item.icon).src;icon.alt='';b.append(element('span','cycle-number',String(i+1).padStart(2,'0')),icon,element('b','',item.label));b.addEventListener('click',()=>{info.close();if(item.target==='contact')openContact();else if(item.target==='articles')showArticleLibrary();else if(item.target==='about')showAbout();else openActivity(item.target);});li.append(b);ol.append(li);}}
function showWelcome(){openInfo('はじめての方へ',`<div class="welcome-intro"><img src="assets/icons/cloud.png" alt=""><div><small>WELCOME TO WAKATE</small><h3>研究の話から、つながろう。</h3><p>他大学の修士・博士学生の方も、まずは活動を見て、気になることを相談してください。</p><p class="english-note" lang="en">Explore our activities and ask about joining. We connect students, young researchers and engineers across institutions.</p></div></div><div class="welcome-steps"><button data-welcome="gifu"><img src="assets/icons/binoculars.png" alt=""><b>現場での活動を知る</b><span aria-hidden="true">↗</span></button><button data-welcome="year"><img src="assets/icons/book.png" alt=""><b>若手会の1年を見る</b><span aria-hidden="true">↗</span></button><button data-welcome="interest"><img src="assets/icons/dialogue.png" alt=""><b>参加について相談する</b><span aria-hidden="true">→</span></button></div><section class="welcome-foundations" aria-labelledby="welcome-basics"><h3 id="welcome-basics">何を、誰と、どう続ける？</h3><div class="welcome-facts"><details><summary><img src="assets/icons/globe.png" alt=""><span><b data-ui-en="Across disciplines">研究の境界を越える</b><small>現地見学・勉強会・対話が活動の柱</small></span><i aria-hidden="true">＋</i></summary><p>水文・水資源をめぐる課題を、土木・農学・気象など異なる背景から学ぶ場です。現場で得た視点を持ち寄り、自分の研究だけでは気づかなかった問いにつなげます。</p><p class="english-note" lang="en">Field visits, study sessions and dialogue connect civil engineering, agriculture and meteorology. We share what we learn through discussions and activity reports.</p>${memberResearchExamples}<p>見学後の意見交換や勉強会、活動報告を通じて、現場で学んだことを共有しています。</p></details><details><summary><img src="assets/icons/collaboration.png" alt=""><span><b data-ui-en="Our members">若手会のメンバー</b><small>研究者・技術者・学生が所属を越えて</small></span><i aria-hidden="true">＋</i></summary><p>大学院生や、大学・研究機関・企業で水に関わる研究者・技術者が参加しています。</p><p class="english-note" lang="en">Our members include graduate students, researchers and engineers working on water-related topics at universities, research institutes and companies.</p><button id="welcome-members-link" class="primary-link">メンバーを見る ↗</button></details><details><summary><img src="assets/icons/report.png" alt=""><span><b data-ui-en="Funding">活動を支えるお金</b><small>学会の研究グループ活動支援</small></span><i aria-hidden="true">＋</i></summary><div class="welcome-funding"><p>若手会の活動は、水文・水資源学会の2026年度「研究グループ活動支援」に採択されました（助成額20万円）。</p><p class="english-note" lang="en">The Japan Society of Hydrology and Water Resources awarded our group a research grant of JPY 200,000 for fiscal year 2026.</p></div></details><details><summary><img src="assets/icons/meeting.png" alt=""><span><b data-ui-en="Costs vary by event">負担は、イベントごとに確認</b><small>参加費・交通宿泊費・旅費支援</small></span><i aria-hidden="true">＋</i></summary><p>参加費や旅費支援の有無はイベントごとに異なります。懇親会費や交通・宿泊費も、各イベントの案内でご確認ください。</p><p class="english-note" lang="en">Fees and travel support vary by event. See the event details for fees, social activities, travel and accommodation costs.</p><button id="welcome-cost-contact" class="primary-link">参加条件・費用を相談する →</button></details></div></section><div class="welcome-faq"><h3>最初の、気になること。</h3><details><summary data-ui-en="Can I join from another discipline?">専門が違っても、話を聞けますか？</summary><p>土木・農学・気象など、異なる研究背景から学び合う活動です。ご自身の関心や、知りたい内容を添えてご相談ください。</p></details><details><summary data-ui-en="Eligibility and costs">参加条件や費用は？</summary><p data-ui-en="See the event page for eligibility and fees. You can ask us about either before signing up.">参加条件と費用は、各イベントの案内でご確認ください。申込前の参加相談も受け付けています。</p></details><details><summary data-ui-en="How do I sign up for an event?">イベントにはどう申し込めますか？</summary><p data-ui-en="Please sign up from the event page. You can also check eligibility and whether registration is open there.">各イベントの案内ページからお申し込みください。参加条件や受付状況も、各ページでご確認いただけます。</p></details></div>`);$('#welcome-members-link')?.addEventListener('click',showMembers);$('#welcome-cost-contact')?.addEventListener('click',showInterestForm);$('#info-content').querySelectorAll('[data-welcome]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.welcome==='gifu'){info.close();openActivity('gifu-2026');}else if(b.dataset.welcome==='year')showAbout();else showInterestForm();}));}
function showInterestForm(){return openContact('participation');}
$('#welcome-nav-button')?.addEventListener('click',showWelcome);$('#welcome-entry')?.addEventListener('click',showWelcome);$('#footer-welcome')?.addEventListener('click',showWelcome);
function showArticleLibrary(){openInfo('活動記事・これまでの取り組み','');const content=$('#info-content'),grid=element('div','related-list');content.append(element('p','archive-intro','過去の記録は、世代ごとのメンバーがつないできた活動の歩みです。開催記録や当時の報告をもとにご紹介します。'));for(const a of ACTIVITIES.filter(a=>a.category==='field'||a.category==='archive'||a.completed||(a.cmsId&&!a.cmsEvent))){const b=element('button','related-card'),img=element('img');img.src=a.cover||('assets/icons/'+({'archive-2024':'globe','archive-2023':'mountain','archive-2021':'presentation','archive-2019':'river'}[a.id]||'report')+'.png');img.alt='';const text=element('span','related-card-text');text.append(element('small','',dateLabel(a)),element('b','',a.title));const arrow=element('span','related-arrow','→');arrow.setAttribute('aria-hidden','true');b.append(img,text,arrow);b.addEventListener('click',()=>{info.close();openActivity(a.id);});grid.append(b);}content.append(grid);const legacy=element('button','text-button','投稿型の記事・返信を見る →');legacy.addEventListener('click',()=>showCommunity('article'));content.append(legacy);}
