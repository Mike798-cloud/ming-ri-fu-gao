






(() => {
  'use strict';

  const SAVE_KEY = 'mingri-obituary-save-v2';
  const DEFAULT_SETTINGS = { volume: 0.6, crt: false, motion: true, font: 'normal', muted: false, horrorImages: false, horrorConfigured: false, horrorMotion: true };

  const state = {
    info: [],
    sources: {},
    notes: [],
    searches: {},
    audit: {},
    timeline: [],
    customEvents: [],
    pageCopies: {},
    pageCopyLengths: {},
    compareNote: '',
    compareRefs: ['',''],
    relations: [],
    flags: {},
    ending: null,
    release: null,
    settings: { ...DEFAULT_SETTINGS },
    route: '/portal',
    visited: ['portal'],
    seenRoutes: [],
    tabs: [],
    activeTabId: null
  };

  let audioCtx = null;
  let masterGain = null;
  let ambientStarted = false;
  let muted = false;
  let schedTimer = null;
  let nextNoteTime = 0;
  let step = 0;
  let barCount = 0;
  let padLP = null;
  let currentRendered = null;
  let sortOrder = [];
  let sortItems = [];
  let lastFocused = null;
  let skipSaveOnUnload = false;
  let storageFailed = false;
  let screenGeneration = 0;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const has = (id) => state.info.includes(id);
  let tabSerial = 0;

  function routeSite(route) {
    const r = normalizeRoute(route);
    const page = PAGES[r] || HIDDEN[r];
    if (page && ['portal', 'forum', 'blog', 'bus', 'company', 'archive'].includes(page.site)) return page.site;
    if (page && ['admin', 'last'].includes(page.site)) return 'portal';
    if (r.startsWith('/forum')) return 'forum';
    if (r.startsWith('/blog')) return 'blog';
    if (r.startsWith('/bus')) return 'bus';
    if (r.startsWith('/company')) return 'company';
    if (r.startsWith('/archive')) return 'archive';
    return 'portal';
  }

  function routeTitle(route) {
    const page = PAGES[route] || HIDDEN[route];
    return page ? String(page.title).split(' - ')[0] : '未找到页面';
  }

  function createTab(route = '/portal') {
    const r = normalizeRoute(route);
    return {
      id: 'tab-' + Date.now().toString(36) + '-' + (++tabSerial),
      site: routeSite(r), route: r, title: routeTitle(r),
      history: [r], historyIndex: 0, scroll: {}
    };
  }

  function activeTab() {
    return state.tabs.find(t => t.id === state.activeTabId) || state.tabs[0] || null;
  }

  function ensureTabs() {
    if (!state.tabs.length) {
      const tab = createTab(state.route || '/portal');
      state.tabs = [tab];
      state.activeTabId = tab.id;
    }
    if (!activeTab()) state.activeTabId = state.tabs[0].id;
    const tab = activeTab();
    if (tab) state.route = tab.route;
  }

  function rememberScroll() {
    if (!currentRendered) return;
    const tab = activeTab();
    const viewport = $('#viewport');
    if (tab && viewport && state.route) tab.scroll[state.route] = viewport.scrollTop;
  }

  function restoreTabs(rawTabs, activeId, fallbackRoute) {
    const ids = new Set();
    const sites = new Set();
    const restored = [];
    (Array.isArray(rawTabs) ? rawTabs : []).slice(0, 6).forEach(raw => {
      if (!raw || typeof raw !== 'object') return;
      const r = normalizeRoute(raw.route || '/portal');
      const site = routeSite(r);
      if (sites.has(site)) return;
      let id = typeof raw.id === 'string' && raw.id ? raw.id : 'tab-restored-' + (++tabSerial);
      if (ids.has(id)) id += '-' + (++tabSerial);
      let history = Array.isArray(raw.history) ? raw.history.filter(x => typeof x === 'string').slice(-60).map(normalizeRoute) : [];
      if (!history.length) history = [r];
      if (!history.includes(r)) history.push(r);
      const scroll = {};
      if (raw.scroll && typeof raw.scroll === 'object') {
        Object.keys(raw.scroll).forEach(k => {
          const n = Number(raw.scroll[k]);
          if (Number.isFinite(n) && n >= 0) scroll[normalizeRoute(k)] = n;
        });
      }
      const savedIndex = Number(raw.historyIndex);
      restored.push({
        id, site, route: r, title: routeTitle(r), history,
        historyIndex: Number.isFinite(savedIndex) ? Math.max(0, Math.min(savedIndex, history.length - 1)) : history.length - 1,
        scroll
      });
      restored[restored.length - 1].route = history[restored[restored.length - 1].historyIndex];
      restored[restored.length - 1].site = routeSite(restored[restored.length - 1].route);
      ids.add(id); sites.add(site);
    });
    state.tabs = restored;
    state.activeTabId = restored.some(t => t.id === activeId) ? activeId : (restored[0] && restored[0].id);
    if (!state.tabs.length && fallbackRoute) {
      const tab = createTab(fallbackRoute);
      state.tabs = [tab]; state.activeTabId = tab.id;
    }
    ensureTabs();
  }

   
  function load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) { ensureTabs(); return false; }
      const d = JSON.parse(raw);
      if (!d || typeof d !== 'object' || Array.isArray(d)) { ensureTabs(); return false; }
      if (Array.isArray(d.info)) state.info = [...new Set(d.info.filter(id => typeof id === 'string' && Object.hasOwn(INFO_LABELS,id)))];
      if (d.sources && typeof d.sources === 'object') {
        Object.keys(d.sources).forEach(id => {
          if (!INFO_LABELS[id] || !Array.isArray(d.sources[id])) return;
          state.sources[id] = d.sources[id].filter(x => x && typeof x.route === 'string').slice(0, 12).map(x => ({
            route: normalizeRoute(x.route), title: String(x.title || routeTitle(x.route))
          }));
        });
      }
      if (d.flags && typeof d.flags === 'object' && !Array.isArray(d.flags)) state.flags = {...d.flags};
      if (!['editor','maintenance'].includes(state.flags.cmsRole)) delete state.flags.cmsRole;
      // Migrate legacy saves; the old bus home is now the dedicated route-17 page.
      for (const id of ['date_real','bus_time']) if (state.sources[id]) state.sources[id].forEach(x=>{if(x.route==='/bus') x.route='/bus/line/17';});
      if(state.sources.red_umbrella)state.sources.red_umbrella.forEach(x=>{if(x.route==='/company/gallery/2005'&&x.title==='2005 年工地合影')x.title=INFO_SOURCES.red_umbrella[1];});
      if (Array.isArray(d.notes)) state.notes=d.notes.filter(n=>n&&typeof n.text==='string'&&typeof n.route==='string').slice(0,150).map(n=>({text:n.text.slice(0,1200),route:normalizeRoute(n.route),kind:['待核','事实','推测','传言'].includes(n.kind)?n.kind:'待核',comment:String(n.comment||'').slice(0,600)}));
      if(d.searches && typeof d.searches==='object' && !Array.isArray(d.searches)) for(const [route,query] of Object.entries(d.searches).slice(0,80)){if(PAGES[route] && typeof query==='string')state.searches[route]=query.slice(0,120);}
      // Restore V4.7 working papers; preserve V4.4 notes and judgments without inventing read sources.
      if(d.audit&&typeof d.audit==='object'&&!Array.isArray(d.audit))for(const item of REVIEW_PROMPTS){
        const x=d.audit[item.id];if(!x||typeof x!=='object')continue;
        const refs=Array.isArray(x.refs)?x.refs.slice(0,3).map(id=>materialById(id)?id:''):(Array.isArray(state.sources[x.source])?state.sources[x.source]:[]).map(source=>REVIEW_MATERIALS.find(m=>m[1]===source.route)?.[0]).filter(Boolean).slice(0,3);
        state.audit[item.id]={verdict:['publish','uncertain','reject'].includes(x.verdict)?x.verdict:'',refs,note:String(x.note||'').slice(0,500)};
      }
      if(Array.isArray(d.customEvents))state.customEvents=d.customEvents.filter(e=>e&&typeof e.id==='string'&&/^own-[a-z0-9-]+$/.test(e.id)&&typeof e.title==='string'&&validOwnDate(e.date)&&typeof e.route==='string'&&['event','record','claim'].includes(e.basis)).slice(0,60).map(e=>({id:e.id,title:e.title.slice(0,100),date:e.date,route:normalizeRoute(e.route),basis:e.basis,note:String(e.note||'').slice(0,300)})).filter((e,i,arr)=>arr.findIndex(x=>x.id===e.id)===i);
      if(Array.isArray(d.timeline))state.timeline=[...new Set(d.timeline.filter(id=>REVIEW_EVENTS.some(e=>e.id===id)))];
      state.compareNote=typeof d.compareNote==='string'?d.compareNote.slice(0,600):'';
      if(Array.isArray(d.compareRefs))state.compareRefs=[0,1].map(i=>typeof d.compareRefs[i]==='string'?d.compareRefs[i]:'');
      if(Array.isArray(d.relations))state.relations=d.relations.filter(r=>r&&typeof r.left==='string'&&typeof r.right==='string'&&typeof r.route==='string').slice(0,60).map(r=>({left:r.left.slice(0,80),right:r.right.slice(0,80),kind:RELATION_KINDS.includes(r.kind)?r.kind:'待核关系',route:normalizeRoute(r.route),note:String(r.note||'').slice(0,400)}));
      if (!state.flags.cmsRole && state.info.includes('original') && !state.flags.honeypot) state.flags.cmsRole='editor';
      if (['truth','witness','complicity','silence'].includes(d.ending)) { state.ending = d.ending; state.release = d.release && d.release.key===d.ending ? d.release : {...buildRelease(d.ending),attachments:[],legacy:true}; }
      if (d.settings && typeof d.settings==='object') {state.settings={...DEFAULT_SETTINGS,...d.settings};state.settings.volume=Number.isFinite(Number(state.settings.volume))?Math.min(1,Math.max(0,Number(state.settings.volume))):0.6;state.settings.font=state.settings.font==='large'?'large':'normal';state.settings.muted=state.settings.muted===true;state.settings.crt=state.settings.crt===true;state.settings.motion=state.settings.motion!==false;state.settings.horrorImages=state.settings.horrorImages===true;state.settings.horrorConfigured=state.settings.horrorConfigured===true;state.settings.horrorMotion=state.settings.horrorMotion!==false;}
      if (d.route) state.route = normalizeRoute(d.route);
      if (Array.isArray(d.visited)) state.visited = [...new Set(['portal',...d.visited.filter(x=>typeof x==='string'&&['portal','forum','blog','bus','company','archive','admin','last'].includes(x))])];
      if (Array.isArray(d.seenRoutes)) state.seenRoutes = d.seenRoutes.filter(x => typeof x === 'string').map(normalizeRoute).slice(-1000);
      if(d.pageCopies&&typeof d.pageCopies==='object'&&!Array.isArray(d.pageCopies))for(const [r,t] of Object.entries(d.pageCopies).slice(-1000)){if(isReadPage(r)&&typeof t==='string'){state.pageCopies[r]=t.slice(0,24000);const n=d.pageCopyLengths?.[r];state.pageCopyLengths[r]=Number.isSafeInteger(n)&&n>=t.length?n:(t.length>=6000?null:t.length);}}
      state.customEvents=state.customEvents.filter(e=>isReadPage(e.route));
      state.compareRefs=state.compareRefs.map(id=>{const m=materialById(id);const r=m?m[1]:id;return isReadPage(r)?r:'';});
      restoreTabs(d.tabs, d.activeTabId, state.route || '/portal');
      return true;
    } catch (e) { storageFailed = true; ensureTabs(); return false; }
  }

  function save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        info: state.info, sources: state.sources, notes: state.notes, searches: state.searches, audit: state.audit, timeline: state.timeline, customEvents:state.customEvents,pageCopies:state.pageCopies,pageCopyLengths:state.pageCopyLengths, compareNote: state.compareNote, compareRefs: state.compareRefs, relations: state.relations, flags: state.flags,
        ending: state.ending, release: state.release, settings: state.settings, route: state.route,
        visited: state.visited, seenRoutes: state.seenRoutes, tabs: state.tabs, activeTabId: state.activeTabId
      }));
      storageFailed = false;
    } catch (e) { storageFailed = true; }
    const warn=$('#save-warning');if(warn)warn.hidden=!storageFailed;
  }

  function clearSaveAndReload() {
    skipSaveOnUnload = true;
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {   }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    location.reload();
  }

  function hasSave() {
    return state.info.length > 0 || state.notes.length > 0 || Object.keys(state.audit).length > 0 || state.timeline.length > 0 || !!state.compareNote || state.relations.length > 0 || state.seenRoutes.length > 0 || !!state.ending || state.visited.length > 1 ||
      state.tabs.length > 1 || state.tabs.some(t => t.route !== '/portal' || t.history.length > 1);
  }

   
   
   
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const TEMPO = 60;
  const SPB = 60 / TEMPO;
  const S16 = SPB / 4;
  const CHORDS = [
    { pad: [57, 60, 64], bass: 45 },  
    { pad: [53, 57, 60], bass: 41 },  
    { pad: [60, 64, 67], bass: 48 },  
    { pad: [55, 59, 62], bass: 43 },  
  ];
  const MELODY = [
    [[0, 69], [6, 72], [10, 76]],
    [[0, 76], [6, 72], [10, 69], [14, 67]],
    [[0, 69], [8, 72], [12, 76]],
    [[0, 67], [6, 69], [10, 72], [14, 69]],
  ];

  function initAudio() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = muted ? 0 : state.settings.volume;
    masterGain.connect(audioCtx.destination);
    startAmbient();
  }

  function makeBus(gainValue) {
    const g = audioCtx.createGain();
    g.gain.value = gainValue;
    g.connect(masterGain);
    return g;
  }

  function startAmbient() {
    if (!audioCtx || ambientStarted) return;
    ambientStarted = true;
    const now = audioCtx.currentTime;

     
    const droneBus = makeBus(0.05);
    [45, 52].forEach((m) => {
      const o = audioCtx.createOscillator();
      o.type = 'sine'; o.frequency.value = mtof(m);
      o.connect(droneBus); o.start(now);
    });

     
    const noiseBus = makeBus(0.0);
    const len = audioCtx.sampleRate * 4;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
    const src = audioCtx.createBufferSource();
    src.buffer = buf; src.loop = true;
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 380;
    const ng = audioCtx.createGain(); ng.gain.value = 0.5;
    const lfo = audioCtx.createOscillator(); lfo.frequency.value = 0.07;
    const lfoG = audioCtx.createGain(); lfoG.gain.value = 0.25;
    lfo.connect(lfoG).connect(ng.gain);
    src.connect(lp).connect(ng).connect(noiseBus);
    src.start(now); lfo.start(now);
    noiseBus.gain.setValueAtTime(0.0001, now);
    noiseBus.gain.linearRampToValueAtTime(0.06, now + 2.5);

     
    const padBus = audioCtx.createGain(); padBus.gain.value = 0.5;
    padLP = audioCtx.createBiquadFilter();
    padLP.type = 'lowpass'; padLP.frequency.value = 900; padLP.Q.value = 0.6;
    const padLFO = audioCtx.createOscillator(); padLFO.frequency.value = 0.05;
    const padLFOG = audioCtx.createGain(); padLFOG.gain.value = 350;
    padLFO.connect(padLFOG).connect(padLP.frequency);
    padLP.connect(padBus).connect(masterGain);
    padLFO.start(now);

     
    barCount = 0; step = 0;
    nextNoteTime = now + 0.15;
    schedTimer = setInterval(scheduler, 25);
  }

  function scheduler() {
    if (!audioCtx) return;
    while (nextNoteTime < audioCtx.currentTime + 0.18) {
      const bar = Math.floor(step / 16) % 4;
      const s = step % 16;
      scheduleStep(bar, s, nextNoteTime);
      if (s === 0) barCount++;
      nextNoteTime += S16;
      step++;
    }
  }

  function scheduleStep(bar, s, time) {
    const chord = CHORDS[bar];
    if (s === 0) {
      chord.pad.forEach((m) => playPad(m, time, SPB * 4.3));
      playBass(chord.bass, time, SPB * 3.8);
      if (barCount % 8 === 0) playShimmer(time);
    }
    const events = MELODY[bar] || [];
    for (const ev of events) {
      if (ev[0] === s) playBell(ev[1], time);
    }
  }

  function playPad(midi, time, dur) {
    [0, 4].forEach((detune) => {
      const o = audioCtx.createOscillator();
      o.type = detune ? 'sawtooth' : 'sine';
      o.frequency.value = mtof(midi);
      o.detune.value = detune;
      const g = audioCtx.createGain();
      const peak = detune ? 0.018 : 0.03;
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(peak, time + 0.7);
      g.gain.setValueAtTime(peak, time + dur - 0.8);
      g.gain.linearRampToValueAtTime(0.0001, time + dur);
      o.connect(g).connect(padLP || masterGain);
      o.start(time); o.stop(time + dur + 0.1);
    });
  }

  function playBass(midi, time, dur) {
    const g = audioCtx.createGain(); g.connect(masterGain);
    [0, -12].forEach((oct) => {
      const o = audioCtx.createOscillator();
      o.type = oct === -12 ? 'sine' : 'triangle';
      o.frequency.value = mtof(midi + oct);
      const og = audioCtx.createGain();
      og.gain.setValueAtTime(0.0001, time);
      og.gain.linearRampToValueAtTime(oct === -12 ? 0.06 : 0.025, time + 0.06);
      og.gain.linearRampToValueAtTime(0.0001, time + dur);
      o.connect(og).connect(g);
      o.start(time); o.stop(time + dur + 0.05);
    });
  }

  function playBell(midi, time) {
    const hp = audioCtx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 480;
    const g = audioCtx.createGain(); g.connect(hp).connect(masterGain);
    [0, 12].forEach((oct, i) => {
      const o = audioCtx.createOscillator();
      o.type = i ? 'sine' : 'triangle';
      o.frequency.value = mtof(midi + oct);
      const og = audioCtx.createGain();
      const peak = i ? 0.012 : 0.045;
      og.gain.setValueAtTime(0.0001, time);
      og.gain.linearRampToValueAtTime(peak, time + 0.01);
      og.gain.exponentialRampToValueAtTime(0.0001, time + 2.4);
      o.connect(og).connect(g);
      o.start(time); o.stop(time + 2.6);
    });
  }

  function playShimmer(time) {
    [76, 79, 83].forEach((m, i) => {
      const o = audioCtx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(m);
      const g = audioCtx.createGain();
      const t = time + i * 0.4;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.02, t + 0.8);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.5);
      o.connect(g).connect(masterGain);
      o.start(t); o.stop(t + 3.7);
    });
  }

  function sfx(type) {
    if (!audioCtx || muted) return;
    const now = audioCtx.currentTime;
    if (type === 'click') {
      const g = audioCtx.createGain(); g.connect(masterGain);
      const bp = audioCtx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 1.2;
      const len = audioCtx.sampleRate * 0.05;
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const s = audioCtx.createBufferSource(); s.buffer = buf;
      g.gain.value = 0.05;
      s.connect(bp).connect(g); s.start(now);
      const o = audioCtx.createOscillator(); o.type = 'sine'; o.frequency.value = 880;
      const og = audioCtx.createGain();
      og.gain.setValueAtTime(0.015, now);
      og.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      o.connect(og).connect(masterGain); o.start(now); o.stop(now + 0.05);
    } else if (type === 'reveal') {
      [69, 72, 76, 81].forEach((m, i) => {
        const o = audioCtx.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(m);
        const g = audioCtx.createGain();
        const t = now + i * 0.07;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.035, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
        o.connect(g).connect(masterGain); o.start(t); o.stop(t + 0.55);
      });
    } else if (type === 'error') {
      const g = audioCtx.createGain(); g.connect(masterGain);
      [180, 140].forEach((f, i) => {
        const o = audioCtx.createOscillator();
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.04, now + i * 0.11);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.12);
        o.connect(g); o.start(now + i * 0.11); o.stop(now + i * 0.11 + 0.13);
      });
    } else if (type === 'stamp') {
      const g = audioCtx.createGain(); g.connect(masterGain);
      const o = audioCtx.createOscillator();
      o.type = 'sine'; o.frequency.value = 90;
      g.gain.setValueAtTime(0.12, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      o.connect(g); o.start(now); o.stop(now + 0.24);
      const len = audioCtx.sampleRate * 0.12;
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const s = audioCtx.createBufferSource(); s.buffer = buf;
      const bp = audioCtx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500;
      const sg = audioCtx.createGain(); sg.gain.value = 0.06;
      s.connect(bp).connect(sg).connect(masterGain); s.start(now);
    } else if (type === 'print') {
      const g = audioCtx.createGain(); g.connect(masterGain);
      const len = audioCtx.sampleRate * 0.5;
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const s = audioCtx.createBufferSource(); s.buffer = buf;
      const bp = audioCtx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900;
      g.gain.value = 0.09;
      s.connect(bp).connect(g); s.start(now);
    } else if (type === 'ending') {
      const g = audioCtx.createGain(); g.connect(masterGain);
      [45, 52, 57, 60, 64].forEach((m) => {
        const o = audioCtx.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(m);
        const og = audioCtx.createGain();
        og.gain.setValueAtTime(0.0001, now);
        og.gain.linearRampToValueAtTime(0.04, now + 1.2);
        og.gain.linearRampToValueAtTime(0.0001, now + 5);
        o.connect(og).connect(g); o.start(now); o.stop(now + 5.2);
      });
    }
  }

  function setMuted(v) {
    muted = !!v; state.settings.muted=muted;
    if (masterGain) masterGain.gain.value = muted ? 0 : state.settings.volume;
    const b = $('#btn-mute');
    if (b) {
      const glyph=$('.tb-sound-glyph',b);
      if(glyph)glyph.textContent=muted?'×':'♪';else b.textContent=muted?'×':'♪';
      const label=$('.browser-tool-label',b);if(label)label.textContent=muted?'声音：关闭':'声音：开启';
      b.title = muted ? '取消静音' : '静音';
      b.setAttribute('aria-label',b.title);
      b.setAttribute('aria-pressed',String(muted));
    }
  }

   
  const PUBLIC_MAP = {
    'huixiang-search.cn': {'/':'/search','/search':'/search'},
    'yuancheng-evening.com': {
      '/': '/portal', '/news/1107': '/portal/news', '/news/1106': '/portal/news/2',
      '/feature/three-foggy-nights': '/portal/news/3',
      '/classifieds': '/portal/classifieds', '/obituaries': '/portal/obituaries',
      '/weather': '/portal/weather', '/weather?t=2340': '/weather?t=2340',
      '/tv': '/portal/tv', '/letters': '/portal/letters', '/corrections': '/portal/corrections',
      '/contact': '/portal/contact', '/archive/2005-03-11': '/portal/archive', '/archive/2005-03-12': '/portal/archive',
      '/notice': '/portal/notice', '/feature/17': '/portal/feature/17', '/column/oldtown': '/portal/oldtown',
      '/internal/meeting-1107': '/portal/meeting', '/letters/2009-11-05': '/portal/letters/zhaomin',
      '/news/1108': '/portal/news/4', '/obituaries/linqiu': '/portal/obituaries/linqiu',
      '/aftermath': '/portal/aftermath', '/feature/17/2': '/portal/feature/17/2',
      '/feature/17/page-2': '/portal/feature/17/2', '/admin/honeypot': '/admin/honeypot', '/admin/pending':'/admin/pending',
      '/letters/2009-11-10': '/portal/letters/teacher', '/letters/anonymous': '/portal/letters/worker',
      '/about': '/portal/about', '/rss.xml': '/portal/rss', '/search': '/search',
      '/admin': '/admin', '/last-edition': '/last-edition', '/404': '/404'
    },
    'bbs.yuancheng.cn': {
      '/': '/forum', '/board/demolition': '/forum/board/demolition',
      '/board/rent': '/forum/board/rent', '/board/football': '/forum/board/football',
      '/thread/1722': '/forum/thread/1', '/thread/NQ-1107': '/forum/thread/1', '/thread/1723': '/forum/thread/2',
      '/thread/1724': '/forum/thread/3', '/thread/1725': '/forum/thread/4',
      '/thread/1726': '/forum/thread/5', '/thread/1727': '/forum/thread/6',
      '/thread/1728': '/forum/thread/7',
      '/recover': '/forum/recover', '/recover?NQ-1107': '/forum/recover?NQ-1107',
      '/recover?NQ-1108': '/forum/recover?NQ-1108', '/user/zhaomin': '/forum/user/zhaomin'
    },
    'blog.yuancheng.cn': {
      '/': '/blog', '/linqiu': '/blog', '/linqiu/redpork': '/blog/post/redpork',
      '/linqiu/typesetting': '/blog/post/typesetting', '/linqiu/nightshift': '/blog/post/nightshift',
      '/linqiu/film': '/blog/post/film', '/linqiu/cabbage': '/blog/post/recipe-cabbage',
      '/linqiu/books': '/blog/post/booklist', '/linqiu/lastword': '/blog/post/lastword',
      '/linqiu/guestbook': '/blog/guestbook',
      '/linqiu/mother': '/blog/post/mother', '/linqiu/typo': '/blog/post/typo',
      '/linqiu/notebook': '/blog/post/notebook', '/linqiu/march': '/blog/post/march',
      '/linqiu/0311': '/blog/post/0311'
    },
    'nanqiao-bus.com': {
      '/': '/bus', '/line17': '/bus/line/17', '/lost': '/bus/lost', '/notice': '/bus/driver-notice',
      '/complaint': '/bus/complaint', '/line17/map': '/bus/route', '/fare': '/bus/fare',
      '/dispatch': '/bus/dispatch', '/interview': '/bus/driver-interview', '/lost/ledger': '/bus/lost-ledger',
      '/notice/2005-03-11': '/bus/notice-2005'
    },
    'nanqiao-construction.com': {
      '/': '/company', '/projects': '/company/projects', '/projects/building-3': '/company/projects/3',
      '/gallery': '/company/gallery', '/news': '/company/news', '/tender': '/company/bid',
      '/chairman': '/company/speech', '/staff': '/company/staff',
      '/statement': '/company/statement', '/safety': '/company/safety', '/brochure': '/company/brochure',
      '/projects/building-3/log': '/company/pour-log', '/memo': '/company/internal-memo',
      '/gallery/2005': '/company/gallery/2005', '/delivery': '/company/delivery'
    },
    'archive.yuancheng.gov.cn': {
      '/': '/archive', '/missing': '/archive/missing', '/case/B-09': '/archive/case-closed',
      '/case/B-09/appendix-2': '/archive/case-detail',
      '/map': '/archive/map', '/reading-room': '/archive/reading-room',
      '/cache/2005-03-11': '/archive/2005-03-11', '/cache/2005-03-18': '/archive/2005-03-18',
      '/doc/A-17': '/archive/doc/A-17',
      '/case/B-10': '/archive/personnel', '/case/B-11': '/archive/zhaoguoxiang',
      '/doc/A-17-full': '/archive/report-full',
      '/case/B-09/appendix-2': '/archive/interview-full', '/case/B-09/appendix-3': '/archive/interview-full', '/case/B-09/ledger': '/archive/ledger-b09',
      '/dossier/2005-03': '/archive/dossier-2005', '/audio/printing-room': '/archive/audio-transcript',
      '/evidence': '/archive/evidence-list', '/timeline': '/archive/case-timeline'
    }
  };

  function normalizeRoute(input) {
    let r = String(input || '').trim();
    if (!r) return '/404';
    r = r.replace(/^https?:\/\//i, '');
    const hp = r.match(/^([^/]+)(\/.*)?$/);
    if (hp) {
      const host = hp[1].toLowerCase().replace(/^www\./i, '');
      const table = PUBLIC_MAP[host];
      if (table) {
        let p = hp[2] || '/';
        if (p.length > 1) p = p.replace(/\/+$/, '');
        if (table[p]) return table[p];
        if(host==='yuancheng-evening.com'&&p.startsWith('/admin/')&&HIDDEN[p])return p;
        const prefix={'yuancheng-evening.com':'/portal','nanqiao-bus.com':'/bus','nanqiao-construction.com':'/company','archive.yuancheng.gov.cn':'/archive','bbs.yuancheng.cn':'/forum'}[host];
        if(prefix && (PAGES[prefix+p]||HIDDEN[prefix+p]))return prefix+p;
        if(PAGES[p] && PAGES[p].site===({ 'yuancheng-evening.com':'portal','nanqiao-bus.com':'bus','nanqiao-construction.com':'company','archive.yuancheng.gov.cn':'archive','bbs.yuancheng.cn':'forum'}[host]))return p;
        if (host === 'bbs.yuancheng.cn' && PAGES['/forum'+p]) return '/forum'+p;
        if (host === 'blog.yuancheng.cn' && p.startsWith('/linqiu/')) {
          const suffix=p.slice(8);
          const candidate='/blog/'+suffix;
          if (PAGES[candidate] || HIDDEN[candidate]) return candidate;
        }
      }
    }
    r = r.replace(/^www\./i, '');
    if (/^yuancheng-evening\.com/i.test(r)) {
      r = r.replace(/^yuancheng-evening\.com/i, '');
    } else if (/^bbs\.yuancheng\.cn/i.test(r)) {
      r = r.replace(/^bbs\.yuancheng\.cn/i, '/forum');
    } else if (/^blog\.yuancheng\.cn/i.test(r)) {
      r = r.replace(/^blog\.yuancheng\.cn/i, '/blog');
    } else if (/^www\.nanqiao-bus\.com/i.test(r)) {
      r = r.replace(/^www\.nanqiao-bus\.com/i, '/bus');
    } else if (/^www\.nanqiao-construction\.com/i.test(r)) {
      r = r.replace(/^www\.nanqiao-construction\.com/i, '/company');
    } else if (/^archive\.yuancheng\.gov\.cn/i.test(r)) {
      r = r.replace(/^archive\.yuancheng\.gov\.cn/i, '/archive');
    }
    if (!r.startsWith('/')) r = '/' + r;
    if (r === '' || r === '/') r = '/portal';
    if (/^NQ-\d{4}$/i.test(r.replace(/^\//, ''))) r = '/forum/recover?' + r.replace(/^\//, '').toUpperCase();
    if (r.startsWith('/forum/') && r.includes('recover') && !r.includes('?')) {
      const id = r.split('/').pop();
      if (id && id !== 'recover') r = '/forum/recover?' + id;
    }
    if (r.startsWith('/archive/') && /^\/archive\/\d{4}-\d{2}-\d{2}/.test(r)) {
      r = r.replace(/^\/archive\/(\d{4}-\d{2}-\d{2}).*/, '/archive/$1');
    }
    return r;
  }

  function fakeUrl(route) {
    const map = {
      '/search': 'www.huixiang-search.cn',
      '/portal': 'www.yuancheng-evening.com',
      '/portal/news': 'www.yuancheng-evening.com/news/1107',
      '/portal/news/2': 'www.yuancheng-evening.com/news/1106',
      '/portal/news/3': 'www.yuancheng-evening.com/feature/three-foggy-nights',
      '/portal/classifieds': 'www.yuancheng-evening.com/classifieds',
      '/portal/obituaries': 'www.yuancheng-evening.com/obituaries',
      '/portal/weather': 'www.yuancheng-evening.com/weather',
      '/portal/tv': 'www.yuancheng-evening.com/tv',
      '/portal/letters': 'www.yuancheng-evening.com/letters',
      '/portal/corrections': 'www.yuancheng-evening.com/corrections',
      '/portal/contact': 'www.yuancheng-evening.com/contact',
      '/portal/archive': 'www.yuancheng-evening.com/archive/2005-03-12',
      '/portal/about': 'www.yuancheng-evening.com/about',
      '/portal/rss': 'www.yuancheng-evening.com/rss.xml',
      '/portal/notice': 'www.yuancheng-evening.com/notice',
      '/portal/feature/17': 'www.yuancheng-evening.com/feature/17',
      '/portal/oldtown': 'www.yuancheng-evening.com/column/oldtown',
      '/portal/meeting': 'www.yuancheng-evening.com/internal/meeting-1107',
      '/portal/letters/zhaomin': 'www.yuancheng-evening.com/letters/2009-11-05',
      '/portal/news/4': 'www.yuancheng-evening.com/news/1108',
      '/portal/obituaries/linqiu': 'www.yuancheng-evening.com/obituaries/linqiu',
      '/portal/aftermath': 'www.yuancheng-evening.com/aftermath',
      '/portal/feature/17/2': 'www.yuancheng-evening.com/feature/17/page-2',
      '/portal/letters/teacher': 'www.yuancheng-evening.com/letters/2009-11-10',
      '/portal/letters/worker': 'www.yuancheng-evening.com/letters/anonymous',
      '/forum': 'bbs.yuancheng.cn',
      '/forum/board/demolition': 'bbs.yuancheng.cn/board/demolition',
      '/forum/board/rent': 'bbs.yuancheng.cn/board/rent',
      '/forum/board/football': 'bbs.yuancheng.cn/board/football',
      '/forum/thread/1': 'bbs.yuancheng.cn/thread/1722',
      '/forum/thread/2': 'bbs.yuancheng.cn/thread/1723',
      '/forum/thread/3': 'bbs.yuancheng.cn/thread/1724',
      '/forum/thread/4': 'bbs.yuancheng.cn/thread/1725',
      '/forum/thread/5': 'bbs.yuancheng.cn/thread/1726',
      '/forum/thread/6': 'bbs.yuancheng.cn/thread/1727',
      '/forum/thread/7': 'bbs.yuancheng.cn/thread/1728',
      '/forum/recover': 'bbs.yuancheng.cn/recover',
      '/blog': 'blog.yuancheng.cn/linqiu',
      '/blog/post/redpork': 'blog.yuancheng.cn/linqiu/redpork',
      '/blog/post/typesetting': 'blog.yuancheng.cn/linqiu/typesetting',
      '/blog/post/nightshift': 'blog.yuancheng.cn/linqiu/nightshift',
      '/blog/post/film': 'blog.yuancheng.cn/linqiu/film',
      '/blog/post/recipe-cabbage': 'blog.yuancheng.cn/linqiu/cabbage',
      '/blog/post/booklist': 'blog.yuancheng.cn/linqiu/books',
      '/blog/post/lastword': 'blog.yuancheng.cn/linqiu/lastword',
      '/blog/post/mother': 'blog.yuancheng.cn/linqiu/mother',
      '/blog/post/typo': 'blog.yuancheng.cn/linqiu/typo',
      '/blog/post/notebook': 'blog.yuancheng.cn/linqiu/notebook',
      '/blog/post/march': 'blog.yuancheng.cn/linqiu/march',
      '/blog/post/0311': 'blog.yuancheng.cn/linqiu/0311',
      '/blog/guestbook': 'blog.yuancheng.cn/linqiu/guestbook',
      '/bus': 'www.nanqiao-bus.com',
      '/bus/line/17': 'www.nanqiao-bus.com/line17',
      '/bus/lost': 'www.nanqiao-bus.com/lost',
      '/bus/driver-notice': 'www.nanqiao-bus.com/notice',
      '/bus/complaint': 'www.nanqiao-bus.com/complaint',
      '/bus/route': 'www.nanqiao-bus.com/line17/map',
      '/bus/fare': 'www.nanqiao-bus.com/fare',
      '/bus/dispatch': 'www.nanqiao-bus.com/dispatch',
      '/bus/driver-interview': 'www.nanqiao-bus.com/interview',
      '/bus/lost-ledger': 'www.nanqiao-bus.com/lost/ledger',
      '/bus/notice-2005': 'www.nanqiao-bus.com/notice/2005-03-11',
      '/company': 'www.nanqiao-construction.com',
      '/company/projects': 'www.nanqiao-construction.com/projects',
      '/company/projects/3': 'www.nanqiao-construction.com/projects/building-3',
      '/company/gallery': 'www.nanqiao-construction.com/gallery',
      '/company/news': 'www.nanqiao-construction.com/news',
      '/company/bid': 'www.nanqiao-construction.com/tender',
      '/company/speech': 'www.nanqiao-construction.com/chairman',
      '/company/statement': 'www.nanqiao-construction.com/statement',
      '/company/safety': 'www.nanqiao-construction.com/safety',
      '/company/brochure': 'www.nanqiao-construction.com/brochure',
      '/company/pour-log': 'www.nanqiao-construction.com/projects/building-3/log',
      '/company/internal-memo': 'www.nanqiao-construction.com/memo',
      '/company/gallery/2005': 'www.nanqiao-construction.com/gallery/2005',
      '/company/delivery': 'www.nanqiao-construction.com/delivery',
      '/archive': 'archive.yuancheng.gov.cn',
      '/archive/missing': 'archive.yuancheng.gov.cn/missing',
      '/archive/case-closed': 'archive.yuancheng.gov.cn/case/B-09',
      '/archive/case-detail': 'archive.yuancheng.gov.cn/case/B-09/appendix-2',
      '/archive/personnel': 'archive.yuancheng.gov.cn/case/B-10',
      '/archive/zhaoguoxiang': 'archive.yuancheng.gov.cn/case/B-11',
      '/archive/report-full': 'archive.yuancheng.gov.cn/doc/A-17-full',
      '/archive/interview-full': 'archive.yuancheng.gov.cn/case/B-09/appendix-2',
      '/archive/ledger-b09': 'archive.yuancheng.gov.cn/case/B-09/ledger',
      '/archive/dossier-2005': 'archive.yuancheng.gov.cn/dossier/2005-03',
      '/archive/audio-transcript': 'archive.yuancheng.gov.cn/audio/printing-room',
      '/archive/evidence-list': 'archive.yuancheng.gov.cn/evidence',
      '/archive/case-timeline': 'archive.yuancheng.gov.cn/timeline',
      '/archive/map': 'archive.yuancheng.gov.cn/map',
      '/archive/reading-room': 'archive.yuancheng.gov.cn/reading-room',
      '/admin': 'www.yuancheng-evening.com/admin',
      '/last-edition': 'www.yuancheng-evening.com/last-edition',
      '/404': 'www.yuancheng-evening.com/404'
    };
    if (map[route]) return map[route];
    if (route.startsWith('/archive/2005-03-11')) return 'archive.yuancheng.gov.cn/cache/2005-03-11';
    if (route.startsWith('/archive/2005-03-18')) return 'archive.yuancheng.gov.cn/cache/2005-03-18';
    if (route.startsWith('/archive/doc/')) return 'archive.yuancheng.gov.cn/doc/' + route.split('/').pop();
    if (route.startsWith('/forum/recover?')) return 'bbs.yuancheng.cn/recover?' + route.split('?')[1];
    if (route.startsWith('/forum/user/')) return 'bbs.yuancheng.cn/user/' + route.split('/').pop();
    if (route.startsWith('/weather?')) return 'www.yuancheng-evening.com' + route;
    if (route.startsWith('/company/staff')) return 'www.nanqiao-construction.com/staff';
    if (route.startsWith('/forum/')) return 'bbs.yuancheng.cn' + route.slice(6);
    if (route.startsWith('/blog/')) return 'blog.yuancheng.cn/linqiu' + route.slice(5);
    if (route === '/admin/honeypot') return 'www.yuancheng-evening.com/admin/honeypot';
    if (route === '/admin/pending') return 'www.yuancheng-evening.com/admin/pending';
    if (route.startsWith('/admin')) return 'www.yuancheng-evening.com'+route;
    if(route.startsWith('/bus/')) return 'www.nanqiao-bus.com'+route.slice(4);
    if(route.startsWith('/company/')) return 'www.nanqiao-construction.com'+route.slice(8);
    if(route.startsWith('/archive/')) return 'archive.yuancheng.gov.cn'+route.slice(8);
    if(route.startsWith('/portal/')) return 'www.yuancheng-evening.com'+route.slice(7);
    return 'www.yuancheng-evening.com' + (route === '/' ? '' : route);
  }

   
  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function learn(id, noRerender = false, sourceRoute = state.route) {
    if (!id || !INFO_LABELS[id]) return;
    const isNew = !has(id);
    const fallback = INFO_SOURCES[id] || ['/portal', '来源页面'];
    const route = normalizeRoute(sourceRoute || fallback[0]);
    if (!Array.isArray(state.sources[id])) state.sources[id] = [];
    const exists = state.sources[id].some(x => x.route === route);
    if (route !== '/404' && route !== '/403' && !exists) {
      state.sources[id].push({ route, title: route === fallback[0] ? fallback[1] : routeTitle(route) });
    }
    if (!isNew && exists) return;
    if (isNew) state.info.push(id);
    save();
    $$('.info[data-info="' + id + '"]').forEach(n => n.classList.add('known'));
    toast(isNew ? '已记下：' + INFO_LABELS[id] : '新增来源：' + INFO_LABELS[id]);
    sfx('reveal');
    refreshStatus();
    renderRecords();
    if (!noRerender && !$('.overlay')) {
      // Refresh only this evidence page, synchronously; never replace a subsequently opened page.
      const focused=document.activeElement?.matches?.('[data-info]') ? document.activeElement.dataset.info : null;
      renderRoute(state.route, true);
      if(focused) $$('.info', $('#viewport')).find(n=>n.dataset.info===focused)?.focus({preventScroll:true});
    }
  }

  function refreshStatus() {
    const count = $('#record-count');
    if (count) count.textContent = String(state.info.length);
    const back = $('#btn-back'), forward = $('#btn-forward');
    const tab = activeTab();
    if (back) back.disabled = !tab || tab.historyIndex <= 0;
    const mobileBack=$('#mobile-back');if(mobileBack)mobileBack.disabled=!tab || tab.historyIndex<=0;
    if (forward) forward.disabled = !tab || tab.historyIndex >= tab.history.length - 1;
    const menuBack=$('[data-browser-command="back"]'),menuForward=$('[data-browser-command="forward"]');if(menuBack)menuBack.disabled=!!back?.disabled;if(menuForward)menuForward.disabled=!!forward?.disabled;
  }

   
  const NOTEBOOK_GROUPS = [
    ['事故报告 A-17', ['date_real', 'date_fake', 'victim_name', 'page3']],
    ['公交与天气', ['bus_time']],
    ['论坛与博客', ['thread_real', 'thread_fake', 'zhaomin', 'red_umbrella']],
    ['读者来信与失踪案', ['pattern', 'eight_years']],
    ['集团材料', ['employee_id', 'pour_log', 'personnel', 'fake_fire', 'fake_rectify']],
    ['后台与终稿', ['admin_user', 'original', 'fake_depression']]
  ];

  // V4.10: discovery-led private working papers. Reading independent sources gradually reveals review items;
  // clicking a highlighted clue is NOT a prerequisite for citing it.
  const REVIEW_MATERIALS = [
    ['incident','/archive/2005-03-11','事故调查报告 A-17','2005 年 3 月 11 日 22 时 40 分，南桥花园一期 3 号楼地基施工现场发生一起人员坠落事故。'],
    ['inspection','/archive/doc/A-17','A-17 第 3 页','2005-03-10 原验收结论：不合格，限期整改。2005-03-12 事故补录记载 3 月 11 日未整改、继续施工；遗体处置说法待核。'],
    ['dossier','/archive/dossier-2005','档案汇编 · 门卫与消防','2005-03-10 验收结论：不合格，限期 3 月 12 日前整改。门卫登记：22:05 赵国强（钢筋工）入场，未登记出场；23:40 泵车 C-033 入场。送料单另将 C-033 列为 23:10。'],
    ['pour','/company/pour-log','集团 · 浇筑记录','转录记录：19:40 开盘，22:40 停机，23:10 重启，次日 03:20 收面；送料单将 C-033 列为 23:10。原件未提供，本页为集团办公室 2009 年 10 月转录。'],
    ['interview','/archive/interview-full','询问笔录全文 · 马国强与夜班工人','2008-12-28 询问笔录：马国强称 2005 年 3 月 11 日工地没有施工；询问人引用工程日志“连续浇筑十一小时”。匿名夜班工人称听见坑底有人呼救，并称现场继续浇筑。'],
    ['projects','/company/projects','集团 · 项目大事记','2005-03-18 奠基；2005-06 地基浇筑；2006-03-11、2007-08-02、2008-12-19 夜间施工。'],
    ['receipt','/company/safety','集团 · 整改回执','验收日期：2005-03-10；整改完成：2005-03-13（回执填写日期）。复查人签字：空白。复查意见为打印体，无签字。'],
    ['statement','/company/statement','集团 · 11 月 6 日声明','2005 年 3 月 11 日晚，我集团按计划组织夜间消防演练，未发生任何安全事故。'],
    ['missing','/archive/missing','失踪人口卷宗 B-09','周小云：2006-03-11；李红：2007-08-02；陈静：2008-12-19。三案分别于失踪当年以“离家出走”结案，2009 年仅为并卷保管，未重启侦查。'],
    ['objects','/archive/evidence-list','未编目物证清单','黑色雨鞋于 2007-08-03 拾获；公交卡最后一次使用为 2008-12-19 23:38。物证均无正式编号。'],
    ['weather','/weather?t=2340','天气缓存 · 雾警记录','2006-03-11、2007-08-02、2008-12-19：23:40，雾，17 路末班车正常。驾驶员日志均写“南桥站无人下车”。'],
    ['bus','/bus/line/17','公交 · 历史停运公告','2005 年 3 月 11 日，因大雾，17 路末班车临时停运，次日恢复。'],
    ['obituary','/portal/obituaries/linqiu','晚报 · 讣告及网站更正','网站更正（11 月 9 日）：后台将 11 月 8 日发布稿中的“因病情发作”改为“因长期抑郁自杀”。该更正无医疗证明或家属署名。','停刊后补录记录：讣告原稿发布于 2009-11-08，后台更正形成于 2009-11-09；不属于 2009-11-07 首页快照。'],
    ['draft','/blog/post/0311','林秋 · 未发布草稿','2009-11-07 23:58 自动保存。A-17 第 3 页的复印件还不能单独说明全部经过。我要把验收日期、门卫登记和浇筑记录放在一起，再请当晚的人开口。'],
    ['personnel','/archive/personnel','工地人员登记 B-10','3 月 11 日 夜班应到 11 人，实到 10 人。缺勤一栏写着：“赵国强，未请假。”']
  ];
  const REVIEW_PROMPTS = [
    {id:'accident_date',title:'事故时间',claim:'A-17 所记事故日期与集团大事记标示的奠基日期不同。',answer:'publish',unlockGroups:[['incident','inspection'],['projects']],groups:[['incident','inspection'],['projects']],explain:'事故报告或第 3 页记载事故日期，集团大事记另列奠基日期。这里核对的是两份材料所写的日期，不能据此确认实际奠基日；停运日期本身也不能证明事故。'},
    {id:'fire_receipt',title:'整改是否经过复查',claim:'3 月 13 日的回执足以证明消防设施通过复查。',answer:'uncertain',unlockGroups:[['receipt'],['inspection','dossier','incident']],groups:[['receipt'],['inspection','dossier','incident']],explain:'回执填于事故之后，复查签字为空；原验收不合格。不能从这两份记录确定后来实际通过了复查，也不能断言从未整改。'},
    {id:'missing_people',title:'失踪者的命运',claim:'现有材料足以认定三名失踪者已遇害且死因一致。',answer:'uncertain',unlockGroups:[['missing'],['objects','weather','draft']],groups:[['missing'],['objects','weather','draft']],explain:'B-09 记录失踪与结案说法；失物、雾警或草稿提供线索而非死因。可提出重启调查请求，不能以推测补全结局。'},
    {id:'editor_death',title:'林秋的死因',claim:'晚报网站的更正足以证实林秋因抑郁自杀。',answer:'uncertain',unlockGroups:[['obituary'],['draft']],groups:[['obituary']],explain:'更正无医疗证明或家属署名，不能确立死因。草稿、录音与报警登记提示她遭遇施压且曾求助，但不能据此确定直接死因。'},
    {id:'company_denial',title:'集团声明与事故记录',claim:'集团“当晚没有安全事故”的说法与 A-17 记录一致。',answer:'reject',unlockGroups:[['statement'],['incident','inspection']],groups:[['statement'],['incident','inspection']],explain:'声明否认事故，而事故报告明确记载坠落。这是直接矛盾，不等于已经证明全部法律责任。'},
    {id:'missing_nights',title:'跨案时间关系',claim:'三起失踪当晚均有集团夜间施工记录。',answer:'publish',unlockGroups:[['missing'],['projects']],groups:[['missing'],['projects']],explain:'B-09 的三个日期与集团大事记中的三次夜间施工相符。时间重合是调查方向，不等于因果关系。'},
    {id:'pour_vehicle_time',title:'C-033 的进场时间',claim:'现有记录能够确定泵车 C-033 实际进场的准确时间。',answer:'uncertain',unlockGroups:[['pour'],['dossier']],groups:[['pour'],['dossier']],explain:'集团办公室转录与送料单将 C-033 列为 23:10；档案汇编中的门卫登记写 23:40。前者是作业记录，后者是门卫进场登记，现有材料不能把两者合并成一个确定时间。'},
    {id:'pour_duration',title:'浇筑持续时长',claim:'现有浇筑记录能够支持“连续浇筑十一小时”的说法。',answer:'reject',unlockGroups:[['interview'],['pour']],groups:[['interview'],['pour']],explain:'询问笔录引用“连续浇筑十一小时”，但集团转录记录所列时间为 19:40 开盘至次日 03:20 收面，跨度 7 小时 40 分；期间 22:40 停机、23:10 重启。该转录记录本身不支持“连续十一小时”，但也不能单凭转录页还原全部实际工时。'}
  ];
  const REVIEW_VERDICTS=[['','尚未判断'],['publish','材料支持此陈述'],['uncertain','证据不足，不能认定'],['reject','材料明确与此矛盾']];
  const REVIEW_EVENTS = [
    {id:'inspection',title:'消防通道验收不合格',date:'2005-03-10',dateKind:'现场验收日期',dateBasis:'event',sources:['inspection','dossier','receipt']},
    {id:'accident',title:'3 号楼发生坠落事故',date:'2005-03-11',dateKind:'事故发生日期',dateBasis:'event',sources:['incident','inspection']},
    {id:'receipt',title:'集团填写消防整改回执',date:'2005-03-13',dateKind:'回执填写日期',dateBasis:'record',sources:['receipt']},
    {id:'foundation',title:'集团资料标示的奠基日期',date:'2005-03-18',dateKind:'集团宣称的事件日期（尚未经独立证实）',dateBasis:'claim',sources:['projects']},
    {id:'zhou',title:'周小云失踪',date:'2006-03-11',dateKind:'失踪发生日期',dateBasis:'event',sources:['missing']},
    {id:'li',title:'李红失踪',date:'2007-08-02',dateKind:'失踪发生日期',dateBasis:'event',sources:['missing']},
    {id:'chen',title:'陈静失踪',date:'2008-12-19',dateKind:'失踪发生日期',dateBasis:'event',sources:['missing']},
    {id:'draft',title:'林秋未发布的调查草稿',date:'2009-11-07',dateKind:'草稿自动保存日期',dateBasis:'record',sources:['draft']},
    {id:'correction',title:'晚报网站更改死因表述',date:'2009-11-09',dateKind:'网站后台更正日期（停刊后）',dateBasis:'record',sources:['obituary']}
  ];
  const materialById=id=>REVIEW_MATERIALS.find(m=>m[0]===id);
  function materialRead(id){
    const m=materialById(id);if(!m)return false;
    return state.seenRoutes.includes(m[1]) || Object.values(state.sources).some(list=>Array.isArray(list)&&list.some(x=>x.route===m[1]));
  }
  // A question appears only after the player has independently encountered each source group.
  // The workbench never lists the complete investigation checklist at the beginning.
  function promptUnlocked(item){
    const groups=item.unlockGroups||item.groups||[];
    return groups.length>0 && groups.every(group=>group.some(materialRead));
  }
  function availableReviewPrompts(){return REVIEW_PROMPTS.filter(promptUnlocked);}
  function reviewAssessment(item,entry){
    if(!entry||!entry.verdict)return 'pending';
    const selected=(entry.refs||[]).filter(materialRead);
    if(!item.groups.every(group=>group.some(id=>selected.includes(id))))return 'sources';
    return entry.verdict===item.answer?'supported':'judgment';
  }
  function reviewSubmitted(){return availableReviewPrompts().filter(x=>state.audit[x.id]?.verdict).length;}
  function eventRead(e){return e.sources.some(materialRead);}
  function timelineStats(){
    const items=state.timeline.map(id=>REVIEW_EVENTS.find(e=>e.id===id)).filter(e=>e&&eventRead(e));
    let correct=0, comparisons=0, excludedPairs=0;
    for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
      // Compare like with like: an event date is not interchangeable with a document/publication date.
      if(items[i].dateBasis!==items[j].dateBasis){excludedPairs++;continue;}
      comparisons++;if(items[i].date<items[j].date)correct++;
    }
    return {order:items.map(e=>e.id),placed:items.length,total:REVIEW_EVENTS.length,correct,comparisons,excludedPairs,complete:items.length===REVIEW_EVENTS.length&&comparisons>0&&correct===comparisons};
  }
  function investigationSnapshot(){
    const available=availableReviewPrompts();
    const outcomes=available.map(p=>({id:p.id,status:reviewAssessment(p,state.audit[p.id])}));
    const timeline=timelineStats(),supported=outcomes.filter(x=>x.status==='supported').length,submitted=outcomes.filter(x=>x.status!=='pending').length;
    return {version:2,outcomes,timeline,supported,submitted,total:available.length,availableIds:available.map(p=>p.id),personalEvents:(state.customEvents||[]).map(e=>({...e}))};
  }
  function reportHtml(report){
    if(!report||![1,2].includes(report.version)||!Array.isArray(report.outcomes)||!report.timeline)return '<p>这份旧存档没有签版时的调查评价，不能根据签版后的浏览补算。</p>';
    const status={pending:'未提交判断',sources:'引据不足',judgment:'判断与材料不符',supported:'结论与引据相符'};
    const t=report.timeline;
    const outcomes=report.outcomes.filter(x=>x&&REVIEW_PROMPTS.some(p=>p.id===x.id));
    const promptRows=outcomes.map(x=>({prompt:REVIEW_PROMPTS.find(p=>p.id===x.id),status:x.status})).filter(x=>x.prompt);
    const total=Number.isFinite(Number(report.total))?Number(report.total):promptRows.length;
    const factLine=total?`已出现并可核对的事项：${Number(report.supported)||0} / ${total}`:'签版时尚未形成可核验的事实判断事项。';
    // Recalculate legacy V4.10 reports from the frozen order so mixed date types are never scored together.
    const ordered=Array.isArray(t.order)?t.order.map(id=>REVIEW_EVENTS.find(e=>e.id===id)).filter(Boolean):null;
    let dateCorrect=Number(t.correct)||0,dateComparisons=Number(t.comparisons)||0,dateExcluded=Number(t.excludedPairs)||0,dateComplete=t.complete===true;
    if(ordered){dateCorrect=0;dateComparisons=0;dateExcluded=0;for(let i=0;i<ordered.length;i++)for(let j=i+1;j<ordered.length;j++){if(ordered[i].dateBasis!==ordered[j].dateBasis){dateExcluded++;continue;}dateComparisons++;if(ordered[i].date<ordered[j].date)dateCorrect++;}dateComplete=ordered.length===REVIEW_EVENTS.length&&dateComparisons>0&&dateCorrect===dateComparisons;}
    return `<div class="v47-report"><p><b>${factLine}</b>　时间线已整理 ${Number(t.placed)||0} 项</p><p>${dateComparisons?`同类日期的先后关系：${dateCorrect} / ${dateComparisons} 对正确。`:'尚无可比较的同类日期。'} ${dateExcluded>0?`另有 ${dateExcluded} 对不同性质的日期未参与准确率比较。`:''} ${dateComplete?'已整理事项的同类日期顺序正确。':''}</p>${promptRows.length?`<details><summary>查看签版时已出现事项的核验反馈（含案件细节）</summary>${promptRows.map(x=>`<div class="v47-report-item"><b>${x.prompt.title} · ${status[x.status]||status.pending}</b><p>${x.prompt.explain}</p></div>`).join('')}</details>`:''}${Array.isArray(t.order)&&t.order.length?`<details><summary>复看你提交的事件及记录日期</summary><ol class="v47-report-order">${t.order.map(id=>REVIEW_EVENTS.find(e=>e.id===id)).filter(Boolean).map(e=>`<li><span>${e.dateKind||'日期'}</span> · <time datetime="${e.date}">${e.date}</time> · ${e.title}</li>`).join('')}</ol></details>`:''}${Array.isArray(report.personalEvents)&&report.personalEvents.length?`<details><summary>签版时的个人时间线（不计分）</summary><ol>${report.personalEvents.map(e=>`<li>${escapeHtml(e.date)} · ${escapeHtml(e.title)}${e.note?`：${escapeHtml(e.note)}`:''}</li>`).join('')}</ol></details>`:''}<p class="v47-report-foot">这是签版时的调查回顾结果，不是道德分数，不会更改已发布的版本或公开任何调查笔记内容。</p></div>`;
  }
  function reviewOptions(selected='',except=''){
    return '<option value="">— 选择已查阅的来源 —</option>'+REVIEW_MATERIALS.filter(m=>materialRead(m[0])&&m[0]!==except).map(m=>`<option value="${m[0]}" ${selected===m[0]?'selected':''}>${m[2]}</option>`).join('');
  }
  function reviewExcerpt(id){
    const m=materialById(id);
    if(!m||!materialRead(id))return '<p class="v47-empty">选择已访问的来源后，在这里对读记录。</p>';
    return `<h4>${m[2]}</h4><p>${escapeHtml(m[3])}</p>${m[4]?`<p class="v411-source-provenance">${escapeHtml(m[4])}</p>`:''}<small>来源节录 / 转述 · 不代替原文</small><button class="mbtn" type="button" data-review-source="${m[0]}">返回原页</button>`;
  }
  // V4.21: all legitimately visited content, not a preselected list of clues.
  function isReadPage(r){return typeof r==='string'&&(!!PAGES[r]||!!HIDDEN[r])&&!['/403','/404','/search'].includes(r)&&!r.startsWith('/portal/epilogue')&&state.seenRoutes.includes(r);}
  function readPages(){return [...new Set(state.seenRoutes)].filter(isReadPage).reverse();}
  function validOwnDate(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+'T00:00:00Z');return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===v;}
  const COPY_LIMIT=24000, COPY_BUDGET=900000;
  const COPY_SITES={portal:'沅川晚报',forum:'沅川论坛',blog:'夜班编辑室',bus:'南桥公交',company:'南桥建设集团',archive:'市城建档案馆',admin:'报社后台',last:'签版资料'};
  let compareFilter={site:'',query:''};
  // Only archived text is copied: hidden sections wait until opened; recovery effects stay separate.
  function visibleArchiveText(root,route){
    const parts=[];
    let sections=state.flags.openedSourceSections;
    if(!sections||typeof sections!=='object'||Array.isArray(sections))sections=state.flags.openedSourceSections={};
    const known=new Set(Array.isArray(sections[route])?sections[route].filter(k=>typeof k==='string').slice(0,100):[]);
    const keys=new Map();
    $$('details',root).filter(d=>!d.closest('.edition-attachment,.v424-event')).forEach((d,i)=>{
      const key=[d.className,d.closest('.thread-post')?.id||d.id||i,$(':scope>summary',d)?.textContent.trim()].join('|').slice(0,240);
      keys.set(d,key);if(d.open)known.add(key);
    });
    if(known.size)sections[route]=[...known].slice(0,100);
    const block=new Set(['DIV','P','SECTION','ARTICLE','HEADER','FOOTER','H1','H2','H3','H4','LI','UL','OL','TR','TABLE','PRE','BLOCKQUOTE','FIGURE','FIGCAPTION','ASIDE','NAV','DETAILS','SUMMARY']);
    function read(node){
      if(node.nodeType===Node.TEXT_NODE){parts.push(node.nodeValue);return;}
      if(node.nodeType!==Node.ELEMENT_NODE)return;
      if(node.matches('[hidden],.hidden,script,style,button,input,select,textarea,.v424-event,.edition-attachment,.period-quote-preview,.period-post-tools,#archive-local-results'))return;
      const style=getComputedStyle(node);if(style.display==='none'||style.visibility==='hidden')return;
      if(block.has(node.tagName))parts.push('\n');
      if(node.tagName==='DETAILS'&&!node.open&&!known.has(keys.get(node))){const summary=node.querySelector(':scope>summary');if(summary)read(summary);}
      else if(node.tagName==='BR')parts.push('\n');
      else for(const child of node.childNodes)read(child);
      if(node.tagName==='TD'||node.tagName==='TH')parts.push('\t');
      if(block.has(node.tagName))parts.push('\n');
    }
    read(root);return parts.join('').replace(/[ \t]+\n/g,'\n').replace(/\n[ \t]+/g,'\n').replace(/\n{3,}/g,'\n\n');
  }
  function captureReadPage(r,viewport){
    if(!isReadPage(r))return;
    const text=visibleArchiveText(viewport,r).trim();if(!text)return;
    delete state.pageCopies[r];state.pageCopies[r]=text.slice(0,COPY_LIMIT);state.pageCopyLengths[r]=text.length;
    let size=Object.values(state.pageCopies).reduce((n,v)=>n+v.length,0);
    const protectedRoutes=new Set([r,...state.compareRefs]);
    for(const key of Object.keys(state.pageCopies)){if(size<=COPY_BUDGET)break;if(protectedRoutes.has(key))continue;size-=state.pageCopies[key].length;delete state.pageCopies[key];delete state.pageCopyLengths[key];}
  }
  function matchingReadPages(filter){
    const words=String(filter.query||'').normalize('NFKC').toLowerCase().trim().split(/\s+/).filter(Boolean);
    return readPages().filter(r=>(!filter.site||routeSite(r)===filter.site)&&words.every(w=>(routeTitle(r)+' '+r+' '+(state.pageCopies[r]||'')).normalize('NFKC').toLowerCase().includes(w)));
  }
  function freeOptions(selected='',except='',filter=null){
    const routes=filter?matchingReadPages(filter):readPages();const list=routes.filter(r=>r!==except);
    if(selected&&selected!==except&&isReadPage(selected)&&!list.includes(selected))list.unshift(selected);
    return '<option value="">— 选择已读网页 —</option>'+list.map(r=>`<option value="${escapeHtml(r)}" ${selected===r?'selected':''}>${escapeHtml(routeTitle(r))} · ${escapeHtml(r)}${state.pageCopies[r]?'':'（需重访）'}</option>`).join('');
  }
  function freeExcerpt(r){
    if(!isReadPage(r))return '<p class="v47-empty">从浏览过的网页中选择材料。</p>';
    const t=state.pageCopies[r],n=state.pageCopyLengths[r];
    const status=t?(n===null||n===undefined?'旧版文字副本可能截断；打开原页可刷新。':n>t.length?`已保存 ${t.length} / ${n} 字符，后半部分请回原页核对。`:`已保存本次网页文字，共 ${t.length} 字符。图片与交互请回原页查看。`):'';
    return `<h4>${escapeHtml(routeTitle(r))}</h4>${t?`<pre class="v421-page-copy" tabindex="0">${escapeHtml(t)}</pre><small class="v422-copy-status">${escapeHtml(status)}</small>`:'<p>该页尚无文字副本（旧存档或容量清理）。打开原页即可重新保存，访问记录没有丢失。</p>'}<button class="mbtn" type="button" data-free-source="${escapeHtml(r)}">打开原页</button>`;
  }
  function ownEventRows(){return state.customEvents.map((e,i)=>`<li><div><b>${escapeHtml(e.title)}</b><small>${escapeHtml({event:'事件日期',record:'记录日期',claim:'待核日期'}[e.basis])} · ${escapeHtml(e.date)} · ${escapeHtml(routeTitle(e.route))}</small>${e.note?`<p>${escapeHtml(e.note)}</p>`:''}</div><div class="v47-move"><button class="mbtn" data-free-source="${escapeHtml(e.route)}">来源</button><button class="mbtn" data-own-edit="${i}">编辑</button><button class="mbtn" data-own-move="${i}:-1" ${i===0?'disabled':''}>↑</button><button class="mbtn" data-own-move="${i}:1" ${i===state.customEvents.length-1?'disabled':''}>↓</button><button class="mbtn" data-own-delete="${i}">移除</button></div></li>`).join('')||'<li>尚未记录个人事件。</li>';}
  const RELATION_KINDS=['待核关系','材料记载的关系','时间或地点重合','相互矛盾','个人推测'];
  function relationRows(readOnly=false){return state.relations.map((r,i)=>`<article class="v47-relation-row"><div class="v47-relation-line"><b>${escapeHtml(r.left)}</b><span>${escapeHtml(r.kind)} →</span><b>${escapeHtml(r.right)}</b></div>${r.note?`<p>${escapeHtml(r.note)}</p>`:''}<small>${escapeHtml(routeTitle(r.route))}</small>${readOnly?'':`<div class="v47-relation-actions"><button class="mbtn" data-relation-route="${escapeHtml(r.route)}">查看来源</button><button class="mbtn" data-relation-edit="${i}">编辑</button><button class="mbtn" data-relation-remove="${i}">移除</button></div>`}</article>`).join('')||'<p>还没有自己整理的关系。</p>';}
  let reviewTab='compare', reviewItemId='', relationEdit=-1, ownEdit=-1;
  function refreshReviewCounts(){
    const live=$('.audit-edition-note b');if(live)live.textContent=reviewSubmitted()+' 项';
  }
  function openReviewDesk(tab=reviewTab){
    closeDrawer();
    if(state.ending){
      const reportIds=new Set((state.release?.review?.outcomes||[]).map(x=>x&&x.id).filter(Boolean));
      const savedPrompts=REVIEW_PROMPTS.filter(p=>reportIds.has(p.id)&&state.audit[p.id]?.note);
      openModal(`<button class="modal-close" aria-label="关闭">×</button><h2>签版时的调查记录</h2>${reportHtml(state.release?.review)}<details class="v47-private-notes"><summary>查看自己保存的私人笔记</summary>${savedPrompts.map(p=>`<h3>${p.title}</h3><p>${escapeHtml(state.audit[p.id].note)}</p>`).join('')||'<p>没有保存已提交事项的判断笔记。</p>'}${state.compareNote?`<h3>资料对照笔记</h3><p>${escapeHtml(state.compareNote)}</p>`:''}<h3>个人关系记录</h3>${relationRows(true)}</details>`);return;
    }
    if(typeof tab==='string'&&['claims','timeline','compare','relations'].includes(tab))reviewTab=tab;
    const wrap=openModal(`<button class="modal-close" aria-label="关闭">×</button><div class="modal-kicker">本地调查记录</div><h2>调查工作台</h2><p>笔记只保存在本机，不会写入报纸。</p><nav class="v47-tabs" aria-label="工作台栏目">${[['compare','资料对照'],['timeline','事件时间线'],['relations','关系记录'],['claims','待核问题']].map(([id,label])=>`<button type="button" class="mbtn" data-review-tab="${id}" aria-pressed="${reviewTab===id}">${label}</button>`).join('')}</nav><div class="v47-desk-body"></div>`);
    const body=$('.v47-desk-body',wrap);
    function render(){
      if(reviewTab==='claims'){
        const available=availableReviewPrompts();
        if(!available.length){
          body.innerHTML=`<section class="v410-discovery-empty"><h3>暂无可核对的问题</h3><p>多读几份有关的资料后，这里会出现可核对的问题。</p><p>也可以先记下疑问，稍后再回来。</p></section>`;
          return;
        }
        const selected=available.find(x=>x.id===reviewItemId)||available[0];
        reviewItemId=selected.id;
        const p=selected,r=state.audit[p.id]||{},chosen=r.refs||[],itemIndex=available.findIndex(x=>x.id===p.id);
        body.innerHTML=`<p class="audit-progress" id="audit-total">已保存 ${reviewSubmitted()} 项判断 · 已读资料 ${REVIEW_MATERIALS.filter(m=>materialRead(m[0])).length} 份</p><label class="v47-label">有待核实的问题<select id="review-question">${available.map((x,i)=>`<option value="${x.id}" ${x.id===p.id?'selected':''}>${i+1}. ${x.title}${state.audit[x.id]?.verdict?'（已记录）':''}</option>`).join('')}</select></label><section class="audit-card" data-audit-card="${p.id}"><h3>${p.title}</h3><p class="audit-statement">${p.claim}</p><label>根据现有材料判断<select data-audit-verdict>${REVIEW_VERDICTS.map(([v,t])=>`<option value="${v}" ${r.verdict===v?'selected':''}>${t}</option>`).join('')}</select></label><div class="v47-source-fields">${[0,1,2].map(i=>`<label>资料 ${i+1}${i>0?'（按需）':''}<select data-audit-source="${i}">${reviewOptions(chosen[i])}</select></label>`).join('')}</div><div class="v47-excerpts">${[0,1,2].map(i=>`<article data-review-excerpt="${i}">${reviewExcerpt(chosen[i])}</article>`).join('')}</div><label>自己的推理 / 人物关系 / 尚待查证的问题<textarea rows="3" maxlength="500" data-audit-note placeholder="写下这些材料如何相互印证或存在冲突……">${escapeHtml(r.note||'')}</textarea></label><p class="audit-result" role="status">${r.verdict?'已保存判断。正确性将在签版后反馈。':'尚未判断。资料不足可以留空。'}</p><div class="audit-actions"><button class="mbtn" id="review-prev" ${itemIndex===0?'disabled':''}>上一项</button><button class="mbtn primary" data-audit-save>保存这项判断</button><button class="mbtn" id="review-next" ${itemIndex===available.length-1?'disabled':''}>下一项</button></div></section>`;
        const card=$('.audit-card',body);
        const selects=$$('[data-audit-source]',card);
        function commit(show=false){
          const values=selects.map(s=>s.value);const seen=new Set();const refs=values.map(id=>{if(!id||seen.has(id)||!materialRead(id))return '';seen.add(id);return id;});
          state.audit[p.id]={verdict:$('[data-audit-verdict]',card).value,refs,note:$('[data-audit-note]',card).value.slice(0,500)};
          save();refreshReviewCounts();$('#audit-total',body).textContent='已保存 '+reviewSubmitted()+' 项判断 · 已读资料 '+REVIEW_MATERIALS.filter(m=>materialRead(m[0])).length+' 份';
          const feedback=$('.audit-result',card);feedback.textContent=show?'已保存。'+(values.filter(Boolean).length!==refs.filter(Boolean).length?'重复来源只计一次。':'')+'':'草稿已保存。';
          return refs;
        }
        selects.forEach((s,i)=>s.addEventListener('change',()=>{const refs=commit();selects.forEach((x,j)=>{x.value=refs[j]||'';$(`[data-review-excerpt="${j}"]`,card).innerHTML=reviewExcerpt(refs[j]);});}));
        $('[data-audit-verdict]',card).onchange=()=>commit();$('[data-audit-note]',card).oninput=()=>commit();$('[data-audit-save]',card).onclick=()=>commit(true);
        $('#review-question',body).onchange=e=>{commit();reviewItemId=e.target.value;render();};
        $('#review-prev',body).onclick=()=>{commit();const i=available.findIndex(x=>x.id===p.id);if(i>0)reviewItemId=available[i-1].id;render();};
        $('#review-next',body).onclick=()=>{commit();const i=available.findIndex(x=>x.id===p.id);if(i>=0&&i<available.length-1)reviewItemId=available[i+1].id;render();};
      }else if(reviewTab==='timeline'){
        const candidates=REVIEW_EVENTS.filter(e=>eventRead(e)&&!state.timeline.includes(e.id)).sort((a,b)=>a.title.localeCompare(b.title,'zh-CN'));
        const stats=timelineStats();
        body.innerHTML=`<p class="v411-time-note">把读过的事件按时间排列。注意区分<b>事件发生日</b>、<b>文件记录日</b>和<b>尚待核实的日期</b>，只有同类日期会核对先后顺序。</p><label class="v47-label">加入已查阅事项<select id="review-event"><option value="">— 选择已查阅的事项 —</option>${candidates.map(e=>`<option value="${e.id}">${e.title}（${e.dateKind} · ${e.date}）</option>`).join('')}</select></label><button type="button" class="mbtn" id="review-add-event" ${candidates.length?'':'disabled'}>加入时间线</button><ol class="v47-timeline">${state.timeline.map((id,i)=>{const e=REVIEW_EVENTS.find(x=>x.id===id);if(!e||!eventRead(e))return '';return `<li><div><b>${e.title}</b><small class="v411-event-meta">${e.dateKind} · <time datetime="${e.date}">${e.date}</time></small><small>${e.sources.filter(materialRead).map(x=>materialById(x)[2]).join(' / ')}</small></div><div class="v47-move"><button class="mbtn" data-timeline-move="${i}:-1" aria-label="${e.title}前移" ${i===0?'disabled':''}>↑</button><button class="mbtn" data-timeline-move="${i}:1" aria-label="${e.title}后移" ${i===state.timeline.length-1?'disabled':''}>↓</button><button class="mbtn" data-timeline-remove="${i}" aria-label="移除${e.title}">×</button></div></li>`;}).join('')}</ol><p class="audit-progress">已整理 ${stats.placed} 项 · 同类日期比较 ${stats.comparisons} 对 · 跨类型未计分 ${stats.excludedPairs} 对</p><p>想确认日期依据？可在资料对照栏查看原始记录，不会自动替你排序。</p>`;
        const entry=state.customEvents[ownEdit]||{};
        body.insertAdjacentHTML('beforeend',`<section class="v421-own-events"><h3>自己的时间线</h3><p>添加自己的事件记录，可附已读网页。</p><form id="own-event-form"><label class="v47-label">事件或记录名称<input id="own-title" required maxlength="100" value="${escapeHtml(entry.title||'')}"></label><div class="v421-date-row"><label class="v47-label">日期<input id="own-date" type="date" required value="${escapeHtml(entry.date||'')}"></label><label class="v47-label">日期性质<select id="own-basis">${[['event','事件发生'],['record','文书或发布'],['claim','待核日期']].map(([k,t])=>`<option value="${k}" ${entry.basis===k?'selected':''}>${t}</option>`).join('')}</select></label></div><label class="v47-label">依据<select id="own-route" required>${freeOptions(entry.route)}</select></label><label class="v47-label">备注<textarea id="own-note" maxlength="300" rows="2">${escapeHtml(entry.note||'')}</textarea></label><button type="submit" class="mbtn primary">${ownEdit<0?'添加个人事件':'保存修改'}</button>${ownEdit>=0?'<button type="button" class="mbtn" id="own-cancel">取消编辑</button>':''}</form><ol class="v47-timeline">${ownEventRows()}</ol></section>`);
        $('#own-event-form',body).onsubmit=e=>{e.preventDefault();const title=$('#own-title',body).value.trim(),date=$('#own-date',body).value,route=$('#own-route',body).value,basis=$('#own-basis',body).value,note=$('#own-note',body).value.trim();if(!title||!validOwnDate(date)||!isReadPage(route)){toast('请填写事件、有效日期和已读来源。');return;}const item={id:entry.id||'own-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8),title,date,route,basis,note};if(ownEdit>=0)state.customEvents[ownEdit]=item;else if(state.customEvents.length<60)state.customEvents.push(item);else{toast('个人事件已达60条，请先整理。');return;}ownEdit=-1;save();render();};
        $('#own-cancel',body)?.addEventListener('click',()=>{ownEdit=-1;render();});
        $$('[data-own-edit]',body).forEach(b=>b.onclick=()=>{ownEdit=Number(b.dataset.ownEdit);render();});
        $$('[data-own-delete]',body).forEach(b=>b.onclick=()=>{state.customEvents.splice(Number(b.dataset.ownDelete),1);ownEdit=-1;save();render();});
        $$('[data-own-move]',body).forEach(b=>b.onclick=()=>{const [i,d]=b.dataset.ownMove.split(':').map(Number),j=i+d;if(j>=0&&j<state.customEvents.length){[state.customEvents[i],state.customEvents[j]]=[state.customEvents[j],state.customEvents[i]];ownEdit=-1;save();render();}});
        $('#review-add-event',body).onclick=()=>{const id=$('#review-event',body).value;if(candidates.some(e=>e.id===id)){state.timeline.push(id);save();render();}};
        $$('[data-timeline-move]',body).forEach(b=>b.onclick=()=>{const [i,d]=b.dataset.timelineMove.split(':').map(Number),j=i+d;if(j<0||j>=state.timeline.length)return;[state.timeline[i],state.timeline[j]]=[state.timeline[j],state.timeline[i]];save();render();});
        $$('[data-timeline-remove]',body).forEach(b=>b.onclick=()=>{state.timeline.splice(Number(b.dataset.timelineRemove),1);save();render();});
      }else if(reviewTab==='compare'){
        body.innerHTML=`<p>从浏览记录中选择两份材料。</p><div class="v422-material-filter"><label>网站<select id="review-site-filter"><option value="">全部网站</option>${Object.entries(COPY_SITES).map(([k,v])=>`<option value="${k}" ${compareFilter.site===k?'selected':''}>${v}</option>`).join('')}</select></label><label>筛选标题或已保存正文<input id="review-text-filter" type="search" maxlength="100" value="${escapeHtml(compareFilter.query)}" placeholder="输入关键词"></label><button type="button" class="mbtn" id="review-clear-filter">清除筛选</button><small id="review-filter-count" role="status"></small></div><div class="v47-compare">${[0,1].map(i=>`<section class="audit-card"><label>材料 ${i+1}<select data-review-compare="${i}">${freeOptions(state.compareRefs[i],state.compareRefs[1-i],compareFilter)}</select></label><article>${freeExcerpt(state.compareRefs[i])}</article></section>`).join('')}</div><label class="v47-label">对照笔记<textarea id="review-compare-note" maxlength="600" rows="3" placeholder="例如：两份记录说法不一致，暂时不能确定……">${escapeHtml(state.compareNote||'')}</textarea></label><p class="audit-result">私人对照笔记自动保存；也可以回到事实判断栏，将来源引用到具体陈述中。</p>`;
        const refreshFilter=()=>{const n=matchingReadPages(compareFilter).length;$('#review-filter-count',body).textContent=`符合筛选 ${n} / ${readPages().length} 页；当前选中项保留。正文检索只覆盖已保存文字。`;$$('[data-review-compare]',body).forEach(el=>{const i=Number(el.dataset.reviewCompare);el.innerHTML=freeOptions(state.compareRefs[i],state.compareRefs[1-i],compareFilter);});};
        $('#review-site-filter',body).onchange=e=>{compareFilter.site=e.target.value;refreshFilter();};$('#review-text-filter',body).oninput=e=>{compareFilter.query=e.target.value;refreshFilter();};$('#review-clear-filter',body).onclick=()=>{compareFilter={site:'',query:''};$('#review-site-filter',body).value='';$('#review-text-filter',body).value='';refreshFilter();};refreshFilter();
        $$('[data-review-compare]',body).forEach(s=>s.onchange=()=>{state.compareRefs[Number(s.dataset.reviewCompare)]=s.value;save();render();});$('#review-compare-note',body).oninput=e=>{state.compareNote=e.target.value.slice(0,600);save();};
      }else{
        const routes=state.seenRoutes.filter(r=>(PAGES[r]||HIDDEN[r])&&!['/404','/403','/search'].includes(r)&&!r.startsWith('/portal/epilogue'));
        const entry=state.relations[relationEdit]||{};
        body.innerHTML=`<p>自由记录人物、地点、机构与事件之间的联系。文字由你填写，系统不会把个人推测自动当成事实，也不会按记录数量给分。</p><form class="v47-relation-form"><label class="v47-label">人物 / 事件 / 地点 A<input id="relation-left" maxlength="80" required value="${escapeHtml(entry.left||'')}" placeholder="例如：一个人、一份文件"></label><label class="v47-label">关系性质<select id="relation-kind">${RELATION_KINDS.map(k=>`<option ${k===entry.kind?'selected':''}>${k}</option>`).join('')}</select></label><label class="v47-label">人物 / 事件 / 地点 B<input id="relation-right" maxlength="80" required value="${escapeHtml(entry.right||'')}"></label><label class="v47-label">所依据的已读网页<select id="relation-source" required><option value="">— 请选择来源 —</option>${routes.map(r=>`<option value="${escapeHtml(r)}" ${r===entry.route?'selected':''}>${escapeHtml(routeTitle(r))}</option>`).join('')}</select></label><label class="v47-label">关系说明<textarea id="relation-note" rows="2" maxlength="400">${escapeHtml(entry.note||'')}</textarea></label><div class="v47-relation-actions"><button class="mbtn primary" type="submit">${relationEdit<0?'添加关系':'保存修改'}</button>${relationEdit>=0?'<button type="button" class="mbtn" id="relation-cancel">取消编辑</button>':''}</div></form><div class="v47-relations">${relationRows()}</div>`;
        $('.v47-relation-form',body).onsubmit=e=>{e.preventDefault();const left=$('#relation-left',body).value.trim(),right=$('#relation-right',body).value.trim(),route=$('#relation-source',body).value;if(!left||!right||!routes.includes(route)){toast('请填写关系双方和已读来源。');return;}const item={left,right,route,kind:$('#relation-kind',body).value,note:$('#relation-note',body).value.trim()};if(relationEdit>=0)state.relations[relationEdit]=item;else if(state.relations.length<60)state.relations.push(item);else{toast('关系记录已满，请整理后再添加。');return;}relationEdit=-1;save();render();};
        $('#relation-cancel',body)?.addEventListener('click',()=>{relationEdit=-1;render();});
        $$('[data-relation-edit]',body).forEach(b=>b.onclick=()=>{relationEdit=Number(b.dataset.relationEdit);render();$('#relation-left',body).focus();});
        $$('[data-relation-remove]',body).forEach(b=>b.onclick=()=>{state.relations.splice(Number(b.dataset.relationRemove),1);relationEdit=-1;save();render();});
        $$('[data-relation-route]',body).forEach(b=>b.onclick=()=>{closeModal();navigate(b.dataset.relationRoute);});
      }
    }
    $$('[data-review-tab]',wrap).forEach(b=>b.onclick=()=>{reviewTab=b.dataset.reviewTab;$$('[data-review-tab]',wrap).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();});
    body.addEventListener('click',e=>{const f=e.target.closest('[data-free-source]');if(f){const r=f.dataset.freeSource;if(isReadPage(r)){closeModal();navigate(r);}return;}const b=e.target.closest('[data-review-source]');if(!b)return;const m=materialById(b.dataset.reviewSource);if(m&&materialRead(m[0])){closeModal();navigate(m[1]);}});
    render();
  }

  function renderRecords() {
    const list = $('#record-list');
    if (!list) return;
    let html = '';
    if (!state.info.length) {
      html += '<div class="record-empty">还没有记录。<br>点击网页中标出的线索即可收藏，也可以选中文字自行摘录。</div>';
    } else {
      const row = (id) => {
        const index = state.info.indexOf(id);
        const fallback = INFO_SOURCES[id] || ['/portal', '来源页面'];
        const captured = Array.isArray(state.sources[id]) ? state.sources[id] : [];
        const sources = captured.length ? captured : [{ route: fallback[0], title: fallback[1] }];
        return sources.map((source, sourceIndex) => '<button type="button" class="record-item" data-record-route="' + escapeHtml(source.route) + '">' +
          '<span class="record-order">' + String(index + 1).padStart(2, '0') + (sources.length > 1 ? '.' + (sourceIndex + 1) : '') + '</span>' +
          '<span class="record-copy"><b>' + escapeHtml(INFO_LABELS[id]) + '</b>' +
          '<small>' + escapeHtml(source.title || routeTitle(source.route)) + (sources.length > 1 ? ' · 来源 ' + (sourceIndex + 1) + '/' + sources.length : '') + '</small><code>' + escapeHtml(fakeUrl(source.route)) + '</code></span>' +
          '<span class="record-open" aria-hidden="true">↗</span></button>').join('');
      };
      const placed = new Set();
      html += NOTEBOOK_GROUPS.map(([name, ids]) => {
        const rows = ids.filter(id => has(id)).map(id => { placed.add(id); return row(id); }).join('');
        return rows ? '<div class="record-group"><div class="record-group-head">' + name + '</div>' + rows + '</div>' : '';
      }).join('');
      const rest = state.info.filter(id => !placed.has(id));
      if (rest.length) html += '<div class="record-group"><div class="record-group-head">未归类</div>' + rest.map(row).join('') + '</div>';
    }
    html += '<div class="record-group"><div class="record-group-head">自主摘录 · '+state.notes.length+'</div><p class="note-help">可摘录网页文字，也可手工记事。</p><button type="button" class="mbtn" id="note-new">添加摘录 / 调查笔记</button>'+state.notes.map((n,i)=>'<div class="note-entry"><b>'+escapeHtml(n.kind)+'</b><p>'+escapeHtml(n.text)+'</p><small>'+escapeHtml(n.comment)+'</small><div><button class="btn-old" data-note-edit="'+i+'">编辑</button><button class="btn-old" data-note-source="'+i+'">查看来源</button></div></div>').join('')+'</div>';
    html += '<div class="record-group audit-entry"><div class="record-group-head">资料对照与疑问 · '+(state.ending?'已归档':availableReviewPrompts().length?'共 '+availableReviewPrompts().length+' 项':'暂无')+'</div><p class="note-help">对照原文、整理时间线，也可以记录人物关系。</p><button type="button" class="mbtn" id="record-audit">打开调查工作台</button></div>';
    const recovered=Object.keys(RECOVERY_ALL).filter(recoverySeen);
    if(recovered.length)html+='<div class="record-group"><div class="record-group-head">恢复端异常记录 · '+recovered.length+'</div><p class="note-help">来源未核实。</p><button type="button" class="mbtn" id="recovery-worksheet-entry">对照异常记录</button>'+recovered.map(id=>`<button type="button" class="record-item" data-recovery-record="${id}"><span class="record-order">!</span><span class="record-copy"><b>${RECOVERY_ALL[id].title}</b><small>${RECOVERY_ALL[id].source}</small></span></button>`).join('')+'</div>';
    if(relayRead())html+='<div class="record-group"><div class="record-group-head">本地残留文件</div><button type="button" class="record-item" id="recovery-relay-entry"><span class="record-order">LOG</span><span class="record-copy"><b>relay-08.log</b><small>转接表 / 未验证</small></span></button></div>';
    const trail=(Array.isArray(state.flags.visitTrail)?state.flags.visitTrail:[]).filter(r=>state.seenRoutes.includes(r)&&(PAGES[r]||HIDDEN[r]));
    if(trail.length)html+='<details class="edition-visit-trail"><summary>最近查阅 · '+trail.length+' 页</summary>'+trail.map(r=>'<button type="button" class="record-item" data-record-route="'+escapeHtml(r)+'"><span class="record-copy"><b>'+escapeHtml(routeTitle(r))+'</b><small>'+escapeHtml(fakeUrl(r))+'</small></span></button>').join('')+'</details>';
    html += '<div class="record-guide"><button type="button" class="mbtn" id="record-guide">卡住了？查看提示</button></div>';
    list.innerHTML = html;
    $$('.record-item[data-record-route]', list).forEach(el => el.addEventListener('click', () => {
      closeDrawer();
      navigate(el.dataset.recordRoute);
    }));
    $('#recovery-relay-entry',list)?.addEventListener('click',()=>{closeDrawer();showRelayLog();});
    $('#recovery-worksheet-entry',list)?.addEventListener('click',()=>{closeDrawer();openRecoveryWorksheet();});
    $$('[data-recovery-record]',list).forEach(b=>b.onclick=()=>{closeDrawer();showRecoveryRecord(b.dataset.recoveryRecord);});
    const noteNew=$('#note-new',list);if(noteNew)noteNew.addEventListener('click',()=>openNotebookEditor(null,pendingSelection));
    $$('[data-note-edit]',list).forEach(b=>b.addEventListener('click',()=>openNotebookEditor(+b.dataset.noteEdit)));
    $$('[data-note-source]',list).forEach(b=>b.addEventListener('click',()=>{const n=state.notes[+b.dataset.noteSource];if(n){closeDrawer();navigate(n.route);}}));
    $('#record-audit', list)?.addEventListener('click', openReviewDesk);
    const guide = $('#record-guide', list);
    if (guide) guide.addEventListener('click', showInvestigationHint);
    const count = $('#record-count');
    if (count) count.textContent = String(state.info.length);
  }

  function currentHint() {
    if(state.ending)return ['这次签版已经结束，原网页和调查笔记仍可回看。','后续存档中保留了公开版本与本次调查记录。','从结局页选择回看存档；重新调查会另行询问是否清除当前进度。'];
    const caseStarted=['date_real','page3','victim_name','pattern','original'].some(has)||state.flags.lookupIncident0311===true||materialRead('incident')||materialRead('inspection');
    const topicFound=has('thread_real')||state.flags.lookupThread1107===true||state.seenRoutes.includes('/forum/recover?NQ-1107');
    if(!state.seenRoutes.includes('/portal/obituaries/preview')&&!topicFound&&!caseStarted)return ['恢复工作站发现了一份待签讣告，可以先核对名字和刊发日期。','晚报首页上方有恢复记录，能打开那份预览。','回到晚报首页，点击“查看待签讣告”。'];
    if(!state.seenRoutes.includes('/forum/recover?NQ-1107')&&!caseStarted)return [
      '论坛里提到一条被删除的主题，原帖编号还在。',
      '记下那条主题的 NQ 编号，到站务公告查询留存副本。',
      '论坛首页可找到 NQ-1107，在站务公告的本地查询框中输入该编号。'
    ];
    if(!has('date_real')&&!has('page3')&&!has('victim_name')&&!materialRead('incident'))return [
      '集团项目页上的日期未必是事故发生日，还可以找另一份当时的记录。',
      '南桥公交的17路页面保留了2005年的停运公告，带下划线的日期可以记入笔记。',
      '记下17路页面的2005-03-11，再打开档案馆页顶“恢复端附存资料”，进入工作资料目录按日期查询。'
    ];
    if(has('victim_name')&&!has('page3')&&!has('date_real'))return [
      '死者身份已有记录，缺页的来源还需要核对。',
      '工作资料目录中的2005年3月档案汇编保留了复印材料与缺页说明。',
      '打开2005年3月档案汇编，核对其中的消防验收记录并将第3页记入笔记。'
    ];
    if(!has('victim_name')||!has('page3'))return [
      '事故报告的姓名和缺页情况还没核齐，可以先对照留存副本。',
      '报告里的涂黑姓名可与源文件核对，第三页另有报社复印件。',
      '在事故报告中点击“核对涂黑处与源文件”，将第3页记录记入笔记，再打开A-17复印件复核。'
    ];
    if(!has('pattern'))return [
      '南桥站附近还有几起失踪，日期和失物值得放在一起看。',
      '工作资料目录的B-09保留了三案记录，公交失物登记也有相应日期。',
      '从工作资料目录打开B-09，将“三个失踪夜”记入调查笔记。'
    ];
    if(!materialRead('interview'))return [
      '清样引用了夜班工人的笔录，签发前还要看他的原话。',
      'B-09的结案材料附有询问笔录，节选后面能找到全文。',
      '从工作资料目录打开B-09结案材料，进入询问笔录，再点击全文链接。已登录后台的话，读完后可以直接回去核验。'
    ];
    if(state.flags.cmsRole!=='editor'&&(!has('admin_user')||!has('employee_id')))return [
      '材料已经能相互对照，接下来要找能处理清样的编辑账号。',
      '总编辑的姓名在讣告和停刊公告上，相关工号可查工资表或人员登记。账号与密码可以直接填写。',
      '从晚报页脚打开“本站管理”，使用zhengwei和0311登录；维护账号不能签版。'
    ];
    if(state.flags.cmsRole!=='editor')return [
      '目前还没有进入可签版的编辑会话。',
      '后台的维护账号只有查阅权限，请使用材料中的总编辑账号。',
      '打开本站管理，以zhengwei和0311登录。'
    ];
    if(!has('original'))return [
      '四项材料已经齐备，可以回后台重新核验。',
      '编辑会话还在，不用再输入账号，稿件管理上方有“待签清样”。',
      '回到后台点击“待签清样”，或在清样待核页点击“重新核验并打开清样”。'
    ];
    if(!state.flags.read_witness_request)return [
      '原稿已经能签，证人还有一封关于发表方式的来信。',
      '博客留言本中的赵敏通向论坛资料，她的站内信还没读。',
      '打开赵敏的论坛资料，阅读站内信，再回清样核对新增的证人保护版。'
    ];
    return ['材料已经齐备，可以逐份核对待签文本。','原稿保留实名附录，证人保护版隐去可识别身份，删改版与撤版也有各自的后果。','回到最后一版，读完各份清样后再决定；调查笔记不会随稿件公开。'];
  }

  function showInvestigationHint() {
    closeDrawer();
    const hints = currentHint();
    let level = 0;
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">OPTIONAL GUIDANCE</div>
      <h2>调查提示</h2>
      <p id="hint-copy" style="min-height:74px;line-height:1.9"></p>
      <div class="modal-actions"><button class="mbtn" data-hint="0">一点方向</button><button class="mbtn" data-hint="1">下一步</button><button class="mbtn" data-hint="2">明确操作</button></div>
    `);
    const copy = $('#hint-copy', wrap);
    const show = (n) => { level = n; copy.textContent = hints[level]; };
    $$('[data-hint]', wrap).forEach(b => b.addEventListener('click', () => show(Number(b.dataset.hint))));
    show(0);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

   
  function openModal(html, body = false) {
    closeModal();
    lastFocused = document.activeElement;
    const wrap = document.createElement('div');
    wrap.className = 'overlay';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.innerHTML = `<div class="modal" tabindex="-1">${html}</div>`;
    document.body.appendChild(wrap);
    wrap.addEventListener('click', (e) => {
      if (e.target === wrap) closeModal();
    });
    const close = $('.modal-close', wrap);
    if (close) close.addEventListener('click', closeModal);
    const modal = $('.modal', wrap);
    const heading=$('h2',modal);if(heading){heading.id='active-dialog-title';wrap.setAttribute('aria-labelledby',heading.id);}
    const target = $('button:not([disabled]), input, select, a[href]', modal);
    if (target) target.focus();
    else if (modal) modal.focus();
    return wrap;
  }

  function closeModal() {
    const had = $$('.overlay').length > 0;
    $$('.overlay').forEach(el => el.remove());
    if (had && lastFocused && lastFocused.isConnected) {
      try { lastFocused.focus(); } catch (e) {   }
    }
    lastFocused = null;
  }


  // Voluntary support, deliberately independent of investigation saves and endings.
  const SUPPORT_KEYS={prompt:'mingri_support_prompted_v1',paid:'mingri_support_ack_v1'};
  const supportMemory=new Set();
  let supportActiveSeconds=0, supportLastTick=Date.now(), supportLastAction=0, supportWindowUntil=0, supportNavigationUntil=0;
  function supportRead(key){
    if(supportMemory.has(key))return true;
    for(const kind of ['localStorage','sessionStorage']){try{if(window[kind].getItem(key))return true;}catch(e){}}
    try{return document.cookie.split(';').some(x=>x.trim().startsWith(key+'='));}catch(e){return false;}
  }
  function supportWrite(key){
    supportMemory.add(key);
    for(const kind of ['localStorage','sessionStorage']){try{window[kind].setItem(key,'1');}catch(e){}}
    try{document.cookie=key+'=1; Max-Age=31536000; path=/; SameSite=Lax';}catch(e){}
  }
  function showSupport(){
    if(horrorRun||$('.print-overlay')||$('.v449-support-dialog'))return;
    dismissBrowserPopups();closeDrawer();
    const acknowledged=supportRead(SUPPORT_KEYS.paid);
    const wrap=openModal(`<button class="modal-close" aria-label="关闭打赏窗口">×</button>
      <div class="v449-support-head"><span>abc studio · 读者来信</span><span>自愿支持 / 01</span></div>
      <h2>请作者喝杯茶</h2>
      <div class="v449-support-grid"><figure class="v449-pay-slip"><img src="assets/support-qr.png" alt="作者提供的支付宝收款二维码"><figcaption>支付宝扫码 · 自愿支持 1 元</figcaption></figure>
      <div class="v449-support-copy"><p>你好呀，做《明日讣告》的时候，我翻了不少老网页，也花了很长时间整理那些报纸、帖子和线索。</p><p>如果你喜欢这样的游戏，愿意的话可以用一块钱请我喝杯茶，攒着慢慢做下一部 (´▽｀)</p><p>不打赏也能玩到所有结局，关掉这个窗口继续查就好。</p></div></div>
      <div class="v449-support-note">${acknowledged?'谢谢你之前的支持！':'收款由支付宝完成，游戏不会读取交易信息。'}</div>
      <div class="modal-actions"><button class="mbtn" data-support-later>继续游戏</button><button class="mbtn primary" data-support-ack>${acknowledged?'已经支持过啦':'我已支持'}</button></div><small class="v449-support-foot">本作仅有这一次自动提示，支持记录保存在当前浏览器。</small>`);
    wrap.classList.add('v449-support-dialog');supportWrite(SUPPORT_KEYS.prompt);
    $('[data-support-later]',wrap).onclick=closeModal;
    $('[data-support-ack]',wrap).onclick=()=>{supportWrite(SUPPORT_KEYS.paid);closeModal();showSupportThanks();};
  }
  function showSupportThanks(){
    const msg=document.createElement('div');msg.className='v449-thanks-toast';msg.setAttribute('role','status');msg.textContent='收到你的心意啦，谢谢！';document.body.append(msg);setTimeout(()=>msg.remove(),2600);
  }
  function maybeSupportTick(){
    const now=Date.now(),dt=Math.min(1.5,Math.max(0,(now-supportLastTick)/1000));supportLastTick=now;
    if(supportRead(SUPPORT_KEYS.prompt)||supportRead(SUPPORT_KEYS.paid)||state.ending||document.hidden||$('#game').classList.contains('hidden')||$('#game').classList.contains('browser-minimized')||!$('#loading').classList.contains('hidden')||!currentRendered)return;
    if(horrorRun||horrorPending||$('.overlay')||$('.print-overlay')||$('#drawer').classList.contains('open')||$('#bookmarks-menu')&&!$('#bookmarks-menu').classList.contains('hidden'))return;
    supportActiveSeconds+=dt;
    if(!supportWindowUntil||now>supportWindowUntil)return;
    if(supportLastAction>supportWindowUntil-4500||$('#browser-menubar details[open]')||$('#mobile-browser-menu')?.getAttribute('aria-expanded')==='true'||window.getSelection()?.toString().trim()){supportWindowUntil=0;return;}
    if(!/^\/(portal|forum|blog|bus|company|archive)(?:\/|$)/.test(state.route)||$('[data-horror-event]:not([data-horror-event="E01"])', $('#viewport'))||now-lastMajorEnd<12000||now-supportLastAction<1600||document.activeElement?.matches('input,textarea,select,[contenteditable=true]'))return;
    supportWindowUntil=0;showSupport();
  }
  function authorCard(){return `<aside class="v449-author"><div class="v449-author-head"><span>作者的下一期</span><span class="v449-red-stamp">小红书</span></div><div class="v449-author-grid"><figure><a class="v449-qr-open" href="assets/author-search-qr.png" target="_blank" rel="noopener noreferrer" aria-label="查看原始小红书个人主页二维码"><img src="assets/author-search-qr.png" alt="abc studio 小红书个人主页二维码，账号 9415441338"></a><figcaption>扫码关注 · 点击查看大图</figcaption></figure><div><strong>abc studio</strong><p>如果想看看下一部游戏，或者想聊聊这次的调查，欢迎来小红书找我。</p><p>小红书号：<b>9415441338</b></p><a href="https://www.xiaohongshu.com/search_result?keyword=9415441338&amp;type=51" target="_blank" rel="noopener noreferrer">打开小红书搜索 ↗</a><small>也可以直接在 App 里搜索上面的小红书号。</small></div></div></aside>`;}

  function showWarning(onConfirm) {
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">游玩前请阅读</div>
      <h2>内容提示</h2>
      <p>故事涉及失踪、死亡、火灾与工伤，部分页面会出现遗像、暗红色图像及模拟威胁文字。如果不喜欢这类演出，可以在下方关闭，不影响线索获取。</p>
      <ul class="warning-list">
        <li>建议 16 岁以上游玩。</li>
        <li>异常弹窗和系统错误都是游戏演出，不会操作你的设备。可按 Esc 或点击“结束演出”退出。</li>
        <li>所有人物、机构、地点与事件均为虚构。</li>
      </ul>
      <label class="v424-warning-choice"><input type="checkbox" id="warning-horror" ${!state.settings.horrorConfigured||state.settings.horrorImages?'checked':''}> 显示惊悚图像（取消后以文字替代）</label>
      <label class="v424-warning-choice"><input type="checkbox" id="warning-horror-motion" ${state.settings.horrorMotion?'checked':''}> 播放惊悚动态演出（关闭后直接显示文字记录）</label>
      <div class="modal-actions">
        <button class="mbtn primary" id="warning-ok">继续</button>
        <button class="mbtn ghost" id="warning-cancel">返回</button>
      </div>
    `);
    const ok = $('#warning-ok', wrap);
    const cancel = $('#warning-cancel', wrap);
    if (ok) ok.addEventListener('click', () => { state.settings.horrorImages=$('#warning-horror',wrap).checked;state.settings.horrorMotion=$('#warning-horror-motion',wrap).checked;state.settings.horrorConfigured=true;applySettings();closeModal(); if (onConfirm) onConfirm(); });
    if (cancel) cancel.addEventListener('click', closeModal);
  }

  function showAbout() {
    openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">abc studio</div>
      <h2>游玩须知</h2>
      <p>2026年，你买下了沅川晚报废弃的网站域名，恢复了一份旧备份。</p>
      <p>原总编辑当天还在接受采访，恢复端却出现了拟于明日刊发的讣告。通过公开网页、归档资料与后台清样核对被改动的记录，最后由你决定如何处理待签清样。</p><p>本作含虚构惊悚图像和威胁文字；所有异常均发生于游戏内部。可在设置关闭惊悚图像。</p>
      <h3>操作</h3>
      <p>像平时上网一样浏览链接，留意署名、日期和编号。有些资料需要通过站内搜索或后台登录才能找到。点击标出的线索可以保存到调查笔记；如果不知道接下来查什么，可以在「工作站 → 调查笔记」里查看提示（手机端先打开菜单）。</p>
      <h3>制作</h3>
      <p>游戏不需要注册，调查记录仅保存在本机浏览器。故事中的机构、人物、地点与事件均为虚构，图片为生成式插图，并非真实新闻照片。</p>
      <div class="modal-actions"><button class="mbtn" id="about-close">关闭</button></div>
    `);
    const b = $('#about-close');
    if (b) b.addEventListener('click', closeModal);
  }

  function confirmReset(onConfirm) {
    const wrap=openModal(`<button class="modal-close" aria-label="关闭">×</button><div class="modal-kicker">LOCAL ARCHIVE · 重新建立工作副本</div><h2>清除本次调查？</h2><p>当前调查笔记、访问记录、签版结果都会被清除，之后无法恢复。字号和音量设置将保留。</p><div class="modal-actions"><button class="mbtn" id="reset-cancel">保留记录</button><button class="mbtn primary" id="reset-confirm">清除并重新开始</button></div>`);
    $('#reset-cancel',wrap).onclick=closeModal;
    $('#reset-confirm',wrap).onclick=()=>{closeModal();resetProgress();save();if(onConfirm)onConfirm();else{ $('.ending-screen')?.remove();$('#game').classList.add('hidden');$('#start-screen').classList.remove('hidden');refreshStart(); }};
  }
  function showSettings() {
    const s = state.settings;
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">SETTINGS</div>
      <h2>设置</h2>
      <div class="setting-row"><label for="set-volume">主音量</label><input id="set-volume" type="range" min="0" max="1" step="0.05" value="${s.volume}"></div>
      <div class="setting-row"><label for="set-crt">CRT 扫描线 / 颗粒</label><input id="set-crt" type="checkbox" ${s.crt ? 'checked' : ''}></div>
      <div class="setting-row"><label for="set-motion">动态效果</label><input id="set-motion" type="checkbox" ${s.motion ? 'checked' : ''}></div>
      <div class="setting-row"><label for="set-horror">惊悚图像</label><input id="set-horror" type="checkbox" ${s.horrorImages ? 'checked' : ''}></div>
      <div class="setting-row"><label for="set-horror-motion">惊悚动态演出</label><input id="set-horror-motion" type="checkbox" ${s.horrorMotion ? 'checked' : ''}></div>
      <div class="setting-row"><label for="set-font">字号</label><select id="set-font">
        <option value="normal" ${s.font === 'normal' ? 'selected' : ''}>正常</option>
        <option value="large" ${s.font === 'large' ? 'selected' : ''}>大号</option>
      </select></div>
      <div class="setting-row"><span>清除存档</span><button class="mbtn" id="set-clear">清除</button></div>
      <p style="margin-top:14px;font-size:var(--fs-xs);color:#6f6557">本作没有云端存档。普通刷新保留进度；若需重新调查，请使用清除存档。清除浏览器数据会丢失进度。</p>
      <div class="modal-actions"><button class="mbtn primary" id="set-close">完成</button></div>
    `);
    const vol = $('#set-volume', wrap);
    const crt = $('#set-crt', wrap);
    const motion = $('#set-motion', wrap);
    const font = $('#set-font', wrap);
    $('#set-horror',wrap)?.addEventListener('change',e=>{state.settings.horrorImages=e.target.checked;state.settings.horrorConfigured=true;applySettings();save();});
    $('#set-horror-motion',wrap)?.addEventListener('change',e=>{state.settings.horrorMotion=e.target.checked;save();});
    const clear = $('#set-clear', wrap);
    const close = $('#set-close', wrap);
    if (vol) vol.addEventListener('input', () => {
      state.settings.volume = Number(vol.value);
      if (masterGain && !muted) masterGain.gain.value = state.settings.volume;
      save();
    });
    if (crt) crt.addEventListener('change', () => {
      state.settings.crt = crt.checked;
      document.body.classList.toggle('no-crt', !crt.checked);
      save();
    });
    if (motion) motion.addEventListener('change', () => {
      state.settings.motion = motion.checked;
      document.body.classList.toggle('no-motion', !motion.checked);
      save();
    });
    if (font) font.addEventListener('change', () => {
      state.settings.font = font.value;
      document.documentElement.dataset.font = font.value;
      save();
    });
    if (clear) clear.addEventListener('click', () => {
      confirmReset();
    });
    if (close) close.addEventListener('click', closeModal);
  }

   
  let pendingSelection="";
  function openDrawer() {
    const sel=window.getSelection();if(sel&&sel.anchorNode&&$('#viewport').contains(sel.anchorNode)&&sel.toString().trim())pendingSelection=sel.toString().trim().slice(0,1200);
    const d = $('#drawer');
    if (!d) return;
    dismissBrowserPopups();
    d.classList.add('open');
    d.setAttribute('aria-hidden', 'false');
    renderRecords();
    const c = $('#drawer-close');
    if (c) c.focus();
  }
  function closeDrawer() {
    const d = $('#drawer');
    if (!d) return;
    const was = d.classList.contains('open');
    d.classList.remove('open');
    d.setAttribute('aria-hidden', 'true');
    if (was) {
      const b = matchMedia('(max-width:680px)').matches ? $('#mobile-browser-menu') : $('#browser-tools-menu summary');
      if (b) b.focus();
    }
  }

   
  function parseHash() {
    const h = location.hash.replace(/^#/, '');
    return normalizeRoute(h || '/portal');
  }

  const TAB_ICONS = {portal:'<path fill="#fff" d="M2 3h12v10H2z"/><path stroke="#be3026" stroke-width="1.5" d="M4 5h8M4 8h8M4 10h5"/>',forum:'<path fill="#fff" d="M1 2h11v8H6l-3 3V10H1z"/><path fill="#e6b336" d="M6 5h9v7h-2v3l-4-3H6z"/>',blog:'<path fill="#e8eccb" d="M2 3h11v11H2z"/><path stroke="#69924a" stroke-width="2" d="M5 6h6M5 9h6M5 12h4"/>',bus:'<rect x="2" y="2" width="12" height="11" rx="2" fill="#fff"/><path fill="#357b70" d="M4 4h8v4H4z"/><circle cx="5" cy="13" r="2" fill="#253d44"/><circle cx="11" cy="13" r="2" fill="#253d44"/>',company:'<path fill="#fff" d="M2 14V6h4V2h4v5h4v7z"/><path stroke="#c04537" d="M7 4v8M11 9v3"/>',archive:'<path fill="#f7e8b6" d="M1 4h6l1 2h7v8H1z"/><path stroke="#855b28" d="M3 9h10M3 11h10"/>'};
  const tabIcon=site=>`<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">${TAB_ICONS[site]||'<path fill="#fff" d="M3 1h7l3 3v11H3z"/>'}</svg>`;

  function tabDisplayTitle(tab) {
    if(tab.site==='portal' && tab.route==='/portal')return '沅川晚报 · 今日 8 版';
    const siteTitles={forum:'沅川论坛',blog:'林秋的博客',bus:'南桥公交',company:'南桥建设集团',archive:'市城建档案馆'};
    const routeName=tab.title||routeTitle(tab.route);
    return siteTitles[tab.site] && routeName===siteTitles[tab.site] ? siteTitles[tab.site] : routeName;
  }

  function renderTabs() {
    const list = $('#tab-list');
    if (!list) return;
    list.innerHTML = state.tabs.map(tab => {
      const active = tab.id === state.activeTabId;
      const label=tabDisplayTitle(tab);
      return '<div class="browser-tab' + (active ? ' active' : '') + '" data-site="' + tab.site + '">' +
        '<button type="button" class="tab-select" role="tab" aria-selected="' + active + '" data-tab-id="' + escapeHtml(tab.id) + '" title="' + escapeHtml(fakeUrl(tab.route)) + '">' +
        '<span class="tab-favicon" aria-hidden="true">' + tabIcon(tab.site) + '</span>' +
        '<span class="tab-label">' + escapeHtml(label) + '</span></button>' +
        '<button type="button" class="tab-close" data-close-tab="' + escapeHtml(tab.id) + '" aria-label="关闭标签页：' + escapeHtml(label) + '"' + (state.tabs.length === 1 ? ' disabled' : '') + '>×</button></div>';
    }).join('');
    const selected=list.querySelector('.browser-tab.active');
    if(selected){const left=selected.offsetLeft-list.offsetLeft; if(left<list.scrollLeft)list.scrollLeft=left;else if(left+selected.offsetWidth>list.scrollLeft+list.clientWidth)list.scrollLeft=left+selected.offsetWidth-list.clientWidth;}
    const closeCommand=$('[data-browser-command="close-tab"]');if(closeCommand)closeCommand.disabled=state.tabs.length<=1;
  }

  function activateTab(id) {
    dismissBrowserPopups();
    if (id === state.activeTabId) return;
    const tab = state.tabs.find(t => t.id === id);
    if (!tab) return;
    rememberScroll();
    state.activeTabId = tab.id;
    renderRoute(tab.route, true);
  }

  function closeTab(id) {
    if (state.tabs.length <= 1) return;
    const index = state.tabs.findIndex(t => t.id === id);
    if (index < 0) return;
    const wasActive = id === state.activeTabId;
    if (wasActive) rememberScroll();
    state.tabs.splice(index, 1);
    if (wasActive) {
      const next = state.tabs[Math.min(index, state.tabs.length - 1)];
      state.activeTabId = next.id;
      renderRoute(next.route, true);
    } else {
      renderTabs(); save();
    }
  }

  function tabGo(delta) {
    dismissBrowserPopups();
    const tab = activeTab();
    if (!tab) return;
    const next = tab.historyIndex + delta;
    if (next < 0 || next >= tab.history.length) return;
    rememberScroll();
    tab.historyIndex = next;
    tab.route = tab.history[next];
    tab.site = routeSite(tab.route);
    renderRoute(tab.route, true);
  }

  function navigate(route) {
    dismissBrowserPopups();
    let r = normalizeRoute(route);
    if (r === '/archive/doc/A-17' && !has('page3')) r = '/archive/report-full';
    ensureTabs();
    rememberScroll();
    let tab = activeTab();
    const site = routeSite(r);
    if (tab.site !== site) {
      tab = state.tabs.find(t => t.site === site);
      if (!tab) {
        tab = createTab(r);
        state.tabs.push(tab);
      }
      state.activeTabId = tab.id;
    }
    if (tab.route !== r) {
      tab.history = tab.history.slice(0, tab.historyIndex + 1);
      tab.history.push(r);
      if (tab.history.length > 60) tab.history.shift();
      tab.historyIndex = tab.history.length - 1;
      tab.route = r;
    }
    tab.site = site;
    renderRoute(r, true);
  }

  function applyCompanyCrumb(root, page) {
    const body = $('.company-body', root);
    if (!body) return;
    const name = String(page.title || '').split(' - ')[0];
    const crumb = document.createElement('div');
    crumb.className = 'company-crumb';
    crumb.innerHTML = '<a href="#" class="navlink" data-route="/company">南桥建设集团</a> / <span>' + name + '</span>';
    body.insertBefore(crumb, body.firstChild);
  }

  // V4.9B: normal 2009 web assets are cropped into independent, compressed files.
  // No image contains political slogan banners. No new mystery clues or fake navigation.
  function applyV49B(root, route, siteKey) {
    const site = $('.site', root);
    if (!site) return;
    const imageFiles={city_river:'assets/life2009/city_river_mast.webp',city_building:'assets/portal_site_2009.jpg',rainy_bus:'assets/bus_stop_2009.jpg',market_rain:'assets/life2009/market_full.webp',school_running:'assets/life2009/school_track.webp',company_site:'assets/life2009/company_cranes.webp',company_staff:'assets/life2009/company_staff.webp',company_bridge:'assets/site_workers_2009.jpg',gov_facade:'assets/life2009/archive_mast_city.webp',gov_archive:'assets/archive_room_2009.jpg',gov_file:'assets/archive_folder.jpg',bus_road:'assets/life2009/bus_road.webp',blog_desk:'assets/life2009/blog_desk.webp'};
    const img = (name, alt) => `<img src="${imageFiles[name]||`assets/life2009/${name}.webp`}" alt="${alt}" loading="lazy" decoding="async">`;
    const tile = (r, name, text) => `<figure class="v49b-picture">${navLink(r,img(name,text))}<figcaption>${navLink(r,text)}</figcaption></figure>`;
    const insertAfter = (target, html) => target && target.insertAdjacentHTML('afterend', html);
    if (siteKey === 'portal') {
      $('.portal-mast',site)?.classList.add('v49b-mast-photo');
      if(route === '/portal') {
        // Ordinary local photos with real destinations; not a second set of crime clues.
        const photo = $('.v49-picture',site);
        const mainPhotos = photo?.querySelectorAll('.v49-photo img');
        if(mainPhotos?.[0])mainPhotos[0].src='assets/portal_site_2009.jpg';
        if(mainPhotos?.[1])mainPhotos[1].src='assets/life2009/market_full.webp';
        const strip = `<section class="v49b-photo-news" aria-label="本地生活图闻"><h3>图片看沅川 <small>街坊随拍 · 民生现场 · 校园动态</small></h3><div class="v49b-photo-row">${tile('/portal/local/1','market_rain','东门菜场雨后街景')}${tile('/portal/local/6','school_running','市一中秋季运动会（11月6日补图）')}${tile('/portal/local/23','old_market','南桥老街生活影像')}${tile('/portal/local/4','blog_sunset','河东傍晚风光 · 配图')}</div></section>`;
        const newsGrid=$('.v49-portal-grid',site);
        // The lead stories belong in the first screen, not below a large photo gallery.
        insertAfter(newsGrid||$('.v49-banners',site),strip);
      }
    }
    if(siteKey === 'forum') {
      // Each chosen member keeps the same photo across replies and profile pages.
      const avatars={0:'avatar_cat',2:'avatar_sky',3:'avatar_dog',4:'avatar_sunset',5:'avatar_blackcat',8:'avatar_flower',10:'avatar_sunset',12:'avatar_guitar',16:'avatar_coffee',19:'avatar_lotus'};
      $$('img[src*="member-"]',site).forEach(el=>{
        const match=el.getAttribute('src')?.match(/member-(\d+)\.svg/);
        if(match&&avatars[Number(match[1])])el.src=`assets/life2009/${avatars[Number(match[1])]}.webp`;
      });
      $('.forum-head',site)?.classList.add('v49b-forum-mast');
    }
    if(siteKey === 'blog') {
      const blogMast=$('.life-blog-head',site);if(blogMast){blogMast.classList.add('v49b-blog-mast','v422-blog-mast');blogMast.insertAdjacentHTML('beforeend','<div class="v422-blog-photo"><img src="assets/life2009/blog_flower_window.webp" alt="窗台上的花"><span>窗前 · 09年秋</span></div><span class="v422-blog-template">☆ 我的主页　|　2009 秋</span>');}
      const clip=$('.v49-blog-clip',site);
      if(clip){
        const shots=clip.querySelector('div');
        if(shots)shots.innerHTML=img('blog_window_cat','家中窗台上的猫')+img('blog_desk','书桌上的旧电脑与茶杯');
        const text=clip.querySelector('a[data-route="/blog/album"]');
        if(text)text.textContent='翻看旧相册 »';
      }
      if(route === '/blog') {
        const main=$('.blog-main',site), title=main?.querySelector('h2');
        if(title)title.insertAdjacentHTML('afterend',`<div class="v49b-blog-snapshot">${navLink('/blog/album',img('blog_bicycle','巷口的自行车'))}<p>最近拍的几张照片，总算从相机里导出来了。　${navLink('/blog/album','去看看 »')}</p></div>`);
      }
      if(route === '/blog/album') {
        const board=$('.v49-scrapbook',site);
        if(board) board.innerHTML=[['blog_window_cat','窗台上的猫'],['blog_bookshelf','书柜和旧书'],['blog_bicycle','巷口停着的自行车'],['blog_hydrangea','窗台的花'],['blog_desk','书桌上的旧电脑'],['blog_sunset','傍晚的天']].map(([n,t])=>`<figure>${img(n,t)}<figcaption>${t}</figcaption></figure>`).join('');
      }
      if(route.startsWith('/blog/post/')) {
        const heading=$('.blog-post h2',site)?.textContent||'';
        const post=$('.blog-post',site);
        const art=heading.includes('猫')?['blog_window_cat','窗台上的黄猫（摄于2009年）']:heading.includes('电脑')?['blog_desk','单位淘汰下来的旧电脑']:null;
        if(art&&post){const after=post.querySelector('.post-meta');insertAfter(after,`<figure class="v49b-personal-photo">${img(art[0],art[1])}<figcaption>${art[1]} · 林秋相册</figcaption></figure>`);}
      }
    }
    if(siteKey === 'company' && route === '/company') {
      const banner=$('.v46-corp-banner',site);banner?.classList.add('v49b-company-banner');
      // Real company news and projects: illustrations are documentary-style photographs.
      const thumbs=$$('.v49-photo img',site);
      for(const el of thumbs){const alt=el.alt||'';if(alt.includes('人员'))el.src='assets/life2009/company_staff.webp';else if(alt.includes('工程建设'))el.src='assets/portal_site_2009.jpg';else if(alt.includes('项目')||alt.includes('南桥花园'))el.src='assets/company_project_2009.jpg';}
      const quick=$('.v49-corp-quick',site);
      insertAfter(quick,`<section class="v49b-company-visual" aria-label="集团经营与职工影像">${tile('/company/projects','company_site','在建工程现场')}${tile('/company/catalog/4','company_staff','项目人员交流')}${tile('/company/projects','company_bridge','项目现场巡查')}${tile('/company/gallery','company_awards','集团荣誉与资质')}</section>`);
    }
    if(siteKey === 'archive') {
      $('.archive-head',site)?.classList.add('v49b-archive-head');
      if(route === '/archive') {
        const first=$('.v49-gov-strip',site);
        insertAfter(first,`<div class="v49b-archive-photos" aria-label="档案馆图片"><figure>${navLink('/archive/map',img('gov_facade','城建档案馆馆舍'))}<figcaption>${navLink('/archive/map','馆舍与位置')}</figcaption></figure><figure>${navLink('/archive/catalog',img('gov_archive','开放库房整理'))}<figcaption>${navLink('/archive/catalog','馆藏目录')}</figcaption></figure><figure>${navLink('/archive/reading-room',img('gov_file','工程档案案卷'))}<figcaption>${navLink('/archive/reading-room','档案查阅服务')}</figcaption></figure></div>`);
        const lead=$('.v49-gov-lead .v49-photo img',site);if(lead)lead.src='assets/archive_room_2009.jpg';
      }
    }
    if(siteKey === 'bus' && route === '/bus') {
      const service=$('.v49-bus-service',site);
      if(service){service.classList.add('v420-transit');const busHead=$('.bus-head',site);if(busHead){busHead.classList.add('v420-transit-head','v422-bus-mast');busHead.insertAdjacentHTML('afterbegin','<span class="v422-bus-brand" aria-hidden="true"><svg viewBox="0 0 72 48" width="68" height="45"><path d="M2 38Q11 3 44 4L62 4Q36 14 23 38Z" fill="#247c65"/><path d="M22 42Q40 15 69 12L61 29 37 42Z" fill="#277ab2"/><path d="M10 39L60 39" stroke="#fff" stroke-width="2"/></svg></span><span class="v422-bus-mast-photo" aria-hidden="true"></span>');}service.insertAdjacentHTML('afterbegin',`<div class="v49b-bus-image">${navLink('/bus/lines',img('bus_road','南桥公交运营车辆'))}<span>南桥公交 · 乘客服务</span></div>`);const icons=['<rect x="5" y="3" width="22" height="21" rx="3" fill="#4f9bad" stroke="#22546b"/><rect x="8" y="6" width="16" height="9" fill="#e8f5ff"/><path d="M8 19h4m8 0h4" stroke="#fff" stroke-width="3"/><path d="M9 24v4m14-4v4" stroke="#304b55" stroke-width="4"/>','<rect x="3" y="7" width="26" height="18" rx="2" fill="#e1b65c" stroke="#8a6330"/><path d="M3 12h26" stroke="#8c6535" stroke-width="4"/><rect x="7" y="17" width="7" height="5" fill="#fff3cf"/><path d="M19 19h6" stroke="#fff" stroke-width="2"/>','<rect x="5" y="10" width="22" height="17" rx="2" fill="#689ab6" stroke="#365a72"/><path d="M11 10V6h10v4M5 17h22" fill="none" stroke="#365a72" stroke-width="2"/><rect x="14" y="15" width="4" height="5" fill="#f6dd92"/>','<path d="M5 12Q16 2 27 12l-2 5-6-2v-4h-6v4l-6 2z" fill="#47917d" stroke="#245b4c"/><path d="M9 18h14l3 9H6z" fill="#7ab6a1" stroke="#245b4c"/><circle cx="16" cy="22" r="3" fill="#fff"/>'];$$('.v49-bus-buttons b',service).forEach((b,i)=>{b.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32">'+icons[i]+'</svg>';});}
    }
  }

  function composeSiteHtml(route, page) {
    const tpl = document.createElement('div');
    tpl.innerHTML = page.render(state);
    // This is a 2026 recovery-side preview, not a dated masthead from the 2009 public site.
    if((route==='/portal/obituaries/preview'||route==='/search') && page===PAGES[route]){ensureH1(tpl,page.title);return tpl;}
    appendSiteFoot(tpl, route, page.site);
    appendSiteNav(tpl, page.site);
    markActiveNav(tpl, route);
    applySiteCrumb(tpl, page, route);
    if (page.site === 'forum') applyForumReply(tpl);
    applyPortalExtras(tpl, route);
    applyBlogExtras(tpl, route);
    if (page.site === 'company' && route !== '/company') applyCompanyCrumb(tpl, page);
    // Business navigation is added by page type, never by a text-length threshold.
    applyEraDetails(tpl, route, page.site);
    applySiteFrame(tpl, page.site);
    applyV49(tpl, route, page.site);
    applyV49B(tpl, route, page.site);
    applyPeriodDetail(tpl, route, page, state);
    applyEditionDetail(tpl, route, page, state);
    applyServiceDetail(tpl, route, page);
    markActiveNav(tpl, route);
    const nav=$('.portal-nav,.forum-nav,.life-blog-nav,.bus-nav,.company-nav,.archive-nav',tpl);
    if(nav){nav.classList.add('v415-site-nav');nav.insertAdjacentHTML('beforebegin','<button type="button" class="v415-nav-toggle" aria-expanded="false">本站栏目 <span aria-hidden="true">▾</span></button>');}
    ensureH1(tpl, page.title);
    return tpl;
  }

  // Distinct period-specific site furniture; these are normal 2009 website elements,
  // not clues or modern game overlays. All destinations are existing real routes.
  function applyEraDetails(root, route, key) {
    const site=$('.site',root);
    if(!site || $('.v41-era-details',site))return;
    const make=(className,html)=>{const el=document.createElement('div');el.className='v41-era-details '+className;el.innerHTML=html;return el;};
    if(key==='portal'){
      const mast=$('.portal-mast',site);
      if(mast){
        const strip=make('v41-news-strip','<span>欢迎访问沅川晚报网络版　|　2009年11月7日 星期六</span><span>新闻热线　·　民生资讯　·　报刊检索</span>');
        mast.before(strip);
        if(route==='/portal')mast.insertAdjacentHTML('beforeend','<a href="#" class="navlink v46-mast-ad" data-route="/portal/local/9"><span>市少年宫</span><b>周末书画班</b><small>补招消息 · 详情见本报</small></a>');
      }
      if(route==='/portal'&&!$('.v49-portal-home',site)){
        const ticker=$('.city-ticker',site);
        if(ticker){
          const ads=make('v41-small-ads',
          '<a href="#" class="navlink v41-ad-one" data-route="/portal/local/11"><b>新华书店秋季图书展</b><small>特价旧书 · 周末选购</small></a>'+
          '<a href="#" class="navlink v41-ad-two" data-route="/portal/local/2"><b>市图书馆借阅证换发</b><small>读书借阅 · 便民服务</small></a>'+
          '<a href="#" class="navlink v41-ad-three" data-route="/portal/local/4"><b>周末露天电影</b><small>河东广场 · 19:00</small></a>');
          ticker.insertAdjacentElement('afterend',ads);
          const aside=$('.city-home-grid > aside',site);
          if(aside)aside.insertAdjacentHTML('afterbegin','<div class="v46-portal-services"><b>实 用 查 询</b><div><a href="#" class="navlink" data-route="/portal/weather"><i aria-hidden="true">☀</i>天气</a><a href="#" class="navlink" data-route="/bus"><i aria-hidden="true">▣</i>公交</a><a href="#" class="navlink" data-route="/portal/tv"><i aria-hidden="true">▤</i>电视</a><a href="#" class="navlink" data-route="/portal/archive"><i aria-hidden="true">▧</i>旧刊</a></div></div>');
        }
      }
    }else if(key==='forum'){
      const head=$('.forum-head',site);
      if(head){head.classList.add('v41-bbs-mast');}
      if(route==='/forum'){
        const welcome=$('.life-bbs-welcome',site);
        if(welcome){
          welcome.after(make('v41-forum-note','<span class="v41-forum-notice-title">≡　论坛公告</span><span>新人发帖请先看版规；求助问题写清时间和地点。</span> <a href="#" class="navlink" data-route="/forum/recover">[站务与版规]</a>'));
        }
      }
    }else if(key==='blog'){
      const head=$('.life-blog-head',site);
      if(head){
        head.appendChild(make('v41-blog-deco','<span class="v41-deco-note">最近老值夜班 -_-<small>秋 · 2009年</small></span>'));
      }
      const side=$('.life-blog-side',site);
      if(side){
        side.insertAdjacentHTML('afterbegin','<div class="side-block v41-blog-notice"><h3>♡　我的小公告</h3><p>留言不用客气，来卖广告的就不回了。最近单位事情多，更新有一搭没一搭。</p><p class="v41-blog-mini">2009.10.16　秋</p></div>');
      }
    }else if(key==='bus'){
      const head=$('.bus-head',site);
      if(head)head.appendChild(make('v41-bus-label','<b>公交出行 · 便民服务</b><span>线路 / 票价 / 失物 / 服务监督</span>'));
    }else if(key==='company'){
      const head=$('.company-head',site);
      if(head){
        head.classList.add('v41-company-mast');
        head.appendChild(make('v41-company-ribbon','<span>始于1998</span><b>品质筑城　服务南桥</b>'));
        if(route==='/company'){
          const body=$('.company-body',site);
          if(body)body.insertAdjacentHTML('afterbegin','<div class="v46-corp-banner"><div><small>南桥建设集团　NANQIAO</small><strong>建一项工程　树一座丰碑</strong><span>房屋建筑 · 市政配套 · 公共建筑维修</span><a href="#" class="navlink" data-route="/company/projects">工程项目展示 &gt;&gt;</a></div></div>');
        }
      }
    }else if(key==='archive'){
      const head=$('.archive-head',site);
      if(head){
        head.appendChild(make('v41-archive-stamp','<span>沅川市</span><b>城市建设档案</b><small>档案公开 · 社会利用</small>'));
      }
    }
  }


  function applyV49(root, route, key) {
    const site=$('.site',root); if(!site)return;
    if(key==='portal'&&route==='/portal'){
      const mast=$('.portal-mast',site); if(mast){mast.querySelector('.v46-mast-ad')?.remove();mast.classList.add('v49-mast');mast.insertAdjacentHTML('beforeend','<div class="v49-mast-tag">沅川人的网上报纸<br><small>新闻 · 生活 · 服务</small></div>');}
    }
    if(key==='forum'&&route==='/forum'){
      const welcome=$('.life-bbs-welcome',site);
      if(welcome)welcome.insertAdjacentHTML('afterend','<div class="v49-bbs-guide"><div><b>论坛快捷入口</b>'+navLink('/forum/board/chat','茶馆')+navLink('/forum/board/food','美食')+navLink('/forum/board/rent','租房')+navLink('/forum/board/football','球迷')+'</div><div><b>社区公告</b>'+navLink('/forum/recover','站务与版规')+navLink('/portal','本地新闻')+'</div></div>');
    }
    if(key==='forum'&&route==='/forum'){
      const boards=$('.life-board-panel',site);
      const recent=[...LIFE_THREADS].sort((a,b)=>lifeTime(b,0).localeCompare(lifeTime(a,0))).slice(0,6);
      const hot=[...LIFE_THREADS].sort((a,b)=>b[6].length-a[6].length||b[2].localeCompare(a[2])).slice(0,6);
      const list=(ts,mode)=>'<ul>'+ts.map((t,i)=>'<li><span class="v415-rank">'+(i+1)+'</span>'+navLink(lifeThreadRoute(t),escapeHtml(t[4]))+'<small>'+(mode==='hot'?t[6].length+' 回复':lifeTime(t,0).slice(5,10))+'</small></li>').join('')+'</ul>';
      if(boards)boards.insertAdjacentHTML('beforebegin',`<div class="v415-bbs-front"><section><h3>最新发表</h3>${list(recent,'new')}</section><section><h3>热门主题</h3>${list(hot,'hot')}</section><aside><h3>同城生活</h3><a class="navlink v415-bbs-ad" href="#" data-route="/forum/board/rent"><b>房屋租售</b><small>合租 · 出租 · 求租</small></a><div class="v415-bbs-shortcuts">${navLink('/forum/board/food','吃喝玩乐')}${navLink('/forum/board/football','球迷天地')}${navLink('/forum/topic/16','电脑维修')}${navLink('/portal','本地新闻')}</div></aside><button type="button" class="v415-rank-toggle" aria-expanded="false">展开全部排行 ▾</button></div>`);
    }
    if(key==='forum'){
      const rows=site.querySelectorAll('.life-author');rows.forEach((el,i)=>{const u=el.querySelector('b')?.textContent||'';const n=Object.keys(LIFE_PROFILES).indexOf(u);if(n<0)return;const total=LIFE_THREADS.filter(t=>t[3]===u).length+LIFE_THREADS.reduce((c,t)=>c+t[6].filter(r=>r[0]===u).length,0);el.insertAdjacentHTML('beforeend',`<div class="v49-member-details">帖子 ${total}<br><span class="v49-status">●</span> 离线${n%5===0?'<br><span class="v49-medal">★ 热心会员</span>':''}</div>`);});
    }
    if(key==='blog'){
      const side=$('.life-blog-side',site);if(side){const first=side.querySelector('.life-blog-profile');if(first)first.insertAdjacentHTML('beforeend','<div class="v49-blog-stamps"><span>2004 开博</span><span>夜猫子</span></div>');side.insertAdjacentHTML('afterbegin','<div class="side-block v49-blog-clip"><h3>我的小画夹</h3><div><img src="assets/period/cat.svg" alt="猫咪小图"><img src="assets/period/tea.svg" alt="茶杯小图"></div>'+navLink('/blog/album','收藏的小图 »')+'</div>');}
      const nav=$('.life-blog-nav',site);if(nav)nav.insertAdjacentHTML('beforeend','　'+navLink('/blog/album','小画夹'));
    }
    if(key==='bus'&&route==='/bus'){
      const body=$('.bus-body',site);if(body)body.insertAdjacentHTML('afterbegin','<div class="v49-bus-service"><div><b>市民出行服务</b><small>线路查询　票价　运营公告</small></div><div class="v49-bus-buttons">'+[['/bus/lines','▣','查线路'],['/bus/fare','▤','IC卡'],['/bus/lost','◆','失物'],['/bus/complaint','☎','服务监督']].map(([r,i,t])=>`<a class="navlink" href="#" data-route="${r}"><b>${i}</b>${t}</a>`).join('')+'</div></div>');
    }
  }

  function applySiteFrame(root, siteKey) {
    if (!['portal', 'forum', 'blog', 'bus', 'company', 'archive'].includes(siteKey)) return;
    const siteEl = $('.site', root);
    if (!siteEl || siteEl.matches('.site-last,.site-404,.site-403') || $('.site-frame', siteEl)) return;
    const frame = document.createElement('div');
    frame.className = 'site-frame site-frame-' + siteKey;
    frame.setAttribute('data-frame-site', siteKey);
    while (siteEl.firstChild) frame.appendChild(siteEl.firstChild);
    siteEl.appendChild(frame);
  }

  // V4.25: in-game recovery-client interruption, never a browser/system popup.
  const RECOVERY_ALERTS = Object.freeze({
    E02:{source:'A-17 / 原卷宗调阅',title:'调阅中断',loading:'正在读取原卷宗附件',failure:'检测到重复登录',final:'第三页已退回',detail:'林秋也调阅过第三页\n她的清样还在',messages:['文件读取失败','会话已中断','A-17 访问异常','第三页还在','那页是谁给你的','别把它送到报社','她也查过这页','第八版留着她的名字']},
    E06:{source:'第 8 版 / 待签队列',title:'签发冲突',loading:'正在校验待签清样',failure:'检测到另一份未签发的稿件',final:'值班编辑已更换',detail:'上次签发未完成\n本次值班编辑已登录',messages:['签发队列冲突','校样锁定失败','待签稿件尚未关闭','上一会话没有退出','第八版还没签完','值班编辑已更换','签发人待填写','名字还空着']}
  });
  const RECOVERY_STATIC = Object.freeze({
    E01:{title:'明日的讣告',source:'待签队列 / 2026 恢复端',before:'2009 年原讣告栏记载林秋死亡；郑维条目不属于原站备份。',after:'2026 年 11 月 7 日公开报道记载郑维出席活动；恢复端 08 号模板出现他的待签讣告，拟刊次日，死亡日期与签发人为空。'},
    E03:{title:'不要回复',source:'博客 / 草稿收件箱',before:'2009 年博客正文与原评论仍然保留。',after:'未发送的回复内容为「林秋那张清样还在吗」「她走的那天没人收走」。草稿详情残留一张陌生头像；邮件没有实际发送。'},
    E04:{title:'末班车',source:'调度日志 / 附件缓存',before:'2005-03-11 雾天停运。2006-03-11、2007-08-02、2008-12-19 三个雾夜，末班正常，原日志均记南桥站无人下车；附记依次为伞、鞋、公交卡。次日失物登记可在公交网站核对。',after:'缓存消息为「末班车已经回场　站台还有三个人」。残留引用日期为 2006-03-11 / 2007-08-02 / 2008-12-19，恰与三条原日志对应；并非附件拍摄日期，也不能据此认定三人的身份或下落。附件车号缺失，转接文件名残留 relay-。'},
    E05:{title:'删除失败',source:'NQ-1107 / 恢复索引',before:'论坛恢复页保留原帖文字及删除信息。',after:'正文恢复完成；附件索引未恢复。残留的清样预览反复出现空白姓名栏，签发信息仍缺失；索引指向同一个 08 号模板；另有一张无日期的印刷机照片，纸面反复出现模糊人像和暗红错印。缓存消息为「第八版停印」，无署名。'}
  });
  const RECOVERY_ALL={...RECOVERY_STATIC,...RECOVERY_ALERTS};
  const RECOVERY_FRAGMENT=Object.freeze({E01:'queue / unsigned',E02:'archive / A-17',E03:'draft / contact',E04:'dispatch / attachment',E05:'restore / spool',E06:'sign / lock'});
  // V4.38: recovery-side index fragments. These are cache references, not original case records.
  const RECOVERY_INDEX=Object.freeze({
    E01:{file:'queue.08',ref:'—'},
    E02:{file:'access.log',ref:'queue.08'},
    E03:{file:'contact.jpg',ref:'desk-02.jpg'},
    E04:{file:'dispatch.jpg',ref:'spool.08'},
    E05:{file:'spool.08',ref:'desk-02.jpg / queue.08'},
    E06:{file:'sign.lock',ref:'spool.08 / desk-02.jpg'}
  });
  function relayAvailable(){return recoverySeen('E04')&&recoverySeen('E05');}
  function relayRead(){return state.flags.recoveryRelayRead===true&&relayAvailable();}
  function showRelayLog(){if(!relayAvailable())return;state.flags.recoveryRelayRead=true;save();renderRecords();closeModal();const wrap=openModal(`<button class="modal-close" aria-label="关闭">×</button><div class="modal-kicker">恢复端 / 本地只读文件</div><h2>relay-08.log</h2><div class="v441-relay"><div class="v441-relay-head">REPLAY / 08　　残留转接表</div><table><thead><tr><th>输入</th><th>处理</th><th>输出</th></tr></thead><tbody>${recoverySeen('E01')?'<tr><td>queue.08</td><td>仅预览</td><td>待签队列</td></tr>':''}${recoverySeen('E02')?'<tr><td>access.log</td><td>读入卷宗</td><td>预览中断</td></tr>':''}${recoverySeen('E03')?'<tr><td>contact.jpg</td><td>草稿附件</td><td>desk-02.jpg 引用</td></tr>':''}<tr><td>dispatch.jpg</td><td>转接附件</td><td>spool.08</td></tr><tr><td>spool.08</td><td>重建索引</td><td>queue.08</td></tr></tbody></table><pre>原始时间字段: 缺失
签发权限: 不在本表内
来源进程: 未保存
读取请求: 已返回
附加消息: 未署名</pre><p>文件生成于恢复工作站。转接目标为第 8 版待签队列，写入者一栏缺失。</p></div><p>已存入调查笔记。</p><div class="modal-actions"><button type="button" class="mbtn" id="relay-close">关闭</button></div>`);$('#relay-close',wrap).onclick=closeModal;}
  function recoveryFragment(id){const idx=RECOVERY_INDEX[id];return `<div class="v435-fragment"><span>缓存路径</span><code>preview/08/${RECOVERY_FRAGMENT[id]}</code></div>${idx?`<div class="v438-index-fragment"><span>FILE <code>${idx.file}</code></span><span>REF <code>${idx.ref}</code></span>${id==='E04'?'<span class="v441-fragment">转接文件头 <code>relay-</code> …</span>':id==='E05'?'<span class="v441-fragment">… <code>08.log</code> 文件尾</span>':''}</div>`:''}`;}
  function nightDeskSeen(){return state.flags.recoveryNightDesk===true;}
  function nightDeskMedia(fold=false){if(!nightDeskSeen()||!recoverySeen('E05'))return '';const body=`<figure class="v437-media v438-night-media"><div class="v424-horror-image"><img src="assets/horror/night-desk.webp" alt="夜间办公室内有旧电脑、稿纸和门口身份不明的人影" loading="lazy"></div><figcaption>desk-02.jpg · 拍摄时间不详</figcaption></figure>`;return fold?`<details class="v438-night-details"><summary>查看已读取的 desk-02.jpg</summary>${body}</details>`:body;}
  function nightDeskEntry(){return `<section class="v438-file-entry"><div class="v438-file-icon" aria-hidden="true">JPG</div><div><b>desk-02.jpg</b><small>独立附件 · 时间字段缺失</small></div><button type="button" class="btn-old v438-night-open">${nightDeskSeen()?'再次查看附件':'读取附件'}</button><div class="v438-night-result">${nightDeskSeen()?nightDeskMedia(true):''}</div></section>`;}
  function readNightDesk(panel){if(!panel?.isConnected||state.route!==HORROR_EVENTS.E05.route||!recoverySeen('E05')||state.ending||state.flags.honeypot)return;state.flags.recoveryNightDesk=true;save();renderRecords();const result=$('.v438-night-result',panel);if(result)result.innerHTML=nightDeskMedia(!state.settings.horrorImages?false:true);const btn=$('.v438-night-open',panel);if(btn)btn.textContent='再次查看附件';if(state.settings.horrorImages)showAttachmentStage('E05','desk');else if(result)result.scrollIntoView({block:'nearest',behavior:'instant'});}

  // V4.37: read-only visual attachments, separate from the case's original evidence.
  const RECOVERY_MEDIA=Object.freeze({
    E03:['unknown-sender.webp','联系人图片','正面陌生面孔，身份不明。'],
    E04:['last-bus.webp','调度附件','夜间车厢内有一名陌生乘客；没有拍摄日期。'],
    E05:['press-cache.webp','印刷机照片','新闻纸上反复出现模糊人像和暗红错印；没有姓名、拍摄日期或签发信息。'],
    E06:['final-room.webp','签版缓存图像','拍摄时间及地点不详。']
  });
  function recoveryMedia(id,fold=false){const m=RECOVERY_MEDIA[id];if(!m||!recoverySeen(id))return '';const body=`<figure class="v437-media"><div class="v424-horror-image"><img src="assets/horror/${m[0]}" alt="${m[2]}" loading="lazy"></div><figcaption>${m[1]} · ${m[2]}</figcaption></figure>`;return fold?`<details class="v437-media-details"><summary>查看缓存附件</summary>${body}</details>`:body;}
  function recoveryCompare(id){return Object.keys(RECOVERY_ALL).filter(k=>k!==id&&recoverySeen(k));}
  function recoveryWorksheet(){const x=state.flags.recoveryWorksheet;if(!x||typeof x!=='object'||Array.isArray(x))state.flags.recoveryWorksheet={left:'',right:'',note:''};return state.flags.recoveryWorksheet;}
  function recoveryLookupHtml(){return `<form class="v439-cache-search" role="search"><label for="recovery-file-query">本地文件索引</label><div><input id="recovery-file-query" type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="输入残留文件名"><button type="submit" class="btn-old">检索</button></div><small>检索范围：本地缓存。</small><div class="v439-cache-results" role="status" aria-live="polite"></div></form>`;}
  function bindRecoveryLookup(wrap){const form=$('.v439-cache-search',wrap);if(!form)return;const input=$('#recovery-file-query',form),out=$('.v439-cache-results',form);form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim().toLowerCase();out.replaceChildren();if(!q){out.textContent='请输入文件名。';return;}if(q==='relay-08.log'&&relayAvailable()){const hit=document.createElement('button');hit.type='button';hit.className='btn-old v441-relay-hit';hit.textContent='relay-08.log · 可读取的残留转接表';hit.onclick=showRelayLog;out.append(hit);return;}const results=[];for(const id of Object.keys(RECOVERY_INDEX).filter(recoverySeen)){const item=RECOVERY_INDEX[id];const file=item.file.toLowerCase()===q;const ref=item.ref.toLowerCase().split(/\s*\/\s*/).includes(q);const desk=id==='E05'&&nightDeskSeen()&&q==='desk-02.jpg';if(file||ref||desk)results.push({id,kind:[file||desk?'文件项':'',ref?'残留引用':''].filter(Boolean).join(' / ')});}if(!results.length){out.textContent='未找到匹配文件。';return;}const label=document.createElement('p');label.textContent='匹配 '+results.length+' 份已读记录。';out.append(label);for(const result of results){const row=document.createElement('button');row.type='button';row.className='btn-old v439-cache-hit';row.textContent=RECOVERY_ALL[result.id].title+' · '+result.kind;row.onclick=()=>{closeModal();showRecoveryRecord(result.id);};out.append(row);}});}
  function openRecoveryWorksheet(preferred=''){
    const seen=Object.keys(RECOVERY_ALL).filter(recoverySeen);if(!seen.length)return;
    const sheet=recoveryWorksheet();const choices=selected=>'<option value="">请选择已读取的记录</option>'+seen.map(k=>`<option value="${k}" ${k===selected?'selected':''}>${RECOVERY_ALL[k].title}</option>`).join('');
    if(!seen.includes(sheet.left))sheet.left=seen.includes(preferred)?preferred:'';
    if(!seen.includes(sheet.right)||sheet.right===sheet.left)sheet.right='';
    closeModal();const wrap=openModal(`<button class="modal-close" aria-label="关闭">×</button><div class="modal-kicker">RECOVERY / LOCAL INDEX</div><h2>缓存对照</h2><p>选择两份资料进行对照。</p>${recoveryLookupHtml()}<div class="v436-compare"><section><label for="recovery-left">记录 A</label><select id="recovery-left">${choices(sheet.left)}</select><div id="recovery-left-body"></div></section><section><label for="recovery-right">记录 B</label><select id="recovery-right">${choices(sheet.right)}</select><div id="recovery-right-body"></div></section></div><label for="recovery-note">我的推测（非事实证据）</label><textarea id="recovery-note" maxlength="600" rows="3" placeholder="哪些细节相同？哪些仍无法解释？">${escapeHtml(typeof sheet.note==='string'?sheet.note.slice(0,600):'')}</textarea><p id="recovery-feedback" role="status"></p><div class="modal-actions"><button type="button" class="mbtn primary" id="recovery-save">保存我的推断</button><button type="button" class="mbtn" id="recovery-sheet-close">关闭</button></div>`);
    bindRecoveryLookup(wrap);const left=$('#recovery-left',wrap),right=$('#recovery-right',wrap),feedback=$('#recovery-feedback',wrap);
    function fill(){for(const [sel,body] of [[left,$('#recovery-left-body',wrap)],[right,$('#recovery-right-body',wrap)]]){const k=sel.value,a=RECOVERY_ALL[k];body.innerHTML=seen.includes(k)&&a?`<h3>${a.title}</h3><p>${a.source}</p>${recoveryFragment(k)}<p>${recoveryPair(k).after}</p>${recoveryMedia(k,true)}${k==='E05'?nightDeskMedia(true):''}`:'<p class="v436-empty">尚未选择记录。</p>';}feedback.textContent=left.value&&left.value===right.value?'请选择不同记录。':'';$('#recovery-save',wrap).disabled=!!left.value&&left.value===right.value;}
    left.onchange=right.onchange=fill;fill();$('#recovery-save',wrap).onclick=()=>{if(left.value&&left.value===right.value)return;sheet.left=left.value;sheet.right=right.value;sheet.note=$('#recovery-note',wrap).value.slice(0,600);save();feedback.textContent=storageFailed?'保存失败，请检查浏览器存储设置。':'已保存。';};$('#recovery-sheet-close',wrap).onclick=closeModal;
  }
  let lastMajorEnd=0;
  function recoveryPair(id){const a=RECOVERY_ALL[id];if(!a)return null;return {before:a.before||(id==='E02'?'A-17 原卷宗。调阅中断前未收到消息。':'第 8 版清样尚未签发。'),after:a.after||a.final+'\n'+a.detail};}
  function recoverySeen(id){return !!(RECOVERY_ALERTS[id]?horrorFlags()[id]:['E03','E05'].includes(id)?state.flags.recoveryInspect?.[id]:state.flags.horrorSeen?.[id]);}
  let horrorRun=null, horrorPending=0;
  function horrorFlags(){
    if(!state.flags.horrorPlayed||typeof state.flags.horrorPlayed!=='object'||Array.isArray(state.flags.horrorPlayed))state.flags.horrorPlayed={};
    return state.flags.horrorPlayed;
  }
  function stopHorror(focus=true){
    clearTimeout(horrorPending);horrorPending=0;
    const run=horrorRun;if(!run)return;horrorRun=null;if(RECOVERY_ALERTS[run.root.dataset.event])lastMajorEnd=Date.now();
    run.timers.forEach(clearTimeout);run.observer?.disconnect();run.root.remove();
    if(run.game)run.game.inert=run.wasInert;
    const transcript=$(`[data-horror-event="${run.root.dataset.event}"] .v426-transcript`);if(transcript)transcript.hidden=false;
    const metadata=$(`[data-horror-event="${run.root.dataset.event}"] .v438-alert-index`);if(metadata)metadata.hidden=false;
    const panel=$(`[data-horror-event="${run.root.dataset.event}"]`, $('#viewport'));if(panel&&RECOVERY_ALERTS[run.root.dataset.event]){const b=$('.v426-replay',panel);if(b){b.textContent='重看演出';b.classList.remove('v436-deferred');}const r=$('.v426-read-alert',panel);if(r)r.textContent='查看干预记录';}
    if(focus&&run.focus?.isConnected)run.focus.focus({preventScroll:true});
  }
  function recordHorror(id,reveal=true){clearTimeout(horrorPending);horrorPending=0;const flags=horrorFlags();flags[id]=true;const el=$(`[data-horror-event="${id}"] .v426-transcript`);if(el&&reveal)el.hidden=false;const meta=$(`[data-horror-event="${id}"] .v438-alert-index`);if(meta&&reveal)meta.hidden=false;save();renderRecords();}
  function showRecoveryRecord(id){
    const a=RECOVERY_ALL[id],pair=recoveryPair(id);if(!a||!pair||!recoverySeen(id))return;
    const route=HORROR_EVENTS[id].route,copy=state.pageCopies[route];
    const related=recoveryCompare(id);
    const wrap=openModal(`<button class="modal-close" aria-label="关闭">×</button><div class="modal-kicker">2026 / 恢复端本地记录</div><h2>${a.title}</h2><p>${a.source}</p><div class="v428-record-compare"><section><h3>原始资料 / 调阅摘要</h3><p>${pair.before}</p>${copy?`<details><summary>查看已保存网页文字</summary><pre class="v421-page-copy">${escapeHtml(copy)}</pre><small>本地文字副本，可能不完整。</small></details>`:''}</section><section><h3>恢复端 / 异常消息</h3><p>${pair.after}</p>${recoveryFragment(id)}${id==='E03'?'<div class="v424-horror-image v432-record-image"><img src="assets/horror/unknown-sender.webp" alt="陌生头像"></div><div class="v424-reduced-copy">[陌生头像已隐藏]</div>':id==='E05'?recoveryProof()+nightDeskMedia(true):recoveryMedia(id)}<small>未验证，不属于2009年原始材料；不能据此确认发送者或照片人物身份。</small></section></div>${related.length?`<div class="v431-related"><b>本次调查已遇到的其他异常</b><div>${related.map(k=>`<button type="button" class="btn-old" data-recovery-related="${k}">${RECOVERY_ALL[k].title}</button>`).join('')}</div><details class="v435-path-compare"><summary>比对已读取的缓存路径</summary><div>${[id,...related].map(k=>`<p><b>${RECOVERY_ALL[k].title}</b> <code>preview/08/${RECOVERY_FRAGMENT[k]}</code></p>`).join('')}</div><small>目录前缀只能说明缓存归类。FILE 为文件项，REF 为残留引用；引用相同不代表同一发送者或同一拍摄时间。</small></details></div>`:''}${recoveryLookupHtml()}<div class="modal-actions"><button class="mbtn" id="recovery-worksheet">自主对照</button><button class="mbtn" id="recovery-source">返回材料</button><button class="mbtn" id="recovery-record-close">关闭</button></div>`);
    bindRecoveryLookup(wrap);wrap.querySelectorAll('[data-recovery-related]').forEach(b=>b.onclick=()=>{const key=b.dataset.recoveryRelated;closeModal();showRecoveryRecord(key);});$('#recovery-worksheet',wrap).onclick=()=>openRecoveryWorksheet(id);$('#recovery-record-close',wrap).onclick=closeModal;$('#recovery-source',wrap).onclick=()=>{closeModal();navigate(route);};
  }
  function startHorror(id,replay=false){
    const a=RECOVERY_ALERTS[id];const route=HORROR_EVENTS[id]?.route;
    if(!a||state.ending||state.flags.honeypot||state.route!==route||!$(`[data-horror-event="${id}"]`,$('#viewport')))return;
    if(!replay&&horrorFlags()[id])return;
    stopHorror(false);recordHorror(id,false);
    if(!state.settings.horrorMotion||!state.settings.motion||matchMedia('(prefers-reduced-motion: reduce)').matches){
      // Static alternative never blocks the document or its controls.
      const el=$(`[data-horror-event="${id}"] .v426-transcript`);if(el)el.hidden=false;const panel=$(`[data-horror-event="${id}"]`,$('#viewport'));if(panel){const metadata=$('.v438-alert-index',panel);if(metadata)metadata.hidden=false;const b=$('.v426-replay',panel);if(b){b.textContent='重新读取缓存文字';b.classList.remove('v436-deferred');}const r=$('.v426-read-alert',panel);if(r)r.textContent='查看干预记录';}
      return;
    }
    dismissBrowserPopups();closeDrawer();closeModal();
    const game=$('#game'), root=document.createElement('section');root.className='v426-attack v426-'+id;root.dataset.event=id;root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','游戏内惊悚演出');
    root.innerHTML=`<div class="v426-dim"></div><div class="v426-field"></div><section class="v426-loader"><header><span>${id==='E02'?'Internet Explorer':'沅川晚报 · 签版校验'}</span><b>×</b></header><div class="v426-load-body"><span class="v426-load-icon">${id==='E02'?'↳':'▤'}</span><div><b class="v426-load-text">${a.loading}</b><small>${a.source}</small><div class="v426-load-track"><i></i></div></div></div><footer>本地恢复工作站　·　连接处理中</footer></section><div class="v426-finale" hidden></div><div class="v426-safe"><span>剧情演出 · 游戏内模拟</span><button type="button" class="v426-exit">结束演出 Esc</button></div>`;
    const run={root,game,wasInert:game.inert,focus:document.activeElement,timers:[],windows:[],seed:id==='E02'?170311:110723,observer:null,responded:false,serial:0};horrorRun=run;document.body.append(root);game.inert=true;
    const field=$('.v426-field',root),loader=$('.v426-loader',root),exit=$('.v426-exit',root);
    exit.onclick=()=>stopHorror();exit.focus({preventScroll:true});
    root.addEventListener('keydown',e=>{if(e.key==='Tab'){const nodes=[...root.querySelectorAll('button:not([disabled])')].filter(b=>b.getClientRects().length);const n=nodes.indexOf(document.activeElement);if(nodes.length){e.preventDefault();nodes[n<0?(e.shiftKey?nodes.length-1:0):(n+(e.shiftKey?-1:1)+nodes.length)%nodes.length].focus();}}});
    const later=(fn,ms)=>run.timers.push(setTimeout(()=>{if(horrorRun===run)fn();},ms));
    function random(){run.seed=(Math.imul(run.seed,1664525)+1013904223)>>>0;return run.seed/4294967296;}
    function bounds(){return {w:field.clientWidth,h:field.clientHeight};}
    function place(win){const {w,h}=bounds();win.el.style.width=Math.min(w-4,Math.round(win.width*w))+'px';const ew=win.el.offsetWidth,eh=win.el.offsetHeight;win.el.style.left=Math.round(win.x*Math.max(0,w-ew))+'px';win.el.style.top=Math.round(win.y*Math.max(0,h-eh))+'px';}
    function occupancy(){const {w,h}=bounds(),a=Array(40*30).fill(false);for(const win of run.windows){const l=win.el.offsetLeft,t=win.el.offsetTop,r=l+win.el.offsetWidth,b=t+win.el.offsetHeight;for(let y=0;y<30;y++)for(let x=0;x<40;x++)if((x+.5)*w/40>=l&&(x+.5)*w/40<r&&(y+.5)*h/30>=t&&(y+.5)*h/30<b)a[y*40+x]=true;}return a;}
    function covered(){return occupancy().filter(Boolean).length/1200;}
    function addWindow(i,phase,force=false){
      if(run.windows.length>=60)return;
      const {w,h}=bounds(),mobile=w<600;const el=document.createElement('div');const severe=phase===2,proof=id==='E06'&&severe&&i%4===0;
      const eye=id==='E02'&&severe&&i%5===0;const image=(proof||eye)&&state.settings.horrorImages;
      const kind=phase===0?'system':proof?'proof':eye?'eye':severe?(i%5===1?'paper':i%3===0?'terminal':i%3===1?'tamper':'black'):i%3===1?'tamper':'warn';
      el.className='v426-win v426-'+kind;el.dataset.phase=phase;el.style.zIndex=10+run.serial++;
      const severeWords=id==='E02'?['第三页还在','谁复印的','那页不能归档','她也查过这页','关掉 A-17','第八版排版完成']:['稿件未锁定','签名栏空着','上次签发未完成','值班编辑已更换','还有一版','签发人待填写'];
      const message=phase===0?a.messages[i%3]:phase===1?a.messages[3+i%3]:severeWords[((i-12)%severeWords.length+severeWords.length)%severeWords.length];
      if(severe)el.classList.add('v428-type-'+(i%3));
      const head=phase===0?(id==='E02'?'Internet Explorer':'签版工作站'):proof?'第 8 版 · 未签发':kind==='terminal'?'RECOVERY / '+(id==='E02'?'A-17':'08'):eye?'附件缓存 / 来源不明':i%3===0?'访问中断':i%2?'未知来源的消息':'连接错误';
      const actionable=i===0;
      const body=kind==='paper'||kind==='proof'?`<div class="v431-paper"><span>沅川晚报 · 第八版 / 未签清样</span><h3>讣　告</h3><dl><dt>姓名</dt><dd>____________</dd><dt>拟刊日期</dt><dd>明日</dd><dt>签发人</dt><dd>____________</dd></dl><strong>${message}</strong></div>`:kind==='terminal'?`<div class="v431-terminal"><small>&gt; restore / ${id==='E02'?'A-17':'08'}<br>&gt; SESSION LOCKED</small><strong>${message}</strong><span class="v439-terminal-code">${id==='E02'?'A-17 / READ ONLY':'SIGN.LOCK / UNSIGNED'}　_</span></div>`:kind==='tamper'?`<div class="v431-tamper-line"><i class="v426-error-symbol">!</i><strong>${message}</strong></div><em>确定</em>`:`${kind==='system'?'<i class="v426-error-symbol">×</i>':''}${image?`<img src="assets/horror/${eye?'eye-cache.webp':'obituary-proof.webp'}" alt="">`:''}<strong>${message}</strong>${phase===0?(actionable?'<button type="button" class="v431-dismiss">确定</button>':'<em>确定</em>'):phase===1?'<small>CONNECTION INTERRUPTED</small>':''}`;
      el.innerHTML=`<header><span>${head}</span>${actionable?'<button type="button" class="v431-dismiss v431-x" aria-label="关闭首个警告">×</button>':'<b>×</b>'}</header><div class="v426-winbody">${body}</div>`;
      if(!actionable)el.setAttribute('aria-hidden','true');if(actionable){el.classList.add('v431-actionable');el.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{if(run.responded||horrorRun!==run)return;run.responded=true;el.querySelectorAll('button').forEach(b=>b.disabled=true);run.windows=run.windows.filter(w=>w.el!==el);el.remove();exit.focus();root.classList.add('v426-infected');root.dataset.dismissResponse='true';addWindow(7,1);later(()=>addWindow(8,1),160);});}
      
      field.append(el);
      const frac=mobile?(phase===0?.47+random()*.15: .52+random()*.39):(phase===0?.19+random()*.12:severe?.24+random()*.22:.18+random()*.19);
      const win={el,width:Math.max(mobile?.45:.17,Math.min(.96,frac)),x:.5,y:.45};place(win);
      const ew=el.offsetWidth,eh=el.offsetHeight,occ=occupancy();let best=-Infinity;
      // Irregular candidate distribution; later bursts maximize still-uncovered area.
      const candidates=i<2?1:phase===0?10:60;
      for(let k=0;k<candidates;k++){
        const x=i===0?.50:random(),y=i===0?.37:random();const l=x*Math.max(0,w-ew),t=y*Math.max(0,h-eh);let gain=0;
        for(let yy=0;yy<30;yy++)for(let xx=0;xx<40;xx++)if(!occ[yy*40+xx]&&(xx+.5)*w/40>=l&&(xx+.5)*w/40<l+ew&&(yy+.5)*h/30>=t&&(yy+.5)*h/30<t+eh)gain++;
        const score=gain*(phase===0?.12:1)+random()*(phase===0?70:phase===1?18:5);if(score>best){best=score;win.x=x;win.y=y;}
      }
      place(win);run.windows.push(win);root.dataset.coverage=covered().toFixed(3);
    }
    function finale(){
      // At most 60 windows; no endless creation. Cover residual gaps before climax.
      for(let i=run.windows.length;i<60&&covered()<.91;i++)addWindow(i,2,true);
      root.dataset.climaxCoverage=covered().toFixed(3);root.classList.add('v426-climax');field.setAttribute('aria-hidden','true');field.querySelectorAll('button').forEach(b=>b.disabled=true);exit.focus();
      const final=$('.v426-finale',root);final.hidden=false;
      final.innerHTML=`<div class="v426-final-card"><div class="v426-final-id">${a.source} · 连接已中断</div>${id==='E02'&&state.settings.horrorImages?'<img class="v428-climax-image" src="assets/horror/eye-cache.webp" alt="异常眼睛">':id==='E06'?`${state.settings.horrorImages?'<img class="v435-final-room" src="assets/horror/final-room.webp" alt="隔着玻璃注视镜头的陌生人影">':''}<div class="v435-final-slip"><b>第八版 · 未签</b><span class="v441-final-fields"><span>姓名：<i></i></span><span>签发人：<i></i></span></span></div>`:''}<h2>${a.final}</h2><p>${a.detail}</p><span>REMOTE SESSION CLOSED</span></div>`;
      exit.textContent='恢复页面 / Esc';
    }
    run.observer=new ResizeObserver(()=>{if(horrorRun===run)run.windows.forEach(place);});run.observer.observe(field);
    requestAnimationFrame(()=>{if(horrorRun===run)root.classList.add('v426-active');});
    later(()=>{$('.v426-load-text',root).textContent=a.failure;root.classList.add('v426-stalled');},1150);
    later(()=>{loader.hidden=true;addWindow(0,0);},2050);
    const second=id==='E06';
    const times=second?[2780,3290,3770,4150,4530,4950,5280,5500,5780,6000,6270,6430,6600,6780,6960,7120,7260,7400,7540,7680,7820,7960,8100,8240,8380,8520,8660,8800,8940,9080,9220]:[3250,3900,4550,4950,5360,5750,6100,6400,6660,6880,7110,7300,7480,7660,7840,8000,8160,8320,8480,8640,8800,8960,9120,9280,9440,9600,9760,9920,10080,10240,10400];
    times.forEach((t,k)=>later(()=>{const i=k+1,phase=i<4?0:i<12?1:2;addWindow(i,phase);if(i===4)root.classList.add('v426-infected');if(i===12)root.classList.add('v426-severe');},t));
    later(finale,times[times.length-1]+500);
  }
  function queueHorror(id){
    clearTimeout(horrorPending);if(horrorFlags()[id])return;
    const deferred=()=>{const panel=$(`[data-horror-event="${id}"]`);const b=panel&&$('.v426-replay',panel);if(b){b.textContent=id==='E06'?'读取待签缓存（含惊悚演出）':'继续调阅附件（含惊悚演出）';b.classList.add('v436-deferred');}};
    if(lastMajorEnd&&Date.now()-lastMajorEnd<12000){deferred();return;}
    horrorPending=setTimeout(()=>{horrorPending=0;if(document.hidden||horrorRun||$('.overlay')||$('#drawer')?.getAttribute('aria-hidden')==='false'){deferred();return;}startHorror(id);},480);
  }
  // Explicit attachment opening, not an unsolicited second popup swarm. Images fit the actual screen.
  function showAttachmentStage(id,variant=''){
    if(!['E03','E04','E05'].includes(id)||!recoverySeen(id)||state.route!==HORROR_EVENTS[id].route||state.ending||state.flags.honeypot)return;
    if(!state.settings.horrorImages||variant==='desk'&&(id!=='E05'||!nightDeskSeen()))return;
    stopHorror(false);dismissBrowserPopups();closeDrawer();closeModal();
    const game=$('#game'),root=document.createElement('section');root.className='v426-attack v435-attachment-stage v435-'+id+(variant==='desk'?' v438-desk':'');root.dataset.event=id;root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',id==='E03'?'联系人缓存':id==='E04'?'调度附件':'残留印刷附件');
    root.innerHTML=`<div class="v435-attachment-frame"><header><span>${id==='E03'?'联系人图片 / 未知发件人':id==='E04'?'调度日志附件 / 无日期':variant==='desk'?'desk-02.jpg / 缓存附件':'印刷缓存 / 无署名'}</span><button type="button" class="v435-stage-exit" aria-label="关闭附件">×</button></header><div class="v435-stage-content">${id==='E03'?'<div class="v441-mail-status"><b>草稿　1 封</b><span>收件人：夜班编辑室</span><span class="v446-mail-state">未发送</span></div><img src="assets/horror/unknown-sender.webp" alt="身份不明的陌生面孔"><strong>林秋那张清样还在吗</strong>':id==='E04'?'<div class="v441-dispatch-slip"><b>调度原簿 · 残留引用</b><span>23:40 / 雾</span><p>2006-03-11　2007-08-02　2008-12-19<br>南桥站无人下车</p></div><img src="assets/horror/last-bus.webp" alt="夜间车厢里的陌生乘客"><div class="v441-dispatch-caption"><strong>末班车已经回场<br>站台还有三个人</strong><small>恢复端附件 · 日期 / 车号缺失</small></div>':variant==='desk'?'<img class="v437-press-photo v438-night-photo" src="assets/horror/night-desk.webp" alt="昏暗的办公室，门口站着陌生人影"><strong>灯怎么还亮着</strong>':`<img class="v437-press-photo" src="assets/horror/press-cache.webp" alt="旧印刷机下反复印出无名人像的新闻纸，纸上有暗红错印"><strong>第八版停印</strong>`}</div><footer><div class="v435-fragment"><span>缓存路径</span><code>preview/08/${RECOVERY_FRAGMENT[id]}</code>${variant==='desk'?'<code>desk-02.jpg</code>':''}</div><button type="button" class="v435-stage-exit">返回资料 / Esc</button></footer></div>`;
    const run={root,game,wasInert:game.inert,focus:document.activeElement,timers:[],observer:null};horrorRun=run;document.body.append(root);game.inert=true;const buttons=[...root.querySelectorAll('button')];buttons.forEach(b=>b.onclick=()=>stopHorror());buttons[1].focus({preventScroll:true});if(id==='E03'&&state.settings.horrorMotion&&state.settings.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches){root.classList.add('v446-draft-reading');const status=$('.v446-mail-state',root);status.textContent='正在读取联系人';run.timers.push(setTimeout(()=>{if(horrorRun!==run)return;status.textContent='收件人已停用';root.classList.remove('v446-draft-reading');root.classList.add('v446-draft-error');},700));}root.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();buttons[document.activeElement===buttons[0]?1:0].focus();}});
  }

  // Keep all recovery overlays separate from the original archived source.
  // Never activate an event on a denied route, in maintenance mode or after signing.
  function recoveryProof(){return `<div class="v432-recovered-proof" aria-label="残留未签清样"><div class="v432-proof-head"><span>沅川晚报 · 清样残留</span><span>第八版</span></div><div class="v432-proof-title">讣　告</div><figure class="v437-media"><div class="v424-horror-image"><img src="assets/horror/press-cache.webp" alt="印刷机下反复出现模糊人像的新闻纸" loading="lazy"></div><figcaption>残留附件：印刷机照片 / 无日期 · 人像及拍摄地点未核实</figcaption></figure><div class="v435-print-strip v424-horror-image"><img src="assets/horror/residual-print.webp" alt="未能对应姓名的异常人像印刷层" loading="lazy"></div><div class="v432-proof-columns">${[0,1,2].map((_,i)=>`<div><b>姓名：________</b><p>死亡日期：________</p><p>签发人：________</p><div class="v432-ink-lines" aria-hidden="true"></div></div>`).join('')}</div><div class="v432-proof-stamp">未签发 / 索引缺失</div></div>`;}
  function attachHorrorEvent(route,viewport){
    if(state.ending||state.flags.honeypot)return;
    const pair=Object.entries(HORROR_EVENTS).find(([,v])=>v.route===route);
    if(!pair)return;
    const [id,event]=pair;
    if(id==='E06'&&(state.flags.cmsRole!=='editor'||!has('original')))return;
    if(id==='E02'&&!has('date_real')&&!has('page3')&&state.flags.lookupIncident0311!==true)return;
    if(id==='E05'&&!has('thread_real')&&!has('page3')&&state.flags.lookupThread1107!==true)return;
    if(!state.flags.horrorSeen||typeof state.flags.horrorSeen!=='object'||Array.isArray(state.flags.horrorSeen))state.flags.horrorSeen={};
    if(!Object.hasOwn(state.flags.horrorSeen,id))state.flags.horrorSeen[id]=true;
    if(id==='E01'){const el=$('.v424-queue',viewport);if(el){el.dataset.horrorEvent=id;$('.v424-queue-note',el)?.insertAdjacentHTML('beforeend',recoveryFragment(id));const btn=document.createElement('button');btn.className='btn-old v428-compare-btn';btn.textContent='查看原栏与预览的区别';btn.onclick=()=>showRecoveryRecord(id);$('.v424-queue-links',el)?.append(btn);}return;}
    const entries={
      E02:{cls:'archive',head:'附件读取 · A-17',text:'原卷宗已恢复　预览连接中断',tail:'本地文字副本仍可读取'},
      E03:{cls:'blog',head:'未发送的回复',text:'草稿箱　1 封',tail:'草稿缓存 · 未发送'},
      E04:{cls:'bus',head:'调度日志附件',text:'末班车已经回场　站台还有三个人',tail:'附件缓存 · 无署名'},
      E05:{cls:'forum',head:'主题恢复 · NQ-1107',text:'正文已恢复',tail:'附件索引缺失'},
      E06:{cls:'edition',head:'签版队列 · 未签发',text:'当前值班编辑已变更',tail:'待签队列 / 校验未结束'}
    };
    const item=entries[id];if(!item)return;
    const host=$('.site',viewport);if(!host)return;
    const panel=document.createElement('aside');panel.className='v424-event v424-event-'+item.cls;panel.dataset.horrorEvent=id;
    panel.innerHTML=`<div class="v424-event-title"><span>${item.head}</span><span>2026 · 本地恢复端</span></div><div class="v424-event-copy"><strong>${item.text}</strong><small>${item.tail}</small></div>`;
    // Keep this display outside the archived HTML and its automatically captured text.
    host.prepend(panel);
    if(RECOVERY_ALERTS[id]){
      const a=RECOVERY_ALERTS[id];const copy=$('.v424-event-copy',panel);
      copy.insertAdjacentHTML('beforeend',`<p class="v426-transcript" ${horrorFlags()[id]?'':'hidden'}>${a.final}\n${a.detail}<small>缓存消息 · 非原卷宗内容</small></p><div class="v438-alert-index" ${horrorFlags()[id]?'':'hidden'}>${recoveryFragment(id)}</div><div class="v426-event-actions"><button type="button" class="btn-old v426-read-alert">${horrorFlags()[id]?'查看干预记录':'仅阅读缓存文字'}</button><button type="button" class="btn-old v426-replay">${horrorFlags()[id]?'重看演出':'读取异常缓存'}</button></div>`);
      $('.v426-read-alert',panel).onclick=()=>{recordHorror(id);showRecoveryRecord(id);};
      $('.v426-replay',panel).onclick=()=>startHorror(id,true);
      queueHorror(id);
    }else if(id==='E03'||id==='E04'||id==='E05'){
      const copy=$('.v424-event-copy',panel);
      const cards={
        E03:`<div class="v428-mail v431-mail"><header>草稿箱 / 1 封未发送邮件</header><div class="v431-mail-head"><span>发件人：—</span><span>收件人：夜班编辑室</span></div><p>林秋那张清样还在吗</p><p>她走的那天没人收走</p><button type="button" class="btn-old v431-inspect" aria-expanded="false">查看草稿状态</button><div class="v431-reveal" hidden><section class="v432-mail-attachment"><header>联系人图片 / 缓存</header><div class="v424-horror-image"><img src="assets/horror/unknown-sender.webp" alt="身份不明的陌生面孔"></div><div class="v424-reduced-copy">[陌生头像已隐藏]</div><div class="v431-inbox-warning">收件人已停用<br><strong>邮件无法投递</strong></div></section></div></div>`,
        E04:`<figure class="v428-bus-photo"><div class="v424-horror-image"><img src="assets/horror/last-bus.webp" alt="旧公交车厢内一名正对镜头的陌生乘客"></div><div class="v424-reduced-copy">[异常附件已隐藏：夜间车厢内有一位身份不明的乘客。]</div><figcaption>附件缓存 / 无拍摄日期<br>原簿引用：2006-03-11 · 2007-08-02 · 2008-12-19</figcaption></figure>${recoveryFragment('E04')}`,
        E05:`<div class="v428-recovery-error"><header>恢复索引 / NQ-1107</header><p>正文　已恢复<br>附件　索引缺失</p><button type="button" class="btn-old v431-inspect" aria-expanded="false">读取残留索引</button><div class="v431-reveal" hidden><div class="v431-index"><span>BODY.TXT　　OK</span><span>ATTACHMENT　　NOT FOUND</span><span>RESTORE.LOG　　READ ONLY</span></div><div class="v432-spool">${recoveryProof()}</div><strong>第八版停印</strong><small>无署名 · 只读缓存</small></div></div>`
      };
      copy.insertAdjacentHTML('beforeend',cards[id]+`<button type="button" class="btn-old v428-compare-btn">查看原资料与异常记录</button>`);
      $('.v428-compare-btn',copy).onclick=()=>showRecoveryRecord(id);
      if(id==='E04'){const b=document.createElement('button');b.type='button';b.className='btn-old v435-attachment-replay';b.textContent='打开原尺寸附件';b.onclick=()=>showAttachmentStage(id);copy.insertBefore(b,$('.v428-compare-btn',copy));}
      const inspect=$('.v431-inspect',copy);if(inspect){const reveal=$('.v431-reveal',copy), compare=$('.v428-compare-btn',copy);const seen=state.flags.recoveryInspect||(state.flags.recoveryInspect={});compare.hidden=!seen[id];const open=(animate=false)=>{if(!panel.isConnected)return;reveal.hidden=false;compare.hidden=false;inspect.setAttribute('aria-expanded','true');inspect.textContent=id==='E03'?'草稿状态已读取':'残留索引已读取';inspect.disabled=true;inspect.removeAttribute('aria-busy');if(animate)reveal.classList.add(id==='E03'?'v432-mail-reveal':'v432-print-reveal');seen[id]=true;save();renderRecords();if(animate){reveal.scrollIntoView({block:'start',behavior:'instant'});}if(!reveal.querySelector('.v435-fragment'))reveal.insertAdjacentHTML('beforeend',recoveryFragment(id));};inspect.onclick=()=>{const animate=state.settings.horrorMotion&&state.settings.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches;inspect.disabled=true;inspect.setAttribute('aria-busy','true');inspect.textContent=id==='E03'?'正在读取联系人缓存…':'正在读取印刷缓存…';const finish=()=>{if(!panel.isConnected||state.route!==event.route)return;open(animate);if(!document.hidden&&!$('.overlay')&&$('#drawer')?.getAttribute('aria-hidden')!=='false')showAttachmentStage(id);};if(animate)setTimeout(finish,id==='E03'?650:1050);else finish();};if(seen[id])open();const replay=document.createElement('button');replay.className='btn-old v435-attachment-replay';replay.textContent='再次查看附件';replay.onclick=()=>showAttachmentStage(id);reveal.append(replay);if(id==='E05'){reveal.insertAdjacentHTML('beforeend',nightDeskEntry());$('.v438-night-open',reveal).onclick=()=>readNightDesk(reveal);}}


    }
  }

  function renderRoute(route, fromHash) {
    stopHorror(false);
    const r = normalizeRoute(route);
    if(currentRendered!==r)supportNavigationUntil=Date.now()+300;
    ensureTabs();
    const viewport = $('#viewport');
    if (!viewport) return;
    const tab = activeTab();
    const previousRoute = state.route;
    const previousScroll = viewport.scrollTop;
    const preserveScroll = currentRendered === r && !!tab && tab.route === r && previousRoute === r;
    if (preserveScroll) tab.scroll[r] = previousScroll;
    if(previousRoute!==r)pendingSelection='';
    state.route = r;
    let page = PAGES[r];
    let accessible = !!page;

    if (!page && HIDDEN[r]) {
      page = HIDDEN[r];
      const req = page.requires || [];
      const anyReq = page.requiresAny || [];
      const missing = req.filter(x => !has(x));
      const missingAlternative = anyReq.length > 0 && !anyReq.some(has);
      // Recovered copies may be reached through more than one independently documented route.
      const matchedLookup=(r==='/forum/recover?NQ-1107'&&state.flags.lookupThread1107===true)||(r==='/archive/2005-03-11'&&state.flags.lookupIncident0311===true);
      accessible = missing.length === 0 && (!missingAlternative||matchedLookup);
      if (!accessible) { page = PAGES['/403']; accessible = false; }
    }
    if (!page) { page = PAGES['/404']; accessible = false; }
    if (r.startsWith('/portal/epilogue') && !state.ending) { page=PAGES['/403']; accessible=false; }
    if ((r === '/admin/pending' && state.flags.cmsRole!=='editor') || (r === '/admin/honeypot' && !state.flags.honeypot) || (r.startsWith('/admin/work/') && !state.flags.cmsRole)) { page=PAGES['/403']; accessible=false; }
    if (r === '/last-edition' && (!has('original') || (state.flags.cmsRole!=='editor' && !state.flags.honeypot))) { page = PAGES['/403']; accessible = false; }
    if (accessible && !state.seenRoutes.includes(r)) {
      state.seenRoutes.push(r);
      if (state.seenRoutes.length > 1000) state.seenRoutes.shift();
    }

    viewport.innerHTML = composeSiteHtml(r, page).innerHTML;
    if(accessible)captureReadPage(r,viewport);
    if(accessible)attachHorrorEvent(r,viewport);
    arrangeEditionAttachments(viewport);
    if(accessible&&!['admin','last','error'].includes(page.site)&&!['/403','/404','/search'].includes(r)){const trail=Array.isArray(state.flags.visitTrail)?state.flags.visitTrail:[];state.flags.visitTrail=[r,...trail.filter(x=>x!==r&&typeof x==='string'&&(PAGES[x]||HIDDEN[x]))].slice(0,12);}
    $$('.v415-nav-toggle',viewport).forEach(btn=>btn.addEventListener('click',()=>{const open=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',String(open));btn.nextElementSibling?.classList.toggle('v415-nav-open',open);}));
    $$('.v415-rank-toggle',viewport).forEach(btn=>btn.addEventListener('click',()=>{const open=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',String(open));btn.parentElement.classList.toggle('v415-expanded',open);btn.textContent=open?'收起排行 ▴':'展开全部排行 ▾';}));
    if(state.ending && !r.startsWith('/portal/epilogue')) {
      const banner=document.createElement('div');banner.className='archive-mode-bar';banner.innerHTML='历史工作副本 · 签版已结束　<a href="#" class="navlink" data-route="/portal/epilogue">返回后续存档</a>';viewport.prepend(banner);
    }
    if(r==='/last-edition' && accessible && !state.ending){
      const marker=$('.last-check',viewport);
      if(marker){
        const desk=document.createElement('div');
        desk.className='audit-edition-note';
        desk.innerHTML='<p>已保存的调查判断：<b>'+reviewSubmitted()+' 项</b>。可以回看原文，这些笔记不会写入报纸。</p><button class="mbtn" type="button" data-action="audit">打开调查工作台</button>';
        marker.insertAdjacentElement('afterend',desk);
      }
    }
    if(r==='/portal/epilogue'&&accessible&&state.ending){const host=$('.release-body',viewport);if(host){const report=document.createElement('section');report.className='v47-archive-report';report.innerHTML='<h3>签版时的调查记录</h3>'+reportHtml(state.release?.review);host.append(report);const entry=document.createElement('div');entry.className='v449-epilogue-entry';entry.innerHTML='<button type="button" class="mbtn">制作组后记 / 感谢游玩</button>';host.append(entry);$('button',entry).onclick=()=>showEnding(state.ending);}}
    markLinkStates(viewport);
    $$('img', viewport).forEach(img => {
      img.loading = 'lazy';
      img.decoding = 'async';
    });
    $$('.info', viewport).forEach(el => {
      if (has(el.dataset.info)) el.classList.add('known');
    });
    document.title = page.title + ' · 明日讣告';
    const caption = $('#browser-caption-title'); if(caption)caption.textContent=String(page.title).split(' - ')[0];
    if(currentRendered!==r){
      supportWindowUntil=0;
      if(accessible&&supportActiveSeconds>=65&&state.info.length>=2&&state.info.some(id=>['thread_real','date_real','victim_name','page3','pattern'].includes(id))&&state.seenRoutes.length>=5&&/^\/(portal|forum|blog|bus|company|archive)$/.test(r)){const settledAt=Date.now();supportLastAction=settledAt;supportWindowUntil=settledAt+4500;}
    }
    currentRendered = r;
    window.__mingri_route_site = page.site || routeSite(r);
    if (tab) {
      tab.route = r;
      tab.site = routeSite(r);
      tab.title = String(page.title).split(' - ')[0];
    }
    if (page.site && !state.visited.includes(page.site)) state.visited.push(page.site);

    if (location.hash !== '#' + r) {
      try { history.replaceState(null, '', '#' + r); } catch (e) {   }
    }

    const addr = $('#address');
    if (addr) addr.value = 'http://' + fakeUrl(r).replace(/^https?:\/\//,'');
    const surl = $('#status-url');
    if (surl) surl.textContent = fakeUrl(r);
    renderTabs();
    refreshStatus();
    bindPage();
    viewport.scrollTop = preserveScroll ? previousScroll : ((tab && tab.scroll[r]) || 0);
    try { viewport.focus({ preventScroll: true }); } catch (e) {   }
    save();
  }

  const SITE_FOOT_TEXT = {
    portal: '© 2009 沅川晚报社　·　值班编辑 林秋　·　未经授权不得转载',
    forum: 'Powered by 沅川论坛 2.0　·　2003—2009　·　今日发帖 47　·　昨日 51',
    blog: '© 2009 夜班编辑室　·　林秋　·　最佳浏览 1024×768　·　RSS 订阅',
    bus: '© 2009 南桥公交公司　·　服务热线 8823-1107　·　南桥站调度室',
    company: '© 2009 南桥建设集团　·　南桥路 1 号　·　电话 0823-88110311',
    archive: '开放时间 周一至周五 09:00—16:30　·　咨询电话 8823-1107　·　沅川市城建档案馆'
  };

  const SITE_FOOT_COLS = {
    portal: [
      ['本报服务', [['/portal/archive', '旧刊检索'], ['/portal/rss', 'RSS 订阅'], ['/portal/contact', '联系方式'], ['/portal/about', '关于本报']]],
      ['读者与投稿', [['/portal/letters', '读者来信'], ['/portal/corrections', '更正与说明'], ['/portal/classifieds', '分类广告'], ['/forum', '论坛']]],
      ['友情链接', [['/forum', '沅川论坛'], ['/bus', '南桥公交'], ['/company', '南桥建设集团'], ['/archive', '市城建档案馆']]]
    ],
    forum: [
      ['版面导航', [['/forum/board/demolition', '拆迁交流'], ['/forum/board/rent', '租房信息'], ['/forum/board/football', '足球版'], ['/forum/recover', '站务公告']]],
      ['站务信息', [['/forum', '论坛首页'], ['/forum/recover', '主题恢复'], ['/portal', '沅川晚报']]],
      ['相关站点', [['/bus', '南桥公交'], ['/company', '南桥建设集团'], ['/archive', '市城建档案馆']]]
    ],
    blog: [
      ['博客栏目', [['/blog', '博客首页'], ['/blog/guestbook', '留言本'], ['/blog/month/2009-10', '十月日志'], ['/blog/month/2009-11', '十一月日志']]],
      ['本站信息', [['/portal', '沅川晚报'], ['/forum', '沅川论坛']]],
      ['友情链接', [['/bus', '南桥公交'], ['/company', '南桥建设集团'], ['/archive', '市城建档案馆']]]
    ],
    bus: [
      ['乘客服务', [['/bus/lines', '线路查询'], ['/bus/fare', '票价与 IC 卡'], ['/bus/lost', '失物招领'], ['/bus/complaint', '服务监督']]],
      ['运营信息', [['/bus/notices', '运营公告'], ['/bus/driver-notice', '驾驶员通知'], ['/bus/notice-2005', '历史公告']]],
      ['相关站点', [['/portal', '沅川晚报'], ['/company', '南桥建设集团'], ['/archive', '市城建档案馆']]]
    ],
    company: [
      ['集团概况', [['/company', '集团首页'], ['/company/speech', '董事长致辞'], ['/company/safety', '安全生产'], ['/company/statement', '集团声明']]],
      ['业务板块', [['/company/projects', '项目展示'], ['/company/news', '集团新闻'], ['/company/bid', '招标公告'], ['/company/gallery', '员工风采']]],
      ['联系与公开', [['/company/delivery', '交付信息'], ['/company/brochure', '项目画册'], ['/portal', '沅川晚报']]]
    ],
    archive: [
      ['查档服务', [['/archive', '检索首页'], ['/archive/reading-room', '阅览须知'], ['/archive/map', '馆藏地图'], ['/archive/catalog', '开放馆藏目录']]],
      ['资料利用', [['/archive/catalog', '公开目录'], ['/archive/recovered', '工作站备份索引']]],
      ['相关站点', [['/portal', '沅川晚报'], ['/company', '南桥建设集团'], ['/bus', '南桥公交']]]
    ]
  };

  function appendSiteFoot(root, r, siteKey) {
    const siteEl = $('.site', root);
    if (!siteEl) return;
    if (siteEl.matches('.site-last,.site-404,.site-403')) return;
    if (siteEl.querySelector('.portal-footer,.forum-foot,.site-foot,.admin-box,.v49-footer')) return;
    const foot = document.createElement('footer');
    foot.className = 'site-foot';
    const inner = document.createElement('div');
    inner.className = 'foot-inner';
    const cols = SITE_FOOT_COLS[siteKey];
    if (cols && cols.length) {
      const colWrap = document.createElement('div');
      colWrap.className = 'foot-cols';
      colWrap.innerHTML = cols.map(c => '<div class="foot-col"><b>' + c[0] + '</b>' +
        c[1].map(x => navLink(x[0], x[1])).join('') + '</div>').join('');
      inner.appendChild(colWrap);
    }
    const line = document.createElement('div');
    line.className = 'foot-line';
    line.textContent = SITE_FOOT_TEXT[siteKey] || '© 2009 沅川市';
    const urlLine = document.createElement('div');
    urlLine.className = 'foot-url';
    urlLine.textContent = fakeUrl(r);
    inner.appendChild(line);
    inner.appendChild(urlLine);
    foot.appendChild(inner);
    siteEl.appendChild(foot);
  }

  function navLink(route, text) {
    return '<a href="#" class="navlink" data-route="' + route + '">' + text + '</a>';
  }

  function markLinkStates(root) {
    const seen = new Set(state.seenRoutes);
    $$('.navlink[data-route]', root).forEach(a => {
      const rr = normalizeRoute(a.dataset.route);
      a.classList.toggle('is-current', rr === state.route);
      a.classList.toggle('is-visited', rr !== state.route && seen.has(rr));
      if (rr === state.route) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function appendSiteNav(root, siteKey) {
    const viewport = root;
    if (!viewport) return;
    if (siteKey === 'portal') {
      const mast = $('.portal-mast', viewport);
      if (!mast || $('.portal-nav', viewport)) return;
      const items = [
        ['/portal', '首页'], ['/portal/channel/all', '本地新闻'], ['/portal/classifieds', '分类广告'],
        ['/portal/obituaries', '讣告'], ['/portal/archive', '旧刊'], ['/portal/tv', '电视'],
        ['/portal/weather', '天气'], ['/portal/letters', '读者来信'], ['/forum', '论坛'], ['/bus', '公交']
      ];
      mast.insertAdjacentHTML('afterend', '<nav class="portal-nav" aria-label="站内导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    } else if (siteKey === 'forum') {
      const head = $('.forum-head', viewport);
      if (!head || $('.forum-nav', viewport)) return;
      const items = [
        ['/forum', '论坛首页'], ['/forum/board/demolition', '拆迁交流'],
        ['/forum/board/rent', '租房信息'], ['/forum/board/football', '足球版'], ['/forum/recover', '站务公告']
      ];
      head.insertAdjacentHTML('afterend', '<nav class="forum-nav" aria-label="论坛导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    } else if (siteKey === 'bus') {
      const head = $('.bus-head', viewport);
      if (!head || $('.bus-nav', viewport)) return;
      const items = [
        ['/bus', '本站首页'], ['/bus/lines', '线路查询'], ['/bus/fare', '票价与 IC 卡'],
        ['/bus/lost', '失物招领'], ['/bus/complaint', '服务监督'], ['/bus/dispatch', '调度室'],
        ['/bus/driver-notice', '驾驶员通知'], ['/portal', '沅川晚报']
      ];
      head.insertAdjacentHTML('afterend', '<nav class="bus-nav" aria-label="公交站内导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    } else if (siteKey === 'archive') {
      const head = $('.archive-head', viewport);
      if (!head || $('.archive-nav', viewport)) return;
      const items = [
        ['/archive', '检索首页'], ['/archive/catalog', '馆藏目录'],
        ['/archive/recovered', '备份资料索引'],
        ['/archive/reading-room', '阅览须知'], ['/archive/map', '馆藏地图'], ['/portal', '沅川晚报']
      ];
      head.insertAdjacentHTML('afterend', '<nav class="archive-nav" aria-label="档案馆导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    } else if (siteKey === 'company') {
      const head = $('.company-head', viewport);
      if (!head || $('.company-nav', viewport)) return;
      const items = [
        ['/company', '首页'], ['/company/projects', '项目展示'], ['/company/news', '集团新闻'],
        ['/company/bid', '招标公告'], ['/company/speech', '董事长致辞'], ['/company/gallery', '员工风采']
      ];
      head.insertAdjacentHTML('afterend', '<nav class="company-nav" aria-label="集团站内导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    } else if (siteKey === 'blog') {
      const head = $('.blog-head', viewport);
      if (!head || $('.blog-nav', viewport)) return;
      const items = [['/blog', '博客首页'], ['/blog/guestbook', '留言本'], ['/portal', '晚报'], ['/forum', '论坛']];
      head.insertAdjacentHTML('afterend', '<nav class="blog-nav" aria-label="博客导航">' +
        items.map(x => navLink(x[0], x[1])).join('') + '</nav>');
    }
  }

  function markActiveNav(root, route) {
    $$('nav a[data-route]', root).forEach(a => {
      const active = a.dataset.route === route;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  const SITE_HOME = {
    portal: '/portal', forum: '/forum', blog: '/blog',
    bus: '/bus', company: '/company', archive: '/archive'
  };
  const SITE_CRUMB_ANCHOR = {
    portal: '.portal-nav', forum: '.forum-nav', blog: '.blog-head',
    bus: '.bus-nav', archive: '.archive-nav'
  };

  function applySiteCrumb(root, page, route) {
    const viewport = root;
    if (!viewport) return;
    const siteEl = $('.site', viewport);
    if (!siteEl || siteEl.matches('.site-last,.site-404,.site-403')) return;
    const siteKey = page.site;
    const home = SITE_HOME[siteKey];
    if (!home || route === home || siteKey === 'company') return;
    if ($('.site-crumb', viewport)) return;
    const anchor = $(SITE_CRUMB_ANCHOR[siteKey], viewport);
    if (!anchor) return;
    const meta = Object.values(SITE_MAP).find(s => s.site === siteKey);
    const name = meta ? meta.name : '首页';
    const label = String(page.title || '').split(' - ')[0];
    const crumb = document.createElement('div');
    crumb.className = 'site-crumb';
    crumb.innerHTML = '<a href="#" class="navlink" data-route="' + home + '">' + name +
      '</a><span class="sep">›</span><b>' + label + '</b>';
    anchor.insertAdjacentElement('afterend', crumb);
  }

  function applyForumReply(root) {
    const viewport = root;
    if (!viewport) return;
    if (!$('.thread-post', viewport) || $('.forum-reply', viewport) || $('.life-thread', viewport)) return;
    const box = document.createElement('div');
    box.className = 'forum-reply';
    box.innerHTML = '<div class="reply-head">快速回复</div>' +
      '<textarea rows="4" disabled placeholder="游客无法回复，请先登录后发表。"></textarea>' +
      '<div class="reply-actions"><span>当前身份：游客 · 本版禁止发布未经核实的信息</span>' +
      '<button type="button" disabled>发表回复</button></div>';
    const pager = $('.forum-pager', viewport);
    const host = pager ? pager.parentNode : $('.thread-post', viewport).parentNode;
    host.appendChild(box);
  }

  const PORTAL_RELATED = {
    '/portal/news':['/portal/news/2','/company/projects'],
    '/portal/news/2':['/company/projects','/company/catalog/1'],
    '/portal/oldtown':['/portal/archive','/portal/news/2'],
    '/portal/news/3':['/archive/missing','/bus/dispatch'],
    '/portal/news/4':['/portal/notice','/portal/obituaries'],
    '/portal/feature/17':['/portal/feature/17/2','/archive/report-full']
  };
  function applyPortalExtras(root, route) {
    if(route==='/portal'||route.startsWith('/portal/local/')||route.startsWith('/portal/channel/'))return;
    if(!root||$('.article-extra',root))return;
    const headline=$('.headline',root),container=headline?.parentElement;if(!container)return;
    const used=new Set($$('a[data-route]',container).map(a=>a.dataset.route));
    const routes=(PORTAL_RELATED[route]||[]).filter(r=>r!==route&&!used.has(r)&&(PAGES[r]||HIDDEN[r]));
    const label=PERIOD_SOURCES[route]?'相关留存材料':'相关阅读';
    const extra=document.createElement('div');extra.className='article-extra';
    extra.innerHTML='<div class="article-editor">沅川晚报网络版</div>'+(routes.length?'<div class="article-related"><b>'+label+'</b><ul>'+routes.map(r=>'<li>'+navLink(r,routeTitle(r).replace(/\s*-\s*沅川晚报.*$/,''))+'</li>').join('')+'</ul></div>':'')+'<div class="article-tools"><a href="#" class="navlink js-print">打印本页</a><span>·</span><a href="#" class="navlink js-top">返回顶部</a></div>';
    container.append(extra);
  }

  const BLOG_COMMENTS = {
    '/blog/post/lastword': [
      ['老周', '2009-11-08 00:04', '清样我拿走了。你别等了。'],
      ['匿名', '2009-11-08 00:17', '明天还会出吗？'],
      ['桥头阿强', '2009-11-08 06:20', '南桥站那边昨晚有人等你。']
    ],
    '/blog/post/typesetting': [
      ['老周', '2009-10-28 23:12', '留白对了，字号再小一号。'],
      ['匿名', '2009-10-29 08:41', '第三段那个名字为什么空着？'],
      ['林秋', '2009-10-29 09:05', '名字不能错。等我确认。']
    ],
    '/blog/post/nightshift': [
      ['老周', '2009-11-08 00:12', '刚从印刷间出来，桌上那份清样我收好了。给你打电话一直不通，看到回一个。'],
      ['匿名', '2009-11-08 08:03', '早上经过报社，门口围了好多人，今天报纸没送来。这边有没有人知道怎么回事？'],
      ['桥头阿强', '2009-11-08 09:40', '车还在跑，我今早坐过。报社那边没开门，订报的先别跑过去，我下午再去问。']
    ],
    '/blog/post/recipe-cabbage': [
      ['阿琴', '2009-10-19 12:40', '梅干菜要提前泡，不然发苦。'],
      ['匿名', '2009-10-19 20:11', '照做了，咸了。但下饭。']
    ],
    '/blog/post/booklist': [
      ['小顾', '2009-10-01 21:03', '《城市边缘》那本，图书馆三楼有。'],
      ['匿名', '2009-10-02 08:17', '书单收了。最后一本找不到。']
    ],
    '/blog/post/mother': [
      ['阿琴', '2009-10-13 19:44', '信纸单独找个袋子装着吧，别夹在菜谱里，上回那页都让油浸透了。'],
      ['匿名', '2009-10-14 00:02', '我妈也不会用手机。']
    ],
    '/blog/post/typo': [
      ['老周', '2009-11-02 23:50', '名字那一栏多校一遍，清样拿到手也别急着扔。我桌上还留着上回出错的那张。'],
      ['小顾', '2009-11-03 09:12', '电脑里看久了眼睛花，打出来反而容易看出错字。我现在都先印一张。']
    ],
    '/blog/post/march': [
      ['老周', '2009-03-12 00:20', '那份旧样报还在我这里，折角处有点破，改天上班拿给你。'],
      ['匿名', '2009-03-12 10:05', '早上也在那边等过，雾大，看不清车。你后来坐上了没有？']
    ]
  };

  const BLOG_ORDER = [
    ['/blog/post/typesetting', '排版心得：讣告的留白'],
    ['/blog/post/nightshift', '夜班日记：最后一班'],
    ['/blog/post/film', '影评：雾中风景'],
    ['/blog/post/redpork', '红烧肉'],
    ['/blog/post/recipe-cabbage', '梅干菜烧肉'],
    ['/blog/post/booklist', '旧书单'],
    ['/blog/post/mother', '母亲的信'],
    ['/blog/post/typo', '排字间手记：错字'],
    ['/blog/post/notebook', '采访笔记：南桥站'],
    ['/blog/post/march', '三月十二'],
    ['/blog/post/lastword', '如果明天没有报纸']
  ];

  function applyBlogExtras(root, route) {
    if (!route.startsWith('/blog/post/')) return;
    const viewport = root;
    if (!viewport || $('.blog-comments', viewport)) return;
    const posts = $$('.blog-post', viewport);
    if (posts.length !== 1) return;
    const post = posts[0];
    let anchor = post;
    const idx = BLOG_ORDER.findIndex(x => x[0] === route);
    if (idx >= 0) {
      const prev = BLOG_ORDER[idx - 1], next = BLOG_ORDER[idx + 1];
      const nav = document.createElement('div');
      nav.className = 'post-nav';
      nav.innerHTML = (prev ? '<span class="pn">上一篇：' + navLink(prev[0], prev[1]) + '</span>' : '<span class="pn">已是第一篇</span>') +
        (next ? '<span class="pn">下一篇：' + navLink(next[0], next[1]) + '</span>' : '<span class="pn">已是最后一篇</span>');
      post.insertAdjacentElement('afterend', nav);
      anchor = nav;
    }
    const comments = BLOG_COMMENTS[route];
    if (!comments) return;
    const box = document.createElement('div');
    box.className = 'blog-comments';
    box.innerHTML = '<h3>评论（' + comments.length + '）</h3>' +
      comments.map(c => '<div class="comment"><div class="c-head"><b>' + c[0] + '</b><span>' + c[1] + '</span></div><p>' + c[2] + '</p></div>').join('') +
      '<div class="comment-form"><textarea rows="3" disabled placeholder="评论需经博主审核后显示。"></textarea><button type="button" disabled>提交评论</button></div>';
    anchor.insertAdjacentElement('afterend', box);
  }

  function ensureH1(root, title) {
    const viewport = root;
    if (!viewport) return;
    const siteEl = $('.site', viewport) || viewport;
    if (siteEl.querySelector('h1')) return;
    const h = document.createElement('h1');
    h.className = 'sr-only';
    h.textContent = title || document.title;
    siteEl.prepend(h);
  }

  const citySearchCache = new Map();
  function cityText(route,page) {
    if(citySearchCache.has(route))return citySearchCache.get(route);
    const host=document.createElement('div');
    host.innerHTML=page.render({info:[],flags:{},ending:null,settings:{}});
    host.querySelectorAll('nav,.portal-mast,.forum-head,.forum-nav,.blog-head,.blog-side,.blog-nav,.bus-head,.company-head,.company-nav,.archive-head,.site-foot,.portal-footer,.forum-foot,.city-article-links,.city-search,.city-results,.post-nav,.life-blog-side,.forum-pager,.city-pages,.city-meta a,.life-nav,.life-bbs-welcome,script,style').forEach(e=>e.remove());
    const raw=host.textContent.replace(/\s+/g,' ').trim();
    const item={route,title:page.title,raw};citySearchCache.set(route,item);return item;
  }
  const cityNorm=v=>String(v).normalize('NFKC').toLowerCase().replace(/\s+/g,'');
  function normalizeArchiveQuery(value){
    return String(value||'').normalize('NFKC').trim().slice(0,120)
      .replace(/[—–－]/g,'-')
      .replace(/(20\d{2})\s*[年.\/\-]\s*(\d{1,2})\s*[月.\/\-]\s*(\d{1,2})\s*日?/g,(_,y,m,d)=>y+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0'))
      .replace(/\b([AB])\s*-\s*(\d+)\b/gi,(_,prefix,n)=>prefix.toUpperCase()+'-'+n);
  }
  function availableWorkCopy(route){
    const page=PAGES[route]||HIDDEN[route];if(!page||!PERIOD_SOURCES[route])return false;
    if(PAGES[route])return true;
    const matched=route==='/archive/2005-03-11'&&state.flags.lookupIncident0311===true;
    return (page.requires||[]).every(has)&&(!(page.requiresAny||[]).length||page.requiresAny.some(has)||matched);
  }
  function searchWorkCopies(query,box){
    if(!box)return;const q=normalizeArchiveQuery(query),words=q.split(/\s+/).filter(Boolean).map(cityNorm);
    if(!words.length){box.replaceChildren();return;}
    const catalog=document.createElement('div');catalog.innerHTML=PAGES['/archive/recovered'].render(state);
    const entries=new Map(),add=(route,label='')=>{if(route!=='/archive/recovered'&&availableWorkCopy(route))entries.set(route,((entries.get(route)||'')+' '+label).trim());};
    // Search the current directory and documents the player has actually read.
    // Unvisited documents contribute only their already-listed title, not hidden body text.
    $$('.archive-table tr',catalog).forEach(row=>{
      const code=row.cells[0]?.textContent.trim();
      const label=[...row.cells].map(c=>c.textContent.trim()).join(' · ');
      if(code==='A-17')add(has('page3')?'/archive/doc/A-17':'/archive/report-full',label);
      if(code==='B-09')add('/archive/missing',label);
    });
    $$('a[data-route]',catalog).forEach(a=>add(a.dataset.route,a.textContent));
    state.seenRoutes.forEach(route=>add(route));
    const hits=[];
    for(const [route,label] of entries){
      const page=PAGES[route]||HIDDEN[route],title=PERIOD_SOURCES[route][1],read=isReadPage(route),copy=read?(state.pageCopies[route]||''):'';
      if(!words.every(w=>cityNorm(page.title+' '+title+' '+label+' '+copy).includes(w)))continue;
      const raw=(copy||label||title).replace(/\s+/g,' ').trim(),needle=q.toLowerCase(),at=raw.toLowerCase().indexOf(needle),start=at>28?at-28:0;
      hits.push({route,title,read,excerpt:(start?'…':'')+raw.slice(start,start+150)+(raw.length>start+150?'…':'')});
    }
    hits.sort((a,b)=>Number(b.read)-Number(a.read)||a.route.localeCompare(b.route));
    box.innerHTML='<p class="city-result-count">工作资料 · “'+escapeHtml(q)+'” · '+hits.length+' 条</p><p class="work-query-scope">检索范围：当前目录与已读副本</p>'+(hits.length?hits.map(x=>'<div class="city-hit"><a href="#" class="navlink" data-route="'+escapeHtml(x.route)+'">'+escapeHtml(x.title)+'</a><p>'+escapeHtml(x.excerpt)+'</p><small>'+(x.read?'已读副本':'目录条目')+' · '+escapeHtml(fakeUrl(x.route))+'</small></div>').join(''):'<p>没有匹配的工作资料，请核对题名、档号或日期，也可以继续查看下方目录。</p>')+'<p><a href="#" class="navlink" data-route="/archive/catalog">另查原站开放馆藏目录</a></p>';
    markLinkStates(box);$$('a[data-route]',box).forEach(a=>a.onclick=e=>{e.preventDefault();navigate(a.dataset.route);});
  }
  function citySearch(site,q,box){
    if(!box)return;
    q=String(q||'').trim().slice(0,120);
    const words=q.split(/\s+/).filter(Boolean).map(cityNorm).filter(Boolean);
    if(!words.length){box.textContent='请输入关键词。';return;}
    const predicate=CITY_PUBLIC_SEARCH[site];
    if(!predicate){box.textContent='此栏目不提供检索。';return;}
    const hits=[];
    for(const [route,page] of Object.entries(PAGES)){
      if(page.site!==site||!predicate(route))continue;
      const item=cityText(route,page), body=cityNorm(item.raw), title=cityNorm(item.title);
      if(!words.every(w=>(title+body).includes(w)))continue;
      const score=words.reduce((n,w)=>n+(title.includes(w)?12:0)+(body.includes(w)?1:0),0);
      // Extract a literal excerpt, not a prewritten answer.
      const rawLower=item.raw.toLowerCase();let i=rawLower.indexOf(q.toLowerCase());if(i<0){const positions=q.toLowerCase().split(/\s+/).map(w=>rawLower.indexOf(w)).filter(n=>n>=0);i=positions.length?Math.min(...positions):0;}
      const start=Math.max(0,i-28),end=Math.min(item.raw.length,i+100);
      hits.push({...item,score,excerpt:(start?'…':'')+item.raw.slice(start,end)+(end<item.raw.length?'…':'')});
    }
    hits.sort((a,b)=>b.score-a.score||a.route.localeCompare(b.route));
    const emphasize=text=>{const tokens=q.split(/\s+/).filter(Boolean).map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));if(!tokens.length)return escapeHtml(text);const rx=new RegExp('('+tokens.join('|')+')','gi');return String(text).split(rx).map((part,i)=>i%2?'<mark class="city-search-match">'+escapeHtml(part)+'</mark>':escapeHtml(part)).join('');};
    box.innerHTML='<p class="city-result-count">“'+escapeHtml(q)+'” · '+hits.length+' 条记录</p>'+(hits.length?hits.map(x=>'<div class="city-hit"><a href="#" class="navlink" data-route="'+escapeHtml(x.route)+'">'+emphasize(x.title)+'</a><p>'+emphasize(x.excerpt)+'</p><small>'+escapeHtml(fakeUrl(x.route))+'</small></div>').join(''):'<p>未找到匹配内容。可尝试缩短关键词或核对日期、编号。</p>');
    markLinkStates(box);$$('.navlink',box).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();navigate(a.dataset.route);}));
  }
  function bindCitySearch(viewport){
    $$('form[data-city-search]',viewport).forEach(f=>{
      const route=state.route;
      const input=f.elements.q;const result=f.nextElementSibling;f.noValidate=true;f.addEventListener('input',()=>input.removeAttribute('aria-invalid'));input.setAttribute('aria-label',({portal:'检索晚报新闻',forum:'检索论坛主题与回帖',blog:'检索已发表日志',bus:'检索线路与公告',company:'检索集团信息',archive:'检索开放馆藏目录'})[f.dataset.citySearch]||'站内检索');
      input.maxLength=120;
      input.addEventListener('input',()=>{if(!input.value.trim()&&state.searches[route]){delete state.searches[route];if(result)result.replaceChildren();save();}});
      if(state.searches[route]){input.value=state.searches[route];citySearch(f.dataset.citySearch,input.value,result);}
      f.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim().slice(0,120);if(!q){result.textContent='请填写'+({portal:'新闻标题、关键词或日期',forum:'主题、回帖内容或用户名',blog:'日志标题或正文关键词',bus:'线路号、站名或公告关键词',company:'项目、招聘或招标关键词',archive:'档号、题名或年度'})[f.dataset.citySearch]+'。';input.setAttribute('aria-invalid','true');input.focus();return;}if(q){if(Object.keys(state.searches).length>=80&&!state.searches[route])delete state.searches[Object.keys(state.searches)[0]];state.searches[route]=q;}else delete state.searches[route];citySearch(f.dataset.citySearch,q,result);save();});
    });
  }
  function addNotebookNote(text,route){
    if(state.notes.length>=150){toast('调查笔记摘录已满，请整理后再添加。');return;}
    state.notes.push({text:String(text).trim().slice(0,1200),route,kind:'待核',comment:''});save();renderRecords();toast('已加入自选摘录');
  }
  function openNotebookEditor(index,selected=''){
    const n=index===null?{text:selected,route:state.route,kind:'待核',comment:''}:state.notes[index];if(!n)return;
    const wrap=openModal(`<button class="modal-close" aria-label="关闭">×</button><h2>调查笔记 · ${index===null?'新摘录':'编辑摘录'}</h2><p class="city-meta">来源：${escapeHtml(fakeUrl(n.route))}</p><label>原文或自记内容<textarea id="note-text" rows="5" maxlength="1200">${escapeHtml(n.text)}</textarea></label><label>自己的判断<select id="note-kind">${['待核','事实','推测','传言'].map(k=>`<option ${n.kind===k?'selected':''}>${k}</option>`).join('')}</select></label><label>备注<textarea id="note-comment" rows="3" maxlength="600">${escapeHtml(n.comment)}</textarea></label><div class="modal-actions"><button class="mbtn primary" id="note-save">保存</button>${index===null?'':'<button class="mbtn" id="note-delete">删除摘录</button>'}</div>`);
    $('#note-save',wrap).addEventListener('click',()=>{const text=$('#note-text',wrap).value.trim();if(!text){toast('请填写摘录内容');return;}const entry={text,route:n.route,kind:$('#note-kind',wrap).value,comment:$('#note-comment',wrap).value.trim()};if(index===null){if(state.notes.length>=150){toast('调查笔记已满');return;}state.notes.push(entry);}else state.notes[index]=entry;pendingSelection="";save();closeModal();renderRecords();});
    const del=$('#note-delete',wrap);if(del)del.addEventListener('click',()=>{state.notes.splice(index,1);save();closeModal();renderRecords();});
  }

  function bindPage() {
    const viewport = $('#viewport');
    if (!viewport) return;
    bindCitySearch(viewport);
    bindServiceControls(viewport);
    const capturedRoute=state.route;
    $$('details',viewport).filter(d=>!d.closest('.edition-attachment,.v424-event')).forEach(d=>d.addEventListener('toggle',()=>{if(d.isConnected&&state.route===capturedRoute&&isReadPage(capturedRoute)){captureReadPage(capturedRoute,viewport);save();}}));
    bindEditionControls(viewport, {size:()=>{state.settings.font=state.settings.font==='large'?'normal':'large';applySettings();save();}, compare:()=>openReviewDesk('compare'),photo:(src,caption)=>{if(!/^assets\/[\w./-]+$/.test(src))return;openModal('<button class="modal-close" aria-label="关闭照片">×</button><figure class="edition-photo-view"><img src="'+escapeHtml(src)+'" alt="'+escapeHtml(caption)+'"><figcaption>'+escapeHtml(caption)+'</figcaption></figure>');}});
    const boardFilter=$('#forum-search',viewport);
    if(boardFilter){
      const rows=$$('.life-table tbody tr',viewport);
      const status=document.createElement('small');status.className='board-filter-status';status.setAttribute('role','status');boardFilter.insertAdjacentElement('afterend',status);
      const filter=()=>{const q=cityNorm(boardFilter.value.trim());let shown=0;rows.forEach(row=>{const match=!q||cityNorm(row.textContent).includes(q);row.hidden=!match;if(match)shown++;});status.textContent=q?`本页 ${shown} / ${rows.length} 条`:'';};
      boardFilter.addEventListener('input',filter);boardFilter.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();filter();}});
    }

    $$('.navlink', viewport).forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        if(a.dataset.route){if(a.dataset.route==='/archive/catalog'&&['城市规划','市政道路','公共建筑'].includes(a.dataset.serviceCategory))state.searches['/archive/catalog']=a.dataset.serviceCategory;navigate(a.dataset.route);}
      });
    });
    $$('.js-print', viewport).forEach(a => a.addEventListener('click', (e) => {
      e.preventDefault();
      try { window.print(); } catch (err) {   }
    }));
    $$('.js-top', viewport).forEach(a => a.addEventListener('click', (e) => {
      e.preventDefault();
      viewport.scrollTop = 0;
    }));

    $$('.info', viewport).forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        learn(el.dataset.info);
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          learn(el.dataset.info);
        }
      });
    });

    $$('[data-action]', viewport).forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        handleAction(el.dataset.action, el);
      });
    });

    $$('[data-route]', viewport).forEach(el => {
      if (el.classList.contains('navlink')) return;
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigate(el.dataset.route);
      });
    });

    $$('.pg', viewport).forEach(pg => {
      pg.setAttribute('role', 'button');
      pg.setAttribute('tabindex', '0');
      const unavailable = () => toast('该分页未包含在恢复备份中。');
      pg.addEventListener('click', unavailable);
      pg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); unavailable(); } });
    });
    $$('.forum-toolbar .btn-old', viewport).filter(b => !b.dataset.action && !b.dataset.route).forEach(b => {
      b.addEventListener('click', () => {
        if (b.textContent.trim() === '刷新') renderRoute(state.route, true);
        else toast('恢复备份为只读，不能发布新内容。');
      });
    });
    const galleryTags=$$('.gallery-tags span',viewport);
    if(galleryTags.length){
      const pictures=$$('.gallery-item',viewport), grid=$('.gallery-grid',viewport);
      const status=document.createElement('p');status.className='gallery-filter-status';status.setAttribute('role','status');grid?.insertAdjacentElement('afterend',status);
      galleryTags.forEach(tag=>{
        tag.setAttribute('role','button');tag.setAttribute('tabindex','0');tag.setAttribute('aria-pressed',String(tag===galleryTags[0]));
        const filter=()=>{const label=tag.textContent.trim();let count=0;galleryTags.forEach(x=>x.setAttribute('aria-pressed',String(x===tag)));pictures.forEach(pic=>{const visible=label==='全部'||(label==='工地'&&/工地|外立面|南桥花园/.test(pic.textContent));pic.hidden=!visible;if(visible)count++;});status.textContent=count?`本分类共 ${count} 张照片。`:'此分类暂无公开照片。';};
        tag.addEventListener('click',filter);tag.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();filter();}});
      });
    }
    $$('.search-hot button', viewport).forEach(tag => tag.addEventListener('click', () => {
      const input = $('#search-input');
      if (input) { input.value = tag.textContent.trim(); handleAction('search'); }
    }));
    const rec = $('#recover-input');
    if (rec) rec.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); handleAction('recover'); } });
    const arc = $('#archive-input');
    if (arc) {
      if(state.route==='/archive/recovered'){
        arc.value=state.searches['/archive/recovered']||'';
        if(arc.value)searchWorkCopies(arc.value,$('#archive-local-results'));
        arc.addEventListener('input',()=>{if(!arc.value.trim()){delete state.searches['/archive/recovered'];$('#archive-local-results')?.replaceChildren();save();}});
      }
      arc.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); handleAction('archive-search'); } });
    }
    const si = $('#search-input');
    if (si) { si.value=state.searches['/search']||''; if(si.value)citySearch('portal',si.value,$('#search-results')); si.addEventListener('input',()=>{if(!si.value.trim()){delete state.searches['/search'];$('#search-results').replaceChildren();save();}}); si.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); handleAction('search'); } }); }
    const au = $('#admin-user'), ap = $('#admin-pass');
    [au, ap].forEach(inp => { if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); handleAction('login'); } }); });
  }

  function handleAction(action, el) {
    if (action === 'recover') {
      const v = ($('#recover-input') || {}).value || '';
      const value=v.normalize('NFKC').trim().toUpperCase().replace(/[—–－]/g,'-');const id=/^\d{4}$/.test(value)?'NQ-'+value:value.replace(/^NQ\s*-?\s*/, 'NQ-');
      if (id === 'NQ-1107') { state.flags.lookupThread1107=true;save();navigate('/forum/recover?NQ-1107'); }
      else if (id === 'NQ-1108') { navigate('/forum/recover?NQ-1108'); }
      else { editionFieldError($('#recover-input'),id?'未找到该编号的留存主题，请核对原帖编号。':'请填写主题编号。');sfx('error'); }
    } else if (action === 'archive-search') {
      const raw=String($('#archive-input')?.value||'').trim().slice(0,120),v=normalizeArchiveQuery(raw);
      if(!v){editionFieldError($('#archive-input'),'请填写档号、日期或题名。');return;}
      if(Object.keys(state.searches).length>=80&&!state.searches['/archive/recovered'])delete state.searches[Object.keys(state.searches)[0]];
      state.searches['/archive/recovered']=raw;save();
      if (/(^|[^a-z0-9])2005-03-11(?![a-z0-9])/i.test(v)) { state.flags.lookupIncident0311=true;save();navigate('/archive/2005-03-11'); }
      else if (/(^|[^a-z0-9])2005-03-18(?![a-z0-9])/i.test(v)) { navigate('/archive/2005-03-18'); }
      else if (/(^|[^a-z0-9])A-?17(?![a-z0-9])/i.test(v)) navigate(has('page3') ? '/archive/doc/A-17' : '/archive/report-full');
      else if (/(^|[^a-z0-9])B-?09(?![a-z0-9])|失踪/i.test(v)) navigate('/archive/missing');
      else if (/(^|[^a-z0-9])B-?10(?![a-z0-9])|人员/i.test(v)) navigate('/archive/personnel');
      else if (/(^|[^a-z0-9])B-?11(?![a-z0-9])|赵国强|寻人/i.test(v)) navigate('/archive/zhaoguoxiang');
      else { const box=$('#archive-local-results');if(box)searchWorkCopies(v,box);else toast('没有找到相关卷宗，请回工作资料目录查询。'); }
    } else if(action==='cms-logout'){state.flags.cmsRole=null;state.flags.honeypot=false;save();navigate('/admin');
    } else if(action==='cms-resume'){if(state.flags.cmsRole==='maintenance'){navigate('/admin/honeypot');return;}if(state.flags.cmsRole!=='editor'){navigate('/admin');return;}if(['victim_name','page3','pattern'].every(has)&&materialRead('interview')){learn('original',true,'/last-edition');navigate('/last-edition');}else {navigate('/admin/pending');toast('核验尚未完成，请查看待核项目。');}
    } else if (action === 'login') {
      const u = (($('#admin-user') || {}).value || '').trim().toLowerCase();
      const p = (($('#admin-pass') || {}).value || '').trim();
      if (!u || !p) {const target=!u?$('#admin-user'):$('#admin-pass');const err=$('#login-err');if(err)err.textContent=!u?'请填写编辑账号。':'请填写密码。';target?.setAttribute('aria-invalid','true');target?.focus();return;}
      if (u === 'admin' && p === 'admin') {
        state.flags.honeypot = true; state.flags.cmsRole='maintenance'; save();
        navigate('/admin/honeypot');
        toast('已登录：admin');
        return;
      }
      if ((u === 'zhengwei' || u === '郑维') && p === '0311') {
        state.flags.honeypot = false;
        state.flags.cmsRole='editor';
        const coreReady = ['victim_name', 'page3', 'pattern'].every(has) && materialRead('interview');
        save();
        if (!coreReady) {
          navigate('/admin/pending');
          toast('历史账号已验证 · 清样待核');
          return;
        }
        learn('original', true, '/last-edition');
        save();
        navigate('/last-edition');
        toast('已接续值班编辑会话');
        return;
      }
      const err = $('#login-err');
      if (err) err.textContent = '账号与密码不匹配，请核对后重试。';
      $('#admin-pass')?.setAttribute('aria-invalid','true');$('#admin-pass')?.focus();
      sfx('error');
    } else if (action === 'search') {
      const q=String($('#search-input')?.value||'').trim().slice(0,120);
      if(q){if(Object.keys(state.searches).length>=80&&!state.searches['/search'])delete state.searches[Object.keys(state.searches)[0]];state.searches['/search']=q;}else delete state.searches['/search'];
      citySearch('portal',q,$('#search-results'));save();
      sfx('click');
    } else if (action === 'audit') {
      openReviewDesk();
    } else if (action === 'sort') {
      openSort();
    } else if (action === 'compare') {
      openCompare();
    } else if (action === 'read-witness') {
      if (!has('zhaomin')) learn('zhaomin', true, '/forum/user/zhaomin');
      state.flags.read_witness_request = true;
      save();
      sfx('reveal');
      renderRoute(state.route, true);
      toast('已读证人请求：隐去赵敏与夜班工人身份');
    } else if (action === 'redact') {
      state.flags.redacted = true;
      learn('victim_name', true, '/archive/2005-03-11');
      save();
      toast('已恢复死者姓名：赵国强');
      sfx('stamp');
      renderRoute(state.route, true);
    } else if (action === 'sign') {
      if(state.ending){toast('该清样已经处理，历史副本不能重新签版。');return;}
      if (state.flags.honeypot) {
        toast('系统维护账号仅有查看权限，不能签版或撤版。');
        sfx('error');
        return;
      }
      if(state.flags.cmsRole!=='editor'){toast('请先登录编辑账号。');return;}
      const v = el.dataset.version;
      if (v === 'original' || v === 'witness') {
        const required = ['original', 'victim_name', 'page3', 'pattern'];
        const missing = required.filter(id => !has(id));
        if (missing.length) {
          toast('发稿核验未完成：' + missing.map(id => INFO_LABELS[id]).join('、'));
          sfx('error');
          return;
        }
        if (!materialRead('interview')) {
          toast('发稿核验未完成：请先查阅询问笔录全文，核对原稿引用的证人材料。');
          sfx('error');
          return;
        }
        if (v === 'witness' && !state.flags.read_witness_request) {
          toast('尚未读取证人的匿名请求。');
          sfx('error');
          return;
        }
      }
      openSignConfirm(v);
    } else if (action === 'back') {
      if(activeTab()?.historyIndex>0)tabGo(-1);else navigate(SITE_HOME[routeSite(state.route)]||'/portal');
    }
  }

   
  function openSort() {
    const rows = [
      { date: '2008-12-20', status: '无人认领', item: '公交卡（0311）', place: '17 路末班车' },
      { date: '2006-03-12', status: '无人认领', item: '红色雨伞', place: '南桥站候车亭' },
      { date: '2007-08-03', status: '无人认领', item: '黑色雨鞋', place: '南桥站候车亭' }
    ];
    let asc = false, solved = false;
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">LOST & FOUND</div>
      <h2>失物登记簿</h2>
      <p>按发现日期排列。点击表头切换顺序。</p>
      <table class="project-table">
        <thead><tr><th><button id="sort-date" class="btn-old" style="padding:2px 6px">发现日期 ↕</button></th><th>物品</th><th>地点</th><th>认领状态</th></tr></thead>
        <tbody id="sort-body"></tbody>
      </table>
      <div id="sort-msg" class="scene-note" style="min-height:18px"></div>
      <div class="modal-actions"><button class="mbtn" id="sort-archive">查阅 B-09 卷宗</button><button class="mbtn" id="sort-cancel">关闭</button></div>
    `);
    const body = $('#sort-body', wrap), msg = $('#sort-msg', wrap), dateBtn = $('#sort-date', wrap);
    function renderRows() {
      const list = rows.slice().sort((a, b) => asc ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
      if (body) body.innerHTML = list.map(r => `<tr><td>${r.date}</td><td>${r.item}</td><td>${r.place}</td><td>${r.status}</td></tr>`).join('');
    }
    renderRows();
    if (dateBtn) dateBtn.addEventListener('click', () => {
      asc = !asc;
      renderRows();
      sfx('click');
      if (msg) msg.textContent = '已按日期排序。';
      if (msg) msg.textContent = '已按日期排序。可对照 B-09 卷宗核实这些记录。';
    });
    const cross=$('#sort-archive',wrap);if(cross)cross.addEventListener('click',()=>{closeModal();navigate('/archive/missing');});
    const cancel = $('#sort-cancel', wrap);
    if (cancel) cancel.addEventListener('click', closeModal);
  }

   
  function openCompare() {
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">PHOTO REGISTER · LF-2006-0312</div>
      <h2>红伞照片与背注</h2>
      <p>照片与文字背注是两条材料：画面只证明伞的外观，刻字来自登记人的文字记录。</p>
      <div class="scene-photo"><img src="assets/red_umbrella_platform.jpg" alt="雾中候车亭旁的一把红伞"><div class="cap">失物登记附片 · 2006-03-12 · 不与其他机位照片叠合</div></div>
      <div class="doc doc-dossier" style="margin-top:10px;padding:14px">
        <b>原件背注（转录）</b>
        <p>“红伞一把，伞柄刻 L.Q.。南桥站候车亭拾得。附片后补入集团 2005 年相册，同册附当年 3 月工资表。”</p>
        <p style="color:#7d7662">刻字在照片中不可辨认，不能声称通过放大或照片重合看见。</p>
      </div>
      <div class="modal-actions"><button class="mbtn primary" id="compare-detail">记录照片与背注</button><button class="mbtn" id="compare-close">关闭</button></div>
    `);
    const detail = $('#compare-detail', wrap);
    if (detail) detail.addEventListener('click', () => {
      state.flags.umbrella_note_read = true;
      learn('red_umbrella', true, '/company/gallery/2005');
      save();
      setTimeout(() => { closeModal(); renderRoute(state.route, true); }, 700);
    });
    const close = $('#compare-close', wrap);
    if (close) close.addEventListener('click', () => { closeModal(); renderRoute(state.route, true); });
  }

   
  function openSignConfirm(version) {
    const label = {
      original: '签发原稿',
      witness: '签发证人保护版',
      edited: '签发删改版',
      stop: '撤版'
    }[version] || '签版';
    const desc = {
      original: '以完成核验的原稿签发，保留赵敏与夜班工人的原始身份资料；公开身份可能给证人带来风险。',
      witness: '保留事实与证据编号，按证人请求隐去可识别身份。',
      edited: '按郑维审定的文本刊发，保留“抑郁自杀”与“离家出走”的表述。',
      stop: '不签发任何版本，原稿与删改版均保留为未印清样。'
    }[version] || '';
    const wrap = openModal(`
      <button class="modal-close" aria-label="关闭">×</button>
      <div class="modal-kicker">SIGN OFF</div>
      <h2>${label}</h2>
      <p>${desc}</p>
      <p class="sign-quality-note">调查笔记中有 ${reviewSubmitted()} 项判断、${timelineStats().placed} 项时间记录，不随稿件发布。</p>
      ${!horrorFlags().E06&&$('[data-horror-event="E06"]',$('#viewport'))?'<p class="v436-sign-pending">还有一份签版校验缓存尚未读取。<button type="button" class="btn-old" id="sign-cache">读取缓存</button>　也可以直接签版。</p>':''}
      <p style="color:#a6492e">确认后不可撤销。</p>
      <div class="modal-actions">
        <button class="mbtn primary" id="sign-yes">${version === 'stop' ? '确认撤版' : '确认签版'}</button>
        <button class="mbtn" id="sign-review">核对材料</button>
        <button class="mbtn" id="sign-no">再想想</button>
      </div>
    `);
    const yes = $('#sign-yes', wrap);
    const no = $('#sign-no', wrap);
    if (no) no.addEventListener('click', closeModal);
    $('#sign-review',wrap)?.addEventListener('click',openReviewDesk);
    $('#sign-cache',wrap)?.addEventListener('click',()=>{closeModal();startHorror('E06',true);});
    if (yes) yes.addEventListener('click', () => {
      closeModal();
      printThenEnding(version);
    });
  }

  function capturePublication(version){
    const card=$('.last-card[data-edition="'+version+'"]',$('#viewport'));if(!card)return null;
    const blocks=[...card.children].filter(n=>n.matches('p,aside.edition-editor-note')).map(n=>n.tagName==='ASIDE'?{kind:'note',title:$('b',n)?.textContent||'',paragraphs:$$('p',n).map(p=>p.textContent)}:{kind:n.classList.contains('publication-attachments')?'attachments':'paragraph',text:n.textContent});
    return {version,title:$('h2',card)?.textContent||'',byline:$('.byline',card)?.textContent||'',blocks};
  }
  function printThenEnding(version) {
    if(state.ending)return;
    const publication=version==='stop'?null:capturePublication(version);
    if(version!=='stop'&&!publication){toast('未找到当前清样，请返回待签页重新核对。');return;}
    const key=version==='edited'?'complicity':version==='stop'?'silence':version==='witness'?'witness':'truth';
    const availableVersions=['original','edited',...(state.flags.read_witness_request?['witness']:[])];
    state.ending=key;state.release={...buildRelease(key),publicationVersion:1,publication,availableVersions,review:investigationSnapshot()};save();
    sfx(version === 'stop' ? 'stamp' : 'print');
    const overlay = document.createElement('div');
    overlay.className = 'print-overlay';
    if (version === 'stop') {
      overlay.innerHTML = `
        <div class="print-sheet">
          <div style="text-align:center;font-family:var(--mono);font-size:8px;letter-spacing:.2em;color:#8c8579">LAST EDITION · NOT SIGNED</div>
          <h2>最后一版未签印</h2>
          <div class="pline"></div>
          <p>${availableVersions.length===3?'原稿、删改版与证人保护版':'原稿与删改版'}均保留在本机。印刷机没有送纸，没有任何一篇文章以本次操作见报。</p>
          <p>清样状态：撤版保留　·　签发人：无<br>原清样：2009-11-07 23:59　·　恢复工作站：2026 年</p>
        </div>`;
    } else {
      const lines=publication.blocks.filter(b=>b.kind==='paragraph').slice(0,2).map(b=>b.text);
      overlay.innerHTML = `
        <div class="print-sheet">
          <div style="text-align:center;font-family:var(--mono);font-size:8px;letter-spacing:.2em;color:#8c8579">YUANCHUAN EVENING NEWS · LAST EDITION</div>
          <h2>${escapeHtml(publication.title)}</h2>
          <div class="pline"></div>
          ${lines.map(line=>'<p>'+escapeHtml(line)+'</p>').join('')}
          <p class="publication-print-note">签发文本摘页 · 全文已保存，可在后续记录中回看。</p>
          <div class="pline"></div>
          <div style="display:flex;justify-content:space-between;font-family:var(--mono);font-size:8px;color:#8c8579"><span>值班编辑：${version === 'edited' ? '郑维' : '林秋'}</span><span>原清样 2009-11-07 23:59</span></div>
        </div>`;
    }
    document.body.appendChild(overlay);
    const generation=screenGeneration;
    setTimeout(() => {
      overlay.remove();
      if(generation===screenGeneration && state.ending===key)showEnding(key);
    }, state.settings.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 3200 : 100);
  }

  const ENDINGS = {
    complicity: {
      title: '共谋',
      text: '郑维审定的稿子刊出了。\n林秋的讣告没改。三份失踪卷宗还是原来的结论。\n2026 年 11 月 8 日 23:59，郑维的名字从待签队列中消失。第八版重新排了一张讣告。身份一栏写着值班编辑，姓名是你。拟刊日期是明天。'
    },
    truth: {
      title: '真相',
      text: '林秋的原稿刊出了。\n赵国强事故材料公开，郑维和马国强接受调查。南桥站三起失踪案重新立卷，三人下落待查。\n十七年前没有签出的稿子终于见了报。恢复站关停前，第八版的待签队列空了。'
    },
    witness: {
      title: '证人',
      text: '证人保护版刊出了。\n事故材料公开，三起失踪案重新核查。公开附件里没有赵敏的姓名和住址，也没有夜班工人的身份信息。\n恢复站关闭待签队列。最后一条记录的历史编辑栏里，是林秋。'
    },
    silence: {
      title: '停刊',
      text: '恢复端待签任务已撤下。\n清样留在本机，网站下线。三起失踪案仍未重查，赵国强的事故材料也没有公开。\n退出之前，郑维的待签讣告还在缓存里。没有签发人。'
    }
  };

  function buildRelease(key){
    return {key, identities:key==='truth', attachments:signingSupplements(state), evidence:state.info.length, noteCount:state.notes.length};
  }
  function openEpilogue(){
    $('.ending-screen')?.remove();closeModal();closeDrawer();
    $('#start-screen').classList.add('hidden');$('#game').classList.remove('hidden');
    navigate('/portal/epilogue');
  }
  const THANKS = {
    truth:'林秋的稿子终于见报了，谢谢你把这件事查到了最后。',
    witness:'谢谢你让这篇稿子见报，也替留下线索的人多想了一步。',
    complicity:'不管这次选了哪一版，都谢谢你把故事玩到了最后。',
    silence:'即使没有签出最后一版，也谢谢你愿意读完这份旧档案。'
  };

  function showEnding(key) {
    $('#start-screen').classList.add('hidden');
    stopHorror(false);closeModal();closeDrawer();
    state.ending = key;
    if(!state.release)state.release=buildRelease(key);
    save();
    $('.ending-screen')?.remove();
    $('#game').classList.add('hidden');
    const e = ENDINGS[key] || ENDINGS.silence;
    const t = THANKS[key] || THANKS.silence;
    const el = document.createElement('div');
    el.className = 'ending-screen';
    el.setAttribute('role','region');el.setAttribute('aria-label','调查结束');
    el.innerHTML = `
      <div class="ending-inner">
        <div class="ending-kicker">ENDING · ${escapeHtml(e.title)}</div>
        <div class="ending-title">${escapeHtml(e.title)}</div>
        <div class="ending-text">${escapeHtml(e.text)}</div>
        <div class="v428-ending-coda"><small>恢复工作站 / 会话结束</small><p>${V447_QUEUE[key]||''}</p></div>
        <section class="v47-ending-report"><h3>调查回顾</h3>${reportHtml(state.release?.review)}</section>
        <div class="ending-actions">
          <button class="mbtn primary" data-ending="thanks">继续 · 制作组后记</button>
          <button class="mbtn" data-ending="archive">查看签版后的记录</button>
          <button class="mbtn" data-ending="title">回到标题</button>
          <button class="mbtn" data-ending="restart">重新开始</button>
        </div>
      </div>
      <article class="thanks-card v449-letter" data-thanks="${escapeHtml(key)}" hidden>
        <header class="v449-letter-mast"><span>ABC STUDIO</span><span>制作组后记 / 终刊</span></header>
        <div class="v449-letter-art" aria-hidden="true"><svg viewBox="0 0 280 126" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="1.4" fill="none"><path d="M26 25h174v77H26zM38 36h151M38 45h151M38 57h68v33H38zM116 57h73m-73 8h73m-73 8h73m-73 8h57m-57 8h68M26 102h184l14-13V13H50l-24 12M210 13v76h14"/><path d="M40 83l17-15 13 9 16-17 18 23M49 60h8m172 37h26m-13-13v26"/><circle cx="240" cy="32" r="13"/><path d="M240 24v8l6 4"/></g><path d="M12 110h256" stroke="currentColor" stroke-dasharray="2 4"/></svg></div>
        <div class="thanks-eyebrow">故事结束了 / 写给读到这里的你</div>
        <h2 class="thanks-title" tabindex="-1">谢谢你玩到最后</h2>
        <div class="thanks-body"><p>${escapeHtml(t)}</p><p>做这部游戏时，我最喜欢的是翻旧论坛、看那些没什么人回复的帖子，再一点点把它们拼进故事里。希望你也曾有那么一会儿，真的觉得自己打开了十七年前的网站。</p><p>如果有哪处没看懂，或者发现了 bug，欢迎来小红书告诉我。也很想看看大家最后选了哪一版。谢谢你玩到这里 (´▽｀)</p></div>
        <div class="thanks-sign">abc studio　·　《明日讣告》</div>
        ${authorCard()}
        <div class="v449-letter-support"><p>喜欢这部作品的话，也可以自愿支持 1 元，当然，不支持也完全没关系。</p><button class="mbtn" data-thanks-support>♡ 支持后续创作</button></div>
        <div class="thanks-actions"><button class="mbtn primary" data-ending="archive">查看签版后的记录</button><button class="mbtn" data-ending="back">回看本次结局</button><button class="mbtn" data-thanks-restart>重新开始</button><button class="mbtn ghost" data-thanks-title>回到标题</button></div>
      </article>`;
    document.body.appendChild(el);
    $$('[data-ending]', el).forEach(b => b.addEventListener('click', () => {
      if(b.dataset.ending==='thanks'||b.dataset.ending==='back'){const thanks=b.dataset.ending==='thanks';$('.ending-inner',el).hidden=thanks;$('.v449-letter',el).hidden=!thanks;el.scrollTop=0;(thanks?$('.thanks-title',el):$('[data-ending=thanks]',el)).focus({preventScroll:true});}
      else if (b.dataset.ending === 'restart') { confirmReset(); }
      else if(b.dataset.ending==='archive'){openEpilogue();}
      else { el.remove(); $('#game').classList.add('hidden'); $('#start-screen').classList.remove('hidden'); refreshStart(); }
    }));
    $$('[data-thanks-support]', el).forEach(b => b.addEventListener('click', () => {
      showSupport();
    }));
    $$('[data-thanks-restart]', el).forEach(b => b.addEventListener('click', () => confirmReset()));
    $$('[data-thanks-title]', el).forEach(b => b.addEventListener('click', () => {
      el.remove(); $('#game').classList.add('hidden'); $('#start-screen').classList.remove('hidden'); refreshStart();
    }));
    el.querySelector('[data-ending=thanks]').focus({preventScroll:true});
    sfx('stamp');
    sfx('ending');
  }

   
  function refreshStart() {
    const cont = $('#btn-continue'), start = $('#btn-start'), endEl = $('#start-ending');
    const oldBtn = $('#btn-oldpaper'), sub = $('.start-sub'), status = $('#start-save-status');
    const saved = hasSave(), ended = !!(state.ending && ENDINGS[state.ending]);
    const label = (btn, value) => { const node = $('.start-btn-label',btn); if(node) node.textContent=value; };
    if (cont) {cont.disabled = !saved;cont.classList.toggle('hidden',!saved);cont.classList.toggle('primary',saved);label(cont,ended?'查看后续存档':'继续调查');}
    if (start) {start.classList.toggle('primary',!saved);label(start,saved?'重新开始':'开始调查');}
    if (oldBtn) oldBtn.classList.toggle('hidden', !ended);
    if (status) status.textContent=storageFailed?'本机存档不可用，关闭网页可能丢失进度。':ended?'本次调查已经结束':saved?'检测到本机调查记录':'尚无本机调查记录';
    if (sub) {
      if (!sub.dataset.base) sub.dataset.base = sub.textContent;
      const subs = {
        complicity: '网站还在运行。明天的讣告上，是你的名字。',
        truth: '最后一版已经刊发，网站随后关停。',
        witness: '证人保护版已经签发，公开稿中隐去了证人身份。',
        silence: '最后一版没有印出来，网站已下线。'
      };
      sub.textContent = (ended && subs[state.ending]) || sub.dataset.base;
    }
    if (endEl) {
      endEl.classList.toggle('hidden',!ended);
      endEl.textContent=ended?`已完成：${ENDINGS[state.ending].title}`:'';
    }
  }

  function resetProgress() {
    stopHorror(false);lastMajorEnd=0;
    supportActiveSeconds=0;supportLastTick=Date.now();supportWindowUntil=0;
    screenGeneration++; $('.print-overlay')?.remove(); $('#loading')?.classList.add('hidden');
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {   }
    state.info = [];
    state.sources = {};
    state.notes = [];
    state.searches = {};
    state.audit = {};
    state.timeline = [];state.customEvents=[];state.pageCopies={};state.pageCopyLengths={};compareFilter={site:'',query:''};ownEdit=-1;state.compareNote='';reviewTab='compare';reviewItemId='';relationEdit=-1;state.compareRefs=['',''];state.relations=[];
    state.flags = {};
    state.ending = null;
    state.release = null;
    state.seenRoutes = [];
    pendingSelection='';
    dismissBrowserPopups();
    closeDrawer();
    state.route = '/portal';
    state.visited = ['portal'];
    state.tabs = [];
    state.activeTabId = null;
    currentRendered = null;
    try { history.replaceState(null, '', '#/portal'); } catch (e) { location.hash = '#/portal'; }
    ensureTabs();
    renderRecords();
  }

  function startGame() {
    initAudio();
    ensureTabs();
    $('#start-screen').classList.add('hidden');
    $('#game').classList.remove('hidden');
    renderTabs();
    refreshStatus();
    const loading = $('#loading');
    if (loading) {
      loading.classList.add('start-loading');
      $('#loading-text').textContent='正在读取网站备份…';
      loading.classList.remove('hidden');
      const generation=++screenGeneration;
      setTimeout(() => {
        if(generation!==screenGeneration)return;
        loading.classList.add('hidden');
        loading.classList.remove('start-loading');
        const raw = location.hash ? parseHash() : (state.route || '/portal');
        navigate(raw);
      }, state.settings.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 1200 : 80);
    } else {
      navigate(parseHash() || state.route || '/portal');
    }
  }

  function applySettings() {
    document.body.classList.toggle('horror-standard',state.settings.horrorImages===true);
    document.body.classList.toggle('no-crt', !state.settings.crt);
    document.body.classList.toggle('no-motion', !state.settings.motion);
    document.documentElement.dataset.font = state.settings.font || 'normal';
    $('#game')?.classList.toggle('browser-compact',!!state.settings.compact);
    const compact=$('[data-browser-command="compact"]');if(compact)compact.textContent=state.settings.compact?'恢复完整工具栏':'精简浏览器工具栏';
    setMuted(state.settings.muted);
  }

   
  function init() {
    mountBrowser();
    load();
    applySettings();
    refreshStart();
    renderRecords();
    const warn=$('#save-warning');if(warn)warn.hidden=!storageFailed;

     
    const startBtn = $('#btn-start');
    const contBtn = $('#btn-continue');
    const setBtn = $('#btn-settings');
    const aboutBtn = $('#btn-about');
    if (startBtn) startBtn.addEventListener('click', () => {
      if(hasSave()) {showWarning(()=>confirmReset(startGame));return;}
      showWarning(startGame);
    });
    if (contBtn) contBtn.addEventListener('click', () => { if(state.ending)openEpilogue();else if (hasSave()) startGame(); });
    if (setBtn) setBtn.addEventListener('click', showSettings);
    if (aboutBtn) aboutBtn.addEventListener('click', showAbout);
    $('#btn-start-support')?.addEventListener('click',showSupport);
    $('#btn-game-support')?.addEventListener('click',showSupport);
    document.addEventListener('pointerdown',()=>{supportLastAction=Date.now();supportWindowUntil=0;},true);
    document.addEventListener('keydown',()=>{supportLastAction=Date.now();supportWindowUntil=0;},true);
    // Restoring the viewport may emit a scroll after navigation; real input still cancels immediately.
    document.addEventListener('wheel',()=>{supportLastAction=Date.now();supportWindowUntil=0;},{capture:true,passive:true});
    document.addEventListener('scroll',()=>{if(Date.now()>supportNavigationUntil){supportLastAction=Date.now();supportWindowUntil=0;}},true);
    setInterval(maybeSupportTick,1000);
    const oldBtn = $('#btn-oldpaper');
    $('#btn-game-menu')?.addEventListener('click',()=>{const wrap=openModal(`<button class="modal-close" aria-label="关闭">×</button><h2>工作站</h2><p>${storageFailed?'当前浏览器无法保存进度，关闭或刷新可能丢失调查记录。':'当前调查已保存在本机。刷新只重新读取页面，不会清除调查。'}</p><div class="modal-actions"><button class="mbtn" id="game-settings">设置</button><button class="mbtn" id="game-title">回到标题</button><button class="mbtn" id="game-reset">重置进度</button></div>`);$('#game-settings',wrap).onclick=showSettings;$('#game-reset',wrap).onclick=()=>confirmReset();$('#game-title',wrap).onclick=()=>{screenGeneration++;$('#loading')?.classList.add('hidden');closeModal();closeDrawer();rememberScroll();save();$('#game').classList.add('hidden');$('#start-screen').classList.remove('hidden');refreshStart();};});
    if (oldBtn) oldBtn.addEventListener('click', () => {
      if (state.ending && ENDINGS[state.ending]) showEnding(state.ending);
    });

     
    const back = $('#btn-back'), fwd = $('#btn-forward'), refresh = $('#btn-refresh');
    if (back) back.addEventListener('click', () => tabGo(-1));
    $('#mobile-back')?.addEventListener('click',()=>tabGo(-1));
    if (fwd) fwd.addEventListener('click', () => tabGo(1));
    if (refresh) refresh.addEventListener('click', () => {
      if (!state.route) return;
      sfx('click');
      const loading = $('#loading');
      if (loading) {
        loading.classList.remove('start-loading');
        $('#loading-text').textContent='正在重新读取页面…';
        loading.classList.remove('hidden');
        const generation=screenGeneration;
        setTimeout(() => {
          if(generation!==screenGeneration)return;
          loading.classList.add('hidden');
          renderRoute(state.route, true);
        }, state.settings.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 650 : 80);
      } else {
        renderRoute(state.route, true);
      }
    });
    const form = $('#address-form');
    if (form) form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = ($('#address') || {}).value || '';
      navigate(v);
    });
    const bm = $('#btn-bookmarks');
    if (bm) bm.addEventListener('click', () => toggleBookmarks());
    $('#btn-home')?.addEventListener('click',()=>navigate('/portal'));
    $('#btn-browser-help')?.addEventListener('click',showAbout);
    const menus=$$('#browser-menubar details');
    const closeMenus=()=>menus.forEach(m=>m.open=false);
    menus.forEach(m=>m.addEventListener('toggle',()=>{if(m.open){menus.filter(x=>x!==m).forEach(x=>x.open=false);hideBookmarks();}}));
    $$('[data-browser-command]').forEach(b=>b.addEventListener('click',()=>{
      const cmd=b.dataset.browserCommand;closeMenus();
      if(cmd==='minimize'){$('#game').classList.add('browser-minimized');$('#browser-minimized').hidden=false;$('#browser-restore').focus();}
      else if(cmd==='maximize'){$('#game').classList.toggle('shell-restored');}
      else if(cmd==='copy'){const a=$('#address');const value=getSelection()?.toString()||a.value.slice(a.selectionStart,a.selectionEnd);if(value)navigator.clipboard?.writeText(value).then(()=>toast('已复制')).catch(()=>toast('可使用 Ctrl+C 复制选中的内容'));else toast('请先选中要复制的内容');}
      else if(cmd==='sites')toggleBookmarks();
      else if(cmd==='home')navigate('/portal');
      else if(cmd==='close-tab')closeTab(state.activeTabId);
      else if(cmd==='title'){$('#browser-minimized').hidden=true;$('#game').classList.remove('browser-minimized');screenGeneration++;$('#loading')?.classList.add('hidden');closeDrawer();rememberScroll();save();$('#game').classList.add('hidden');$('#start-screen').classList.remove('hidden');refreshStart();}
      else if(cmd==='address'){const a=$('#address');a.focus();a.select();}
      else if(cmd==='select'){const sel=window.getSelection();const range=document.createRange();range.selectNodeContents($('#viewport'));sel.removeAllRanges();sel.addRange(range);}
      else if(cmd==='back')tabGo(-1);
      else if(cmd==='forward')tabGo(1);
      else if(cmd==='refresh')$('#btn-refresh')?.click();
      else if(cmd==='font'){state.settings.font=state.settings.font==='large'?'normal':'large';applySettings();save();}
      else if(cmd==='compact'){state.settings.compact=!state.settings.compact;applySettings();save();}
    }));
    $('#browser-restore')?.addEventListener('click',()=>{$('#browser-minimized').hidden=true;$('#game').classList.remove('browser-minimized');$('#viewport').focus({preventScroll:true});});
    const mobileMenu=$('#mobile-browser-menu');
    if(mobileMenu)mobileMenu.addEventListener('click',()=>{hideBookmarks();const game=$('#game');const open=game.classList.toggle('mobile-menu-open');mobileMenu.setAttribute('aria-expanded',String(open));});
    const toolsMenu=$('#browser-tools-menu');
    if(toolsMenu)toolsMenu.addEventListener('click',e=>{if(e.target.closest('button'))toolsMenu.open=false;});
    const recordBtn = $('#btn-records');
    if (recordBtn) {recordBtn.addEventListener('pointerdown',()=>{const sel=window.getSelection();if(sel&&sel.anchorNode&&$('#viewport').contains(sel.anchorNode))pendingSelection=sel.toString().trim().slice(0,1200);});recordBtn.addEventListener('click', openDrawer);}
    const drawerClose = $('#drawer-close');
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    const mute = $('#btn-mute');
    if (mute) mute.addEventListener('click', () => { initAudio(); setMuted(!muted); save(); });

    const tabbar = $('#tabbar');
    if (tabbar) tabbar.addEventListener('click', e => {
      const close = e.target.closest('[data-close-tab]');
      if (close) { closeTab(close.dataset.closeTab); return; }
      const select = e.target.closest('[data-tab-id]');
      if (select) activateTab(select.dataset.tabId);
    });
    const sites = $('#btn-sites');
    if (sites) sites.addEventListener('click', toggleBookmarks);
    window.addEventListener('resize',positionBookmarks);
    window.addEventListener('hashchange', () => {
      const r = parseHash();
      if ($('#game').classList.contains('hidden') || r === currentRendered) return;
      navigate(r);
    });
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopHorror(false);});
    window.addEventListener('pagehide',()=>{stopHorror(false);if(!skipSaveOnUnload){rememberScroll();save();}});
    window.addEventListener('beforeunload', () => {
      if (skipSaveOnUnload) return;
      rememberScroll();
      save();
    });
    document.addEventListener('keydown', (e) => {
      if(horrorRun){if(e.key==='Escape'){e.preventDefault();stopHorror();}return;}
      if (e.key === 'Escape') { dismissBrowserPopups(); closeModal(); closeDrawer(); return; }
      if(!$('.overlay') && !$('#game').classList.contains('hidden') && e.altKey && !e.ctrlKey && !e.metaKey && ['ArrowLeft','ArrowRight'].includes(e.key) && !e.target.matches('input,textarea,select,[contenteditable=true]')){e.preventDefault();tabGo(e.key==='ArrowLeft'?-1:1);return;}
      if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==='r'){e.preventDefault();confirmReset();return;}
      if (e.key === 'Tab') {
        const ov = $('.overlay');
        if (!ov) return;
        const f = $$('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])', ov)
          .filter(el => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    document.addEventListener('click', (e) => {
      const dd = $('#bookmarks-menu');
      if (dd && !dd.classList.contains('hidden') && !dd.contains(e.target) && !e.target.closest('#btn-bookmarks,#btn-sites,[data-browser-command="sites"]')) {
        hideBookmarks();
      }
      menus.forEach(m=>{if(m.open&&!m.contains(e.target))m.open=false;});
    });
  }

  function hideBookmarks() {
    $('#bookmarks-menu')?.classList.add('hidden');
    ['#btn-bookmarks','#btn-sites'].forEach(sel=>$(sel)?.setAttribute('aria-expanded','false'));
  }
  function dismissBrowserPopups(){
    hideBookmarks();
    $$('#browser-menubar details').forEach(x=>x.open=false);
    $('#game')?.classList.remove('mobile-menu-open');
    $('#mobile-browser-menu')?.setAttribute('aria-expanded','false');
  }
  function positionBookmarks(){
    const dd=$('#bookmarks-menu'), tabs=$('#tabbar');if(!dd||!tabs||dd.classList.contains('hidden'))return;
    dd.style.top=Math.ceil(tabs.getBoundingClientRect().bottom)+'px';
    dd.style.maxHeight=Math.max(100,innerHeight-tabs.getBoundingClientRect().bottom-12)+'px';
  }
  function toggleBookmarks() {
    const dd = $('#bookmarks-menu');
    if (!dd) return;
    if (!dd.classList.contains('hidden')) { hideBookmarks(); return; }
    dismissBrowserPopups();
    const items = [
      ['/portal', '沅川晚报', 'www.yuancheng-evening.com', 'portal'],
      ['/forum', '沅川论坛', 'bbs.yuancheng.cn', 'forum'],
      ['/blog', '夜班编辑室', 'blog.yuancheng.cn/linqiu', 'blog'],
      ['/bus', '南桥公交', 'www.nanqiao-bus.com', 'bus'],
      ['/company', '南桥建设集团', 'www.nanqiao-construction.com', 'company'],
      ['/archive', '市城建档案馆', 'archive.yuancheng.gov.cn', 'archive']
    ];
    dd.innerHTML = '<h4>收藏夹</h4>' + items.map(([r, n, u, site]) =>
      state.visited.includes(site)
        ? `<a href="#" data-bm-route="${r}">${n}<span class="dd-url">${u}</span></a>`
        : `<a class="locked">${n} · 未发现<span class="dd-url">${u}</span></a>`
    ).join('') + (has('admin_user') ? `<a href="#" data-bm-route="/admin">晚报 CMS<span class="dd-url">www.yuancheng-evening.com/admin</span></a>` : '<a class="locked">晚报 CMS · 需要权限<span class="dd-url">www.yuancheng-evening.com/admin</span></a>');
    dd.classList.remove('hidden');
    ['#btn-bookmarks','#btn-sites'].forEach(sel=>$(sel)?.setAttribute('aria-expanded','true'));positionBookmarks();
    dd.querySelector('[data-bm-route]')?.focus({preventScroll:true});
    $$('[data-bm-route]', dd).forEach(a => a.addEventListener('click', (e) => {
      e.preventDefault();
      hideBookmarks();
      navigate(a.dataset.bmRoute);
    }));
  }

  document.addEventListener('DOMContentLoaded', init);
})();
