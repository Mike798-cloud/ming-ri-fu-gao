/* V4.52: page-specific furniture. Case facts, access checks and save keys stay in app.js. */
'use strict';

const PERIOD_SOURCES = {
 '/bus/driver-interview':['报社采访资料','17路末班车 · 司机老周访谈','林秋整理于2009年10月31日，未刊；录音未随文字稿留存。'],
 '/portal/aftermath':['恢复端整理资料','停刊之后 · 2009—2026','域名持有人于2026年整理，含停刊后的记录，不属于2009年原站页面。'],
 '/portal/news/3':['报社未刊手记','记者手记：三个雾夜','2009年11月7日留稿，原注暂缓刊发、第2页缺失；随工作站备份保存。'],
 '/bus/lost-ledger':['报社调查资料','失物登记摘录与拾物附记','公交失物登记摘页与报社后附记录合存；各项来源在正文中分列。'],
 '/portal/news/4':['报社未刊稿','停刊首日：报社门口','2009年11月8日采访未刊稿，含手写续页；不是11月7日已发布新闻。'],
 '/archive/recovered':['报社工作站备份','恢复资料目录','城建档案与调查组移交副本；与原站目录分开保存。'],
 '/archive/2005-03-11':['调查材料副本','A-17 · 事故调查报告','2005年事故材料；2009年归档，随报社工作站备份留存。'],
 '/archive/doc/A-17':['报社留存复印件','A-17 · 第三页','2005年消防验收记录及后附补记；正文与附页分别保留。'],
 '/archive/report-full':['报社调查资料','A-17 · 调阅与复印记录','包含缺页说明、调阅登记和报社副本来源记录。'],
 '/archive/missing':['移交卷宗副本','B-09 · 失踪人口卷宗','三案原分别结案，2009年并卷保管；此为工作站留存副本。'],
 '/archive/case-closed':['移交卷宗副本','B-09 · 结案材料','保留原卷的结案意见，不代表恢复者认可其结论。'],
 '/archive/personnel':['报社调查资料','B-10 · 人员登记','随调查材料保存的登记副本。'],
 '/archive/evidence-list':['报社调查资料','移交材料清单','目录所列材料按原有编号保留。'],
 '/archive/audio-transcript':['报社采访资料','采访与打印记录','保留文字转录；不是档案馆公开目录。'],
 '/archive/interview-full':['移交卷宗副本','询问笔录 · 全文','证言按原记录留存，与公开目录分开保存。'],
 '/archive/ledger-b09':['移交卷宗副本','接警登记簿','原登记内容见正文。'],
 '/archive/case-detail':['移交卷宗副本','询问笔录 · 节选','卷内节选，可与完整笔录对照阅读。'],
 '/archive/zhaoguoxiang':['报社调查资料','赵国强寻人记录','家属来访、寻人与材料留存记录。'],
 '/archive/dossier-2005':['报社调查资料','2005年3月 · 档案汇编','相关材料的工作副本。'],
 '/archive/case-timeline':['恢复端整理资料','案卷编年索引','2026年依据报道、卷宗目录及恢复端记录整理；原材料与恢复记录分别列出。'],
 '/company/pour-log':['报社留存附件','3号楼 · 浇筑记录','集团办公室2009年10月转录本；原件未随副本提供。'],
 '/company/staff':['报社留存附件','2005年3月 · 工资表','调查工作站中的人员资料副本。'],
 '/company/internal-memo':['报社留存附件','内部备忘录汇编','企业内部材料的留存副本。'],
 '/bus/dispatch':['调度记录副本','17路 · 历史值班日志','2005—2008年相关记录摘页；原始记录日期见表内。'],
 '/bus/driver-notice':['车队内部记录副本','17路 · 驾驶员通知','内部通知与当班记录随工作资料保留。'],
 '/blog/post/lastword':['博客恢复草稿','如果明天没有报纸','2009年11月7日未发布稿；随NQ-1107缓存封存。'],
 '/blog/post/typo':['博客恢复草稿','排字间手记：错字','未发布稿，附2005年3月12日样报残片。'],
 '/blog/post/typesetting':['博客恢复草稿','排版心得：讣告的留白','草稿箱留存文字；末次保存时间见原文。'],
 '/blog/post/mother':['博客恢复草稿','母亲的信','原标记为未发布，保留信纸附记。'],
 '/blog/post/march':['博客恢复草稿','三月十二','原标记为未发布，保留文末删改记录。'],
 '/blog/post/notebook':['个人采访笔记','采访笔记：南桥站','2009年10月31日，原标记为“仅自己可见”。'],
 '/blog/post/0311':['博客恢复草稿','未发布草稿 · 0311','随原帖缓存恢复；保留原访问条件。'],
 '/portal/letters/zhaomin':['报社留存来信','赵敏来信 · 全文','寄给林秋的私人来信；此处为调查副本。'],
 '/portal/letters/teacher':['报社留存来信','代笔老师的来信','来信内容随报社工作资料保留。'],
 '/portal/letters/worker':['报社留存来信','夜班工人的来信','来信内容随报社工作资料保留。'],
 '/portal/meeting':['报社内部记录','编前会记录','内部工作材料，与已刊新闻分开保存。'],
 '/portal/feature/17':['报社未刊稿','十七号楼的裂缝','调查工作站留存稿件。'],
 '/portal/feature/17/2':['报社未刊稿','十七号楼的裂缝 · 下','调查工作站留存稿件。']
};

