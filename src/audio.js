/**
 * 呼和浩特机床附件厂 · 真实口琴演奏音乐盒 + 北方白杨树叶沙沙声引擎
 * 特点：
 * 1. 彻底移除旧电子合成曲目，播放用户精选的 6 首真实口琴演奏 MP3；
 * 2. 首屏零加载阻塞：采用 <audio preload="none"> 流式边下边播，3D 大院渲染完成后才后台缓冲播放；
 * 3. 默认音量 50%，全目录 6 首按顺序自动循环播放（浏览器拦截首次无手势发声时，用户首次轻触画面即自动无感开播）；
 * 4. 保留独立可控的「北方白杨树叶沙沙声」自然风声混音，随四季自动变换音色。
 */

const TRACKS = [
  {
    id: 'houlai',
    title: '后来 · 口琴演奏',
    subtitle: '吹口琴的小园园 · 怀旧口琴独奏 (1/6)',
    src: './assets/music/01_houlai.mp3'
  },
  {
    id: 'canon',
    title: '卡农 Canon · 口琴演奏',
    subtitle: '经典治愈旋律 · 吹口琴的小园园 (2/6)',
    src: './assets/music/02_canon.mp3'
  },
  {
    id: 'xiayu',
    title: '下雨的时候 · 口琴演奏',
    subtitle: '如诗如梦的时光 · 吹口琴的小园园 (3/6)',
    src: './assets/music/03_xiayu.mp3'
  },
  {
    id: 'silence_full',
    title: '寂静之声 · 口琴完整版',
    subtitle: '经典怀旧口琴演奏 (4/6)',
    src: './assets/music/04_silence_full.mp3'
  },
  {
    id: 'silence_graduate',
    title: '寂静之声 · 毕业生主题曲',
    subtitle: '吹口琴的小园园 · 经典口琴演绎 (5/6)',
    src: './assets/music/05_silence_graduate.mp3'
  },
  {
    id: 'houhuiwuqi',
    title: '后会无期 · 口琴演奏',
    subtitle: '吹口琴的小园园 · 告别与重逢 (6/6)',
    src: './assets/music/06_houhuiwuqi.mp3'
  }
];

function createPinkNoiseBuffer(ctx, seconds = 6) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * seconds);
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }
    const fade = Math.floor(rate * 0.15);
    for (let i = 0; i < fade; i++) {
      const k = i / fade;
      out[i] = out[i] * k + out[len - fade + i] * (1 - k);
    }
  }
  return buf;
}

