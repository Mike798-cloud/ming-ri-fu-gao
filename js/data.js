


const L = (route, text, cls = '') => `<a href="#" class="navlink ${cls}" data-route="${route}">${text}</a>`;
const I = (id, text) => `<span class="info" role="button" tabindex="0" data-info="${id}">${text}</span>`;

const INFO_LABELS = {
  date_real: '2005-03-11（末班车停运日）',
  date_fake: '2005-03-18（集团标示的奠基日）',
  thread_real: 'NQ-1107（林秋删除帖编号）',
  thread_fake: 'NQ-1108（论坛回帖编号）',
  employee_id: '0311（赵国强工号）',
  admin_user: '郑维（zhengwei）',
  bus_time: '23:40（末班车）',
  victim_name: '赵国强（3·11事故死者）',
  page3: '第 3 页（消防验收记录）',
  red_umbrella: '红雨伞（附片与 L.Q. 背注）',
  zhaomin: '赵敏（论坛旧 ID）',
  pattern: '三个失踪夜（2006-03-11 / 2007-08-02 / 2008-12-19）',
  pour_log: '浇筑记录（22:40 停机后重启）',
  personnel: '人员登记（3 号楼夜班 11 人）',
  original: '最后一版原稿（待签）',
  fake_depression: '更正称“林秋有抑郁症”',
  fake_fire: '“夜间消防演练”（集团说法）',
  fake_rectify: '消防整改“完成”（2005-03-13）',
  eight_years: '赵敏寻人至 2026 年'
};

const INFO_SOURCES = {
  date_real: ['/bus', '17 路末班车与停运记录'],
  date_fake: ['/company/projects', '南桥花园一期项目大事记'],
  thread_real: ['/forum', '南桥站版面 · 林秋已删除主题'],
  thread_fake: ['/forum/thread/1', '南桥站到底怎么了？'],
  employee_id: ['/company/staff', '2005 年 3 月员工工资表'],
  admin_user: ['/portal/obituaries', '林秋同志讣告'],
  bus_time: ['/bus', '17 路末班车时刻表'],
  victim_name: ['/archive/2005-03-11', '2005-03-11 事故调查报告'],
  page3: ['/archive/2005-03-11', '事故调查报告 · 第 3 页'],
  red_umbrella: ['/company/gallery/2005', '归档相册 · 红伞附片与文字背注'],
  zhaomin: ['/blog/guestbook', '夜班编辑室 · 留言本'],
  pattern: ['/archive/missing', 'B-09 · 三个失踪夜'],
  pour_log: ['/company/pour-log', '3 号楼浇筑原始记录'],
  personnel: ['/archive/personnel', '案卷 B-10 · 人员登记'],
  original: ['/admin', '晚报 CMS · 最后一版'],
  fake_depression: ['/portal/obituaries', '林秋同志讣告 · 更正'],
  fake_fire: ['/company/statement', '集团声明'],
  fake_rectify: ['/company/safety', '3 号楼消防整改回执'],
  eight_years: ['/archive/zhaoguoxiang', '赵国强寻人记录']
};

const SITE_MAP = {
  '/portal': { name: '沅川晚报', url: 'www.yuancheng-evening.com', site: 'portal' },
  '/forum': { name: '沅川论坛', url: 'bbs.yuancheng.cn', site: 'forum' },
  '/blog': { name: '夜班编辑室', url: 'blog.yuancheng.cn/linqiu', site: 'blog' },
  '/bus': { name: '南桥公交', url: 'www.nanqiao-bus.com', site: 'bus' },
  '/company': { name: '南桥建设集团', url: 'www.nanqiao-construction.com', site: 'company' },
  '/archive': { name: '市城建档案馆', url: 'archive.yuancheng.gov.cn', site: 'archive' },
  '/admin': { name: '晚报 CMS', url: 'www.yuancheng-evening.com/admin', site: 'admin' },
  '/last-edition': { name: '最后一版', url: 'www.yuancheng-evening.com/last-edition', site: 'last' }
};

const PAGES = {};
const HIDDEN = {};

 
PAGES['/portal'] = {
  site: 'portal', title: '沅川晚报 · 今日 8 版',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast">
      <div class="portal-logo">沅川晚报<small>YUANCHUAN EVENING NEWS · 今日 8 版</small></div>
      <div class="portal-date">2009 年 11 月 7 日 星期六<br>农历九月廿一 · 沅川市 18—24℃</div>
    </div>
    <div class="portal-marquee"><span>南桥花园一期年底交付　·　南桥建设集团获评“优秀城市建设者”　·　明日晴，23:40 后有雾　·　本报值班编辑：林秋</span></div>
    <div class="portal-grid">
      <div class="portal-col">
        <div class="col-head"><span>本地新闻</span><span>LOCAL</span></div>
        <ul class="news-list">
          <li>${L('/portal/news', '南桥老街最后一户签约，改造进入扫尾')}<span class="date">11-07 · 头版</span></li>
          <li>${L('/portal/news', '17 号商住楼完成“安全隐患排查”')}<span class="date">11-06 · 民生</span></li>
          <li>${L('/portal/news', '南桥站末班车时间调整，市民反映不便')}<span class="date">11-05 · 交通</span></li>
          <li>${L('/bus/line/17', '公交公司：17 路末班车仍为 23:40')}<span class="date">11-04 · 服务</span></li>
          <li>${L('/forum/thread/1', '论坛热帖：南桥站的末班车')}<span class="date">11-07 · 网闻</span></li>
          <li>${L('/portal/news/2', '17 号楼入户测量本周开始')}<span class="date">11-03 · 民生</span></li>
          <li>${L('/portal/oldtown', '南桥旧事：最后一班渡船')}<span class="date">11-02 · 副刊</span></li>
        </ul>
        <div class="col-head" style="margin-top:14px"><span>友情链接</span><span>LINKS</span></div>
        <div class="portal-box">
          ${L('/forum', '沅川论坛')}　${L('/blog', '夜班编辑室')}<br>
          ${L('/bus', '南桥公交')}　${L('/company', '南桥建设集团')}<br>
          ${L('/archive', '市城建档案馆')}　${L('/search', '回响搜索')}
        </div>
      </div>
      <div class="portal-col">
        <div class="headline">${L('/portal/news', '南桥片区改造进入扫尾阶段')}</div>
        <div class="scene-note">本报记者 郑维　记者 林秋　2009-11-07</div>
        <div class="portal-photo"><img src="assets/life2009/city_river_mast.webp" alt="沅川沿河新建住宅区"></div>
        <div class="portal-lead">
          <p>本报讯　南桥片区改造工程昨日进入扫尾阶段。南桥建设集团表示，南桥花园一期将于年内交付，老街 17 号商住楼已完成“安全隐患排查”，剩余住户将在月底前完成签约。</p>
          <p>在签约现场，集团董事长马国栋表示：“让城市更美好，是我们这一代建设者的责任。”据悉，南桥花园一期项目曾获“市优质工程”称号。</p>
          <p>本报提醒：南桥站末班 17 路为 23:40，夜间出行请注意安全。${I('bus_time', '23:40')} 后站台照明将减半。</p>
        </div>
        <div class="portal-ad"><b>南桥建设集团 · 致敬城市建设者</b><br>南桥花园一期 · 品质筑家 · 热线 8823-1107<br>${L('/company', '进入企业官网 →')}</div>
      </div>
      <div class="portal-col">
        <div class="col-head"><span>天气</span><span>WEATHER</span></div>
        <div class="weather"><div class="sun"></div><div><b>18—24℃</b><br><span class="scene-note">明日晴 · 南风 2 级</span></div></div>
        <div class="portal-box" style="margin-top:8px">${L('/portal/weather', '查看详细天气')}<br><span style="color:#6f6557">23:40 后有雾，能见度较低。</span></div>
        <div class="col-head" style="margin-top:14px"><span>分类广告</span><span>CLASSIFIEDS</span></div>
        <div class="portal-box">
          ${L('/portal/classifieds', '房屋出租 · 二手手机 · 疏通下水道')}<br>
          <span style="color:#6f6557">失物招领：红雨伞、雨鞋、公交卡。</span>
        </div>
        <div class="col-head" style="margin-top:14px"><span>讣告</span><span>OBITUARIES</span></div>
        <div class="portal-box">${L('/portal/obituaries', '林秋同志讣告')}<br><span style="color:#6f6557">明日讣告：郑维，男，71 岁。</span></div>
        <div class="col-head" style="margin-top:14px"><span>电视节目</span><span>TV</span></div>
        <div class="portal-box">${L('/portal/tv', '23:40 法治在线：南桥失踪案（重播）')}</div>
      </div>
    </div>
    <div class="portal-footer">
      <div>© 2009 沅川晚报社　值班编辑：林秋（2009-11-07 当班）<br>未经授权，不得转载。　${L('/admin', '本站管理')}　${L('/portal/archive', '旧刊')}　${L('/search', '搜索')}</div>
      <div class="badges"><span class="badge88">最佳浏览<br>1024×768</span><span class="badge88">本站已运行<br>3652 天</span><span class="badge88">沅川市<br>优秀网站</span></div>
      <div class="counter">本站访问量：000003</div>
    </div>
  </div>`
};

PAGES['/portal/news'] = {
  site: 'portal', title: '南桥片区改造进入扫尾阶段',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">沅川晚报<small>今日 8 版</small></div><div class="portal-date">2009 年 11 月 7 日 星期六</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.55);border:1px solid #c9bda8;padding:20px 24px">
      <div class="scene-note">头版 · 本地新闻 · 2009-11-07</div>
      <div class="headline" style="margin-top:6px">南桥片区改造进入扫尾阶段</div>
      <div class="scene-note" style="margin:6px 0 14px">本报记者 郑维　记者 林秋</div>
      <div class="portal-photo"><img src="assets/portal_site_2009.jpg" alt="南桥片区施工现场"></div>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:12px;text-align:justify">本报讯　南桥片区改造工程昨日进入扫尾阶段。南桥建设集团表示，南桥花园一期将于年内交付，老街 17 号商住楼已完成“安全隐患排查”，剩余住户将在月底前完成签约。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">在签约现场，集团董事长马国栋表示：“让城市更美好，是我们这一代建设者的责任。”据悉，南桥花园一期项目曾获“市优质工程”称号。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">本报提醒：南桥站末班 17 路为 ${I('bus_time', '23:40')}，夜间出行请注意安全。站台照明将于 23:40 后减半。</p>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}　${L('/portal/news/3', '记者手记：三个雾夜')}　${L('/portal/archive', '2005 年旧刊')}</p>
    </div>
  </div>`
};

PAGES['/portal/classifieds'] = {
  site: 'portal', title: '分类广告',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">分类广告<small>CLASSIFIEDS · 2009-11-07</small></div><div class="portal-date">广告热线 8823-1107</div></div>
      <div style="max-width:var(--article-max);margin:16px auto 0;background:rgba(255,252,245,.6);border:1px solid #c9bda8;padding:20px 24px">
      <div class="scene-photo"><img src="assets/bus_stop_2009.jpg" alt="阴天下的南桥站候车亭"><div class="cap">南桥站候车亭资料照 · 2009 年 10 月（分类广告配图）</div></div>
      <div class="col-head"><span>失物招领 / 寻人</span><span>LOST & FOUND</span></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-top:10px">
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>红雨伞</b><br>2006 年 3 月 12 日，南桥站末班车，拾到红色雨伞一把。伞柄刻有字母。<br>联系人：夜班编辑　失物登记号 LF-2006-0312
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>雨鞋</b><br>2007 年 8 月 3 日，南桥站候车亭，拾到黑色雨鞋一双。<br>联系人：夜班编辑
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>公交卡</b><br>2008 年 12 月 20 日，17 路末班车，拾到公交卡一张。<br>联系人：夜班编辑
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9;background:#fbefd9">
          <b>寻人</b><br>赵国强，男，34 岁，2005 年 3 月 12 日在南桥工地失踪。知情者请联系本报。
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>寻人</b><br>周小云，女，23 岁，2006 年 3 月 12 日后未归。最后出现于南桥站。家属悬赏。
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>寻人</b><br>李红，女，31 岁，2007 年 8 月 3 日后未归。穿蓝色工装，黑色雨鞋。
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>寻人</b><br>陈静，女，27 岁，2008 年 12 月 20 日后未归。公交卡卡号 0311。
        </div>
        <div style="border:1px solid #c9bda8;padding:12px;font-size:var(--fs-body);line-height:1.9">
          <b>声明</b><br>南桥建设集团提醒：近期有人冒用集团名义发布不实信息，请勿轻信。举报电话 8823-1108。
        </div>
      </div>
      <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn-old" data-action="sort">按日期查看失物登记</button>
        ${L('/portal', '← 返回头版')}
      </div>
    </div>
  </div>`
};

PAGES['/portal/obituaries'] = {
  site: 'portal', title: '讣告',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">讣告<small>OBITUARIES</small></div><div class="portal-date">本报讣告栏 · 免费刊登</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:24px 28px">
      <div style="border:1px solid #2b2a26;padding:18px;margin-bottom:16px">
        <div style="text-align:center;font-size:var(--fs-h2);font-weight:900;letter-spacing:.12em">林秋同志讣告</div>
        <div style="text-align:center;font-family:var(--mono);font-size:var(--fs-xs);color:#6f6557;margin:6px 0 14px">2009-11-08 · 本报网站发布</div>
        <p style="font-size:var(--fs-body);line-height:2;text-align:justify">本报夜班编辑林秋同志，于 2009 年 11 月 7 日在本报印刷间因意外去世，享年 32 岁。林秋同志自 2004 年进入本报，长期负责夜班版面，工作认真，待人诚恳。</p>
        <p style="font-size:var(--fs-body);line-height:2;text-align:justify">治丧联系人：${I('admin_user', '郑维')}（报社同事）。丧事从简。</p>
      </div>
        <div style="border:1px solid #c9bda8;padding:12px 14px;font-size:var(--fs-sm);line-height:1.9;background:#fbefd9">
        <b>网站更正（11 月 9 日）</b>：编辑后台补录称，林秋同志生前有${I('fake_depression', '抑郁症')}病史，望外界勿过度猜测。该说法未附医疗证明或家属署名。
      </div>
      <div style="margin-top:16px;border-top:1px solid #c9bda8;padding-top:10px;font-size:var(--fs-sm);color:#6d685e">
        明日讣告（待签）：郑维，男，71 岁，原《沅川晚报》总编辑。
      </div>
      <p style="margin-top:8px;font-size:var(--fs-sm);color:#6f6557">原站讣告栏自 1987 年开设。上方郑维条目为恢复端新增稿件，不计入原站刊发记录。</p>
      <p style="margin-top:14px">${L('/portal/obituaries/linqiu', '网站发布稿：林秋同志生平 →')}　${L('/portal', '← 返回头版')}</p>
    </div>
  </div>`
};

PAGES['/portal/weather'] = {
  site: 'portal', title: '天气',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">天气<small>WEATHER · 沅川市</small></div><div class="portal-date">2009-11-07 18:00 发布</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:22px 26px">
      <div class="weather" style="border:0"><div class="sun"></div><div><b style="font-size:var(--fs-h1)">18—24℃</b><br><span class="scene-note">明日晴 · 南风 2 级 · 湿度 61%</span></div></div>
      <p style="font-size:var(--fs-body);line-height:1.9;margin-top:12px">明日白天晴到多云，夜间 ${I('bus_time', '23:40')} 后有雾，南桥站一带能见度较低，请注意出行安全。</p>
      <div style="margin-top:10px;padding:10px 12px;border-left:3px solid #a6492e;background:rgba(166,73,46,.07);font-size:var(--fs-sm);line-height:1.8;color:#5a4036">
        <b>大雾黄色预警</b>：市气象台 11-07 20:00 发布，预计 23:40 至次日 06:00 南桥站一带能见度不足 1 公里，请驾驶员减速慢行。
      </div>
      <table class="weather-table">
        <tr><th>日期</th><th>天气</th><th>气温</th><th>风向</th><th>能见度</th></tr>
        <tr class="last"><td>11-07 夜间</td><td>晴转雾</td><td>18—21℃</td><td>南风 2 级</td><td>23:40 后不足 1 公里</td></tr>
        <tr><td>11-08</td><td>晴到多云</td><td>18—24℃</td><td>南风 2 级</td><td>良好</td></tr>
        <tr><td>11-09</td><td>多云</td><td>17—23℃</td><td>东南风 1 级</td><td>良好</td></tr>
        <tr><td>11-10</td><td>阴有小雨</td><td>15—20℃</td><td>北风 3 级</td><td>一般</td></tr>
        <tr><td>11-11</td><td>多云转晴</td><td>14—21℃</td><td>北风 2 级</td><td>良好</td></tr>
      </table>
      <div style="margin-top:14px;border-top:1px dashed #b9ad99;padding-top:10px;font-size:var(--fs-sm);color:#5f5a50">
        历史天气：2005-03-11 雾；2006-03-11 雾；2007-08-02 雾；2008-12-19 雾。
      </div>
      ${s.info.includes('bus_time') ? `<p style="margin-top:12px">${L('/weather?t=2340', '查看 23:40 雾警记录 →')}</p>` : ''}
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}</p>
    </div>
  </div>`
};

PAGES['/portal/tv'] = {
  site: 'portal', title: '电视节目',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">电视节目<small>TV GUIDE · 2009-11-07</small></div><div class="portal-date">沅川电视台 · 有线 8 频道</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:20px 24px">
      <table style="width:100%;border-collapse:collapse;font-size:var(--fs-body)">
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">06:30</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">早间新闻</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">08:00</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">电视剧《南桥人家》第 8 集</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">12:00</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">午间新闻 · 天气</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">14:00</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">戏曲欣赏：越剧选段</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">16:30</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">动画片</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">18:30</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">沅川新闻</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">19:00</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">转播中央台新闻联播</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">20:05</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">电视剧《雾中风景》第 12 集</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">21:00</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">经济半小时</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">22:30</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">晚间新闻</td></tr>
        <tr><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">23:40</td><td style="padding:6px 0;border-bottom:1px dotted #c9bda8">法治在线：南桥失踪案（重播）</td></tr>
      </table>
      <p style="margin-top:14px;font-size:var(--fs-sm);color:#6d685e">节目调整：2005 年 3 月 11 日《法治在线》因故停播，改为南桥建设集团专题片。该期节目从未重播。</p>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}</p>
    </div>
  </div>`
};

 
PAGES['/forum'] = {
  site: 'forum', title: '沅川论坛 · 南桥站',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head">
      <div class="forum-logo">沅川论坛<small>BBS.YUANCHENG.CN · 南桥站</small></div>
      <div class="forum-user">在线 7 人 · 今日发帖 47 · 昨日 51<br>游客，欢迎您　${L('/forum/recover', '登录')}　${L('/forum', '注册')}</div>
    </div>
    <div class="forum-nav">
      ${L('/forum', '论坛首页')}${L('/forum/board/demolition', '拆迁交流')}${L('/forum/board/rent', '租房信息')}${L('/forum/board/football', '足球版')}${L('/forum/recover', '站务公告')}${L('/portal', '返回晚报')}
    </div>
    <div class="forum-wrap">
      <div class="forum-panel left"><h3>版面导航</h3><div class="inner forum-boards">
        ${L('/forum', '南桥站<em>312 / 4806</em>')}
        ${L('/forum/board/demolition', '拆迁交流<em>486 / 7215</em>')}
        ${L('/forum/board/rent', '租房信息<em>231 / 1074</em>')}
        ${L('/forum/board/football', '足球版<em>158 / 962</em>')}
        ${L('/forum/recover', '站务公告<em>97 / 674</em>')}
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid #c3d3df">
          <input id="forum-search" type="text" placeholder="筛选本页主题，回车" style="width:100%;box-sizing:border-box;padding:3px 6px;border:1px solid #9eb4c6">
        </div>
      </div></div>
      <div class="forum-panel">
        <h3>南桥站 · 主题列表</h3>
        <div class="forum-toolbar">
          <span>版主：夜班</span><span>主题 312 · 帖 4,806</span>
          <span class="sp"></span>
          <button class="btn-old" type="button">发新帖</button>
          <button class="btn-old" type="button">刷新</button>
        </div>
        <table class="forum-table">
          <tr><th>状态</th><th>主题</th><th>作者</th><th>回复 / 查看</th><th>最后发表</th></tr>
          <tr><td><span class="tag-top">置顶</span></td><td><span class="ttl">${L('/forum/thread/1', '南桥站到底怎么了？')}</span></td><td>老南桥</td><td>23 / 1,204</td><td class="meta">11-07 23:59<br>夜班</td></tr>
          <tr><td>—</td><td><span class="del">【已删除】南桥站到底怎么了 · ${I('thread_real', 'NQ-1107')}</span></td><td>linqiu</td><td>—</td><td class="meta">11-07 23:59</td></tr>
          <tr><td>—</td><td>拆迁办又来了，有人在家吗</td><td>桥头阿强</td><td>41 / 876</td><td class="meta">11-07 22:14<br>小周</td></tr>
          <tr><td>—</td><td>求租南桥附近一室一厅</td><td>小周</td><td>6 / 132</td><td class="meta">11-07 20:02<br>马先生</td></tr>
          <tr><td>—</td><td><span class="ttl">${L('/forum/thread/2', '17 路末班车到底几点')}</span></td><td>夜班工人</td><td>12 / 407</td><td class="meta">11-07 23:59<br>夜班工人</td></tr>
          <tr><td><span class="tag-good">精华</span></td><td><span class="ttl">${L('/forum/thread/7', '17 号楼住户联名信（置顶）')}</span></td><td>桥头阿强</td><td>4 / 168</td><td class="meta">11-07 23:54<br>老住户</td></tr>
          <tr><td>—</td><td><span class="ttl">${L('/forum/thread/3', '17 号楼墙里有水声')}</span></td><td>老住户</td><td>23 / 591</td><td class="meta">11-07 23:59<br>匿名</td></tr>
          <tr><td>—</td><td><span class="ttl">${L('/forum/thread/5', '3 号楼当年是不是出过事')}</span></td><td>老南桥</td><td>6 / 204</td><td class="meta">11-07 21:06<br>夜班工人</td></tr>
        </table>
        <div class="forum-pager"><span>共 312 主题 / 16 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">…</span><span class="pg">下一页</span></div>
      </div>
      <div class="forum-col-right">
        <div class="forum-panel"><h3>在线用户</h3><div class="inner">
          <ul class="online">
            <li><span><span class="dot"></span>夜班</span><span>23:58</span></li>
            <li><span><span class="dot"></span>老南桥</span><span>23:51</span></li>
            <li><span><span class="dot"></span>桥头阿强</span><span>23:47</span></li>
            <li><span class="ghost"><span class="dot"></span>linqiu</span><span>—</span></li>
            <li><span><span class="dot"></span>游客</span><span>23:59</span></li>
          </ul>
          <p style="margin-top:8px;font-size:var(--fs-xs);color:#66737d">linqiu 的账号已于 2009-11-07 注销。</p>
        </div></div>
        <div class="forum-panel" style="margin-top:10px"><h3>论坛统计</h3><div class="inner">
          <ul class="forum-stats">
            <li><span>今日发帖</span><b>47</b></li>
            <li><span>昨日发帖</span><b>51</b></li>
            <li><span>主题总数</span><b>1,284</b></li>
            <li><span>帖子总数</span><b>9,731</b></li>
            <li><span>会员总数</span><b>2,106</b></li>
            <li><span>最新会员</span><b>桥头阿强</b></li>
          </ul>
        </div></div>
      </div>
    </div>
    <div class="forum-panel forum-hot"><h3>今日热帖</h3><div class="inner">
      ${L('/forum/thread/1', '南桥站到底怎么了？')} ${L('/forum/thread/2', '17 路末班车到底几点')} ${L('/forum/thread/3', '17 号楼墙里有水声')} ${L('/forum/thread/7', '17 号楼住户联名信（置顶）')}
    </div></div>
    <div class="forum-foot"><span>Powered by 沅川论坛 2.0 · 2003—2009</span><span>今日发帖 47 · 昨日 51</span></div>
  </div>`
};

PAGES['/forum/thread/1'] = {
  site: 'forum', title: '南桥站到底怎么了？ - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">南桥站到底怎么了？<small>南桥站 · 第 3 页</small></div><div class="forum-user">${L('/forum', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：老南桥</span><span>2009-11-07 22:03</span></div><div class="post-body">
        这几回值夜班，路过南桥站都没见着人，地上倒老有东西。前回是伞，昨晚看见一只鞋，还有张公交卡。常坐末班车的有见过吗？是不是有人捡了放在那儿等失主？
        <div class="sig">老南桥 · 南桥老街 17 号</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：夜班工人</span><span>2009-11-07 22:19</span></div><div class="post-body">
        别瞎说。末班车 23:40，我天天坐。你是不是看错了！
        <div class="sig">夜班工人 · 17 路常客</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：夜班</span><span>2009-11-07 23:28</span></div><div class="post-body">
        楼主记错了。要查就去站务公告，编号是 ${I('thread_fake', 'NQ-1108')}，别搞错。
        <div class="sig">夜班 · 我一直在看。</div>
      </div></div>
      <div class="thread-post" style="border-style:dashed"><div class="post-head"><span>4 楼：linqiu</span><span>2009-11-07 23:36</span></div><div class="post-body" style="color:#6f6557">
        该帖已被删除。删除人：linqiu。
        <div class="sig">${L('/forum/recover', '申请恢复主题 →')}</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>5 楼：桥头阿强</span><span>2009-11-07 23:41</span></div><div class="post-body">
        老南桥说的那把伞，我也见过。去年三月，候车亭，红的，伞柄上有字。我没敢捡。第二天再去看，伞还在，字被刮掉了。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>6 楼：匿名</span><span>2009-11-07 23:44</span></div><div class="post-body">
        别顶了。夜班在看着这个帖子！
      </div></div>
      <div class="thread-post"><div class="post-head"><span>7 楼：夜班</span><span>2009-11-07 23:59</span></div><div class="post-body" style="color:#6f6557">已删除。请勿再发。</div></div>
      <div class="thread-post"><div class="post-head"><span>8 楼：linqiu</span><span>2009-11-07 23:59</span></div><div class="post-body">请保留到明天。明晚我会去站台。</div></div>
      <div class="forum-pager"><span>共 23 条回复 / 2 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">下一页</span></div>
      <div class="forum-panel" style="margin-top:10px"><div class="inner" style="font-size:var(--fs-xs);color:#55636e">本帖最后由 linqiu 于 2009-11-07 23:59 编辑　·　${L('/forum', '返回南桥站')}　·　${L('/forum/recover', '主题恢复')}</div></div>
    </div>
  </div>`
};

PAGES['/forum/recover'] = {
 site:'forum',title:'主题留存查询 · 站务公告',render:()=>`
 <div class="site site-forum"><div class="forum-head"><div class="forum-logo">沅川论坛<small>站务公告</small></div><div class="forum-user">${L('/forum','返回论坛')}</div></div>
 <div class="recover-box"><h3>删除主题的留存查询</h3><section class="era-recovery-client"><header><b>本地恢复工作站</b><span>2026 · 只读查询</span></header><p>输入原帖编号，查询这份备份里还留有哪些内容。</p><div class="era-recover-input"><label class="sr-only" for="recover-input">原帖编号</label><input id="recover-input" type="text" placeholder="NQ-____" maxlength="12"><button class="btn-old" data-action="recover">查询留存主题</button></div><small>查询在本机完成，不会向原论坛提交申请或重新发布主题。</small></section>
 <details class="era-old-rule"><summary>原站恢复规则（2009）</summary><p>原站仅受理原发布者或值班编辑提交的恢复申请。主题编号以NQ-开头，后四位为原帖记录中的月日。</p></details></div></div>`
};

PAGES['/blog'] = {
  site: 'blog', title: '夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">夜班编辑室<small>林秋 · 排版 · 夜班 · 旧城</small></div><div class="blog-nav">${L('/portal', '晚报')}　${L('/forum', '论坛')}　${L('/blog/guestbook', '留言本')}</div></div>
      <div class="blog-main">
        <div class="scene-photo"><img src="assets/newsroom_desk_2009.jpg" alt="夜班编辑室的书桌"><div class="cap">夜班编辑室 · 23:47</div></div>
        <div class="blog-post"><h2>排版心得：讣告的留白</h2><div class="post-meta">2009-10-28 · 排版 · 阅读 87</div>
          <p>讣告的版式要克制，留白要够，字号不能抢。主任总说没人细看，可我觉得，最后一版是给人留着的。</p>
          <p>夜班只有两个人，一个人排字，一个人核对。名字、日期、落款，每一样都要再看一遍。</p>
          <p>标题不要用太硬的词。用“同志”，用“去世”，用“享年”。这不是回避，是给家属留一点余地。</p>
          <p>我排过很多讣告，只有这一次，模板里的名字空着，不知道该怎么填。</p>
          <div class="more">${L('/blog/post/typesetting', '继续阅读 →')}　${L('/blog/post/notebook', '采访笔记 →')}</div>
        </div>
        <div class="blog-post"><h2>红烧肉</h2><div class="post-meta">2009-11-06 · 菜谱 · 阅读 42</div>
          <p>五花肉切块，冷水下锅，焯水。冰糖炒色，加生抽老抽，小火炖一个小时。他最喜欢吃这个。</p>
          <div class="more">${L('/blog/post/redpork', '阅读全文 →')}</div>
        </div>
        <div class="blog-post"><h2>夜班日记：最后一班</h2><div class="post-meta">2009-11-07 23:58 · 夜班 · 阅读 3</div>
          <p>今天把最后一版排好了。不知道会不会有人看见。${s.info.includes('thread_real') ? L('/blog/post/0311', '（查看恢复备份中的未发布草稿）') : '（未发布草稿随删除主题一并封存）'}</p>
          <div class="more">${L('/blog/post/nightshift', '阅读全文 →')}　${L('/blog/guestbook', '留言本 →')}</div>
        </div>
        <div class="blog-post"><h2>如果明天没有报纸</h2><div class="post-meta">2009-11-07 23:55 · 夜班 · 阅读 1</div>
          <p>我在报社六年，排过一千多块版。只有讣告栏是我自己挑的字号。</p>
          <div class="more">${L('/blog/post/lastword', '阅读全文 →')}</div>
        </div>
        <div class="blog-pager"><span>1 / 6 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">下一页</span></div>
      </div>
      <aside class="blog-side">
        <div class="side-block"><h3>日历</h3><div class="calendar">${Array.from({length:30},(_,i)=>`<span class="${i===6?'today':''}">${i+1}</span>`).join('')}</div></div>
        <div class="side-block"><h3>文章归档</h3><div class="blog-archive"><span>2009 年 11 月<b>4</b></span><span>2009 年 10 月<b>6</b></span><span>2009 年 9 月<b>5</b></span><span>2009 年 8 月<b>3</b></span><span>2009 年 7 月<b>2</b></span></div></div>
        <div class="side-block"><h3>分类</h3><div class="blog-archive"><span>排版心得<b>12</b></span><span>夜班日记<b>9</b></span><span>菜谱<b>7</b></span><span>影评<b>4</b></span><span>旧书单<b>3</b></span><span>家书<b>2</b></span><span>排字手记<b>5</b></span></div></div>
        <div class="side-block"><h3>旧文</h3>${L('/blog/post/film', '影评：雾中风景')}${L('/blog/post/booklist', '旧书单')}${L('/blog/post/mother', '家书')}${L('/blog/post/typo', '排字手记')}${L('/blog/post/march', '三月十二')}${L('/blog/post/recipe-cabbage', '梅干菜烧肉')}</div>
        <div class="side-block"><h3>最新评论</h3>
          <div class="blog-comment"><b>匿名</b>：版排好了就回家。别一个人去站台。<span class="g-meta">11-08 00:01</span></div>
          <div class="blog-comment"><b>老郑</b>：书里夹的东西，我看过了。<span class="g-meta">11-03 19:05</span></div>
          <div class="blog-comment"><b>小陈</b>：17 号楼的稿子还要不要跟？<span class="g-meta">11-07 22:40</span></div>
        </div>
        <div class="side-block"><h3>博客统计</h3><div class="blog-stats"><span>文章 42</span><span>评论 118</span><span>访问 9,846</span></div></div>
        <div class="side-block"><h3>友情链接</h3>${L('/portal', '沅川晚报')}${L('/forum', '沅川论坛')}${L('/bus', '南桥公交')}${L('/portal/rss', 'RSS 订阅')}</div>
        <div class="side-block"><h3>关于</h3><p style="font-size:var(--fs-sm);line-height:1.8">林秋，沅川晚报夜班编辑。不上夜班的时候，写一点排版和菜谱。</p></div>
      </aside>
    </div>
  </div>`
};

PAGES['/blog/post/redpork'] = {
  site: 'blog', title: '红烧肉 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">红烧肉<small>2009-11-06 · 菜谱</small></div><div class="blog-nav">${L('/blog', '返回首页')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:400px">
        <p><b>材料</b>：五花肉 500 克，冰糖 15 克，生抽 2 汤匙，老抽 1 汤匙，姜 3 片，料酒 1 汤匙。</p>
        <p><b>做法</b>：1. 五花肉切块，冷水下锅焯水，撇去浮沫。2. 锅中放冰糖，小火炒至焦黄。3. 下肉块翻炒上色，加生抽、老抽、姜片、料酒。4. 加热水没过肉，小火炖一小时，收汁。</p>
        <p>他最喜欢吃这个。每次值完夜班，他都会在楼下等我，带一份红烧肉。后来他不来了，我就自己学着做。</p>
        <p>肉要炖得烂一点。他牙不好。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:20px">（评论区已关闭）</p>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/blog/post/typesetting', '排版心得：讣告的留白')}${L('/blog/guestbook', '留言本')}</div></aside>
    </div>
  </div>`
};

PAGES['/blog/guestbook'] = {
  site: 'blog', title: '留言本 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">留言本<small>夜班编辑室 · 2004—2009</small></div><div class="blog-nav">${L('/blog', '返回首页')}</div></div>
      <div class="blog-guest" style="grid-column:1/-1">
        <h2>留言本</h2>
        <div class="guest-entry">林姐，明天的版面我帮你排好了。你先休息。<div class="g-meta">匿名 · 2009-11-08 00:03</div></div>
        <div class="guest-entry">林编辑，17 号楼的稿子还要不要跟？<div class="g-meta">小陈 · 2009-11-07 22:40</div></div>
        <div class="guest-entry">红烧肉看着不错，下次带点来报社。<div class="g-meta">老郑 · 2009-11-06 19:12</div></div>
        <div class="guest-entry">林秋，你上次说的那个工地，我查到了。回我电话。<div class="g-meta">${I('zhaomin', '赵敏')} · 2009-11-05 21:30</div></div>
        <div class="guest-entry">林编辑，检测机构我联系好了，电话发你邮箱。联名信我先留着。<div class="g-meta">桥头阿强 · 2009-11-06 20:12</div></div>
        <div class="guest-entry">秋儿，信收到了吗？家里的地还在。<div class="g-meta">匿名（代笔） · 2009-10-20 18:40</div></div>
        <div class="guest-entry">你借我的那本《沅川地方志》，不急着还。书里夹的东西，我看过了。<div class="g-meta">老郑 · 2009-11-03 19:05</div></div>
        <div class="guest-entry">版排好了就回家。别一个人去站台。<div class="g-meta">匿名 · 2009-11-08 00:01</div></div>
        ${s.info.includes('thread_real') ? `<p style="margin-top:12px">${L('/blog/post/0311', '查看恢复备份中的未发布草稿：2009-11-07 23:58 →')}</p>` : '<p style="margin-top:12px;font-size:var(--fs-xs);color:#6f6557">一篇未发布草稿随 NQ-1107 的缓存一并封存。</p>'}
        ${s.info.includes('zhaomin') ? `<p style="margin-top:6px">${L('/forum/user/zhaomin', '查看赵敏的论坛资料 →')}</p>` : ''}
      </div>
    </div>
  </div>`
};

 
PAGES['/bus'] = {
  site: 'bus', title: '南桥公交 · 17 路',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">南桥公交<small>NANQIAO BUS · 17 路</small></div><div class="scene-note" style="color:#c9dfd2">火车站 → 南桥站 · 23:40 抵达终点</div></div>
      <div class="bus-body">
        <div class="bus-grid">
          <div class="bus-card"><b>线路查询</b>17 路　火车站—南桥站<br>首班 05:40 抵南桥 · 末班 23:40 抵南桥<br>${L('/bus/route', '查看线路图 →')}</div>
          <div class="bus-card"><b>票价与 IC 卡</b>普通票 1.00 元 · 月票 45 元<br>IC 卡 0.90 元<br>${L('/bus/fare', '查看票价 →')}</div>
          <div class="bus-card"><b>失物招领</b>红雨伞 · 雨鞋 · 公交卡<br>认领电话 8823-1107<br>${L('/bus/lost', '查看失物 →')}</div>
          <div class="bus-card"><b>服务监督</b>投诉与建议受理<br>工单编号 0311<br>${L('/bus/complaint', '查看回复 →')}</div>
          <div class="bus-card"><b>运营公告</b>冬季时刻表已执行<br>11-07 末班车照常<br>${L('/bus/notice-2005', '历史公告 →')}</div>
          <div class="bus-card"><b>调度室</b>值班日志 2005—2008<br>雾天运行记录<br>${L('/bus/dispatch', '查看日志 →')}</div>
        </div>
        <h3 style="margin-top:16px;font-family:var(--serif);font-size:var(--fs-h3);color:#24433f">17 路时刻表（火车站 → 南桥站）</h3>
        <p>2009 年 10 月 1 日起执行 · 单程 32 分钟 · 票价 1 元</p>
        <p class="era-station-summary">途经：火车站、市政府、纺织厂、工人新村、桥头、老街、南桥站。</p>
        <table class="bus-table">
          <tr><th>班次</th><th>火车站</th><th>老街</th><th>南桥站</th><th>备注</th></tr>
          <tr><td>首班</td><td>05:08</td><td>05:34</td><td>05:40</td><td>—</td></tr>
          <tr><td>日间班次</td><td>05:30—22:08</td><td>约 6—8 分钟一班</td><td>—</td><td>高峰适当加密，22:08 后按末班时刻发车</td></tr>
          <tr><td>末班前一班</td><td>22:38</td><td>23:04</td><td>23:10</td><td>—</td></tr>
          <tr class="last"><td>末班</td><td>23:08</td><td>23:34</td><td>${I('bus_time', '23:40')}</td><td>抵达南桥站终点</td></tr>
        </table>
        <div class="bus-note">2005 年 3 月 11 日，因大雾，17 路末班车临时停运，次日恢复。当班驾驶员日志：南桥站无人下车。<br>${I('date_real', '2005-03-11')} · 雾 · 能见度不足 20 米</div>
        <h3 style="margin-top:16px;font-family:var(--serif);font-size:var(--fs-h3);color:#24433f">运营公告</h3>
        <ul class="bus-notices">
          <li>10 月 1 日起执行冬季时刻表<span class="date">2009-09-28</span></li>
          <li>11 月 1 日起候车亭照明延至 23:40<span class="date">2009-10-30</span></li>
          <li>南桥站候车亭雨棚检修，预计 11 月中旬完成<span class="date">2009-11-03</span></li>
          <li>11 月 7 日末班车照常运行<span class="date">2009-11-07</span></li>
        </ul>
        <h3 style="margin-top:16px;font-family:var(--serif);font-size:var(--fs-h3);color:#24433f">乘车须知</h3>
        <ul class="lost-list">
          <li><span class="item">末班</span> · 火车站 23:08 发车，23:40 抵达南桥站终点。</li>
          <li><span class="item">大雾</span> · 能见度不足 20 米时可能临时停运，以调度室通知为准。</li>
          <li><span class="item">候车</span> · 南桥站候车亭照明延至 23:40，末班车后请勿滞留。</li>
        </ul>
        <p style="margin-top:12px">${L('/bus/driver-notice', '驾驶员通知')}　${L('/bus/driver-interview', '司机访谈')}　${L('/portal', '沅川晚报')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/bus/lost'] = {
  site: 'bus', title: '失物招领 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">失物招领<small>LOST & FOUND · 2006—2008</small></div><div class="scene-note" style="color:#c9dfd2">认领电话 8823-1107</div></div>
      <div class="bus-body">
        <div class="scene-photo"><img src="assets/red_umbrella_platform.jpg" alt="雨雾中候车亭旁的红伞"><div class="cap">失物登记资料照 · 红伞外观（刻字见背注，画面中不可辨认）</div></div>
        <table class="bus-table">
          <tr><th>编号</th><th>拾获日期</th><th>物品</th><th>地点</th><th>特征</th><th>状态</th></tr>
          <tr><td>LF-2006-0312</td><td>2006-03-12</td><td>${I('red_umbrella', '红雨伞')}</td><td>南桥站候车亭</td><td>背注：伞柄刻有 L.Q.</td><td>待认领</td></tr>
          <tr><td>LF-2007-0803</td><td>2007-08-03</td><td>黑色雨鞋</td><td>南桥站候车亭</td><td>37 码</td><td>待认领</td></tr>
          <tr><td>LF-2008-1220</td><td>2008-12-20</td><td>公交卡</td><td>17 路末班车</td><td>卡号 0311</td><td>待认领</td></tr>
        </table>
        <div class="bus-note">以上失物均已登记。逾期三个月无人认领的，按无主物品处理；认领时请携带有效证件。</div>
        <p style="margin-top:12px">${L('/bus/lines', '← 返回线路查询')}　${L('/bus/lost-ledger', '失物登记簿')}　${L('/bus/driver-notice', '驾驶员通知')}　${L('/portal/classifieds', '本报分类广告')}</p>
      </div>
    </div>
  </div>`
};

 
PAGES['/company'] = {
  site: 'company', title: '南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">南桥建设集团<small>NANQIAO CONSTRUCTION GROUP</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/news', '集团新闻')}　${L('/company/bid', '招标公告')}　${L('/company/speech', '董事长致辞')}　${L('/company/gallery', '员工风采')}　${L('/company/statement', '集团声明')}</div></div>
      <div class="company-body">
        <div class="company-hero">
          <div class="copy"><div class="slogan">让城市更美好</div><h2>南桥花园一期<br>旧城改造的样板工程</h2><p>南桥建设集团成立于 1998 年，深耕沅川旧城改造。南桥花园一期是集团重点工程，荣获“市优质工程”称号。</p><p style="font-size:var(--fs-xs);color:#5e6e7a">董事长：马国栋　地址：沅川市南桥区南桥路 1 号</p></div>
          <div class="company-photo"></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:16px">
          <div><h3 style="font-family:var(--serif);font-size:var(--fs-h3);color:#12354f">集团新闻</h3><ul class="news-list">
            <li>${L('/company/projects', '南桥花园一期进入扫尾阶段')}<span class="date">11-07</span></li>
            <li>${L('/company/news', '集团获评“优秀城市建设者”')}<span class="date">11-05</span></li>
            <li>${L('/company/gallery', '员工风采：建设者在一线')}<span class="date">11-02</span></li>
            <li>${L('/company/bid', '南桥花园招标公告')}<span class="date">10-28</span></li>
            <li>${L('/company/speech', '董事长在旧城改造座谈会上的发言')}<span class="date">10-21</span></li>
          </ul></div>
          <div><h3 style="font-family:var(--serif);font-size:var(--fs-h3);color:#12354f">项目数据</h3><p>总建筑面积 42 万平方米<br>安置住户 1,860 户<br>2005 年 3 月奠基</p><p style="font-size:var(--fs-xs);color:#5e6e7a">（项目大事记详见项目展示）</p></div>
          <div><h3 style="font-family:var(--serif);font-size:var(--fs-h3);color:#12354f">荣誉资质</h3><p>市优质工程（2008）<br>市文明工地（2007）<br>旧城改造先进单位（2006）</p><p style="font-size:var(--fs-xs);color:#5e6e7a">联系电话：0823-88110311</p></div>
        </div>
        <div class="company-cards">
          <div class="company-card"><b>南桥花园一期</b><span>42 万㎡ · 1,860 户</span>${L('/company/projects', '项目详情 →')}</div>
          <div class="company-card"><b>3 号楼工程</b><span>2005—2009 · 夜间施工记录</span>${L('/company/projects/3', '查看日志 →')}</div>
          <div class="company-card"><b>2005 年相册</b><span>工地影像 · 集团档案</span>${L('/company/gallery/2005', '查看相册 →')}</div>
        </div>
      </div>
    </div>
  </div>`
};

PAGES['/company/projects'] = {
  site: 'company', title: '项目展示 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">项目展示<small>PROJECTS · 南桥花园一期</small></div><div class="company-nav">${L('/company', '返回首页')}　${L('/company/news', '集团新闻')}　${L('/company/bid', '招标公告')}　${L('/company/gallery', '员工风采')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">南桥花园一期 · 项目概况</h2>
        <table class="project-table">
          <tr><th style="width:140px">项目</th><th>内容</th></tr>
          <tr><td>建设单位</td><td>南桥建设集团</td></tr>
          <tr><td>建筑面积</td><td>42 万平方米</td></tr>
          <tr><td>安置户数</td><td>1,860 户</td></tr>
          <tr><td>开工 / 交付</td><td>2005 年 3 月 / 2009 年 12 月</td></tr>
          <tr><td>施工单位</td><td>集团第三工程公司</td></tr>
          <tr><td>监理单位</td><td>沅川市建设监理有限公司</td></tr>
        </table>
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin:18px 0 8px">南桥花园一期 · 项目大事记</h2>
        <table class="project-table">
          <tr><th>时间</th><th>节点</th><th>说明</th></tr>
          <tr class="fake"><td>${I('date_fake', '2005-03-18')}</td><td>奠基</td><td>集团领导出席，项目正式开工</td></tr>
          <tr><td>2005-06</td><td>地基浇筑</td><td>一期 3 号楼基础完成</td></tr>
          <tr><td>2006-03-11</td><td>夜间施工</td><td>连续浇筑 12 小时</td></tr>
          <tr><td>2007-08-02</td><td>夜间施工</td><td>连续浇筑 14 小时</td></tr>
          <tr><td>2008-12-19</td><td>夜间施工</td><td>连续浇筑 10 小时</td></tr>
          <tr><td>2009-10</td><td>扫尾</td><td>项目进入交付准备</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">注：2005 年 3 月工资表已归档，如需查阅请联系集团办公室。</p>
        <p style="margin-top:12px">${L('/company/gallery', '员工风采 →')}　${L('/company/projects/3', '3 号楼工程日志 →')}　${L('/company/brochure', '项目宣传册 →')}　${L('/company', '返回首页')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/company/gallery'] = {
  site: 'company', title: '员工风采 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">员工风采<small>GALLERY · 2009</small></div><div class="company-nav">${L('/company', '返回首页')}　${L('/company/news', '集团新闻')}　${L('/company/speech', '董事长致辞')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:6px">建设者在一线</h2>
        <p style="font-size:var(--fs-sm)">2009 年 10 月，南桥花园一期工地。摄影：集团办公室。</p>
        <div class="gallery-tags"><span>全部</span><span>工地</span><span>活动</span><span>荣誉</span></div>
        <div class="gallery-grid">
          <div class="gallery-item"><img src="assets/site_workers_2009.jpg" alt="工地现场"><div class="cap">2009-10 · 工地现场</div></div>
          <div class="gallery-item"><img src="assets/bus_stop_2009.jpg" alt="南桥站方向的候车亭"><div class="cap">2009-10 · 南桥站方向</div></div>
          <div class="gallery-item"><img src="assets/company_project_2009.jpg" alt="南桥花园一期外立面"><div class="cap">2009-09 · 南桥花园一期</div></div>
        </div>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">“建设者风采”摄影比赛征稿中，截稿日期 2009-11-30，投稿请交集团办公室。</p>
        <div style="margin-top:12px">${L('/company/gallery/2005', '查看 2005 年归档相册与照片背注 →')}</div>
        <p style="margin-top:12px">${L('/company/gallery/2005', '2005 年相册 →')}　${L('/company/projects', '项目大事记')}　${L('/company', '返回首页')}</p>
      </div>
    </div>
  </div>`
};

 
PAGES['/archive'] = {
  site: 'archive', title: '市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">市城建档案馆<small>YUANCHUAN MUNICIPAL ARCHIVES</small></div><div class="scene-note" style="color:#c9d2b8">政府信息公开 · 1990—2009</div></div>
      <div class="archive-body">
        <p>请输入案卷号、地址或日期进行检索。已归档卷宗不提供原件外借。</p>
        <div class="scene-photo archive-hero"><img src="assets/archive_room_2009.jpg" alt="档案馆库房"><div class="cap">档案馆 · A 区库房</div></div>
        <div class="archive-search"><input id="archive-input" type="text" placeholder="例：2005-03-11 / A-17 / 南桥花园"><button class="btn-old" data-action="archive-search">检索</button></div>
        <div class="archive-cols">
          <div class="archive-tree">
            <b>馆藏全宗</b>
            <div>市城建档案馆（全宗号 001）</div>
            <div class="lv2">南桥片区改造工程（001-03）</div>
            <div class="lv3">2005 年度 · 施工管理（001-03-2005）</div>
            <div class="lv4">${s.info.includes('page3') ? L('/archive/doc/A-17', 'A-17 消防验收记录') : 'A-17 消防验收记录（需案卷号）'}</div>
            <div class="lv4">${(s.info.includes('date_real') || s.info.includes('victim_name')) ? L('/archive/dossier-2005', '2005 年 3 月档案汇编') : '2005 年 3 月档案汇编（需准确日期）'}</div>
            <div class="lv3">南桥站系列失踪案（001-03-2006—2008）</div>
            <div class="lv4">${L('/archive/missing', 'B-09 失踪人口卷宗')}</div>
            <div class="lv4">${s.info.includes('victim_name') ? L('/archive/case-closed', '结案卷宗') : '结案卷宗（需死者姓名）'}</div>
          </div>
          <div class="archive-info">
            <b>查档须知</b>
            <p>开放时间：周一至周五 09:00—16:30（法定节假日闭馆）。</p>
            <p>检索范围：1990—2009 年城建档案。已归档卷宗不提供原件外借，可在阅览室复印。</p>
            <p>咨询电话：8823-1107　地址：沅川市南桥路 1 号。</p>
          </div>
        </div>
        <table class="archive-table">
          <tr><th>档号</th><th>题名</th><th>年度</th><th>保管期限</th><th>状态</th></tr>
          <tr><td>A-17</td><td>南桥花园一期 3 号楼消防验收记录</td><td>2005</td><td>永久</td><td>${s.info.includes('page3') ? L('/archive/doc/A-17', '在线调阅') : '需案卷号'}</td></tr>
          <tr><td>B-09</td><td>南桥站系列失踪案卷宗</td><td>2006—2008</td><td>长期</td><td>${L('/archive/missing', '在线调阅')}</td></tr>
          <tr><td>001-03-2005</td><td>南桥片区改造工程档案汇编</td><td>2005</td><td>永久</td><td>${(s.info.includes('date_real') || s.info.includes('victim_name')) ? L('/archive/dossier-2005', '在线调阅') : '需准确日期'}</td></tr>
          <tr><td>001-03-2009</td><td>南桥花园一期竣工验收材料</td><td>2009</td><td>永久</td><td>整理中</td></tr>
        </table>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-top:12px">
          <div style="border:1px solid #b3ad93;padding:12px;background:#f7f3e4">
            <b>失踪人口卷宗</b><br><span style="font-size:var(--fs-sm)">南桥站系列 · 2006—2008<br>${L('/archive/missing', '查阅 →')}</span>
          </div>
          <div style="border:1px solid #b3ad93;padding:12px;background:#f7f3e4">
            <b>南桥花园一期事故卷宗</b><br><span style="font-size:var(--fs-sm)">案卷号 A-17<br>${s.info.includes('page3') ? L('/archive/doc/A-17', '查阅 →') : '需先在事故报告中核对第 3 页'}</span>
          </div>
        </div>
        ${s.info.includes('date_real') ? `<p style="margin-top:12px">${L('/archive/2005-03-11', '2005-03-11 事故调查报告（缓存） →')}</p>` : '<p style="margin-top:12px;font-size:var(--fs-xs);color:#7d7662">缓存卷宗调阅：须填写准确日期。</p>'}
        ${s.info.includes('date_fake') ? `<p style="margin-top:6px;font-size:var(--fs-xs);color:#a6492e">另：${L('/archive/2005-03-18', '2005-03-18 无事故记录')}（该卷宗无编号）</p>` : ''}
        <p style="margin-top:12px">${s.info.includes('page3') ? L('/archive/evidence-list', '物证清单') + '　' : ''}${s.info.includes('pattern') ? L('/archive/case-timeline', '案卷编年索引') + '　' : ''}${L('/archive/map', '馆藏地图')}　${L('/archive/reading-room', '阅览须知')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/archive/missing'] = {
  site: 'archive', title: '失踪人口卷宗',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">失踪人口卷宗<small>2006—2008 · 南桥站</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-dossier">
        <div class="stamp">合并归档</div>
        <h2>南桥站系列失踪案</h2>
        <div class="doc-no">案卷号 B-09 · 三案分别结案 · 2009 年合并保管</div>
        <table class="archive-table">
          <tr><th>姓名</th><th>性别</th><th>年龄</th><th>职业</th><th>失踪时间</th><th>结论</th></tr>
          <tr><td>周小云</td><td>女</td><td>23</td><td>工地食堂帮工</td><td>2006-03-11 23:40 后</td><td>离家出走</td></tr>
          <tr><td>李红</td><td>女</td><td>31</td><td>工地清洁工</td><td>2007-08-02 23:40 后</td><td>离家出走</td></tr>
          <tr><td>陈静</td><td>女</td><td>27</td><td>货车调度员</td><td>2008-12-19 23:40 后</td><td>离家出走</td></tr>
        </table>
        <p style="font-size:var(--fs-sm);color:#7d7662;margin-top:8px">备注：三案分别于失踪当年以“离家出走”结案，2009 年仅为并卷保管，未重启侦查。${I('pattern', '三个失踪夜')}均为雾夜，经办人签字均已涂黑。</p>
        <div class="archive-meta">受理单位：南桥派出所　原结案日期：2006—2008 各案分别登记　并卷日期：2009-09-30　卷内页数：18</div>
      </div>
      <p style="margin-top:12px">${L('/archive', '← 返回检索')}</p></div>
    </div>
  </div>`
};

 
PAGES['/portal/archive'] = {
  site: 'portal', title: '旧刊 · 2005-03-12',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">沅川晚报<small>旧刊文字转录 · 2005-03-12</small></div><div class="portal-date">第 1 版（第 2 版残损）<br>转录：市城建档案馆</div></div>
    <div style="max-width:var(--article-max);margin:16px auto 0;background:rgba(255,252,245,.6);border:1px solid #c9bda8;padding:22px 26px">
      <div class="scene-photo"><img src="assets/newsprint_stack.jpg" alt="旧刊库内捆扎的报纸"><div class="cap">旧刊库资料照 · 非 2005-03-12 原件</div></div>
      <div class="scene-note" style="margin-top:10px">2005 年 3 月 12 日 星期六　农历二月初三</div>
      <div class="headline" style="margin-top:8px">南桥花园一期 3 号楼暂停施工</div>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:10px;text-align:justify">本报讯　南桥花园一期 3 号楼昨晚进行地基浇筑，今日下午暂停施工。工地负责人马国强称，停工原因为“地基加固”，属正常工序调整，不影响工期。本报记者在现场未获准进入。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">截至发稿，集团未说明停工期限，也未回复消防验收是否合格。项目其他标段照常施工。</p>
      <div style="margin-top:12px;padding:10px 12px;border:1px solid #9c9281;background:#fbefd9;font-size:var(--fs-sm);line-height:1.9">
        <b>寻人启事</b><br>赵国强，男，34 岁，四川籍钢筋工，2005 年 3 月 11 日后未到工地，工资未结。知其下落者请联系家属赵敏。电话：8823-1107。
      </div>
      <p style="margin-top:12px;font-size:var(--fs-xs);color:#6f6557">转录自残刊：右下角烧损，第 2 版仅存寻人启事残片。</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/classifieds', '分类广告')}　${L('/archive', '市城建档案馆')}　${L('/search', '回响搜索')}</p>
    </div>
  </div>`
};

PAGES['/portal/about'] = {
  site: 'portal', title: '关于本报',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">关于本报<small>ABOUT · 沅川晚报社</small></div><div class="portal-date">创刊 1987 · 停刊 2009</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <p>《沅川晚报》创刊于 1987 年，是沅川市唯一的市民报纸。本报以“替普通人记一天”为宗旨，长期关注旧城改造、公交出行与基层劳动。</p>
      <p>2009 年 11 月 8 日，本报宣布停刊。停刊原因写作“经营困难”。最后一版由值班编辑林秋排定，未及签印。</p>
      <p><b>值班表（2009 年 11 月）</b><br>夜班编辑：林秋　·　总编辑：郑维<br>广告部：马先生（南桥建设集团对接）</p>
      <p style="color:#6f6557">自 2009 年 11 月 8 日起，夜班编辑岗位空缺，由系统自动排班。</p>
      <p style="font-size:var(--fs-xs)">本站由域名买家恢复备份，仅作个人研究，不产生任何广告收入。如果本报的最后一版还在服务器里，请让它留在那里。</p>
      <p style="font-size:var(--fs-xs)">最后一版清样现存于印刷间旧电脑，文件名：last_edition_final_final.doc。修改时间：2009-11-07 23:59。修改人：林秋。</p>
      <p style="font-size:var(--fs-xs)">本站不设评论区，留言请发至编辑邮箱。</p>
      <p style="font-size:var(--fs-xs)">编辑说明：本站保留原始备份的排版错误、错字与空白。它们不是故障，是那一版原本的样子。</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/aftermath', '停刊之后（2009—2026）')}　${L('/portal/meeting', '内部资料：编前会记录')}　${L('/search', '回响搜索')}</p>
    </div>
  </div>`
};

PAGES['/portal/rss'] = {
  site: 'portal', title: 'RSS 订阅',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">RSS 订阅<small>XML · 缓存于 2009-11-07</small></div><div class="portal-date">最后生成：23:59</div></div>
    <div style="max-width:var(--article-max);margin:16px auto 0;background:#fbf8f0;border:1px solid #9c9281;padding:18px 22px">
      <pre style="font-family:var(--mono);font-size:var(--fs-sm);line-height:1.9;white-space:pre-wrap;color:#3d3a34">&lt;?xml version="1.0" encoding="utf-8"?&gt;
&lt;rss version="2.0"&gt;
  &lt;channel&gt;
    &lt;title&gt;沅川晚报 · 最后一版&lt;/title&gt;
    &lt;link&gt;www.yuancheng-evening.com&lt;/link&gt;
    &lt;description&gt;替普通人记一天。&lt;/description&gt;
    &lt;item&gt;
      &lt;title&gt;南桥片区改造进入扫尾阶段&lt;/title&gt;
      &lt;pubDate&gt;2009-11-07&lt;/pubDate&gt;
    &lt;/item&gt;
    &lt;item&gt;
      &lt;title&gt;林秋同志讣告&lt;/title&gt;
      &lt;pubDate&gt;2009-11-08&lt;/pubDate&gt;
    &lt;/item&gt;
    &lt;item&gt;
      &lt;title&gt;明日讣告：值班编辑&lt;/title&gt;
      &lt;pubDate&gt;明天 23:59&lt;/pubDate&gt;
    &lt;/item&gt;
  &lt;/channel&gt;
&lt;/rss&gt;</pre>
      <p style="margin-top:12px;font-size:var(--fs-sm);color:#6f6557">订阅源只保留三条。第三条无法在上传前预览。</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/about', '关于本报')}</p>
    </div>
  </div>`
};

 
PAGES['/search'] = {
  site: 'portal', title: '回响搜索',
  render: (s) => `
  <div class="site echo-search">
    <div class="echo-top"><span>回响 · 本地资讯搜索</span><span>2009 年 11 月 9 日索引</span></div>
    <main class="echo-main">
      <h1 class="echo-logo"><span aria-hidden="true" class="echo-symbol">◎</span> 回响<span>搜索</span><small>ECHO SEARCH</small></h1>
      <div class="echo-tabs"><b>新闻</b>${L('/portal/archive','旧报刊')}${L('/portal/classifieds','分类信息')}${L('/portal','晚报首页')}</div>
      <div class="echo-query" role="search"><input id="search-input" type="text" aria-label="搜索关键词" maxlength="120" autocomplete="off"><button type="button" data-action="search">回响一下</button></div>
      <p class="echo-scope">检索范围：沅川晚报公开报道及公告。不含论坛、博客、未刊稿件和机构内部档案。</p>
      <div class="search-hot"><b>热门搜索：</b>${['公交','图书馆','菜场','招聘','天气'].map(x=>`<button type="button">${x}</button>`).join('')}</div>
      <div id="search-results" class="echo-results" aria-live="polite"></div>
      <p class="echo-links">${L('/portal','沅川晚报')}　|　${L('/forum','沅川论坛')}　|　${L('/archive','城建档案馆')}</p>
    </main><footer class="echo-foot">© 2009 回响搜索　·　沅川晚报公开资料索引</footer>
  </div>`
};

PAGES['/forum/board/demolition'] = {
  site: 'forum', title: '拆迁交流 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">拆迁交流<small>南桥片区 · 版主：桥头阿强</small></div><div class="forum-user">在线 7 人 · 主题 486 · 帖 7,215<br>游客，欢迎您</div></div>
    <div class="forum-nav">${L('/forum', '论坛首页')}${L('/forum/board/demolition', '拆迁交流')}${L('/forum/board/rent', '租房信息')}${L('/forum/board/football', '足球版')}${L('/forum/recover', '站务公告')}</div>
    <div style="max-width:var(--article-max);margin:10px auto 0">
      <div class="forum-toolbar">
        <span>版主：桥头阿强</span><span>主题 486 · 帖 7,215</span>
        <span class="sp"></span>
        <button class="btn-old" type="button">发新帖</button>
        <button class="btn-old" type="button">刷新</button>
      </div>
      <table class="forum-table">
        <tr><th>状态</th><th>主题</th><th>作者</th><th>回复 / 查看</th><th>最后发表</th></tr>
        <tr><td><span class="tag-top">置顶</span></td><td><span class="ttl">${L('/forum/thread/7', '17 号楼住户联名信（置顶）')}</span></td><td>桥头阿强</td><td>4 / 168</td><td class="meta">11-07 23:54<br>老住户</td></tr>
        <tr><td>—</td><td><span class="ttl">${L('/forum/thread/1', '南桥站到底怎么了？')}</span></td><td>老南桥</td><td>23 / 1,204</td><td class="meta">11-07 23:59<br>夜班</td></tr>
        <tr><td>—</td><td><span class="ttl">南桥花园还我房子</span></td><td>桥头阿强</td><td>41 / 876</td><td class="meta">11-07 22:14<br>小周</td></tr>
        <tr><td>—</td><td><span class="ttl">${L('/forum/thread/3', '17 号楼墙里有水声')}</span></td><td>老住户</td><td>23 / 591</td><td class="meta">11-07 23:59<br>匿名</td></tr>
        <tr><td>—</td><td><span class="ttl">${L('/forum/thread/5', '3 号楼当年是不是出过事')}</span></td><td>老南桥</td><td>6 / 204</td><td class="meta">11-07 21:06<br>夜班工人</td></tr>
        <tr><td>—</td><td><span class="ttl">${L('/forum/thread/4', '有人认识赵敏吗')}</span></td><td>老南桥</td><td>5 / 137</td><td class="meta">11-05 21:33<br>桥头阿强</td></tr>
        <tr><td>—</td><td><span class="ttl">${L('/forum/thread/6', '“消防演习”到底有没有')}</span></td><td>夜班工人</td><td>4 / 96</td><td class="meta">11-07 23:53<br>老南桥</td></tr>
      </table>
      <div class="forum-pager"><span>共 486 主题 / 25 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">…</span><span class="pg">下一页</span></div>
      <div class="forum-panel" style="margin-top:10px"><div class="inner">
        <b>本版规则</b><br>
        1. 仅讨论南桥片区拆迁、安置与补偿相关话题。<br>
        2. 转载须注明来源，禁止发布未经核实的补偿标准。<br>
        3. 重复主题由版主合并，广告与人身攻击一律删除。<br>
        <span style="color:#66737d">版规修订：2009-10-01　版主：桥头阿强</span>
      </div></div>
      <p style="margin-top:10px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/forum/board/rent', '租房信息')}　${L('/forum/recover', '站务公告')}</p>
    </div>
  </div>`
};

PAGES['/forum/board/rent'] = {
  site: 'forum', title: '租房信息 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">租房信息<small>南桥站周边 · 中介勿扰</small></div><div class="forum-user">在线 7 人 · 主题 231 · 帖 1,074<br>游客，欢迎您</div></div>
    <div class="forum-nav">${L('/forum', '论坛首页')}${L('/forum/board/demolition', '拆迁交流')}${L('/forum/board/rent', '租房信息')}${L('/forum/board/football', '足球版')}${L('/forum/recover', '站务公告')}</div>
    <div style="max-width:var(--article-max);margin:10px auto 0">
      <div class="forum-toolbar">
        <span>版主：小周</span><span>主题 231 · 帖 1,074</span>
        <span class="sp"></span>
        <button class="btn-old" type="button">发布房源</button>
        <button class="btn-old" type="button">刷新</button>
      </div>
      <table class="forum-table">
        <tr><th>状态</th><th>主题</th><th>作者</th><th>回复 / 查看</th><th>最后发表</th></tr>
        <tr><td><span class="tag-good">置顶</span></td><td><span class="ttl">南桥片区租房须知（必读）</span></td><td>小周</td><td>2 / 318</td><td class="meta">10-12 09:20<br>小周</td></tr>
        <tr><td>—</td><td><span class="ttl">求租南桥附近一室一厅</span></td><td>小周</td><td>6 / 132</td><td class="meta">11-07 20:02<br>马先生</td></tr>
        <tr><td>—</td><td><span class="ttl">南桥站步行 5 分钟，单间带厨卫</span></td><td>马先生</td><td>12 / 264</td><td class="meta">11-06 18:40<br>匿名</td></tr>
        <tr><td>—</td><td><span class="ttl">17 路末班车到底几点</span></td><td>夜班工人</td><td>12 / 407</td><td class="meta">11-07 23:59<br>夜班工人</td></tr>
        <tr><td>—</td><td><span class="ttl">求合租，夜班优先</span></td><td>匿名</td><td>2 / 58</td><td class="meta">11-04 23:59<br>匿名</td></tr>
      </table>
      <div class="forum-pager"><span>共 231 主题 / 12 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">…</span><span class="pg">下一页</span></div>
      <div class="forum-panel" style="margin-top:10px"><div class="inner">
        房源联系电话：8823-1107。看房时间每日 18:00 后，请提前预约。<br>
        <span style="color:#66737d">中介信息请发布至置顶帖，重复发布将由版主合并。</span>
      </div></div>
      <p style="margin-top:10px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/forum/board/demolition', '拆迁交流')}　${L('/bus', '南桥公交')}</p>
    </div>
  </div>`
};

 
PAGES['/blog/post/typesetting'] = {
  site: 'blog', title: '排版心得：讣告的留白 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">排版心得：讣告的留白<small>2009-10-28 · 排版 · 阅读 87</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/guestbook', '留言本')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:460px">
        <div class="scene-photo" style="margin-bottom:12px"><img src="assets/press_detail.jpg" alt="印刷设备局部"><div class="cap">印刷设备 · 资料照片</div></div>
        <p>讣告的版式要克制，留白要够，字号要小，照片放在不挡名字的位置。主任说这样浪费版面，我说，人一辈子就占这么一小块，不能连这一小块也挤没了。</p>
        <p>夜班只有两个人，一个人排字，一个人核对。名字、日期、落款，每一样都要再看一遍。今天看门的人没来，门口多了一把伞。</p>
        <p>标题不要用太硬的词。用“同志”，用“去世”，用“享年”。这不是回避，是给家属留一点余地。真正需要写清的事实，则在正文里核到底。</p>
        <p>11月7日夜补：那份模板的姓名栏还空着。我问郑主任要不要先撤掉，他说留着，明天会有人填。</p>
        <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:16px">（草稿箱自动保存于 2009-11-07 23:58。未发布。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/blog/post/film', '下一篇：影评')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>分类</h3>${L('/blog', '排版心得')}${L('/blog', '夜班日记')}${L('/blog', '影评')}</div></aside>
    </div>
  </div>`
};

PAGES['/blog/post/nightshift'] = {
  site: 'blog', title: '夜班日记：最后一班 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">夜班日记：最后一班<small>2009-11-07 23:58 · 夜班 · 阅读 3</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/guestbook', '留言本')}</div></div>
      <div class="blog-main"><div class="blog-post diary" style="min-height:440px">
        <p>今天头版那篇南桥的稿子又退回来，主任把“停工”改成了“加固”。我已经改过三遍，发排前他还不放心，坐在旁边看着我换字。</p>
        <p>下午去了南桥站，候车亭下放着一把红伞，伞柄刻着 L.Q.。那两个字是我自己刻的，手柄上还有一道裂口。伞丢了好几年，不知道怎么又到了这里。我没拿，怕是看错。</p>
        <p>回来时郑主任在印刷间，说最后一版不用我签了。我问那谁签，他只说“明天的人”。我以为是要换班，回办公室看了眼值班表，今晚明明还是我。</p>
        <p>原稿已经另存了一份，文件名没动。明天谁来接班，就让他照着原稿再核一遍，别只看桌上那份清样。</p>
        <p>抽屉里有一张 2005 年的样报，寻人启事那一角被我折过。赵国强三个字还在，只是被黑笔涂了。我用指甲刮了一下，墨没掉。</p>
        <p>主任还让我把“失踪”换成“离家”。我问有没有找到人，他说照结案材料写。我改了，另存的那份没改，家属说过什么也都留在里面。</p>
        <div class="scene-photo" style="margin:12px 0"><img src="assets/forum_crt.jpg" alt="夜色中的编辑室旧电脑"><div class="cap">编辑室旧电脑 · 资料照片</div></div>
        <p>印刷间在三楼，窗户对着南桥站。刚才往外看，候车亭那里还有一点红色，雾太大，看不清是不是那把伞。</p>
        <p>拿钥匙的时候，发现红伞就在抽屉里，伞柄裂口和下午看见的一样。我没有带它回来，也没见谁进过办公室。先写在这里，等老周回来问问他。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm)">（未发布草稿的其他记录随 NQ-1107 主题缓存封存。）</p>
        <div class="more">${L('/blog/guestbook', '去留言本 →')}　${L('/blog/post/redpork', '上一篇：红烧肉')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>关于</h3><p style="font-size:var(--fs-sm);line-height:1.8">林秋，沅川晚报夜班编辑。不上夜班的时候，写一点排版和菜谱。</p></div></aside>
    </div>
  </div>`
};

PAGES['/blog/post/film'] = {
  site: 'blog', title: '影评：雾中风景 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">影评：雾中风景<small>2009-10-30 · 影评 · 阅读 56</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/guestbook', '留言本')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:400px">
        <p>电视台午夜放《雾中风景》，我值完夜班回家看了一半。雾里的孩子一直走，走到海边也没有找到父亲。</p>
        <p>南桥站的雾也是这个颜色。司机说看不见站台，所以不停。可站台上明明站着人，只是没有影子。</p>
        <p>影评写到这里写不下去了。明天还要排讣告，留白要够。</p>
        <p style="font-size:var(--fs-sm);color:#6f6557">（评论区已关闭。最后一条评论来自“夜班”：在。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/bus/line/17', '17 路时刻表')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>分类</h3>${L('/blog', '影评')}${L('/blog', '夜班日记')}</div></aside>
    </div>
  </div>`
};

 
PAGES['/bus/driver-notice'] = {
  site: 'bus', title: '驾驶员通知 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">驾驶员通知<small>内部 · 2005—2008</small></div><div class="scene-note" style="color:#c9dfd2">17 路车队</div></div>
      <div class="bus-body">
        <p><b>2005-03-11</b>　因大雾，末班车（23:40）临时停运，次日恢复。当班驾驶员日志：南桥站无人下车。</p>
        <p><b>2006-03-11</b>　雾。末班车正常。日志：南桥站无人下车。</p>
        <p><b>2007-08-02</b>　雾。末班车正常。日志：南桥站无人下车。</p>
        <p><b>2008-12-19</b>　雾。末班车正常。日志：南桥站无人下车。</p>
        <p><b>2009-03-12</b>　晴。末班车正常。日志：南桥站无人下车。候车亭有一把红伞，伞骨新换过。</p>
        <p><b>2009-10-31</b>　雾。末班车未停。有乘客投诉站台有人招手。投诉编号 0311，已回复“监控无人”。</p>
        <p><b>2009-11-07</b>　晴。末班车正常。日志：南桥站无人下车。回场后，后排发现保温桶一只，内有余温。</p>
        <div class="bus-note">车队提醒：南桥站为终点站，22:00 后只下不上；夜间行车遇雾，按调度室指令执行。</div>
        <p style="margin-top:12px">${L('/bus/lines', '← 返回线路查询')}　${L('/bus/complaint', '投诉回复')}　${L('/bus/lost', '失物招领')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/bus/complaint'] = {
  site: 'bus', title: '投诉回复 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">投诉回复<small>服务监督 · 2009</small></div><div class="scene-note" style="color:#c9dfd2">编号 0311</div></div>
      <div class="bus-body">
        <div style="border:1px solid #a9bfb2;background:rgba(255,255,255,.7);padding:12px;margin-bottom:10px">
          <b>市民来信</b><br>10 月 31 日 23:40，17 路末班车经过南桥站没有停车。站台上有人招手。请解释。
        </div>
        <div style="border:1px solid #a9bfb2;background:rgba(255,255,255,.7);padding:12px">
          <b>车队回复</b><br>经调取监控，当晚南桥站无乘客候车。驾驶员按规程未停靠。感谢您对公交事业的关心。
        </div>
        <table class="bus-table" style="margin-top:10px">
          <tr><th>工单编号</th><th>受理日期</th><th>线路</th><th>办理时限</th><th>办理结果</th></tr>
          <tr><td>0311</td><td>2009-11-01</td><td>17 路</td><td>7 个工作日</td><td>已回复</td></tr>
        </table>
        <p style="margin-top:12px;font-size:var(--fs-sm);color:#5a4036">附注：来信人未留姓名及联系方式，工单已按匿名件归档。</p>
        <p style="margin-top:12px">${L('/bus/lines', '← 返回线路查询')}　${L('/bus/driver-notice', '驾驶员通知')}　${L('/forum/thread/1', '论坛讨论')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/bus/route'] = {
  site: 'bus', title: '17 路线路图 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">17 路线路图<small>火车站 → 南桥站（终点）</small></div><div class="scene-note" style="color:#c9dfd2">票价 1 元 · 月票有效</div></div>
      <div class="bus-body">
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0">
          ${['火车站','市政府','纺织厂','工人新村','桥头','老街','南桥站'].map((x,i)=>`<span style="padding:5px 9px;border:1px solid #7e9a8d;background:${i===6?'#f6e3c4':'rgba(255,255,255,.7)'};font-size:var(--fs-sm)">${x}</span>${i<6?'<span style="color:#5f7d6d">—</span>':''}`).join('')}
        </div>
        <p>火车站首班 05:08、末班 23:08 发车，分别于 05:40、${I('bus_time', '23:40')} 抵达南桥站终点。夜间 22:00 后，南桥站只下不上。</p>
        <table class="bus-table">
          <tr><th>序号</th><th>站名</th><th>首班到站</th><th>末班到站</th><th>换乘</th></tr>
          <tr><td>1</td><td>火车站</td><td>05:08</td><td>23:08</td><td>长途客运站</td></tr>
          <tr><td>2</td><td>市政府</td><td>05:13</td><td>23:13</td><td>3 路 / 8 路</td></tr>
          <tr><td>3</td><td>纺织厂</td><td>05:18</td><td>23:18</td><td>厂区通勤</td></tr>
          <tr><td>4</td><td>工人新村</td><td>05:23</td><td>23:23</td><td>—</td></tr>
          <tr><td>5</td><td>桥头</td><td>05:28</td><td>23:28</td><td>—</td></tr>
          <tr><td>6</td><td>老街</td><td>05:34</td><td>23:34</td><td>—</td></tr>
          <tr class="last"><td>7</td><td>南桥站</td><td>05:40</td><td>23:40</td><td>17 路终点</td></tr>
        </table>
        <div class="bus-note">沿线共 7 站，单程 32 分钟。首末班时间以站牌为准，线路调整提前 3 日公告。</div>
        <p style="margin-top:12px">${L('/bus/lines', '← 返回线路查询')}　${L('/bus/lost', '失物招领')}　${L('/portal/archive', '2005 年旧刊')}</p>
      </div>
    </div>
  </div>`
};

 
PAGES['/company/news'] = {
  site: 'company', title: '集团新闻 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">集团新闻<small>NEWS · 2005—2009</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/bid', '招标公告')}　${L('/company/speech', '董事长致辞')}</div></div>
      <div class="company-body">
        <p>· 2009-11　南桥花园一期进入交付准备，集团获评“优秀城市建设者”。</p>
        <p>· 2009-10　南桥花园一期进入扫尾阶段，3 号楼完成最后一次夜间浇筑。</p>
        <p>· 2009-09　集团向市档案馆移交 2005—2008 年项目资料，共 14 箱。</p>
        <p>· 2008-12　集团开展冬季安全生产检查，所有项目“零事故”。</p>
        <p>· 2007-08　南桥花园一期 3 号楼完成第 14 次夜间连续浇筑，确保工期。</p>
        <p>· 2006-03　集团召开表彰大会，马国强同志获“夜间施工先进个人”。</p>
        <p>· 2005-03　南桥花园一期奠基。董事长马国栋表示，要让南桥人住上好房子。</p>
        <p style="margin-top:12px;font-size:var(--fs-sm);color:#5e6e7a">注：2005 年 3 月的新闻稿仅保留标题，正文“因故撤稿”。</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/delivery', '一期交付公告')}　${L('/company/internal-memo', '内部备忘录')}　${L('/company/gallery', '员工风采')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/company/bid'] = {
  site: 'company', title: '招标公告 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">招标公告<small>TENDER · 南桥花园一期</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/news', '集团新闻')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">南桥花园一期 3 号楼地基加固工程招标</h2>
        <table class="project-table">
          <tr><th>项目</th><th>内容</th></tr>
          <tr><td>招标单位</td><td>南桥建设集团工程部</td></tr>
          <tr><td>联系人</td><td>马国强　电话 8823-1107</td></tr>
          <tr><td>工期</td><td>2005-03-11 至 2005-03-12（夜间施工）</td></tr>
          <tr><td>状态</td><td style="color:#a6492e">已终止（未说明原因）</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">补充说明：本工程采用“整体浇筑”工艺，施工期间禁止无关人员进入 3 号楼基坑。</p>
        <h3 style="margin-top:16px;font-family:var(--serif);font-size:var(--fs-h3);color:#12354f">近期招标</h3>
        <table class="project-table">
          <tr><th>编号</th><th>项目</th><th>公告日期</th><th>状态</th></tr>
          <tr><td>NQ-2005-03</td><td>3 号楼地基加固工程</td><td>2005-03-10</td><td>已终止</td></tr>
          <tr><td>NQ-2009-10</td><td>南桥花园一期景观绿化</td><td>2009-10-20</td><td>招标中</td></tr>
          <tr><td>NQ-2009-11</td><td>南桥花园二期土方工程</td><td>2009-11-02</td><td>招标中</td></tr>
        </table>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/staff', '员工工资表')}　${L('/archive/doc/A-17', '档案馆案卷')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/company/speech'] = {
  site: 'company', title: '董事长致辞 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">董事长致辞<small>CHAIRMAN · 马国栋</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/news', '集团新闻')}　${L('/company/projects', '项目展示')}</div></div>
      <div class="company-body">
        <div class="slogan" style="font-family:var(--sans);font-size:var(--fs-xs);letter-spacing:.22em;color:#b28a45;margin-bottom:8px">让城市更美好</div>
        <p>南桥这地方，我熟。三十年前我在这儿挑过砖。拆旧房不是把记忆拆掉，是把人挪到安全的地方。</p>
        <p>十一年，42 万平方米，1,860 户。数字不大，一户一户算，都是人命关天。有人说我们急。急，是因为楼等不起。</p>
        <p>网上那些话，我不跟着吵。集团做事，看结果。南桥人把房子交给我们，我们得把事办稳。</p>
        <p style="font-size:var(--fs-sm);color:#5e6e7a">（致辞末尾原有一句“感谢郑维总编辑多年来的支持”，2009 年 11 月修订时删除。）</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/bid', '招标公告')}　${L('/portal/obituaries', '晚报讣告')}</p>
      </div>
    </div>
  </div>`
};

 
HIDDEN['/archive/case-closed'] = {
  site: 'archive', title: '结案卷宗 - 市城建档案馆',
  requires: [],
  requiresAny: ['victim_name', 'pattern'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">结案卷宗<small>2006—2008 · 南桥站系列</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-dossier">
        <div class="stamp">已结案</div>
        <h2>南桥站系列失踪案结案报告</h2>
        <div class="doc-no">案卷号 B-09 · 归档 2008-12-31</div>
        <p>周小云、李红、陈静三人，分别于 2006-03-11、2007-08-02、2008-12-19 夜间失踪。三人均为外来务工人员，无本地家属，无目击者。</p>
        <p>经查，三人失踪前均与南桥建设集团存在劳资纠纷。集团方面称已妥善处理。因证据不足，本案以“离家出走”结案。</p>
        <p>卷宗调阅人：郑维（晚报方面）　协办：南桥派出所</p>
        <p>附：三人失踪前的考勤记录均显示“正常出勤”，失踪当日无请假、无早退。三人宿舍物品均未带走。三个失踪夜之后，公交登记簿分别记有红伞、黑雨鞋、公交卡三件失物。公交卡号与陈静的记录相符；其余物品是否属于失踪者，未见认领材料。</p>
        <p>又附（2009 年并卷时加入）：2005 年赵国强失踪案的申诉材料随本卷保管，仅作交叉索引，不改变 2008 年各案的结案结论，也不代表已重新并案侦查。家属赵敏多次申诉，均未获书面答复。</p>
        <p>补充说明：结案报告共 12 页，归档时抽出 2 页，剩余 10 页。抽出页的目录仍保留：“第 3 页 消防验收”“第 4 页 证人证言”。目录上的字，和正文不是同一台打字机打的。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">页边铅笔字：“第 3 页？”</p>
      </div>
      <p style="margin-top:12px">${L('/archive/missing', '失踪人口卷宗')}　${L('/archive/case-detail', '询问笔录（节选）')}　${L('/archive/map', '馆藏地图')}　${L('/archive', '返回检索')}</p></div>
    </div>
  </div>`
};

PAGES['/archive/map'] = {
  site: 'archive', title: '馆藏分布与查档导航 - 市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">馆藏地图<small>ARCHIVE MAP · 1990—2009</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">
          <div style="border:1px solid #b3ad93;background:#f7f3e4;padding:12px;font-size:var(--fs-sm);line-height:1.9"><b>A 区 · 城市建设</b><br>A-17　南桥花园一期事故卷（缺第 3 页）<br>A-18　南桥片区改造规划<br>A-19　17 号商住楼验收</div>
          <div style="border:1px solid #b3ad93;background:#f7f3e4;padding:12px;font-size:var(--fs-sm);line-height:1.9"><b>B 区 · 公安协查</b><br>B-09　南桥站系列失踪案（已结案）<br>B-10　${L('/archive/personnel', '2005 年 3 月工地人员登记')}<br>B-11　${L('/archive/zhaoguoxiang', '赵国强寻人记录')}</div>
          <div style="border:1px solid #b3ad93;background:#f7f3e4;padding:12px;font-size:var(--fs-sm);line-height:1.9"><b>C 区 · 报刊</b><br>C-01　沅川晚报 1987—2009<br>C-02　2005-03-12 旧刊（第 2 版残损）</div>
          <div style="border:1px solid #b3ad93;background:#f7f3e4;padding:12px;font-size:var(--fs-sm);line-height:1.9"><b>D 区 · 未编目</b><br>一箱没有编号的工资表。<br>管理员说，是集团送来的。</div>
        </div>
        <p style="margin-top:12px;font-size:var(--fs-sm);color:#7d7662">查档须知：调阅卷宗须提供卷宗号及事由；涉及个人隐私的卷宗，须说明与当事人的关系。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/case-closed', '结案卷宗')}　${L('/archive/ledger-b09', '接警登记簿')}　${L('/portal/archive', '旧刊')}</p>
      </div>
    </div>
  </div>`
};

 
PAGES['/portal/letters'] = {
  site: 'portal', title: '读者来信',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">读者来信<small>LETTERS · 2009 年 11 月</small></div><div class="portal-date">编辑：林秋<br>来信请寄：沅川市南桥路 1 号</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:22px 26px;font-size:var(--fs-body);line-height:2">
      <div style="border-bottom:1px dotted #c8bda9;padding-bottom:10px;margin-bottom:10px">
        <b>南桥的老住户</b>　2009-11-02<br>
        编辑同志：我们 17 号楼的裂缝又大了。居委会说是正常沉降，可我一到晚上就听见墙里有水声。你们能不能来看看？不要只登领导剪彩的照片。
      </div>
      <p style="font-size:var(--fs-xs);color:#6f6557">（另有来信涉及个人隐私，未刊登，原信由编辑部留存。）</p>
      <p style="margin-top:12px">${L('/portal/letters/zhaomin', '赵敏来信（编辑部备份）')}　${L('/portal/letters/worker', '夜班工人的匿名信（编辑部备份）')}　${L('/portal/letters/teacher', '代笔老师的来信（编辑部备份）')}　${L('/portal', '← 返回头版')}</p>
    </div>
  </div>`
};

PAGES['/portal/corrections'] = {
  site: 'portal', title: '更正与致歉',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">更正与致歉<small>CORRECTIONS · 网站备份</small></div><div class="portal-date">最后更新 2009-11-09</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <p><b>更正一</b>　11 月 7 日头版清样《南桥片区改造进入扫尾阶段》中，“17 号商住楼完成安全隐患排查”应为“17 号商住楼完成入户测量”。该清样未签印，更正仅存于网站后台。</p>
      <p><b>更正二</b>　11 月 8 日本报网站讣告《林秋同志生平》中，“因意外去世”被改为“因长期抑郁自杀”。该说法未附医疗证明或家属署名。</p>
      <p><b>更正三</b>　2005 年 3 月 12 日《南桥花园一期 3 号楼暂停施工》一文中，“暂停施工”被改为“正常施工”。原稿已无法核对，本条仅为后台修改记录。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557">（更正二、更正三的后台发布人为郑维；更正一未发布。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/obituaries', '讣告栏')}　${L('/portal/letters', '读者来信')}</p>
    </div>
  </div>`
};

PAGES['/portal/contact'] = {
  site: 'portal', title: '联系我们',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">联系我们<small>CONTACT</small></div><div class="portal-date">沅川晚报社</div></div>
    <div style="max-width:var(--article-max);margin:20px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <p><b>地址</b>　沅川市南桥区南桥路 1 号（南桥站步行 5 分钟）</p>
      <p><b>电话</b>　8823-1107（总机）　8823-1108（广告部）</p>
      <p><b>值班编辑</b>　林秋　23:00—次日 01:00</p>
      <p><b>来信</b>　请注明“读者来信”，恕不退稿。</p>
      <p style="color:#6f6557">2009 年 11 月 8 日起，本报总机无人接听。邮件仍可投递，门卫会代收。</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/about', '关于本报')}</p>
    </div>
  </div>`
};

PAGES['/portal/news/2'] = {
  site: 'portal', title: '17 号商住楼完成入户测量',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">沅川晚报<small>民生 · 2009-11-06</small></div><div class="portal-date">第 3 版</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.55);border:1px solid #c9bda8;padding:20px 24px">
      <div class="headline">17 号商住楼完成入户测量</div>
      <div class="scene-note" style="margin:6px 0 12px">本报记者 郑维</div>
      <p style="font-size:var(--fs-body);line-height:2;text-align:justify">本报讯　南桥老街 17 号商住楼昨日完成入户测量。南桥建设集团表示，测量结果将作为后续安置补偿的依据，预计月底前完成签约。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">针对部分住户反映的墙体开裂问题，集团工程部回应称，系旧楼正常沉降，不影响结构安全。集团已安排专人巡查。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">本报提醒：如发现异常，可拨打热线 8823-1107。夜间请勿在楼道停留。</p>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}　${L('/portal/news', '相关报道')}　${L('/company', '南桥建设集团')}</p>
    </div>
  </div>`
};

 
PAGES['/forum/board/football'] = {
  site: 'forum', title: '足球版 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">足球版<small>沅川业余联赛 · 版主：桥头阿强</small></div><div class="forum-user">在线 7 人 · 主题 158 · 帖 962<br>游客，欢迎您</div></div>
    <div class="forum-nav">${L('/forum', '论坛首页')}${L('/forum/board/demolition', '拆迁交流')}${L('/forum/board/rent', '租房信息')}${L('/forum/board/football', '足球版')}${L('/forum/recover', '站务公告')}</div>
    <div style="max-width:var(--article-max);margin:10px auto 0">
      <div class="forum-toolbar">
        <span>版主：桥头阿强</span><span>主题 158 · 帖 962</span>
        <span class="sp"></span>
        <button class="btn-old" type="button">发起活动</button>
        <button class="btn-old" type="button">刷新</button>
      </div>
      <table class="forum-table">
        <tr><th>状态</th><th>主题</th><th>作者</th><th>回复 / 查看</th><th>最后发表</th></tr>
        <tr><td><span class="tag-top">置顶</span></td><td><span class="ttl">南桥联队 2009 秋季赛程与场地安排</span></td><td>桥头阿强</td><td>8 / 246</td><td class="meta">10-02 18:00<br>桥头阿强</td></tr>
        <tr><td>—</td><td><span class="ttl">周日南桥联队还缺两个人</span></td><td>桥头阿强</td><td>18 / 203</td><td class="meta">11-07 21:12<br>老南桥</td></tr>
        <tr><td>—</td><td><span class="ttl">老水泥厂那块场地还能踢吗</span></td><td>老南桥</td><td>7 / 91</td><td class="meta">11-06 20:35<br>桥头阿强</td></tr>
        <tr><td>—</td><td><span class="ttl">求购 42 码碎钉球鞋</span></td><td>夜班工人</td><td>2 / 34</td><td class="meta">11-05 19:08<br>匿名</td></tr>
        <tr><td>—</td><td><span class="ttl">联赛第 9 轮比分汇总</span></td><td>球场边</td><td>11 / 128</td><td class="meta">11-02 22:41<br>桥头阿强</td></tr>
      </table>
      <div class="forum-pager"><span>共 158 主题 / 8 页</span><span class="sp"></span><span class="pg">上一页</span><span class="on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">…</span><span class="pg">下一页</span></div>
      <div class="forum-panel" style="margin-top:10px"><div class="inner">
        本周日 15:00，南桥联队对纺织厂队，场地在南桥站后侧空地。雨天顺延，以版内通知为准。<br>
        <span style="color:#66737d">场地由南桥建设集团代管，使用前请与版主登记。</span>
      </div></div>
      <p style="margin-top:10px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/forum/board/demolition', '拆迁交流')}　${L('/bus/route', '17 路线路图')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/2'] = {
  site: 'forum', title: '17 路末班车到底几点 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">17 路末班车到底几点<small>南桥站 · 第 2 页</small></div><div class="forum-user">${L('/forum', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：夜班工人</span><span>2009-11-04 22:10</span></div><div class="post-body">
        站牌上写 23:40，可司机有时候 23:35 就过去了。到底按哪个？我下班赶不上。
        <div class="sig">夜班工人 · 17 路常客</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：老南桥</span><span>2009-11-04 22:26</span></div><div class="post-body">
        按站牌。司机说南桥站是终点，没人下车就不停。你最好提前到。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：匿名</span><span>2009-11-05 00:03</span></div><div class="post-body">
        我上周坐末班，明明看见站台有人招手，司机没停。那人穿米色风衣，脸看不清。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：夜班</span><span>2009-11-05 23:59</span></div><div class="post-body" style="color:#6f6557">在。</div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：linqiu</span><span>2009-11-07 23:57</span></div><div class="post-body">
        麻烦把 2 楼说的日期发我。我在整理南桥站的稿子。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>5 楼：老南桥</span><span>2009-11-07 23:58</span></div><div class="post-body">
        我开过几年 17 路。雾天南桥站不停，是死规定。2005 年 3 月以后加的。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>6 楼：匿名</span><span>2009-11-07 23:58</span></div><div class="post-body">
        什么死规定？谁加的？
      </div></div>
      <div class="thread-post"><div class="post-head"><span>7 楼：老南桥</span><span>2009-11-07 23:59</span></div><div class="post-body">
        不知道。文件在调度室，锁着。开会时口头说的，不许写进日志。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>8 楼：夜班</span><span>2009-11-07 23:59</span></div><div class="post-body" style="color:#6f6557">够了。</div></div>
      <div class="thread-post"><div class="post-head"><span>9 楼：linqiu</span><span>2009-11-07 23:59</span></div><div class="post-body">
        请问规定原文在哪里能看到。我想核一下时间。
      </div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/bus/line/17', '17 路时刻表')}　${L('/bus/dispatch', '调度室日志')}　${L('/forum/thread/1', '相关主题')}</p>
    </div>
  </div>`
};

 
PAGES['/blog/post/recipe-cabbage'] = {
  site: 'blog', title: '梅干菜烧肉 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">梅干菜烧肉<small>2009-10-18 · 菜谱 · 阅读 31</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/redpork', '红烧肉')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:380px">
        <p>梅干菜先泡开，洗三遍，沙子很多。五花肉切大块，焯水，锅里不放油，把肥肉那面朝下，慢慢逼出油。</p>
        <p>他以前说，梅干菜要放糖，不放糖发苦。我总记不住，每次都要问。后来他不在了，我就自己试，试到最后也不知道对不对。</p>
        <p>炖四十分钟，收汁。锅底的汤是黑的，像印刷间的油墨。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm)">（这篇没有写完。草稿箱里还有一段：“如果他回来吃饭，我就——”后面是空白。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/blog/guestbook', '留言本')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>分类</h3>${L('/blog/post/redpork', '菜谱')}${L('/blog/post/booklist', '旧书单')}</div></aside>
    </div>
  </div>`
};

PAGES['/blog/post/booklist'] = {
  site: 'blog', title: '旧书单 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">旧书单<small>2009-09-30 · 读书 · 阅读 44</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/film', '影评')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:380px">
        <p>最近在旧书摊上买到一本 1987 年的《沅川地方志》，扉页有前主人的名字，被涂掉了。书里夹着一张 2005 年的公交票。</p>
        <p>地方志写到南桥：“南桥者，旧城南门之桥也。桥下曾有河，河填于九十年代。”原来现在的地基下面，以前是河。</p>
        <p>书里还夹了一张纸条，上面写着：“三号楼下面还有一层。”字迹和借书卡上的不一样。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm)">（书已归还旧书摊。摊主说，这本书是有人特意送来的。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/archive/map', '档案馆馆藏地图')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/portal/archive', '2005 年旧刊')}${L('/bus/route', '17 路线路图')}</div></aside>
    </div>
  </div>`
};

 
PAGES['/bus/fare'] = {
  site: 'bus', title: '票价与 IC 卡 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">票价与 IC 卡<small>FARE · 2009</small></div><div class="scene-note" style="color:#c9dfd2">17 路</div></div>
      <div class="bus-body">
        <table class="bus-table">
          <tr><th>票种</th><th>价格</th><th>说明</th></tr>
          <tr><td>普通票</td><td>1.00 元</td><td>上车投币，不设找零</td></tr>
          <tr><td>月票</td><td>45.00 元</td><td>限本人使用，照片页需盖章</td></tr>
          <tr><td>IC 卡</td><td>0.90 元</td><td>可在南桥站充值</td></tr>
          <tr class="last"><td>夜班职工票</td><td>0.50 元</td><td>需单位证明。2009 年起停办</td></tr>
        </table>
        <div class="bus-note">IC 卡遗失请到南桥站调度室登记。2008 年 12 月 20 日拾到一张卡，卡号 0311，至今无人认领。</div>
        <h3 style="margin-top:16px;font-family:var(--serif);font-size:var(--fs-h3);color:#24433f">IC 卡服务点</h3>
        <table class="bus-table">
          <tr><th>服务点</th><th>地址</th><th>营业时间</th><th>业务</th></tr>
          <tr><td>南桥站调度室</td><td>南桥站候车亭东侧</td><td>06:00—22:00</td><td>售卡 / 充值 / 挂失</td></tr>
          <tr><td>火车站售票厅</td><td>火车站广场 3 号窗口</td><td>07:00—19:00</td><td>售卡 / 充值</td></tr>
        </table>
        <p style="margin-top:8px;font-size:var(--fs-sm)">退卡：卡内余额不足 10 元可当场退还；卡面损坏的，收取工本费 10 元。</p>
        <p style="margin-top:12px">${L('/bus/lines', '← 返回线路查询')}　${L('/bus/notice-2005', '2005-03-11 停运通知')}　${L('/bus/lost', '失物招领')}　${L('/bus/route', '线路图')}</p>
      </div>
    </div>
  </div>`
};

 
PAGES['/company/projects/3'] = {
  site: 'company', title: '3 号楼工程日志 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">3 号楼工程日志<small>BUILDING 3 · 2005</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/news', '集团新闻')}</div></div>
      <div class="company-body">
        <table class="project-table">
          <tr><th>日期</th><th>施工内容</th><th>值班</th><th>备注</th></tr>
          <tr><td>2005-03-09</td><td>地基验收</td><td>马国强</td><td>消防通道宽度不足，待整改</td></tr>
          <tr><td>2005-03-10</td><td>钢筋绑扎</td><td>马国强</td><td>夜班 6 人</td></tr>
          <tr class="fake"><td>2005-03-11</td><td>混凝土浇筑</td><td>马国强</td><td>连续浇筑 11 小时，无异常</td></tr>
          <tr><td>2005-03-12</td><td>场地清理</td><td>—</td><td>家属来访，已劝离</td></tr>
          <tr><td>2005-03-13</td><td>停工</td><td>—</td><td>“地基加固”</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">注：3 月 11 日浇筑记录原为手写，2009 年 10 月补录时改为打印。补录人：集团办公室。</p>
        <p style="margin-top:10px">日志背面有一行铅笔字：“人没有出来。别写。”</p>
        <p style="margin-top:12px">${L('/company/projects', '← 返回项目大事记')}　${L('/company/pour-log', '原始浇筑记录')}　${L('/company/staff', '工资表')}　${L('/archive/doc/A-17', '案卷 A-17')}</p>
      </div>
    </div>
  </div>`
};

 
PAGES['/archive/reading-room'] = {
  site: 'archive', title: '阅览须知 - 市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">阅览须知<small>READING ROOM · 1990—2009</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body">
        <div class="scene-photo"><img src="assets/archive_shelves.jpg" alt="档案馆库房"><div class="cap">C 区 · 报刊库 · 2009</div></div>
        <div class="doc doc-dossier" style="margin-top:10px">
        <div class="stamp">阅览室</div>
        <h2>查档须知</h2>
        <div class="doc-no">1990 年制定 · 2009 年 10 月修订</div>
        <p>一、查档请出示有效证件，填写调阅单。未编目卷宗不对外。</p>
        <p>二、涉及个人隐私、在办案件或内部审计的卷宗，须经原单位同意。</p>
        <p>三、不得撕页、涂改、折角。发现缺页请立即告知管理员。</p>
        <p>四、阅览室开放时间：周一至周五 09:00—16:30。夜间不开放。</p>
        <p>五、2005 年 3 月事故卷（A-17）第 3 页缺失，已在 2009 年 10 月登记。调阅者如发现该页，请交回。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">管理员批注：10 月 26 日，晚报林同志复印缺页说明一张。30 日又来，复印了旧调阅登记一张。她问第 3 页有没有人补交过，我说没有。她说回报社查另一份。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">又批注：11 月 8 日，晚报郑同志来，把 A-17 的调阅单收走了。他说，林同志的事，报社统一处理。</p>
      </div>
      <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/map', '馆藏地图')}　${L('/archive/case-closed', '结案卷宗')}</p></div>
    </div>
  </div>`
};

 
PAGES['/portal/news/3'] = {
  site: 'portal', title: '记者手记：三个雾夜',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">记者手记<small>未刊稿 · 2009-11-07</small></div><div class="portal-date">林秋<br>第 1 页 / 共 2 页</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.6);border:1px solid #c9bda8;padding:24px 28px">
      <div class="headline" style="font-size:var(--fs-h2)">三个雾夜</div>
      <div class="scene-note" style="margin:6px 0 14px">本报记者 林秋　2009-11-07 23:40</div>
      <p style="font-size:var(--fs-body);line-height:2;text-align:justify">第一个雾夜是 2006 年 3 月 11 日，周小云，23 岁，工地食堂帮工；她最后出现的地方是南桥站候车亭，手里拎着一个保温桶。第二天，站台上多了一把红伞，伞柄刻着 L.Q.，没有人认领。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">第二个雾夜是 2007 年 8 月 2 日，李红，31 岁，清洁工，她的考勤卡停在 23:38。公交公司的日志写着：南桥站无人下车，可她的雨鞋第二天出现在候车亭，鞋底有水泥。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">第三个雾夜是 2008 年 12 月 19 日，陈静，27 岁，货车调度员，她的公交卡在末班车上被捡到，卡号 0311；调度室说，她当晚没有请假，也没有打卡。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">三个人的共同点：都在南桥建设集团工作，都在南桥站附近失踪，都在雾夜，都被警方写成“离家出走”；她们的工牌在同一天被注销，注销人一栏，签的是同一个名字。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我去问过集团办公室，对方说，时间太久，档案找不到了。我问，为什么三个人的工牌同一天注销，对方说，系统升级。我再问，系统是哪一年升级的，对方挂了电话。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">今晚我又去了南桥站，站台上没有人，只有雾。末班车 23:40 到站，停了两分钟，没有开门，司机隔着玻璃看了我一眼，摇了摇头。我明白他的意思：没有人下车。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">可我就站在站台上。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">回到报社，我把手记交给郑主任。他看完，只改了一个字：把“失踪”改成“离家”。他说，这样稳妥；我问他，稳妥给谁看，他没有回答，把稿子放进了抽屉。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（手记到此中断。第 2 页缺失。编辑批注：暂缓刊发，等郑总签字。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/archive/missing', '失踪人口卷宗')}　${L('/bus/line/17', '17 路时刻表')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/3'] = {
  site: 'forum', title: '17 号楼墙里有水声 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">17 号楼墙里有水声<small>拆迁交流 · 第 1 页</small></div><div class="forum-user">${L('/forum/board/demolition', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：老住户</span><span>2009-11-03 21:14</span></div><div class="post-body">
        我家住 17 号楼 3 单元。最近一到夜里十二点，墙里就有水声，像有人在里面走。物业说是沉降，正常！可我问了隔壁，他家也听见了，声音比我还大。
        <div class="sig">老住户 · 在这里住了二十六年</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：桥头阿强</span><span>2009-11-03 21:40</span></div><div class="post-body">
        我家 2 单元也是。声音从地下传上来，像水管，又不像。你们说，会不会跟南桥花园那个地基有关？
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：匿名</span><span>2009-11-03 23:59</span></div><div class="post-body">
        别乱说。17 号楼跟南桥花园隔着一条街。地基是地基，楼是楼。再说了，2005 年那会儿，3 号楼不是停过工吗？
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：老南桥</span><span>2009-11-04 00:12</span></div><div class="post-body">
        我小时候听老人讲，南桥下面原来是河。后来填了，上面才盖的楼。要是真填得不实，地下水是会走的。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：夜班</span><span>2009-11-04 23:59</span></div><div class="post-body" style="color:#6f6557">在。水声不是水。</div></div>
      <div class="thread-post"><div class="post-head"><span>5 楼：linqiu</span><span>2009-11-07 23:52</span></div><div class="post-body">
        楼主，方便的话请拍一张墙角的照片发我。我在查南桥花园的旧档。谢谢。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>6 楼：桥头阿强</span><span>2009-11-07 23:53</span></div><div class="post-body">
        昨晚我又贴墙听了。水声里有金属声，像钢筋在响。不是水管。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>7 楼：匿名</span><span>2009-11-07 23:54</span></div><div class="post-body">
        17 号楼和 3 号楼隔一条街。你们别自己吓自己！
      </div></div>
      <div class="thread-post"><div class="post-head"><span>8 楼：夜班</span><span>2009-11-07 23:59</span></div><div class="post-body" style="color:#6f6557">不是水。</div></div>
      <div class="thread-post"><div class="post-head"><span>9 楼：linqiu</span><span>2009-11-07 23:59</span></div><div class="post-body">
        我明天带录音机来。如果方便，请让我进屋听一下。
      </div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/company/projects/3', '3 号楼工程日志')}　${L('/portal/archive', '2005 年旧刊')}</p>
    </div>
  </div>`
};

HIDDEN['/archive/case-detail'] = {
  site: 'archive', title: '询问笔录（节选） - 市城建档案馆',
  requires: [],
  requiresAny: ['victim_name', 'pattern'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">询问笔录（节选）<small>B-09 · 附件 2</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive/case-closed', '返回结案卷宗')}</div></div>
      <div class="archive-body"><div class="doc doc-qa">
        <div class="stamp">副本</div>
        <h2>南桥站系列失踪案 · 询问笔录</h2>
        <div class="doc-no">2008-12-28 · 南桥派出所</div>
        <p><b>被询问人：马国强（南桥建设集团工地负责人）</b></p>
        <p>问：2005 年 3 月 11 日晚，你在哪里？<br>答：在家。那天工地没施工。<br>问：可工程日志记录当晚连续浇筑十一个小时。<br>答：日志是后补的，写错了。</p>
        <p><b>被询问人：郑维（沅川晚报总编辑）</b></p>
        <p>问：你是否认识赵国强？<br>答：不认识。我是报社的，不管工地。<br>问：事故报告的经办人一栏，为什么是你的名字？<br>答：报社当年做监督报道，我挂名。具体不记得了。</p>
        <p><b>被询问人：赵敏（赵国强之妹）</b></p>
        <p>问：你最后一次见到赵国强是什么时候？<br>答：2005 年 3 月 11 日早上。他说晚上加班，浇完地基就回来。<br>问：你为什么不继续找？<br>答：我找了。他们把我辞了。我还有一个孩子。</p>
        <p>问：你恨他们吗？<br>答：我没力气恨。我只想让我哥的名字上一次报纸。<br>问：如果报纸不能登呢？<br>答：那我就再等一年。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">副本附注：本页节录马国强、郑维、赵敏三人的问答，完整转录另含夜班工人一份。原卷第 4 页为签字页，副本未收录。</p>
      </div>
      <p style="margin-top:12px">${L('/archive/case-closed', '← 返回结案卷宗')}　${L('/archive/interview-full', '询问笔录全文')}　${L('/archive/doc/A-17', '案卷 A-17')}　${L('/portal/letters', '读者来信')}</p></div>
    </div>
  </div>`
};

PAGES['/blog/post/lastword'] = {
  site: 'blog', title: '如果明天没有报纸 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">如果明天没有报纸<small>2009-11-07 23:55 · 夜班 · 阅读 1</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/guestbook', '留言本')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:520px">
        <p>在报社六年，手里过了一千多块版。哪一栏要腾地方，哪张照片得缩小，都有人来交代。讣告倒很少有人催着改，字号是我自己挑的，名字总要再看一遍。</p>
        <p>刚来那年，带我的老师姓郑。他教我，讣告要小，留白要大，名字不能错。他说，人到最后，就剩这么一行字，不能马虎。</p>
        <p>后来他升了总编，再后来，他开始改我的稿子：把“停工”改成“加固”，把“失踪”改成“离家出走”，把“死亡”改成“意外”。我问他为什么，他说，报纸要活。</p>
        <p>今天听说报纸可能办不下去了，也不知道是不是真的。南桥那几件事还没写完，我手上还有几份材料，得想个办法留下来。</p>
        <p>今天下午去印刷间取样报，打印机里还有一张第八版的清样。是讣告，名字是我，拟刊日期是明天。死亡日期空着。我拿去问郑老师，他看了一眼，说旧模板串了行，让我扔掉。我又看了一遍，确实是林秋两个字。</p>
        <p>我把原稿和那张清样的打印记录都另存了。刚才郑老师又来催我签删改版。我没签。等老周回来，我就去楼下给我妈打个电话。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm)">（草稿未发布。系统自动保存于 23:59。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${s.info.includes('thread_real') ? L('/blog/post/0311', '未发布草稿') : '<span style="color:#8c8272">未发布草稿随 NQ-1107 缓存封存</span>'}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/portal/obituaries', '讣告栏')}${s.info.includes('original') ? L('/last-edition', '最后一版') : ''}</div></aside>
    </div>
  </div>`
};

 
PAGES['/404'] = {
  site: '404', title: '无法显示网页',
  render: (s) => `
  <div class="site site-404">
    <div class="ie-head"><div class="ie-icon">×</div><div>沅川晚报 · Internet Explorer</div></div>
    <h1>无法显示网页</h1>
    <p>找不到您所请求的页面。该地址可能有误，或未包含在网站备份中。</p>
    <p>请尝试以下操作：</p>
    <ul style="font-size:var(--fs-sm);line-height:1.9;color:#444;margin-left:20px">
      <li>核对地址后，可使用浏览器上方的刷新按钮重试。</li>
      <li>如果您在地址栏中键入了网址，请确保拼写正确。</li>
      <li>也可以返回站点首页，从栏目目录重新查找。</li>
    </ul>
    <div class="ie-actions"><button class="ie-btn" data-action="back">返回上一页</button><button class="ie-btn" data-route="/portal">返回首页</button></div>
    <div class="ie-detail">HTTP 404 · Not Found<br>Internet Explorer · 本地网页备份</div>
  </div>`
};

PAGES['/403'] = {
 site:'403',title:'当前副本暂不可调阅',render:s=>{
  const r=s.route||'';let reason='该页面不在当前可调阅范围内，或本次会话没有相应权限。';
  const links=[],add=(route,label)=>{if(!links.some(x=>x[0]===route))links.push([route,label]);};
  const previous=(Array.isArray(s.flags?.visitTrail)?s.flags.visitTrail:[]).find(x=>x!==r&&s.seenRoutes?.includes(x)&&(PAGES[x]||HIDDEN[x]));
  if(previous)add(previous,'返回上一份资料');
  if(r.startsWith('/archive/')){reason='工作站尚未匹配到可调阅的副本，请回资料目录核对日期或档号。原文中标出的线索可以点击记入笔记。';add('/archive/recovered','返回工作资料目录');add('/archive','公开馆藏目录');}
  else if(r==='/last-edition'){reason='当前会话尚不能处理待签清样，请在后台查看账号权限和核验状态。';add(s.flags?.cmsRole==='editor'?'/admin/pending':'/admin','查看后台状态');}
  else if(r.startsWith('/company/')){reason='这份内部材料尚不可调阅，可以先核对已经找到的人员或事故记录。';add('/company','返回集团首页');add('/archive/recovered','工作资料目录');}
  else if(r.startsWith('/forum/')){reason='这份留存主题尚不可调阅，可回论坛核对原帖编号。';add('/forum','返回论坛');add('/forum/recover','查询留存主题');}
  else if(r.startsWith('/portal/')){reason='这份编辑部材料尚不可调阅，可以先回看来信目录或已查到的记录。';add('/portal/letters','读者来信');}
  add('/portal','沅川晚报首页');
  return `<div class="site site-403"><div class="scene-note">HTTP 403 · 工作副本 / 访问受限</div><h1>当前副本暂不可调阅</h1><p>${reason}</p><div class="era-denied-links">${links.map(([route,label])=>L(route,label)).join('')}</div></div>`;
 }
};

PAGES['/portal/notice'] = {
  site: 'portal', title: '停刊公告 - 沅川晚报',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">停刊公告<small>NOTICE · 2009-11-08</small></div><div class="portal-date">沅川晚报社<br>第 1 版</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.6);border:1px solid #c9bda8;padding:26px 30px">
      <div class="headline" style="font-size:var(--fs-h2)">《沅川晚报》停刊公告</div>
      <div class="scene-note" style="margin:8px 0 16px">2009 年 11 月 8 日 · 本报社委会</div>
      <p style="font-size:var(--fs-body);line-height:2;text-align:justify">各位读者：因经营困难、纸张价格上涨，本报自 2009 年 11 月 8 日起停刊。已订阅用户可于本月内到南桥路 1 号办理退款，逾期不再受理。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">本报创刊二十二年，共出版 7,986 期。感谢读者多年来的信任。停刊后，本报网站保留三个月，供读者查阅旧闻。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">最后一版（2009-11-07）因故未签印。原稿封存于印刷间，未对外发布。望周知。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">最后一版共 8 版，现存清样 5 版。第 2、5、7 版随原稿封存，未数字化。如需查阅，请与本报总编室联系；总编室自 2009 年 11 月 8 日起无人值班。</p>
      <div style="margin-top:16px;border-top:1px solid #c9bda8;padding-top:12px;font-size:var(--fs-sm);line-height:2">
        <b>2009 年 11 月值班表</b><br>
        总编辑：${I('admin_user', '郑维')}　值班编辑：林秋　广告对接：马先生<br>
        夜班排版：林秋（兼）　校对：空缺　印刷：老周<br>
        <span style="color:#6f6557">备注：11 月 8 日起，夜班编辑岗位不再补员。</span>
      </div>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（公告末尾有一行被裁掉的钢笔字，只剩几个偏旁：“……版……留……”）</p>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}　${L('/portal/news/4', '停刊首日')}　${L('/portal/about', '关于本报')}　${L('/portal/obituaries', '讣告栏')}</p>
    </div>
  </div>`
};

HIDDEN['/portal/feature/17'] = {
  site: 'portal', title: '未刊稿：十七号楼的裂缝',
  requires: [],
  requiresAny: ['thread_real', 'page3'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">未刊稿<small>FEATURE · 2009-11-06</small></div><div class="portal-date">林秋<br>共 1 页</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.58);border:1px solid #c9bda8;padding:24px 28px">
      <div class="headline" style="font-size:var(--fs-h2)">十七号楼的裂缝</div>
      <div class="scene-note" style="margin:6px 0 14px">本报记者 林秋　2009-11-06</div>
      <div class="scene-photo"><img src="assets/corridor_crack.jpg" alt="老楼走廊墙面的裂缝"><div class="cap">17 号楼 3 单元 · 2009-11-05 23:50</div></div>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:12px;text-align:justify">从南桥站往东走三百米，是 17 号商住楼。楼龄二十六年，六层，没有电梯。楼道灯坏了一半，剩下一半在夜里发黄。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">住户老陈领我上到三楼。他指着墙角一道裂缝说，这是今年春天开始有的，先是头发丝那么细，入秋以后能塞进一枚硬币。裂缝从踢脚线向上延伸，中间有一处转折。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">“一到夜里十二点，墙里有水声。”老陈说，“不是水管。水管是哗哗的，这个是……像有人拖着脚走。”</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我问他，物业怎么说。他说，物业说是旧楼沉降，正常；集团说是隔壁工地打桩，也正常。老陈说，裂缝还在变宽。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我下楼的时候，看见楼道口贴着一张新的通知：《南桥花园一期交付在即，感谢老街居民多年来的支持》。落款是南桥建设集团，日期是 2009 年 11 月 5 日。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">通知下面，有人用铅笔写了一行小字：“地基下面还有人。”</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（编辑批注：暂缓刊发。郑总说，等集团那边沟通。批注人：林秋。）</p>
      <p style="margin-top:12px">${L('/portal/feature/17/2', '未刊稿（下） →')}　${L('/portal/news/2', '相关报道：入户测量')}　${L('/forum/thread/3', '论坛：墙里有水声')}　${L('/portal', '← 返回头版')}</p>
    </div>
  </div>`
};

PAGES['/portal/oldtown'] = {
  site: 'portal', title: '南桥旧事 - 沅川晚报',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">南桥旧事<small>COLUMN · 1987—2009</small></div><div class="portal-date">专栏主持：林秋<br>本期刊于 2009-10-24</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.6);border:1px solid #c9bda8;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <div class="headline" style="font-size:var(--fs-h2);margin-bottom:10px">南桥三记</div>
      <p><b>一、桥</b><br>南桥原来是一座石桥，三孔，桥栏上刻着捐建人的名字。九十年代修路，桥拆了，名字也没留下。现在的“南桥站”，站牌立在当时桥头的位置。老人说，站在这里等车，脚底下还是河。</p>
      <p style="margin-top:10px"><b>二、河</b><br>河填于 1994 年。填河用的土，一部分来自城北的取土场，一部分来自拆掉的旧屋。档案馆的老人讲，填河时没有分层夯实，“上面盖楼，底下是空的”。这句话没有人写进任何一份报告。</p>
      <p style="margin-top:10px"><b>三、楼</b><br>2005 年，南桥花园一期在旧河床上动工。3 号楼的地基打了三十七根桩，比设计少了四根。少的那四根，后来用“整体浇筑”补上。补的人，姓马。</p>
      <p style="margin-top:10px">这几段旧事有不少是向南桥的老人打听来的。有老照片或当年修桥资料的读者，欢迎来信补充。</p>
      <p style="margin-top:10px"><b>四、人（未刊）</b><br>写这一记的时候，我在印刷间。窗外是南桥站，站台上有一把红伞。我想写那个撑伞的人，写了三次，都删了。第一次写成记者，第二次写成证人，第三次写成死者。最后我发现，三个都不是她，三个都是我。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（专栏原定连载四期。第四期《人》未及刊出，报社停刊。本段为清样残稿。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/blog/post/booklist', '相关：旧书单')}　${L('/archive/map', '档案馆馆藏')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/4'] = {
  site: 'forum', title: '有人认识赵敏吗 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">有人认识赵敏吗<small>拆迁交流 · 第 1 页</small></div><div class="forum-user">${L('/forum/board/demolition', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：老南桥</span><span>2009-11-05 21:06</span></div><div class="post-body">
        前几天在站台看见一个女人，四十来岁，穿灰外套，手里拿着一张旧照片。她问我认不认识赵国强。我说不认识。她说，那是我哥。
        <div class="sig">老南桥 · 南桥老街 17 号</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：桥头阿强</span><span>2009-11-05 21:33</span></div><div class="post-body">
        赵敏？我认识。以前在集团食堂干过，后来被辞了。她每年三月十二都来站台，站一晚上，天亮就走。保安赶过几次，赶不走。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：匿名</span><span>2009-11-05 22:10</span></div><div class="post-body">
        她哥是不是 2005 年工地那个？听说当时赔了钱，签了字。她怎么还在找。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：桥头阿强</span><span>2009-11-05 22:18</span></div><div class="post-body">
        签什么字。她跟我说过，钱一分没拿到，字也没签。集团说她哥“擅自离岗”，还倒扣了工资。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：夜班</span><span>2009-11-05 23:59</span></div><div class="post-body" style="color:#6f6557">别找了。找不到的。</div></div>
      <div class="thread-post"><div class="post-head"><span>5 楼：linqiu</span><span>2009-11-07 23:49</span></div><div class="post-body">
        赵敏的联系方式我有。她给我写过信。这条帖子请保留到月底，谢谢。
      </div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/portal/letters', '读者来信')}　${L('/blog/guestbook', '夜班编辑室留言本')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/5'] = {
  site: 'forum', title: '2005 年 3 月 11 日那晚谁在工地 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">2005 年 3 月 11 日那晚谁在工地<small>拆迁交流 · 第 1 页</small></div><div class="forum-user">${L('/forum/board/demolition', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：老南桥</span><span>2009-11-03 20:41</span></div><div class="post-body">
        那年我在 3 号楼值夜。11 号晚上下雾，浇筑到一半，下面有人喊。马工让我们把泵车声音开大，别停。后来就不喊了。
        <div class="sig">老南桥 · 曾在 3 号楼值夜</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：匿名</span><span>2009-11-03 21:02</span></div><div class="post-body" style="background:#eef2e9">
        楼主别造谣。那天是消防演习，喊的是口令。集团官网上写过，2005 年 3 月组织过夜间消防演练，还获了奖。
        <div class="sig">（此楼 IP 与集团办公室相同）</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：夜班工人</span><span>2009-11-03 21:20</span></div><div class="post-body">
        消防演习用得着浇十一个小时？我那天在，没看见一个消防员。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：老南桥</span><span>2009-11-03 21:35</span></div><div class="post-body">
        演习的事我不知道。我只知道，第二天早上，基坑边上多了一双胶鞋，是那个钢筋工的。我们谁都没敢捡。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：夜班</span><span>2009-11-03 23:59</span></div><div class="post-body" style="color:#6f6557">演习。都散了。</div></div>
      <div class="thread-post"><div class="post-head"><span>5 楼：linqiu</span><span>2009-11-07 23:51</span></div><div class="post-body">
        楼主，如果你还愿意说，可以给我站内信。我不会写你的名字。
      </div></div>
      <p style="font-size:var(--fs-xs);color:#6f6557;margin-top:10px">相关：${I('fake_fire', '集团声明')}</p>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/company/projects/3', '3 号楼工程日志')}　${L('/portal/archive', '2005 年旧刊')}</p>
    </div>
  </div>`
};

PAGES['/blog/post/mother'] = {
  site: 'blog', title: '母亲的信 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">母亲的信<small>2009-10-12 · 夜班 · 阅读 29</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/lastword', '如果明天没有报纸')}</div></div>
      <div class="blog-main"><div class="blog-post letter" style="min-height:520px">
        <p>我妈不识字。她给我写信，都是让隔壁的小学老师代笔。信很薄，一页纸，开头永远是“秋儿，家里都好”。</p>
        <p>这个月她写来第三封。老师说，你妈最近老问，你是不是在城里受了委屈。我说没有。她说，那你为什么半年不回家。</p>
        <p>我没法跟她说，我值夜班，白天睡觉，睡醒了天又黑了。我也没法跟她说，我排的讣告里，有一个人的名字，被人从版面上拿掉了。</p>
        <p>信的最后，她让老师加了一句：“要是做得不开心，就回来。家里的地还在。”</p>
        <p>我把信夹在样报里，压在键盘底下。每次排到“享年”两个字，就会想起她。她比我矮一个头，站在村口，把手搭在额头上，看车来没来。</p>
        <p>妈，等这一版排完，我就回去。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:14px">（草稿保存于 2009-10-12。未发布。信纸背面有一行小字：“秋儿，你寄回来的钱收到了，别太省。”）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/blog/post/redpork', '上一篇：红烧肉')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>分类</h3>${L('/blog/post/mother', '家书')}${L('/blog/post/redpork', '菜谱')}${L('/blog/post/booklist', '旧书单')}</div></aside>
    </div>
  </div>`
};

PAGES['/blog/post/typo'] = {
  site: 'blog', title: '排字间手记：错字 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">排字间手记：错字<small>2009-11-02 · 排版 · 阅读 18</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/typesetting', '讣告的留白')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:460px">
        <p>排字这行，最怕错字。名字错一个字，家属能记一辈子。</p>
        <p>2005 年 3 月，我排过一块很小的版，右下角，寻人启事。名字是“赵国强”，三个字，我核了三遍。第二天见报，变成了“无名氏”。</p>
        <p>我去问，谁改的。校对说不是他。主任说，上面要求，没有确认身份的人，不能写真名。我说，家属都来过了。他说，家属不算证明。</p>
        <p>那块版后来被收走了。我留了一张清样，夹在字典里。清样上，“赵国强”三个字被人用黑笔涂了，涂得很用力，纸都破了。</p>
        <p>从那以后，我排名字都要多看一眼。可有些名字，不是排错，是被人拿掉的。拿掉的名字，比错字还难补。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:14px">（草稿未发布。文末贴着一张 2005-03-12 的样报残片。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/portal/archive', '2005 年旧刊')}　${L('/company/staff', '工资表')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/blog/post/typesetting', '讣告的留白')}${L('/archive/doc/A-17', '案卷 A-17')}</div></aside>
    </div>
  </div>`
};

PAGES['/bus/dispatch'] = {
  site: 'bus', title: '调度室值班日志 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">调度室值班日志<small>DISPATCH · 2005—2008</small></div><div class="scene-note" style="color:#c9dfd2">17 路 · 南桥站</div></div>
      <div class="bus-body">
        <div class="scene-photo"><img src="assets/dispatch_room.jpg" alt="公交调度室的值班桌与电台"><div class="cap">南桥站调度室 · 23:40</div></div>
        <table class="bus-table" style="margin-top:10px">
          <tr><th>日期</th><th>天气</th><th>末班</th><th>值班记录</th></tr>
          <tr><td>2005-03-11</td><td>雾</td><td>停运</td><td>站台有人等车，劝离。对方不说话。</td></tr>
          <tr><td>2006-03-11</td><td>雾</td><td>正常</td><td>南桥站无人下车。站台有伞。</td></tr>
          <tr><td>2007-08-02</td><td>雾</td><td>正常</td><td>南桥站无人下车。候车亭有鞋。</td></tr>
          <tr><td>2008-12-19</td><td>雾</td><td>正常</td><td>南桥站无人下车。拾到公交卡一张。</td></tr>
        </table>
        <div class="bus-note">2008-12-19 附记：末班车回场后，司机老周在车厢后排发现一个无刻字的保温桶，还是温的。桶里是红烧肉。无人认领，已处理。</div>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5a4036">日志末页贴着一张便条：“以后雾天，南桥站不要停。上面说的。”没有落款。</p>
        <p style="margin-top:12px">${L('/bus/lines', '← 返回线路查询')}　${L('/bus/driver-notice', '驾驶员通知')}　${L('/bus/lost', '失物招领')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/company/statement'] = {
  site: 'company', title: '关于网络不实信息的声明 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">关于网络不实信息的声明<small>STATEMENT · 2009-11-06</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/news', '集团新闻')}　${L('/company/projects', '项目展示')}</div></div>
       <div class="company-body cnotice">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">关于网络不实信息的严正声明</h2>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">近日，个别网络论坛出现针对我集团南桥花园项目的失实言论，称“工地曾发生事故”“地基下埋有人员”等。经核实，上述内容均属谣言。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">一、2005 年 3 月 11 日晚，我集团按计划组织<span class="info" role="button" tabindex="0" data-info="fake_fire">夜间消防演练</span>，未发生任何安全事故。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">二、所谓“三名女工失踪”，系个别离职人员因劳资纠纷散布的不实信息，与集团无关。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">三、南桥花园一期系市优质工程，欢迎社会各界监督。对继续传播谣言者，我集团保留追究法律责任的权利。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">四、个别媒体从业人员未经核实，采信匿名信源，干扰企业正常经营。我集团已向有关部门反映，希望媒体自重。</p>
        <p style="font-size:var(--fs-sm);color:#5e6e7a;margin-top:12px">落款：南桥建设集团办公室　2009 年 11 月 6 日<br>联系电话：8823-1108</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/safety', '安全生产承诺')}　${L('/forum/thread/5', '论坛相关讨论')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/company/safety'] = {
  site: 'company', title: '消防整改回执 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">消防整改回执<small>RECTIFICATION · 2005</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects/3', '3 号楼工程日志')}　${L('/company/bid', '招标公告')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">3 号楼消防通道整改回执</h2>
        <table class="project-table">
          <tr><th>项目</th><th>内容</th></tr>
          <tr><td>验收日期</td><td>2005-03-10</td></tr>
          <tr><td>验收结论</td><td>东侧通道宽度不足，不合格</td></tr>
          <tr><td>整改期限</td><td>2005-03-12 前</td></tr>
          <tr class="fake"><td>整改完成</td><td>${I('fake_rectify', '2005-03-13')}（回执填写日期）</td></tr>
          <tr><td>复查意见</td><td>通道已清理，同意复工</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);line-height:1.9;color:#284a5e">附：整改照片两张（未附）。经办人：马国强。复查人签字：空白。</p>
        <p style="font-size:var(--fs-sm);color:#5e6e7a">附件目录：整改照片 2 张。<br>复查人：________________　复查日期：________________</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/archive/2005-03-11', '事故调查报告')}　${L('/archive/doc/A-17', '第 3 页')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/archive/personnel'] = {
  site: 'archive', title: '2005 年 3 月工地人员登记 - 市城建档案馆',
  requires: [],
  requiresAny: ['date_real', 'page3'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">工地人员登记<small>案卷 B-10 · 2005-03</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-profile">
        <div class="stamp">副本</div>
        <h2>南桥花园一期 3 号楼工地人员登记表</h2>
        <div class="doc-no">2005 年 3 月人员登记 · 2009 年协查整理，失踪备注为后补</div>
        <table class="project-table" style="margin-top:8px">
          <tr><th>姓名</th><th>工号</th><th>工种</th><th>备注</th></tr>
          <tr><td>赵国强</td><td>${I('employee_id', '0311')}</td><td>钢筋工</td><td>3 月 11 日后未登记</td></tr>
          <tr><td>马国强</td><td>0021</td><td>负责人</td><td>夜班带班</td></tr>
          <tr><td>周小云</td><td>0188</td><td>食堂</td><td>2006 年 3 月失踪</td></tr>
          <tr><td>李红</td><td>0176</td><td>清洁</td><td>2007 年 8 月失踪</td></tr>
          <tr><td>陈静</td><td>0212</td><td>调度</td><td>2008 年 12 月失踪</td></tr>
        </table>
        <p style="margin-top:10px">3 月 11 日${I('personnel', '夜班应到 11 人，实到 10 人')}。缺勤一栏写着：“赵国强，未请假。”登记人：马国强。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">页边铅笔字：“实到十人，浇筑却多了一个人的工。多的是谁？”</p>
      </div>
      <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/missing', '失踪人口卷宗')}　${L('/company/staff', '工资表')}　${L('/archive/zhaoguoxiang', '赵国强寻人记录 →')}</p></div>
    </div>
  </div>`
};

HIDDEN['/archive/zhaoguoxiang'] = {
  site: 'archive', title: '赵国强寻人记录 - 市城建档案馆',
  requires: [],
  requiresAny: ['victim_name', 'date_real'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">赵国强寻人记录<small>案卷 B-11 · 2005—2026</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-profile">
        <div class="stamp">续录</div>
        <h2>赵国强失踪寻人记录</h2>
        <div class="doc-no">报案人：赵敏（妹妹）　持续更新</div>
        <p>2005-03-12　赵敏到南桥派出所报案，称其兄赵国强 3 月 11 日晚在工地加班后未归。值班民警记录：“工地称其擅自离岗，建议自行寻找。”</p>
        <p>2005-04-06　赵敏第二次报案，提交工资表复印件。派出所答复：“证据不足，不予立案。”</p>
        <p>2006-03-12　赵敏在南桥站候车亭守夜，被保安劝离。当日记录：“情绪激动，无过激行为。”</p>
        <p>2008-12-20　赵敏第三次报案，并提及三名女工失踪。记录：“并案申请已登记，待上级批复。”</p>
        <p>2009-11-05　赵敏向《沅川晚报》去信。编辑林秋签收。</p>
        <p>${I('eight_years', '2026-03-12')}　记录：“报案人赵敏，照例来访。已告知案件结案。其未离开，在候车亭坐到天亮。”</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">末页批注：此卷 2009 年后无正式归档编号。续录人栏空白。</p>
      </div>
      <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/forum/thread/4', '论坛：有人认识赵敏吗')}　${L('/blog/guestbook', '留言本')}　${L('/forum/user/zhaomin', '赵敏的论坛资料')}</p></div>
    </div>
  </div>`
};

HIDDEN['/portal/meeting'] = {
  site: 'portal', title: '编前会记录 - 沅川晚报',
  requires: [],
  requiresAny: ['page3', 'victim_name'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">编前会记录<small>INTERNAL · 2009-11-07</small></div><div class="portal-date">内部资料<br>记录：林秋</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:#fbf8ee;border:1px solid #9c9281;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <div class="scene-note">时间：2009 年 11 月 7 日 22:10　地点：三楼编前会议室<br>在场：郑维（总编辑）、林秋（夜班编辑）、马先生（广告部）、老周（印刷）</div>
      <p style="margin-top:12px"><b>郑维：</b>明天的头版，南桥的稿子撤下来。换集团的通稿。</p>
      <p><b>林秋：</b>稿子已经排好了。17 号楼的裂缝、3 号楼的地基、三个失踪的女人，都对上了。</p>
      <p><b>郑维：</b>对上了也不能发。你手里那张纸是从报社那份报告上复印的。馆里那一页呢？没有原件，拿什么发？</p>
      <p><b>林秋：</b>馆里缺的就是第 3 页。两次查档我都记着，旧调阅登记上有你的签字。</p>
      <p><b>郑维：</b>（停了一会儿）小林，你今年三十二。你妈还在乡下等你回去。报纸要活，人才活得下去。</p>
      <p><b>马先生：</b>集团那边的意思，南桥花园的广告明年还投。林编辑要是累了，可以休息一段时间。</p>
      <p><b>林秋：</b>最后一版呢？总得有人签。</p>
      <p><b>郑维：</b>最后一版你排。排完放在印刷间，不要签。明天会有人处理。</p>
      <p><b>林秋：</b>“处理”是什么意思？</p>
      <p><b>郑维：</b>就是字面的意思。散会。</p>
      <p style="margin-top:12px;color:#6f6557">（记录到此为止。下一页被撕掉，只剩下装订孔。）</p>
      <p style="margin-top:10px;font-size:var(--fs-sm);color:#6f6557">页边有一行后加的铅笔字：“林秋没有离开会议室。监控在 22:40 断了十七分钟。”</p>
      <p style="margin-top:14px">${L('/portal', '← 返回头版')}　${L('/portal/notice', '停刊公告')}　${L('/blog/post/lastword', '如果明天没有报纸')}　${L('/admin', 'CMS 登录')}</p>
    </div>
  </div>`
};

HIDDEN['/portal/letters/zhaomin'] = {
  site: 'portal', title: '读者来信：赵敏（全文）',
  requires: ['zhaomin'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">读者来信<small>LETTER · 2009-11-05</small></div><div class="portal-date">寄件人：赵敏<br>收件人：林秋</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:#fdfaf1;border:1px solid #c9bda8;padding:26px 30px;font-size:var(--fs-body);line-height:2.1">
      <p>林编辑：</p>
      <p>你好。上次在报社门口，是你给我倒的水。你说你会帮我查。我等了三天，没有等到电话，就自己写了这封信。</p>
      <p>我哥叫赵国强，四川人，2005 年 3 月 11 日晚上在南桥花园 3 号楼加班。那天早上他出门，说浇完地基就回来，还说要给我买一把伞。那天下雾，他怕我下班淋雨。</p>
      <p>我哥手巧，工地上歇着的时候，拿废铁丝在伞柄上刻字，说字要刻得深，雨水才冲不掉。他给我刻过一把，刻的是“敏”，我用了很多年，去年丢了。他自己那把黑伞，伞柄刻着“国”字，出门那天没带，说工地发了新的。后来站台上的红伞，伞柄刻着 L.Q.，那两个字母我不认得，可刻痕很深，跟我哥的手法一个样。</p>
      <p>第二天他没回来，我去工地，门卫说没有这个人；我去派出所，民警说工地讲他擅自离岗。我问，擅自离岗的人，工资表上为什么还记着 3 月 11 日上工，民警说，这个要问工地。</p>
      <p>我又去工地。马国强出来见我，说给我两万块，让我签字，写“自行离岗，与工地无关”。我没有签。我说，我只要见我哥。他说，见不到了。</p>
      <p>我在工地食堂做过半年饭。出事以后，厨师长找我谈话，说集团的意思，让我别再来了，工资结到当天。我问为什么，他说，你哥的事影响不好。我走出食堂，洗菜的大姐塞给我两个冷馒头，让我路上吃。那是 2005 年春天，我最后一次在工地吃饭。</p>
      <p>离开食堂以后，我每年 3 月 12 日都去南桥站等。我想，他要是回来，肯定坐末班车。我等了四年，站台上的伞换了很多把，没有一把是他的。</p>
      <p>去年冬天，我在站台捡到一张公交卡，卡号 0311。我认得这个号，是我哥的工号。卡是热的，像刚有人用过。我交给调度室，他们说无人认领，让我放回去。</p>
      <p>这些年，站台上等车的人换了不少。有拎保温桶的，有穿米色风衣的，我也跟她们说过话。后来有人没再来，报纸登了名字，我才知道出了事。那把红伞倒还在，颜色一年比一年淡。</p>
      <p>今年三月十二日，我又去了。站台多了一个年轻女人，也撑着红伞，站在我常站的地方。她冲我点头，像认识我。我问她等谁，她笑了一下，说，等一个说好回来的人。那把伞的伞柄上，也刻着 L.Q.。我当时没问她叫什么，现在想起来，还是觉得那把伞奇怪。</p>
      <p>林编辑，我不是来要赔偿的。我就想知道我哥到底去哪儿了。你要登报的话，写他的全名吧，赵国强，三十四岁，在工地做钢筋的。</p>
      <p>如果这件事太难，你就当没收到这封信。你还年轻，别把自己搭进去。</p>
      <p>这封信就写到这儿吧。你要是查到什么，给我打个电话。</p>
      <p style="text-align:right">赵敏　2009 年 11 月 5 日</p>
      <p style="font-size:var(--fs-sm);color:#6f6557">（信封背面有一行字：“你上次撑的红伞，伞柄刻着 L.Q.。那两个字，我哥也会刻。”）</p>
      <p style="margin-top:12px">${L('/portal/letters', '← 返回读者来信')}　${L('/archive/zhaoguoxiang', '赵国强寻人记录')}　${L('/forum/thread/4', '论坛：有人认识赵敏吗')}</p>
    </div>
  </div>`
};

HIDDEN['/blog/post/notebook'] = {
  site: 'blog', title: '采访笔记：南桥站 - 夜班编辑室',
  requires: [],
  requiresAny: ['page3', 'thread_real'],
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">采访笔记：南桥站<small>2009-10-31 · 未整理 · 仅自己可见</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/lastword', '如果明天没有报纸')}</div></div>
      <div class="blog-main"><div class="blog-post diary" style="min-height:620px">
        <p><b>10 月 26 日　档案馆</b><br>调 A-17。管理员说第 3 页缺失，登记本上有郑维的签字。我复印了缺页说明，夹在采访本里。复印机卡了一次纸，纸上有前一个人的影子，像一张脸。</p>
        <p><b>10 月 28 日　17 号楼</b><br>三楼老陈家，裂缝从踢脚线到窗台。夜里十二点有水声。老陈让我贴墙听，我听见了，不是水，是沙子往下漏的声音。楼道口贴着集团的交付通知，下面有人写“地基下面还有人”。</p>
        <p><b>10 月 29 日　南桥站 23:40</b><br>末班车进站，停了两分钟，没有开门，司机隔着玻璃看我，摇头。站台上只有我，可我回头看监控，监控里站台是空的，我站的地方，显示是候车亭的雨棚。</p>
        <p><b>10 月 30 日　档案馆</b><br>又查了一次，第 3 页还是没有。这次把旧调阅登记复印下来。管理员说，2005 年的报告还送过一份到报社。</p>
        <p><b>10 月 30 日　集团前台</b><br>问 2005 年工资表，前台说档案在搬家时丢了。我问，那为什么档案馆有副本，她说，那你去问档案馆。她桌上的台历停在 3 月 11 日，一直没有翻。</p>
        <p><b>10 月 30 日　印刷间</b><br>老周在擦机器。他说，2005 年 3 月 12 日凌晨，加印过一批寻人启事，印了五千份，天亮前全被收走。他留了一张，夹在机器底下。他让我别写是他给的。回编辑室翻了旧来稿，2005 年送报社的那份报告还在。我只复印了第 3 页，原件放回旧卷。</p>
        <p><b>10 月 31 日　夜雨</b><br>从报社出来，雨下得很急。我在南桥站的雨棚下躲雨，站到末班车进站。车没有停，司机隔着玻璃冲我点了一下头。我低头，看见脚边有一把红伞，伞柄朝上，像有人刚把它放下。我没敢捡，就让它留在原地了。</p>
        <p><b>备忘</b><br>1. 馆藏原卷第 3 页在谁手里（报社副本已留复印件）。<br>2. 三个女人的工牌为什么同一天注销。<br>3. 赵敏的伞，为什么刻着我的名字。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:14px">（笔记到此。最后一页有被水浸过的痕迹，字迹晕开，只剩“别一个人去”五个字。）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/portal/letters/zhaomin', '赵敏的信')}　${L('/archive/2005-03-11', '事故报告')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/blog/post/nightshift', '夜班日记')}${L('/blog/post/typo', '排字手记')}</div></aside>
    </div>
  </div>`
};

PAGES['/company/brochure'] = {
  site: 'company', title: '南桥花园一期宣传册 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">南桥花园一期<small>BROCHURE · 2009</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/speech', '董事长致辞')}</div></div>
       <div class="company-body cbrochure">
        <div class="slogan" style="font-family:var(--sans);font-size:var(--fs-xs);letter-spacing:.22em;color:#b28a45">品质住宅 · 安心生活</div>
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin:6px 0 10px">南桥花园一期<br>南桥人的新家</h2>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">项目位于原南桥老街，总建筑面积 42 万平方米，安置住户 1,860 户。社区绿化率 38%，配套幼儿园、菜场与公交首末站。南桥站步行 5 分钟，17 路末班车 23:40。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">一期 3 号楼采用“整体浇筑”工艺，一次成型，无缝隙，抗震等级高。项目荣获“市优质工程”称号，连续三年“安全生产零事故”。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">2005 年 3 月 18 日，项目举行奠基仪式。董事长马国栋表示：“我们拆掉的是旧房子，留下的是南桥人的记忆。”</p>
        <div style="border:1px solid #b8c6cf;background:#eef4f7;padding:10px 12px;margin-top:12px;font-size:var(--fs-xs);line-height:1.9;color:#5d7280">
          本资料仅供参考，最终以政府批准文件及购房合同为准。本资料最终解释权归南桥建设集团所有。<br>
          印刷日期：2009 年 9 月　·　内部编号 NQ-2009-09
        </div>
        <p style="font-size:var(--fs-sm);color:#5e6e7a;margin-top:12px">（宣传册第 12 页夹着一张勘误单：“奠基日期应为 2005 年 3 月 11 日，原印 3 月 18 日有误。”勘误单未盖章，也没有发出去。）</p>
        <p style="margin-top:12px">${L('/company/projects', '项目大事记')}　${L('/company/statement', '集团声明')}　${L('/portal/feature/17', '未刊稿：十七号楼的裂缝')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/archive/report-full'] = {
  site: 'archive', title: '事故调查报告（公开摘录） - 市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">事故调查报告<small>案卷 A-17 · 公开摘录</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-report">
        <div class="stamp">公开摘录</div>
        <h2>南桥花园一期“3·11”案卷目录</h2>
        <div class="doc-no">2005 年 3 月 · 南桥花园一期 3 号楼 · 原卷共 6 页</div>
        <p><b>开放范围</b><br>开放目录、缺页登记及借阅记录。其余材料按馆内规定办理。</p>
        <p><b>卷内目录</b><br>第 1 页　封面与收档单<br>第 2 页　现场记录<br>第 3 页　消防验收记录<br>第 4 页　证人证言<br>第 5 页　处理建议<br>第 6 页　落款与附件</p>
        <p style="color:#a6492e"><b>第 3 页缺失。</b>缺页未补。2009-10-26 林秋（晚报）：复印缺页说明；2009-10-30 林秋（晚报）：复印旧调阅登记。两次均未复制馆藏第 3 页。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">收档备注：“报告写了两份。一份归档，一份送报社。”两份文本是否一致，须核对具体页码与原件。</p>
        <p style="margin-top:12px">${L('/archive/2005-03-11', '调阅事故日期缓存 →')}　${L('/archive/personnel', '人员登记 B-10')}　${L('/archive', '返回检索')}</p>
      </div></div>
    </div>
  </div>`
};

PAGES['/bus/driver-interview'] = {
  site: 'bus', title: '未刊访谈：司机老周 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">未刊访谈<small>DRIVER · 2009-10-31</small></div><div class="scene-note" style="color:#c9dfd2">17 路 · 末班车</div></div>
      <div class="bus-body" style="font-size:var(--fs-body);line-height:2">
        <p><b>问：</b>开了多少年 17 路？<br><b>答：</b>二十三年。南桥站这个终点，我闭着眼都能停。</p>
        <p><b>问：</b>雾天为什么不停车？<br><b>答：</b>不是不想停，是不敢停。公司有规定，雾天南桥站不上下客。规定是 2005 年以后下的。</p>
        <p><b>问：</b>2005 年 3 月 11 日那晚，你在哪里？<br><b>答：</b>在南桥站调度室。那晚停运，车没发出去。站台上有个女人，撑一把红伞，站到天亮。我出去问她等谁，她说等一个人；我问什么人，她说，一个说好要回来的人。</p>
        <p><b>问：</b>后来那三个雾夜呢？<br><b>答：</b>我都在开，后视镜里能看见站台有人，穿米色风衣，撑红伞。车靠过去，再往门边看，人又没了。车门没开，公司让我在日志上写“无人下车”，三次都这么写。</p>
        <p><b>问：</b>你相信她们是离家出走吗？<br><b>答：</b>别的我说不好。鞋和桶都落下了，家里又没人接到消息，就这么算人家自己走了？那桶红烧肉拿出来的时候，还是温的。</p>
        <p><b>问：</b>调度室日志上“无人下车”那几行，是你写的？<br><b>答：</b>是。回场填表，调度员在旁边看着，让照规定写。我说站台有人，他说问的是有没有人下车。最后还是填了“无人”。以前没有这条规定。</p>
        <p><b>问：</b>还有什么想说的？<br><b>答：</b>你们报社那个小林，上个月来坐过我的车。她问我，站台上的人有没有影子。我说没有。她笑了一下，说，那我也没有。</p>
        <p><b>问：</b>你现在还开末班车吗？<br><b>答：</b>还开。我在驾驶座边上放了一把旧伞，黑的，伞骨断了一根。真有人下车，至少有把伞能借给她。现在还没借出去。</p>
        <p><b>问：</b>站台上那个女人，你看清过她的脸吗？<br><b>答：</b>看清过一次。2007 年那个雾夜，她站得离车门很近，脸贴着玻璃。我看见她在哭，可没有声音，嘴唇在动，像在喊一个人的名字。我想开门，调度室的灯亮了，我就没敢。等灯灭了，站台已经空了，地上只剩一把伞。</p>
        <p style="font-size:var(--fs-sm);color:#5a4036">（访谈录音缺失。整理人：林秋。整理时间：2009-10-31 23:58。）</p>
        <p style="margin-top:12px">${L('/bus/lines', '← 返回线路查询')}　${L('/bus/dispatch', '调度室日志')}　${L('/bus/driver-notice', '驾驶员通知')}　${L('/portal/news/3', '三个雾夜')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/archive/interview-full'] = {
  site: 'archive', title: '询问笔录（全文） - 市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">询问笔录<small>B-09 · 附件 2 · 全文</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive/case-closed', '返回结案卷宗')}</div></div>
      <div class="archive-body"><div class="doc doc-qa">
        <div class="stamp">副本</div>
        <h2>南桥站系列失踪案 · 询问笔录（全文）</h2>
        <div class="doc-no">2008-12-28 · 南桥派出所 · 四人询问正文转录 · 原卷第 4 页未留存</div>
        <p><b>一、马国强（工地负责人）</b><br>问：2005 年 3 月 11 日晚你在哪里？<br>答：在家。那天工地没施工。<br>问：工程日志记录当晚连续浇筑十一小时。<br>答：日志是后补的，写错了。<br>问：为什么后补？<br>答：年终检查，补手续。<br>问：赵国强你认识吗？<br>答：认识，钢筋工，干了三天就走了。<br>问：他走的时候结工资了吗？<br>答：（沉默约十秒）这个要问财务。</p>
        <p><b>二、郑维（晚报总编辑）</b><br>问：你是否认识赵国强？<br>答：不认识。我是报社的，不管工地。<br>问：事故报告经办人一栏，为什么是你的名字？<br>答：当年报社做监督报道，我挂名。<br>问：2005 年 3 月 11 日 23:10，你是否接到马国强的电话？<br>答：时间太久，不记得。<br>问：通话记录显示 23:10 至 23:26。<br>答：那可能是工作上的事。<br>问：林秋你认识吗？<br>答：我的下属。她最近情绪不稳定，你们不要刺激她。</p>
        <p><b>三、赵敏（赵国强之妹）</b><br>问：你最后一次见到赵国强是什么时候？<br>答：2005 年 3 月 11 日早上。他说晚上加班，浇完地基就回来。<br>问：你为什么不继续找？<br>答：我找了。他们把我辞了。我还有一个孩子。<br>问：你为什么每年 3 月 12 日去南桥站？<br>答：他说过，回来坐末班车。我怕他找不到家。</p>
        <p><b>四、王某（夜班工人，匿名）</b><br>问：3 月 11 日晚你看见什么？<br>答：听见坑底有人喊。马工让我们把泵车开大点声。<br>问：你确定是人声？<br>答：确定。喊的是“拉我一把”。<br>问：你为什么现在才说？<br>答：我还在这个行当里吃饭。<br>问：你后来见过马国强吗？<br>答：见过。去年在人才市场，他在招工，穿得很体面，胸前别着集团的徽章。他没认出我，我也没敢上前。他跟人说，3 号楼是他干过最漂亮的活。我转身就走了，走到天桥底下，吐了。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">副本附注：四人的询问正文均有转录。原卷第 4 页标作签字页，未随本副本留存。</p>
        <p style="margin-top:12px">${L('/archive/case-detail', '← 返回笔录节选')}　${L('/archive/case-closed', '结案卷宗')}　${L('/archive/report-full', 'A-17 卷内目录')}</p>
      </div></div>
    </div>
  </div>`
};

PAGES['/archive/ledger-b09'] = {
  site: 'archive', title: '接警登记簿 - 市城建档案馆',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">接警登记簿<small>B-09 · 2006—2009</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-ledger">
        <div class="stamp">摘录</div>
        <h2>南桥派出所 · 接警登记簿（摘录）</h2>
        <div class="doc-no">南桥站系列 · 手写转录</div>
        <table class="project-table" style="margin-top:8px">
          <tr><th>时间</th><th>报警人</th><th>内容</th><th>处置</th></tr>
          <tr><td>2006-03-12 07:20</td><td>工地食堂</td><td>周小云未上班，宿舍物品未动</td><td>登记，通知家属</td></tr>
          <tr><td>2007-08-03 06:40</td><td>工地清洁组</td><td>李红未打卡，雨鞋不见</td><td>登记，建议自行寻找</td></tr>
          <tr><td>2008-12-20 08:10</td><td>公交调度室</td><td>拾到公交卡，卡号 0311</td><td>失物登记</td></tr>
          <tr><td>2008-12-20 21:30</td><td>赵敏</td><td>三名女工失踪，要求并案复核</td><td>登记申诉，待书面答复</td></tr>
          <tr><td>2009-11-07 23:59</td><td>林秋（晚报）</td><td>称在印刷间，有人敲门</td><td>未出警</td></tr>
        </table>
        <p style="margin-top:10px;color:#a6492e">最后一条记录后面，补了一行小字：“报警人电话无人接听。次日网站讣告称系自杀。”</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">以上为最初接报及失物登记，三起失踪案最终均按“离家出走”结案，结案材料另存于 B-09。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/missing', '失踪人口卷宗')}　${L('/archive/case-closed', '结案报告')}　${L('/portal/obituaries', '讣告栏')}</p>
      </div></div>
    </div>
  </div>`
};

HIDDEN['/company/pour-log'] = {
  site: 'company', title: '3 号楼浇筑记录（原始） - 南桥建设集团',
  requires: ['victim_name', 'date_real'],
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">混凝土浇筑记录<small>ORIGINAL LOG · 2005-03-11</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects/3', '工程日志')}　${L('/company/projects', '项目大事记')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">3 号楼地基混凝土浇筑原始记录（手写转录）</h2>
        <table class="project-table">
          <tr><th>时间</th><th>工序</th><th>车次</th><th>备注</th></tr>
          <tr><td>19:40</td><td>开盘</td><td>C-031</td><td>坍落度 180，正常</td></tr>
          <tr><td>21:05</td><td>连续浇筑</td><td>C-032</td><td>东侧通道堆料，未清</td></tr>
          <tr><td>22:40</td><td>泵车异响</td><td>—</td><td>停机。坑底有喊声。</td></tr>
          <tr><td>23:10</td><td>重启</td><td>C-033</td><td>马工要求加大泵压</td></tr>
          <tr><td>01:30</td><td>补浇</td><td>C-034</td><td>东南角加厚 40 公分</td></tr>
          <tr><td>03:20</td><td>收面</td><td>—</td><td>无异常（后补）</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);line-height:1.9;color:#284a5e">记录人：马国强。${I('pour_log', '22:40 停机，23:10 重启')}。旁注：“22:40 停机原因：设备故障。”转录中“坑底有喊声”一项留有删线。</p>
        <p style="font-size:var(--fs-sm);color:#5e6e7a">备注：本页为 2009 年 10 月集团办公室“整理档案”时转录，原件未提供。此处随报社工作站备份留存。</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/safety', '消防整改回执')}　${L('/archive/report-full', 'A-17 卷内目录')}　${L('/archive/personnel', '人员登记 B-10')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/bus/lost-ledger'] = {
  site: 'bus', title: '失物登记簿 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">失物登记簿<small>LOST PROPERTY · 2005—2009</small></div><div class="scene-note" style="color:#c9dfd2">南桥站调度室</div></div>
      <div class="bus-body">
        <table class="bus-table">
          <tr><th>日期</th><th>物品</th><th>拾获地点</th><th>认领</th></tr>
          <tr><td>2005-03-12</td><td>黑色胶鞋（42 码）</td><td>3 号楼基坑边</td><td>无人</td></tr>
          <tr><td>2006-03-12</td><td>红雨伞（伞柄 L.Q.）</td><td>南桥站候车亭</td><td>无人</td></tr>
          <tr><td>2007-08-03</td><td>黑色雨鞋（37 码）</td><td>南桥站候车亭</td><td>无人</td></tr>
          <tr><td>2008-12-20</td><td>公交卡（0311）</td><td>17 路末班车</td><td>无人</td></tr>
          <tr><td>2009-03-12</td><td>红雨伞（伞柄 L.Q.）</td><td>南桥站候车亭</td><td>无人</td></tr>
          <tr><td>2009-11-07</td><td>红雨伞（伞柄 L.Q.）</td><td>印刷间门口</td><td>无人</td></tr>
        </table>
        <div class="bus-note">值班员备注：红雨伞每年三月出现一次，伞骨完好，伞面是干的。2009 年 11 月这一次，是夜里十一点五十九分拾到的，放在印刷间门口，靠着墙。</div>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5a4036">登记簿最后一页，有人用铅笔写：“她每年都来还伞。还完就走。”</p>
        <p style="margin-top:12px">${L('/bus/lines', '← 返回线路查询')}　${L('/bus/lost', '失物招领')}　${L('/bus/dispatch', '调度室日志')}　${L('/portal/classifieds', '本报分类广告')}</p>
      </div>
    </div>
  </div>`
};

PAGES['/portal/news/4'] = {
  site: 'portal', title: '停刊首日：报社门口',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">停刊首日<small>2009-11-08 · 本报记者</small></div><div class="portal-date">第 1 版<br>（未印出）</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.58);border:1px solid #c9bda8;padding:24px 28px">
      <div class="headline" style="font-size:var(--fs-h2)">报社门口</div>
      <div class="scene-note" style="margin:6px 0 14px">未刊稿 · 2009-11-08 09:00</div>
      <p style="font-size:var(--fs-body);line-height:2;text-align:justify">早上八点，南桥路 1 号的卷帘门只开了一半。门口聚了十几个人，大多是来退订的读者。有人问，最后一版还印不印。门卫说，不印了。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">印刷间的老周坐在台阶上抽烟。他说，昨晚机器预热过，纸也上了，后来停了。“停的时候，版还在机器上。上面有林编辑的名字。”</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">九点半，郑维从侧门出来，被记者拦住。他说，林秋同志长期抑郁，报社对此深表痛心；最后一版因“技术原因”不再印刷；南桥花园的报道“没有停，只是暂缓”。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">十点，一个穿灰外套的女人来到门口。她没有说话，把一封信塞进门缝，转身走了。信封上写着“林秋编辑收”。门卫说，她每年都来，今年来得最早。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">十一点，卷帘门彻底拉下。门口的阅报栏里，还贴着 11 月 6 日的头版。风把报纸吹起来一角，露出下面 2005 年 3 月 12 日的旧刊。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（本文未刊发。电脑里只剩标题和前三段，后两段是手写补的。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/notice', '停刊公告')}　${L('/portal/letters/zhaomin', '赵敏来信')}　${L('/portal/obituaries', '讣告栏')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/6'] = {
  site: 'forum', title: '“消防演习”到底有没有 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">“消防演习”到底有没有<small>拆迁交流 · 第 1 页</small></div><div class="forum-user">${L('/forum/board/demolition', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：夜班工人</span><span>2009-11-06 20:15</span></div><div class="post-body">
        集团声明说 2005 年 3 月 11 日晚上搞消防演习。我那天在工地，没看见消防车，也没听见警报。演习演到坑里去了？
        <div class="sig">夜班工人 · 17 路常客</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：匿名</span><span>2009-11-06 20:40</span></div><div class="post-body">
        集团官网 2005 年的新闻还在，标题是《南桥花园项目开展夜间消防演练》。配图是一群穿工装的人站在空地上，没有消防员。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：老南桥</span><span>2009-11-06 21:02</span></div><div class="post-body">
        那张配图我见过。背景是 3 号楼基坑，时间是白天。新闻里写“夜间”，照片是白天拍的。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：匿名</span><span>2009-11-06 21:30</span></div><div class="post-body" style="background:#eef2e9">
        你们不要揪着一个词。演习也好，施工也好，都是过去的事了。人都不在了，说这些有什么用。
        <div class="sig">（此楼 IP 与集团办公室相同）</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：linqiu</span><span>2009-11-07 23:53</span></div><div class="post-body">
        请问 1 楼，官网那条新闻的截图还在吗？如果还在，请发我。谢谢。
      </div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs);color:#6f6557">相关：${I('fake_fire', '集团声明')}　${L('/forum/thread/5', '3 月 11 日那晚')}</p>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/company/statement', '集团声明')}　${L('/forum/thread/5', '3 月 11 日那晚')}</p>
    </div>
  </div>`
};

PAGES['/blog/post/march'] = {
  site: 'blog', title: '三月十二 - 夜班编辑室',
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">三月十二<small>2009-03-12 · 夜班 · 阅读 12</small></div><div class="blog-nav">${L('/blog', '返回首页')}　${L('/blog/post/mother', '母亲的信')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:480px">
        <p>每年三月十二，我都会去南桥站。不是采访，也不带相机。就站在候车亭下面，等末班车。</p>
        <p>第一年，站台上还有一个女人。她穿灰外套，手里拿着一张照片，问我认不认识赵国强。我说不认识。她点点头，没有再说话。</p>
        <p>第三年，她还在。我给她买了一瓶热水。她说，她哥答应回来，就一定会回来。我说，也许他换了车。她说，不会，他认路。</p>
        <p>第四年，我带着伞去，那天下雾，我把伞撑开，站在站台边上，末班车没有停。我低头看伞柄，上面刻着 L.Q.，是我自己刻的，我不知道为什么要刻。</p>
        <p>今年是第五年，她没来。我在站台等到天亮。回去的路上，看见 17 号楼的墙上贴着一张寻人启事，被雨打湿了，只剩下“赵国强”三个字。</p>
        <p>我把伞留在候车亭。第二天，伞不见了。再下一年的三月十二，它又出现在原地，伞面是干的。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:14px">（草稿未发布。文末有一行划掉的字：“也许不是她在等，是我在等。”）</p>
        <div class="more">${L('/blog', '← 返回首页')}　${L('/blog/post/notebook', '采访笔记')}　${L('/portal/news/3', '三个雾夜')}</div>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/bus/lost-ledger', '南桥站失物登记簿')}${L('/forum/thread/4', '有人认识赵敏吗')}</div></aside>
    </div>
  </div>`
};

PAGES['/portal/obituaries/linqiu'] = {
  site: 'portal', title: '林秋同志生平 - 沅川晚报',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">讣告<small>2009-11-08 · 网站发布稿</small></div><div class="portal-date">网站资料库<br>停刊后更新</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:24px 28px">
      <div style="border:1px solid #2b2a26;padding:18px">
        <div style="text-align:center;font-size:var(--fs-h2);font-weight:900;letter-spacing:.12em">林秋同志生平</div>
        <div style="text-align:center;font-family:var(--mono);font-size:var(--fs-xs);color:#6f6557;margin:6px 0 14px">2009-11-08 · 本报网站发布</div>
        <p style="font-size:var(--fs-body);line-height:2;text-align:justify">林秋同志，女，32 岁，沅川市人。2004 年进入《沅川晚报》工作，任夜班编辑。她工作认真，业务扎实，长期承担夜间版面编排，多次获评报社先进个人。</p>
        <p style="font-size:var(--fs-body);line-height:2;text-align:justify">林秋同志性格内向，近年因工作压力较大，患有${I('fake_depression', '抑郁症')}。2009 年 11 月 7 日晚，林秋同志在报社印刷间因病情发作，不幸去世。报社对此深表痛心。</p>
        <p style="font-size:var(--fs-body);line-height:2;text-align:justify">林秋同志生前未有子女。家属代表：郑维（单位同事）。丧事从简。</p>
        <p style="font-size:var(--fs-sm);color:#6f6557">（本报对林秋同志的离去深表哀悼。关于网络上的不实猜测，本报保留追究法律责任的权利。）</p>
      </div>
      <div style="border:1px solid #c9bda8;padding:12px 14px;margin-top:14px;font-size:var(--fs-sm);line-height:1.9;background:#fbefd9">
        <b>网站更正（11 月 9 日）</b>：后台将 11 月 8 日发布稿中的“因病情发作”改为“因长期抑郁自杀”。该更正无医疗证明或家属署名。
      </div>
      <p class="v411-source-provenance">资料版本说明：本页包含停刊后的资料库补录。讣告原稿发布于 2009 年 11 月 8 日，后台更正记录形成于 11 月 9 日；两者均晚于 11 月 7 日的首页快照。</p>
      <p style="margin-top:14px">${L('/portal/obituaries', '← 返回讣告栏')}　${L('/portal/corrections', '更正与致歉')}　${L('/blog/post/lastword', '如果明天没有报纸')}</p>
    </div>
  </div>`
};

HIDDEN['/archive/dossier-2005'] = {
  site: 'archive', title: '2005 年 3 月档案汇编 - 市城建档案馆',
  requires: [],
  requiresAny: ['date_real', 'victim_name'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">2005 年 3 月档案汇编<small>DOSSIER · A-17 / B-10</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-dossier">
        <div class="stamp">汇编</div>
        <h2>南桥花园一期 · 2005 年 3 月档案汇编</h2>
        <div class="doc-no">共 4 份 · 由市城建档案馆 2009 年 10 月整理</div>

        <p style="margin-top:12px"><b>一、3 号楼消防验收原始记录（2005-03-10）</b><br>验收项目：疏散通道、应急照明、灭火器配置、防火门。东侧通道实测宽度 0.9 米，低于规范 1.2 米；通道内堆放水泥袋 37 袋、钢筋 12 捆；应急照明 2 盏，1 盏损坏。结论：不合格，限期 3 月 12 日前整改。验收人签名：两名，其中一名字迹无法辨认。</p>

        <p style="margin-top:12px"><b>二、工地门卫登记（2005-03-11 至 03-12）</b><br>22:05　赵国强（钢筋工）入场，未登记出场。<br>23:40　泵车 C-033 入场。<br>03:20　泵车离场。<br>05:30　马国强驾车离场，同行货车一辆，车厢加盖帆布。<br>门卫备注：货车出场时，马工让不要登记车牌。</p>

        <p style="margin-top:12px"><b>三、混凝土送料单（节选）</b><br>C-031　18 方　19:40<br>C-032　18 方　21:05<br>C-033　18 方　23:10<br>C-034　24 方　01:30　备注：补方，东南角加厚<br>合计 78 方。设计用量 72 方。多出的 6 方，未注明用途。</p>

        <p style="margin-top:12px"><b>四、工资表说明（2005 年 3 月）</b><br>赵国强，工号 ${I('employee_id', '0311')}，钢筋工，出勤 9 天。3 月 11 日后未打卡，工资停发。家属签字栏空白。经办人：马国强。复核：空白。</p>

        <p style="margin-top:12px;font-size:var(--fs-sm);color:#7d7662">11 月复核归档单：A-17 应有 6 页，实存 5 页，缺${I('page3', '第 3 页')}。收档人：郑维（晚报方面）。收档日期：2009-11-08。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/report-full', 'A-17 卷内目录')}　${L('/archive/personnel', '人员登记 B-10')}　${L('/company/pour-log', '浇筑原始记录')}</p>
      </div></div>
    </div>
  </div>`
};

PAGES['/portal/aftermath'] = {
  site: 'portal', title: '停刊之后（2009—2026）',
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">停刊之后<small>AFTERMATH · 2009—2026</small></div><div class="portal-date">站点恢复说明<br>整理者：域名持有人</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.58);border:1px solid #c9bda8;padding:24px 28px;font-size:var(--fs-body);line-height:2">
      <p><b>2009-11-09</b>　晚报网站最后一次更新。首页停在 11 月 7 日，访问量停在 000003。此后三个月，只有零星访问，IP 多来自南桥站附近的网吧。</p>
      <p style="margin-top:8px"><b>2010-04</b>　报社资产拍卖。印刷机被外地买家拆走，铅字盘按斤卖掉。老三楼改成了宾馆。门口的阅报栏拆了，只剩下四个膨胀螺丝。</p>
      <p style="margin-top:8px"><b>2012-08</b>　域名到期，被一家 SEO 公司抢注，挂满广告。旧网页的备份被丢在一台二手服务器里，管理员不知道它还在。</p>
      <p style="margin-top:8px"><b>2016-01</b>　一个自称“夜班”的用户，把林秋博客的备份转到论坛，附言：“她让我留着。”帖子三天后被删。</p>
      <p style="margin-top:8px"><b>2019-11</b>　沅川论坛关闭。公告只有一句：“本站停止服务。”数据没有迁移。赵敏在原站的最后一次登录，是关闭前一天的 23:47。</p>
      <p style="margin-top:8px"><b>2026-11</b>　你买下这个域名。服务商说，附赠一份 2009 年的网站备份，“反正也没人要了”。你把它恢复上线。首页出现了一个待签队列入口。</p>
      <p style="margin-top:8px"><b>2026-11-07 23:59</b>　恢复工作站读取了 2009 年 11 月 7 日的末版清样。原稿未签发。恢复端在同一 08 号模板下重建了一份郑维的待签讣告，拟刊于次日。原备份只保留 2009 年的打印任务与末版清样。</p>
      <p style="margin-top:8px"><b>2026-11-08 00:03（计划时间）</b>　恢复端任务表中有一条尚未执行的任务：“签版后刷新访问量”。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（备份文件共 1.7 GB，其中网页 1,306 个、图片 214 张。晚报原站快照止于 2009 年 11 月 7 日 23:59；后续收录的寻人资料及恢复端缓存另存。）</p>
      <p style="font-size:var(--fs-sm);color:#6f6557">（本页由域名持有人整理，不属于 2009 年原始备份。）</p>
      <p style="margin-top:12px">${L('/portal', '← 返回头版')}　${L('/portal/about', '关于本报')}　${L('/portal/notice', '停刊公告')}　${L('/admin', 'CMS 登录')}</p>
    </div>
  </div>`
};

HIDDEN['/company/internal-memo'] = {
  site: 'company', title: '内部备忘录汇编 - 南桥建设集团',
  requires: [],
  requiresAny: ['page3', 'victim_name'],
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">内部备忘录<small>MEMO · 2005—2009</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/statement', '集团声明')}　${L('/company/news', '集团新闻')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">内部备忘录汇编（4 份）</h2>
        <p><b>备忘一　2005-03-12</b><br>关于 3 号楼“人员坠落”一事，统一口径为“该人员擅自离岗，去向不明”。对家属可一次性补助两万元，须签“与集团无关”承诺书。现场监控硬盘已交办公室保管。<span style="color:#5e6e7a">签发：马国强</span></p>
        <p style="margin-top:10px"><b>备忘二　2009-03-13（补录）</b><br>食堂周小云（2006 年离职）、清洁李红（2007 年离职）、调度陈静（2008 年离职）的工牌，均补录为 2009-03-13 集中注销，理由统一填“系统升级”。不得把三人的原离职日期改写成同一天。对外询问转办公室。<span style="color:#5e6e7a">签发：集团办公室</span></p>
        <p style="margin-top:10px"><b>备忘三　2008-12-22</b><br>南桥站系列失踪案已结案，结论“离家出走”。感谢晚报郑总在报道口径上的支持。明年广告投放按原计划执行。<span style="color:#5e6e7a">签发：马国栋</span></p>
        <p style="margin-top:10px"><b>备忘四　2009-11-06</b><br>晚报林秋近期多次到集团及档案馆查阅旧档，据报已取得送报社的 A-17 副本第 3 页复印件。建议：一、由郑总安排其“休息”；二、官网消防演习新闻保留，作为统一说法；三、如对方继续追问，法务介入。<span style="color:#5e6e7a">签发：集团办公室</span></p>
        <p style="font-size:var(--fs-sm);color:#5e6e7a;margin-top:12px">（本汇编由 2010 年集团资产清算时流出，未列入正式档案。第 5 份备忘录缺失。）</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/statement', '集团声明')}　${L('/company/safety', '消防整改回执')}　${L('/portal/meeting', '编前会记录')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/portal/feature/17/2'] = {
  site: 'portal', title: '未刊稿：十七号楼的裂缝（下）',
  requires: [],
  requiresAny: ['page3', 'thread_real'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">未刊稿 · 续<small>FEATURE · 第 2 页</small></div><div class="portal-date">林秋<br>2009-11-06</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.58);border:1px solid #c9bda8;padding:24px 28px">
      <div class="headline" style="font-size:var(--fs-h2)">十七号楼的裂缝（下）</div>
      <div class="scene-note" style="margin:6px 0 14px">本报记者 林秋</div>
      <p style="font-size:var(--fs-body);line-height:2;text-align:justify">从 17 号楼出来，我去了南桥站。二十三时四十分，末班车进站，停了两分钟，没有开门。司机隔着玻璃看了我一眼，摇了摇头。我明白他的意思：没有人下车。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">站台上有一个穿灰外套的女人，她背对着我，手里拿着一把红伞。我走过去，问她是不是在等人，她说，等一个说好回来的人；我问，等多久了，她说，四年。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我告诉她，我是晚报的记者，正在查 2005 年 3 月 11 日的事。她回过头。雾很大，我看不清她的脸，只看见她风衣的扣子，和我那件一样，少了最下面一颗。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">她说，你别查了。我说，为什么？她说，查到最后，你会发现自己也站在站台上。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我回到报社，把这段写进稿子，郑主任看了，说，删掉。我说，这是采访，他说，这不是采访，这是你做梦。</p>
      <p style="font-size:var(--fs-body);line-height:2;margin-top:8px;text-align:justify">我把删掉的部分另存了一份。如果有一天，有人看到这篇未刊稿，请替我确认一件事：2005 年 3 月 11 日晚上，站在南桥站等末班车的那个女人，是不是也撑着一把刻了 L.Q. 的红伞。</p>
      <p style="font-size:var(--fs-sm);color:#6f6557;margin-top:14px">（本页未刊。编辑批注：“下半部分涉及记者本人，不宜发表。”）</p>
      <p style="margin-top:12px">${L('/portal/feature/17', '← 返回上半部分')}　${L('/portal/news/3', '三个雾夜')}　${L('/portal/letters/zhaomin', '赵敏来信')}　${L('/portal', '返回头版')}</p>
    </div>
  </div>`
};

PAGES['/archive/audio-transcript'] = {
  site: 'archive', title: '录音整理：印刷间（2009-11-07）',
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">录音整理<small>AUDIO · 2009-11-07 23:12</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-audio">
        <div class="stamp">未归档</div>
        <h2>印刷间录音整理（节选）</h2>
        <div class="doc-no">来源：印刷间旧电脑硬盘 · 时长 47 分钟 · 整理：匿名</div>
        <p style="margin-top:10px"><b>23:12　郑维：</b>稿子我看了。原稿不能发。你签删改版，明天你还是编辑。</p>
        <p><b>林秋：</b>第 3 页呢？</p>
        <p><b>郑维：</b>在我这儿。你复印的那张，复印件不算证据。</p>
        <p><b>林秋：</b>那什么算。人埋在地基里，算不算。</p>
        <p><b>郑维：</b>（停顿）小林，你妈那边，社里会照顾。</p>
        <p><b>林秋：</b>你在威胁我。</p>
        <p><b>郑维：</b>我在帮你。</p>
        <p style="margin-top:8px"><b>23:40　（脚步声，门响）</b></p>
        <p><b>林秋：</b>谁？</p>
        <p><b>郑维：</b>老周吧。我先走。你把版排完，别签。</p>
        <p style="margin-top:8px"><b>23:52　（门关。机器空转声。）</b></p>
        <p><b>23:57　（敲门声，三下。）</b></p>
        <p><b>林秋（轻声）：</b>谁在外面。</p>
        <p><b>23:59　（录音中断。）</b></p><div class="v447-source"><b>随硬盘导出的打印任务记录（原始字段）</b><div class="v447-source-body"><p>2009-11-07 16:42　模板 08 / OBITUARY<br>姓名：林秋　拟刊：2009-11-08<br>死亡日期：空　签发人：空　任务状态：未签发</p><p>2009-11-07 23:56　原稿另存成功<br>2009-11-07 23:59　签发会话中断</p><small>匿名整理者附注：无法确认 16:42 任务提交人。任务记录与博客草稿相符，不是正式死亡记录。</small></div></div>
        <p style="font-size:var(--fs-sm);color:#7d7662;margin-top:10px">整理说明：末段可辨认敲门声和机器空转声，无法辨认门外人员。与报警登记对照，林秋当晚确曾求助；没有材料足以确认直接死因。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/admin', 'CMS 登录')}　${L('/portal/meeting', '编前会记录')}　${L('/blog/post/lastword', '如果明天没有报纸')}</p>
      </div></div>
    </div>
  </div>`
};

PAGES['/company/gallery/2005'] = {
  site: 'company', title: '2005 年相册 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">2005 年相册<small>ALBUM · 3 号楼</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/gallery', '员工风采')}　${L('/company/projects/3', '工程日志')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:6px">2005 年 3 月 · 3 号楼归档相册</h2>
        <div class="gallery-grid">
          <div class="gallery-item"><img src="assets/construction_site.jpg" alt="雾夜中落锁的施工通道"><div class="cap">3 号楼基坑通道资料照 · 2005 年 3 月（归档标注）</div></div>
          <div class="gallery-item"><img src="assets/red_umbrella_platform.jpg" alt="候车亭旁的一把红伞"><div class="cap">2006-03-12 失物登记附片 · 后补入册</div></div>
        </div>
        <p style="margin-top:12px;font-size:var(--fs-body);line-height:2;color:#284a5e">第一张为集团移交的施工现场资料照，画面显示落锁通道，不能单凭照片判断门内情况。原件背面另记：“3 月 10 日夜班，应到 11 人。”</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">第二张是 2006 年失物登记附片，后来补入 2005 年相册。画面中只能确认红伞，伞柄刻字无法辨认；文字背注记为“L.Q.”，并附失物编号 LF-2006-0312。</p>
        <button class="btn-old" data-action="compare">查看红伞背注与归档关系</button>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">背注同时注明：同册附 2005 年 3 月工资表，供核对夜班人员。工资表可独立调阅，不以红伞照片作为访问凭证。</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/gallery', '返回相册')}　${L('/company/staff', '工资表')}　${L('/archive/personnel', '人员登记')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/portal/letters/teacher'] = {
  site: 'portal', title: '读者来信：代笔的老师',
  requires: [],
  requiresAny: ['victim_name', 'page3'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">读者来信<small>LETTER · 2009-11-10</small></div><div class="portal-date">寄件人：南桥小学 代课老师<br>收件人：沅川晚报</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:#fdfaf1;border:1px solid #c9bda8;padding:26px 30px;font-size:var(--fs-body);line-height:2.1">
      <p>编辑同志：</p>
      <p>我是南桥小学的代课老师。林秋母亲不识字，这些年给女儿的信，都是我代笔的。11 月 9 日，村里人从镇上打印店带回一张网页。她拿来问我，上面写的是不是秋儿。</p>
      <p>网页上写她因长期抑郁自杀。上个月，秋儿还寄过钱，托人带话，说排完这一版就回家。她母亲一直记着，傍晚听见班车经过，就到村口去看。</p>
      <p>她把箱底的汇款单都拿给我看，哪张是中秋寄的，哪张是往年冬至寄的，她都记得。她说秋儿小时候写字好看，作文贴过学校的墙。说了一会儿，又问我，网页上还写了什么。那几行字，我来回念了两遍。</p>
      <p>她让我替她写信，说一句，我写一句：“秋儿，家里的地还在。你要是不开心，就回来。妈不识字，你别骗妈。”</p>
      <p>我念给她听，念到最后一句，她把纸按住了，说：“秋儿不会骗我，是你们骗了秋儿。”我不知道这句话该写给谁，还是照原话记在这里。</p>
      <p>编辑同志，秋儿说的最后一版，你们还留着吗？如果留着，能不能寄一份来，我念给她母亲听。她想知道，女儿说要排完才回家的，到底是些什么。</p>
      <p>这封信她让我先寄到报社。临走时，她把那张打印纸折好，夹进汇款单里，又问了一遍，明天还有没有从城里回来的班车。</p>
      <p style="text-align:right">南桥小学 代课老师　2009 年 11 月 10 日</p>
      <p style="font-size:var(--fs-sm);color:#6f6557">（来信未刊。编辑部签收栏空白。信纸背面有一行铅笔字：“已转郑总。”）</p>
      <p style="margin-top:12px">${L('/portal/letters', '← 返回读者来信')}　${L('/blog/post/mother', '母亲的信')}　${L('/portal/obituaries/linqiu', '网站发布稿')}　${L('/portal', '返回头版')}</p>
    </div>
  </div>`
};

PAGES['/forum/thread/7'] = {
  site: 'forum', title: '17 号楼住户联名信 - 沅川论坛',
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">17 号楼住户联名信<small>拆迁交流 · 置顶</small></div><div class="forum-user">${L('/forum/board/demolition', '返回版面')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：桥头阿强</span><span>2009-11-06 19:20</span></div><div class="post-body">
        17 号楼 23 户联名，要求集团对墙体开裂、夜间水声做出书面说明，并请第三方检测。签字名单附后。明天上午送到集团前台，愿意一起去的回帖。
        <div class="sig">桥头阿强 · 2 单元 302</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：老住户</span><span>2009-11-06 19:41</span></div><div class="post-body">
        我签。我家裂缝能塞进手指了。物业来看过，说是正常沉降。什么叫正常。
      </div></div>
      <div class="thread-post"><div class="post-head"><span>2 楼：匿名</span><span>2009-11-06 20:05</span></div><div class="post-body" style="background:#eef2e9">
        劝你们别签。集团法务说了，联名信算“聚众”。签了字，以后拆迁补偿末位排。
        <div class="sig">（此楼 IP 与集团办公室相同）</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>3 楼：夜班</span><span>2009-11-06 23:59</span></div><div class="post-body" style="color:#6f6557">别签。签了也没用。</div></div>
      <div class="thread-post"><div class="post-head"><span>4 楼：linqiu</span><span>2009-11-07 23:54</span></div><div class="post-body">
        我是晚报编辑。如果你们愿意，我可以帮忙联系检测机构。联名信先留着，不要撕。请把签字页拍照存档。
      </div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs);color:#6f6557">（联名信最终未送出。11 月 8 日，17 号楼贴出通知：进入“签约扫尾阶段”。）</p>
      <p style="margin-top:12px;font-size:var(--fs-xs)">${L('/forum', '← 返回论坛首页')}　${L('/forum/thread/3', '墙里有水声')}　${L('/portal/feature/17', '未刊稿：十七号楼的裂缝')}　${L('/portal/news/2', '入户测量')}</p>
    </div>
  </div>`
};

PAGES['/bus/notice-2005'] = {
  site: 'bus', title: '2005-03-11 停运通知 - 南桥公交',
  render: (s) => `
  <div class="site site-bus">
    <div class="bus-wrap">
      <div class="bus-head"><div class="bus-logo">停运通知<small>NOTICE · 2005-03-11</small></div><div class="scene-note" style="color:#c9dfd2">17 路车队</div></div>
      <div class="bus-body">
        <div style="border:1px solid #a9bfb2;background:rgba(255,255,255,.72);padding:18px;font-size:var(--fs-body);line-height:2">
          <div style="text-align:center;font-size:var(--fs-h3);font-weight:700;letter-spacing:.1em">通　知</div>
          <p style="margin-top:12px">因雾大，能见度不足二十米，17 路末班车（23:40）今日停运。南桥站候车乘客请改乘明日首班车。给您带来不便，敬请谅解。</p>
          <p style="text-align:right;margin-top:10px">沅川公交公司 17 路车队<br>2005 年 3 月 11 日</p>
        </div>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#3f5a4c">手写补充（值班员）：站台有一位女乘客不肯走，已劝离。她说明天还来。</p>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5a4036">通知原件用图钉钉在站牌上，图钉孔比正常位置低了两厘米。站牌背面有一道划痕，像伞尖。</p>
        <p style="margin-top:12px">${L('/bus/lines', '← 返回线路查询')}　${L('/bus/dispatch', '调度室日志')}　${L('/weather?t=2340', '23:40 雾警记录')}　${L('/portal/archive', '2005 年旧刊')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/portal/letters/worker'] = {
  site: 'portal', title: '读者来信：一个夜班工人',
  requires: [],
  requiresAny: ['thread_real', 'page3'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">读者来信<small>ANONYMOUS · 2009-11-06</small></div><div class="portal-date">无寄件人地址<br>邮戳：南桥支局</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:#fdfaf1;border:1px solid #c9bda8;padding:26px 30px;font-size:var(--fs-body);line-height:2.1">
      <p>编辑同志：</p>
      <p>2005 年 3 月 11 日晚上，我在 3 号楼泵车后面干活。雾大，灯照到坑底只剩一片白。下面有人喊“拉我一把”，不止一声。马工让我们把机器声音开大，别让外面听见，我照做了。后来继续浇，喊声就听不见了。</p>
      <p>第二天早上，他给我们每人二百块，让回家歇三天。我去南桥站坐车，一个撑红伞的女人问我，看见她哥没有。我说没有，她还跟我说谢谢。我没敢再看她，就上车了。</p>
      <p>那二百块我一直没花，跟那天的票根放在箱底。票上的字糊了，日期还看得清，是 2005 年 3 月 12 日。那天本来该给他发工资。信封里附的就是这张票根。</p>
      <p>这四年我换了好几个工地。后来报纸又登了南桥站的事，说那几个女工是离家出走。她们的事我说不清，2005 年那个夜班，我是在场的。</p>
      <p>上个月，晚报有个姓林的女记者来新工地问旧事，我说不知道。我还有一个女儿，在上小学，还得靠这行吃饭。那天回家，我又把箱底的钱拿出来看了看。</p>
      <p>前天我去了一趟南桥站，把钱放在雨棚下，拿块石头压住。站台上没有人，那把红伞还在，伞面朝我这边歪了一下。我没敢多待。</p>
      <p>如果要登，请别写我的名字，也别写我现在在哪个工地。你们要是还能找到当年那个女人，替我跟她说声对不起。那天她问我的时候，我就该把坑底的声音告诉她。</p>
      <p style="text-align:right">一个夜班工人　2009 年 11 月 6 日</p>
      <p style="font-size:var(--fs-sm);color:#6f6557">（来信未刊。编辑批注：“已转林秋。信封里附了一枚 2005 年的公交票根。”）</p>
      <p style="margin-top:12px">${L('/portal/letters', '← 返回读者来信')}　${L('/portal/letters/zhaomin', '赵敏来信')}　${L('/archive/report-full', 'A-17 卷内目录')}　${L('/portal', '返回头版')}</p>
    </div>
  </div>`
};

PAGES['/company/delivery'] = {
  site: 'company', title: '南桥花园一期交付公告 - 南桥建设集团',
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">交付公告<small>DELIVERY · 2009-11-08</small></div><div class="company-nav">${L('/company', '首页')}　${L('/company/projects', '项目展示')}　${L('/company/news', '集团新闻')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">南桥花园一期交付公告</h2>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">南桥花园一期 1—6 号楼已具备交付条件，请各位业主于 2009 年 12 月 31 日前，携带身份证、购房合同到售楼处办理交付手续。逾期未办理的，物业费自 2010 年 1 月 1 日起计算。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">17 号商住楼为“代管过渡”房屋，不在本次交付范围。该楼住户的安置资格正在审核，审核结果另行通知。如对入户测量结果有异议，请于 11 月 30 日前到集团登记，逾期视为同意。</p>
        <p style="font-size:var(--fs-body);line-height:2;color:#284a5e">根据规划，南桥花园一期不含 3 号楼地下二层。该层为设备层，已封闭，任何人员不得进入。</p>
        <div style="border:1px solid #b8c6cf;background:#eef4f7;padding:10px 12px;margin-top:12px;font-size:var(--fs-xs);line-height:1.9;color:#5d7280">
          本公告最终解释权归南桥建设集团所有。<br>
          咨询电话：8823-1107　·　监督电话：8823-1108
        </div>
        <p style="font-size:var(--fs-sm);color:#5e6e7a;margin-top:12px">（公告贴出当晚，17 号楼楼道里的通知被人撕掉一角，缺的是“逾期视为同意”五个字。）</p>
        <p style="margin-top:12px">${L('/company', '← 返回首页')}　${L('/company/brochure', '项目宣传册')}　${L('/portal/feature/17', '未刊稿：十七号楼的裂缝')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/archive/evidence-list'] = {
  site: 'archive', title: '物证清单 - 市城建档案馆',
  requires: [],
  requiresAny: ['page3', 'date_real'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">物证清单<small>EVIDENCE · 2005—2009</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-evidence">
        <div class="stamp">未编目</div>
        <h2>南桥站系列案 · 物证清单</h2>
        <div class="doc-no">整理人：匿名　整理时间：2009-11-08</div>
        <p><b>物证一　${I('red_umbrella', '红雨伞')}</b><br>红色，八骨。文字背注称伞柄刻有 L.Q.，现有照片无法辨认刻字。2006、2009 年两次出现在南桥站候车亭。未提取指纹。</p>
        <p><b>物证二　黑色雨鞋</b><br>37 码，鞋底有水泥。2007-08-03 在南桥站候车亭拾获。鞋内有一张 17 路车票，日期 2007-08-02。</p>
        <p><b>物证三　公交卡</b><br>卡号 0311，余额 4.1 元。2008-12-20 在 17 路末班车拾获。刷卡记录显示，最后一次使用是 2008-12-19 23:38，南桥站。</p>
        <p><b>物证四　保温桶</b><br>不锈钢，容量 1.5 升，内有红烧肉余温。2009-11-07 末班车回场时发现。桶底刻着一个“秋”字，与 2008 年无刻字的无主桶不是同一件登记物。</p>
        <p><b>物证五　${I('page3', '消防验收记录复印件')}</b><br>A-17 第 3 页，2009-10-30 由林秋从报社留存的报告副本复印。边缘有林秋的批注：“通道 0.9 米，人出不来。”</p>
        <p><b>物证六　录音文件</b><br>印刷间旧电脑硬盘导出的音频，2009-11-07 23:12—23:59，时长 47 分钟。23:57 一段可辨认三下敲门声，23:59 录音中断。现存文字整理另附。</p>
        <p><b>物证七　2005 年 3 月工资表</b><br>赵国强，工号 0311，出勤 9 天。家属签字栏空白。</p>
        <p><b>物证八　旧刊残页</b><br>2005-03-12 第 2 版，寻人启事一栏被撕去，残留“赵”字的一半。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662;margin-top:10px">整理记录（2009-11-08）：以上物品及文件均未见正式物证编号，移交时未见认领签字。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">页边另有一项被划去，工作编号为 E-10，题名空白。包装记录另注“共 8 袋，第 3 袋为空，其余 7 袋封条完整”，未注明各袋与清单条目的对应关系。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/dossier-2005', '2005 年档案汇编')}　${L('/bus/lost-ledger', '失物登记簿')}　${L('/archive/audio-transcript', '录音整理')}</p>
      </div></div>
    </div>
  </div>`
};

HIDDEN['/archive/case-timeline'] = {
  site: 'archive', title: '案卷编年索引 - 市城建档案馆',
  requires: [],
  requiresAny: ['pattern', 'eight_years'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">案卷编年索引<small>TIMELINE · 1987—2026</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-timeline">
        <div class="stamp">整理</div>
        <h2>南桥相关案卷 · 编年索引</h2>
        <div class="doc-no">2026 年恢复工作站整理 · 据报道、卷宗目录及恢复端记录编列</div>
        <p><b>1987</b>　《沅川晚报》创刊。</p>
        <p><b>1994</b>　南桥河填埋。现有公开材料未收录完整施工记录。</p>
        <p><b>1998</b>　南桥建设集团成立。</p>
        <p><b>2005-03-10</b>　A-17 所附消防验收记录形成，结论为不合格。</p>
        <p><b>2005-03-11 / 03-12</b>　A-17 事故卷形成；3 月 12 日旧刊刊登暂停施工消息与赵国强寻人启事。</p>
        <p><b>2005-03-13</b>　消防整改回执填写“已完成”，复查签字栏空白。</p>
        <p><b>2006—2008</b>　周小云、李红、陈静先后被报失踪，各案分别结案；2009 年合并为 B-09 保管。</p>
        <p><b>2009-10-26</b>　林秋调阅 A-17，复印缺页说明。</p>
        <p><b>2009-10-30</b>　林秋复印馆内旧调阅登记；当晚在报社找到报告副本并复印第 3 页。</p>
        <p><b>2009-11-07</b>　最后一版清样留存，未签印。</p>
        <p><b>2009-11-08 / 11-09</b>　晚报停刊；网站发布林秋讣告，次日后台修改死因说法。</p>
        <p><b>2026-11-07</b>　域名恢复，待签清样重新出现在后台。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662;margin-top:10px">整理说明：本索引只帮助定位材料，不补写三起失踪案的结果，也不代替司法机关认定任何人员责任。</p>
        <p style="margin-top:12px">${L('/archive', '← 返回检索')}　${L('/archive/dossier-2005', '2005 年档案汇编')}　${L('/archive/evidence-list', '物证清单')}　${L('/last-edition', '最后一版')}</p>
      </div></div>
    </div>
  </div>`
};

 

HIDDEN['/archive/2005-03-11'] = {
  site: 'archive', title: '2005-03-11 事故调查报告',
  requires: [],
  requiresAny: ['date_real', 'page3'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">事故调查报告<small>案卷号 A-17 · 2005-03-11</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-report">
        <div class="stamp">已归档</div>
        <h2>南桥花园一期工地事故调查报告</h2>
        <div class="doc-no">2005 年 3 月 11 日 · 南桥花园一期 3 号楼</div>
        <p>2005 年 3 月 11 日 22 时 40 分，南桥花园一期 3 号楼地基施工现场发生一起人员坠落事故。死者：<span class="redacted ${s.flags.redacted ? 'revealed' : ''}" id="redact-name">赵国强</span>，男，34 岁，四川籍务工人员。</p>
        <p>报告称现场负责人马国强未按规定上报，另称遗体已转移，但未附移交单、接收地点或经手人签名。夜班证言则称当晚仍有浇筑作业。3 月 12 日，家属到工地寻人，被以“擅自离岗”为由劝离。后续处置须结合证言核查。</p>
        <p>调查报告${I('page3', '第 3 页')}记录：3 号楼消防通道验收不合格，通道被施工方上锁，堆放建材。馆藏该页于 2009 年 10 月已登记缺失。恢复的文字来自报社留存副本的复印件，馆藏原页下落不明。</p>
        <p style="font-size:var(--fs-sm);color:#7d7662">卷宗调阅人：郑维（晚报方面）　归档日期：2009-11-08</p>
        <div style="margin-top:12px"><button class="btn-old" data-action="redact">${s.flags.redacted ? '重新核对已恢复文字' : '核对涂黑处与源文件'}</button></div>
        <p style="margin-top:10px">${L('/archive/report-full', '查看卷内目录与调阅记录 →')}</p>
        ${s.info.includes('page3') ? `<p style="margin-top:6px">${L('/archive/doc/A-17', '调取第 3 页（A-17） →')}</p>` : ''}
      </div>
      <p style="margin-top:12px">${L('/archive', '← 返回检索')}</p></div>
    </div>
  </div>`
};

HIDDEN['/archive/2005-03-18'] = {
  site: 'archive', title: '2005-03-18 无事故记录',
  requires: [],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">无事故记录<small>2005-03-18 · 临时缓存</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-report">
        <div class="stamp" style="border-color:#5e6e7a;color:#5e6e7a">无编号</div>
        <h2>2005 年 3 月 18 日工地记录</h2>
        <div class="doc-no">南桥花园一期 · 奠基仪式</div>
        <p>2005 年 3 月 18 日，南桥花园一期举行奠基仪式。当日无施工事故，无人员伤亡，无异常记录。</p>
        <p>来源：南桥建设集团办公室。未列入本馆正式卷宗。</p>
        <div style="margin-top:12px">${L('/company/projects', '查看项目大事记')}</div>
      </div>
      <p>${L('/archive', '← 返回检索')}</p></div>
    </div>
  </div>`
};

HIDDEN['/forum/recover?NQ-1107'] = {
  site: 'forum', title: '已恢复主题：南桥站到底怎么了',
  requires: [],
  requiresAny: ['thread_real', 'page3'],
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">已恢复主题<small>NQ-1107 · 原发布者 linqiu</small></div><div class="forum-user">${L('/forum', '返回论坛')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：linqiu</span><span>2009-11-07 23:58</span></div><div class="post-body">
        我把照片放在这里。17 号楼东侧的消防通道，铁链锁着，里面堆满水泥袋。下午拍的。如果明天我没来上班，请把这张照片交给能看懂的人。
        <div style="margin-top:10px;border:1px solid #8fa8bb;padding:6px;background:#e8eef2;font-size:var(--fs-xs);color:#5f7484">[图片：工地夜景，远处有一把红雨伞]</div>
        <div class="sig">linqiu · 值班编辑 · 2009-11-07 23:58</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：夜班</span><span>2009-11-07 23:59</span></div><div class="post-body" style="color:#6f6557">该帖已删除。删除人：linqiu。</div></div>
    </div>
  </div>`
};

HIDDEN['/forum/recover?NQ-1108'] = {
  site: 'forum', title: '主题 NQ-1108',
  requires: [],
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">主题 NQ-1108<small>南桥站 · 已归档</small></div><div class="forum-user">${L('/forum', '返回论坛')}</div></div>
    <div style="max-width:var(--article-max);margin:12px auto 0">
      <div class="thread-post"><div class="post-head"><span>楼主：夜班</span><span>2009-11-08 00:04</span></div><div class="post-body">
        林编辑的事情大家不要乱猜。她最近情绪不好，讣告栏已经更正了。人已经走了，让她安静一点。
        <div class="sig">夜班 · 我一直在看。</div>
      </div></div>
      <div class="thread-post"><div class="post-head"><span>1 楼：匿名</span><span>2009-11-08 00:06</span></div><div class="post-body">听说她有抑郁症。可惜了。</div></div>
      <p style="margin-top:12px;font-size:var(--fs-xs);color:#5f7484">该主题没有原始照片，也没有发布者签名档。</p>
    </div>
  </div>`
};

HIDDEN['/company/staff'] = {
  site: 'company', title: '2005 年 3 月工资表',
  requires: [],
  requiresAny: ['victim_name', 'employee_id'],
  render: (s) => `
  <div class="site site-company">
    <div class="company-shell">
      <div class="company-head"><div class="company-logo">工资表<small>2005 年 3 月 · 内部</small></div><div class="company-nav">${L('/company', '返回首页')}</div></div>
      <div class="company-body">
        <h2 style="font-family:var(--serif);font-size:var(--fs-h2);color:#12354f;margin-bottom:8px">2005 年 3 月 员工工资表（节选）</h2>
        <table class="project-table">
          <tr><th>姓名</th><th>工号</th><th>岗位</th><th>出勤</th><th>备注</th></tr>
          <tr><td>赵国强</td><td>${I('employee_id', '0311')}</td><td>钢筋工</td><td>9 天</td><td>3 月 11 日后未打卡</td></tr>
          <tr><td>马国强</td><td>0021</td><td>工地负责人</td><td>31 天</td><td>—</td></tr>
          <tr><td>李红</td><td>0176</td><td>清洁</td><td>31 天</td><td>—</td></tr>
          <tr><td>周小云</td><td>0188</td><td>食堂</td><td>31 天</td><td>—</td></tr>
          <tr><td>陈静</td><td>0212</td><td>调度</td><td>31 天</td><td>—</td></tr>
        </table>
        <p style="margin-top:10px;font-size:var(--fs-sm);color:#5e6e7a">备注：赵国强，2005 年 3 月 11 日后未再打卡。工资已停发，家属未签字。</p>
        <p style="margin-top:12px">${L('/archive', '市城建档案馆 →')}　${L('/company/gallery', '返回相册')}</p>
      </div>
    </div>
  </div>`
};

HIDDEN['/weather?t=2340'] = {
  site: 'portal', title: '23:40 雾警记录',
  requires: [],
  requiresAny: ['bus_time', 'thread_real'],
  render: (s) => `
  <div class="site site-portal">
    <div class="portal-mast"><div class="portal-logo">雾警记录<small>2005—2008 · 南桥站</small></div><div class="portal-date">历史天气缓存</div></div>
    <div style="max-width:var(--article-max);margin:18px auto 0;background:rgba(255,252,245,.62);border:1px solid #c9bda8;padding:22px 26px">
      <p style="font-size:var(--fs-body);line-height:2">2005-03-11 23:40　雾　能见度 20 米　17 路末班车停运</p>
      <p style="font-size:var(--fs-body);line-height:2">2006-03-11 23:40　雾　能见度 15 米　17 路末班车正常</p>
      <p style="font-size:var(--fs-body);line-height:2">2007-08-02 23:40　雾　能见度 18 米　17 路末班车正常</p>
      <p style="font-size:var(--fs-body);line-height:2">2008-12-19 23:40　雾　能见度 12 米　17 路末班车正常</p>
      <p style="margin-top:12px;font-size:var(--fs-sm);color:#6d685e">三次“正常”的末班车，驾驶员日志都写着“南桥站无人下车”。${I('pattern', '三个失踪夜')}的天气、失物与卷宗日期可以互相核对。</p>
      <p style="margin-top:12px">${L('/portal/weather', '← 返回天气')}</p>
    </div>
  </div>`
};

HIDDEN['/blog/post/0311'] = {
  site: 'blog', title: '未发布草稿：2009-11-07 23:58',
  requires: [],
  requiresAny: ['thread_real', 'page3'],
  render: (s) => `
  <div class="site site-blog">
    <div class="blog-wrap">
      <div class="blog-head"><div class="blog-title">未发布草稿<small>2009-11-07 23:58 · 仅自己可见</small></div><div class="blog-nav">${L('/blog', '返回首页')}</div></div>
      <div class="blog-main"><div class="blog-post" style="min-height:380px">
        <h2>最后一版</h2>
        <div class="post-meta">林秋 · 2009-11-07 23:58</div>
        <p>老周留下的 3 月 12 日清样夹在字典里。0311 不是投诉编号，是赵国强的工号；人员登记、工资表和档案汇编可以互相核对。</p>
        <p>A-17 第 3 页的复印件还不能单独说明全部经过。我要把验收日期、门卫登记和浇筑记录放在一起，再请当晚的人开口。</p>
        <p>周小云、李红、陈静。三份卷宗都写了“离家出走”，失物登记也找到了。还没找到人，稿子里先不写死因。</p>
        <p>今晚我已经问过郑维第 3 页的事，他不肯交出来。原稿和名单都已另存。下午那张写着我名字的讣告也留了打印记录。郑老师说是串行，我不放心。老周还没回来，外面有人敲门。</p>
        <p style="color:#6f6557;font-size:var(--fs-sm);margin-top:16px">（草稿未发布。自动保存于 23:58。）</p>
      </div></div>
      <aside class="blog-side"><div class="side-block"><h3>相关</h3>${L('/blog', '夜班日记')}${L('/forum', '沅川论坛')}</div></aside>
    </div>
  </div>`
};

HIDDEN['/archive/doc/A-17'] = {
  site: 'archive', title: '案卷 A-17',
  requires: [],
  requiresAny: ['page3', 'date_real'],
  render: (s) => `
  <div class="site site-archive">
    <div class="archive-wrap">
      <div class="archive-head"><div class="archive-logo">案卷 A-17<small>第 3 页 · 报社副本复印件</small></div><div class="scene-note" style="color:#c9d2b8">${L('/archive', '返回检索')}</div></div>
      <div class="archive-body"><div class="doc doc-report">
        <div class="stamp">恢复副本</div>
        <h2>南桥花园一期 3 号楼${I('page3', '消防验收记录')}</h2>
        <div class="doc-no">2005-03-10 · 验收单位：市消防支队</div>
        <p>3 号楼东侧消防通道宽度不足 1.2 米，通道内堆放水泥袋、钢筋。验收结论：不合格，限期整改。</p>
        <p>验收人员签注：东侧通道须于 3 月 12 日前清理，整改后另行复查。</p><div class="v447-source"><b>附页一 · 2005-03-12 事故情况补录（非消防验收正文）</b><div class="v447-source-body"><p>2005 年 3 月 11 日，施工方未整改，继续施工。当日 22:40，钢筋工${I('victim_name', '赵国强')}在地基作业时坠落。关于是否被浇筑物掩埋，夜班证言与事故报告的处置说法不一致，未附遗体移交材料。</p></div></div><div class="v447-source"><b>附页二 · 2009-11-08 归档补记</b><div class="v447-source-body"><p>据林秋采访笔记，10 月 26 日所复印的是缺页说明；10 月 30 日所复印的是旧调阅登记及报社留存报告副本第 3 页。11 月 7 日林秋在印刷间死亡，第 3 页复印件随未刊稿留存；馆藏原卷该页仍缺。</p></div></div>
        <p style="font-size:var(--fs-sm);color:#7d7662">卷宗调阅人：郑维（晚报方面）　归档：2009-11-08</p>
      </div>
      <p style="margin-top:12px">${L('/archive/missing', '失踪人口卷宗')}　${L('/archive', '返回检索')}</p></div>
    </div>
  </div>`
};

HIDDEN['/forum/user/zhaomin'] = {
  site: 'forum', title: '用户资料：赵敏',
  requires: [],
  requiresAny: ['zhaomin', 'thread_real'],
  render: (s) => `
  <div class="site site-forum">
    <div class="forum-head"><div class="forum-logo">用户资料<small>赵敏 · 注册于 2004-06-12</small></div><div class="forum-user">${L('/forum', '返回论坛')}</div></div>
    <div style="max-width:var(--article-max);margin:16px auto 0;background:#f4f8fc;border:1px solid #8fa8bb;padding:20px;font-size:var(--fs-body);line-height:1.9">
      <p><b>用户名：</b>zhaomin_2004</p>
      <p><b>恢复端登录字段：</b>2026-11-07 23:47</p>
      <p><b>签名档：</b>哥，我还在等。</p>
      <p><b>寻人留言汇存：</b>2005—2026，每年 3 月 12 日，只留一句“哥，我还在等”。</p>
      <p style="margin-top:12px;border-top:1px dashed #b9cddd;padding-top:10px"><b>站内信（${s.flags.read_witness_request ? '已读' : '未读'}）</b><br>
        ${s.flags.read_witness_request ? '“你要是打算把那篇稿子登出来，别写我的名字行吗？那个夜班工人也别写。我还有孩子。”<br><span style="color:#66737d">已读</span>' : '<button class="btn-old" data-action="read-witness">阅读这封站内信</button>'}
      </p>
      <p style="font-size:var(--fs-xs);color:#7d8b97">缓存校验：论坛于 2019 年停止服务。本条登录记录来源未明。</p>
      ${s.flags.read_witness_request ? `<p style="margin-top:12px">${s.info.includes('original') ? L('/last-edition', '返回待签清样') : L('/admin', '打开稿件管理')}</p>` : ''}
    </div>
  </div>`
};

HIDDEN['/admin'] = {
  site: 'admin', title: '沅川晚报 CMS · 登录',
  requires: [],
  render: (s) => `
  <div class="site site-admin">
    <div class="admin-box era-cms-login">
      <div class="era-cms-login-brand"><b>沅川晚报</b><span>网站内容管理系统</span><small>YUANCHUAN EVENING NEWS · CMS 2.0</small></div>
      <h2>值班编辑登录</h2>
      <div class="admin-sub">上次登录：2009-11-07 23:58　终端：印刷间工作机</div>
      <label for="admin-user">用户名</label>
      <input id="admin-user" type="text" autocomplete="off" placeholder="用户名">
      <label for="admin-pass">密码</label>
      <input id="admin-pass" type="password" autocomplete="off" placeholder="密码">
      <div style="display:flex;gap:8px;margin-top:14px"><button class="mbtn primary" data-action="login">登录</button><button class="mbtn" data-route="/portal">取消</button></div>
      <div id="login-err" class="err" role="alert" aria-live="polite"></div>
      <div class="hint">请使用编辑部已登记的账号。系统维护账号不能签版。</div>
    </div>
  </div>`
};

// Supplemental documents are listed only when actually encountered.
function signingDocumentRead(s,route){
 return (s.seenRoutes||[]).includes(route)||Object.values(s.sources||{}).some(a=>Array.isArray(a)&&a.some(x=>x?.route===route));
}
function signingSupplements(s){
 return [['pour_log','/company/pour-log'],['personnel','/archive/personnel'],['payroll','/company/staff']].filter(([id,route])=>(id!=='payroll'&&s.info.includes(id))||signingDocumentRead(s,route)).map(([id])=>id);
}
function signingSupplementNames(s,anonymous=false){
 const names={pour_log:'浇筑记录',personnel:'人员登记',payroll:'工资表'};
 return signingSupplements(s).map(id=>names[id]+(anonymous?'（隐名摘录）':''));
}
const publicationEscape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function publicationMarkup(publication){
 if(!publication||!['original','witness','edited'].includes(publication.version)||!Array.isArray(publication.blocks))return '';
 return '<article class="release-article publication-copy" data-published-version="'+publication.version+'"><div class="release-meta">签版时保存的公开文本</div><h2>'+publicationEscape(publication.title)+'</h2><p class="publication-byline">'+publicationEscape(publication.byline)+'</p>'+publication.blocks.slice(0,30).filter(block=>block&&['note','paragraph','attachments'].includes(block.kind)).map(block=>block.kind==='note'?'<aside class="edition-editor-note"><b>'+publicationEscape(block.title)+'</b>'+(Array.isArray(block.paragraphs)?block.paragraphs:[]).slice(0,10).map(t=>'<p>'+publicationEscape(t)+'</p>').join('')+'</aside>':'<p'+(block.kind==='attachments'?' class="publication-attachments"':'')+'>'+publicationEscape(block.text)+'</p>').join('')+'</article>';
}

HIDDEN['/last-edition'] = {
  site: 'last', title: '最后一版 · 待签',
  requires: ['original'],
  render: (s) => `
  <div class="site site-last">
    <div class="last-wrap">
      <div class="last-head"><h1>最后一版</h1><p>原清样：2009-11-07 23:59<br>恢复工作站：2026-11-07 · 等待签发</p></div><section class="v447-sign-context"><h3>第八版 · 签发会话</h3><p>历史账号：郑维　｜　当前会话：${s.flags.honeypot ? '维护账号（只读）' : '本次值班编辑（你）'}<br>上一任值班编辑：林秋　｜　上一会话：中断</p><p>当前校对的是林秋的调查稿。下方${s.flags.read_witness_request ? '三份' : '两份'}清样供本次签发选择，也可以撤版保留。郑维讣告仍在另一条待签记录中。</p><p>${L('/portal/obituaries/preview','核对待签讣告')}　${L('/blog/post/lastword','林秋当夜草稿')}</p></section>
      <div class="scene-photo last-hero"><img src="assets/print_room.jpg" alt="深夜印刷设备的资料场景"><div class="cap">印刷间 · 资料照片</div></div>
      <div class="last-grid">
        <div class="last-card" data-edition="original"><div class="seal">原稿</div><h2>地基下面</h2><div class="byline">林秋遗稿 · 2009-11-07 23:58</div>
          <p>2005 年 3 月 11 日，钢筋工赵国强在 3 号楼地基施工中坠落。事故报告记载坠落；夜班工人王某称听见坑底有人求救，马工要求调大泵车声音。是否组织过救援及后续处置经过，仍需进一步核实。${signingSupplements(s).includes('pour_log') ? '随附的浇筑转录记录另记停机与重启时间。' : ''}${signingSupplements(s).includes('personnel') ? '随附人员登记载有当晚应到与实到人数。' : ''}具体法律责任应由司法机关认定。</p>
          <p>2006—2008 年，周小云、李红、陈静先后在南桥站附近失踪。现有卷宗能证明失踪、失物及“离家出走”的结案结论，不能证明三人的死因；本报建议重启调查，而非补写未经证实的结局。</p>
          <aside class="edition-editor-note"><b>2026 年恢复者附记</b><p>林秋在调查中取得消防验收记录，2009 年 11 月 7 日在印刷间死亡。遗稿随后被删，网站另行补录了“抑郁自杀”的说法，未附医疗证明或家属署名。此次发布保留遗稿，对她的死因仍待核实。</p></aside>
          <p class="publication-attachments" style="font-size:var(--fs-xs);color:#6f6557">附：消防验收记录、B-09 卷宗与询问笔录${signingSupplementNames(s).length ? '；补充材料：'+signingSupplementNames(s).join('、') : ''}。实名附录：赵敏、夜班工人王某，身份信息随原始询问材料刊出。</p>
        </div>
        <div class="last-card" data-edition="edited"><div class="seal">删改版</div><h2>林秋同志生平</h2><div class="byline">郑维 · 2009-11-07 23:59</div>
          <p>林秋同志，女，32 岁，本报夜班编辑。因长期抑郁，于 2009 年 11 月 7 日在印刷间自杀。本报深表哀悼。</p>
          <p>南桥站三名女性失踪案，经警方调查，均系离家出走，与南桥建设集团无关。</p>
          <p>南桥花园一期项目系市优质工程，集团董事长马国栋表示，将继续为城市建设贡献力量。</p>
          <p style="font-size:var(--fs-xs);color:#6f6557">（本版已由总编辑郑维审定。）</p>
        </div>
        ${s.flags.read_witness_request ? `<div class="last-card" data-edition="witness"><div class="seal">证人保护版</div><h2>地基下面</h2><div class="byline">林秋原稿 · 匿名校订</div>
          <p>2005 年 3 月 11 日，钢筋工赵国强在 3 号楼地基施工中坠落。夜班工人王某在询问笔录中称曾听见坑底求救声；事故报告与后附消防验收记录存在出入，当晚救援及后续处置仍待核实。</p><p>2006—2008 年，周小云、李红、陈静先后在南桥站附近失踪。本报建议对三案重新核查，现有材料不足以认定三人的死因。</p><aside class="edition-editor-note"><b>2026 年恢复者附记</b><p>林秋遗稿据留存副本恢复。此次发布不采用无证明的“抑郁自杀”说法，她的死因仍待核实。</p><p>应来信人要求，家属改称“赵某”，夜班工人仅称“王某”；删除住址、联系方式与可识别家属的信息。匿名不改变事实核验标准。</p></aside>
          <p class="publication-attachments" style="font-size:var(--fs-xs);color:#6f6557">附录只列证据名称与存档编号，不公开证人真实身份。${signingSupplementNames(s,true).length ? '补充材料：'+signingSupplementNames(s,true).join('、')+'。' : ''}</p>
        </div>` : ''}
      </div>
      <div class="last-check">原稿发稿核验：${[['victim_name','死者身份'],['page3','A-17 第 3 页'],['pattern','B-09 三起失踪记录']].map(([id,label]) => `<span class="${s.info.includes(id) ? 'ok' : 'missing'}">${label}：${s.info.includes(id) ? '已附' : '待核'}</span>`).join('')}<span class="${signingDocumentRead(s,'/archive/interview-full') ? 'ok' : 'missing'}">询问笔录全文：${signingDocumentRead(s,'/archive/interview-full') ? '已查阅' : '待查阅'}</span></div>
      ${s.flags.honeypot ? '<div class="last-note">系统维护账号仅有查看权限，不能签版或撤版。</div>' : `<div class="last-actions">
        <button class="mbtn primary" data-action="sign" data-version="original">签发原稿</button>
        ${s.flags.read_witness_request ? `<button class="mbtn" data-action="sign" data-version="witness">签发证人保护版</button>` : ''}
        <button class="mbtn" data-action="sign" data-version="edited">签发删改版</button>
        <button class="mbtn" data-action="sign" data-version="stop">撤版（不签印）</button>
      </div>`}
      <div class="last-note">签版或撤版不可撤销。原稿与证人保护版须完成死者身份、A-17 第 3 页、B-09 失踪记录及询问笔录全文四项核验；证人保护版还须先读取匿名请求。撤版会保留清样，不会印出任何文章。</div>
    </div>
  </div>`
};

 
HIDDEN['/admin/pending'] = {
  site: 'admin', title: '沅川晚报 CMS · 清样待核',
  requires: [],
  render: (s) => {
    const checks = [
      ['victim_name', '死者身份（事故报告涂黑处）'],
      ['page3', 'A-17 第 3 页（消防验收记录）'],
      ['pattern', '三起失踪案（B-09 卷宗）'],
      ['interview', '询问笔录全文（B-09 附件 2）']
    ];
    const checkDone = id => id === 'interview' ? (!!s.seenRoutes?.includes('/archive/interview-full') || Object.values(s.sources||{}).some(list=>Array.isArray(list)&&list.some(x=>x?.route==='/archive/interview-full'))) : s.info.includes(id);
    const done = checks.filter(([id]) => checkDone(id)).length;
    return `
  <div class="site site-admin">
    <div class="admin-box" style="max-width:var(--article-max)">
      <div class="scene-note">YUANCHUAN EVENING NEWS · CMS 2.0</div>
      <h2>清样待核</h2>
      <div class="admin-sub">历史账号：郑维（总编辑）　·　当前会话：本次恢复者 / 代值班编辑</div>
      <div style="border:1px solid #b8b2a5;padding:12px;margin-top:12px;font-size:var(--fs-sm);line-height:1.9">
        <b>最后一版 · 待签清样</b><br>
        发稿核验 ${done}/4。核验未完成前，清样正文不向值班编辑开放。
      </div>
      <div style="margin-top:12px;font-size:var(--fs-sm);line-height:2">
        ${checks.map(([id,label])=>{const routes={victim_name:['/archive/2005-03-11','/archive/dossier-2005'],page3:['/archive/doc/A-17','/archive/report-full','/archive/2005-03-11'],pattern:['/archive/missing'],interview:['/archive/interview-full','/archive/case-detail']};const known=routes[id].find(r=>s.seenRoutes?.includes(r));return `<div class="era-cms-check-row"><b class="${checkDone(id)?'done':'pending'}">${checkDone(id)?'✓ 已核':'○ 待核'}</b><span>${label}</span>${known?L(known,'回看材料'):''}</div>`;}).join('')}
      </div>
      <p style="font-size:var(--fs-sm);line-height:1.9;color:#5c5548;margin-top:12px">核对后可在此重新核验并打开清样，当前编辑会话保留。</p>
      <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
        <button class="mbtn primary" data-action="cms-resume">重新核验并打开清样</button>
        <button class="mbtn" data-route="/portal">返回晚报</button>
        <button class="mbtn" data-route="/search">打开检索</button>
      </div>
      <div class="hint">引用附件：${L('/archive/interview-full', '询问笔录全文（B-09 附件 2）')}</div>
    </div>
  </div>`;
  }
};

HIDDEN['/admin/honeypot'] = {
  site: 'admin', title: '沅川晚报 CMS · 管理后台',
  requires: [],
  render: (s) => `
  <div class="site site-admin">
    <div class="admin-box" style="max-width:var(--article-max)">
      <div class="scene-note">YUANCHUAN EVENING NEWS · CMS 2.0</div>
      <h2>管理后台</h2>
      <div class="admin-sub">欢迎，admin。上次登录：2009-11-07 23:59</div>
      <div style="border:1px solid #b8b2a5;padding:12px;margin-top:12px;font-size:var(--fs-sm);line-height:1.9">
        <b>待发布：最后一版（已审定）</b><br>
        林秋同志生平 · 删改版<br>
        <span style="color:#7d7d72">系统维护账号仅有查看权限，不能签版。</span>
      </div>
      <div style="display:flex;gap:8px;margin-top:14px"><button class="mbtn" data-route="/admin">退出维护账号</button></div>
      <div class="hint">如需处理待签清样，请退出后使用编辑部账号登录。</div>
    </div>
  </div>`
};

 

 
const LIFE_THREADS = [[1,"chat","2009-10-27","阿琴","煤气又涨价啦","今天送气的师傅说一瓶九十二，楼上的张姐上个月还是八十八。各家都这个价吗？我家两个人，一瓶能用俩月。",[["老南桥","我家用的八十九，自己骑车去换的。"],["小顾","住五楼的表示宁肯多花三块钱……"],["阿琴","哈哈我也是，搬上来要命。"]]],[2,"chat","2009-11-01","小顾","谁家电脑一开就响","一按开机键就嗡嗡响，过一会儿又好了。机箱是04年买的，难道要换电源？",[["修电脑的小刘","先看看风扇积灰，断电再拆，别拿手拨通电的风扇。"],["小顾","拿刷子扫了半天，好些了，谢谢！"],["球场边","我那台冬天还得拍一下才肯起来 - -"]]],[3,"chat","2009-11-05","花开半夏","今天终于领到工资了","上月加班费拖到今天，晚上去百货大楼给我妈买了件毛衣。她还嫌我买贵了。",[["阿琴","老人都这样，我妈收了还要藏到过年穿。"],["小陈","恭喜恭喜，我的还没发555"],["花开半夏","你们单位不是每月十号么？"]]],[4,"chat","2009-11-07","老南桥","阳台上养的兰花开了","搬过来三年头一回开。相机借给儿子了，没拍成，等他星期天回来再说。",[["阿琴","哪个品种？我去年买的只长叶子。"],["桥头阿强","老哥有空送我一盆，媳妇天天嫌家里光秃秃。"],["老南桥","等明年分株再说。"]]],[5,"chat","2009-10-16","小陈","求推荐一台收音机","宿舍不让开电视，晚上想听点歌。几十块钱的能收到省台不？",[["马先生","我在东门修表的摊边买的，二十五，电池另算。"],["小顾","带耳机的好，室友睡觉就不吵。"],["小陈","周六去看看。"]]],[6,"chat","2009-09-23","橘子汽水","中秋有人回不去家么","单位值班，票也没买着。准备在出租屋吃月饼看电视，有没有一样惨的来报个到。",[["花开半夏","我也是，已经让我妈把月饼留两块了。"],["夜班工人","上夜班路过，月饼倒是发了两盒。"],["橘子汽水","分我一盒啊哈哈。"]]],[7,"food","2009-11-07","小周","人民路那家粉店搬哪去了","原来在新华书店旁边的，昨天去门关了。老板娘认识我的，想吃她家的牛肉粉。",[["阿琴","搬到菜场北门里头了，门脸小。"],["小周","多谢！我还以为不开了。"],["小陈","那家辣椒巨辣，少放啊。"]]],[8,"food","2009-10-30","阿琴","蒸馒头老是缩回去","关火一揭锅盖就瘪了，发面看着挺好的。是不是面粉问题？",[["马先生","关火后等三五分钟再揭锅。"],["花开半夏","我婆婆说揉面也得揉透。"],["阿琴","今晚再试，昨天那锅当饼吃了。"]]],[9,"food","2009-10-18","橘子汽水","夜市的烤红薯","学校后门那个推车的大爷又来了，一块钱一个，热乎乎的。下课绕过去买了俩。",[["小顾","我昨天买了一个里面是白心的，不甜。"],["橘子汽水","要挑小的！"],["老南桥","天冷了少吃路边凉东西，红薯倒还好。"]]],[10,"food","2009-09-19","花开半夏","请客六个人去哪吃合适","下周同学生日，不喝白酒，预算一百五左右，城里哪家实惠点？",[["桥头阿强","纺织厂门口小饭馆，点个鱼再配几个菜就够。"],["阿琴","提前问问包间要不要最低消费。"],["花开半夏","好咧，谢楼上。"]]],[11,"food","2009-08-28","老南桥","今年的莲藕不错","早市两块一斤，挑了几节炖排骨，炖久一点才粉。菜场里新开了卖豆腐的摊子。",[["阿琴","靠东门那个？豆腐比以前的嫩。"],["小陈","排骨现在几钱一斤啊？"],["老南桥","我买的十二，没还价。"]]],[12,"work","2009-11-06","小陈","打字员兼职靠谱不","看到贴在车站的招工纸，说一千字给十块，要先交五十资料费。有没有人做过？",[["小顾","先交钱的别去。"],["修电脑的小刘","真缺打字员不至于收资料费，去正规人才市场看看。"],["小陈","明白了，差点打电话。"]]],[13,"work","2009-11-02","夜班工人","想换白班，有招仓管的没","夜班做了快两年，白天睡不好。会开叉车，会写入库单，电脑只会一点。",[["马先生","河东粮库上周贴过招工，去问问。"],["桥头阿强","问清楚有没有社保，别光看工资。"],["夜班工人","嗯，谢了。"]]],[14,"work","2009-10-25","花开半夏","服装店招周末帮工","表姐的店要整理秋装，周六周日两天，早九晚六，供一顿午饭。想找附近的学生，站内联系。",[["橘子汽水","星期六有课，单去周日行么？"],["花开半夏","周日够人啦，下次吧。"],["小周","我妹妹问的，也是只周日有空。"]]],[15,"work","2009-09-11","小顾","第一次做简历","学校就业办让交一页简历，证件照是贴上去还是打印出来？没什么获奖经历可写。",[["马先生","一页就行，写清楚实习做过什么。"],["小陈","我照片是冲出来贴的，比打印清楚。"],["小顾","收到，晚上重排一下。"]]],[16,"work","2009-08-14","修电脑的小刘","店里周一休息半天","带孩子去打预防针，周一上午不在，下午两点开门。上次送来重装系统的机器已经好了。",[["小顾","我的那台？"],["修电脑的小刘","你的是蓝色机箱吧，可以来拿。"],["阿琴","那我周二再过去配鼠标。"]]],[17,"rent","2009-10-12","小周","南桥片区租房须知（必读）","写明租金、押金、水电怎么算，别只写面议。先看房再交钱，身份证复印件注明用途。中介请另开帖。",[["马先生","顶，最好注明能不能做饭。"],["小周","补上了。"],["阿琴","租房的孩子也记得问问晚上大门几点关。"]]],[18,"rent","2009-11-07","小周","求租南桥附近一室一厅","两人住，能做饭，离公交站不要太远。三百五上下，旧家具没事，十一月底搬。",[["马先生","我这有间单间，独立水表，可能小了些。"],["小周","两个人东西多，想有个小客厅。"],["花开半夏","纺织厂宿舍有人搬出，你去传达室问问。"]]],[19,"rent","2009-11-06","马先生","南桥站附近单间带厨卫","二楼，约二十平，床和旧衣柜有，煤气自己买。每月二百八，押一付三。晚上六点以后看房。",[["小陈","能拉网线不？"],["马先生","隔壁有电话线，得自己问电信。"],["小陈","好，先看看。"]]],[20,"rent","2009-11-04","橘子汽水","女生求合租","刚毕业在商场上班，早班多，想找个女生一起租。要求干净，做饭少，周末洗衣服。",[["花开半夏","百货大楼后边有合租公告，白班去看方便。"],["橘子汽水","谢谢姐姐。"],["小周","先见面聊聊作息，合不来就别勉强。"]]],[21,"rent","2009-10-03","阿琴","房东要换电表怎么办","原来每月抄表，房东说要装预付的，费用让我出一半。这算谁的？",[["马先生","先看合同，设备一般跟房子走。"],["老南桥","和房东好好商量，旧表度数先记下来。"],["阿琴","拍了数字，明天再说。"]]],[22,"rent","2009-09-09","小陈","转租东门小屋","月底搬宿舍，房租交到十月十日，八成新书桌可以留下。窗子朝东，早晨特别亮。",[["小顾","离图书馆多远？"],["小陈","骑车十分钟。"],["小顾","我帮同学问下。"]]],[23,"market","2009-11-06","小顾","出一套大学英语四级书","去年买的，真题做了一半，有铅笔印。三本十五块，图书馆门口自取。",[["橘子汽水","有听力磁带吗？"],["小顾","有两盒，盒子裂了，带子没坏。"],["橘子汽水","周日带来看看。"]]],[24,"market","2009-11-03","马先生","转让旧自行车","二六的凤凰，车铃坏了，车闸刚换。八十块，南门菜场附近看车。",[["夜班工人","后座能坐人不？"],["马先生","能，不过最好换个脚撑。"],["夜班工人","我下班去看看。"]]],[25,"market","2009-10-22","修电脑的小刘","收旧内存条","DDR一代，256或512都收，现场试。别带笔记本条来，我这没有机器测。",[["小顾","有根金士顿256，不知坏没坏。"],["修电脑的小刘","带来试，不收检测费。"],["球场边","我还有块旧显卡，顺便问问。"]]],[26,"market","2009-10-06","花开半夏","换两张电影票","单位发了周日下午的票，临时要回家。谁有星期六的场想换？",[["小陈","周六晚上那场行么？"],["花开半夏","行，你站内说一下地点。"],["阿琴","哈哈我也有周日下午的，准备带娃。"]]],[27,"market","2009-09-12","桥头阿强","谁有闲着的电饭锅","工地休息间用，能煮三四个人的饭就行，旧一点没关系，底别漏。",[["阿琴","我家有个三升的，盖子松。"],["桥头阿强","太小了点，谢谢嫂子。"],["马先生","旧货市场星期天摊多。"]]],[28,"football","2009-10-02","桥头阿强","南桥联队2009秋季赛程与场地安排","10月11日对机修厂，18日对一中老师队，11月8日对纺织厂。都是下午三点。每人带水，球衣统一深色。",[["球场边","机修厂那场我来拍照。"],["老南桥","我只踢下半场，膝盖不大行。"],["桥头阿强","成，提前半小时来热身。"]]],[29,"football","2009-11-07","桥头阿强","周日南桥联队还缺两个人","左后卫和门将都请假了。谁下午有空？别临开场才说不来啊。",[["小周","我能踢后卫，门将真不行。"],["球场边","我带个同事来，他以前守门的。"],["桥头阿强","那太好了，三点准时。"]]],[30,"football","2009-11-06","老南桥","老水泥厂那块场地还能踢吗","上次去草都长到小腿了，门柱还在。有人知道周末开放不？",[["桥头阿强","看门的说周日上午有人训练。"],["小周","下午去吧，地上砖头多，先清理下。"],["老南桥","行，别穿新球鞋。"]]],[31,"football","2009-11-05","夜班工人","求购42码碎钉球鞋","以前那双开胶了，不想买贵的。八成新也行，周日要用。",[["小周","我那双43，可能大。"],["夜班工人","垫鞋垫试试？"],["球场边","体育用品店门口有清仓的，四十五一双。"]]],[32,"football","2009-11-02","球场边","联赛第9轮比分汇总","机修厂2:1一中，纺织厂0:0水泥厂，南桥3:2粮库。漏记了谁进球，知道的补一下。",[["桥头阿强","第三球是小周，不是我。"],["小周","终于给我正名了 哈哈"],["老南桥","下次记得把我们队名字写全。"]]],[33,"football","2009-09-27","小周","昨晚国米那场看了没","困得不行还撑着看完，早上差点错过班车。我们队里有几个意甲迷？",[["球场边","我看的文字直播，网速慢得要死。"],["桥头阿强","下次白天补觉，晚上别硬扛。"],["小周","说得容易，老婆让我陪她逛街。"]]],[34,"campus","2009-11-05","橘子汽水","毕业照底片还能洗吗","去年照相馆给的光盘，翻出来发现有两张没洗。现在拿去还能洗吧？",[["小顾","把照片拷U盘带去，别把唯一的盘弄坏。"],["小陈","东门有家一块钱一张六寸。"],["橘子汽水","明天就去。"]]],[35,"campus","2009-10-29","小顾","图书馆二楼太冷","窗户漏风，坐一下午手都僵了，准备换到阅览室。期末前人估计更多。",[["橘子汽水","带个热水袋呀。"],["小顾","占地方，怕老师说。"],["小陈","二楼靠里那排还好。"]]],[36,"campus","2009-10-09","小陈","普通话考试紧张死了","抽到的题是我的家乡，准备了半天结果只讲了两句就卡壳。下次是不是还得报名费？",[["小顾","等成绩出来再说，不一定没过。"],["橘子汽水","我把荔枝念成了栗子……"],["小陈","哈哈哈心里平衡了。"]]],[37,"campus","2009-09-02","花开半夏","给新生带路的一天","表妹去学校报到，行李太多，找宿舍走错了两次。学校门口买脸盆的比校内贵一半。",[["小顾","新生都往门口扎堆，进去超市看看。"],["橘子汽水","我当年买了个巨丑的粉色水壶。"],["花开半夏","我妹现在也嫌我挑的被套丑。"]]],[38,"campus","2009-08-25","橘子汽水","同学聚会照片发哪","相册上传一次只能传几张，邮箱附件又太大。谁帮我整理一下？",[["修电脑的小刘","先压成小一点的JPEG，再分几封邮件发。"],["小顾","原图别删，洗照片还要用。"],["橘子汽水","好吧今晚慢慢弄。"]]],[39,"photo","2009-11-01","球场边","河东的芦苇黄了","下午四点骑车过去，风很大，拍了半卷才发现镜头上有指纹。下周天气好再去。",[["老南桥","河边那段路泥多，骑慢点。"],["小顾","用胶片的？现在冲卷多少钱？"],["球场边","冲洗一起十几块，看店。"]]],[40,"photo","2009-10-24","小顾","借问相机日期怎么关","每张照片右下角都印着橙色日期，菜单里找半天没找到。佳能的旧机子。",[["球场边","菜单找日期标记，不是设置时钟那个。"],["小顾","找到了！！"],["修电脑的小刘","已经印到图里的那几张就没法直接关了。"]]],[41,"photo","2009-09-28","老南桥","旧城电影院门口","昨天路过，招牌换了。以前在那儿看电影还得排队买票，现在年轻人好像都在网上看。",[["花开半夏","我爸妈相亲就在那看的电影。"],["球场边","改天去拍个门脸。"],["老南桥","下午光线好，上午背光。"]]],[42,"photo","2009-09-10","球场边","拍小孩老是糊","侄子跑得太快，我这小数码按下去半天才拍。除了开闪光灯还有办法吗？",[["小顾","先半按对焦，等人跑到那儿再按。"],["修电脑的小刘","室外亮一点，快门会快。"],["球场边","周末试试，谢两位。"]]],[43,"photo","2009-08-16","花开半夏","洗照片的店搬了","百货大楼旁边冲印店说租金到期，搬到人民路邮局对面，下周才开。之前交胶卷的记得拿。",[["老南桥","我还有几张没取！"],["花开半夏","旧店今天下午还开。"],["老南桥","那我赶紧过去。"]]],[44,"demolition","2009-10-31","桥头阿强","楼道灯又坏了","二单元四楼的灯这周第三次坏，老张说不是灯泡，是开关接触不好。大家晚上上楼慢点。",[["老住户","我已经问过物业了，星期一来修。"],["阿琴","带孩子回来黑乎乎的，真不方便。"],["桥头阿强","先把手电放门口。"]]],[45,"demolition","2009-11-06","桥头阿强","南桥花园还我房子","家里原先的厨房面积没写进测量单，昨天拿旧房证去问，说还要等。有没有一样的？",[["小周","我叔叔那户也补了一次测绘，先留好复印件。"],["老住户","各家房型不一样，别拿别人的数字硬套。"],["桥头阿强","周一再跑趟办事处。"]]],[46,"demolition","2009-10-21","老住户","搬家纸箱哪里找","杂物装了三袋还没装完，怕书把袋子撑破。谁家有结实的纸箱？",[["阿琴","去超市后门问问，装饮料的厚。"],["桥头阿强","我车棚有两个，晚上来拿。"],["老住户","谢谢，省得买了。"]]],[47,"demolition","2009-09-20","马先生","新房水龙头漏水","交钥匙后第一次开总阀，厨房接头往下滴。是自己买垫圈还是找施工方？",[["老住户","先报修，别自己拆了说不清。"],["小周","物业处有登记本，写日期和房号。"],["马先生","明早过去登记。"]]],[48,"demolition","2009-08-11","阿琴","旧家具别往楼梯间堆","这几天搬家的人多，楼梯口放了个破柜子，抱孩子过去都挤。麻烦搬走哈。",[["桥头阿强","不是我家的，我明天帮忙问。"],["老住户","晚上容易绊着，先挪到院里吧。"],["阿琴","谢谢邻居们。"]]]];
// V4.3: Ordinary people notice different parts of the SAME city; none of these threads rewards an evidence flag.
LIFE_THREADS.push(
 [61,'chat','2009-11-06','阿琴','河东市场那个临时站牌放哪儿了','今天带孩子去河东市场，那根6路站牌给围起来了。我走到路口又绕回来，谁知道挪到哪儿了？明早还得带老人坐车呢。',[
 ['小周','靠邮局那头，往东走一点，别过桥。'],['阿琴','往东是河东桥那边吧？确定不用过马路？'],['小顾','我下午刚下的车。老地方再往前走一百来米吧，竖了块木牌。'],['花开半夏','木牌被小摊挡住了，我下车时差点没看见。'],['老南桥','大字写得不清楚，要不明天我去拍张照给你们看。'],['阿琴','谢啦，我一早就去，不麻烦你跑。'],['球场边','公交公司网页挂通知了，6号开始搬，12号预计搬回。'],['小陈','说是12号，到时候别又拖几天……'],['桥头阿强','雨棚修得七七八八，排水沟还开着，带老人别走围挡里面。'],['小周','从百货大楼那边坐1路再转也行，就是绕。'],['阿琴','晚上路过看了，找到啦。站牌真不显眼。'],['小顾','到时候搬回去再发个帖，省得白等。']]],
 [62,'chat','2009-11-06','小周','人民路周二停水？我家楼道没贴通知','我妈听邻居说10号停水，去问物业又说没接到通知。报纸上倒是登了，究竟停哪一段啊？',[
 ['阿琴','是不是新华书店到百货大楼那段？报纸写的是白天水压低。'],['小陈','我在邮局那头，昨晚还有水，周二再看。'],['老南桥','先接两桶，做饭洗菜够用了。别听别人说要停三天。'],['花开半夏','我住的院子通知栏也没有，物业大爷说下午贴。'],['小周','所以不是全城停？我还以为今天就没水了。'],['修电脑的小刘','我店靠书店，昨天物业发单子了，早8点到下午4点。'],['橘子汽水','我们单位卫生间会不会没水啊……'],['小陈','真要停八个小时，把开水提前烧好呗。'],['阿琴','我刚问了楼长，说二楼水压可能小，没说完全停。'],['小周','多谢各位。妈已经把盆都摆出来了，我再给她说一声。'],['老南桥','老楼水管刚修好，恢复供水先放会儿黄水再用。']]],
 [63,'campus','2009-11-07','小顾','图书馆换证，旧卡里的押金还算吗','下周一开始换借阅证，我手里这张是05年的，一直不舍得换。以前交的押金还在吧？明天周日能不能先办？',[
 ['小陈','新闻上说押金和借阅记录都保留，不用急着第一天办。'],['小顾','借的那本书还有一周到期，怕系统不认。'],['花开半夏','我上次补证也是等周一，周日办证处不开。'],['橘子汽水','那我先不去了，星期一午休再过去。'],['老南桥','带身份证和旧卡，我去年换过一次有用。'],['小陈','这次重新换，不是去年那个塑料封皮。'],['小顾','哈哈我没仔细看通知，原来换的是新系统。'],['修电脑的小刘','别把旧卡提前扔了，工作人员要核对借书记录。'],['林秋','我的旧卡春天丢过一次，后来在大衣兜里找到了，已经作废。老卡不能再刷。'],['小顾','林编辑也来灌水啊。那我周一带上旧卡去。'],['阿琴','早上去排队的人肯定多，下午估计好点。'],['林秋','能用就用，别为了换证早起排队，哈哈。']]],
 [64,'football','2009-11-06','球场边','星期天比赛到底去哪个门进？','周日南桥联队对纺织厂，通知说机修厂球场。上回北门锁着，让我们绕一大圈。有人问过门卫吗？',[
 ['桥头阿强','这回开北侧小门，工会跟门卫说好了。'],['老南桥','下午三点开始吧？我打算早半小时到。'],['小周','我去守左后卫，别又叫我客串门将 -_-'],['球场边','我带胶卷相机，大家站定了再拍，别一直跑。'],['桥头阿强','足球赛不跑怎么踢！'],['花开半夏','能带小孩看不？上回好像有人卖冰棍。'],['老南桥','小孩能看，不过看台没什么遮挡，带件外套。'],['夜班工人','我星期天要换班，不一定赶得上。球鞋先别给我留。'],['桥头阿强','收到。我另找个人顶你，别为了踢球耽误上班。'],['小顾','一中老师队也去吗？我朋友在那边踢。'],['球场边','不是同一场，赛程看上星期论坛置顶帖。'],['小周','开球是三点，谁迟到就拿去买矿泉水。']]]
);

const LIFE_BLOG = [[1,"2009-04-12","生活","难得休一天",["睡到十点半才起，发现米缸见底了。下楼碰到王姐，她说东门菜场豆腐比西门便宜两毛。我买回来才发现忘了葱，又不想出门，就这么炒了。","昨晚电视看到一半睡着了，谁知道《潜伏》后来余则成怎么样了？不要告诉我结局，就说昨晚那集。"],[["阿琴","你是第几集睡着的啊？"],["林秋","不知道，哈哈，电视开着我人就没了。"]]],[2,"2009-04-26","读书","图书馆的卡找到了",["把冬天外套拿去洗，在内兜摸到借书证。前两个月找不到，还花了钱补了一张。问工作人员说旧的已经作废，只好留着当书签。","借了两本散文，还有一本做菜的，厚得很，估计看完得下个月。"],[["小顾","做菜那本有图么？"],["林秋","没彩图，黑白的。不过字蛮大的，照着做应该行。"]]],[3,"2009-05-06","工作","今天换了台电脑",["老机器开方正的时候总卡，编辑部给我换了一台同事淘汰下来的。键盘的空格键特别硬，敲半天手指疼。","小陈说给我找个旧键盘，比这个好使。千万别又是缺了一个键的，上回那个没有右边的Ctrl。"],[["小陈","我桌下还有一个，明早拿来。"],["老周","留着旧机，别忘备份字库。"]]],[4,"2009-05-19","生活","楼下的小猫",["吃晚饭时一只黄猫蹲在窗台叫，给它掰了一点馒头，它闻闻走了。第二天又来了，这次干脆坐在花盆旁边晒太阳。","王姐说是隔壁家的，不是流浪猫，让我别天天喂，主人回家还以为它生病不吃饭。"],[["阿琴","猫才不吃白馒头呢！"],["林秋","汗……我还特意给它掰小块了。"]]],[5,"2009-06-03","菜谱","番茄鸡蛋面",["下班太晚，菜场快收摊，买了两个软番茄和一把面。先炒蛋盛出来，番茄炒出汁再加水，下面条，最后倒蛋。","一只锅搞定，不用再洗炒锅，适合我这种懒人。下次盐少一点，今天吃完喝了一大杯水。"],[["阿琴","加一点糖，酸味会好点。"],["林秋","收到，师傅！"]]],[6,"2009-06-15","生活","给家里打电话",["妈说电风扇坏了，叫我回家时带个新的。我问她坏哪儿了，她说摇头的时候咯吱响，不摇头还能吹。","我打算周六回去看看，没准只是松了颗螺丝。她又嘱咐我别买太贵的，说家里那个用了十年。"],[["老周","电器旧了别硬修，安全第一。"],["林秋","嗯，先看看再决定。"]]],[7,"2009-06-28","工作","排版出洋相",["体育版把两张照片说明弄反了，幸亏校对大姐发现得早。自己看了三遍，愣是没看出来。","以后图片编号写在文件名最前头，不能再叫照片1、照片2。记在这儿吧，省得明儿又被校对大姐说。"],[["小陈","你上次还说我文件名乱呢（笑）"],["林秋","行行行，这回轮到你说我了。"]]],[8,"2009-07-12","生活","停电的下午",["屋里闷得不行，拿蒲扇扇了半天，后来索性去新华书店蹭凉快。没买书，倒是站着翻完一本杂志，腿都酸了。","回来冰箱化了些水，先把剩菜热了，今晚不敢再留。希望明天别停。"],[["小顾","我们那边下午四点就来了。"],["林秋","我家六点多，热坏了。"]]],[9,"2009-07-23","工作","说好的早下班",["老周说今晚肯定能早走，结果九点半才把版送下去。以后再信他我就是猪。","小陈从楼下带的奶茶挺好喝，就是太甜了。喝完精神得很，现在还不困。"],[["老周","今天是临时插稿，不算！"],["小陈","下次给你买半糖的。"]]],[10,"2009-08-02","生活","缝了个枕套",["妈拿来一块花布，说裁衣服剩的。我照着旧枕套剪，结果窄了半寸，硬塞进去鼓鼓囊囊。","针脚歪得没法看，只能把那面朝下。幸好不是给别人做的。"],[["阿琴","先量尺寸再留缝头，哈哈。"],["林秋","别笑，能用就好。"]]],[11,"2009-08-17","读书","旧书摊的周末",["东门桥头摊上买了本《围城》，书脊掉了一半，老板算我三块。以前借来看没看完，这次打算带去上班吃饭时翻。","另一本烹饪书翻开全是油点子，估计前主人用得很认真，还是没买。"],[["小顾","旧书摊星期天上午最多。"],["林秋","你下次去叫我。"]]],[12,"2009-08-30","生活","鞋买大了",["商场打折，买的时候穿着薄袜子试没觉得大，回家走了几圈才发现后跟直掉。发票还在，明天去问问能不能换。","我怎么每次打折都买不合适的东西……"],[["花开半夏","没穿出门就好换，盒子也带上。"],["林秋","盒子差点扔了，多谢。"]]],[13,"2009-09-13","工作","新来的实习生",["今天带小陈弄标题，他拿来的稿子格式特别齐，就是每段前面敲了四个空格。教他用段落设置，他学得很快。","想起我刚进报社的时候连打印机都不会换纸，老周在旁边叹气。现在轮到我了。"],[["小陈","姐别在网上说我啊！！"],["林秋","哈哈，没写全名。"]]],[14,"2009-09-22","菜谱","土豆丝试验",["切了半个钟头，粗细还是差好多。下锅先放醋，炒出来比之前脆一点。剩下半个土豆煮汤了。","对了，切完泡水真的有用，就是忘了捞出来，差点连盆里的水一起倒进锅。"],[["阿琴","锅要热，火大，动作快。"],["林秋","这对我要求太高了……"]]],[15,"2009-10-04","生活","国庆在家",["回去帮妈晒被子，她非让我把旧衣服都带走，说占柜子。翻出来一件上学时的牛仔外套，居然还能穿，就是袖口磨白了。","带了半袋家里种的花生回来，准备分给同事。明天又上班，假怎么过得这么快。"],[["小陈","花生给我留点！"],["林秋","给你留了一小包，别抢老周的。"]]],[16,"2009-10-23","生活","理发失败",["就说修短一点，出来像剪了个学生头。回报社被笑了一晚上，主任还问我是不是新来的。","算了，头发长得快。下次还是去老地方，多走两站路就多走两站。"],[["阿琴","发张照片看看呀。"],["林秋","不发不发，等长长了再见人。"]]],[17,"2009-11-03","工作","打印机又卡纸",["晚饭后打印一份小稿，纸卡在里面，三个人研究半天。最后发现纸盒装得太满，拿掉一叠就好了。","小陈把那张揉皱的纸贴在机器上写“别贪多”，我觉得挺有道理。"],[["老周","贴归贴，别挡住散热口。"],["小陈","知道啦主任二号。"]]]];
const CITY_CANON = Object.freeze({
  snapshot:'2009-11-07', city:'沅川市', districts:['南桥老街','河东','东门','人民路'],
  institutions:['纺织厂','机修厂','粮库','新华书店','百货大楼','市图书馆'],
  forumSince:2003, blogSince:2004, companySince:1998,
  chronology:['1990年代 南桥旧河道填埋','2003 沅川论坛开站','2004 林秋开设个人博客','2005-03-11 原有事故时间线','2009-11-07 网站主要快照'],
  conventions:'公开页面沿用原作资料；未发布缓存与2009-11-08后留言独立标识。普通帖子不添加可采集证据；人物称呼与既有案件人物保持一致。'
});
LIFE_THREADS.push(...[[49,"chat","2009-11-06","阿琴","东门菜场修棚子，明天别走东门","卖豆腐那几个摊子都挪到北边去了，我早上绕了半圈才找到。听说要修三天。",[["老南桥","我从西门进的，菜价没变。"],["小周","谢啦，明早正好去买鸡蛋。"]]],[50,"chat","2009-10-19","小顾","宿舍电话卡还有余额怎么查","上回打到一半没声了，卡背面那串号码磨没了。",[["小陈","拿到校门口报刊亭问问，那里卖的卡。"]]],[51,"food","2009-11-02","马先生","家里泡的萝卜发白","坛子口有一层白的，闻着不臭。老婆说扔掉，我舍不得。",[["阿琴","别吃了，重新泡吧，没几个钱。"],["老南桥","坛子先洗干净晾透。"]]],[52,"work","2009-10-30","夜班工人","粮库那边招满了","前几天有人问仓管，我今天路过门口，告示撕掉了。白跑的人就不用去了。",[["马先生","我问了老同事，下月可能还要一个装卸工。"]]],[53,"rent","2009-10-24","小周","房租交了收条怎么写","房东说写在合同背后就可以。我第一次自己租，不太懂。",[["马先生","写金额、哪几个月、日期，双方签字就行。"],["小周","多谢，已经弄好了。"]]],[54,"market","2009-11-01","小陈","求一根打印机数据线","办公室旧打印机的线找不着了，好像是很宽的那种头。",[["修电脑的小刘","并口线？店里有，拿机型来对一下。"],["小陈","明天抄一下型号。"]]],[55,"football","2009-10-28","球场边","上次比赛的照片洗出来了","拍糊了不少，尤其最后那个进球。周日我拿相册过去，想要的自己挑。",[["桥头阿强","留一张全队的给我。"],["小周","不要洗我摔跤那张！！！"]]],[56,"campus","2009-11-06","小顾","图书馆换证要带啥","原来的借书证塑料皮裂了，说是周一换证，可我押金条早找不着了，怎么办？",[["橘子汽水","带学生证就行，我去年换过。"]]],[57,"photo","2009-10-24","球场边","河东桥下面的芦苇","下午四点光线还行，拍了几张，缩图传不上来，等我回家用电脑。",[["老南桥","以前那边是个码头，现在好久没过去了。"],["小顾","求原图做桌面～"]]],[58,"photo","2009-09-18","橘子汽水","相机日期总跳回2006年","每次换电池就得重新设时间，拍出来全是错的。",[["修电脑的小刘","看看说明书，是不是有单独的时钟电池。"]]],[59,"demolition","2009-10-20","老住户","老街门牌号是不是要重编","邮递员说最近有几封信地址写的还是旧号，弄不清送哪家。",[["阿琴","我妈那栋门上新旧号都贴着。"],["马先生","去居委会问一下，办证件也用得着。"]]],[60,"chat","2009-09-30","花开半夏","国庆商场营业时间","我们柜台这几天早上九点开，晚上九点半关，买衣服的别太早来哈。",[["阿琴","童装柜也这个点？"],["花开半夏","应该一样，具体问服务台。"]]]]);
const LIFE_BOARDS = [
 ['chat','沅川茶馆','家常闲话，邻里之间','阿琴'],['food','吃喝玩乐','菜场、小馆子和家常菜','阿琴'],
 ['work','求职招聘','本地招工、求职和兼职交流','马先生'],['rent','租房信息','房源、合租与租住经验','小周'],
 ['market','二手市场','闲置物品互换及转让','修电脑的小刘'],['football','足球版','本地业余联赛及球迷交流','桥头阿强'],
 ['campus','校园一角','学习、就业、同学聚会','小顾'],['photo','摄影天地','家用相机和沅川街景','球场边'],
 ['demolition','拆迁交流','南桥片区居民交流','桥头阿强']
];
// Two mundane diary updates connect the paper's service notices to Lin Qiu's daily life.
LIFE_BLOG.push(
 [18,'2009-11-07','生活','旧借书卡先不扔',['晚报今天登了换借阅证的通知，编辑部几个同事问押金要不要重新交。我早上给图书馆打了个电话，人家说不用，把旧卡带去核对就行。','我那张旧证四月份就作废了。也不知拿着去有没有用，先放抽屉里，周一有空再去问。小顾说他也要换，回头让他帮我打听一声。'],[['小顾','我今天在论坛问了一圈，下周一去。'],['林秋','好，借过的书别忘了先记一下。'],['小陈','你就是怕又找不到卡吧哈哈']]],
 [19,'2009-11-06','生活','买水桶的小算盘',['人民路周二要修水管，隔壁王姐说最好提前接水。楼下杂货店的塑料桶要十二块，我嫌贵，回家发现以前装洗衣粉的桶还在，刷了半天。','晚上给妈打电话，她听到这个事又开始说我不爱收拾。她还不知道我翻箱倒柜找出两双旧拖鞋。停水那天我大概还在报社，留一点给早上洗脸就行。'],[['阿琴','洗衣粉桶别装喝的水！'],['林秋','知道知道，只拿来冲厕所。'],['老周','办公楼周二水箱检修，茶水间也别指望有热水。']]]
);

const LIFE_PROFILES = {
 '阿琴':['2004-06-18','南桥','喜欢下厨，家里有个上小学的孩子','今天吃什么？'],
 '小顾':['2007-09-02','东门','学生，爱逛旧书摊、折腾电脑','努力过四级……'],
 '花开半夏':['2006-04-16','人民路','商场职员，周末常回家','平平淡淡才是真 :)'],
 '小陈':['2008-10-09','沅川','报社实习生，刚开始学排版','学习中，请多关照'],
 '老南桥':['2003-11-20','南桥','老街居民，养花、踢球','有空来坐坐。'],
 '桥头阿强':['2004-03-14','南桥','工地职工，南桥联队组织者','星期天下午踢球！'],
 '小周':['2005-08-06','南桥','在城里租房，平时爱看球','国米加油！'],
 '马先生':['2004-12-01','河东','做过仓库管理，有闲置房源','有事慢慢说。'],
 '夜班工人':['2006-02-11','南桥','倒班职工，偶尔参加球队','白天补觉，晚上上班'],
 '橘子汽水':['2008-06-22','东门','年轻上班族，喜欢听歌拍照','^_^'],
 '修电脑的小刘':['2005-05-09','人民路','经营电脑维修小店','有问题发帖，看到会回。'],
 '球场边':['2005-10-18','河东','业余联赛观众，爱好摄影','胶卷还没拍完'],
 '老住户':['2004-02-27','南桥','老街居民','少说两句，多做点事。'],
 '老周':['2004-09-13','沅川','报社同事',''], '林秋':['2004-08-08','沅川','报社夜班编辑','']
};

/* V4.2 · forum conversation restoration: authored follow-up exchanges, no clue triggers. */
const LIFE_EXTRA_PROFILES = {"东门老田": ["2003-12-08", "东门", "以前修过车，平时骑自行车跑菜场", "东西坏了先别急着扔。"], "豆腐摊老冯": ["2005-05-23", "东门菜场", "在菜场卖豆制品，起得早睡得早", "早上五点开门。"], "热水瓶": ["2007-03-21", "河东", "刚租房的学生，常问生活琐事", "冬天抱个热水瓶"], "黑框眼镜": ["2006-09-19", "城西", "常在电脑城帮忙，什么都想拆开看看", "先备份，再折腾。"], "沙发土豆": ["2006-12-05", "沅川", "电脑爱好者，放假喜欢窝家里", "没事别叫我下楼  =.="], "河东阿梅": ["2004-07-11", "河东", "商场营业员，爱逛菜场和租房版", "有空来河东玩呀"], "白杨树": ["2007-01-06", "市区", "毕业不久，正在找工作", "希望今年顺利一点。"], "白袜子": ["2008-03-16", "南桥", "联队替补球员，偶尔在摄影版发帖", "十号晚上踢球找我"], "桥西木木": ["2006-06-09", "桥西", "做账务工作，周末喜欢闲逛", "起床困难户"], "邮局小田": ["2005-02-16", "老城", "在邮局上班，喜欢帮人找旧地址", "寄信还是要写清门牌号"], "盐汽水": ["2007-05-29", "人民路", "刚参加工作，爱打游戏", "别拖我下水~~"], "河畔风": ["2004-11-17", "河东", "公交乘客，平时喜欢钓鱼", "今天也没钓到"], "胖大海": ["2005-08-12", "东门", "医院旁边药房店员", "多喝水少熬夜"], "七点半": ["2008-01-17", "沅川", "普通工薪族，工作日坐早班公交", "争取每天准点下班"], "棉花糖": ["2008-08-06", "东门", "喜欢做手工和照相", "哈哈，顺其自然。"], "薄荷叶": ["2006-03-24", "城东", "中学老师，有时候帮学生问事", "作业明天交。"]};
Object.assign(LIFE_PROFILES,LIFE_EXTRA_PROFILES);
const LIFE_REPLY_EXT = {"1": [["东门老田", "92？？我昨天才灌的90，送气的还说下个月要调价。"], ["阿琴", "你东门的？我这边送上楼还要另给2块钱呢。"], ["豆腐摊老冯", "我家两口子一天三顿都做，一个月就没了，真羡慕能烧两个月的。"], ["热水瓶", "不一定是涨价，看看是不是多算了送气费。"], ["小顾", "我住学校宿舍不敢用气罐，食堂又吃不起，愁。"], ["阿琴", "问过了，原来送到5楼算3块钱。前面那个92是连搬运费的，白吵半天……"], ["东门老田", "哦，难怪。我又不是天天灌气，下次碰上再说。"], ["老南桥", "大家记得找有证的店，便宜两块也得看安全。"]], "2": [["黑框眼镜", "我的也是，开机嗡一会就不响了。风扇换过一个，没用。"], ["修电脑的小刘", "先听听是电源那边响还是CPU那边。别急着换风扇啊。"], ["小顾", "刚掀开机箱，里面毛比我家扫帚还多……"], ["沙发土豆", "LS小心点！！别拿吸尘器往板子上招呼 - -"], ["小顾", "用软毛刷清了，开机安静多了，先这么凑合。"], ["黑框眼镜", "翻到了，顶一下。我那个是侧板没卡好，按住就不响。"]], "3": [["河东阿梅", "我今天也发钱了，去银行排队排到快关门。"], ["花开半夏", "我那件毛衣袖子太长了，我妈说拿去改，比换货还省事。"], ["阿琴", "颜色买的啥？老人喜欢颜色亮点的。"], ["花开半夏", "深紫红，销售员说显白，我妈说像窗帘T_T"]], "4": [["白杨树", "兰花开花不容易啊，记得拍给大家看。"], ["老南桥", "周日儿子才回来，到时候他帮我传。"]], "5": [["沙发土豆", "想听歌买个小收音机就行，别图便宜买那种自动选台的，转半天收不到。"], ["小陈", "买到了，在人民路修表那里。晚上能听省音乐台。"], ["小顾", "十点以后还有点歌节目，写信去也可以。"], ["小陈", "哈哈我就听听，唱得比我好就行。"]], "6": [["热水瓶", "我回家了，火车站人多得吓人。"], ["小陈", "我们是中秋轮值，说实话有加班钱也还行。"], ["橘子汽水", "后来还是买了半只烤鸭，一个人吃两顿。"]], "7": [["豆腐摊老冯", "前头左拐第二个门脸，门口挂红灯笼的。"], ["小周", "中午去了，认得那个老板娘，果然搬了。"], ["阿琴", "她家拌粉也好吃，早上队最长。"], ["河东阿梅", "听说她儿子考到外地去了，现在剩两口子忙不过来。"], ["小陈", "上回去人家还给我添了一勺汤，挺好的。"], ["小周", "我买了两份，辣椒不小心都放了，舌头没了= ="], ["豆腐摊老冯", "叫你少放了嘛。"], ["小顾", "看饿了，明儿中午去。"]], "8": [["河东阿梅", "我也缩，后来才发现开锅就揭盖太急。"], ["阿琴", "按大家说的又蒸了一次，没塌！就是没外面卖的白。"], ["老南桥", "白不白不要紧，蓬松就好。"], ["热水瓶", "有图没，想看看多大。"], ["阿琴", "手机照的全糊，等小孩把相机拿回来再拍。"], ["豆腐摊老冯", "我媳妇做的包子老是塌，回头给她看看这帖。"]], "10": [["河东阿梅", "六个人一百五还想吃好点，菜别点太多肉。"], ["花开半夏", "我们几个女生，量不大。"], ["东门老田", "去食品厂旁那家小炒，小份菜可以拼。"], ["阿琴", "订桌时记得问茶位费，吃完才发现就难受了。"], ["花开半夏", "最后在纺织厂门口吃的，结账一百三十六，还剩一道青菜。"], ["小周", "那挺会点呀，我们六个人一百五都不够喝饮料。"]], "11": [["河东阿梅", "早市藕最近是便宜，不过要挑两头封好的。"], ["老南桥", "早上去晚了都挑剩下的，明天早点起。"], ["阿琴", "我家孩子只吃藕片，炖烂了还不肯吃。"]], "12": [["白杨树", "别给钱，太像骗人的了。"], ["小陈", "我给电话打了，他们说是保证金，越说越不靠谱。"], ["黑框眼镜", "我同学上个月交过，十几天没活儿干，也不给退。"], ["花开半夏", "站台那张纸我看见了，印得还挺像回事。"], ["小陈", "我明天路过把电话号码抄下来问问工商。"]], "13": [["东门老田", "粮库有个门卫认识我，我问问，别抱太大希望。"], ["夜班工人", "谢啦，周二有空我能过去。"], ["马先生", "叉车证有没有？人家有时候会问这个。"], ["夜班工人", "有的，前年考的。"], ["东门老田", "问过老王了，仓库现在不要人，倒是还缺俩装卸的。"], ["夜班工人", "那我先不去了，我腰不好干不了重活。"], ["桥头阿强", "慢慢找，别为了换白班身体更受罪。"]], "14": [["河东阿梅", "最近到处招周末工，商场这边也在找理货。"], ["橘子汽水", "我们学校有人在找呢，要我帮你问问吗？"], ["花开半夏", "我表姐说暂时够了，谢大家，先不顶了。"]], "15": [["黑框眼镜", "千万不要把手机号写错！我投了二十份都没电话，发现写反了两位。"], ["小顾", "太惨了，我检查一下……"], ["小陈", "应届生写实习经历和社团活动就行，别凑满两页。"], ["白杨树", "字体别花，打印店的机器不一定认得。"], ["小顾", "后来老师帮我改了，收获就是最好留电子版。"]], "16": [["东门老田", "小刘你周一不开门，那修好的机子我周日过去取。"], ["修电脑的小刘", "行，下午我在，带上维修单。"]], "17": [["河东阿梅", "我补一条：屋里家具坏了拍照留着，搬走时省得说不清。"], ["小周", "收到，晚上整理到主楼。"], ["黑框眼镜", "网线能不能装也得提前问，我那屋房东不许钻墙。"], ["马先生", "那就沿门框走明线，不一定要打孔。"], ["热水瓶", "学校放假前房子不好租，签半年还是一年要说清。"], ["小周", "更新了一下帖子，增加合同和水电费那段。"], ["老住户", "邻里之间吵架也常因煤气钱没说清，白纸黑字总比口头说强。"], ["小顾", "还有合租门锁谁换的问题，楼主加一下？"], ["小周", "好，晚上回去补进去。"]], "18": [["白杨树", "纺织厂东墙那边有个小两居，不过离站有七八分钟。"], ["小周", "住不了太贵的，有电话吗？"], ["白杨树", "门口贴了纸，我下午骑车再看看。"], ["花开半夏", "我给你问了下，好像五百，不合预算。"], ["小周", "500啊。。。那算了。麻烦你啦"], ["马先生", "还有一个老工房，水电单算，房东是我邻居。"], ["小周", "能做饭就行，下周六有时间看。"]], "19": [["河东阿梅", "这一片租金差不多这个价。"], ["马先生", "看房请提前半小时说一声，不然我可能在外头。"], ["热水瓶", "晚上楼道有灯吗？我现在住那边三楼，灯坏了很久。"], ["马先生", "我这栋的灯好着，三楼是老式声控的。"], ["小陈", "我找到同学了，他晚上给你打电话。"]], "20": [["河东阿梅", "我这有个妹妹也在找室友，不过人家做夜班，不知道合不合。"], ["橘子汽水", "夜班我怕睡不好，我周末白天要补觉。"], ["花开半夏", "你搬的时候我有空，帮你搬一趟。"], ["橘子汽水", "谢啦！八字还没一撇呢 哈哈"], ["小顾", "合租先把电费怎么算说清楚，有人整夜开电脑。"], ["沙发土豆", "你是不是说我= ="]], "21": [["黑框眼镜", "最好问问房管所，别光听中介讲。"], ["阿琴", "房东今儿来谈，意思是大家各出一半，以后换房子表也留下。"], ["河东阿梅", "那应该房东出吧，除非合同上写了另算。"], ["小周", "约定不成先别交，看看原合同有没有。"], ["阿琴", "看了，没写。和他讲了半天，最后说先不换了。"]], "22": [["小顾", "同学说要带床的，不然还得再买。"], ["小陈", "屋里有张单人床，旧了点，弹簧没坏。"]], "23": [["白杨树", "磁带有点旧问题不大，最好试听一下。"], ["橘子汽水", "我想要，我周日中午有空。"], ["小顾", "我上午去图书馆，十二点半门口等。"], ["黑框眼镜", "这年头还有人听听力磁带啊，我都是拿MP3听。"], ["小顾", "没办法，考试那边给的就是磁带。"]], "24": [["东门老田", "我修车摊能给你看看刹车，车闸新换的不一定调得正。"], ["马先生", "成，你明早开门吧？"], ["夜班工人", "车先给我留到星期天中午，去试试。"], ["马先生", "行，先到先看。"]], "25": [["黑框眼镜", "DDR一代的512现在多少钱收？"], ["修电脑的小刘", "看型号，没坏的一般十几块，老机器用的。"], ["小顾", "我昨晚装内存把卡扣掰断了，哭。"], ["修电脑的小刘", "不要硬掰，带来我看看还有没有救。"], ["沙发土豆", "我还留着两条128MB的，有人要吗？"], ["黑框眼镜", "当纪念品吧哈哈。"]], "27": [["河东阿梅", "我家有个四升的，不过没饭勺，锅盖有点凹。"], ["桥头阿强", "凹不要紧，能插电就行。"], ["河东阿梅", "饭煮得熟，就是开关有时候弹不起来。"], ["桥头阿强", "那还是算啦，工地要用，怕出事。"]], "28": [["球场边", "赛程我贴小区门口去了，有改动记得提前通知。"], ["桥头阿强", "好，周五晚上前确认。"], ["老南桥", "我膝盖不行，帮大家看包还是可以的。"], ["小周", "老哥别装，你不上场谁帮我们踢任意球。"], ["老南桥", "你少抬举我，腰都直不起来。"], ["桥头阿强", "十号后还有场友谊赛，到时另发帖。"]], "29": [["白袜子", "门将我可以，就是手套只有一只。"], ["球场边", "我同事有一副，到时借你。"], ["桥头阿强", "说下啊，没报名费这回事。场地钱到时候AA，别现在给我钱。"], ["小周", "要穿什么颜色？我只有红的。"], ["桥头阿强", "深色就行，守门随便。"], ["白袜子", "那我带两瓶水，明天见。"], ["夜班工人", "不一定赶得上开场，我争取后半场来。"]], "30": [["东门老田", "门口那堆沙子最好先扫了，滑。"], ["球场边", "我拿扫把去，谁带垃圾袋。"], ["小周", "带了，下午见。"]], "31": [["白袜子", "我还有双四二码的，鞋带坏了，四十块。"], ["夜班工人", "新旧程度咋样，有照片吗？"], ["白袜子", "我不会传，明天带到场边给你看。"]], "32": [["白袜子", "南桥那个球是不是第二球算乌龙的？"], ["桥头阿强", "没算，裁判说碰到了守门员不影响进球人。"], ["小周", "第三球真是我啊……帮我写上谢谢了。"], ["球场边", "照片拍着了，等洗出来就清楚。"], ["老南桥", "积分表下周更新吧？别又落下我们。"], ["白袜子", "好，我帮阿强记。"], ["桥头阿强", "收到，这周别忘带队旗。"]], "33": [["沙发土豆", "看了！看到一半我爸把电视关了……郁闷！"], ["小周", "这么大人还被赶哈哈哈。"], ["白袜子", "问一句，国米球衣哪里有卖便宜的。"], ["球场边", "我一般在体育用品市场买仿版，不介意就行。"], ["沙发土豆", "别聊了，我这破网看图都半天。"]], "34": [["河东阿梅", "要带原光盘去，冲印店能直接读。"], ["橘子汽水", "昨天去洗了，有一张颜色特别暗，店员说原片就这样。"], ["小顾", "下次记得备份两份，我那个盘有次读不出了。"], ["黑框眼镜", "最好刻一张备用，U盘不一定保存得久。"]], "35": [["热水瓶", "那扇窗纸条都贴了两回，没人来修。"], ["小顾", "今天换到一楼了，人多但是暖和。"], ["小陈", "我去借了份去年试卷，晚上发你邮箱。"]], "36": [["白杨树", "我紧张时说话也结巴，放慢一点好多了。"], ["小陈", "成绩出了，居然过啦！先谢谢大家。"]], "38": [["黑框眼镜", "发网盘链接也行，就是朋友上网不方便。"], ["橘子汽水", "最后发到邮箱了，分四封邮件，终于传完。"], ["小顾", "回头我帮你做相册，照片最好按时间排。"]], "39": [["河东阿梅", "芦苇地那边风大，我上回车都差点吹倒。"], ["球场边", "后来去又拍了几张，人少的时候挺好看的。"]], "40": [["白袜子", "有的机子关掉日期显示还会写在照片里吧？"], ["球场边", "显示屏上看到不代表拍进去，拍一张试试。"], ["小顾", "成了成了，右下角的日期没了！谢过~~"], ["黑框眼镜", "说明书网上能找到PDF，不用一直翻菜单。"]], "42": [["黑框眼镜", "闪光灯太近容易红眼，别一直对着眼睛照。"], ["球场边", "周末拍完了，曝光正常就是人还是糊……"], ["小顾", "拍小孩还得有耐心，哈哈。"]], "44": [["河东阿梅", "我们这栋上回修好两天又坏，物业一直说换线路。"], ["老住户", "到底修好了没？我晚上回去想从那楼梯走。"], ["桥头阿强", "还没，先走东边楼梯。"], ["阿琴", "孩子晚上补课回来怕黑，都不敢一个人上。"], ["东门老田", "旧灯座接触不好，换了灯泡也没用。"], ["老住户", "我明天去问物业，问到了来回。"]], "45": [["老住户", "我家厨房也少算了两平，人家说老图纸看不清。"], ["桥头阿强", "我拍了旧屋门口的尺寸，到时候带去。"], ["小周", "拿照片不一定管用，还得测绘单，先让他们签收申请。"], ["河东阿梅", "材料别只交原件！上个月我邻居丢了一份。"], ["老住户", "下午已经去登记了，说下周有答复。"], ["桥头阿强", "等他们真给答复再说吧。"]], "46": [["东门老田", "快递点有那种厚箱子，我拿过几个。"], ["老住户", "谢谢小阿强，晚上两个箱子够用了。"]], "47": [["河东阿梅", "报修工单拍照存一下。"], ["马先生", "昨天物业来换了一个垫圈，今天暂时不滴了。"], ["老住户", "过两天再看看，水渗到柜子里麻烦。"]], "48": [["老住户", "住一楼的老孙说那柜子是他儿子留下的，明天找人拖走。"], ["阿琴", "今天看见移走了，谢谢大家。"], ["桥头阿强", "不是多大事，互相帮一把。"]], "49": [["豆腐摊老冯", "我摊位搬到北边第四个，豆腐还是原来那个价。"], ["阿琴", "终于看见了，买两块嫩的。"], ["东门老田", "雨棚修完估计周一恢复。"]], "50": [["黑框眼镜", "去营业厅查最稳妥，手机短信可能要开通服务。"], ["小顾", "我以前的卡上有个查询号码，现在号码换了。"], ["小陈", "问了话务员，说打人工台报卡号就能查。"]], "51": [["河东阿梅", "是不是坛子没洗干净？"], ["阿琴", "泡了一周还有点白霜，闻着不臭。"]], "52": [["东门老田", "昨天问过了，还没招新人。"], ["夜班工人", "多谢，先找别的吧。"]], "53": [["马先生", "写清楚收到了哪几个月房租，留身份证号不太合适。"], ["小周", "楼主最好把押金单独写一张，退房时好算。"], ["热水瓶", "我用的就是普通收据本，文具店两块钱一本。"]], "54": [["黑框眼镜", "方口的USB线？我店里有根闲的。"], ["小陈", "是方口，谢谢！什么时候方便我过去拿？"]], "55": [["白袜子", "我脸上怎么就拍成一个白点了。"], ["球场边", "灯光太亮了，下一卷我换个速度试试。"], ["小周", "记得给我留一张进球那张！"]], "56": [["小陈", "身份证和旧证一起带，办证台那边排队。"], ["小顾", "我今天换了，手续很快。"], ["白杨树", "周末窗口不开，别白跑一趟。"]], "57": [["球场边", "我也去了，水边蚊子不少。"], ["河东阿梅", "下午光最好，晚上回去骑车小心。"]], "58": [["修电脑的小刘", "纽扣电池可能没电了，不然每次关机日期都回去。"], ["小顾", "我那台也是，换电池以后就正常了。"]], "59": [["老住户", "听居委会的人说还没定，先别自己去改。"], ["阿琴", "那快递怎么填地址呀，过几天我还等东西。"], ["小周", "现在老门牌还能收，别着急。"], ["东门老田", "等社区出正式通知吧，省得白折腾。"]], "60": [["河东阿梅", "我问了柜台，十月一日当天九点半开门。"], ["花开半夏", "记住啦，别一大早过去等。"]]};
for (const t of LIFE_THREADS) if (LIFE_REPLY_EXT[t[0]]) t[6].push(...LIFE_REPLY_EXT[t[0]]);
// Familiar names sometimes appear in only one thread; not every user is a central character.
const LIFE_OCCASIONAL_REPLIES = {
  2:[["盐汽水","我上次还以为是硬盘坏了，后来发现是桌腿歪，机箱跟着震。"],["盐汽水","别笑啊，垫本旧杂志真的安静了。"]],
  4:[["棉花糖","花盆边上那个小石头好看吗？我家兰花也想换个盆。"]],
  11:[["胖大海","藕片凉拌也好吃，焯一下水再拌。"]],
  12:[["七点半","路边的招聘电话要多核实。上个月我去面试才知道根本不是本地的。"]],
  17:[["邮局小田","房东地址最好留全，寄挂号信时只写小区名找不到。"]],
  21:[["桥西木木","我们上次换水表是房东掏的钱，租客负责读数。"]],
  26:[["棉花糖","如果没换出去，可以问下电影城，票能不能退。"]],
  29:[["盐汽水","周日要上班，给你们喊加油了！"]],
  33:[["桥西木木","一头雾水……你们继续，我来混个脸熟 XD"]],
  35:[["薄荷叶","图书馆那排窗是老木框，我去年去也漏风。"]],
  38:[["邮局小田","照片压小点，邮箱大附件经常给退回。"]],
  39:[["河畔风","那边能钓鱼，不过水位最近太浅，别跑空。"]],
  41:[["薄荷叶","我有小时候在电影院门口拍的照片，等翻出来传一张。"]],
  42:[["河畔风","拍跑动的人最好站远一点，先对着要跑过的地方试拍。"]],
  44:[["七点半","昨晚回家楼梯口摸黑撞到胳膊，门卫说要等周一。"]],
  46:[["胖大海","药房楼下有些空药箱，不装药了可以用来装小东西。"],["桥西木木","书还是用水果箱好，太薄的箱子一搬就散。"]],
  50:[["邮局小田","卡上的热线电话可以问，有些旧卡的号码已经停用了。"]],
  53:[["桥西木木","我平时做出纳，收款人签个名，日期和金额大写一定写好。"]],
  57:[["河畔风","水边有一条小道，前天下雨积了水，鞋容易湿。"]],
  58:[["黑框眼镜","不要拿螺丝刀硬撬电池盖，小塑料扣很容易断。"]]
};
for(const t of LIFE_THREADS) if(LIFE_OCCASIONAL_REPLIES[t[0]])t[6].push(...LIFE_OCCASIONAL_REPLIES[t[0]]);

// V4.6: unequal participation, dated follow-ups and threads nobody answered.
LIFE_THREADS.push(
 [65,'chat','2009-11-06','薄荷叶','今天的晚霞','下班在桥上站了会儿，西边红得厉害。相机没带，手机拍出来全糊的。',[]],
 [66,'market','2009-10-29','邮局小田','谁有旧版五笔字根表','办公室那张贴墙上的被水泡了，想找张纸的，有多的给我留一张就好。',[]],
 [67,'photo','2009-10-04','河畔风','试着洗了一卷黑白','头一回自己弄，十几张只剩两张能看。下回再试吧。',[]],
 [68,'campus','2009-11-04','热水瓶','宿舍的蓝雨伞是谁的','昨天下课拿错了，放在一楼值班室了。',[['小顾','不是我的，我那把红的也丢了……']]]
);
const LIFE_LONG_REPLIES={
 28:[['白袜子','11号到底哪个场？我看机修厂门口还在挖沟。'],['桥头阿强','还是西门。别走家属院，保安不让过。'],['球场边','我上午问了老李，西门那边能进。'],['小周','报名报名，替补也行 :D'],['夜班工人','十一号我下午四点接班，最多踢半场。'],['桥头阿强','行。小周你把上回那双护腿板带来。'],['小周','找不到了，上回不是放你包里了么？'],['白袜子','在我这！！！昨天才倒包发现的。'],['老南桥','下雨怎么办？我看预报不太好。'],['桥头阿强','下雨也先到场地，小雨照踢。'],['球场边','别，泥地里摔了谁负责。真下大了我打电话给大家。'],['桥头阿强','好，临时取消就让球场边发帖。'],['球场边','11号补：赢了，2比1，照片等我洗出来。'],['小周','我那球呢？别又只拍进球的人啊。'],['老南桥','拍了，踢飞以后站那儿捂脸的也是你。'],['小周','……'],['桥头阿强','18号对老师队，换到学校北门，大家别去机修厂。'],['白袜子','北门进去是不是要登记？'],['桥头阿强','跟门卫说职工联赛，名单我交给体育组了。'],['球场边','比赛时间不变。'],['夜班工人','这场去不了，替班的人请假了。'],['老南桥','那我早点来，缺人我顶一下。'],['小周','老哥别硬撑啊，上次你膝盖又肿。'],['桥头阿强','18号补：老师队1:1，大家辛苦。'],['球场边','顶一下，11月8日比赛入口的事另开帖说了，旧帖别再顶啦。']],
 44:[['老住户','楼上说的星期一是2号吧？我刚问了值班的，说电工上午去。'],['河东阿梅','你们哪个单元？三单元一楼灯好的，别弄混。'],['桥头阿强','二单元四楼。标题没写清楚，怪我。'],['阿琴','我家孩子说上去的时候又亮了。'],['东门老田','忽亮忽灭才麻烦，先别碰开关。'],['七点半','我昨天撞的那一下还青着 = ='],['老住户','2号中午回来，换过了，灯罩也擦了。'],['桥头阿强','谢啦！'],['阿琴','晚上回来试了一下，四楼亮，五楼也亮。'],['河东阿梅','我们那边的还没修，明天我自己去物业登记。'],['老住户','5号：二单元目前没再坏，先不顶了。']]
};
for(const t of LIFE_THREADS)if(LIFE_LONG_REPLIES[t[0]])t[6].push(...LIFE_LONG_REPLIES[t[0]]);
// Explicit dates for revived discussions; other threads use irregular elapsed gaps rather than forcing the last reply to the archive boundary.
const LIFE_DATED={28:['2009-10-02 10:18','2009-10-02 10:41','2009-10-02 13:23','2009-10-02 18:42','2009-10-03 08:10','2009-10-03 09:27','2009-10-03 19:40','2009-10-04 12:32','2009-10-04 12:39','2009-10-05 21:18','2009-10-08 16:12','2009-10-08 16:24','2009-10-08 21:32','2009-10-09 07:14','2009-10-09 11:21','2009-10-09 13:46','2009-10-09 14:01','2009-10-09 21:47','2009-10-10 08:16','2009-10-10 08:22','2009-10-10 08:26','2009-10-10 09:02','2009-10-11 19:50','2009-10-11 20:31','2009-10-11 20:46','2009-10-11 20:47','2009-10-15 19:15','2009-10-15 20:01','2009-10-15 20:10','2009-10-16 09:30','2009-10-17 07:58','2009-10-17 08:16','2009-10-17 08:30','2009-10-18 19:12','2009-11-06 22:11'],44:['2009-10-31 19:08','2009-10-31 19:12','2009-10-31 19:27','2009-10-31 19:35','2009-10-31 20:09','2009-11-01 08:46','2009-11-01 09:02','2009-11-01 17:30','2009-11-01 18:00','2009-11-01 18:15','2009-11-01 22:06','2009-11-01 22:21','2009-11-01 22:32','2009-11-01 22:40','2009-11-02 07:13','2009-11-02 07:24','2009-11-02 07:46','2009-11-02 12:44','2009-11-02 13:05','2009-11-02 21:11','2009-11-03 09:26','2009-11-05 18:34']};
const LIFE_ICON = {"阿琴":"茶","小顾":"电","花开半夏":"花","小陈":"陈","老南桥":"桥","桥头阿强":"球","小周":"周","马先生":"马","夜班工人":"班","橘子汽水":"汽","修电脑的小刘":"机","球场边":"足","老住户":"家","老周":"编","林秋":"秋","东门老田":"田","豆腐摊老冯":"豆","热水瓶":"瓶","黑框眼镜":"镜","沙发土豆":"宅","河东阿梅":"梅","白杨树":"树","白袜子":"袜","桥西木木":"木","邮局小田":"邮","盐汽水":"盐","河畔风":"河","胖大海":"胖","七点半":"七","棉花糖":"棉","薄荷叶":"薄"};
const lifeAvatar = u => {const n=Object.keys(LIFE_PROFILES).indexOf(u);return `<span class="life-avatar v4-avatar av-${(n*7+3)%13}" title="${u}" aria-hidden="true">${n>=0?`<img src="assets/avatars/member-${n}.svg" alt="" width="80" height="80" decoding="async">`:`<span>${u.slice(0,1)}</span>`}</span>`;};
const lifeUserRoute = u => '/forum/member/'+Object.keys(LIFE_PROFILES).indexOf(u);
const lifeUserLink = u => LIFE_PROFILES[u] ? L(lifeUserRoute(u),u) : u;
const lifeThreadRoute = t => '/forum/topic/'+t[0];
const lifeBoardRoute = b => '/forum/board/'+b;
const lifeBlogRoute = a => '/blog/post/life-'+a[0];
const lifeNav = () => `<div class="forum-nav life-nav">${L('/forum','论坛首页')}${L('/forum/board/chat','茶馆')}${L('/forum/board/food','吃喝玩乐')}${L('/forum/board/rent','租房')}${L('/forum/board/football','足球')}${L('/forum/board/demolition','拆迁')}${L('/forum/recover','站务公告')}</div>`;
const lifeHead = (sub='沅川人的网上家园') => `<div class="forum-head life-bbs-head"><div class="forum-logo">沅川论坛<small>BBS.YUANCHENG.CN　·　${sub}</small></div><div class="forum-user">游客，您好！<br>今日发帖：47　在线会员：12</div></div>${lifeNav()}`;
const lifeFoot = () => `<div class="forum-foot"><span>Powered by 沅川论坛 2.0　© 2003—2009</span><span>${L('/portal','沅川晚报')}　${L('/forum/recover','站务公告')}</span></div>`;
// Membership labels follow the member's history, never the post's floor number.
const lifeMemberRole=(username,isStarter)=>{
  if(isStarter)return '楼主';
  if(LIFE_BOARDS.some(board=>board[3]===username))return '版主';
  const activity=LIFE_THREADS.reduce((n,thread)=>n+(thread[3]===username?1:0)+thread[6].filter(reply=>reply[0]===username).length,0);
  return activity>=12?'高级会员':activity>=4?'普通会员':'新手上路';
};
const lifeTime=(thread,index)=>{
  if(LIFE_DATED[thread[0]])return LIFE_DATED[thread[0]][index];
  if(!thread._times){
    const day=thread[2],id=thread[0], cap=Date.UTC(2009,10,7,23,40);
    let seed=(id*14389+1721)>>>0;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const start=Date.UTC(+day.slice(0,4),+day.slice(5,7)-1,+day.slice(8,10),8+Math.floor(rnd()*13),Math.floor(rnd()*60));
    let gaps=thread[6].map((_,i)=>Math.floor(3+rnd()*(i%4===2?540:i%5===0?90:45)));
    const total=gaps.reduce((a,b)=>a+b,0), scale=Math.min(1,(cap-start)/60000/Math.max(total+25,1));
    let t=start; const fmt=v=>new Date(v).toISOString().slice(0,16).replace('T',' ');
    thread._times=[fmt(t)];for(const gap of gaps){t+=Math.max(1,Math.floor(gap*scale))*60000;thread._times.push(fmt(Math.min(t,cap)));}
  }
  return thread._times[index];
};
// Explicit dates describe the conversation; replies may arrive on a later day.
const BLOG_CLOCKS={
 1:['2009-04-12 12:18','2009-04-12 13:02','2009-04-12 18:23'],
 2:['2009-04-26 19:14','2009-04-27 10:06','2009-04-27 20:31'],
 3:['2009-05-06 21:08','2009-05-06 21:52','2009-05-07 08:07'],
 4:['2009-05-19 18:36','2009-05-20 09:44','2009-05-20 17:21'],
 5:['2009-06-03 23:12','2009-06-04 11:25'],
 6:['2009-06-15 20:07'],
 7:['2009-06-28 22:43','2009-06-29 08:56','2009-06-29 17:04'],
 8:['2009-07-12 21:18','2009-07-13 10:03','2009-07-13 13:41'],
 9:['2009-07-23 23:06','2009-07-24 09:27','2009-07-24 12:52'],
 10:['2009-08-02 15:21','2009-08-04 08:16'],
 11:['2009-08-17 18:02','2009-08-20 11:40'],
 12:['2009-08-30 16:37','2009-08-30 19:08','2009-08-31 10:13'],
 13:['2009-09-13 22:49','2009-09-14 08:45','2009-09-14 12:29'],
 14:['2009-09-22 20:16','2009-09-24 10:05'],
 15:['2009-10-04 17:32','2009-10-04 21:08','2009-10-05 13:46'],
 16:['2009-10-23 14:08','2009-10-23 19:11','2009-10-23 22:37'],
 17:['2009-11-03 21:26','2009-11-04 08:18','2009-11-04 09:52'],
 18:['2009-11-07 18:52','2009-11-07 19:14','2009-11-07 20:06','2009-11-07 21:18'],
 19:['2009-11-06 21:14','2009-11-06 22:20','2009-11-06 23:01','2009-11-07 08:12','2009-11-07 08:40']
};
for(const id of [5,10,11,14]) LIFE_BLOG.find(a=>a[0]===id)[5].splice(1);
LIFE_BLOG.find(a=>a[0]===6)[5].splice(0);
const lifeBlogTime=(entry,index)=>BLOG_CLOCKS[entry[0]][index+1];
const lifeRows=ts=>ts.map(t=>`<tr><td><span class="life-folder ${t[6].length>=20?'v46-hot':t[6].length===0?'v46-cold':''}" aria-hidden="true">${t[6].length>=20?'▣':t[6].length===0?'□':'▤'}</span></td><td>${L(lifeThreadRoute(t),t[4])}</td><td>${lifeUserLink(t[3])}</td><td>${t[6].length}</td><td class="meta">${lifeTime(t,t[6].length)}<br>${lifeUserLink(t[6].at(-1)?.[0]||t[3])}</td></tr>`).join('');
const lifeTable=rows=>`<table class="forum-table life-table"><thead><tr><th>状态</th><th>主题</th><th>作者</th><th>回复</th><th>最后发表</th></tr></thead><tbody>${rows}</tbody></table>`;
const coreForumHome = PAGES['/forum'].render;
const coreRows=(s,board)=> (board==='demolition' ? oldDemolition(s) : coreForumHome(s)).match(/<tr>.*?<\/tr>/gs).filter(row=>row.includes('data-route="/forum/thread/')||row.includes('data-info="thread_real"')).join('');
const oldDemolition=PAGES['/forum/board/demolition'].render;
const boardThreads=b=>LIFE_THREADS.filter(t=>t[1]===b).sort((a,b)=>lifeTime(b,b[6].length).localeCompare(lifeTime(a,a[6].length)));
const coreCounts={demolition:6,rent:1};
const pageRoute=(b,n)=>lifeBoardRoute(b)+(n===1?'':'/page/'+n);
const boardIndex=()=>`<table class="life-board-index"><thead><tr><th>论坛版块</th><th>主题</th><th>最后发表</th></tr></thead><tbody>${LIFE_BOARDS.map(b=>{const ts=boardThreads(b[0]);return `<tr><td><span class="life-forum-icon" aria-hidden="true">▤</span><div>${L(lifeBoardRoute(b[0]),b[1])}<small>${b[2]}　版主：${lifeUserLink(b[3])}</small></div></td><td>${ts.length+(coreCounts[b[0]]||0)}</td><td>${L(lifeThreadRoute(ts[0]),ts[0][4])}<small>${lifeTime(ts[0],ts[0][6].length)}　${ts[0][6].at(-1)?.[0]||ts[0][3]}</small></td></tr>`}).join('')}</tbody></table>`;
PAGES['/forum']={site:'forum',title:'沅川论坛 - 论坛首页',render:s=>`<div class="site site-forum">${lifeHead()}<div class="life-forum-inner"><div class="life-bbs-welcome">欢迎来到沅川论坛！　今日：2009年11月7日 星期六　　${L('/forum/recover','站务公告')}</div><div class="forum-panel life-board-panel"><h3>沅川生活</h3>${boardIndex()}</div><div class="forum-panel life-board-panel"><h3>南桥站 · 近期主题</h3>${lifeTable(lifeRows(boardThreads('chat').slice(0,2))+coreRows(s,'home')+lifeRows(boardThreads('rent').slice(0,1)))}</div><div class="forum-panel life-board-panel"><h3>在线会员及存档统计</h3><div class="inner">${['老南桥','桥头阿强','小周','阿琴','小顾','小陈','夜班工人'].map(lifeUserLink).join('　')}<br>本站可浏览主题：${LIFE_THREADS.length+7}　·　生活主题回帖：${LIFE_THREADS.reduce((n,t)=>n+t[6].length,0)}　·　历史会员资料：${Object.keys(LIFE_PROFILES).length}</div></div></div>${lifeFoot()}</div>`};
LIFE_BOARDS.forEach(b=>{
 const ts=boardThreads(b[0]), nPages=Math.ceil(ts.length/4);
 for(let n=1;n<=nPages;n++){
  const route=pageRoute(b[0],n);PAGES[route]={site:'forum',title:b[1]+' - 沅川论坛',render:s=>{
   const extra=n===1?(b[0]==='demolition'?coreRows(s,'demolition'):b[0]==='rent'?`<tr><td>—</td><td>${L('/forum/thread/2','17 路末班车到底几点')}</td><td>夜班工人</td><td>旧帖</td><td>11-07</td></tr>`:''):'';
   return `<div class="site site-forum">${lifeHead(b[1])}<div class="life-forum-inner"><div class="forum-panel"><h3>${b[1]}　·　${b[2]}</h3><div class="forum-toolbar">版主：${lifeUserLink(b[3])}　主题 ${ts.length+(coreCounts[b[0]]||0)}<span class="sp"></span><input id="forum-search" aria-label="筛选本页主题" placeholder="筛选本页主题，回车"></div>${lifeTable(extra+lifeRows(ts.slice((n-1)*4,n*4)))}<div class="forum-pager"><span>第 ${n} / ${nPages} 页</span><span class="sp"></span>${Array.from({length:nPages},(_,i)=>i+1===n?`<span class="on">${n}</span>`:L(pageRoute(b[0],i+1),i+1,'life-page-link')).join('')}</div></div></div>${lifeFoot()}</div>`;
  }};
 }
});
const LIFE_POSTS_PER_PAGE=20;
LIFE_THREADS.forEach(t=>{
 const b=LIFE_BOARDS.find(x=>x[0]===t[1]),posts=[[t[3],t[5]],...t[6]],pages=Math.ceil(posts.length/LIFE_POSTS_PER_PAGE);
 const pageRoute=n=>lifeThreadRoute(t)+(n===1?'':'/page/'+n);
 for(let n=1;n<=pages;n++){
  const pager=()=>`<span>第 ${n} / ${pages} 页</span><span class="sp"></span>${n>1?L(pageRoute(n-1),'上一页','life-page-link'):''}${Array.from({length:pages},(_,i)=>i+1===n?`<span class="on" aria-current="page">${n}</span>`:L(pageRoute(i+1),i+1,'life-page-link')).join('')}${n<pages?L(pageRoute(n+1),'下一页','life-page-link'):''}`;
  PAGES[pageRoute(n)]={site:'forum',title:t[4]+(n>1?' · 第 '+n+' 页':'')+' - 沅川论坛',render:()=>`<div class="site site-forum">${lifeHead(b[1])}<div class="life-forum-inner"><div class="life-bbs-welcome">${L(lifeBoardRoute(t[1]),b[1])} &gt; ${t[4]}　回复：${t[6].length}</div><h2 class="life-topic-title">${t[4]}</h2>${pages>1?`<div class="life-topic-pager era-thread-pages">${pager()}</div>`:''}${posts.slice((n-1)*LIFE_POSTS_PER_PAGE,n*LIFE_POSTS_PER_PAGE).map((r,j)=>{const i=(n-1)*LIFE_POSTS_PER_PAGE+j,prof=LIFE_PROFILES[r[0]];return `<div class="thread-post life-thread" data-floor="${i+1}"><div class="life-author"><b>${lifeUserLink(r[0])}</b>${lifeAvatar(r[0])}<small>${lifeMemberRole(r[0],i===0)}<br><span class="v46-member-rank">${lifeMemberRole(r[0],false)==='高级会员'?'★★★':lifeMemberRole(r[0],false)==='普通会员'?'★★':'★'}</span><br>${prof?'注册 '+prof[0]:''}<br>${prof?prof[1]:''}</small></div><div class="life-thread-content"><div class="post-head"><span>${lifeTime(t,i)}</span><span>${i+1} 楼</span></div><div class="post-body">${r[1]}${prof&&prof[3]?`<div class="sig">${prof[3]}</div>`:''}</div></div></div>`}).join('')}<div class="forum-pager">${L(lifeBoardRoute(t[1]),'返回版块')}<span>共 ${t[6].length} 条回复${t[6].length===0?' · 暂无回复':''}</span>${pager()}</div></div>${lifeFoot()}</div>`};
 }
});
Object.entries(LIFE_PROFILES).forEach(([u,p])=>{
 PAGES[lifeUserRoute(u)]={site:'forum',title:u+' 的个人资料 - 沅川论坛',render:()=>{const topics=LIFE_THREADS.filter(t=>t[3]===u), replies=LIFE_THREADS.filter(t=>t[6].some(r=>r[0]===u));return `<div class="site site-forum">${lifeHead('会员资料')}<div class="life-forum-inner"><div class="forum-panel"><h3>${u} 的个人资料</h3><div class="inner v4-member-card">${lifeAvatar(u)}<div><b>${u}</b><br>注册时间：${p[0]}<br>居住地区：${p[1]}<br>个人介绍：${p[2]}<br>个性签名：${p[3]||'（未填写）'}<br>论坛记录：主题 ${topics.length} · 参与 ${replies.length}</div></div></div><div class="forum-panel life-board-panel"><h3>发表的主题（${topics.length}）</h3><div class="inner">${topics.length?topics.map(t=>L(lifeThreadRoute(t),t[4])).join(''):'暂无存档主题'}</div></div><div class="forum-panel life-board-panel"><h3>参加的讨论（${replies.length}）</h3><div class="inner">${replies.length?replies.map(t=>L(lifeThreadRoute(t),t[4])).join(''):'暂无存档回复'}</div></div></div>${lifeFoot()}</div>`}};
});
 
for(let i=1;i<=7;i++){
 const route='/forum/thread/'+i, old=PAGES[route].render;
 PAGES[route].render=s=>{let h=old(s); const count=(h.match(/class="thread-post"/g)||[]).length;
 h=h.replace(/<div class="forum-pager">[\s\S]*?<\/div>/,`<div class="forum-pager">本页存档 ${count} 楼　${L('/forum','返回论坛首页')}</div>`);
 if(i===1)h=h.replace('南桥站 · 第 3 页','南桥站 · 历史存档').replace('别瞎说。末班车 23:40，我天天坐。你是不是看错了！','我下夜班就坐23:40那趟，昨天还在南桥停了。你哪天看见的？').replace('别顶了。夜班在看着这个帖子！','刚才我回的怎么没了？算了，不顶了。').replace('已删除。请勿再发。','重复内容已清理，别刷屏。');
 return h;};
}
const OLD_BLOG_ITEMS=[
 ['2009-11-07','夜班','夜班日记：最后一班','/blog/post/nightshift'],['2009-11-07','夜班','如果明天没有报纸','/blog/post/lastword'],['2009-11-06','菜谱','红烧肉','/blog/post/redpork'],['2009-11-02','工作','排字间手记：错字','/blog/post/typo'],['2009-10-30','影评','影评：雾中风景','/blog/post/film'],['2009-10-28','工作','排版心得：讣告的留白','/blog/post/typesetting'],['2009-10-18','菜谱','梅干菜烧肉','/blog/post/recipe-cabbage'],['2009-10-13','生活','母亲的信','/blog/post/mother'],['2009-09-30','读书','旧书单','/blog/post/booklist'],['2009-03-12','夜班','三月十二','/blog/post/march']
];
// V4.6 diary forms vary: an unfinished note, a later addition, an ordinary longer entry.
const v46Diary=id=>LIFE_BLOG.find(a=>a[0]===id);
v46Diary(4)[4].push('5月21日补：今天看见王姐抱着它下楼，原来叫豆豆。好胖一只，难怪不吃我的馒头。');
v46Diary(8)[4].push('书店二楼那个小凳子不让坐了，营业员大概看我在那里待了太久。回去路过百货大楼，门口卖五块钱一把的扇子，我那把还是我妈去年给我的，扇面都快掉了。','晚上把凉席擦了一遍。小陈打电话来问我明天替不替她，我说明天下午再说吧，现在只想睡觉。');
v46Diary(10)[4].push('阿琴你就别在评论里笑我啦，早知道叫你来做了。');
v46Diary(16)[4]=['不该去楼下新开的理发店！！','剪得像初中生。','不发照片了……'];
v46Diary(19)[5].push(['阿琴','那你早点洗脸，别睡过头。']);
const BLOG_ITEMS=[...OLD_BLOG_ITEMS,...LIFE_BLOG.map(a=>[a[1],a[2],a[3],lifeBlogRoute(a)])].filter(a=>!['/blog/post/lastword','/blog/post/typo','/blog/post/typesetting','/blog/post/mother','/blog/post/march'].includes(a[3])).sort((a,b)=>b[0].localeCompare(a[0]));
const blogMonths=[...new Set(BLOG_ITEMS.map(a=>a[0].slice(0,7)))];
const blogCategories=[...new Set(BLOG_ITEMS.map(a=>a[1]))];
const blogHead=()=>`<div class="blog-head life-blog-head"><div class="blog-title">夜班编辑室<small>随便记记，免得忘了。　　—— 林秋</small></div></div><div class="blog-nav life-blog-nav">${L('/blog','博客首页')}　${L('/blog/guestbook','留言本')}　${L('/portal','沅川晚报')}　${L('/forum','沅川论坛')}</div>`;
const blogSidebar=()=>`<aside class="blog-side life-blog-side"><div class="side-block"><h3>博主资料</h3><div class="life-blog-profile"><div class="life-profile-mark" aria-hidden="true"><img src="assets/avatars/member-14.svg" alt="" width="80" height="80"></div><b>林秋</b><p>沅川晚报夜班编辑。闲下来看看书，学做饭。2004年开博。</p>${L('/blog/guestbook','给我留言')}</div></div><div class="side-block"><h3>文章归档</h3>${blogMonths.map(m=>L(`/blog/month/${m}`,m.replace('-',' 年 ')+' 月（'+BLOG_ITEMS.filter(a=>a[0].startsWith(m)).length+'）')).join('')}</div><div class="side-block"><h3>文章分类</h3>${blogCategories.map((c,i)=>L(`/blog/category/${i}`,c+'（'+BLOG_ITEMS.filter(a=>a[1]===c).length+'）')).join('')}</div><div class="side-block"><h3>友情链接</h3>${L('/portal','沅川晚报')}${L('/forum','沅川论坛')}${L('/bus','南桥公交')}</div><div class="side-block"><h3>博客统计</h3>文章：${BLOG_ITEMS.length} 篇<br>开博：2004 年</div></aside>`;
const OLD_BLOG_EXCERPTS = {
 '/blog/post/nightshift':'今天把最后一版排好了，头版是南桥的稿子，主任改过三遍。夜班的灯一直亮着，终于能坐下来歇一歇。',
 '/blog/post/lastword':'在报社六年，算下来排过的版真不少。今晚上又是讣告栏，校对到最后一遍，名字和日期还得再看。',
 '/blog/post/redpork':'五花肉焯水以后再炒糖色，油别放多。火开小一点，炖到能用筷子插进去就差不多了。',
 '/blog/post/typo':'排字最怕名字里出错。今天同事拿着清样找我核对，翻了旧文件又耽误了好一阵。',
 '/blog/post/film':'电视台午夜放《雾中风景》，我下了夜班看了一半。片子很慢，有几处实在没看明白。',
 '/blog/post/typesetting':'讣告的字号、照片和留白，比想象中难排。今天来回改了好几遍，差点把校样夹进广告稿里。',
 '/blog/post/recipe-cabbage':'梅干菜先泡开，多洗几遍，沙子还真不少。五花肉切块焯水，慢慢把肥肉里的油煎出来。',
 '/blog/post/mother':'妈寄来的信很薄，还是请隔壁的小学老师代笔。字写得整齐，可我一读就知道是她说的话。',
 '/blog/post/booklist':'旧书摊上淘到一本《沅川地方志》，书页已经泛黄，扉页还留着前主人的字。',
 '/blog/post/march':'三月十二又去了一次南桥站。带着旧伞站了一会儿，车没来，回来路上买了一碗热豆腐脑。'
};
const blogList=(items,s,label)=>`<div class="site site-blog"><div class="blog-wrap">${blogHead()}<main class="blog-main"><div class="life-blog-list"><h2>${label}</h2>${items.map(a=>{const entry=LIFE_BLOG.find(x=>lifeBlogRoute(x)===a[3]);return `<article class="blog-post"><h2>${L(a[3],a[2])}</h2><div class="post-meta">${a[0]}　|　${a[1]}</div>${entry?`<p>${entry[4][0]}</p>`:(OLD_BLOG_EXCERPTS[a[3]]?`<p>${OLD_BLOG_EXCERPTS[a[3]]}</p>`:'')}<div class="more">${L(a[3],'阅读全文')} ${entry?'　评论('+entry[5].length+')':''}</div></article>`}).join('')}</div>${label==='最新日志'?`<div class="life-blog-more">${L('/blog/page/2','下一页 →')}　${L('/blog/guestbook','留言本')}</div>`:''}</main>${blogSidebar()}</div></div>`;
const BLOG_PAGE_SIZE=7;
for(let i=0;i<Math.ceil(BLOG_ITEMS.length/BLOG_PAGE_SIZE);i++){
 const n=i+1, route=i?'/blog/page/'+n:'/blog';
 PAGES[route]={site:'blog',title:'夜班编辑室'+(i?' · 第 '+n+' 页':''),render:s=>blogList(BLOG_ITEMS.slice(i*BLOG_PAGE_SIZE,n*BLOG_PAGE_SIZE),s,i?'日志列表 · 第 '+n+' 页':'最新日志').replace('</main>',`<div class="forum-pager life-blog-pager">${Array.from({length:Math.ceil(BLOG_ITEMS.length/BLOG_PAGE_SIZE)},(_,j)=>j===i?`<span class="on">${n}</span>`:L(j?'/blog/page/'+(j+1):'/blog',j+1,'life-page-link')).join('')}</div></main>`)};
}
// Keep the old last-page permalink readable after draft entries leave the public list.
if(!PAGES['/blog/page/5'])PAGES['/blog/page/5']={site:'blog',title:'早期日志 - 夜班编辑室',render:s=>blogList(BLOG_ITEMS.slice(-7),s,'早期日志')};
blogMonths.forEach(m=>PAGES['/blog/month/'+m]={site:'blog',title:m+' 日志归档 - 夜班编辑室',render:s=>blogList(BLOG_ITEMS.filter(a=>a[0].startsWith(m)),s,m+' 日志归档')});
// The original March archive URL remains available to older saves.
if(!PAGES['/blog/month/2009-03'])PAGES['/blog/month/2009-03']={site:'blog',title:'2009年3月 - 夜班编辑室',render:s=>blogList([],s,'2009年3月 · 公开日志').replace('</h2>','</h2><p class="life-readonly">此月未保留公开日志，草稿另存于恢复端。</p>')};
blogCategories.forEach((c,i)=>PAGES['/blog/category/'+i]={site:'blog',title:c+' - 夜班编辑室',render:s=>blogList(BLOG_ITEMS.filter(a=>a[1]===c),s,c)});
LIFE_BLOG.forEach(a=>{
 const idx=BLOG_ITEMS.findIndex(x=>x[3]===lifeBlogRoute(a)),prev=BLOG_ITEMS[idx+1],next=BLOG_ITEMS[idx-1];
 PAGES[lifeBlogRoute(a)]={site:'blog',title:a[3]+' - 夜班编辑室',render:()=>`<div class="site site-blog"><div class="blog-wrap">${blogHead()}<main class="blog-main"><article class="blog-post"><h2>${a[3]}</h2><div class="post-meta">${BLOG_CLOCKS[a[0]][0]}　|　${a[2]}</div>${a[4].map(p=>`<p>${p}</p>`).join('')}</article><div class="post-nav"><span>${prev?L(prev[3],'上一篇：'+prev[2]):'已是最早日志'}</span><span>${next?L(next[3],'下一篇：'+next[2]):'已是最新日志'}</span></div><div class="blog-comments"><h3>评论（${a[5].length}）</h3>${a[5].map((r,i)=>`<div class="comment"><div class="c-head"><b>${r[0]}</b><span>${lifeBlogTime(a,i)}</span></div><p>${r[1]}</p></div>`).join('')}<p class="life-readonly">历史存档，暂不接受新评论。</p></div></main>${blogSidebar()}</div></div>`};
});
const oldGuest=PAGES['/blog/guestbook'].render;
PAGES['/blog/guestbook'].render=s=>oldGuest(s).replace('<h2>留言本</h2>','<h2>留言本</h2><p class="life-readonly">留言日期按原备份保留，11月8日的留言列在当日分隔线下。</p>');
 
const rewriteBlog=(route,replacements)=>{const old=PAGES[route].render;PAGES[route].render=s=>replacements.reduce((h,pair)=>h.replace(pair[0],pair[1]),old(s));};
rewriteBlog('/blog/post/recipe-cabbage',[
 ['炖四十分钟，收汁。锅底的汤是黑的，像印刷间的油墨。','炖四十分钟，收汁。今天火开大了，锅边糊了一圈，下次得用小一点的火。剩的明天带去单位热一下。'],
 ['（这篇没有写完。草稿箱里还有一段：“如果他回来吃饭，我就——”后面是空白。）','2009-10-19 补：阿琴说梅干菜得提前泡，我下次再试试。']]);
rewriteBlog('/blog/post/film',[
 ['南桥站的雾也是这个颜色。司机说看不见站台，所以不停。可站台上明明站着人，只是没有影子。','片子很慢，好几处我没看懂。小陈说他看过碟，改天借来从头再看一遍。电视台放的时间太晚了。'],
 ['影评写到这里写不下去了。明天还要排讣告，留白要够。','不算影评吧，随手记一下。明天还上班，先睡了。']]);

// V3.4–V3.6: independent public services, original public records and natural access paths.
const CITY_NEWS = [
 ['2009-11-07','民生','东门菜场东侧入口封闭三天','市场管理处昨日下午开始更换东侧雨棚，预计9日完工。豆制品及熟食摊位暂迁北侧通道，西门照常开放。施工期间请勿在东门外停放自行车。'],
 ['2009-11-07','教育','市图书馆下周一开始换发借阅证','持旧证及有效证件到一楼办证处办理，原有押金和借阅记录保留。馆方提醒，换证期间借还书窗口正常开放，读者不必集中在第一天办理。'],
 ['2009-11-06','民生','人民路部分住户周二停水','因更换人民路东段供水阀门，10日上午八时至下午四时，新华书店至百货大楼一带水压将降低。施工结束后请先放净管内存水再使用。'],
 ['2009-11-06','文化','周末露天电影移至河东广场','文化馆原定在东门小广场放映的影片，因场地维修改至河东广场，晚七时开始。观众可自带小凳，遇雨另行通知。'],
 ['2009-11-06','体育','市职工足球联赛周日继续','本周日南桥联队与纺织厂队在机修厂球场交手。组委会要求各队提前半小时到场检录，观众请从北侧小门进入，不得骑车进入场内。'],
 ['2009-11-05','教育','一中举行秋季运动会','本周四上午，市一中秋季运动会开幕。高一、高二年级参加田径及接力比赛，部分学生家长在看台观看。因跑道维护，铅球项目改在校内西操场进行。'],
 ['2009-11-05','交通','6路公交河东市场站临时迁移','因河东市场门前铺设排水管，6路河东市场站向东移约百米，临时站牌已设。其他站点和运营时间不变，预计12日恢复原站。'],
 ['2009-11-04','民生','本周蔬菜供应充足','记者昨日在东门菜场了解到，大白菜每斤约六角，莲藕每斤约两元。市场管理人员介绍，近期叶菜进货较上月增加，价格较为平稳。'],
 ['2009-11-04','教育','市少年宫周末书画班补招','少儿毛笔、素描班各有少量空额，报名地点为少年宫二楼办公室。需携带一张一寸照片，原班学员不必重新报名。'],
 ['2009-11-03','民生','纺织厂宿舍区新设废旧电池回收箱','物业在传达室和三栋楼入口各放置一个回收箱，居民可免费投放废旧干电池。大件电器不在此次回收范围内，请自行联系旧货回收点。'],
 ['2009-11-03','文化','新华书店举行秋季图书展销','人民路门市二楼即日起至15日展销部分文学、工具书及少儿读物，部分旧版书按标价六至八折出售。活动书目以柜台标示为准。'],
 ['2009-11-02','民生','市医院周六开展血压咨询','市医院门诊一楼将于7日上午开展健康咨询，内科医生现场讲解家庭血压测量方法。此次咨询免费，门诊诊疗仍按规定挂号。'],
 ['2009-11-02','体育','职工联赛第九轮结束','南桥联队以3比2胜粮库队，机修厂2比1胜一中老师队，纺织厂与水泥厂互交白卷。下轮比赛安排已在各单位工会公布。'],
 ['2009-10-30','交通','火车站广场增设非机动车停车位','站前广场西侧新划出自行车停放区域，原临时停车处将用于出租车排队。市民接送旅客时请按现场标志通行。'],
 ['2009-10-29','文化','市图书馆推出地方文献小展','阅览室本周陈列旧地图、历年地方年鉴及市志节选。部分文献为复印件，读者可在馆内查阅，不办理外借。'],
 ['2009-10-28','消费','百货大楼秋装展销延至周日','商场二至四层部分秋装参与展销，活动商品以各柜台标识为准。服务台提醒，购买时请保留销售凭证，特价商品也应注明退换条件。'],
 ['2009-10-26','教育','城东小学开展秋游安全教育','校方安排班主任在周一班会上讲解乘车及集体活动注意事项。各年级秋游日期将另行通知。'],
 ['2009-10-24','民生','河东粮库门口路灯恢复照明','市政维修队更换了两处损坏灯头，并修复一段地下线路。附近居民反映，前几晚经过时光线较暗，目前主路照明已恢复。'],
 ['2009-10-23','文化','文化馆合唱队招募新队员','每周三晚在文化馆三楼排练，面向本市成年居民，不收报名费。有合唱经验者可携带自选歌曲到场试唱。'],
 ['2009-10-21','交通','人民路人行道修补分段施工','施工队将先修复书店至邮局之间松动地砖，随后向东延伸。沿街店铺正常营业，市民可从临时围栏外通行。'],
 ['2009-10-19','教育','市职业学校举办就业咨询会','十余家本地企业到校介绍岗位要求，毕业班学生可在班主任处领取用人单位登记表。学校提醒求职者不要向个人交纳介绍费。'],
 ['2009-10-18','文化','河东公园周日举行摄影交流','市摄影协会在公园凉亭举行小型交流，参与者可携带冲印照片，不设比赛名次。遇雨改至文化馆一楼。'],
 ['2009-10-16','民生','老街邮递路线小幅调整','因部分门牌号正在核对，南桥老街邮递员将增加一次投递巡查。居民如遇信件投递错误，可交回附近邮政代办点。'],
 ['2009-10-14','消费','市消协提醒谨慎选购取暖电器','近期电暖器开始集中上市，消费者应查看产品标识及说明书，购买后保留发票。出现异常气味或电源线发热时应停止使用。'],
 ['2009-10-12','体育','少年宫乒乓球活动恢复','因场馆地板维修暂停两周的乒乓球活动本周恢复，原报名学员按原时段参加。家长可在门厅查看新课表。'],
 ['2009-10-10','民生','河东社区组织旧衣物捐赠','社区居委会本月每周六上午接收清洗干净的秋冬衣物，暂不接收被褥和鞋类。工作人员将登记数量后统一整理转送。'],
 ['2009-10-08','交通','公交冬季运营时刻表正式启用','南桥公交公司10月1日起调整部分线路首末班时间，乘客可在站牌及公司网站查询。持学生月票者仍按原规定乘车。'],
 ['2009-09-29','文化','国庆期间市图书馆开放安排','10月1日至3日开放一楼借阅处，地方文献阅览室暂停开放，4日起恢复原有时间。到期日期落在闭馆日的图书可顺延归还。'],
 ['2009-09-26','教育','东门小学完成教室照明更换','暑期采购的灯具已安装完毕，学校组织教师逐间检查。旧灯管由维修人员集中回收，教室照明故障请报总务处。'],
 ['2009-09-21','民生','河东市场开展秤具集中检查','市场管理人员对肉类、蔬菜摊位的台秤进行校验，合格秤具粘贴本季度标识。市民如有疑问可到管理处旁公平秤复核。']
];
const CITY_ADS=[['出租','东门图书馆附近二楼单间，带床及书桌，每月260元，水电另计。可到论坛租房版查看。','/forum/board/rent'],['转让','二六自行车一辆，车闸新换，80元。南门菜场附近看车。','/forum/topic/24'],['求职','有叉车操作及仓库登记经验，求白班仓管岗位，站内联系。','/forum/topic/13'],['服务','人民路电脑维修店周一上午暂停营业，下午照常。','/forum/topic/16'],['求购','旧DDR内存条，256M或512M，现场检测。','/forum/topic/25'],['转让','大学英语四级复习书三本，15元。','/forum/topic/23']];
const CITY_BUS_LINES=[
 [1,'火车站','东门客运站','05:45','21:20','8—12','火车站|人民路|百货大楼|市医院|东门菜场|东门客运站'],[2,'河东广场','纺织厂','06:00','20:40','10—15','河东广场|河东市场|市图书馆|一中|纺织厂'],[3,'粮库','市医院','06:15','19:30','15—20','粮库|河东桥|文化馆|人民路|市医院'],[5,'东门客运站','机修厂','06:00','20:30','10—15','东门客运站|少年宫|新华书店|河东桥|机修厂'],[6,'火车站','河东市场','06:00','22:00','8—12','火车站|南桥老街|人民路|河东桥|河东市场'],[8,'百货大楼','水泥厂','06:10','19:40','15—20','百货大楼|邮局|河东广场|机修厂|水泥厂'],[9,'市医院','南桥站','06:20','21:00','12—18','市医院|东门小学|人民路|南桥老街|南桥站'],[12,'市图书馆','城东小学','06:30','19:00','15—20','市图书馆|少年宫|东门菜场|城东小学'],[17,'火车站','南桥站','05:08','23:08','6—8','火车站|市政府|纺织厂|工人新村|桥头|老街|南桥站']
];
const CITY_BUS_NOTICES=[
 ['2009-11-05','6路河东市场站临时迁移','11月6日起，河东市场站向东移约100米，原站牌暂时停用。预计11月12日恢复，其他站点不变。'],['2009-11-02','学生月票办理时间','每月1日至10日到火车站IC卡服务窗口办理。新办学生卡请持学生证及一寸照片，节假日窗口安排另行公布。'],['2009-10-30','站前广场候车秩序调整','1路与6路在站前广场东侧依次停靠，请勿在机动车道候车。原出租车通道不得停放自行车。'],['2009-10-26','12路增设城东小学站','自10月28日起在城东小学正门东侧设站，上下学时段请乘客注意儿童通行。'],['2009-10-20','IC卡读卡失败处理','刷卡未成功时请按驾驶员提示再次刷卡或投币。发现异常扣费可持卡到服务窗口查询记录。'],['2009-10-09','9路晚间发车时间调整','10月12日起末班车由20:40调整为21:00，首班时间不变。'],['2009-09-28','冬季时刻表启用','10月1日起按冬季时刻运行，各线时间以本网站及站牌为准。'],['2009-09-25','国庆期间运营安排','1路、6路视客流增加班次，其他线路按正常时刻运营。'],['2009-09-17','失物认领须知','认领人应说明物品特征、乘车线路及大致时间。证件类物品核对身份后领取。'],['2009-09-10','驾驶员文明服务学习','本月学习内容为进出站规范及老弱乘客上下车安全，各车队自行安排学习时间。']
];
const CITY_BUS_LOST=[['2009-11-06','6路','蓝色布袋，内有毛线','河东市场终点','待领'],['2009-11-04','1路','学生练习册两本','火车站','已领'],['2009-11-03','9路','黑色眼镜盒','南桥站','待领'],['2009-10-30','5路','钥匙一串','机修厂终点','已领'],['2009-10-26','2路','灰色围巾','纺织厂','待领'],['2009-10-19','12路','绿色水壶','城东小学','已领']];
const CITY_COMPANY=[
 ['2009-11-06','集团动态','工程部召开冬季施工准备会','工程部组织各项目负责人核对冬季材料储备、临时用电及作业安排。项目部须在本月15日前提交冬季施工方案，办公室统一汇总。'],['2009-11-04','项目展示','河东市场雨棚改造工程','工程内容包括钢结构雨棚修补、排水沟疏通及局部铺装。市场分区施工，施工区域由市场管理处每日公告。'],['2009-10-30','员工风采','工会组织职工乒乓球活动','集团工会在机关活动室安排职工乒乓球友谊赛，参赛人员自行登记。项目部值班人员可选择其他场次。'],['2009-10-27','招标采购','办公楼照明灯具采购询价','拟采购日光灯管、镇流器及配套灯座，供应商须提供产品合格证明及报价单，11月5日前交集团物资部。'],['2009-10-23','招聘信息','项目部招聘资料员一名','要求熟悉工程文件整理及办公软件操作，有施工资料管理经验者优先。应聘材料交集团人事部，不收报名费。'],['2009-10-19','项目展示','城东小学教学楼维修项目','项目为暑期维修工程，主要完成室内照明、墙面粉刷和门窗修补。现已完成校方移交，进入保修阶段。'],['2009-10-16','集团动态','组织新入职员工安全教育','人事部与安全管理部共同组织入职教育，内容包括工地出入登记、安全帽使用及临时用电管理。各部门留存培训签到表。'],['2009-10-12','招标采购','河东项目砂石供应询价','物资部面向具有合法经营资格的供应单位征集砂石报价，报价须注明运输费用及供货周期。'],['2009-10-09','项目展示','人民路人行道修补工程','工程主要涉及松动地砖拆除重铺及局部路缘石调整，沿街商户入口设置临时通道。'],['2009-09-29','集团动态','国庆节期间值班安排','机关各部门于9月30日前将值班名单交办公室。各施工项目按工程实际安排人员，遇突发情况及时向项目负责人报告。'],['2009-09-25','员工风采','集团职工参加市秋季运动活动','工会组织职工报名参加市职工体育活动，参赛人员请向所在部门负责人登记，比赛期间工作由部门协调。'],['2009-09-21','招聘信息','维修电工岗位招聘','要求持有效电工作业证，有施工现场设备维护经验。试用期及工资面议，工作地点为沅川市内项目部。'],['2009-09-18','集团动态','财务部调整报销受理时间','每周一、三、五上午受理日常报销单据，工程款支付按合同约定流程办理。票据粘贴及审批要求不变。'],['2009-09-10','项目展示','河东社区活动室改造完工','活动室地面修补、墙面粉刷及照明更换已完成，项目部与社区工作人员现场交接钥匙和设备清单。'],['2009-09-03','员工风采','项目部开展高温慰问','集团工会向一线项目部发放防暑用品，各项目部根据施工时段安排休息及饮水。'],['2009-08-28','招标采购','劳保用品年度采购','采购安全帽、工作手套及反光背心，供货方须提交样品和质量证明。联系人为集团物资部。'],['2009-08-17','集团动态','档案室完成上半年工程资料整理','工程技术人员按项目移交图纸、验收记录及变更签证，档案室建立目录并对缺页情况逐项登记。'],['2009-07-24','项目展示','市图书馆阅览室墙面修缮','暑期对二楼阅览室渗水墙面进行修补，施工期间相关书架暂移至一楼，修缮完成后按馆方要求恢复。'],['2009-06-30','集团动态','安全生产月活动结束','各项目部提交安全教育记录及检查表，集团安全管理部汇总整改情况，未完成项目列入下月检查计划。'],['2009-05-18','员工风采','青年职工参加业务知识交流','工程部安排技术员介绍施工图识读及资料管理经验，活动资料由办公室留存，缺席职工可借阅。']
];
const CITY_ARCHIVE=[
 ['C-1996-12','1996','市政道路','人民路道路拓宽竣工图目录','人民路西段至邮局路口；含道路平面图、横断面图和工程量汇总表。公开目录，图纸须到馆申请查阅。'],['C-1998-04','1998','公共建筑','市图书馆扩建工程竣工记录','二楼阅览室及书库扩建；卷内含验收记录、设备移交表和建筑平面图目录。'],['C-1999-17','1999','市政道路','河东桥桥面维修资料','桥面铺装修补及栏杆更换，含施工记录、竣工验收表。'],['C-2000-03','2000','城市规划','东门片区公共设施规划目录','含学校、市场及公交站点规划图目录；具体图纸到馆查阅。'],['C-2000-18','2000','公共建筑','城东小学教学楼竣工目录','含教学楼施工图目录及工程移交记录。'],['C-2001-05','2001','市政道路','东门菜场周边排水管线记录','含管线走向、检查井编号及竣工测量资料目录。'],['C-2001-16','2001','城市规划','河东广场绿化改造规划','含绿化平面图目录、施工范围说明及审批记录。'],['C-2002-09','2002','公共建筑','少年宫活动室改造档案','含室内隔断调整、照明布置及设备移交表。'],['C-2002-21','2002','市政道路','火车站站前广场道路资料','含机动车通道、人行通道及停车区域布置图目录。'],['C-2003-06','2003','城市规划','河东市场改建规划审批目录','含市场建筑范围、出入口及配套排水设施说明。'],['C-2003-15','2003','公共建筑','文化馆排练室维修记录','含墙面、地面及门窗维修工程记录。'],['C-2004-02','2004','市政道路','河东桥西侧路灯增设记录','含灯杆位置表、电缆敷设及工程交接清单。'],['C-2004-19','2004','公共建筑','市医院门诊楼局部维修档案','含维修申请、施工内容及验收记录目录。'],['C-2005-08','2005','城市规划','人民路沿街门牌调整登记','含路段范围及旧新门牌对照表目录。个人住户信息不在网络公开。'],['C-2005-26','2005','市政道路','南桥老街排水清淤记录','含清淤范围、施工日期及工程验收表。'],['C-2006-03','2006','公共建筑','河东社区服务站建设目录','含施工许可资料、平面图目录及工程移交文件。'],['C-2006-15','2006','城市规划','城市公交站点规划调整目录','含线路站点调整方案目录及意见征集汇总。'],['C-2007-07','2007','市政道路','人民路人行道维修档案','含地砖更换工程范围、工程量及验收记录。'],['C-2007-22','2007','公共建筑','市图书馆书库防潮维修','含墙面修缮及防潮处理记录，具体施工图须申请查阅。'],['C-2008-04','2008','城市规划','东门片区公共停车设施规划','含非机动车停车点及人行通道规划目录。'],['C-2008-16','2008','公共建筑','一中操场维修竣工资料','含跑道、排水沟和场地边缘修补验收记录。'],['C-2009-03','2009','公共建筑','城东小学教学楼暑期维修','含照明、墙面、门窗维修资料及校方移交记录。'],['C-2009-11','2009','市政道路','人民路人行道局部修补','含施工区域说明及分段围挡安排，竣工材料整理中。'],['C-2009-18','2009','公共建筑','河东社区活动室改造','含设备清单和工程移交记录目录。'],['C-2009-23','2009','城市规划','河东市场配套设施改造','含雨棚、排水沟等设施改造计划目录，工程尚在实施。']
];
// Additional dated public records; cross-links are ordinary references, not hidden clue pointers.
CITY_NEWS.push(
 ['2009-11-07','交通','河东市场临时站旁增设候车提示牌','因河东市场入口排水沟施工，6路河东市场站已东移约百米。市民反映临时站牌被沿路摊位遮挡。公交运营科昨日安排人员调整提示牌朝向，并联系市场管理处留出候车通道。施工方称沟槽回填后方可恢复原站位，预计为12日，具体以公交公司的复站公告为准。'],
 ['2009-11-07','民生','人民路供水检修范围以门牌通知为准','针对居民有关10日供水调整的咨询，市供水部门表示，此次仅涉及人民路东段部分用户，预计8时至16时水压下降，个别高层住户可能暂时无水。社区已向沿线楼院发放通知，市民不必大量储水。检修完成后，如水质短时浑浊，应先放水并联系辖区维修电话核实。'],
 ['2009-11-07','教育','图书馆提醒换证不必集中首日办理','市图书馆下周一起办理新版借阅证，原有押金及借阅记录不因换证而取消。馆方工作人员说，办证处周日不安排集中换证，周一上午预计排队人员较多。旧证已挂失或补办的读者，可先到办证处查一下原来的借阅记录。']
);
CITY_COMPANY.push(
 ['2009-11-04','项目展示','河东市场东口排水沟施工进度通报','河东市场东口排水沟清理和局部路面修复正在分段实施，围挡范围不包括市场内部营业区域。项目部与公交公司已就临时站位进行现场协调，施工结束后由运营部门另行发布复站通知。现场材料由市场管理处组织清运，行人请勿翻越围挡。']
);
CITY_ARCHIVE.push(
 ['C-2009-27','2009','市政道路','河东市场周边排水沟修复工程目录','河东市场东口排水沟分段清理与局部路面修复；卷内含施工图目录、围挡位置确认单，部分竣工材料待移交。公开摘要不含人员姓名。']
);
const cityList=(items,routeOf,titleAt=2,dateAt=0)=>`<ul class="news-list city-list">${items.map((a,i)=>`<li>${L(routeOf(a,i),a[titleAt])}<span class="date">${a[dateAt]}</span></li>`).join('')}</ul>`;
const cityNav=(site)=>({portal:[['/portal','首页'],['/portal/channel/all','新闻中心'],['/portal/channel/0','民生'],['/portal/channel/1','教育'],['/portal/channel/2','文化'],['/portal/channel/3','体育'],['/portal/channel/4','交通'],['/portal/channel/5','消费'],['/portal/classifieds','分类广告'],['/portal/archive','旧刊'],['/search','站内搜索']],bus:[['/bus','首页'],['/bus/lines','线路查询'],['/bus/fare','票价与IC卡'],['/bus/notices','运营公告'],['/bus/lost','失物招领'],['/bus/complaint','服务监督']],company:[['/company','首页'],['/company/catalog/0','集团动态'],['/company/catalog/1','工程项目'],['/company/catalog/2','招标采购'],['/company/catalog/3','招聘信息'],['/company/catalog/4','员工风采'],['/company/speech','董事长致辞']],archive:[['/archive','首页'],['/archive/catalog','馆藏目录'],['/archive/reading-room','查档须知'],['/archive/map','馆藏地图'],['/archive/recovered','备份资料索引']]})[site].map(x=>L(x[0],x[1])).join('　');
const cityShell=(site,title,body)=>{
 if(site==='portal')return `<div class="site site-portal"><div class="portal-mast"><div class="portal-logo">沅川晚报<small>YUANCHUAN EVENING NEWS</small></div><div class="portal-date">2009年11月7日 星期六</div></div><nav class="portal-nav">${cityNav(site)}</nav><div class="city-body portal-city">${body}</div></div>`;
 if(site==='bus')return `<div class="site site-bus"><div class="bus-wrap"><div class="bus-head"><div class="bus-logo">南桥公交<small>市公共交通服务网站</small></div></div><nav class="bus-nav">${cityNav(site)}</nav><div class="bus-body city-body">${body}</div></div></div>`;
 if(site==='company')return `<div class="site site-company"><div class="company-shell"><div class="company-head"><div class="company-logo">南桥建设集团<small>NANQIAO CONSTRUCTION GROUP</small></div><nav class="company-nav">${cityNav(site)}</nav></div><div class="company-body city-body">${body}</div></div></div>`;
 return `<div class="site site-archive"><div class="archive-wrap"><div class="archive-head"><div class="archive-logo">市城建档案馆<small>YUANCHUAN MUNICIPAL ARCHIVES</small></div></div><nav class="archive-nav">${cityNav(site)}</nav><div class="archive-body city-body">${body}</div></div></div>`;
};
const cityNewsRoute=a=>'/portal/local/'+(CITY_NEWS.indexOf(a)+1);
const cityCompanyRoute=a=>'/company/item/'+(CITY_COMPANY.indexOf(a)+1);
const cityNoticeRoute=a=>'/bus/notice/'+(CITY_BUS_NOTICES.indexOf(a)+1);
const cityArchiveRoute=a=>'/archive/catalog/'+a[0];
const citySearchForm=(site,placeholder)=>`<form class="city-search" data-city-search="${site}"><label>站内检索 <input type="search" name="q" aria-label="${placeholder}" placeholder="${placeholder}" required></label><button class="btn-old" type="submit">查询</button></form><div class="city-results" aria-live="polite"></div>`;
const cityArticle=(title,meta,body,related)=>`<article class="city-article"><h2>${title}</h2><div class="city-meta">${meta}</div><p>${body}</p><div class="city-article-links">${related}</div></article>`;
const cityCats=['民生','教育','文化','体育','交通','消费'];
const cityOldPortal=PAGES['/portal'].render;
CITY_NEWS.forEach(a=>PAGES[cityNewsRoute(a)]={site:'portal',title:a[2]+' · 沅川晚报',searchable:true,render:()=>cityShell('portal',a[2],cityArticle(a[2],`${a[0]}　来源：沅川晚报　${a[1]}版`,a[3],`<b>同栏新闻</b>${cityList(CITY_NEWS.filter(x=>x[1]===a[1]&&x!==a).slice(0,4),cityNewsRoute)}${a[2].startsWith('6路')?L('/bus/notices','公交公司运营公告'):''}${a[2].includes('足球')?L('/forum/board/football','论坛足球版'):''}${L('/portal/channel/all','返回新闻中心')}`))});
['all',...cityCats.map((_,i)=>String(i))].forEach(k=>{
 const name=k==='all'?'新闻中心':cityCats[+k], items=k==='all'?CITY_NEWS:CITY_NEWS.filter(a=>a[1]===name), per=10, total=Math.ceil(items.length/per);
 for(let n=1;n<=total;n++){const base='/portal/channel/'+k,route=base+(n===1?'':'/page/'+n);PAGES[route]={site:'portal',title:name+' · 沅川晚报',render:()=>cityShell('portal',name,`<h2 class="city-section">${name}</h2>${citySearchForm('portal','新闻标题、正文、日期')}${cityList(items.slice((n-1)*per,n*per),cityNewsRoute)}${k==='all'?`<h3 class="city-section">本报特稿</h3>${L('/portal/news','南桥片区改造进入扫尾阶段')}　${L('/portal/news/2','南桥花园一期交付')}　${L('/portal/oldtown','南桥旧事')}`:''}<div class="city-pages">共 ${items.length} 条　${Array.from({length:total},(_,i)=>i+1===n?`<b>${n}</b>`:L(base+(i?'/page/'+(i+1):''),String(i+1))).join('　')}</div>`)}}
});
PAGES['/portal'].render=s=>cityShell('portal','首页',`<div class="city-ticker">${L('/portal/local/1','东门菜场东门临时封闭')}　|　${L('/portal/local/7','6路公交河东市场站临时迁移')}　|　${L('/portal/weather','今日天气 18—24℃')}</div><div class="city-home-grid"><section><h3 class="city-section">本地要闻</h3><h2>${L('/portal/news','南桥片区改造进入扫尾阶段')}</h2><div class="portal-photo"><img src="assets/portal_site_2009.jpg" alt="南桥片区工地"></div><p>本报讯　南桥片区改造工程昨日进入扫尾阶段，南桥花园一期将于年内交付。${L('/portal/news','详细报道')}　${L('/portal/edition/1107','当日头版清样')}</p>${cityList(CITY_NEWS.slice(0,8),cityNewsRoute)}${L('/portal/channel/all','更多新闻 >>')}</section><section>${cityCats.map((c,i)=>`<h3 class="city-section">${c}　${L(`/portal/channel/${i}`,'更多')}</h3>${cityList(CITY_NEWS.filter(a=>a[1]===c).slice(0,3),cityNewsRoute)}`).join('')}</section><aside><h3 class="city-section">便民服务</h3><p>${L('/portal/weather','天气预报')}　${L('/portal/tv','电视节目')}</p><p>${L('/bus','公交查询')}　${L('/archive','档案检索')}</p><h3 class="city-section">分类广告</h3>${CITY_ADS.slice(0,4).map(a=>`<p>${L(a[2],a[0]+'：'+a[1].split('，')[0])}</p>`).join('')}${L('/portal/classifieds','更多分类广告')}<h3 class="city-section">网站公告</h3><p>${L('/portal/notice','报社公告')}<br>${L('/portal/obituaries','讣告：林秋同志')}<br>${L('/portal/corrections','更正与说明')}</p><h3 class="city-section">友情链接</h3><p>${L('/forum','沅川论坛')}<br>${L('/blog','夜班编辑室')}<br>${L('/company','南桥建设集团')}<br>${L('/search','回响搜索')}</p></aside></div>${citySearchForm('portal','新闻关键词')}<p class="city-meta">${L('/portal/about','关于本报')}　${L('/portal/contact','联系我们')}　${L('/admin','本站管理')}　${L('/portal/rss','RSS订阅')}　${L('/portal/letters','读者来信')}</p>`);
// Preserve all original source material in an explicitly linked old edition.
PAGES['/portal/edition/1107']={site:'portal',title:'2009-11-07 晚报头版清样',render:cityOldPortal};
const cityClassified=PAGES['/portal/classifieds'].render;PAGES['/portal/classifieds'].render=s=>cityClassified(s).replace(/(<div class="site site-portal">[\s\S]*?<\/div>\s*<\/div>)/,`$1<div class="city-body"><h3 class="city-section">生活分类信息</h3>${CITY_ADS.map(a=>`<p><b>${a[0]}</b>　${L(a[2],a[1])}</p>`).join('')}</div>`);
const cityBusOld=PAGES['/bus'].render;PAGES['/bus/line/17']={site:'bus',title:'17路时刻表及历史公告',searchable:true,render:cityBusOld};
const cityBusRoute=a=>'/bus/line/'+a[0];
CITY_BUS_LINES.filter(a=>a[0]!==17).forEach(a=>PAGES[cityBusRoute(a)]={site:'bus',title:a[0]+'路公交 · 南桥公交',searchable:true,render:()=>cityShell('bus',a[0]+'路',`<h2>${a[0]}路　${a[1]}—${a[2]}</h2><p>首班 ${a[3]}　末班 ${a[4]}　间隔约${a[5]}分钟　票价1元</p><table class="bus-table"><tr><th>序号</th><th>站点</th></tr>${a[6].split('|').map((x,i)=>`<tr><td>${i+1}</td><td>${x}</td></tr>`).join('')}</table>${a[0]===6?`<p>河东市场站临时东移，${L('/bus/notice/1','详见运营公告')}</p>`:''}<p>返程按相反方向停靠，实际发车时间以站牌为准。</p>${L('/bus/lines','返回线路目录')}`)});
const busLinesTable=()=>`<table class="bus-table city-lines"><thead><tr><th>线路</th><th>起讫站</th><th>首班</th><th>末班</th></tr></thead><tbody>${CITY_BUS_LINES.map(a=>`<tr><td>${L(cityBusRoute(a),a[0]+'路')}</td><td>${a[1]}—${a[2]}</td><td>${a[3]}</td><td>${a[4]}</td></tr>`).join('')}</tbody></table>`;
PAGES['/bus/lines']={site:'bus',title:'公交线路查询',render:()=>cityShell('bus','公交线路查询',`<h2>公交线路查询</h2>${citySearchForm('bus','输入线路号或站名')}${busLinesTable()}<p class="city-meta">首末班时间为起点发车时刻，17路末班到达南桥站为23:40。</p>`)};
CITY_BUS_NOTICES.forEach(a=>PAGES[cityNoticeRoute(a)]={site:'bus',title:a[1],searchable:true,render:()=>cityShell('bus',a[1],cityArticle(a[1],a[0]+'　运营管理科',a[2],L('/bus/notices','返回运营公告')))});
PAGES['/bus/notices']={site:'bus',title:'运营公告',render:()=>cityShell('bus','运营公告',`<h2>运营公告</h2>${cityList(CITY_BUS_NOTICES,cityNoticeRoute,1)}<p>${L('/bus/notice-2005','2005年历史公告')}　${L('/bus/driver-notice','驾驶员通知')}</p>`)};
PAGES['/bus'].title='南桥公交 · 公共交通服务';
PAGES['/bus'].render=s=>cityShell('bus','首页',`<div class="city-service-grid"><section><h3 class="city-section">线路查询</h3>${citySearchForm('bus','线路号、站名')}${busLinesTable()}${L('/bus/lines','全部线路')}</section><aside><h3 class="city-section">运营公告</h3>${cityList(CITY_BUS_NOTICES.slice(0,6),cityNoticeRoute,1)}${L('/bus/notices','更多公告')}<h3 class="city-section">乘客服务</h3><p>${L('/bus/fare','票价及IC卡')}　${L('/bus/lost','失物招领')}　${L('/bus/complaint','投诉与建议')}</p><h3 class="city-section">运营资料</h3><p>${L('/bus/dispatch','调度室历史记录')}　${L('/bus/driver-notice','驾驶员通知')}　${L('/bus/notice-2005','历史公告')}</p></aside></div>`);
const cityLost=PAGES['/bus/lost'].render;PAGES['/bus/lost'].render=s=>cityLost(s).replace(/(<div class="bus-body">)/,`$1<h3 class="city-section">近期失物登记</h3><table class="bus-table"><tr><th>日期</th><th>线路</th><th>物品</th><th>地点</th><th>状态</th></tr>${CITY_BUS_LOST.map(a=>'<tr>'+a.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')}</table>`);
const cityCompanyOld=PAGES['/company'].render;PAGES['/company/legacy']={site:'company',title:'南桥花园一期项目专题',render:cityCompanyOld};
const companyCats=['集团动态','项目展示','招标采购','招聘信息','员工风采'];
CITY_COMPANY.forEach(a=>PAGES[cityCompanyRoute(a)]={site:'company',title:a[2],searchable:true,render:()=>cityShell('company',a[2],cityArticle(a[2],a[0]+'　'+a[1],a[3],L(`/company/catalog/${companyCats.indexOf(a[1])}`,'返回栏目')))});
companyCats.forEach((c,i)=>PAGES['/company/catalog/'+i]={site:'company',title:c+' · 南桥建设集团',render:()=>cityShell('company',c,`<h2>${c}</h2>${citySearchForm('company','项目、招标、招聘关键词')}${cityList(CITY_COMPANY.filter(a=>a[1]===c),cityCompanyRoute)}${i===1?`<p>${L('/company/projects','南桥花园一期项目')}　${L('/company/delivery','交付资料')}</p>`:i===2?`<p>${L('/company/bid','南桥花园二期招标')}</p>`:i===4?`<p>${L('/company/gallery','员工相册')}</p>`:i===0?`<p>${L('/company/news','集团新闻')}　${L('/company/statement','集团声明')}</p>`:''}`)});
PAGES['/company'].render=()=>cityShell('company','首页',`<div class="company-hero"><div class="copy"><div class="slogan">诚信施工　质量为本</div><h2>南桥建设集团</h2><p>成立于1998年，业务包括房屋建筑、市政配套及公共建筑维修。</p>${L('/company/speech','董事长致辞')}　${L('/company/projects','重点工程')}</div><div class="company-photo"></div></div><div class="city-service-grid"><section><h3 class="city-section">集团动态</h3>${cityList(CITY_COMPANY.filter(a=>a[1]==='集团动态'),cityCompanyRoute)}<h3 class="city-section">工程项目</h3>${cityList(CITY_COMPANY.filter(a=>a[1]==='项目展示'),cityCompanyRoute)}<p>${L('/company/projects','南桥花园一期')}　${L('/company/legacy','项目专题')}</p></section><aside>${companyCats.slice(2).map((c,i)=>`<h3 class="city-section">${c}</h3>${cityList(CITY_COMPANY.filter(a=>a[1]===c).slice(0,3),cityCompanyRoute)}${L(`/company/catalog/${i+2}`,'更多 >>')}`).join('')}<p>${L('/company/gallery','员工相册')}　${L('/company/statement','集团声明')}</p></aside></div>`);
const archiveOld=PAGES['/archive'].render;PAGES['/archive/recovered']={site:'archive',title:'备份资料索引（非公开目录）',render:s=>archiveOld(s).replace('<p>请输入案卷号、地址或日期进行检索。已归档卷宗不提供原件外借。</p>','<p class="city-recovered">恢复者注：以下并非档案馆原公开目录。报社调查工作站曾保存城建档案与移交调查组的公安卷宗副本，后与网站备份合并。部分副本仅剩索引或不完整页面；不得据此推定公开网站曾提供公安卷宗。</p>')};
CITY_ARCHIVE.forEach(a=>PAGES[cityArchiveRoute(a)]={site:'archive',title:a[3],searchable:true,render:()=>cityShell('archive',a[3],`<div class="doc"><h2>${a[3]}</h2><div class="doc-no">档号 ${a[0]}　形成年度 ${a[1]}　类别 ${a[2]}</div><p>${a[4]}</p><p>本条为开放目录摘要，不提供原件网络下载。查档请持有效证件到阅览室办理。</p></div><p>${L('/archive/catalog','返回馆藏目录')}　${L('/archive/reading-room','阅览须知')}</p>`)});
const cityArchiveTable=items=>`<table class="archive-table city-archive-table"><thead><tr><th>档号</th><th>题名</th><th>年度</th><th>类别</th></tr></thead><tbody>${items.map(a=>`<tr><td>${a[0]}</td><td>${L(cityArchiveRoute(a),a[3])}</td><td>${a[1]}</td><td>${a[2]}</td></tr>`).join('')}</tbody></table>`;
for(let n=1;n<=3;n++)PAGES['/archive/catalog'+(n===1?'':'/page/'+n)]={site:'archive',title:'开放馆藏目录 · 第'+n+'页',render:()=>cityShell('archive','馆藏目录',`<h2>开放馆藏目录</h2>${citySearchForm('archive','档号、题名、年度、类别')}${cityArchiveTable(CITY_ARCHIVE.slice((n-1)*10,n*10))}<div class="city-pages">共 ${CITY_ARCHIVE.length} 条　${[1,2,3].map(i=>i===n?`<b>${i}</b>`:L('/archive/catalog'+(i===1?'':'/page/'+i),String(i))).join('　')}</div>`)};
PAGES['/archive'].render=()=>cityShell('archive','首页',`<div class="city-service-grid"><section><h3 class="city-section">城建档案开放目录</h3>${citySearchForm('archive','档号、题名、日期或类别')}${cityArchiveTable(CITY_ARCHIVE.slice(-8).reverse())}${L('/archive/catalog','全部馆藏目录 >>')}</section><aside><h3 class="city-section">查档服务</h3><p>周一至周五 09:00—16:30<br>原件不外借，复印按规定办理。</p><p>${L('/archive/reading-room','阅览须知')}　${L('/archive/map','馆藏地图')}</p><h3 class="city-section">资料索引</h3><p>${L('/archive/recovered','工作站恢复的非公开资料索引')}</p><p class="city-meta">开放目录与报社恢复副本分列，后者不属于档案馆原公开服务。</p></aside></div>`);
// Old source labels remain valid after moving their original page to a narrower path.
INFO_SOURCES.date_real=['/bus/line/17','17 路末班车与停运记录'];INFO_SOURCES.bus_time=['/bus/line/17','17 路末班车时刻表'];
// Exact identifier retrieval is not a collectible prerequisite; record the actual page on reading.
HIDDEN['/archive/2005-03-11'].requires=[];
const cityReport=HIDDEN['/archive/2005-03-11'].render;HIDDEN['/archive/2005-03-11'].render=s=>cityReport(s).replace('2005 年 3 月 11 日 22 时 40 分',I('date_real','2005 年 3 月 11 日')+' 22 时 40 分');
HIDDEN['/forum/recover?NQ-1107'].requires=[];
const cityRecoveredThread=HIDDEN['/forum/recover?NQ-1107'].render;HIDDEN['/forum/recover?NQ-1107'].render=s=>cityRecoveredThread(s).replace('NQ-1107 · 原发布者 linqiu',I('thread_real','NQ-1107')+' · 原发布者 linqiu');
// Search metadata stays with actual document content; public indexes never enumerate hidden routes.
const CITY_PUBLIC_SEARCH = {
 portal:r=>r.startsWith('/portal/')&&!/\/channel\/|\/edition\/|\/aftermath|\/news\/3|\/news\/4/.test(r),
 forum:r=>/^\/forum\/(topic|thread)\//.test(r),blog:r=>r.startsWith('/blog/post/')&&!['/blog/post/lastword','/blog/post/typo','/blog/post/typesetting','/blog/post/mother','/blog/post/march','/blog/post/notebook'].includes(r),
 bus:r=>/^\/bus\/(line|notice)\//.test(r)||['/bus/fare','/bus/lost','/bus/notice-2005','/bus/complaint'].includes(r),
 company:r=>r.startsWith('/company/')&&!/\/catalog\/|\/legacy|\/gallery/.test(r),archive:r=>/^\/archive\/catalog\/C-/.test(r)
};

// Full-text searches from the real forum and blog navigation, not the current visible page.
for(const [r,p] of Object.entries(PAGES)){
 if(r==='/forum'||r.startsWith('/forum/board/')){const old=p.render;p.render=s=>old(s).replace('<div class="life-forum-inner">','<div class="life-forum-inner">'+citySearchForm('forum','主题、回帖或用户名'));}
 if(r==='/blog'||r.startsWith('/blog/page/')||r.startsWith('/blog/month/')||r.startsWith('/blog/category/')){const old=p.render;p.render=s=>old(s).replace('<div class="life-blog-list">','<div class="life-blog-list">'+citySearchForm('blog','日志标题或正文'));}
}
const oldArchiveRecovered=PAGES['/archive/recovered'].render;PAGES['/archive/recovered'].render=s=>oldArchiveRecovered(s).replace('</div>\n        <div class="archive-cols">','</div><div id="archive-local-results" aria-live="polite"></div>\n        <div class="archive-cols">');
// Record the actual restored source, never pre-award a clue by entering a search query.
const cityFalseReport=HIDDEN['/archive/2005-03-18'].render;HIDDEN['/archive/2005-03-18'].render=s=>cityFalseReport(s).replace('2005 年 3 月 18 日，南桥花园',I('date_fake','2005 年 3 月 18 日')+'，南桥花园');
const cityFalseThread=HIDDEN['/forum/recover?NQ-1108'].render;HIDDEN['/forum/recover?NQ-1108'].render=s=>cityFalseThread(s).replace('NQ-1108',I('thread_fake','NQ-1108'));

const CMS_WORK=[
 ['1107-01','2009-11-07 09:42','东门菜场东侧入口封闭三天','已发','小陈','标题原为“东门封闭”，易误解成整个东门片区，已改为菜场东门。','/portal/local/1'],
 ['1107-02','2009-11-07 10:18','市图书馆下周一开始换发借阅证','已发','老周','馆方电话确认，原押金不变；版面安排民生资讯栏。','/portal/local/2'],
 ['1106-04','2009-11-06 15:05','人民路部分住户周二停水','已发','小陈','水务部门确认施工时间为10日8时至16时。','/portal/local/3'],
 ['1106-07','2009-11-06 16:22','周末露天电影移至河东广场','已发','林秋','补录地点变更；取消原稿中东门广场地址。','/portal/local/4'],
 ['1106-09','2009-11-06 17:40','市职工足球联赛周日继续','已发','老周','核对比赛场地为机修厂球场，开球时间由工会通知。','/portal/local/5'],
 ['1105-03','2009-11-06 16:10','一中举行秋季运动会','已发','小陈','照片未按时送到，11月5日14:15采用纯文字短讯；11月6日收到学校补送照片，仅补入网络图片栏，纸版未重排。','/portal/local/6'],
 ['1105-06','2009-11-05 18:10','6路公交河东市场站临时迁移','已发','林秋','公交公司确认站牌东移约100米，保留“预计”字样。','/portal/local/7'],
 ['1104-01','2009-11-04 10:21','本周蔬菜供应充足','已发','小陈','物价为记者昨日在东门菜场询价，不代表全市平均。','/portal/local/8'],
 ['1104-05','2009-11-04 15:36','市少年宫周末书画班补招','已发','老周','删去未经确认的收费金额。','/portal/local/9'],
 ['1103-08','2009-11-03 17:05','纺织厂宿舍区新设废旧电池回收箱','已发','林秋','物业提醒不接收大件电器，已补在末段。','/portal/local/10'],
 ['1103-12','2009-11-03 19:20','新华书店举行秋季图书展销','已发','小陈','商业活动稿，按消费资讯处理，不作为新闻头条。','/portal/local/11'],
 ['1102-03','2009-11-02 11:28','市医院周六开展血压咨询','已发','老周','活动只安排咨询，不另行挂号诊疗。','/portal/local/12'],
 ['1102-05','2009-11-02 15:00','职工联赛第九轮结束','已发','小陈','比分与工会登记核对无误。','/portal/local/13'],
 ['1030-09','2009-10-30 18:02','火车站广场增设非机动车停车位','已发','林秋','删去未核实的收费说法。','/portal/local/14'],
 ['1029-02','2009-10-29 14:08','市图书馆推出地方文献小展','已发','老周','展出文献部分为复印件，原稿表述已修正。','/portal/local/15'],
 ['1028-04','2009-10-28 15:30','百货大楼秋装展销延至周日','已发','小陈','标明退换货凭证，稿件归消费版。','/portal/local/16'],
 ['1026-05','2009-10-26 17:26','城东小学开展秋游安全教育','已发','林秋','校方尚未确定秋游日期，不列具体日期。','/portal/local/17'],
 ['1024-08','2009-10-24 15:33','河东粮库门口路灯恢复照明','已发','小陈','回访居民后改为已恢复主路照明。','/portal/local/18'],
 ['1023-03','2009-10-23 11:12','文化馆合唱队招募新队员','已发','老周','活动时间核对为周三晚。','/portal/local/19'],
 ['1021-06','2009-10-21 16:17','人民路人行道修补分段施工','已发','林秋','施工队确认沿街店铺照常营业。','/portal/local/20']
];
const cmsShell=(body,s)=>`<div class="site site-admin"><div class="admin-box city-cms era-cms"><header class="era-cms-mast"><div><b>沅川晚报网站管理系统</b><small>YUANCHUAN EVENING NEWS · CMS 2.0</small></div><span>${s.flags.cmsRole==='editor'?'编辑账号':'维护账号（只读）'}</span></header><nav class="city-cms-nav">${L('/admin/work/list','稿件管理')}<button class="btn-old" data-action="cms-resume">待签清样</button>${L('/portal','网站首页')}<button class="btn-old" data-action="cms-logout">退出登录</button></nav><div class="era-cms-content">${body}</div><footer class="era-cms-foot">历史工作站备份 · 普通稿件与编辑备注仅供查阅</footer></div></div>`;
HIDDEN['/admin/work/list']={site:'admin',title:'CMS · 稿件管理',requires:[],render:s=>cmsShell(`<h2>稿件管理</h2><div class="era-cms-filter"><label for="cms-filter">查找稿件</label><input id="cms-filter" type="search" maxlength="80" aria-describedby="cms-filter-status" placeholder="编号、标题或经手人"><button type="button" class="btn-old" data-cms-clear>显示全部</button><span id="cms-filter-status" role="status">全部 ${CMS_WORK.length} 篇</span></div><table class="archive-table"><tr><th>编号</th><th>稿件</th><th>状态</th><th>经手</th></tr>${CMS_WORK.map((a,i)=>`<tr><td>${a[0]}</td><td>${L(`/admin/work/${i+1}`,a[2])}</td><td>${a[3]}</td><td>${a[4]}</td></tr>`).join('')}</table>`,s)};
CMS_WORK.forEach((a,i)=>HIDDEN['/admin/work/'+(i+1)]={site:'admin',title:'CMS · '+a[2],requires:[],render:s=>cmsShell(`<h2>${a[2]}</h2><p>编号：${a[0]}　修改：${a[1]}　经手：${a[4]}</p><div class="doc"><p>稿件状态：${a[3]}</p><p>编辑备注：${a[5]}</p><p>${L(a[6],'预览发布页面')}</p></div>${L('/admin/work/list','返回稿件列表')}`,s)});
for(const r of ['/admin/pending','/admin/honeypot']){const old=HIDDEN[r].render;HIDDEN[r].render=s=>old(s).replace('<h2>',`<nav class="city-cms-nav">${L('/admin/work/list','普通稿件管理')}　<button class="btn-old" data-action="cms-logout">退出登录</button></nav><h2>`);}
const cmsLast=HIDDEN['/last-edition'].render;HIDDEN['/last-edition'].render=s=>cmsLast(s).replace('<div class="last-head">',`<div class="city-cms-nav">${L('/admin/work/list','返回稿件管理')}</div><div class="last-head">`);

const cityObits=PAGES['/portal/obituaries'].render;PAGES['/portal/obituaries'].render=s=>cityObits(s).replace('<div style="margin-top:16px;border-top:1px solid #c9bda8;',`<section class="city-obit-list"><h3 class="city-section">近期刊登</h3><p><b>2009-11-05　刘师傅讣告</b><br>原市纺织厂退休职工刘有福同志因病于11月4日去世，享年76岁。家属谨向前来探望的老同事表示感谢。</p><p><b>2009-10-28　陈老太太讣告</b><br>河东居民陈秀兰老人于10月27日病故，享年82岁。告别仪式从简，恳辞花圈。</p></section><div style="margin-top:16px;border-top:1px solid #c9bda8;`);

/* V3.7: the 2026 restoration layer is deliberately separate from the 2009 snapshot.
   Nothing here is a new fact about the unresolved missing-person cases. */
const RELEASE_ARCHIVE = {
 truth:{status:'原稿已签发 · 恢复站关停',headline:'南桥工程事故材料公开，三起失踪案申请复核',copy:['恢复站刊出了 A-17 事故报告所记坠落事故与 B-09 夜班工人的求救声证言。救援及后续处置经过仍待核实，有关责任须由有关部门调查认定。','郑维、马国强接受调查；周小云、李红、陈静三案重新核查。现有材料不足以认定三人的死因。'],mirror:'2026 年恢复站关停前留存的公开文本。',thread:[['桥头阿强','我妈以前住南桥那片，今天才知道这个事。三个人的下落现在有消息了没有？'],['旧报纸收集者','没有。转发的时候别自己加个结论，原稿写的是重启核查。'],['小顾','我存了一份。附件里有个人信息的，先别往群里乱传。']],letter:['小陈','我把她以前教我改标题那几篇翻出来了。还是留着吧，别只剩最后那篇稿子。']},
 witness:{status:'证人保护版已签发 · 公开附件已隐名',headline:'南桥事故材料刊出，证人信息不予公开',copy:['恢复站发布 A-17、B-09 材料所支持的事故经过，请求复核周小云、李红、陈静三起失踪案。三人下落及事故法律责任仍有待查证。','按证人请求，家属以赵某代称，夜班工人为王某；住址、联系方式及可识别家属的资料不随公开文本提供。'],mirror:'公开附件使用隐名版本；不提供私密原始来信。',thread:[['桥头阿强','今天转过来的那份报纸，怎么有的名字打了码？'],['旧报纸收集者','不是漏印。原文有说明，证人不想让家里地址公开。'],['小顾','我看了附件，只列材料编号，没有家属地址，就转这份吧。']],letter:['小陈','以前跟她一起校稿，连个错别字都要改半天。刚才把这份也存了。']},
 complicity:{status:'删改版已签发 · 恢复站仍运行',headline:'林秋同志生平（郑维审定版）',copy:['本站发布郑维审定的删改版，称林秋因长期抑郁自杀，并沿用三起失踪案“离家出走”的结论。','以上为所签发版本的记载，并非恢复者确认的事实。原始材料仍有未解释的矛盾。'],mirror:'此处记录已发布的文本，不代表认可其叙述。',thread:[['桥头阿强','怎么还是以前那篇讣告？我还以为今天能看到点别的。'],['旧报纸收集者','我找的旧档日期对不上。帖子先留着，不急着下结论。'],['小顾','原来那个链接我还留着，等我回去找找。']],letter:['小陈','看了新挂出来的那篇。她的博客还在吗？有空把以前那几篇普通日志存一份吧。']},
 silence:{status:'待签清样撤下 · 恢复站下线',headline:'最后一版未签印',copy:['本次操作没有发布任何一个待签版本。清样保留于本地工作副本，不属于公开新闻。','赵国强事故材料尚未公开，三起失踪案的原结论未因本次操作而变更。'],mirror:'操作日志为本地恢复记录，并无新增报纸。',thread:[['桥头阿强','昨晚那网址今天打不开了，你们那边也是？'],['旧报纸收集者','一样。手里只有之前存的页面，没看见新刊。'],['小顾','我这里还是昨晚的缓存，没见着新稿。']],letter:['小陈','又打不开了。我电脑里还存了几篇她的日记，等下传给你。']}
};
const epilogueNav=()=>`<nav class="release-nav">${L('/portal/epilogue','恢复记录')} ${L('/portal/epilogue/edition','公开版本 / 处理日志')} ${L('/portal/epilogue/discussion','后续讨论')} ${L('/portal/epilogue/memory','个人留存')}</nav>`;
function epilogueShell(s,title,body){const d=RELEASE_ARCHIVE[s.ending];if(!d)return '<div class="site site-portal"><h2>暂无处理记录</h2><p>清样仍未签发。</p></div>';return `<div class="site site-portal"><section class="release-sheet"><header><div class="release-kicker">域名恢复工作站 · 2026 年后续记录</div><h1>${title}</h1><p>${d.status}</p></header>${epilogueNav()}<div class="release-body">${body(d)}</div><footer>2026 年恢复工作站留存　非原站备份　${L('/portal','浏览历史头版')}　${L('/forum','历史论坛')}　${L('/blog','历史博客')}</footer></section></div>`;}
for(const [suffix,title,body] of [
 ['', '恢复工作站 · 处理结果',d=>`<h2>${d.headline}</h2><p>${d.mirror}</p><ul class="release-index"><li>${L('/portal/epilogue/edition','末次公开版本及处理日志')}</li><li>${L('/portal/epilogue/discussion','2026 年恢复站留言记录')}</li><li>${L('/portal/epilogue/memory','个人网页与留存留言')}</li></ul><p>历史网页副本仍可查阅。</p>`],
 ['/edition','末次公开版本 / 处理日志',(d,s)=>{
   const expected={truth:'original',witness:'witness',complicity:'edited'},publication=s.release?.publication,publicCopy=publication?.version===expected[s.ending]?publicationMarkup(publication):'';
   const legacy=!publicCopy&&s.ending!=='silence';
   return publicCopy+'<section class="release-postscript"><h2>'+(s.ending==='silence'?'撤版记录':legacy?'旧存档留存摘要':'处理记录与后续')+'</h2>'+(legacy?'<p class="release-meta">这份旧存档未保存完整签发文本，以下为所选版本的留存摘要。</p>':'')+'<div class="release-meta">'+d.mirror+'</div>'+d.copy.map(x=>'<p>'+x+'</p>').join('')+(s.ending==='truth'?'<p>附录：'+(s.release?.identities?'保留赵敏及夜班工人王某的署名。':'只列材料编号，不列证人身份。')+'</p>':'')+(['truth','witness'].includes(s.ending)&&s.release?.attachments?.length?'<p>补充材料：'+s.release.attachments.filter(x=>['pour_log','personnel','payroll'].includes(x)).map(x=>({pour_log:'浇筑记录',personnel:'人员登记',payroll:'工资表'}[x])+(s.ending==='witness'?'（隐名摘录）':'')).join('、')+'。</p>':'')+'</section><p class="release-meta">操作已完成，历史清样仅供复核。</p>';
 }],
 ['/discussion','恢复站留言记录',d=>`<h2>旧网址恢复后的讨论</h2><p class="release-meta">整理于 2026 年 11 月 · 非 2009 年论坛原帖</p>${d.thread.map((x,i)=>`<article class="release-reply"><header>${x[0]} <span>${i+1} 楼</span></header><p>${x[1]}</p></article>`).join('')}`],
 ['/memory','个人网页留存',d=>`<h2>夜班编辑室 · 留存留言</h2><p class="release-meta">恢复者收录的后续留言 · 2026 年</p><article class="release-reply"><header>${d.letter[0]}</header><p>${d.letter[1]}</p></article><h3>博客原文</h3><ul class="release-index"><li>${L('/blog/post/life-2','图书馆的卡找到了')}</li><li>${L('/blog/post/life-12','鞋买大了')}</li><li>${L('/blog/post/life-17','打印机又卡纸')}</li><li>${L('/blog/guestbook','原留言本')}</li></ul>`]
]){const route='/portal/epilogue'+suffix;HIDDEN[route]={site:'portal',title,requires:[],render:s=>epilogueShell(s,title,d=>body(d,s))};}
const lastBeforeRelease=HIDDEN['/last-edition'].render;
HIDDEN['/last-edition'].render=s=>s.ending?`<div class="site site-last"><div class="last-wrap"><h1>最后一版 · 处理已完成</h1><p>当前为历史工作副本，不能再次签版。</p><p>${L('/portal/epilogue','查看签版后的记录')}</p></div></div>`:lastBeforeRelease(s);


// V4.3: independently-authored public references point to the same ordinary city events.
const V43_CROSS_REFERENCES = {
 '/portal/local/7': ['<b>便民提示</b>', ['/bus/notice/1','公交公司：6路站位调整']],
 '/portal/local/31':['<b>便民查询</b>', ['/bus/notice/1','公交运营科原通知'],['/forum/topic/61','市民在论坛交流等车地点']],
 '/bus/notice/1':['<b>详细咨询</b>', ['/bus/line/6','6路全线站点'],['/forum/topic/61','市民交流（论坛）']],
 '/company/item/21':['<b>有关工程目录</b>', ['/archive/catalog/C-2009-27','河东市场排水沟修复工程目录']],
 '/portal/local/3':['<b>供水检修后续</b>', ['/portal/local/32','供水部门补充答复']],
 '/portal/local/32':['<b>此前报道</b>', ['/portal/local/3','人民路部分住户周二停水']],
 '/portal/local/2':['<b>服务信息</b>', ['/portal/local/33','图书馆办理换证注意事项']],
 '/portal/local/33':['<b>相关阅读</b>', ['/portal/local/2','市图书馆下周一开始换发借阅证']],
 '/portal/local/5':['<b>相关新闻</b>', ['/portal/local/13','上轮职工联赛赛果']],
 '/portal/local/13':['<b>本周赛程</b>', ['/portal/local/5','市职工足球联赛周日继续']]
};
for(const [route, [heading, ...refs]] of Object.entries(V43_CROSS_REFERENCES)) {
 const page=PAGES[route];
 if(!page)throw new Error('cross-site source not found: '+route);
 const prior=page.render;
 page.render=s=>{
  const text=prior(s), appendix=`<section class="v43-inpage-related">${heading}<div>${refs.map(([r,title])=>L(r,title)).join('　')}</div></section>`;
  return text.replace('<div class="city-article-links">','<div class="city-article-links">'+appendix);
 };
}
// Ordinary forum threads link to public information that their authors could plausibly read.
const V43_THREAD_LINKS={
 61:[['/bus/notice/1','公交公司公告：6路临时站位'],['/portal/local/31','晚报交通便民短讯']],
 62:[['/portal/local/3','晚报最初的停水通知'],['/portal/local/32','供水部门答复']],
 63:[['/portal/local/2','换发借阅证新闻'],['/portal/local/33','图书馆补充答复']],
 64:[['/portal/local/5','本周比赛安排'],['/forum/topic/29','南桥联队还缺两个人']]
};
for(const [id,refs] of Object.entries(V43_THREAD_LINKS)){
 const route='/forum/topic/'+id, page=PAGES[route];if(!page)throw new Error('forum thread absent: '+id);
 const prior=page.render;
 page.render=s=>prior(s).replace('<div class="forum-pager">',`<div class="v43-bbs-related">网民贴出的参考链接：${refs.map(([r,t])=>L(r,t)).join('　')}</div><div class="forum-pager">`);
}
// Public site context is linked from normal category pages, not from a separate quest hub.
for(const [route,refs] of Object.entries({
 '/bus/notices':[['/portal/local/31','关于河东市场临时站的报道']],
 '/company/catalog/1':[['/company/item/21','河东市场排水沟施工通报']],
 '/archive/catalog':[['/archive/catalog/C-2009-27','河东市场排水沟档案目录']]
})){
 const p=PAGES[route];if(!p)continue;const old=p.render;
 p.render=s=>old(s).replace('</h2>',`</h2><p class="v43-index-ref">${refs.map(([r,t])=>L(r,t)).join('　')}</p>`);
}


// V4.9: each public homepage has its own period-appropriate information architecture.
// Every linked module opens a real local page; no decorative links or new evidence gates.
const v49Box=(title,body,cls='',more='')=>`<section class="v49-box ${cls}"><h3>${title}${more?`<span>${more}</span>`:''}</h3><div class="v49-boxbody">${body}</div></section>`;
const v49Links=items=>`<div class="v49-links">${items.map(([r,t])=>L(r,t)).join('')}</div>`;
const v49Photo=(r,f,caption)=>`<figure class="v49-photo">${L(r,`<img src="assets/${f}" alt="${caption}">`)}<figcaption>${L(r,caption)}</figcaption></figure>`;
const v49Ad=(r,small,title,line,cls)=>L(r,`<small>${small}</small><strong>${title}</strong><em>${line}</em>`,`v49-ad ${cls}`);
const v49Footer=(items,note)=>`<footer class="v49-footer">${v49Links(items)}<div>${note}</div></footer>`;
const v49NewsGroup=(cat,i)=>v49Box(cat+'新闻',cityList(CITY_NEWS.filter(n=>n[1]===cat).slice(0,4),cityNewsRoute),'v49-channel c'+i,L(`/portal/channel/${i}`,'更多»'));
PAGES['/portal'].render=s=>cityShell('portal','首页',`<div class="v49-portal-home">
<div class="v49-portal-utility"><span>今日天气：${L('/portal/weather','多云 18—24℃')}</span>${v49Links([['/portal/tv','电视节目'],['/portal/rss','订阅新闻'],['/portal/letters','读者来信'],['/portal/contact','联系我们']])}</div>
<div class="v49-banners">${v49Ad('/portal/local/11','人民路新华书店','金秋书市','部分旧版图书 6—8折','book')}${v49Ad('/portal/local/9','市少年宫','周末书画班','毛笔 · 素描　少量名额','class')}${v49Ad('/portal/local/16','百货大楼','秋装展销','10月28日消费报道','shop')}${v49Ad('/portal/local/4','文化馆','周末露天电影','河东广场　晚七点','film')}</div>
<div class="city-ticker v49-breaking"><b>最新消息</b> ${L('/portal/local/1','东门菜场东门临时封闭')}　${L('/portal/local/31','河东市场候车提示牌调整')}　${L('/portal/local/33','图书馆提醒错峰换证')}</div>
<div class="v49-portal-grid"><aside>
${v49Box('图片新闻',v49Photo('/portal/news','portal_site_2009.jpg','南桥片区改造进入扫尾阶段')+v49Photo('/portal/local/1','life2009/market_full.webp','雨后东门菜场')+L('/portal/channel/all','进入新闻中心 »'),'v49-picture')}
${v49Box('实用查询',`<div class="v49-service-icons">${[['/portal/weather','☀','天气'],['/bus/lines','▣','公交'],['/portal/tv','▤','电视'],['/portal/archive','▧','旧刊'],['/archive/catalog','▥','档案'],['/forum/board/rent','⌂','房屋']].map(([r,i,t])=>L(r,`<b>${i}</b>${t}`)).join('')}</div>`,'v49-blue')}
${v49Box('市民社区',v49Links([['/forum/board/chat','沅川茶馆'],['/forum/board/food','吃喝玩乐'],['/forum/board/football','体育天地'],['/forum/board/rent','房屋租售'],['/forum','进入论坛 »']]),'v49-blue')}
${v49Ad('/portal/local/12','市医院门诊一楼','血压咨询','周六上午　免费咨询','health')}
</aside><main>
${v49Box('沅川要闻',`<div class="v49-topnews"><h2>${L('/portal/news','南桥片区改造进入扫尾阶段')}</h2><p>本报讯　南桥花园一期将于年内交付，片区配套工程正在整理。${L('/portal/news','[详细]')}　${L('/portal/edition/1107','[今日头版]')}</p><h4>${L('/portal/local/1','东门菜场东侧入口封闭三天')}</h4>${cityList(CITY_NEWS.slice(1,9),cityNewsRoute)}</div>`,'v49-headlines',L('/portal/channel/all','新闻中心»'))}
<div class="v418-local-focus">${v49Photo('/portal/local/6','life2009/school_track.webp','校园动态 · 秋季运动会（11月6日补图）') }<div><b>街坊生活</b>${cityList(CITY_NEWS.filter(a=>a[1]==='民生').slice(0,3),cityNewsRoute)}</div></div><div class="v49-middle-ad">${v49Ad('/portal/local/15','本周文化活动','地方文献小展','市图书馆阅览室','book')}${v49Ad('/portal/local/5','职工联赛','周日球场见','南桥联队 VS 纺织厂队','sport')}</div>
<div class="v49-channels">${cityCats.map(v49NewsGroup).join('')}</div>
${v49Box('报刊与读者',v49Links([['/portal/edition/1107','今日清样'],['/portal/archive','历史报刊'],['/portal/letters','读者来信'],['/portal/corrections','更正与说明'],['/portal/about','关于本报']]),'v49-blue')}
</main><aside>
${v49Box('站内新闻查询',citySearchForm('portal','新闻标题、正文'),'v49-searchbox')}
${v49Box('本报公告',v49Links([['/portal/notice','报社公告'],['/portal/obituaries','讣告：林秋同志'],['/portal/corrections','更正与说明']]),'v49-orange')}
${v49Ad('/portal/local/2','图书馆便民服务','借阅证换发','下周一开始办理','lib')}
${v49Box('分类信息',`<ul class="v49-classified">${CITY_ADS.map(a=>`<li><b>${a[0]}</b> ${L(a[2],a[1].split('，')[0])}</li>`).join('')}</ul>`,'v49-orange',L('/portal/classifieds','全部»'))}
${v49Box('生活关注',cityList(CITY_NEWS.filter(a=>a[1]==='消费'||a[1]==='民生').slice(3,8),cityNewsRoute),'v49-orange')}
${v49Ad('/forum/topic/16','电脑维修 · 二手配件','电脑门诊','人民路维修店','computer')}
${v49Box('友情链接',v49Links([['/forum','沅川论坛'],['/bus','南桥公交'],['/company','南桥建设集团'],['/archive','城建档案馆'],['/blog','夜班编辑室'],['/search','回响搜索']]),'v49-blue')}
</aside></div>${v49Footer([['/portal/about','关于本报'],['/portal/contact','联系方式'],['/portal/rss','RSS'],['/admin','本站管理']],'沅川晚报网络版　2009年11月7日　版权所有')}</div>`);
PAGES['/company'].render=()=>cityShell('company','首页',`<div class="v49-company-home"><div class="v49-corp-quick">${v49Links([['/company/speech','集团简介'],['/company/projects','工程业绩'],['/company/catalog/2','招标采购'],['/company/catalog/3','人才招聘'],['/company/gallery','员工相册']])}</div><div class="v49-company-grid"><aside>${v49Box('走进南桥',v49Links([['/company/speech','董事长致辞'],['/company/news','集团新闻'],['/company/projects','重点工程'],['/company/delivery','交付资料'],['/company/legacy','项目专题']]),'v49-corp-side')}${v49Box('工程项目',v49Photo('/company/projects','company_project_2009.jpg','南桥花园一期')+L('/company/catalog/1','更多工程项目 »'),'v49-corp-side')}${v49Box('员工天地',v49Photo('/company/gallery','site_workers_2009.jpg','一线项目人员')+L('/company/catalog/4','员工风采 »'),'v49-corp-side')}</aside><main>${v49Box('集团新闻 / NEWS',`<div class="v49-corp-lead"><div>${v49Photo('/company/projects','company_project_2009.jpg','南桥花园一期施工现场')}</div><div><h4>${L('/company/item/1',CITY_COMPANY[0][2])}</h4><p>${CITY_COMPANY[0][3]} ${L('/company/item/1','详细 »')}</p></div></div>${cityList(CITY_COMPANY.filter(a=>a[1]==='集团动态'),cityCompanyRoute)}`,'v49-corp',L('/company/catalog/0','更多 »'))}${v49Box('工程展示 / PROJECTS',cityList(CITY_COMPANY.filter(a=>a[1]==='项目展示'),cityCompanyRoute)+v49Links([['/company/projects','南桥花园一期'],['/company/legacy','项目专题']]),'v49-corp',L('/company/catalog/1','更多 »'))}</main><aside>${v49Box('招标采购',cityList(CITY_COMPANY.filter(a=>a[1]==='招标采购'),cityCompanyRoute)+L('/company/bid','二期招标公告'),'v49-corp-side')}${v49Box('诚聘英才',cityList(CITY_COMPANY.filter(a=>a[1]==='招聘信息'),cityCompanyRoute),'v49-corp-side')}${v49Box('集团文化',`<div class="v49-corp-motto">诚 信<br>质 量<br>责 任</div>${v49Links([['/company/speech','企业理念'],['/company/catalog/4','职工活动'],['/company/statement','集团声明']])}`,'v49-corp-side')}</aside></div>${v49Footer([['/company/speech','集团简介'],['/company/gallery','员工相册'],['/portal','沅川晚报']],'南桥建设集团　NANQIAO CONSTRUCTION GROUP　版权所有')}</div>`);
PAGES['/archive'].render=()=>cityShell('archive','首页',`<div class="v49-archive-home"><div class="v49-gov-strip"><b>档案公开　服务社会</b>${v49Links([['/archive/catalog','开放目录'],['/archive/reading-room','办事须知'],['/archive/map','馆藏地图']])}</div><div class="v49-gov-grid"><aside>${v49Box('馆务公开',v49Links([['/archive/reading-room','阅览制度'],['/archive/map','馆藏分布'],['/archive/catalog','馆藏范围']]),'v49-gov')}${v49Box('查档办事',`<ol class="v49-process"><li>查询档号、题名</li><li>准备有效证件</li><li>到阅览室申请</li></ol>${L('/archive/reading-room','详细办理规定')}`,'v49-gov')}${v49Box('服务时间','周一至周五<br>09:00—16:30<br>原件不外借。','v49-gov')}</aside><main>${v49Box('馆藏介绍',`<div class="v49-gov-lead">${v49Photo('/archive/map','archive_room_2009.jpg','馆藏库房')}<div><h4>城建档案开放利用</h4><p>开放目录可查询档号、题名及年度；具体图纸、竣工材料按阅览规定办理。</p>${L('/archive/catalog','进入开放目录 »')}</div></div>`,'v49-gov')}${v49Box('开放馆藏目录',citySearchForm('archive','档号、题名、年度、类别')+cityArchiveTable(CITY_ARCHIVE.slice(-8).reverse())+L('/archive/catalog','全部馆藏目录 »'),'v49-gov')}</main><aside>${v49Box('公共服务',v49Links([['/archive/reading-room','档案利用须知'],['/archive/catalog','档案目录检索'],['/archive/map','馆藏地图']]),'v49-gold')}${v49Box('馆藏类别',v49Links([['/archive/catalog','城市规划'],['/archive/catalog','市政道路'],['/archive/catalog','公共建筑']]),'v49-gov')}${v49Box('工作站资料',L('/archive/recovered','恢复的非公开资料索引')+'<p>恢复端留存的事故报告、卷宗附件等，请在此处按日期或档号查阅。非原站公开目录。</p>','v49-recovery')}</aside></div>${v49Footer([['/archive/reading-room','阅览须知'],['/archive/catalog','馆藏目录'],['/portal','沅川晚报']],'沅川市城建档案馆　2009年')}</div>`);
// A private scrapbook of hand-drawn web decorations, not documentary photographs.
PAGES['/blog/album']={site:'blog',title:'我的小画夹 - 夜班编辑室',searchable:false,render:()=>`<div class="site site-blog"><div class="blog-wrap">${blogHead()}<main class="blog-main"><article class="blog-post"><h2>小画夹</h2><div class="post-meta">林秋 · 2009-10-21</div><p>翻旧相册的时候挑了几张，平时也没什么好拍的，就当记个日子。</p><div class="v49-scrapbook">${[['cat','猫咪'],['tea','茶杯'],['book','小书签'],['leaf','树叶']].map(([n,t])=>`<figure><img src="assets/period/${n}.svg" alt="${t}"><figcaption>${t}</figcaption></figure>`).join('')}</div><p>${L('/blog','回日志首页')}</p></article></main>${blogSidebar()}</div></div>`};


// V4.23–4.24: the recovered workstation is in 2026, not a live 2009 website.
// The pending obituary is a recovered queue item, not a certified death record.
const HORROR_EVENTS = Object.freeze({
  E01:{route:'/portal/obituaries/preview', title:'明日的讣告', source:'待签队列 · 恢复端', stage:'preview'},
  E02:{route:'/archive/2005-03-11', title:'调阅中断', source:'A-17 · 恢复端', stage:'interrupt'},
  E03:{route:'/blog/post/lastword', title:'不要回复', source:'博客草稿 · 恢复端', stage:'message'},
  E04:{route:'/bus/dispatch', title:'末班车', source:'南桥站调度日志 · 恢复端', stage:'attachment'},
  E05:{route:'/forum/recover?NQ-1107', title:'删除失败', source:'NQ-1107 · 恢复端', stage:'restore'},
  E06:{route:'/last-edition', title:'最后的签名', source:'待签清样 · 恢复端', stage:'sign'}
});
PAGES['/portal/obituaries/preview']={site:'portal',title:'明日讣告 · 待签队列',render:s=>s.ending?`<div class="site site-portal v424-preview-site"><div class="v424-queue"><h2>第八版 · 历史待签队列</h2><p>初始稿件：郑维，拟刊 2026-11-08；死亡日期未填。</p><p>${V447_QUEUE[s.ending]||''}</p><p>${L('/portal/epilogue','查看处理日志')}　${L('/portal','返回晚报')}</p></div></div>`:`<div class="site site-portal v424-preview-site"><div class="v424-recovery-header"><span>沅川晚报 / 恢复工作站</span><b>2026-11-07　23:59</b></div><div class="v424-queue"><div class="v424-queuebar"><b>OBITUARY / UNSIGNED</b><span>第 8 版 · 未签发</span></div><div class="v424-queue-head"><span>自动生成稿件　/　署名为空</span><h2>讣　告</h2><p>拟刊发日期：<strong>2026 年 11 月 8 日</strong></p></div><div class="v424-proof"><figure class="v424-horror-image"><img src="assets/horror/obituary-proof.webp" alt="待签样张上有暗红渗墨痕迹的虚构老人遗像"><figcaption>预览图层 · 恢复端显示异常</figcaption></figure><div class="v424-reduced-copy">[异常图像已隐藏，可在设置中开启惊悚图片。]</div><div class="v424-fields"><dl><dt>姓名</dt><dd>郑维</dd><dt>年龄</dt><dd>71 岁</dd><dt>身份</dt><dd>原《沅川晚报》总编辑</dd><dt>死亡日期</dt><dd class="v424-blank">未填写</dd><dt>签发人</dt><dd class="v424-blank">未填写</dd></dl></div></div><div class="v424-queue-note"><b>恢复端记录</b><p>2009 年 11 月 7 日的末版尚未签发，值班编辑林秋当晚死亡。此稿不在 2009 年网站备份中：恢复时新增，模板编号仍为 08。死亡日期与签发人为空。</p><details class="v447-source" open><summary>附：当日新闻存档</summary><div class="v447-source-body"><small>沅川市融媒体中心 · 2026-11-07 18:20 · 当代网页文字存档</small><h3>老报人座谈会在市图书馆举行</h3><p>今日下午，市图书馆举行地方报刊史座谈会。原《沅川晚报》总编辑郑维到场，向图书馆捐赠旧报合订本，并接受现场采访。他表示，明日上午还将参加地方文献展的开幕活动。</p><small>来源：域名恢复者于当晚 22:10 保存的公开报道（2026 年留存，非原站备份）。</small></div></details></div><div class="v424-queue-links">${L('/portal/obituaries','查看原讣告栏')}　${L('/portal/aftermath','查看网站恢复记录')}　${L('/portal','返回晚报')}</div></div></div>`};
const v424Portal=PAGES['/portal'].render;
PAGES['/portal'].render=s=>v424Portal(s).replace('<div class="v49-portal-home">',`<div class="v49-portal-home"><aside class="v424-restore-strip"><span class="v424-restore-mark">恢复工作站 · 2026-11-07</span><span>${s.ending ? '<b>历史工作副本</b>　待签队列已完成本次处理' : '<b>发现 1 份尚未签发的讣告</b>　原值班编辑林秋于2009年死亡<br>原总编辑郑维今日仍有公开活动记录，讣告却拟于明日刊发'}</span>${L('/portal/obituaries/preview',s.ending?'查看历史队列 »':'打开待签预览 »')}</aside>`);
const v424Obits=PAGES['/portal/obituaries'].render;
PAGES['/portal/obituaries'].render=s=>v424Obits(s).replace('明日讣告（待签）：郑维，男，71 岁，原《沅川晚报》总编辑。',`<b>2026 恢复端附记（非原站内容）</b><br>明日讣告（待签）：郑维，男，71 岁，原《沅川晚报》总编辑。<br>${L('/portal/obituaries/preview','查看恢复端待签预览')}`);
const v424PortalSearch=CITY_PUBLIC_SEARCH.portal;
CITY_PUBLIC_SEARCH.portal=r=>r!=='/portal/obituaries/preview'&&v424PortalSearch(r);

// V4.47: the unsigned obituary is a recovery artifact; branch resolution is separate from public news.
const V447_QUEUE=Object.freeze({truth:'郑维条目已撤下，未刊发；08 号模板无后续待签任务。最后一条修改记录没有署名。',witness:'郑维条目已撤下，未刊发；08 号队列已关闭。末次签发记录的历史编辑栏显示林秋。',complicity:'郑维条目已被替换，未刊发。08 号队列新增待签条目：本次值班编辑（你），拟刊 2026-11-09，死亡日期空白。',silence:'郑维条目未刊发，仍留在本地缓存；站点已下线，任务没有执行。'});
const v447EpilogueEdition=HIDDEN['/portal/epilogue/edition'].render;
HIDDEN['/portal/epilogue/edition'].render=s=>v447EpilogueEdition(s).replace('<p class="release-meta">操作已完成，历史清样仅供复核。</p>',`<section class="v447-source"><b>本地待签队列 · 08（非公开稿件）</b><div class="v447-source-body"><p>${V447_QUEUE[s.ending]||''}</p><small>本记录不构成任何人物的死亡证明。</small></div></section><p class="release-meta">操作已完成，历史清样仅供复核。</p>`);