function applyPeriodDetail(root, route, page, state) {
 const q=(s,r=root)=>r.querySelector(s), all=(s,r=root)=>Array.from(r.querySelectorAll(s));
 let site=q('.site');
 if(!site||site.matches('.site-403,.site-404,.site-last'))return;
 const link=(r,t,c='')=>`<a href="#" class="navlink ${c}" data-route="${r}">${t}</a>`;
 const create=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e;};
 const appendix=(title,nodes)=>{
  if(!nodes.length)return;
  const section=create('section','period-recovery-appendix',`<header><small>2026 / 恢复端另存附件</small><h2>${title}</h2></header>`);
  const body=create('div','period-appendix-body','');nodes.forEach(n=>body.append(n));section.append(body);site.after(section);
 };
 const wrapTables=parent=>all('table',parent).forEach(table=>{
  if(table.parentElement.classList.contains('period-table-scroll'))return;
  const scroll=document.createElement('div');scroll.className='period-table-scroll';scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label','资料表格，可横向滚动');table.before(scroll);scroll.append(table);
 });

 // A restored document is shown in the client, outside the original site's identity.
 if(PERIOD_SOURCES[route] && page===(PAGES[route]||HIDDEN[route])) {
  const [kind,title,note]=PERIOD_SOURCES[route];
  const rawStamp=q('.blog-head small,.archive-logo small,.company-logo small,.bus-logo small')?.textContent||'';
  const stamp=/\d{4}/.test(rawStamp)?rawStamp:'';
  let body=q('.archive-body,.company-body,.bus-body,.blog-main');
  if(!body){body=q('.site-frame')||site;}
  const contents=document.createElement('div');
  while(body.firstChild)contents.appendChild(body.firstChild);
  all('nav,.site-crumb,.company-crumb,.site-foot,.portal-footer,.forum-foot,.site-facts,.archive-head,.company-head,.blog-head,.blog-side,.blog-nav,.bus-head,.portal-mast,.v41-era-details,.v49-footer',contents).forEach(e=>e.remove());
  if(route==='/archive/recovered'){
   all('.city-recovered,.scene-photo',contents).forEach(e=>e.remove());
   const info=q('.archive-info',contents);
   if(info)info.innerHTML='<b>副本说明</b><p>这里保存的是报社工作站中的调查资料。公开馆藏目录仍可从原站首页查阅。</p><p>原卷编号和缺页情况按留存记录显示。</p>';
   const tree=q('.archive-tree>b',contents);if(tree)tree.textContent='原卷宗索引';
  }
  const wrapper=create('section','site site-recovery period-recovered',`<header class="period-source-head"><div><span>本地恢复工作站 / 2026</span><b>${kind}</b></div><nav aria-label="恢复资料导航">${link('/archive/recovered','工作资料')}${link('/'+page.site,'原站首页')}${link('/portal','晚报首页')}</nav></header><div class="period-source-title"><small>${kind}</small><h1>${title}</h1><p>${note}</p>${stamp?`<span>${stamp}</span>`:''}</div>`);
  const family=route.startsWith('/blog/')?'blog':/pour-log|staff|personnel|ledger|dispatch|driver-notice/.test(route)?'ledger':/feature|letters|meeting|audio/.test(route)?'article':'record';
  wrapper.classList.add('period-source-'+family);
  if(family==='blog'){
   const toolbar=create('div','period-draft-toolbar','<b>夜班编辑室</b><span>草稿箱 / 未发布</span>');wrapper.querySelector('.period-source-title').before(toolbar);
   all('.blog-comments h3',contents).forEach(h=>h.textContent='工作站附存留言');
  }
  if(family==='ledger')contents.prepend(create('div','period-ledger-toolbar','表格查看　|　只读副本　|　日期与编号按原表保留'));
  contents.className='period-source-body';wrapper.append(contents);
  wrapTables(contents);
  wrapper.append(create('footer','period-source-foot',`本地副本 · 保留原文与缺损　${link('/archive/recovered','返回资料目录')}`));
  root.replaceChildren(wrapper);site=wrapper;
  return;
 }

 // Keep the opening hook on the recovery side, not inside a 2009 masthead.
 if(route==='/portal') {
  q('.v424-restore-strip')?.remove();
  const line=create('aside','period-client-line period-client-hook',`<span><b>恢复工作站 · 2026.11.07</b>　发现1份尚未签发的讣告</span><span>郑维今日仍有公开活动记录　${link('/portal/obituaries/preview',state.ending?'查看历史队列 »':'查看待签讣告 »')}</span>`);
  site.before(line);
  const banners=q('.v49-banners'), lead=q('.v49-headlines');
   if(banners&&lead){lead.after(banners);banners.classList.add('period-small-ads');q('.v49-middle-ad')?.remove();}
  const mast=q('.portal-mast');
  if(mast&&!q('.period-edition-mark',mast))mast.append(create('a','navlink period-edition-mark','<span>第</span><b>8</b><span>版</span>'));
  const mark=q('.period-edition-mark');if(mark){mark.href='#';mark.dataset.route='/portal/edition/1107';mark.setAttribute('aria-label','查看第八版清样');}
  const news=q('.v49-topnews');
  if(news){const photo=q('.v49-picture .v49-photo');if(photo){const el=photo.cloneNode(true);el.className='period-lead-photo';news.querySelector('p')?.before(el);photo.remove();}}
  const headline=q('.v49-topnews');
  if(headline){const original=document.createElement('div');original.innerHTML=PAGES['/portal/news'].render(state);const ps=all('p',original).filter(p=>p.textContent.startsWith('本报讯')||p.textContent.startsWith('在签约现场')).slice(0,2);const old=q('p',headline);if(old&&ps.length){old.replaceChildren();ps.forEach(p=>{const span=document.createElement('span');span.className='period-lead-paragraph';span.textContent=p.textContent;old.append(span);});}}
  const right=q('.v49-portal-grid>aside:last-child');
  if(right){const old=create('section','period-old-editions',`<h3>旧刊浏览 <small>${link('/portal/archive','更多 »')}</small></h3><div>${[['/portal/edition/1107','11月7日 · 清样'],['/portal/archive','2005年3月12日']].map(([r,t])=>link(r,`<span class="period-paper-mini" aria-hidden="true"><b>沅川晚报</b><i></i><i></i><i></i></span><span>${t}</span>`)).join('')}</div>`);right.append(old);}
 }

 if(page.site==='forum') {
  // Main-case threads use the same author columns as the town's ordinary posts.
  const posts=all('.thread-post');
  if(posts.length){
   const title=page.title.replace(/\s*-\s*沅川论坛$/,'');
   if(route.startsWith('/forum/thread/')||route.startsWith('/forum/recover?')) {
    q('.site-crumb')?.remove();
    const head=q('.forum-head');
    if(head){head.innerHTML=`<div class="forum-logo">沅川论坛<small>BBS.YUANCHENG.CN · 沅川人的网上家园</small></div><div class="forum-user">游客，您好！<br>${link('/forum','返回论坛首页')}</div>`;}
    const host=posts[0].parentElement;host.classList.add('period-thread-host');host.style.maxWidth='none';host.style.margin='8px 10px';
    host.prepend(create('div','period-topic-heading',`<div>${link('/forum','沅川论坛')} › 南桥站</div><h2>${title}</h2><span>回复：${Math.max(0,posts.length-1)}　|　版面：南桥站</span>`));
    posts.forEach((post,i)=>{
     if(post.classList.contains('life-thread'))return;
     const header=q('.post-head',post),body=q('.post-body',post);if(!header||!body)return;
     const parts=all('span',header),label=parts[0]?.textContent||'',name=label.replace(/^(楼主|\d+\s*楼)[：:]\s*/,'').trim();
     const prof=LIFE_PROFILES[name]||LIFE_PROFILES[name==='linqiu'?'林秋':''];
     const uname=name==='linqiu'?'林秋':name;
     let avatar=prof?lifeAvatar(uname):'<span class="period-default-avatar" aria-hidden="true">'+(name==='夜班'?'版':'客')+'</span>';
     if(uname==='老南桥')avatar='<span class="life-avatar"><img src="assets/life2009/avatar_sunset.webp" alt="" width="58" height="58"></span>';
     if(uname==='夜班工人')avatar='<span class="life-avatar"><img src="assets/life2009/avatar_flower.webp" alt="" width="58" height="58"></span>';
     const author=create('aside','life-author',`<b>${prof?lifeUserLink(uname):name}</b>${avatar}<small>${name==='夜班'?'版主':i===0?'楼主':prof?lifeMemberRole(uname,false):'未留资料'}${prof?'<br>注册 '+prof[0]:''}</small>`);
     const content=document.createElement('div');content.className='life-thread-content';
     header.innerHTML=`<span>${parts[1]?.textContent||''}</span><span>${i===0?'楼主':(i+1)+' 楼'}</span>`;
     content.append(header,body);post.replaceChildren(author,content);post.classList.add('life-thread');
     post.style.borderStyle='';
    });
   }
   // Small tools really work on an archived post; they do not submit a new message.
   all('.thread-post').forEach((post,i)=>{
    post.id='period-floor-'+(post.dataset.floor||(i+1));const content=q('.life-thread-content',post)||post;
    content.append(create('div','period-post-tools',`<button type="button" data-period-quote="${post.id}">引用</button><button type="button" data-period-top>返回顶部</button>`));
   });
  }
 }

 if(page.site==='blog') {
  const side=q('.life-blog-side');
  const profile=q('.life-blog-profile')?.closest('.side-block');
  if(side&&profile)side.prepend(profile);
  all('a[data-route="/blog/album"]').forEach(a=>{if(a.textContent==='小画夹')a.textContent='我的相册';});
  if(side){
   const search=q('.life-blog-list>.city-search');
   if(search){const box=create('section','side-block period-blog-search','<h3>日志查找</h3>');const results=search.nextElementSibling?.classList.contains('city-results')?search.nextElementSibling:null;box.append(search);if(results)box.append(results);side.append(box);}
   const snapshot=q('.v49b-blog-snapshot');if(snapshot){snapshot.classList.add('side-block','period-blog-snapshot');snapshot.prepend(create('h3','','随手拍'));side.append(snapshot);}
  }
  const clip=q('.v49-blog-clip h3');if(clip)clip.textContent='我的相册';
  if(side){
   const people=create('section','side-block period-blog-friends','<h3>常来坐坐</h3><div>'+['阿琴','小陈','老周'].map(u=>link(lifeUserRoute(u),`${lifeAvatar(u)}<span>${u}</span>`)).join('')+'</div>');
   side.append(people);
  }
  if(route==='/blog'||route.startsWith('/blog/page/')||route.startsWith('/blog/month/')||route.startsWith('/blog/category/')){
   site.before(create('aside','period-client-line',`<span>恢复端另存：未发布草稿与采访笔记</span><nav>${link('/blog/post/lastword','最后一篇草稿')}${link('/blog/post/typo','排字间手记')}${link('/blog/post/notebook','采访笔记')}<details class="period-more-drafts"><summary>更多草稿</summary><div>${link('/blog/post/typesetting','讣告的留白')}${link('/blog/post/mother','母亲的信')}${link('/blog/post/march','三月十二')}${state.info.includes('thread_real')?link('/blog/post/0311','0311 · 恢复草稿'):''}</div></details></nav>`));
   all('.life-blog-list>.blog-post').forEach(post=>{
    const r=q('h2 a',post)?.dataset.route,entry=LIFE_BLOG.find(a=>lifeBlogRoute(a)===r);
    if(entry){const meta=q('.post-meta',post);if(meta)meta.textContent=BLOG_CLOCKS[entry[0]][0]+'　|　分类：'+entry[2];}
   });
  }
 }

 // Public service sites have business-specific navigation rather than filler blocks.
 if(['company','archive','bus'].includes(page.site)) {
  const key=page.site;site.classList.add('period-'+key);
  all('a[data-route="/archive/recovered"]',site).forEach(a=>{
   const box=a.closest('.v49-recovery');if(box)box.remove();else a.remove();
  });
  if(key==='company'){const gallery=q('.v49b-company-visual'),grid=q('.v49-company-grid');if(gallery&&grid)grid.after(gallery);const lead=q('.v49-corp-lead img');if(lead)lead.src='assets/life2009/company_cranes.webp';}
  if(key==='archive')site.before(create('aside','period-client-line',`<span>原站：开放馆藏目录</span><span>另存于报社工作站　${link('/archive/recovered','查看恢复资料 »')}</span>`));
  if(key==='bus'){
   all('a[data-route="/bus/driver-notice"],a[data-route="/bus/dispatch"]',site).forEach(a=>a.remove());
   site.before(create('aside','period-client-line',`<span>恢复端另存：车队工作资料</span><nav>${link('/bus/dispatch','调度日志')}${link('/bus/driver-notice','驾驶员通知')}</nav>`));
  }
  const body=q('.company-body,.archive-body,.bus-body');
  if(body&&route!=='/'+key&&!body.querySelector('.v49-company-home,.v49-archive-home')){
   body.classList.add('period-service-body');
   const items=key==='company'?[['/company/catalog/0','集团动态'],['/company/catalog/1','工程项目'],['/company/catalog/2','招标采购'],['/company/catalog/3','人才招聘'],['/company/catalog/4','员工风采']]:key==='archive'?[['/archive/catalog','开放目录'],['/archive/reading-room','利用须知'],['/archive/map','馆藏分布']]:[['/bus/lines','线路查询'],['/bus/notices','运营公告'],['/bus/fare','票价与IC卡'],['/bus/lost','失物招领'],['/bus/complaint','服务监督']];
   const article=document.createElement('div');article.className='period-service-content';while(body.firstChild)article.append(body.firstChild);
   body.append(create('aside','period-section-nav',`<h3>${key==='company'?'栏目导航':key==='archive'?'查档服务':'乘客服务'}</h3>${items.map(([r,t])=>link(r,t)).join('')}`),article);
  }
  if(key==='bus'&&(route==='/bus'||route==='/bus/lines')){
   const table=q('.bus-table');
   if(table){const map=create('div','period-line-index',`<b>线路一览</b><span>点击线路查看途经站点</span><div>${CITY_BUS_LINES.map(a=>link('/bus/line/'+a[0],`<b>${a[0]}</b><small>路</small>`)).join('')}</div>`);table.before(map);}
  }
 }

 if(route==='/portal/local/6'){
  const article=q('.city-article');if(article&&article.querySelector('img')){const note=create('p','period-photo-update','图片栏更新：2009年11月6日');q('.city-article-links',article)?.before(note);}
 }
 if(route==='/archive/reading-room'){
  const notes=all('.doc>p').filter(p=>/^(五、|管理员批注：|又批注：)/.test(p.textContent.trim()));
  appendix('A-17 · 缺页登记与管理员批注',notes);
 }
 if(route==='/portal/letters'){
  const letters=all('a[data-route^="/portal/letters/"]');
  const note=all('p').find(p=>p.textContent.includes('另有来信涉及个人隐私'));
  const wrapper=create('p','period-private-letters','');letters.forEach(a=>{wrapper.append(a,document.createTextNode('　'));});
  appendix('编辑部未刊来信',note?[note,wrapper]:letters.length?[wrapper]:[]);
 }
 if(['/portal/obituaries','/portal/corrections','/portal/notice'].includes(route)){
  site.before(create('aside','period-client-line',`<span>网站备份 · 包含停刊后的更新</span><span>原站页头与各条记录日期分别保留</span>`));
 }
 // Routine source notes use a small disclosure, outside the original page.
 all('.period-client-line:not(.period-client-hook)').forEach(line=>{
  const folded=create('details','period-source-disclosure','<summary>恢复端附存资料 <span>▾</span></summary>');
  const panel=create('div','period-source-disclosure-body','');while(line.firstChild)panel.append(line.firstChild);folded.append(panel);line.replaceWith(folded);
 });
 wrapTables(root);
}

