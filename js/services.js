/* Public services and explicitly separate workstation attachments. */
'use strict';
function serviceRouteBoard(line){
 const box=document.createElement('section');box.className='era-route-board';
 const stations=line[6].split('|');
 box.innerHTML='<header><b>'+line[0]+'<small>路</small></b><div><strong>'+line[1]+' → '+line[2]+'</strong><span>去程站序 · 共'+stations.length+'站</span></div></header><div class="era-route-scroll" role="region" tabindex="0" aria-label="途经站点，可左右滚动"><ol style="--stations:'+stations.length+'">'+stations.map((s,i)=>'<li'+(i===0||i===stations.length-1?' class="terminus"':'')+'><small>'+(i+1)+'</small><span>'+s+'</span></li>').join('')+'</ol></div><p>首末班时间为起点发车时刻，具体停靠时间见下表或站牌。</p>';
 return box;
}
function serviceAppendix(root,title,description,body){
 const box=document.createElement('section');box.className='period-recovery-appendix era-service-appendix';
 box.innerHTML='<header><small>2026 / 恢复端另存附件</small><h2>'+title+'</h2></header><div class="period-appendix-body"><p class="era-appendix-description">'+description+'</p></div>';
 box.querySelector('.period-appendix-body').append(body);root.append(box);return box;
}
function applyServiceDetail(root,route,page){
 const site=root.querySelector('.site');if(!site||site.matches('.site-403,.site-404'))return;
 const article=site.querySelector('.period-service-content');
 if(route==='/archive/map'&&article){
  const original=document.createElement('div');original.className='era-original-index';while(article.firstChild)original.append(article.firstChild);
  const grid=original.firstElementChild;
  if(grid&&grid.children.length===4){
   const table=document.createElement('table');table.className='era-index-table';table.innerHTML='<thead><tr><th>原分类</th><th>留存条目</th></tr></thead><tbody></tbody>';
   for(const item of [...grid.children]){const row=document.createElement('tr'),label=document.createElement('th'),body=document.createElement('td'),heading=item.querySelector('b');label.textContent=heading?.textContent||'';heading?.remove();while(item.firstChild)body.append(item.firstChild);body.querySelector(':scope>br')?.remove();row.append(label,body);table.tBodies[0].append(row);}
   grid.replaceWith(table);
  }
  const groups=[...new Set(CITY_ARCHIVE.map(a=>a[2]))];
  article.innerHTML='<h2 class="edition-section-title">馆藏分布与查档导航</h2><p>开放目录按档案门类编排。请先查询目录，记下档号和题名，再到阅览室办理调阅。</p><div class="era-archive-directory"><h3>网上开放目录</h3><table><thead><tr><th>档案门类</th><th>本批条目</th><th>目录举例</th><th>检索</th></tr></thead><tbody>'+groups.map(g=>{const entries=CITY_ARCHIVE.filter(a=>a[2]===g);return '<tr><th><span class="era-directory-folder" aria-hidden="true"></span>'+g+'</th><td>'+entries.length+'条</td><td>'+entries[0][3]+'</td><td><a href="#" class="navlink" data-route="/archive/catalog" data-service-category="'+g+'">按本类检索</a></td></tr>';}).join('')+'</tbody></table><p>本批可查询'+CITY_ARCHIVE.length+'条目录记录，目录摘要不等同于原件全文。</p></div><h3 class="era-service-subtitle">到馆查阅</h3><ol class="era-archive-steps"><li><b>1　查询目录</b><span>记录档号、题名和形成年度</span></li><li><b>2　办理登记</b><span>携带有效证件，填写调阅单</span></li><li><b>3　阅览资料</b><span>复制材料按阅览室规定办理</span></li></ol><p>开放时间：周一至周五09:00—16:30，夜间不开放，未编目材料不对外提供。</p><p class="era-service-links"><a href="#" class="navlink" data-route="/archive/catalog">查询全部开放目录</a><a href="#" class="navlink" data-route="/archive/reading-room">阅览须知</a></p>';
  const appendix=serviceAppendix(root,'工作站附存：原分类索引','原页将案卷、报刊及未编目材料合列，仅作工作资料索引，不代表原站公开馆藏的库区布局。',original);appendix.id='era-archive-index';
  const disclosure=root.querySelector('.period-source-disclosure-body');if(disclosure){const button=document.createElement('button');button.type='button';button.className='era-service-index-button';button.dataset.serviceAppendix='era-archive-index';button.textContent='查看工作站旧索引';disclosure.append(button);}
 }
 if(page.site==='bus'&&article){
  const number=route==='/bus/route'?17:Number(route.match(/^\/bus\/line\/(\d+)$/)?.[1]),line=CITY_BUS_LINES.find(a=>a[0]===number);
  if(line){
   article.querySelector('.era-station-summary')?.remove();
   if(route==='/bus/route'){const old=article.firstElementChild;if(old?.style.display==='flex'&&old.querySelectorAll('span').length>5)old.remove();}
   const table=article.querySelector('.bus-table');if(table){
    (table.closest('.period-table-scroll')||table).before(serviceRouteBoard(line));
    if(number===17){table.classList.add('era-timetable');table.closest('.period-table-scroll')?.classList.add('era-timetable-scroll');}
   }
  }
 }
 if(route==='/company/bid'&&article){
  const heading=article.querySelector('h2'),recent=article.querySelector('h3'),registerBlock=recent?.nextElementSibling,register=registerBlock?.matches('table')?registerBlock:registerBlock?.querySelector('table');
  if(heading&&register?.matches('table')){
   const old=document.createElement('details');old.className='era-tender-record';old.innerHTML='<summary>2005年3号楼地基加固工程原公告 · 已终止</summary><div class="era-tender-original"></div>';
   const original=old.lastElementChild,crumb=article.querySelector('.company-crumb');crumb?.remove();recent.remove();registerBlock.remove();while(article.firstChild)original.append(article.firstChild);if(crumb)article.append(crumb);
   const title=document.createElement('h2');title.className='edition-section-title';title.textContent='招标采购公告';article.append(title);
   const sub=document.createElement('h3');sub.className='era-service-subtitle';sub.textContent='工程招标登记';article.append(sub,registerBlock);
   const rows=[...register.rows].slice(1).sort((a,b)=>b.cells[2].textContent.localeCompare(a.cells[2].textContent));rows.forEach(r=>register.tBodies[0].append(r));
   const history=rows.find(r=>r.cells[0].textContent==='NQ-2005-03');if(history){const button=document.createElement('button');button.type='button';button.className='era-tender-link';button.dataset.serviceBid='';button.textContent=history.cells[1].textContent;history.cells[1].replaceChildren(button);}
   const procurement=document.createElement('section');procurement.className='era-procurement-list';procurement.innerHTML='<h3 class="era-service-subtitle">物资采购公告</h3>'+cityList(CITY_COMPANY.filter(a=>a[1]==='招标采购'),cityCompanyRoute);article.append(procurement,old);
   const privateLinks=[...original.querySelectorAll('a[data-route="/company/staff"],a[data-route="/archive/doc/A-17"]')];
   if(privateLinks.length){const links=document.createElement('p');links.className='era-service-links';privateLinks.forEach(a=>links.append(a));serviceAppendix(root,'历史项目附存材料','下列资料另存于报社工作站，与公开招标公告分开保存。',links);}
  }
 }
 if(route==='/archive/reading-room'){
  const link=site.querySelector('a[data-route="/archive/case-closed"]'),appendix=root.querySelector('.period-recovery-appendix .period-appendix-body');
  if(link&&appendix){const p=document.createElement('p');p.className='era-service-links';p.append(link);appendix.append(p);}
 }
}
function bindServiceControls(root){
 root.querySelectorAll('[data-service-appendix]').forEach(b=>b.onclick=()=>{const target=root.querySelector('#'+b.dataset.serviceAppendix);const disclosure=b.closest('details');if(disclosure)disclosure.open=false;target?.scrollIntoView({block:'start',behavior:'instant'});});
 root.querySelectorAll('[data-service-bid]').forEach(b=>b.onclick=()=>{const record=root.querySelector('.era-tender-record');if(record){record.open=true;record.scrollIntoView({block:'start',behavior:'instant'});}});
}