export function createNostalgiaAudioController({ showToast }) {
  // 真实口琴流式音频元素（preload="none" 绝不拖慢首屏加载！）
  const audioEl = new Audio();
  audioEl.preload = 'none';
  audioEl.setAttribute('playsinline', '');
  audioEl.setAttribute('webkit-playsinline', '');

  // 白杨树叶沙沙声 Web Audio 节点
  let ctx = null;
  let leavesGain = null;
  let noiseBuf = null;
  let leavesRunning = false;
  let leavesNodes = [];
  let windGustRaf = null;
  let windBaseGainNode = null;
  let leavesFilterHigh = null;
  let leavesFilterMid = null;
  let leavesPanner = null;

  // 状态：默认音量 50%，列表自动循环播放
  let isPlaying = false;
  let userPaused = false;
  let pendingUnlockPlay = false;
  let trackIndex = 0;
  let loadedTrackIdx = -1;
  let musicEnabled = true;
  let leavesEnabled = true;
  let musicVolume = 0.50;
  let leavesVolume = 0.38;
  let currentSeason = 'summer';

  // UI 元素
  const fabBtn = document.getElementById('btnAudioToggle');
  const fabLabel = document.getElementById('audioFabLabel');
  const panelEl = document.getElementById('audioPanel');
  const closePanelBtn = document.getElementById('closeAudioPanelBtn');
  const btnPlayPause = document.getElementById('btnAudioPlayPause');
  const btnPrev = document.getElementById('btnAudioPrev');
  const btnNext = document.getElementById('btnAudioNext');
  const trackTitleEl = document.getElementById('audioTrackTitle');
  const trackSubEl = document.getElementById('audioTrackSub');
  const chkMusic = document.getElementById('chkAudioMusic');
  const chkLeaves = document.getElementById('chkAudioLeaves');
  const rngMusic = document.getElementById('rngAudioMusic');
  const rngLeaves = document.getElementById('rngAudioLeaves');

  function ensureLeavesContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    leavesGain = ctx.createGain();
    leavesGain.gain.value = leavesEnabled ? leavesVolume : 0;
    leavesGain.connect(ctx.destination);
    noiseBuf = createPinkNoiseBuffer(ctx, 7);
    return ctx;
  }

  function startPoplarLeaves() {
    if (!leavesEnabled) return;
    const c = ensureLeavesContext();
    if (!c) return;
    if (c.state === 'suspended') {
      c.resume().catch(() => {});
    }
    if (leavesRunning) return;
    leavesRunning = true;
    leavesNodes = [];

    windBaseGainNode = c.createGain();
    windBaseGainNode.gain.value = 0.36;

    leavesPanner = c.createStereoPanner ? c.createStereoPanner() : null;
    if (leavesPanner) {
      windBaseGainNode.connect(leavesPanner);
      leavesPanner.connect(leavesGain);
    } else {
      windBaseGainNode.connect(leavesGain);
    }

    const srcHigh = c.createBufferSource();
    srcHigh.buffer = noiseBuf;
    srcHigh.loop = true;
    leavesFilterHigh = c.createBiquadFilter();
    leavesFilterHigh.type = 'bandpass';
    leavesFilterHigh.frequency.value = 2850;
    leavesFilterHigh.Q.value = 1.15;
    const highGain = c.createGain();
    highGain.gain.value = 0.65;
    srcHigh.connect(leavesFilterHigh);
    leavesFilterHigh.connect(highGain);
    highGain.connect(windBaseGainNode);

    const srcMid = c.createBufferSource();
    srcMid.buffer = noiseBuf;
    srcMid.loop = true;
    leavesFilterMid = c.createBiquadFilter();
    leavesFilterMid.type = 'bandpass';
    leavesFilterMid.frequency.value = 820;
    leavesFilterMid.Q.value = 0.85;
    const midGain = c.createGain();
    midGain.gain.value = 0.42;
    srcMid.connect(leavesFilterMid);
    leavesFilterMid.connect(midGain);
    midGain.connect(windBaseGainNode);

    srcHigh.start(0, 0.2);
    srcMid.start(0, 2.4);
    leavesNodes.push(srcHigh, srcMid);

    const animateWind = () => {
      if (!leavesRunning || !ctx) return;
      const t = ctx.currentTime;
      const gust =
        0.48 +
        0.24 * Math.sin(t * 0.41) +
        0.16 * Math.sin(t * 0.19 + 1.4) +
        0.10 * Math.sin(t * 0.93 + 0.7);
      const clamped = Math.max(0.16, Math.min(1.0, gust));

      let highBase = 2650;
      let midBase = 760;
      let seasonScale = 1.0;
      if (currentSeason === 'autumn') { highBase = 3100; midBase = 880; seasonScale = 1.12; }
      else if (currentSeason === 'winter') { highBase = 1650; midBase = 520; seasonScale = 0.78; }
      else if (currentSeason === 'dusk') { highBase = 2350; midBase = 680; seasonScale = 0.94; }

      if (windBaseGainNode) windBaseGainNode.gain.setTargetAtTime(clamped * 0.56 * seasonScale, t, 0.18);
      if (leavesFilterHigh) leavesFilterHigh.frequency.setTargetAtTime(highBase + clamped * 900, t, 0.2);
      if (leavesFilterMid) leavesFilterMid.frequency.setTargetAtTime(midBase + clamped * 300, t, 0.25);
      if (leavesPanner) leavesPanner.pan.setTargetAtTime(Math.sin(t * 0.23) * 0.42, t, 0.3);

      windGustRaf = requestAnimationFrame(animateWind);
    };
    windGustRaf = requestAnimationFrame(animateWind);
  }

  function stopPoplarLeaves() {
    leavesRunning = false;
    if (windGustRaf) {
      cancelAnimationFrame(windGustRaf);
      windGustRaf = null;
    }
    leavesNodes.forEach((src) => { try { src.stop(); } catch {} });
    leavesNodes = [];
  }

  function applyVolumes() {
    audioEl.volume = musicEnabled ? Math.max(0, Math.min(1, musicVolume)) : 0;
    if (ctx && leavesGain) {
      leavesGain.gain.setTargetAtTime(leavesEnabled ? leavesVolume : 0.0001, ctx.currentTime, 0.12);
    }
  }

  function syncUI() {
    const tr = TRACKS[trackIndex];
    if (fabBtn) {
      fabBtn.classList.toggle('playing', isPlaying);
      fabBtn.title = isPlaying ? `正在播放：${tr.title}` : '怀旧口琴音乐盒（6首自动循环 · 音量50%）';
    }
    if (fabLabel) {
      fabLabel.textContent = isPlaying ? '演奏' : '音乐';
    }
    if (btnPlayPause) {
      btnPlayPause.textContent = isPlaying ? '⏸ 暂停' : '▶ 播放';
    }
    if (trackTitleEl) trackTitleEl.textContent = tr.title;
    if (trackSubEl) trackSubEl.textContent = tr.subtitle;
  }

  function loadCurrentTrack(resetTime = true) {
    const tr = TRACKS[trackIndex];
    if (loadedTrackIdx !== trackIndex || !audioEl.src) {
      audioEl.src = tr.src;
      loadedTrackIdx = trackIndex;
    } else if (resetTime) {
      try { audioEl.currentTime = 0; } catch {}
    }
    applyVolumes();
    syncUI();
  }

  function detachUnlockListeners() {
    if (!pendingUnlockPlay) return;
    pendingUnlockPlay = false;
    window.removeEventListener('pointerdown', onFirstUserGesture, true);
    window.removeEventListener('touchstart', onFirstUserGesture, true);
    window.removeEventListener('keydown', onFirstUserGesture, true);
  }

  function onFirstUserGesture() {
    detachUnlockListeners();
    if (userPaused || isPlaying) return;
    startPlayback(true);
  }

  function armUnlockOnFirstGesture() {
    if (pendingUnlockPlay || userPaused) return;
    pendingUnlockPlay = true;
    window.addEventListener('pointerdown', onFirstUserGesture, true);
    window.addEventListener('touchstart', onFirstUserGesture, true);
    window.addEventListener('keydown', onFirstUserGesture, true);
  }

  async function startPlayback(silentAuto = false) {
    userPaused = false;
    loadCurrentTrack(false);
    applyVolumes();
    try {
      await audioEl.play();
      isPlaying = true;
      detachUnlockListeners();
      if (leavesEnabled) startPoplarLeaves();
      syncUI();
      return true;
    } catch {
      // 浏览器首次打开禁止无手势有声自动播放：静默挂起，等用户首次点击/拖动大院时立刻自动开播
      isPlaying = false;
      syncUI();
      if (silentAuto) {
        armUnlockOnFirstGesture();
      } else if (showToast) {
        showToast('请点击「▶ 播放」开启口琴音乐');
      }
      return false;
    }
  }

  function stopPlayback(manual = true) {
    if (manual) {
      userPaused = true;
      detachUnlockListeners();
    }
    isPlaying = false;
    try { audioEl.pause(); } catch {}
    stopPoplarLeaves();
    syncUI();
  }

  function switchTrack(delta, silent = false) {
    trackIndex = (trackIndex + delta + TRACKS.length) % TRACKS.length;
    loadCurrentTrack(true);
    if (isPlaying || !userPaused) {
      startPlayback(silent);
    } else {
      syncUI();
    }
    if (!silent && showToast) {
      showToast(`🎵 已切换：${TRACKS[trackIndex].title}`);
    }
  }

  // 一首播完自动顺序无缝循环下一首（播完第 6 首自动回到第 1 首）
  audioEl.addEventListener('ended', () => {
    if (userPaused) return;
    switchTrack(1, true);
  });

  // 弱网单首出错时平滑跳过尝试下一首，避免卡死
  audioEl.addEventListener('error', () => {
    if (!isPlaying || userPaused) return;
    setTimeout(() => {
      if (!userPaused) switchTrack(1, true);
    }, 800);
  });

  // UI 事件绑定
  if (fabBtn && panelEl) {
    fabBtn.onclick = (e) => {
      e.stopPropagation();
      const willOpen = !panelEl.classList.contains('open');
      panelEl.classList.toggle('open', willOpen);
      if (!isPlaying && willOpen) {
        startPlayback(false);
      }
    };
  }
  if (closePanelBtn && panelEl) {
    closePanelBtn.onclick = () => panelEl.classList.remove('open');
  }
  if (btnPlayPause) {
    btnPlayPause.onclick = () => {
      if (isPlaying) stopPlayback(true);
      else startPlayback(false);
    };
  }
  if (btnPrev) btnPrev.onclick = () => switchTrack(-1);
  if (btnNext) btnNext.onclick = () => switchTrack(1);

  if (chkMusic) {
    chkMusic.onchange = () => {
      musicEnabled = chkMusic.checked;
      applyVolumes();
    };
  }
  if (chkLeaves) {
    chkLeaves.onchange = () => {
      leavesEnabled = chkLeaves.checked;
      if (leavesEnabled && isPlaying) startPoplarLeaves();
      else stopPoplarLeaves();
      applyVolumes();
    };
  }
  if (rngMusic) {
    rngMusic.value = String(Math.round(musicVolume * 100));
    rngMusic.oninput = () => {
      musicVolume = Math.max(0, Math.min(1, Number(rngMusic.value) / 100));
      applyVolumes();
    };
  }
  if (rngLeaves) {
    rngLeaves.value = String(Math.round(leavesVolume * 100));
    rngLeaves.oninput = () => {
      leavesVolume = Math.max(0, Math.min(1, Number(rngLeaves.value) / 100));
      applyVolumes();
    };
  }

  // 点击外部空白关闭音乐盒下拉面板（不影响播放）
  document.addEventListener('pointerdown', (e) => {
    if (!panelEl || !panelEl.classList.contains('open')) return;
    if (panelEl.contains(e.target) || (fabBtn && fabBtn.contains(e.target))) return;
    panelEl.classList.remove('open');
  });

  // 微信内置浏览器专属自动解锁（WeixinJSBridgeReady 就绪即自动响起！）
  document.addEventListener('WeixinJSBridgeReady', () => {
    if (!userPaused && !isPlaying) startPlayback(true);
  }, false);

  syncUI();

  return {
    startAutoPlay: () => {
      if (!userPaused && !isPlaying) startPlayback(true);
    },
    setSeason: (season) => { currentSeason = season || 'summer'; },
    isPlaying: () => isPlaying,
    play: () => startPlayback(false),
    pause: () => stopPlayback(true)
  };
}