document.addEventListener('click', async event=>{
 const quote=event.target.closest('[data-period-quote]');
 if(quote){
  const post=document.getElementById(quote.dataset.periodQuote);if(!post)return;
  const prior=post.querySelector('.period-quote-preview');if(prior){prior.remove();quote.setAttribute('aria-expanded','false');return;}
  const text=post.querySelector('.post-body')?.cloneNode(true);text?.querySelectorAll('.sig').forEach(e=>e.remove());
  const panel=document.createElement('section');panel.className='period-quote-preview';
  const label=document.createElement('small');label.textContent='历史存档 · 可复制引文，不提交新回复';
  const block=document.createElement('blockquote');block.textContent=text?.textContent.trim()||'';
  const button=document.createElement('button');button.type='button';button.dataset.periodCopy='';button.textContent='复制引文';
  panel.append(label,block,button);post.querySelector('.life-thread-content')?.append(panel);quote.setAttribute('aria-expanded','true');
 }
 const copy=event.target.closest('[data-period-copy]');
 if(copy){
  const block=copy.parentElement.querySelector('blockquote');
  try{await navigator.clipboard.writeText(block.textContent);copy.textContent='已复制';}
  catch{const range=document.createRange();range.selectNodeContents(block);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);copy.textContent='引文已选中，可手动复制';}
 }
 if(event.target.closest('[data-period-top]'))document.getElementById('viewport')?.scrollTo({top:0,behavior:document.body.classList.contains('no-motion')?'auto':'smooth'});
});
