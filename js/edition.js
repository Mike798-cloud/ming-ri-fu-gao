/* V4.54–4.57: period inner pages, source provenance and reading controls. */
'use strict';
const EDITION_BRANDS={portal:['沅川晚报','YUANCHUAN EVENING NEWS'],forum:['沅川论坛','BBS.YUANCHENG.CN · 沅川人的网上家园'],bus:['南桥公交','市公共交通服务网站'],company:['南桥建设集团','NANQIAO CONSTRUCTION GROUP'],archive:['市城建档案馆','YUANCHUAN MUNICIPAL ARCHIVES']};
function editionLink(route,text,cls=''){return `<a href="#" class="navlink ${cls}" data-route="${route}">${text}</a>`;}
function editionFieldError(input,message){
 if(!input)return;let box=input.parentElement.querySelector('.edition-field-error');
 if(!box){box=document.createElement('p');box.className='edition-field-error';box.setAttribute('role','alert');input.parentElement.append(box);}
 box.textContent=message;input.setAttribute('aria-invalid','true');input.focus();
 input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');box.textContent='';},{once:true});
}
function arrangeRecoveredReading(root,route){
 if(/^\/portal\/letters\/(zhaomin|teacher|worker)$/.test(route)){
  const sheet=root.querySelector('.period-source-body>div');
  if(sheet){
   sheet.classList.add('edition-letter-sheet');
   for(const p of sheet.querySelectorAll(':scope>p')){
    if(p.style.textAlign==='right')p.classList.add('edition-letter-signature');
    else if(p.querySelector('a'))p.classList.add('edition-letter-links');
    else if(p.textContent.trim().startsWith('（'))p.classList.add('edition-letter-note');
   }
  }
 }
 if(route==='/bus/driver-interview'){
  const body=root.querySelector('.period-source-body');if(!body)return;
  body.classList.add('edition-interview');
  for(const paragraph of [...body.querySelectorAll(':scope>p')]){
   if(!paragraph.textContent.trim().startsWith('问：'))continue;
   const split=paragraph.querySelector('br');if(!split)continue;
   const question=document.createElement('p'),answer=document.createElement('p'),entry=document.createElement('section');
   entry.className='edition-interview-entry';question.className='edition-interview-question';answer.className='edition-interview-answer';
   while(paragraph.firstChild&&paragraph.firstChild!==split)question.append(paragraph.firstChild);
   split.remove();while(paragraph.firstChild)answer.append(paragraph.firstChild);
   entry.append(question,answer);paragraph.replaceWith(entry);
  }
 }
 if(route==='/archive/audio-transcript'){
  root.querySelector('.doc-audio')?.classList.add('edition-transcript');
  root.querySelectorAll('.doc-audio>p').forEach(p=>{if(/^\d{2}:\d{2}/.test(p.querySelector('b')?.textContent||''))p.classList.add('edition-transcript-mark');});
 }
 if(route==='/archive/evidence-list')root.querySelector('.doc-evidence')?.classList.add('edition-evidence-list');
}
function applyEditionDetail(root,route,page,state){
 const q=(s,r=root)=>r.querySelector(s),all=(s,r=root)=>Array.from(r.querySelectorAll(s));
 const make=(tag,cls,html='')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e;};
 const site=q('.site');if(!site||site.matches('.site-403,.site-404'))return;
 const name=String(page.title).replace(/\s*[-·]\s*(沅川晚报|沅川论坛|夜班编辑室|南桥建设集团).*$/,'');
 const key=page.site,frame=q('.site-frame');
 if(frame)frame.classList.add('edition-site');
 if(key==='admin'){
  const box=q('.admin-box');
  if(box&&!box.classList.contains('era-cms')&&!box.classList.contains('era-cms-login'))box.classList.add('era-cms-pending');
  all('table',site).forEach(t=>{if(t.closest('.period-table-scroll'))return;const scroll=make('div','period-table-scroll');scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label','稿件列表，可横向滚动');t.before(scroll);scroll.append(t);});
  return;
 }
 // Provenance remains available, without repeating the same disclaimer above every paragraph.
 if(site.classList.contains('period-recovered')){
  arrangeRecoveredReading(root,route);
  const title=q('.period-source-title'),note=q('.period-source-title>p'),stamp=q('.period-source-title>span');
  if(title&&note){const origin=make('details','edition-origin','<summary>副本来源与保存说明</summary>');origin.append(note);if(stamp)origin.append(stamp);title.append(origin);}
  if(key==='blog')all('.blog-comments .comment',site).forEach(e=>e.classList.add('edition-attached-comment'));
  if(route==='/bus/lost-ledger'){
   const rows=all('table tr',site),table=q('table',site);
   if(table){table.before(make('h2','edition-ledger-heading','公交登记摘页'));table.after(make('h2','edition-ledger-heading','报社后附记录'));
    const later=rows.filter(r=>/基坑边|印刷间门口/.test(r.textContent));
    const note=make('div','edition-ledger-appendix','<b>非公交地点 · 留存页后附摘记</b>');
    later.forEach(row=>{const p=make('p','');p.textContent=all('td',row).map(td=>td.textContent).join(' · ');note.append(p);row.remove();});
    note.append(make('p','','11月7日一项另注时间为23:59。两项均未留记录人姓名，与公交登记分列保存，不能按公交原簿认定其出处。'));const heading=all('.edition-ledger-heading',site).at(-1);heading.after(note);
   }
   const comment=all('.bus-note',site);comment.forEach(e=>{e.textContent='留存页另记：红雨伞每年三月出现一次，伞骨完好，伞面是干的。11月7日的拾物附记单列在上方，记录人未署名。';});
  }
  q('#archive-input')?.setAttribute('aria-label','工作资料档号、日期或题名');
  return;
 }
 if(key==='last'){
  const grid=q('.last-grid');
    if(grid){const table=make('section','edition-version-review','<h2>本次放版内容</h2><p>当前有'+(state.flags.read_witness_request?'三':'两')+'份清样，可选择签发其中一份，也可以撤版保留。恢复者附记单独标明，不混入2009年的遗稿。</p><div class="period-table-scroll" role="region" tabindex="0" aria-label="校样版本对照，可横向滚动"><table><thead><tr><th>校样</th><th>正文与来源</th><th>证人信息</th></tr></thead><tbody><tr><th>林秋原稿</th><td>事故与失踪调查，附原始材料</td><td>随附原笔录身份资料</td></tr><tr><th>郑维删改版</th><td>沿用自杀与离家出走的结论</td><td>删去调查经过</td></tr>'+(state.flags.read_witness_request?'<tr><th>证人保护版</th><td>保留调查事实，另列恢复者附记</td><td>隐去姓名与可识别信息</td></tr>':'')+'</tbody></table></div>');grid.before(table);}
  return;
 }
 if(!frame)return;
 // A section heading never replaces a site's masthead.
 if(EDITION_BRANDS[key]){
  const logo=q('.'+({portal:'portal',forum:'forum',bus:'bus',company:'company',archive:'archive'}[key])+'-logo');
  if(logo){const [brand,en]=EDITION_BRANDS[key];logo.replaceChildren(document.createTextNode(brand),make('small','',en));}
 }
 if(['portal','forum','bus','company','archive'].includes(key)){
  const nav=q('.'+key+'-nav');if(nav){nav.innerHTML=key==='forum'?lifeNav().replace(/^<div[^>]*>|<\/div>$/g,''):cityNav(key);all('a[data-route="/archive/recovered"]',nav).forEach(e=>e.remove());}
  const crumb=q('.site-crumb');if(crumb){crumb.classList.add('edition-crumb');crumb.innerHTML=editionLink('/'+key,EDITION_BRANDS[key][0])+' <span aria-hidden="true">›</span> <span>'+name+'</span>';}
  const companyCrumb=q('.company-crumb');if(companyCrumb){companyCrumb.innerHTML=editionLink('/company','南桥建设集团')+' / <span>'+name+'</span>';if(crumb)crumb.remove();}
  all('.site-foot .foot-bottom p').forEach(e=>{if(/^www\.|^bbs\.|^archive\.|^blog\./.test(e.textContent.trim()))e.remove();});
 }
 // Lists carry columns and actual local news links rather than an enlarged empty article panel.
 if(key==='portal'&&/^\/portal\/channel\//.test(route)){
  const body=q('.portal-city');if(body){body.classList.add('edition-directory');const main=make('main','edition-directory-main');while(body.firstChild)main.append(body.firstChild);const aside=make('aside','edition-directory-side','<h3>新闻分类</h3>'+cityCats.map((n,i)=>editionLink('/portal/channel/'+i,n)).join('')+'<h3>本地消息</h3><ul>'+CITY_NEWS.slice(-4).reverse().map(a=>'<li>'+editionLink(cityNewsRoute(a),a[2])+'</li>').join('')+'<h3>本报服务</h3>'+editionLink('/portal/corrections','更正与说明')+editionLink('/portal/contact','联系方式'));body.append(main,aside);}
 }
 const article=q('.city-article');
 if(article){
  article.classList.add('edition-article');
  const heading=q('h2',article),tools=make('div','edition-reading-tools','<span>阅读字号</span><button type="button" data-edition-size>切换正常 / 大字</button><button type="button" data-edition-top>返回页首</button>');
  (q('.city-meta',article)||heading)?.after(tools);
  // Split only longer dispatches at a sentence boundary, retaining the wording and source facts.
  const prose=all(':scope>p',article).filter(p=>!p.classList.contains('period-photo-update'));
  prose.forEach(p=>{if(p.children.length||p.textContent.length<155)return;const t=p.textContent,m=t.indexOf('。',Math.floor(t.length*.4));if(m>0&&m<t.length-35){p.textContent=t.slice(0,m+1);p.after(make('p','',t.slice(m+1)));}});
  const news=CITY_NEWS.find(a=>cityNewsRoute(a)===route),corp=CITY_COMPANY.find(a=>cityCompanyRoute(a)===route),notice=CITY_BUS_NOTICES.find(a=>cityNoticeRoute(a)===route),entry=news||corp||notice;
  if(entry){const list=news?CITY_NEWS.filter(a=>a[1]===news[1]):corp?CITY_COMPANY.filter(a=>a[1]===corp[1]):CITY_BUS_NOTICES;const of=news?cityNewsRoute:corp?cityCompanyRoute:cityNoticeRoute,index=list.indexOf(entry),label=a=>a[news||corp?2:1];const before=list[index-1],after=list[index+1];const pager=make('nav','edition-article-pager','<div>上一篇：'+(before?editionLink(of(before),label(before)):'本栏已到首篇')+'</div><div>下一篇：'+(after?editionLink(of(after),label(after)):'本栏已到末篇')+'</div>');article.append(pager);}
 }
 // The old route page keeps its actual timetable and links; service shortcuts become a compact index.
 if(key==='bus'){
  const cards=q('.bus-grid');if(cards){cards.classList.add('edition-bus-index');all('.bus-card',cards).forEach(card=>{card.classList.add('edition-bus-index-row');});const body=q('.period-service-content');if(body)body.append(cards);}
  all('.bus-head>.scene-note').forEach(e=>e.remove());
  const h=q('.period-service-content>h2');if(h)h.classList.add('edition-section-title');
 }
 if(key==='company'||key==='archive'){
  const body=q('.period-service-content');if(body){body.classList.add('edition-service-article');all(':scope>h2',body).forEach(e=>e.classList.add('edition-section-title'));}
 }
 if(key==='forum'){
  const posts=all('.thread-post');
  if(!posts.length){const body=q('.recover-box');if(body){body.classList.add('edition-recovery-form');q('#recover-input')?.setAttribute('aria-label','待恢复的论坛主题编号');body.prepend(make('div','edition-form-number','沅川论坛 / 站务留存'));}}
  const heads=all('.site-crumb,.life-topic-crumb');if(heads.length>1)heads[0].remove();
  if(q('.life-bbs-welcome')&&/^\/forum\/topic\//.test(route))q('.site-crumb')?.remove();
  all('.life-author .v49-member-details').forEach(data=>{const d=make('details','edition-author-details','<summary>会员资料</summary>');data.before(d);d.append(data);});
  const profile=q('.forum-head')?.nextElementSibling;
  if(route==='/forum/user/zhaomin'){
   const holder=q('[data-action="read-witness"]')?.closest('p');if(holder)holder.classList.add('edition-private-message');
   const body=all('.site-frame-forum>div').find(e=>e.querySelector('p>b')?.textContent.includes('用户名'));
   if(body){body.classList.add('edition-member-profile');body.prepend(make('h2','edition-section-title','赵敏的个人资料'));const future=all(':scope>p',body).filter(p=>/恢复端登录字段|寻人留言汇存|缓存校验/.test(p.textContent));if(future.length){const d=make('details','edition-profile-cache','<summary>恢复端附存记录 · 2026</summary>');future.forEach(p=>d.append(p));body.append(d);}}
  }
 }
 if(key==='blog'){
  const mast=q('.blog-title'),head=q('.blog-head'),post=q('.blog-post');
  if(mast){
   const metadata=q('small',mast)?.textContent||'';
   if(post&&!q('h2',post))post.prepend(make('h2','',name));
   if(post&&metadata&&!q('.post-meta',post))q('h2',post)?.after(make('div','post-meta',metadata));
   mast.replaceChildren(document.createTextNode('夜班编辑室'),make('small','','随便记记，免得忘了。　　—— 林秋'));head?.classList.add('life-blog-head');
  }
  const guest=q('.blog-guest');if(guest){
   const entries=all('.guest-entry',guest),later=entries.filter(e=>/2009-11-08/.test(q('.g-meta',e)?.textContent||''));
   const stamp=e=>q('.g-meta',e)?.textContent.match(/2009-\d\d-\d\d \d\d:\d\d/)?.[0]||'';
   const earlier=entries.filter(e=>!later.includes(e)).sort((a,b)=>stamp(b).localeCompare(stamp(a)));
   if(earlier.length){const marker=document.createComment('留言正文');earlier[0].before(marker);earlier.forEach(e=>marker.before(e));marker.remove();}
   if(later.length){const section=make('section','edition-guest-later','<h3>2009年11月8日 · 后续留言</h3>');later.forEach(e=>section.append(e));const link=all(':scope>p',guest).find(e=>e.querySelector('a'));if(link)link.before(section);else guest.append(section);}
   const wrap=q('.blog-wrap');if(wrap&&!q('.blog-main',wrap)){const main=make('main','blog-main');guest.before(main);main.append(guest);guest.style.gridColumn='';const sidebar=make('div','');sidebar.innerHTML=blogSidebar();wrap.append(sidebar.firstElementChild);}
  }
  const wrap=q('.blog-wrap');
  if(wrap&&!q('.life-blog-nav')){const old=q('.blog-nav');const nav=make('nav','life-blog-nav',editionLink('/blog','博客首页')+'　'+editionLink('/blog/guestbook','留言本')+'　'+editionLink('/blog/album','我的相册'));if(old)old.remove();head?.after(nav);}
  const oldSide=q('.blog-side');if(oldSide)oldSide.classList.add('life-blog-side');
  all('.v49-scrapbook figure,.gallery-item',site).forEach(fig=>{const img=q('img',fig);if(!img||img.closest('a'))return;const btn=make('button','edition-photo-button');btn.type='button';btn.dataset.editionPhoto=img.getAttribute('src');btn.dataset.caption=q('figcaption,.cap',fig)?.textContent||img.alt;btn.setAttribute('aria-label','查看照片：'+(img.alt||'相册照片'));img.before(btn);btn.append(img);});
 }
 const ids=['recover-input','archive-input','admin-user','admin-pass'];ids.forEach(id=>{const i=q('#'+id);if(i&&!i.labels?.length&&!i.getAttribute('aria-label'))i.setAttribute('aria-label',{'recover-input':'论坛主题编号','archive-input':'工作资料档号、日期或题名','admin-user':'编辑账号','admin-pass':'账号密码'}[id]);});
}
function arrangeEditionAttachments(viewport){
 for(const panel of viewport.querySelectorAll('[data-horror-event="E03"],[data-horror-event="E04"],[data-horror-event="E05"]')){
  if(panel.closest('details.edition-attachment'))continue;
  const id=panel.dataset.horrorEvent,details=document.createElement('details');details.className='edition-attachment';const summary=document.createElement('summary');summary.textContent={E03:'附存邮件 · 1封未发送的回复',E04:'调度记录附件 · 无日期照片',E05:'主题恢复附件 · 缓存索引'}[id];details.append(summary);panel.before(details);details.append(panel);
  const title=viewport.querySelector('.period-source-title,.period-topic-heading,.life-topic-title');if(title)title.after(details);
 }
}
function bindEditionControls(root,actions){
 const filter=root.querySelector('#cms-filter');
 if(filter){
  const rows=[...root.querySelectorAll('.era-cms-content .archive-table tr')].filter(r=>r.querySelector('td'));
  const run=()=>{const query=filter.value.normalize('NFKC').trim().toLowerCase();let count=0;rows.forEach(row=>{row.hidden=!row.textContent.normalize('NFKC').toLowerCase().includes(query);if(!row.hidden)count++;});root.querySelector('#cms-filter-status').textContent=query?'找到 '+count+' / '+rows.length+' 篇':'全部 '+rows.length+' 篇';};
  filter.addEventListener('input',run);root.querySelector('[data-cms-clear]').onclick=()=>{filter.value='';run();filter.focus();};
 }
 for(const input of root.querySelectorAll('#admin-user,#admin-pass'))input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');const err=root.querySelector('#login-err');if(err)err.textContent='';});
 root.querySelectorAll('[data-edition-size]').forEach(b=>b.onclick=()=>actions.size());
 root.querySelectorAll('[data-edition-top]').forEach(b=>b.onclick=()=>root.scrollTo({top:0,behavior:'instant'}));
 root.querySelectorAll('[data-edition-photo]').forEach(b=>b.onclick=()=>actions.photo?.(b.dataset.editionPhoto,b.dataset.caption));
 root.querySelectorAll('input[aria-invalid]').forEach(i=>i.addEventListener('input',()=>i.removeAttribute('aria-invalid')));
}
