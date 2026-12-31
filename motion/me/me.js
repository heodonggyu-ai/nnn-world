/* NNN 모션 코치 — 개인용 앱 */
(function () {
  'use strict';
  const C = window.Core;
  const $ = id => document.getElementById(id);
  const camVid = $('camVid'), srcVid = $('srcVid');
  const RED = '#E5484D', GREEN = '#2FB873';
  const TYPE_NAME = { guard: '가드 내림', extend: '덜 뻗는 펀치', chin: '턱 들림', rotate: '몸통 회전 부족', stance: '스탠스 폭', knee: '무릎 펴짐' };
  const SEV_NAME = { 3: '중요', 2: '보통', 1: '작음' };
  const SEV_MARK = { 3: '#D9343A', 2: '#B07A08', 1: '#8A949B' };

  const load = (k, d) => { try { return Object.assign({}, d, JSON.parse(localStorage.getItem(k) || '{}')); } catch (e) { return Object.assign({}, d); } };
  const OPT = load('nnnme_opt', { stance: 'orthodox', q: '15,1' });
  const saveOpt = () => { try { localStorage.setItem('nnnme_opt', JSON.stringify(OPT)); } catch (e) { } };

  const S = { tab: 'cam', data: null, an: null, layers: [], issues: [], view: 'overlay', t: 0, playing: false, sel: null, cancel: false, hasVideo: false, sessionId: null, from: 'cam', rec: null, showAll: false };

  // ---------- 공통 ----------
  let toastT = null;
  function toast(msg, ms, action) {
    let el = document.querySelector('.toast'); if (el) el.remove();
    el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status');
    el.textContent = msg;
    if (action) {
      const b = document.createElement('button'); b.textContent = action.label;
      b.style.cssText = 'margin-left:12px;border:0;background:none;color:#FF8A8E;font-weight:700;min-height:32px';
      b.onclick = () => { el.remove(); action.fn(); }; el.appendChild(b);
    }
    document.body.appendChild(el);
    clearTimeout(toastT); toastT = setTimeout(() => el.remove(), ms || 2000);
  }
  const fmt = s => { s = Math.max(0, s); return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); };
  const DOW = ['일', '월', '화', '수', '목', '금', '토'];
  const dLabel = ts => { const d = new Date(ts); return `${d.getMonth() + 1}/${d.getDate()}(${DOW[d.getDay()]})`; };
  const once = (el, ev, ms) => new Promise(res => {
    let done = false; const fn = () => { if (done) return; done = true; el.removeEventListener(ev, fn); res(); };
    el.addEventListener(ev, fn); if (ms) setTimeout(fn, ms);
  });

  const SCREENS = { cam: 'scrCam', proc: 'scrProc', res: 'scrRes', hist: 'scrHist', set: 'scrSet' };
  function show(name) {
    Object.entries(SCREENS).forEach(([k, id]) => $(id).classList.toggle('hide', k !== name));
    const tb = $('tabbar');
    tb.classList.toggle('hide', name === 'proc' || name === 'res');
    tb.classList.toggle('dark', name === 'cam');
    [...tb.querySelectorAll('button')].forEach(b => b.classList.toggle('on', b.dataset.tab === name));
    if (name !== 'res') pause();
    if (name === 'cam') startCam(); else stopCam();
    if (name === 'hist') renderHist();
    S.tab = name;
    window.scrollTo(0, 0);
  }
  $('tabbar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.tab); });

  // ---------- 기록 저장소 (폰 안에만) ----------
  let dbP = null;
  function db() {
    if (!dbP) dbP = new Promise((res, rej) => {
      const r = indexedDB.open('nnn-motion-me', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('sessions', { keyPath: 'id' });
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return dbP;
  }
  async function dbDo(mode, fn) {
    const d = await db();
    return new Promise((res, rej) => {
      const tx = d.transaction('sessions', mode), st = tx.objectStore('sessions');
      const out = fn(st);
      tx.oncomplete = () => res(out && out.result !== undefined ? out.result : out);
      tx.onerror = () => rej(tx.error);
    });
  }
  const dbPut = rec => dbDo('readwrite', st => st.put(rec));
  const dbGet = id => dbDo('readonly', st => st.get(id));
  const dbDel = id => dbDo('readwrite', st => st.delete(id));
  async function dbList() { // 데이터 빼고 요약만
    const d = await db();
    return new Promise((res, rej) => {
      const out = []; const tx = d.transaction('sessions', 'readonly');
      tx.objectStore('sessions').openCursor().onsuccess = e => {
        const c = e.target.result;
        if (c) { const v = c.value; out.push({ id: v.id, at: v.at, score: v.score, focus: v.focus, counts: v.counts, dur: v.dur }); c.continue(); }
      };
      tx.oncomplete = () => res(out.sort((a, b) => b.at - a.at)); tx.onerror = () => rej(tx.error);
    });
  }
  const r4 = v => Math.round(v * 10000) / 10000;
  function packData(d) {
    return { fps: d.fps, aspect: d.aspect, width: d.width, height: d.height, duration: d.duration,
      frames: d.frames.map(f => ({ t: f.t, img: f.img.map(p => p.map(r4)), world: f.world.map(p => p.map(r4)) })) };
  }

  // ---------- 모션캡처 모델 ----------
  let pose = null, poseCx = -1, lastRes = null, poseFailed = false;
  async function getPose(cx) {
    if (typeof Pose === 'undefined') throw new Error('관절 인식 프로그램을 불러오지 못했어요. 인터넷 연결을 확인하고 앱을 다시 열어 주세요.');
    if (pose && poseCx === cx) return pose;
    if (pose) { try { pose.close(); } catch (e) { } }
    pose = new Pose({ locateFile: f => 'https://cdn.jsdelivr.net/npm/@mediapipe/pose@0.5.1675469404/' + f });
    pose.setOptions({ modelComplexity: cx, smoothLandmarks: true, enableSegmentation: false, minDetectionConfidence: 0.5, minTrackingConfidence: 0.5 });
    pose.onResults(r => { lastRes = r; });
    try { await pose.initialize(); } catch (e) { pose = null; poseFailed = true; throw new Error('관절 인식 프로그램을 내려받지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.'); }
    poseCx = cx; poseFailed = false;
    return pose;
  }
  const qOpt = () => { const [f, c] = OPT.q.split(','); return { fps: +f, cx: +c }; };

  // ---------- ① 촬영 ----------
  let stream = null, facing = 'environment', liveOn = false, liveBusy = false, timerOn = false, counting = null;
  let mrec = null, recChunks = [], recT0 = 0, recIv = null;
  const MAX_REC = 30;

  function camOff(msg, btnLabel) {
    $('camOff').classList.remove('hide'); $('camOffMsg').textContent = msg;
    $('camStart').textContent = btnLabel || '카메라 켜기';
    setFit('off');
  }
  async function startCam() {
    if (stream) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      camOff('이 화면에서는 카메라를 바로 켤 수 없어요. 아래 버튼을 누르면 폰 카메라로 찍을 수 있어요.', '폰 카메라로 찍기');
      $('camStart').dataset.fallback = '1'; return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } } });
      if (S.tab !== 'cam') { stopCam(); return; }
      camVid.srcObject = stream;
      camVid.classList.toggle('mirror', facing === 'user');
      try { await camVid.play(); } catch (e) { }
      $('camOff').classList.add('hide');
      startLive();
    } catch (e) {
      stream = null;
      camOff('카메라를 켜지 못했어요. 폰 설정에서 카메라 사용을 허용해 주세요. 앨범에 있는 영상도 불러올 수 있어요.', '다시 시도');
      $('camStart').dataset.fallback = '';
    }
  }
  function stopCam() {
    liveOn = false;
    if (mrec && mrec.state === 'recording') { mrec.onstop = null; try { mrec.stop(); } catch (e) { } mrec = null; endRecUI(); }
    if (counting) { clearInterval(counting); counting = null; $('countNum').classList.add('hide'); }
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    camVid.srcObject = null;
  }
  $('camStart').onclick = () => { if ($('camStart').dataset.fallback) $('fCam').click(); else startCam(); };
  $('flipBtn').onclick = () => { if (mrec) return; facing = facing === 'user' ? 'environment' : 'user'; stopCam(); startCam(); };
  $('timerBtn').onclick = () => {
    timerOn = !timerOn;
    $('timerBtn').classList.toggle('on', timerOn); $('timerBtn').setAttribute('aria-pressed', timerOn);
    toast(timerOn ? '녹화 버튼을 누르면 5초 뒤에 찍어요' : '바로 찍어요');
  };

  // 전신이 들어왔는지 실시간 확인
  const FIT = {
    ok: { tx: '전신이 다 보여요', cls: '', ic: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2B9B66" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', stroke: '#5BE39A' },
    partial: { tx: '발끝까지 보이게 뒤로 가 주세요', cls: 'warn', ic: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8A5E00" stroke-width="2.6" stroke-linecap="round"><path d="M12 7v6"/><path d="M12 17h.01"/><circle cx="12" cy="12" r="9"/></svg>', stroke: '#FFD15C' },
    none: { tx: '사람을 찾고 있어요', cls: 'wait', ic: '', stroke: '#FFFFFF' },
    model: { tx: '윤곽선에 몸을 맞춰 주세요', cls: 'wait', ic: '', stroke: '#FFFFFF' },
    off: { tx: '카메라가 꺼져 있어요', cls: 'wait', ic: '', stroke: '#FFFFFF' }
  };
  let fitNow = '';
  function setFit(k) {
    if (fitNow === k) return; fitNow = k;
    const f = FIT[k]; const chip = $('fitChip');
    chip.className = 'chip ' + f.cls; $('fitTx').textContent = f.tx; $('fitIc').innerHTML = f.ic;
    $('guideBody').setAttribute('stroke', f.stroke);
  }
  function evalFit(r) {
    if (!r || !r.poseLandmarks) return 'none';
    const L = r.poseLandmarks, v = i => (L[i].visibility || 0) > 0.5;
    const head = v(0) && L[0].y > 0.02;
    const feet = [27, 28, 29, 30, 31, 32].some(i => v(i) && L[i].y < 0.98);
    return head && feet ? 'ok' : 'partial';
  }
  async function startLive() {
    if (liveOn) return; liveOn = true; setFit('none');
    while (liveOn && stream) {
      if (!mrec && camVid.readyState >= 2) {
        liveBusy = true;
        try { const ps = await getPose(qOpt().cx); lastRes = null; await ps.send({ image: camVid }); if (liveOn) setFit(evalFit(lastRes)); }
        catch (e) { setFit('model'); liveBusy = false; break; }
        liveBusy = false;
      }
      await new Promise(r => setTimeout(r, 350));
    }
  }

  function pickMime() {
    if (!window.MediaRecorder) return null;
    for (const m of ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'])
      if (MediaRecorder.isTypeSupported(m)) return m;
    return '';
  }
  $('recBtn').onclick = () => {
    if (mrec) { mrec.stop(); return; }
    if (counting) { clearInterval(counting); counting = null; $('countNum').classList.add('hide'); return; }
    if (!stream || pickMime() === null) { $('fCam').click(); return; }
    if (!timerOn) { startRec(); return; }
    let n = 5; const el = $('countNum'); el.textContent = n; el.classList.remove('hide');
    counting = setInterval(() => {
      n--; if (n > 0) { el.textContent = n; return; }
      clearInterval(counting); counting = null; el.classList.add('hide'); startRec();
    }, 1000);
  };
  function startRec() {
    const mime = pickMime();
    try { mrec = new MediaRecorder(stream, mime ? { mimeType: mime } : {}); } catch (e) { mrec = null; $('fCam').click(); return; }
    recChunks = [];
    mrec.ondataavailable = e => { if (e.data && e.data.size) recChunks.push(e.data); };
    mrec.onstop = () => {
      const type = (mime || (recChunks[0] && recChunks[0].type) || 'video/webm').split(';')[0];
      const blob = new Blob(recChunks, { type }); mrec = null; endRecUI();
      if (blob.size < 1000) { toast('영상이 너무 짧아요. 다시 찍어 주세요.'); return; }
      runCapture(blob);
    };
    mrec.start(250); recT0 = performance.now();
    $('recBtn').classList.add('recording'); $('recBtn').setAttribute('aria-label', '녹화 멈추기');
    $('recTime').classList.remove('hide'); $('camTip').classList.add('hide');
    $('recSec').textContent = '0:00';
    recIv = setInterval(() => {
      const s = (performance.now() - recT0) / 1000; $('recSec').textContent = fmt(s);
      if (s >= MAX_REC && mrec && mrec.state === 'recording') mrec.stop();
    }, 250);
  }
  function endRecUI() {
    clearInterval(recIv);
    $('recBtn').classList.remove('recording'); $('recBtn').setAttribute('aria-label', '녹화 시작');
    $('recTime').classList.add('hide'); $('camTip').classList.remove('hide');
  }
  ['fLib', 'fCam'].forEach(id => $(id).addEventListener('change', e => {
    const f = e.target.files && e.target.files[0]; e.target.value = '';
    if (f) runCapture(f);
  }));

  // ---------- ② 분석 ----------
  async function seek(t) {
    const p = once(srcVid, 'seeked', 2500); srcVid.currentTime = t; await p;
    if (srcVid.requestVideoFrameCallback) await new Promise(r => { let ok = false; srcVid.requestVideoFrameCallback(() => { ok = true; r(); }); setTimeout(() => { if (!ok) r(); }, 120); });
  }
  $('cancelBtn').onclick = () => { S.cancel = true; };

  async function runCapture(file) {
    liveOn = false; while (liveBusy) await new Promise(r => setTimeout(r, 50));
    S.cancel = false; show('proc');
    const { fps, cx } = qOpt();
    const msg = $('procMsg'), bar = $('procBar'), sub = $('procSub');
    bar.style.width = '0%'; sub.textContent = '이 화면을 켜 둔 채로 기다려 주세요';
    try {
      msg.textContent = '영상을 여는 중이에요';
      if (srcVid.src) URL.revokeObjectURL(srcVid.src);
      srcVid.src = URL.createObjectURL(file); srcVid.muted = true;
      await once(srcVid, 'loadedmetadata', 8000);
      if (!srcVid.videoWidth) { try { await srcVid.play(); srcVid.pause(); } catch (e) { } await once(srcVid, 'loadeddata', 4000); }
      let dur = srcVid.duration;
      if (!isFinite(dur)) { srcVid.currentTime = 1e6; await once(srcVid, 'seeked', 3000); dur = srcVid.duration; srcVid.currentTime = 0; }
      if (!srcVid.videoWidth || !isFinite(dur) || dur <= 0) throw new Error('이 영상을 열 수 없어요. 다른 영상으로 시도해 주세요.');
      const useD = Math.min(dur, MAX_REC);
      msg.textContent = '관절 인식 준비 중이에요';
      sub.textContent = '처음 한 번은 조금 걸려요';
      const ps = await getPose(cx);
      try { ps.reset && ps.reset(); } catch (e) { }
      const W = srcVid.videoWidth, H = srcVid.videoHeight, sc = Math.min(1, 640 / Math.max(W, H));
      const cv = document.createElement('canvas'); cv.width = Math.round(W * sc); cv.height = Math.round(H * sc);
      const g = cv.getContext('2d', { willReadFrequently: true });
      const prev = $('procPrev'); prev.width = cv.width; prev.height = cv.height;
      const pg = prev.getContext('2d');
      const n = Math.max(2, Math.floor(useD * fps));
      const toFrame = (t, r) => {
        const fr = { t, img: null, world: null };
        if (r && r.poseLandmarks && r.poseWorldLandmarks) {
          fr.img = r.poseLandmarks.map(p => [p.x, p.y, p.visibility || 0]);
          fr.world = r.poseWorldLandmarks.map(p => [p.x, p.y, p.z]);
        }
        return fr;
      };
      const isBlank = () => {
        const d = g.getImageData(0, 0, cv.width, cv.height).data; let s = 0, c = 0;
        for (let i = 0; i < d.length; i += 4 * 97) { s += d[i] + d[i + 1] + d[i + 2]; c++; }
        return s / c < 6;
      };
      const showPrev = fr => { pg.drawImage(cv, 0, 0); if (fr.img) drawSkel(pg, fr.img, cv.width, cv.height, GREEN, 3, 1); };
      sub.textContent = dur > MAX_REC ? `앞 ${MAX_REC}초만 분석해요` : '이 화면을 켜 둔 채로 기다려 주세요';
      try { await srcVid.play(); } catch (e) { }
      srcVid.pause();
      await seek(0.001);
      g.drawImage(srcVid, 0, 0, cv.width, cv.height);
      let mode = isBlank() ? 'play' : 'seek';
      let frames = [], found = 0;
      const step = async (i, t, playFirst) => {
        await seek(t);
        if (playFirst) {
          try { await srcVid.play(); } catch (e) { }
          await new Promise(r => { let ok = false; const go = () => { if (!ok) { ok = true; r(); } }; if (srcVid.requestVideoFrameCallback) srcVid.requestVideoFrameCallback(go); srcVid.addEventListener('timeupdate', go, { once: true }); setTimeout(go, 400); });
          srcVid.pause();
        }
        g.drawImage(srcVid, 0, 0, cv.width, cv.height);
        lastRes = null; await ps.send({ image: cv });
        const fr = toFrame(i / fps, lastRes); if (fr.img) found++;
        frames.push(fr); showPrev(fr);
        bar.style.width = ((i + 1) / n * 100).toFixed(1) + '%';
        msg.textContent = `관절을 찾고 있어요 ${Math.round((i + 1) / n * 100)}%`;
      };
      if (mode === 'seek') {
        for (let i = 0; i < n; i++) {
          if (S.cancel) { show('cam'); return; }
          await step(i, Math.min(useD - 0.001, i / fps + 0.001), false);
          if (i === Math.min(n - 1, 9) && found === 0 && isBlank()) { mode = 'play'; break; }
        }
        if (mode === 'seek' && found < n * 0.3) mode = 'play';
      }
      if (mode === 'play') {
        frames = []; found = 0; bar.style.width = '0%';
        for (let i = 0; i < n; i++) {
          if (S.cancel) { srcVid.pause(); show('cam'); return; }
          await step(i, Math.min(useD - 0.05, i / fps + 0.001), true);
        }
      }
      if (found < n * 0.3) throw new Error('사람을 충분히 찾지 못했어요. 머리부터 발끝까지 나오게, 밝은 곳에서 다시 찍어 주세요.');
      msg.textContent = '자세를 분석하고 있어요';
      const data = { fps, frames, aspect: W / H, width: W, height: H, duration: n / fps };
      C.fillAndSmooth(data.frames);
      S.hasVideo = true;
      await finish(data, { save: true });
    } catch (e) {
      console.error(e);
      show('cam');
      toast((e && e.message) || '분석하다가 문제가 생겼어요. 다시 시도해 주세요.', 6000);
    }
  }

  // ---------- ③ 결과 ----------
  function sortIssues(list) { return list.slice().sort((a, b) => a.f0 - b.f0); }
  function pickFocus(list) { return list.slice().sort((a, b) => (b.sev - a.sev) || ((b.amount || 0) - (a.amount || 0)) || (a.f0 - b.f0))[0] || null; }

  async function finish(data, o) {
    o = o || {};
    resetResTopbar();
    S.data = data;
    S.an = C.analyze(data, { stance: o.stance || OPT.stance });
    S.layers = C.buildLayers(data, S.an);
    S.issues = sortIssues(S.an.issues);
    S.focus = pickFocus(S.an.issues);
    S.sel = null; S.t = 0; S.showAll = false; S.rec = null; S.view = 'overlay';
    S._cache = null;
    S.when = o.at || Date.now();
    S.sessionId = o.id || null; S.from = o.from || 'cam'; S.demo = !!o.demo;
    let prev = null;
    try {
      const list = await dbList();
      prev = list.find(x => x.at < S.when && x.id !== S.sessionId) || null;
      if (o.save) {
        const counts = {}; S.an.issues.forEach(i => counts[i.type] = (counts[i.type] || 0) + 1);
        const rec = { id: 's' + S.when, at: S.when, score: S.an.score, focus: S.focus ? S.focus.title : '', counts, dur: data.duration, stance: OPT.stance, data: packData(data) };
        await dbPut(rec); S.sessionId = rec.id;
      }
    } catch (e) { console.warn('기록 저장 실패', e); }
    renderResult(prev);
    show('res');
  }

  function renderResult(prev) {
    const an = S.an;
    $('resWhen').textContent = `${dLabel(S.when)} · ${Math.round(S.data.duration)}초${S.demo ? ' · 예시' : ''}`;
    $('resScore').innerHTML = `${an.score}<small>점</small>`;
    const dl = $('resDelta');
    if (prev && !S.demo) {
      const d = an.score - prev.score;
      dl.className = 'delta ' + (d > 0 ? 'up' : d < 0 ? 'down' : 'same');
      dl.innerHTML = d === 0 ? '지난번과 같아요' : `${d > 0 ? '▲' : '▼'} 지난번보다 ${Math.abs(d)}점`;
    } else dl.className = 'delta hide';
    const fb = $('focusBox');
    if (S.focus) {
      fb.innerHTML = '<span class="badge focus">이번에 고칠 것</span><div class="focus-title" id="focusTitle"></div><p class="focus-cue" id="focusCue"></p>';
      $('focusTitle').textContent = S.focus.title;
      $('focusCue').textContent = S.focus.cue || S.focus.detail || '';
    } else {
      fb.innerHTML = '<span class="badge" style="background:var(--ok-bg);color:var(--ok)">잘했어요</span><div class="focus-title">크게 고칠 점이 없어요</div><p class="focus-cue">지금 자세를 그대로 유지하면서 속도와 힘을 올려 보세요.</p>';
    }
    $('resBack').setAttribute('aria-label', S.from === 'hist' ? '내 기록으로 돌아가기' : '촬영으로 돌아가기');
    setView('overlay');
    renderIssues(); renderMarks(); sizeStage();
    $('tEnd').textContent = fmt(S.data.duration);
    $('rail').setAttribute('aria-valuemax', Math.round(S.data.duration));
    $('saveVidTx').textContent = '교정 영상 저장'; $('recMsg').textContent = '';
    if (S.hasVideo) seekTo(0); else { S.t = 0; }
    S.dirty = true;
  }

  function issueSub(i) {
    const parts = [];
    if (i.type === 'guard' && i.detail) parts.push(i.detail.split(',')[0]);
    else if (i.detail) parts.push(i.detail);
    return parts.join(' · ') || TYPE_NAME[i.type] || '';
  }
  function renderIssues() {
    const box = $('issList'); box.innerHTML = '';
    const list = S.issues;
    $('issHead').textContent = list.length ? `고칠 점 ${list.length}개` : '고칠 점';
    if (!list.length) { box.innerHTML = '<div class="card empty"><b>고칠 점이 없어요</b>다음엔 콤비네이션을 길게 찍어 보세요.</div>'; return; }
    const LIM = 5, shown = S.showAll ? list : list.slice(0, LIM);
    shown.forEach(i => {
      const b = document.createElement('button'); b.className = 'issue press' + (S.sel === i.id ? ' on' : '');
      b.setAttribute('aria-pressed', S.sel === i.id);
      b.innerHTML = `<span class="tm num"></span><span class="tx"><b></b><span></span></span><span class="badge s${i.sev}"></span>`;
      b.querySelector('.tm').textContent = fmt(i.f0 / S.data.fps);
      b.querySelector('b').textContent = i.title;
      b.querySelector('.tx span').textContent = issueSub(i);
      b.querySelector('.badge').textContent = SEV_NAME[i.sev] || '보통';
      b.onclick = () => selectIssue(i);
      box.appendChild(b);
    });
    if (list.length > LIM && !S.showAll) {
      const m = document.createElement('button'); m.className = 'btn block'; m.textContent = `나머지 ${list.length - LIM}개 더 보기`;
      m.onclick = () => { S.showAll = true; renderIssues(); }; box.appendChild(m);
    }
  }
  function selectIssue(i) {
    S.sel = S.sel === i.id ? null : i.id;
    renderIssues();
    if (S.sel) {
      seekTo(Math.max(0, i.f0 / S.data.fps - 0.4));
      play();
      $('player').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    S.dirty = true;
  }
  function renderMarks() {
    const box = $('railMarks'); box.innerHTML = '';
    const n = S.data.frames.length;
    S.issues.forEach(i => {
      const m = document.createElement('div'); m.className = 'mk';
      m.style.left = (i.f0 / Math.max(1, n - 1) * 100) + '%'; m.style.background = SEV_MARK[i.sev] || SEV_MARK[2];
      box.appendChild(m);
    });
  }

  // 보기 전환
  const LEG = {
    orig: [[RED, '내 동작']],
    fix: [[GREEN, '교정 동작']],
    overlay: [[RED, '내 동작'], [GREEN, '교정 동작']]
  };
  function setView(v) {
    S.view = v;
    [...$('viewSeg').children].forEach(b => { b.classList.toggle('on', b.dataset.v === v); b.setAttribute('aria-pressed', b.dataset.v === v); });
    $('legend').innerHTML = LEG[v].map(([c, t]) => `<span><b style="background:${c}"></b>${t}</span>`).join('');
    S.dirty = true;
  }
  $('viewSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setView(b.dataset.v); });

  // 재생
  const PLAY_IC = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
  const PAUSE_IC = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>';
  function setPlayUI() { $('playBtn').innerHTML = S.playing ? PAUSE_IC : PLAY_IC; $('playBtn').setAttribute('aria-label', S.playing ? '멈춤' : '재생'); }
  function play() {
    if (!S.data) return;
    if (S.t >= S.data.duration - 0.05) seekTo(0);
    S.playing = true; setPlayUI();
    if (S.hasVideo) { srcVid.loop = false; srcVid.playbackRate = 1; srcVid.play().catch(() => { }); }
  }
  function pause() { S.playing = false; setPlayUI(); if (S.hasVideo && !srcVid.paused) srcVid.pause(); }
  function seekTo(t) { S.t = Math.max(0, Math.min(S.data ? S.data.duration : 0, t)); if (S.hasVideo) srcVid.currentTime = S.t; S.dirty = true; }
  $('playBtn').onclick = () => S.playing ? pause() : play();
  setPlayUI();
  (function rail() {
    const r = $('rail'); let drag = false;
    const at = e => { const b = r.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * S.data.duration; };
    r.addEventListener('pointerdown', e => { if (!S.data) return; drag = true; r.setPointerCapture(e.pointerId); pause(); seekTo(at(e)); });
    r.addEventListener('pointermove', e => { if (drag) seekTo(at(e)); });
    r.addEventListener('pointerup', () => drag = false);
    r.addEventListener('keydown', e => {
      if (!S.data) return;
      if (e.key === 'ArrowRight') { pause(); seekTo(S.t + 1 / S.data.fps); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { pause(); seekTo(S.t - 1 / S.data.fps); e.preventDefault(); }
    });
  })();

  // ---------- 그리기 ----------
  function lerpPose(A, B, a) { return A.map((p, j) => [p[0] + (B[j][0] - p[0]) * a, p[1] + (B[j][1] - p[1]) * a, p[2]]); }
  function corrAt(f) {
    if (!S._cache) S._cache = [];
    return S._cache[f] || (S._cache[f] = C.correctedPose(S.data, S.layers, f));
  }
  function posesAt(t) {
    const n = S.data.frames.length, F = S.data.frames;
    const fi = Math.max(0, Math.min(n - 1, t * S.data.fps));
    const i0 = Math.floor(fi), i1 = Math.min(n - 1, i0 + 1), a = fi - i0;
    return { f: Math.round(fi), orig: lerpPose(F[i0].img, F[i1].img, a), corr: lerpPose(corrAt(i0), corrAt(i1), a) };
  }
  function drawSkel(ctx, P, w, h, color, lw, alpha) {
    const X = p => p[0] * w, Y = p => p[1] * h;
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    C.CONNECTIONS.forEach(([a, b]) => { ctx.moveTo(X(P[a]), Y(P[a])); ctx.lineTo(X(P[b]), Y(P[b])); });
    const shM = [(P[11][0] + P[12][0]) / 2, (P[11][1] + P[12][1]) / 2];
    const earM = [(P[7][0] + P[8][0]) / 2, (P[7][1] + P[8][1]) / 2];
    const hc = [(P[0][0] + earM[0]) / 2, (P[0][1] + earM[1]) / 2];
    ctx.moveTo(shM[0] * w, shM[1] * h); ctx.lineTo(hc[0] * w, hc[1] * h);
    ctx.stroke();
    const r = Math.max(lw * 2.4, Math.hypot((P[7][0] - P[8][0]) * w, (P[7][1] - P[8][1]) * h) * 0.62, Math.hypot((P[0][0] - earM[0]) * w, (P[0][1] - earM[1]) * h) * 1.15);
    ctx.beginPath(); ctx.arc(hc[0] * w, hc[1] * h, r, 0, Math.PI * 2); ctx.stroke();
    [11, 12, 13, 14, 23, 24, 25, 26, 27, 28].forEach(j => { ctx.beginPath(); ctx.arc(X(P[j]), Y(P[j]), lw * 0.95, 0, Math.PI * 2); ctx.fill(); });
    [15, 16].forEach(j => { ctx.beginPath(); ctx.arc(X(P[j]), Y(P[j]), lw * 2.2, 0, Math.PI * 2); ctx.fill(); });
    ctx.restore();
  }
  function drawArrows(ctx, A, B, w, h) {
    ctx.save(); ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = Math.max(2, w / 220); ctx.globalAlpha = 0.95;
    C.MAIN_JOINTS.forEach(j => {
      const x0 = A[j][0] * w, y0 = A[j][1] * h, x1 = B[j][0] * w, y1 = B[j][1] * h;
      const L = Math.hypot(x1 - x0, y1 - y0); if (L < Math.max(10, h * 0.025)) return;
      ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]);
      const ang = Math.atan2(y1 - y0, x1 - x0), s = Math.max(9, w / 60);
      ctx.beginPath(); ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - s * Math.cos(ang - 0.45), y1 - s * Math.sin(ang - 0.45));
      ctx.lineTo(x1 - s * Math.cos(ang + 0.45), y1 - s * Math.sin(ang + 0.45)); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  }
  function drawBg(ctx, w, h, withVideo, dim) {
    if (withVideo && S.hasVideo && srcVid.readyState >= 2) {
      ctx.drawImage(srcVid, 0, 0, w, h);
      if (dim) { ctx.fillStyle = `rgba(12,14,16,${dim})`; ctx.fillRect(0, 0, w, h); }
    } else { ctx.fillStyle = '#1C2024'; ctx.fillRect(0, 0, w, h); }
  }
  // kind: raw(원본) · orig(빨강) · fix/green(초록) · overlay(겹쳐 보기)
  function paint(ctx, w, h, kind, orig, corr) {
    const lw = Math.max(3, Math.max(w, h) / 150);
    if (kind === 'raw') { drawBg(ctx, w, h, true, 0); return; }
    if (kind === 'orig') { drawBg(ctx, w, h, true, 0.45); drawSkel(ctx, orig, w, h, RED, lw, 1); return; }
    if (kind === 'green') { drawBg(ctx, w, h, false); drawSkel(ctx, corr, w, h, GREEN, lw, 1); return; }
    if (kind === 'fix') { drawBg(ctx, w, h, false); drawSkel(ctx, orig, w, h, RED, lw * 0.7, 0.25); drawSkel(ctx, corr, w, h, GREEN, lw, 1); drawArrows(ctx, orig, corr, w, h); return; }
    drawBg(ctx, w, h, true, 0.5);
    drawSkel(ctx, orig, w, h, RED, lw * 0.85, 0.9);
    drawSkel(ctx, corr, w, h, GREEN, lw, 1);
    drawArrows(ctx, orig, corr, w, h);
  }

  const stage = $('stage'), sctx = stage.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  function sizeStage() {
    if (!S.data) return;
    const pw = $('player').clientWidth || 358, asp = S.data.aspect;
    let w = pw, h = w / asp; const maxH = Math.max(280, window.innerHeight * 0.6);
    if (h > maxH) { h = maxH; w = h * asp; }
    stage.style.width = Math.round(w) + 'px'; stage.style.height = Math.round(h) + 'px'; stage.style.margin = '0 auto';
    stage.width = Math.round(w * dpr); stage.height = Math.round(h * dpr);
    S.dirty = true;
  }
  window.addEventListener('resize', sizeStage);

  let lastTs = 0;
  function tick(ts) {
    const dt = Math.min(0.1, (ts - (lastTs || ts)) / 1000); lastTs = ts;
    if (S.data && S.tab === 'res') {
      if (S.playing) {
        if (S.hasVideo) { S.t = srcVid.currentTime; if (srcVid.ended || S.t >= S.data.duration - 0.02) { pause(); } }
        else { S.t += dt; if (S.t >= S.data.duration) { S.t = S.data.duration; pause(); } }
        S.dirty = true;
      }
      if (S.dirty) { S.dirty = false; draw(); }
    }
    requestAnimationFrame(tick);
  }
  function draw() {
    const { f, orig, corr } = posesAt(S.t);
    paint(sctx, stage.width, stage.height, S.view, orig, corr);
    const p = S.t / S.data.duration * 100;
    $('railFill').style.width = p + '%'; $('railKnob').style.left = p + '%';
    $('rail').setAttribute('aria-valuenow', Math.round(S.t)); $('rail').setAttribute('aria-valuetext', fmt(S.t));
    $('tNow').textContent = fmt(S.t);
    const sel = S.sel && S.issues.find(i => i.id === S.sel);
    const capOn = sel && f >= sel.f0 - 2 && f <= sel.f1 + 2;
    $('pcap').classList.toggle('hide', !capOn);
    if (capOn) $('pcapTx').textContent = sel.title;
  }
  requestAnimationFrame(tick);

  $('resBack').onclick = () => { pause(); show(S.from === 'hist' ? 'hist' : 'cam'); };
  $('againBtn').onclick = () => { pause(); show('cam'); };

  // ---------- 교정 영상 저장 (원본 → 내 동작 → 교정 동작 → 비교) ----------
  function pill(ctx, x, y, text, bg, fg, size) {
    ctx.font = `700 ${size}px "Noto Sans KR", sans-serif`;
    const tw = ctx.measureText(text).width, ph = size * 1.8, pw = tw + size * 1.4;
    ctx.fillStyle = bg; ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x - pw / 2, y, pw, ph, ph / 2); else ctx.rect(x - pw / 2, y, pw, ph);
    ctx.fill(); ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y + ph / 2 + 1);
  }
  let busyRec = false;
  async function makeVideo() {
    const mime = pickMime();
    if (mime === null) throw new Error('이 폰의 브라우저는 영상 만들기를 지원하지 않아요.');
    pause();
    const fps = S.data.fps, t1 = S.data.frames.length / fps;
    const SEGS = [
      { kind: 'raw', title: '① 원본 영상', sub: '찍은 영상 그대로', col: '#FFFFFF', fg: '#16191D' },
      { kind: 'orig', title: '② 내 동작', sub: '빨간 뼈대가 지금 내 자세예요', col: RED, fg: '#FFFFFF' },
      { kind: 'green', title: '③ 교정 동작', sub: '초록 뼈대처럼 고쳐 보세요', col: GREEN, fg: '#08210F' },
      { kind: 'overlay', title: '④ 비교', sub: '원본 + 내 동작 + 교정 동작', col: '#FFFFFF', fg: '#16191D' }
    ].filter(s => s.kind !== 'raw' || S.hasVideo);
    const asp = S.data.aspect;
    let ph = asp < 1 ? 1280 : Math.round(1280 / asp), pw = Math.round(ph * asp); pw -= pw % 2; ph -= ph % 2;
    const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
    const ctx = cv.getContext('2d'); const U = Math.max(pw, ph);
    const frameAt = (t, sg) => {
      const { orig, corr } = posesAt(t);
      paint(ctx, pw, ph, sg.kind, orig, corr);
      ctx.font = `700 ${Math.round(U * 0.02)}px "Noto Sans KR", sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillText('NNN 모션 코치', U * 0.025, U * 0.025);
      pill(ctx, pw / 2, U * 0.06, sg.title, sg.col, sg.fg, U * 0.024);
    };
    const titleCard = sg => {
      ctx.fillStyle = '#16191D'; ctx.fillRect(0, 0, pw, ph);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = sg.col; ctx.font = `900 ${Math.round(U * 0.055)}px "Noto Sans KR", sans-serif`; ctx.fillText(sg.title, pw / 2, ph * 0.46);
      ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = `500 ${Math.round(U * 0.026)}px "Noto Sans KR", sans-serif`; ctx.fillText(sg.sub, pw / 2, ph * 0.46 + U * 0.065);
    };
    const hold = (sg, ms) => new Promise(res => { const st = performance.now(); const s = () => { titleCard(sg); if (performance.now() - st >= ms) res(); else requestAnimationFrame(s); }; requestAnimationFrame(s); });
    const total = SEGS.length * (t1 + 1.1); let done = 0;
    await document.fonts.load('700 30px "Noto Sans KR"').catch(() => { });
    await document.fonts.load('900 30px "Noto Sans KR"').catch(() => { });
    titleCard(SEGS[0]);
    const stream = cv.captureStream(30);
    const rec = new MediaRecorder(stream, Object.assign({ videoBitsPerSecond: 6000000 }, mime ? { mimeType: mime } : {}));
    const chunks = []; rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    const stopped = new Promise(r => rec.onstop = r);
    rec.start(250);
    try {
      for (const sg of SEGS) {
        if (S.hasVideo) { srcVid.pause(); srcVid.playbackRate = 1; }
        const sp = S.hasVideo ? (() => { const p = once(srcVid, 'seeked', 2000); srcVid.currentTime = 0; return p; })() : Promise.resolve();
        await hold(sg, 1100); await sp; done += 1.1;
        const st = performance.now();
        if (S.hasVideo) { try { await srcVid.play(); } catch (e) { } }
        await new Promise(res => {
          let fin = false; const end = () => { if (!fin) { fin = true; res(); } };
          const step = () => {
            if (fin) return;
            const t = S.hasVideo ? srcVid.currentTime : (performance.now() - st) / 1000;
            if (t >= t1 - 0.01 || (S.hasVideo && srcVid.ended)) { frameAt(Math.min(t, t1 - 0.001), sg); end(); return; }
            frameAt(t, sg);
            $('saveVidTx').textContent = `영상 만드는 중 ${Math.min(99, Math.round((done + t) / total * 100))}%`;
            requestAnimationFrame(step);
          };
          requestAnimationFrame(step); setTimeout(end, (t1 + 10) * 1000);
        });
        done += t1; if (S.hasVideo) srcVid.pause();
      }
      await new Promise(r => setTimeout(r, 300));
    } finally { rec.stop(); await stopped; stream.getTracks().forEach(t => t.stop()); }
    const type = (mime || (chunks[0] && chunks[0].type) || 'video/webm').split(';')[0];
    const ext = type.includes('mp4') ? 'mp4' : 'webm';
    const d = new Date(S.when);
    return { blob: new Blob(chunks, { type }), name: `NNN교정영상_${d.getMonth() + 1}월${d.getDate()}일.${ext}` };
  }
  async function deliver(r) {
    const file = new File([r.blob], r.name, { type: r.blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'NNN 교정 영상' }); toast('공유 창에서 "비디오 저장"을 누르면 사진앱에 들어가요', 3500); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(r.blob); a.download = r.name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    toast('영상을 저장했어요');
  }
  $('saveVidBtn').onclick = async () => {
    if (!S.data || busyRec) return;
    if (S.rec) { deliver(S.rec); return; }
    busyRec = true; $('saveVidBtn').disabled = true; $('againBtn').disabled = true;
    $('recMsg').textContent = '끝날 때까지 이 화면을 켜 두세요';
    try {
      S.rec = await makeVideo();
      $('saveVidTx').textContent = '영상 저장하기';
      $('recMsg').textContent = `교정 영상이 완성됐어요 (${(S.rec.blob.size / 1048576).toFixed(1)}MB). 버튼을 눌러 저장하세요.`;
      toast('교정 영상이 완성됐어요');
    } catch (e) {
      console.error(e); $('saveVidTx').textContent = '교정 영상 저장';
      $('recMsg').textContent = (e && e.message) || '영상을 만들지 못했어요. 다시 시도해 주세요.';
    } finally { busyRec = false; $('saveVidBtn').disabled = false; $('againBtn').disabled = false; if (S.data) seekTo(0); }
  };

  // ---------- ④ 내 기록 ----------
  let period = 30;
  $('perSeg').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    period = +b.dataset.v;
    [...$('perSeg').children].forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    renderHist();
  });
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function chartSvg(pts) {
    const W = 326, H = 130, padX = 12, top = 16, bot = 100;
    const sc = pts.map(p => p.score), lo = Math.max(0, Math.min(...sc) - 8), hi = Math.min(100, Math.max(...sc) + 8);
    const t0 = pts[0].at, t1 = pts[pts.length - 1].at;
    const X = (p, i) => pts.length === 1 ? W / 2 : padX + (t1 === t0 ? i / (pts.length - 1) : (p.at - t0) / (t1 - t0)) * (W - padX * 2);
    const Y = s => bot - (s - lo) / Math.max(1, hi - lo) * (bot - top);
    const xy = pts.map((p, i) => [X(p, i), Y(p.score)]);
    const path = xy.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
    const lab = [[pts[0], 0, 'start'], [pts[pts.length - 1], pts.length - 1, 'end']];
    if (pts.length > 2) lab.splice(1, 0, [pts[Math.floor(pts.length / 2)], Math.floor(pts.length / 2), 'middle']);
    return `<svg role="img" aria-label="점수 변화: ${pts[0].score}점에서 ${pts[pts.length - 1].score}점" width="100%" viewBox="0 0 ${W} ${H}" style="display:block;margin-top:8px">
      <g stroke="var(--line)" stroke-width="1"><path d="M0 ${top} H${W}"/><path d="M0 ${(top + bot) / 2} H${W}"/><path d="M0 ${bot} H${W}"/></g>
      <path d="${path}" fill="none" stroke="#D9343A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${xy.map((q, i) => i === xy.length - 1 ? `<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="#D9343A"/>` : `<circle cx="${q[0]}" cy="${q[1]}" r="4" fill="var(--card)" stroke="#D9343A" stroke-width="2.5"/>`).join('')}
      <g font-size="12" fill="var(--sub)" font-family="Noto Sans KR, sans-serif">${lab.map(([p, i, a]) => `<text x="${Math.min(W - 2, Math.max(2, X(p, i)))}" y="${H - 6}" text-anchor="${a}">${dLabel(p.at).replace(/\(.\)/, '')}</text>`).join('')}</g>
    </svg>`;
  }
  function insight(all) {
    const now = Date.now(), wk = 7 * 864e5;
    const cur = all.filter(s => now - s.at < wk), old = all.filter(s => now - s.at >= wk && now - s.at < 2 * wk);
    const avg = (arr, k) => arr.reduce((a, s) => a + ((s.counts || {})[k] || 0), 0) / arr.length;
    if (cur.length && old.length) {
      let best = null;
      Object.keys(TYPE_NAME).forEach(k => { const a = avg(old, k), b = avg(cur, k); if (a - b >= 0.5 && (!best || a - b > best.d)) best = { k, a, b, d: a - b }; });
      if (best) return { good: true, t: `${TYPE_NAME[best.k]}이 줄었어요`, s: `지난주 영상당 ${best.a.toFixed(best.a % 1 ? 1 : 0)}번 → 이번 주 ${best.b.toFixed(best.b % 1 ? 1 : 0)}번` };
    }
    const recent = all.slice(0, 5); if (recent.length < 2) return null;
    let top = null; Object.keys(TYPE_NAME).forEach(k => { const v = avg(recent, k); if (v > 0 && (!top || v > top.v)) top = { k, v }; });
    if (!top) return { good: true, t: '최근 영상에서 고칠 점이 거의 없어요', s: '이 자세를 유지해 보세요' };
    return { good: false, t: `요즘 가장 많이 나온 고칠 점: ${TYPE_NAME[top.k]}`, s: `최근 ${recent.length}개 영상에서 평균 ${top.v.toFixed(1)}번 나왔어요` };
  }
  async function renderHist() {
    const box = $('histBody');
    let all = [];
    try { all = await dbList(); } catch (e) { box.innerHTML = '<div class="err">기록을 불러오지 못했어요. 앱을 다시 열어 주세요.</div>'; return; }
    if (!all.length) {
      box.innerHTML = '<div class="card empty"><b>아직 기록이 없어요</b><p style="margin:0 0 16px">영상을 찍으면 점수와 고칠 점이 여기에 쌓여요.</p><button class="btn main" id="histGo">첫 영상 찍기</button></div>';
      $('histGo').onclick = () => show('cam'); return;
    }
    const inP = period ? all.filter(s => Date.now() - s.at < period * 864e5) : all;
    const pts = inP.slice().reverse();
    let html = '';
    if (pts.length) {
      const avgS = Math.round(pts.reduce((a, s) => a + s.score, 0) / pts.length);
      const diff = pts[pts.length - 1].score - pts[0].score;
      const note = pts.length < 2 ? '' : diff > 0 ? `<span style="font-size:14px;color:var(--ok);font-weight:700">처음보다 ${diff}점 올랐어요</span>` : diff < 0 ? `<span style="font-size:14px;color:var(--ink2);font-weight:700">처음보다 ${-diff}점 내려갔어요</span>` : '';
      html += `<section class="card" style="margin-top:12px"><div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px"><span class="sub" style="font-weight:500">평균 점수 · ${pts.length}개 영상</span>${note}</div>
        <div class="num" style="font-size:34px;font-weight:900;line-height:1.2">${avgS}<span style="font-size:18px;font-weight:700">점</span></div>${pts.length > 1 ? chartSvg(pts) : '<p class="sub" style="margin:8px 0 0">영상이 2개 이상이면 점수 변화 그래프가 나와요.</p>'}</section>`;
    } else html += '<div class="card empty" style="margin-top:12px"><b>이 기간에는 기록이 없어요</b>기간을 "전체"로 바꿔 보세요.</div>';
    const ins = insight(all);
    if (ins) html += `<section class="card insight" style="margin-top:12px"><div class="ic" style="background:${ins.good ? 'var(--ok-bg)' : 'var(--warn-bg)'};color:${ins.good ? 'var(--ok)' : 'var(--warn)'}">${ins.good ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 7v6"/><path d="M12 17h.01"/></svg>'}</div><div style="flex:1"><div style="font-size:16px;font-weight:700">${esc(ins.t)}</div><div style="font-size:14px;color:var(--ink2)">${esc(ins.s)}</div></div></section>`;
    html += '<h2 style="margin:16px 0 8px;font-size:17px;font-weight:700">지난 촬영</h2><div class="stack" style="gap:8px" id="sessList"></div>';
    box.innerHTML = html;
    const list = $('sessList');
    all.slice(0, 50).forEach(s => {
      const b = document.createElement('button'); b.className = 'sess press';
      b.innerHTML = `<span class="tx"><b>${dLabel(s.at)} · ${Math.round(s.dur || 0)}초</b><span>${esc(s.focus || '크게 고칠 점 없음')}</span></span><span class="sc num">${s.score}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--sub)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`;
      b.setAttribute('aria-label', `${dLabel(s.at)} 기록, ${s.score}점, ${s.focus || '크게 고칠 점 없음'}`);
      b.onclick = () => openSession(s.id);
      list.appendChild(b);
    });
  }
  async function openSession(id) {
    const rec = await dbGet(id); if (!rec) { toast('기록을 찾지 못했어요'); return; }
    S.hasVideo = false;
    if (srcVid.src) { URL.revokeObjectURL(srcVid.src); srcVid.removeAttribute('src'); srcVid.load(); }
    await finish(rec.data, { at: rec.at, id: rec.id, from: 'hist', stance: rec.stance });
    addDeleteBtn(rec);
  }
  function addDeleteBtn(rec) {
    const tb = $('scrRes').querySelector('.topbar'); const slot = tb.lastElementChild;
    const b = document.createElement('button'); b.className = 'icon-btn'; b.setAttribute('aria-label', '이 기록 삭제');
    b.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/></svg>';
    b.onclick = async () => {
      await dbDel(rec.id); show('hist');
      toast('기록을 삭제했어요', 5000, { label: '되돌리기', fn: async () => { await dbPut(rec); renderHist(); } });
    };
    tb.replaceChild(b, slot);
  }
  function resetResTopbar() {
    const tb = $('scrRes').querySelector('.topbar'); const slot = tb.lastElementChild;
    if (slot.tagName === 'BUTTON') { const sp = document.createElement('span'); sp.style.width = '44px'; tb.replaceChild(sp, slot); }
  }

  // ---------- ⑤ 설정 ----------
  $('optStance').value = OPT.stance; $('optQ').value = OPT.q;
  $('optStance').onchange = e => { OPT.stance = e.target.value; saveOpt(); toast('저장했어요'); };
  $('optQ').onchange = e => { OPT.q = e.target.value; saveOpt(); toast('저장했어요'); };
  $('setGuide').onclick = () => openGuide();
  $('setDemo').onclick = () => {
    const d = C.makeDemo(); C.fillAndSmooth(d.frames);
    S.hasVideo = false;
    if (srcVid.src) { URL.revokeObjectURL(srcVid.src); srcVid.removeAttribute('src'); srcVid.load(); }
    finish(d, { demo: true, from: 'set', stance: 'orthodox' });
  };
  $('helpBtn').onclick = () => openGuide();

  // ---------- 처음 사용법 ----------
  const fig = (col, guardLow) => `<g stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="0" cy="-58" r="13"/><path d="M0 -44 L-4 10 M-4 10 L16 46 L22 80 M-4 10 L-22 44 L-32 80 M0 -36 L24 -32 L50 -34 M0 -36 ${guardLow ? 'L8 -4 L26 -2' : 'L10 -14 L18 -50'}"/></g>`;
  const GUIDE = [
    { t: '옆에서 전신을 찍어요', p: '폰을 세워 두고 2~3m 떨어져서, 머리부터 발끝까지 나오게 찍어 주세요. 쉐도우나 미트 30초면 충분해요.',
      pic: `<svg width="260" height="180" viewBox="0 0 260 180" aria-hidden="true"><rect x="28" y="56" width="44" height="80" rx="8" fill="none" stroke="#fff" stroke-width="3"/><circle cx="50" cy="126" r="4" fill="#fff"/><path d="M80 96 H140" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/><text x="110" y="86" fill="#C9D1D6" font-size="13" text-anchor="middle" font-family="Noto Sans KR">2~3m</text><g transform="translate(195 92)">${fig('#FFFFFF', false)}</g></svg>` },
    { t: '자동으로 분석해요', p: '관절을 찾아 가드 높이, 펀치 뻗기, 턱 높이를 확인하고 고칠 점을 시간 순서로 알려 줘요.',
      pic: `<svg width="260" height="180" viewBox="0 0 260 180" aria-hidden="true"><g transform="translate(130 96)">${fig(RED, true)}</g><g fill="#fff"><circle cx="138" cy="92" r="5"/><circle cx="130" cy="60" r="5"/><circle cx="180" cy="62" r="5"/></g></svg>` },
    { t: '초록 뼈대를 따라 하세요', p: '빨강은 지금 내 동작, 초록은 고친 동작이에요. 교정 영상을 저장해 두고 연습할 때 보세요.',
      pic: `<svg width="260" height="180" viewBox="0 0 260 180" aria-hidden="true"><g transform="translate(130 96)" opacity=".9">${fig(RED, true)}</g><g transform="translate(130 96)">${fig(GREEN, false)}</g></svg>` }
  ];
  let gi = 0;
  function openGuide() { gi = 0; renderGuide(); $('guide').classList.remove('hide'); $('gNext').focus(); }
  function closeGuide() { $('guide').classList.add('hide'); try { localStorage.setItem('nnnme_guide', '1'); } catch (e) { } if (S.tab === 'cam') startCam(); }
  function renderGuide() {
    const g = GUIDE[gi];
    $('gPic').innerHTML = g.pic; $('gTitle').textContent = g.t; $('gText').textContent = g.p;
    [...$('gDots').children].forEach((d, i) => d.classList.toggle('on', i === gi));
    $('gNext').textContent = gi === GUIDE.length - 1 ? '시작하기' : '다음';
    $('gSkip').classList.toggle('hide', gi === GUIDE.length - 1);
  }
  $('gNext').onclick = () => { if (gi < GUIDE.length - 1) { gi++; renderGuide(); } else closeGuide(); };
  $('gSkip').onclick = closeGuide;
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('guide').classList.contains('hide')) closeGuide(); });

  // ---------- 시작 ----------
  let seen = false; try { seen = localStorage.getItem('nnnme_guide') === '1'; } catch (e) { }
  if (seen) show('cam'); else { $('tabbar').classList.add('dark'); setFit('off'); $('camOff').classList.remove('hide'); $('camOffMsg').textContent = '카메라를 켜면 바로 찍을 수 있어요.'; openGuide(); S.tab = 'cam'; }
  if ('serviceWorker' in navigator && location.protocol === 'https:') { /* 오프라인 저장은 앱 포장 단계에서 */ }

  window.NNNMe = { S, finish, show, renderHist, dbList };
})();
