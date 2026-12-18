// V4.13 开发门禁：经典浏览器菜单、高清独立素材、证据与多端回归。运行：node verify.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = __dirname;
const data = fs.readFileSync(path.join(root, 'js/data.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css/style.css'), 'utf8');
const period=fs.readFileSync(path.join(root,'js/period.js'),'utf8');
const browserJs=fs.readFileSync(path.join(root,'js/browser.js'),'utf8');
const browserCss=fs.readFileSync(path.join(root,'css/browser.css'),'utf8');
const edition=fs.readFileSync(path.join(root,'js/edition.js'),'utf8');
const editionCss=fs.readFileSync(path.join(root,'css/edition.css'),'utf8');
const services=fs.readFileSync(path.join(root,'js/services.js'),'utf8');
const servicesCss=fs.readFileSync(path.join(root,'css/services.css'),'utf8');
const periodCss=fs.readFileSync(path.join(root,'css/period.css'),'utf8');
const ctx = { console, document:{addEventListener(){}} };
vm.createContext(ctx);
vm.runInContext(data + period + ';globalThis.__D={PAGES,HIDDEN,INFO_LABELS,INFO_SOURCES,LIFE_THREADS,LIFE_BLOG,CITY_NEWS,CITY_COMPANY,CITY_ARCHIVE,CITY_BUS_LINES,LIFE_PROFILES,lifeTime,HORROR_EVENTS,CITY_PUBLIC_SEARCH,PERIOD_SOURCES,BLOG_CLOCKS};', ctx);
const { PAGES, HIDDEN, INFO_LABELS, INFO_SOURCES, LIFE_THREADS, LIFE_BLOG, CITY_NEWS, CITY_COMPANY, CITY_ARCHIVE, LIFE_PROFILES, lifeTime } = ctx.__D;
const pages = { ...PAGES, ...HIDDEN };
const routes = Object.keys(pages);
const allInfo = Object.keys(INFO_LABELS);
const states = [
  { info: [], flags: {}, ending: null, settings: {} },
  { info: allInfo, flags: { redacted: true, read_witness_request: true }, ending: 'truth', settings: {} }
];
const renderErrors = [];
const clueRoutes = {};
Object.entries(pages).forEach(([route, page]) => {
  states.forEach((state, index) => {
    try {
      const output = page.render(state);
      if (typeof output !== 'string' || output.trim().length < 20) renderErrors.push(route + ': empty state ' + index);
      if (index === 1) [...output.matchAll(/data-info="([^"]+)"/g)].forEach(m => {
        if (!clueRoutes[m[1]]) clueRoutes[m[1]] = new Set();
        clueRoutes[m[1]].add(route);
      });
    } catch (e) { renderErrors.push(route + ' state ' + index + ': ' + e.message); }
  });
});
const inlineW = (data.match(/max-width:\s*\d+px/g) || []).length;
const inlineF = (data.match(/font-size:\s*\d+px/g) || []).length;
const imgs = [...data.matchAll(/assets\/([\w.-]+\.jpg)/g)].map(m => m[1]);
const uniq = [...new Set(imgs)];
const missing = uniq.filter(f => !fs.existsSync(path.join(root, 'assets', f)));
const allAssetRefs=[...new Set([...((html+data+app+css+period+periodCss+browserCss+browserJs+edition+editionCss+services+servicesCss).matchAll(/assets\/([\w./-]+\.(?:webp|png|jpg|jpeg|svg|woff))/g))].map(m=>m[1]))];
const missingAllAssets=allAssetRefs.filter(f=>!fs.existsSync(path.join(root,'assets',f)) && !(f==='support-qr.png' && !html.includes('mingri-support-enabled')));
const counts = {};
imgs.forEach(f => { counts[f] = (counts[f] || 0) + 1; });
const links = [...data.matchAll(/L\('([^']+)'/g)].map(m => m[1]);
const missingLinks = [...new Set(links)].filter(r => !routes.includes(r));
const reuse = Object.entries(counts).filter(([, v]) => v > 2).map(([k, v]) => k + ':' + v);
const clueMarkup = [...data.matchAll(/\bI\('([^']+)'/g)].map(m => m[1]);
const unknownClues = clueMarkup.filter(id => !INFO_LABELS[id]);
const missingAcquisition = allInfo.filter(id => !clueMarkup.includes(id) && !app.includes("learn('" + id + "'"));
const missingSources = allInfo.filter(id => !INFO_SOURCES[id]);
const badSources = Object.entries(INFO_SOURCES).filter(([id, source]) =>
  !INFO_LABELS[id] || !Array.isArray(source) || !pages[source[0]]
).map(([id]) => id);
const sourceTargets = { employee_id: 3, page3: 3, pattern: 2, red_umbrella: 2 };
const insufficientSources = Object.entries(sourceTargets).filter(([id, n]) => !clueRoutes[id] || clueRoutes[id].size < n)
  .map(([id, n]) => id + ':' + (clueRoutes[id] ? clueRoutes[id].size : 0) + '/' + n);
const removedUi = /btn-clip|clip-list|drawer-save|state\.clips|剪报/.test(html + app + css);
const sites = ['portal', 'forum', 'blog', 'bus', 'company', 'archive'];
const missingFrames = sites.filter(site => !(css+periodCss).includes('.site-frame-' + site));
const banned = ['二十一年', '需要先', '你记得', '连续输错三次', '成立于 1988', '两张照片的重合',
  '2005-03-11 旧刊', '见报版', '次日见报', '安全离开沅川', '深入学习实践科学发展观'];
const bannedFound = banned.filter(x => (data + app).includes(x));
const searchStart = app.indexOf("} else if (action === 'search')");
const searchEnd = app.indexOf("} else if (action === 'sort')", searchStart);
const searchCode = app.slice(searchStart, searchEnd);
const searchLinks = [...searchCode.matchAll(/\badd\('([^']+)'/g)].map(m => m[1]);
const searchScopeErrors = searchLinks.filter(r => !r.startsWith('/portal'));
const logicErrors = [];
if(!html.includes('js/edition.js')||!html.includes('css/edition.css')||!app.includes('applyEditionDetail(tpl, route, page, state)'))logicErrors.push('edition presentation not loaded');
const route17=PAGES['/bus/line/17'].render(states[0]);
if(route17.includes('05:30—22:50')||!route17.includes('05:30—22:08')||!route17.includes('22:38')||!route17.includes('23:08'))logicErrors.push('route 17 regular service overlaps its named penultimate departure');
if(!ctx.__D.PERIOD_SOURCES['/bus/lost-ledger']||!ctx.__D.PERIOD_SOURCES['/portal/news/4'])logicErrors.push('unpublished or compiled material shown as public site');
if(!HIDDEN['/admin/work/list'].render(states[0]).includes('cms-filter'))logicErrors.push('CMS document filter missing');
for(const id of [28,44]){
 const thread=LIFE_THREADS.find(t=>t[0]===id),route='/forum/topic/'+id;
 const first=PAGES[route].render(states[0]),second=PAGES[route+'/page/2']?.render(states[0])||'';
 const floors=[...(first+second).matchAll(/data-floor="(\d+)"/g)].map(m=>Number(m[1]));
 if(floors.length!==thread[6].length+1||floors.some((n,i)=>n!==i+1))logicErrors.push('long-thread floor sequence or content lost '+id);
 if(!first.includes(route+'/page/2')||!second.includes('data-floor="21"'))logicErrors.push('long-thread pagination not reachable '+id);
 for(const reply of [[thread[3],thread[5]],...thread[6]])if(!(first+second).includes(reply[1]))logicErrors.push('long-thread reply omitted '+id);
}
if(!html.includes('css/print.css')||!fs.existsSync(path.join(root,'css/print.css')))logicErrors.push('print layout not loaded');
const legacyPending=HIDDEN['/admin/pending'].render({...states[0],info:['victim_name','page3','pattern'],flags:{cmsRole:'editor'},seenRoutes:[],sources:{page3:[{route:'/archive/interview-full'}]}});
if(!legacyPending.includes('4/4')||!legacyPending.includes('data-action="cms-resume"')||legacyPending.includes('>重新登录</button>'))logicErrors.push('editor resume or legacy material-read status regressed');
if(!PAGES['/forum/recover'].render(states[0]).includes('2026 · 只读查询'))logicErrors.push('offline lookup not distinguished from original forum permission');
const denied460=PAGES['/403'].render({...states[0],route:'/archive/2005-03-11',flags:{visitTrail:['/archive/recovered']},seenRoutes:['/archive/recovered']});
if(!denied460.includes('data-route="/archive/recovered"'))logicErrors.push('denied material has no collection return');
const proof457=HIDDEN['/last-edition'].render({...states[1],ending:null});
if(!proof457.includes('2026 年恢复者附记')||!proof457.includes('实名附录：赵敏')||!proof457.includes('家属改称“赵某”'))logicErrors.push('manuscript provenance or edition identity missing');
if(app.includes("identities:key==='truth'&&has('zhaomin')")||!app.includes("identities:key==='truth'"))logicErrors.push('original publication identity flag disagrees with proof');
if(!app.includes("!state.seenRoutes.includes('/forum/recover?NQ-1107')"))logicErrors.push('recovery hint gate regressed');

if (HIDDEN['/company/staff'].requires.includes('red_umbrella')) logicErrors.push('staff still unlocked by umbrella');
if (!(HIDDEN['/blog/post/0311'].requires.includes('thread_real') || HIDDEN['/blog/post/0311'].requiresAny.includes('thread_real'))) logicErrors.push('draft not tied to restored thread');
if (!app.includes("const required = ['original', 'victim_name', 'page3', 'pattern']")) logicErrors.push('core evidence gate missing');
if (!app.includes("if (!materialRead('interview'))")) logicErrors.push('full witness interview is not part of the signing gate');
if (!app.includes("const coreReady = ['victim_name', 'page3', 'pattern'].every(has) && materialRead('interview')")) logicErrors.push('CMS pending gate does not include the full witness interview');
if (!app.includes('read_witness_request')) logicErrors.push('witness request gate missing');
if (!app.includes('sources: state.sources')) logicErrors.push('multi-source save missing');
if (/data-action="sign"/.test(HIDDEN['/admin/honeypot'].render(states[0]))) logicErrors.push('default admin can sign');
const maintenanceLast = HIDDEN['/last-edition'].render({ ...states[1], flags: { ...states[1].flags, honeypot: true } });
if (/data-action="sign"/.test(maintenanceLast) || !app.includes('if (state.flags.honeypot)')) logicErrors.push('maintenance read-only gate bypass');
if (!app.includes('state.flags.honeypot = false;')) logicErrors.push('editor login does not clear maintenance mode');
if ((data + app).includes('赵敏改称“赵某”') || (data + app).includes('赵敏写作“赵某”')) logicErrors.push('witness public copy exposes real name');
if (!data.includes('家属改称“赵某”') || !app.includes('capturePublication(version)') || !app.includes('publicationVersion:1,publication,availableVersions')) logicErrors.push('anonymized proof or signed publication snapshot missing');
if (!PAGES['/portal/archive'].title.includes('2005-03-12')) logicErrors.push('old edition date regressed');
if (!html.includes('start-version\">v4.65</span>')) logicErrors.push('visible version label not updated');
if (!app.includes("let reviewTab='compare'") || !app.includes("reviewTab='compare';reviewItemId=''")) logicErrors.push('free material comparison not the default');
if (/\.site-frame-forum \.forum-head[^{}]*\{[^{}]*city_river_mast\.webp/.test(css+periodCss)) logicErrors.push('forum masthead still shares portal panorama');
if (!html.includes('id=\"browser-menubar\"') || !html.includes('id=\"browser-tools-menu\"')) logicErrors.push('classic browser menu or Tools menu missing');
if (!html.includes('id=\"btn-home\"')) logicErrors.push('browser home button missing');
if (!html.includes('id="mobile-back"') || !app.includes("$('#mobile-back')?.addEventListener")) logicErrors.push('mobile back missing');
if (html.indexOf('id="bookmarks-menu"')<html.indexOf('id="tabbar"')) logicErrors.push('favorites still inside collapsible menu');
if (!app.includes('searches: state.searches') || !app.includes('state.searches = {};')) logicErrors.push('search save/reset missing');
if (!(css+periodCss).includes('city_river_mast.webp') || !fs.existsSync(path.join(root,'assets','life2009','city_river_mast.webp'))) logicErrors.push('independent high-resolution city mast asset missing');
if (html.includes('id=\"btn-records\"') && /id=\"btn-records\"[^>]*class=\"tb-btn/.test(html)) logicErrors.push('interview notebook still occupies permanent browser toolbar');
if (!PAGES['/portal/obituaries'].render(states[0]).includes('网站发布')) logicErrors.push('unprinted obituary described as print');
// V4.3/4.4 regression gates: ordinary forum history, cross-site chronology, and player-owned editorial audit.
const uniqueError = ids => ids.length - new Set(ids).size;
const worldErrors = [];
const {HORROR_EVENTS,CITY_PUBLIC_SEARCH}=ctx.__D;
if(Object.keys(HORROR_EVENTS).length!==6||Object.values(HORROR_EVENTS).some(e=>!pages[e.route]))worldErrors.push('horror event source route missing');
if(CITY_PUBLIC_SEARCH.portal('/portal/obituaries/preview'))worldErrors.push('recovery preview leaked into 2009 public search');
if(!app.includes('if(accessible)attachHorrorEvent(r,viewport)')||!app.includes('if(state.ending||state.flags.honeypot)return;'))worldErrors.push('horror event permission gate missing');
if(!PAGES['/portal'].render(states[0]).includes('/portal/obituaries/preview')||!PAGES['/portal/obituaries/preview'].render(states[0]).includes('死亡日期'))worldErrors.push('opening hook unavailable');
// V4.47: distinguish the historical archive, modern evidence and local queue outcome.
const opening447=PAGES['/portal/obituaries/preview'].render(states[0]);
if(!opening447.includes('2026-11-07 18:20')||!opening447.includes('今日下午')||!opening447.includes('模板编号仍为 08'))worldErrors.push('contemporary obituary evidence missing');
if(!PAGES['/blog/post/lastword'].render(states[0]).includes('名字是我')||!PAGES['/archive/audio-transcript'].render(states[0]).includes('2009-11-07 16:42'))worldErrors.push('historical obituary corroboration missing');
const inspection447=HIDDEN['/archive/doc/A-17'].render(states[1]);
if(!inspection447.includes('2005-03-12 事故情况补录')||!inspection447.includes('2009-11-08 归档补记'))worldErrors.push('inspection source chronology missing');
// V4.48: distinct archive receipts, newspaper copy provenance and independent bus dates.
const archive448=PAGES['/archive/report-full'].render(states[0]);
const property448=HIDDEN['/archive/evidence-list'].render(states[1]);
if(!archive448.includes('复印缺页说明')||!archive448.includes('复印旧调阅登记')||!archive448.includes('两次均未复制馆藏第 3 页')||!property448.includes('2009-10-30 由林秋从报社留存的报告副本复印')||!inspection447.includes('馆藏原卷该页仍缺'))worldErrors.push('A-17 copy provenance inconsistent');
const dispatch448=PAGES['/bus/dispatch'].render(states[0]), lost448=PAGES['/bus/lost'].render(states[0]);
for(const [night,next] of [['2006-03-11','2006-03-12'],['2007-08-02','2007-08-03'],['2008-12-19','2008-12-20']]){
 if(!dispatch448.includes(night)||!lost448.includes(next)||!app.includes(`date: '${next}', status: '无人认领'`))worldErrors.push('bus log/property dates mismatch '+night);
}
if(!app.includes('2006-03-11　2007-08-02　2008-12-19')||!app.includes('不能据此认定三人的身份或下落'))worldErrors.push('E04 date fragments or evidence boundary missing');

for(const [ending,text] of Object.entries({truth:'无后续待签任务',witness:'历史编辑栏显示林秋',complicity:'本次值班编辑（你）',silence:'仍留在本地缓存'})){
 const st={...states[1],ending};
 if(!PAGES['/portal/obituaries/preview'].render(st).includes(text)||!HIDDEN['/portal/epilogue/edition'].render(st).includes(text))worldErrors.push('obituary queue outcome mismatch '+ending);
}

if(!app.includes('warning-horror')||!app.includes('set-horror')||!css.includes('.horror-standard .v424-horror-image'))worldErrors.push('horror image preference missing');
if(!app.includes('function startHorror(')||!app.includes('function stopHorror(')||!app.includes('horrorPlayed')||!css.includes('.v426-attack'))worldErrors.push('interruption engine missing');
if(!app.includes('RECOVERY_ALL')||!app.includes('recoveryPair')||!app.includes('last-bus.webp')||!app.includes('eye-cache.webp')||!fs.existsSync(path.join(root,'assets/horror/last-bus.webp'))||!fs.existsSync(path.join(root,'assets/horror/eye-cache.webp')))worldErrors.push('recovery comparison or horror assets missing');
if(!app.includes('press-cache.webp')||!app.includes('function recoveryMedia(')||!css.includes('.v437-press-photo')||!fs.existsSync(path.join(root,'assets/horror/press-cache.webp')))worldErrors.push('independent print attachment missing');
if(!app.includes('const RECOVERY_INDEX=')||!app.includes('function readNightDesk(')||!css.includes('.v438-file-entry')||!fs.existsSync(path.join(root,'assets/horror/night-desk.webp')))worldErrors.push('night desk cache or cross-reference missing');
if(!app.includes('function openRecoveryWorksheet(')||!app.includes('recoveryWorksheet')||!app.includes('sign-cache')||!css.includes('.v436-compare'))worldErrors.push('independent recovery worksheet or deferred signing entry missing');
if(data.includes('BBS.YUANCHUAN.CN')||!data.includes('BBS.YUANCHENG.CN'))worldErrors.push('forum domain mismatch');
if(PAGES['/bus'].title.includes('17 路')||PAGES['/bus'].title.includes('17路'))worldErrors.push('bus homepage still titled route 17');
if(!app.includes('COPY_LIMIT=24000')||!app.includes('pageCopyLengths:state.pageCopyLengths')||!app.includes('function matchingReadPages(')||!app.includes('review-site-filter'))worldErrors.push('comparison copy integrity or filtering missing');
if (uniqueError(LIFE_THREADS.map(t=>t[0]))) worldErrors.push('duplicate forum topic IDs');
if (uniqueError(LIFE_BLOG.map(t=>t[0]))) worldErrors.push('duplicate blog post IDs');
for (const i of [61,62,63,64]) if(!PAGES['/forum/topic/'+i])worldErrors.push('new forum topic '+i+' missing');
for (const i of [18,19]) if(!PAGES['/blog/post/life-'+i])worldErrors.push('new diary '+i+' missing');
for (const r of ['/portal/local/31','/portal/local/32','/portal/local/33','/company/item/21','/archive/catalog/C-2009-27']) if(!PAGES[r])worldErrors.push('cross-site record '+r+' missing');
for (const t of LIFE_THREADS) if(t[2]>'2009-11-07')worldErrors.push('post created after snapshot: '+t[0]);
for (const b of LIFE_BLOG) if(b[1]>'2009-11-07')worldErrors.push('blog dated after snapshot: '+b[0]);
for (const n of [...CITY_NEWS,...CITY_COMPANY]) if(n[0]>'2009-11-07')worldErrors.push('public item dated after snapshot: '+n[0]);
if(!app.includes('audit: state.audit')||!app.includes('state.audit = {};')||!app.includes('openReviewDesk'))worldErrors.push('fact-check data or UI missing');
if(!app.includes('accessible = missing.length === 0 && (!missingAlternative||matchedLookup);')||!app.includes("if (!accessible) { page = PAGES['/403']; accessible = false; }"))worldErrors.push('recovered route accessibility regression');
for(const [route,page] of Object.entries(HIDDEN)){if(page.requiresAny&&(!page.requiresAny.length||page.requiresAny.some(id=>!INFO_LABELS[id])))worldErrors.push('invalid alternative access condition '+route);}
if(!HIDDEN['/archive/case-closed'].requiresAny.includes('pattern')||!HIDDEN['/archive/2005-03-11'].requiresAny.includes('page3'))worldErrors.push('alternative archive access routes missing');
if(!HIDDEN['/company/pour-log'].requires.includes('victim_name')||!HIDDEN['/company/pour-log'].requires.includes('date_real'))worldErrors.push('restricted company log gate weakened unexpectedly');
const canReadHidden=(page,ids)=>{const missing=(page.requires||[]).some(id=>!ids.includes(id));const any=page.requiresAny||[];return !missing&&(!any.length||any.some(id=>ids.includes(id)));};
if(canReadHidden(HIDDEN['/archive/case-closed'],[])||!canReadHidden(HIDDEN['/archive/case-closed'],['pattern'])||!canReadHidden(HIDDEN['/archive/case-closed'],['victim_name']))worldErrors.push('archive case no longer supports alternative discovery paths');
if(canReadHidden(HIDDEN['/company/pour-log'],['victim_name'])||!canReadHidden(HIDDEN['/company/pour-log'],['victim_name','date_real']))worldErrors.push('restricted pour log access conditions regressed');
for(const [route,page] of Object.entries(HIDDEN)){const any=page.requiresAny||[];if(any.length){if(canReadHidden(page,[]))worldErrors.push('alternative page opens without any supporting record '+route);for(const id of any)if(!canReadHidden(page,[...(page.requires||[]),id]))worldErrors.push('alternative route not accepted '+route+'/'+id);}}
if(/有资格调阅|掌握能证明自己有权查看/.test(PAGES['/403'].render(states[0])))worldErrors.push('403 page still frames archive access as a puzzle gate');
if(!css.includes('.audit-card')||!css.includes('.v43-bbs-related'))worldErrors.push('editorial or cross-site styles missing');
// V4.6: forum lists must render empty and long threads, all avatar files must exist, and no post is dated beyond the snapshot.
for (const t of LIFE_THREADS) {
  let last='';
  for(let i=0;i<=t[6].length;i++) {
    const stamp=lifeTime(t,i);
    if(!stamp||stamp<=last||stamp>'2009-11-07 23:40')worldErrors.push('forum timestamp '+t[0]+'/'+i);
    last=stamp;
  }
}
if(!LIFE_THREADS.some(t=>t[6].length===0)||!LIFE_THREADS.some(t=>t[6].length>=30))worldErrors.push('forum activity variety missing');
for(let i=0;i<Object.keys(LIFE_PROFILES).length;i++)if(!fs.existsSync(path.join(root,'assets','avatars','member-'+i+'.svg')))worldErrors.push('avatar '+i+' missing');
if(!fs.existsSync(path.join(root,'assets','blog-leaves.svg')))worldErrors.push('blog header missing');
// V4.7: validate working-desk source routes, relation groups and chronology metadata.
try {
  const readConst=(start,end)=>app.slice(app.indexOf(start),app.indexOf(end,app.indexOf(start)));
  const reviewCtx={};vm.createContext(reviewCtx);
  vm.runInContext(readConst('  const REVIEW_MATERIALS = [','  const materialById=')+';globalThis.d={REVIEW_MATERIALS,REVIEW_PROMPTS,REVIEW_EVENTS};',reviewCtx);
  const {REVIEW_MATERIALS,REVIEW_PROMPTS,REVIEW_EVENTS}=reviewCtx.d;
  if(REVIEW_EVENTS.some(e=>!e.dateKind||!['event','record','claim'].includes(e.dateBasis)))worldErrors.push('timeline date basis metadata missing');
  if(REVIEW_EVENTS.find(e=>e.id==='foundation')?.dateBasis!=='claim')worldErrors.push('group-stated foundation date lost its source-claim classification');
  if(!REVIEW_MATERIALS.some(m=>m[0]==='interview'&&m[1]==='/archive/interview-full'))worldErrors.push('full witness interview is not citable');
  if(!REVIEW_PROMPTS.some(p=>p.id==='pour_vehicle_time')||!REVIEW_PROMPTS.some(p=>p.id==='pour_duration'))worldErrors.push('existing pour-log discrepancies are not reviewable');
  if(!REVIEW_MATERIALS.find(m=>m[0]==='obituary')?.[4]?.includes('不属于 2009-11-07 首页快照'))worldErrors.push('post-snapshot obituary provenance missing');
  const materialIds=REVIEW_MATERIALS.map(m=>m[0]);
  if(uniqueError(materialIds)||uniqueError(REVIEW_PROMPTS.map(p=>p.id))||uniqueError(REVIEW_EVENTS.map(e=>e.id)))worldErrors.push('duplicate investigation metadata');
  for(const m of REVIEW_MATERIALS)if(!pages[m[1]]||!m[2]||!m[3])worldErrors.push('invalid investigation material '+m[0]);
  for(const p of REVIEW_PROMPTS)if(!['publish','uncertain','reject'].includes(p.answer)||p.groups.some(g=>!g.length||g.some(id=>!materialIds.includes(id)))||!Array.isArray(p.unlockGroups)||p.unlockGroups.some(g=>!g.length||g.some(id=>!materialIds.includes(id))))worldErrors.push('invalid judgment or discovery groups '+p.id);
  for(const e of REVIEW_EVENTS)if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||e.sources.some(id=>!materialIds.includes(id)))worldErrors.push('invalid chronology '+e.id);
  if(!app.includes('review:investigationSnapshot()')||!app.includes('state.timeline = [];')||!app.includes('state.relations=[];'))worldErrors.push('investigation persistence/reset missing');
  if(!app.includes('不同性质的日期未参与准确率比较')||!app.includes('dateBasis!==items[j].dateBasis'))worldErrors.push('timeline mixes event and record dates');
  // Exercise the real progressive-discovery helper against an empty save and staged reading history.
  const helperStart=app.indexOf('  const materialById=');
  const helperEnd=app.indexOf('  function reportHtml',helperStart);
  reviewCtx.state={seenRoutes:[],sources:{},audit:{},timeline:[]};
  vm.runInContext(app.slice(helperStart,helperEnd)+';globalThis.__review={availableReviewPrompts,reviewSubmitted,investigationSnapshot,timelineStats,reviewAssessment};',reviewCtx);
  const available=()=>Array.from(reviewCtx.__review.availableReviewPrompts()).map(p=>p.id);
  if(available().length!==0)worldErrors.push('review questions visible before reading any source');
  reviewCtx.state.seenRoutes=['/archive/2005-03-11'];
  if(available().includes('accident_date'))worldErrors.push('accident date prompt unlocked after only one source group');
  reviewCtx.state.seenRoutes.push('/company/projects');
  if(available().join(',')!=='accident_date')worldErrors.push('independent accident/project sources did not unlock only the related prompt');
  reviewCtx.state.seenRoutes.push('/portal/obituaries/linqiu');
  if(available().includes('editor_death'))worldErrors.push('editor death prompt unlocked before reading the private draft');
  reviewCtx.state.seenRoutes.push('/blog/post/0311');
  if(!available().includes('editor_death'))worldErrors.push('editor death prompt did not unlock after obituary and draft');
  const stagedAvailableCount=available().length;
  const stagedSnapshot=reviewCtx.__review.investigationSnapshot();
  if(stagedSnapshot.version!==2||stagedSnapshot.total!==2||stagedSnapshot.outcomes.length!==2)worldErrors.push('signed investigation snapshot includes undiscovered questions');
  reviewCtx.state.seenRoutes.push('/company/pour-log');
  if(available().includes('pour_vehicle_time')||available().includes('pour_duration'))worldErrors.push('pour discrepancy prompts unlocked after only one source');
  reviewCtx.state.seenRoutes.push('/archive/dossier-2005');
  if(!available().includes('pour_vehicle_time'))worldErrors.push('C-033 timestamp comparison did not unlock after both sources');
  reviewCtx.state.seenRoutes.push('/archive/interview-full');
  if(!available().includes('pour_duration'))worldErrors.push('pour duration comparison did not unlock after interview and log');
  // Dates of events and dates of records must not be scored against one another.
  reviewCtx.state.seenRoutes=REVIEW_MATERIALS.map(m=>m[1]);
  const vehiclePrompt=REVIEW_PROMPTS.find(p=>p.id==='pour_vehicle_time');
  const durationPrompt=REVIEW_PROMPTS.find(p=>p.id==='pour_duration');
  if(reviewCtx.__review.reviewAssessment(vehiclePrompt,{verdict:'uncertain',refs:['pour','dossier']})!=='supported')worldErrors.push('C-033 source discrepancy assessment failed');
  if(reviewCtx.__review.reviewAssessment(durationPrompt,{verdict:'reject',refs:['interview','pour']})!=='supported')worldErrors.push('pour duration evidence assessment failed');
  if(reviewCtx.__review.reviewAssessment(durationPrompt,{verdict:'reject',refs:['pour']})!=='sources')worldErrors.push('pour duration accepted without both source groups');
  reviewCtx.state.timeline=REVIEW_EVENTS.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(e=>e.id);
  const orderedStats=reviewCtx.__review.timelineStats();
  if(orderedStats.comparisons!==13||orderedStats.excludedPairs!==23||orderedStats.correct!==13||!orderedStats.complete)worldErrors.push('same-basis timeline comparison failed');
  reviewCtx.state.timeline=REVIEW_EVENTS.slice().reverse().map(e=>e.id);
  const reversedStats=reviewCtx.__review.timelineStats();
  if(reversedStats.comparisons!==13||reversedStats.excludedPairs!==23||reversedStats.correct!==0||reversedStats.complete)worldErrors.push('reversed same-basis timeline was not detected');
  const reportStart=app.indexOf('  function reportHtml');
  const reportEnd=app.indexOf('  function reviewOptions',reportStart);
  vm.runInContext(app.slice(reportStart,reportEnd)+';globalThis.__report=reportHtml;',reviewCtx);
  const privateReport=reviewCtx.__report({version:2,outcomes:[{id:'accident_date',status:'supported'}],timeline:{placed:0,comparisons:0,correct:0,complete:false,order:[]},supported:1,total:1});
  if(privateReport.includes('林秋的死因')||privateReport.includes('失踪者的命运'))worldErrors.push('post-sign report leaks undiscovered questions');
  const legacyOrder=REVIEW_EVENTS.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(e=>e.id);
  const legacyReport=reviewCtx.__report({version:2,outcomes:[],timeline:{placed:9,comparisons:36,correct:36,complete:true,order:legacyOrder}});
  if(!legacyReport.includes('13 / 13 对正确')||!legacyReport.includes('23 对不同性质的日期未参与准确率比较'))worldErrors.push('legacy V4.10 timeline was not recalculated with date-basis rules');
  const deskCode=app.slice(app.indexOf('  function openReviewDesk'),app.indexOf('  function renderRecords'));
  if(!deskCode.includes('availableReviewPrompts()')||/REVIEW_PROMPTS\.map\(/.test(deskCode))worldErrors.push('workbench still renders the full preset checklist');
  if(!app.includes('version:2,outcomes')||!app.includes('report.outcomes.filter'))worldErrors.push('signed review report does not freeze only discovered prompts');
  if(app.includes('reviewSubmitted()} / ${REVIEW_PROMPTS.length}'))worldErrors.push('fixed prompt total still leaks in UI');
  if(!app.includes('function freeOptions(')||!app.includes('if(accessible)captureReadPage(r,viewport)')||!app.includes('function ownEventRows(')||!app.includes('personalEvents:(state.customEvents||[])')||!app.includes('state.customEvents=[];state.pageCopies={}'))worldErrors.push('open comparison or personal timeline lifecycle missing');
  console.log('V4.48 browser shell and independent media checks active');
  console.log('V4.48 discovery and chronology regression gate',stagedAvailableCount,'visible after staged reads; date-basis comparisons active');
  console.log('Investigation system',REVIEW_MATERIALS.length,'citable pages',REVIEW_PROMPTS.length,'progressive judgments',REVIEW_EVENTS.length,'chronology events');
} catch(e) {worldErrors.push('investigation metadata '+e.message);}
console.log('V4.5/4.6',LIFE_THREADS.length,'forum topics',LIFE_BLOG.length,'blog posts',CITY_NEWS.length,'news',CITY_COMPANY.length,'company records','| world errors',worldErrors.length);
console.log('routes', routes.length, 'hidden', Object.keys(HIDDEN).length, '| states', states.length, '| render errors', renderErrors.length);
console.log('inline max-width', inlineW, '| inline font px', inlineF);
console.log('images', uniq.length, '| missing', missing.length, '| all referenced assets',allAssetRefs.length,'| missing assets',missingAllAssets.length, '| links', new Set(links).size, '| missing links', missingLinks.length);
console.log('records', allInfo.length, '| acquisition missing', missingAcquisition.length, '| source errors', missingSources.length + badSources.length);
console.log('multi-source targets', Object.keys(sourceTargets).length, '| insufficient', insufficientSources.length ? insufficientSources.join(', ') : 'none');
if(!html.includes('js/browser.js')||!html.includes('css/browser.css')||!app.includes('mountBrowser()')||!periodCss.includes('period-song.woff')||!periodCss.includes('period-ui.woff'))worldErrors.push('period typography or browser assets not connected');
// V4.52: origin, public diary filtering and conversation chronology.
for(const route of Object.keys(ctx.__D.PERIOD_SOURCES))if(!pages[route])worldErrors.push('unknown recovered document '+route);
for(const route of ['/blog/post/lastword','/blog/post/typo','/blog/post/typesetting','/blog/post/mother','/blog/post/march','/blog/post/notebook']){
 if(CITY_PUBLIC_SEARCH.blog(route))worldErrors.push('unpublished material in public blog search '+route);
 if(PAGES['/blog'].render(states[0]).includes('data-route="'+route+'"'))worldErrors.push('draft leaked into public diary list '+route);
}
for(const entry of LIFE_BLOG){
 const clock=ctx.__D.BLOG_CLOCKS[entry[0]];
 if(!clock||clock.length!==entry[5].length+1)worldErrors.push('blog clock/comment count mismatch '+entry[0]);
 if(clock&&clock.some((date,i)=>date>'2009-11-07 23:59'||(i&&date<clock[i-1])))worldErrors.push('blog conversation time reversed '+entry[0]);
}
const postTimes=[...PAGES['/forum/thread/1'].render(states[0]).matchAll(/<span>(2009-11-07 \d{2}:\d{2})<\/span>/g)].map(m=>m[1]);
if(postTimes.some((date,i)=>i&&date<postTimes[i-1]))worldErrors.push('main thread floor time reversed');
if(!PAGES['/blog/page/5'])worldErrors.push('old blog page permalink lost');
if(!html.includes('js/period.js')||!html.includes('css/period.css'))worldErrors.push('period assets not referenced');
// Public stop queries use raw source renderings, before presentation is composed.
try{
 new vm.Script(services);
 if(!html.includes('js/services.js')||!html.includes('css/services.css')||!app.includes('applyServiceDetail(tpl, route, page)')||!app.includes('bindServiceControls(viewport)'))worldErrors.push('public service presentation not connected');
 for(const line of ctx.__D.CITY_BUS_LINES){
  const route='/bus/line/'+line[0],source=PAGES[route]?.render(states[0])||'';
  for(const stop of line[6].split('|'))if(!source.includes(stop))worldErrors.push('stop missing from searchable source '+route+' '+stop);
 }
}catch(e){worldErrors.push('public service module '+e.message);}
console.log('V4.52 source/readability checks',Object.keys(ctx.__D.PERIOD_SOURCES).length,'recovered documents');
console.log('search results', searchLinks.length, '| outside newspaper', searchScopeErrors.length);
console.log('site frames', sites.length - missingFrames.length + '/' + sites.length, '| removed UI found', removedUi);
console.log('content/logic regressions', bannedFound.length + logicErrors.length);
console.log('reuse >2', reuse.length ? reuse.join(', ') : 'none');
if (renderErrors.length) console.log(renderErrors.join('\n'));
if (bannedFound.length) console.log('banned:', bannedFound.join(', '));
if (logicErrors.length) console.log(logicErrors.join('\n'));
if (worldErrors.length) console.log(worldErrors.join('\n'));
const fail = inlineW || inlineF || missing.length || missingAllAssets.length || missingLinks.length || renderErrors.length ||
  missingSources.length || badSources.length || missingAcquisition.length || unknownClues.length || removedUi ||
  missingFrames.length || insufficientSources.length || searchScopeErrors.length || bannedFound.length || logicErrors.length || worldErrors.length;
console.log(fail ? 'FAIL' : 'PASS');
process.exitCode = fail ? 1 : 0;
