/**
 * 呼和浩特机床附件厂 · 怀旧口琴与白杨树叶沙沙声 Web Audio 引擎
 * 特点：
 * 1. 纯本地零外网依赖，打开即响、无破音、无版权外链失效风险；
 * 2. 物理建模 24 孔复古复音口琴（双簧片微失谐颤音 + 口腔共振峰滤波 + 起吹气息声 + 长音手颤揉音 + 院落空间混响）；
 * 3. 柔和暖木吉他分解和弦铺底，烘托 70/80/90 年代怀旧氛围；
 * 4. 双声道动态阵风「北方白杨树叶沙沙声」（树叶高频沙沙层 + 树冠微风中频层 + 多周期自然阵风与立体声飘移，联动四季）；
 * 5. 内置 3 首经典怀旧口琴曲（首曲《往事只能回味》口琴版 + 《送别 · 夕阳白杨》 + 《莫斯科郊外的晚上》），支持切歌与独立音量调节。
 */

// 音名转频率（标准 A4 = 440Hz）
const NOTE_SEMITONE = {
  C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4,
  F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11
};

function noteToFreq(note) {
  if (!note || note === 'R') return 0;
  const m = String(note).match(/^([A-G][#b]?)(-?\d)$/);
  if (!m) return 0;
  const semi = NOTE_SEMITONE[m[1]];
  const oct = parseInt(m[2], 10);
  const midi = (oct + 1) * 12 + semi;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// =========================================================================
// 四首怀旧音乐盒曲谱（首曲为原创北方民谣指弹吉他 + 口琴《老院记事》，零版权风险）
// =========================================================================
const TRACKS = [
  {
    id: 'laoyuan_folk',
    title: '老院记事 · 民谣吉他与口琴',
    subtitle: '原创温暖叙事指弹木吉他 · 复音口琴',
    bpm: 76,
    guitarStyle: 'folk_fingerpick',
    melody: [
      // 前奏（4小节纯民谣指弹木吉他 + 白杨树叶微风）
      ['R', 4], ['R', 4], ['R', 4], ['R', 4],

      // A1 主歌（口琴中音区轻声娓娓道来，G 大调下行低音温暖回忆）
      ['D4', 0.5], ['G4', 1], ['A4', 0.5], ['B4', 1.5], ['A4', 0.5],
      ['A4', 1], ['G4', 0.5], ['F#4', 0.5], ['D4', 2],
      ['E4', 0.5], ['G4', 1], ['A4', 0.5], ['B4', 1], ['D5', 1],
      ['B4', 1.5], ['A4', 0.5], ['F#4', 1.5], ['R', 0.5],
      ['E4', 0.5], ['G4', 1], ['C5', 1], ['B4', 0.5], ['A4', 1],
      ['G4', 1.5], ['A4', 0.5], ['B4', 1.5], ['G4', 0.5],
      ['A4', 1], ['B4', 0.5], ['C5', 0.5], ['B4', 1], ['A4', 1],
      ['A4', 2.5], ['R', 1.5],

      // A2 主歌变奏（加入柔和回望与情感递进）
      ['D4', 0.5], ['G4', 1], ['B4', 0.5], ['D5', 1.5], ['B4', 0.5],
      ['A4', 1.5], ['B4', 0.5], ['A4', 1], ['F#4', 1],
      ['G4', 0.5], ['B4', 1], ['D5', 0.5], ['E5', 1.5], ['D5', 0.5],
      ['B4', 1], ['A4', 1], ['F#4', 1.5], ['R', 0.5],
      ['G4', 0.5], ['C5', 1], ['E5', 0.5], ['D5', 1], ['C5', 1],
      ['B4', 1], ['A4', 1], ['G4', 0.5], ['A4', 1.5],
      ['G4', 3], ['R', 1],
      ['R', 2], ['G4', 0.5], ['A4', 0.5], ['B4', 1],

      // B1 副歌（高音区深情舒展，思念故土与旧日亲人）
      ['C5', 1.5], ['D5', 0.5], ['E5', 1.5], ['D5', 0.5],
      ['D5', 1], ['B4', 0.5], ['A4', 0.5], ['A4', 2],
      ['B4', 1.5], ['D5', 0.5], ['F#5', 1.5], ['E5', 0.5],
      ['D5', 1], ['B4', 1], ['G4', 1.5], ['R', 0.5],
      ['A4', 0.5], ['C5', 1], ['E5', 0.5], ['D5', 1], ['C5', 1],
      ['B4', 1], ['A4', 0.5], ['G4', 0.5], ['A4', 2],
      ['B4', 1.5], ['A4', 0.5], ['G4', 2],
      ['R', 2], ['B4', 0.5], ['C5', 0.5], ['D5', 1],

      // B2 副歌温情收束
      ['E5', 1.5], ['D5', 0.5], ['C5', 1], ['E5', 1],
      ['D5', 1.5], ['C5', 0.5], ['A4', 2],
      ['B4', 1], ['D5', 1], ['E5', 1], ['D5', 1],
      ['B4', 2.5], ['G4', 0.5], ['A4', 1],
      ['C5', 1], ['B4', 0.5], ['A4', 0.5], ['G4', 1], ['E4', 1],
      ['F#4', 1], ['G4', 0.5], ['A4', 1.5], ['B4', 1],
      ['G4', 3.5], ['R', 0.5],
      ['R', 4],

      // 尾声（落回温暖主音，融入大院风声）
      ['E4', 1], ['G4', 1], ['B4', 2],
      ['A4', 2], ['F#4', 2],
      ['G4', 3], ['R', 1]
    ],
    chords: [
      // 前奏 4 小节（G -> D/F# -> Em7 -> Bm7）
      [['G2', 'D3', 'G3', 'B3'], 4],
      [['F#2', 'D3', 'A3', 'D4'], 4],
      [['E2', 'B2', 'G3', 'D4'], 4],
      [['B2', 'F#3', 'A3', 'D4'], 4],
      // A1 8 小节
      [['G2', 'D3', 'G3', 'B3'], 4],
      [['F#2', 'D3', 'A3', 'D4'], 4],
      [['E2', 'B2', 'G3', 'D4'], 4],
      [['B2', 'F#3', 'A3', 'D4'], 4],
      [['C3', 'G3', 'C4', 'E4'], 4],
      [['B2', 'G3', 'B3', 'D4'], 4],
      [['A2', 'E3', 'G3', 'C4'], 4],
      [['D3', 'A3', 'C4', 'F#4'], 4],
      // A2 8 小节
      [['G2', 'D3', 'G3', 'B3'], 4],
      [['F#2', 'D3', 'A3', 'D4'], 4],
      [['E2', 'B2', 'G3', 'D4'], 4],
      [['B2', 'F#3', 'A3', 'D4'], 4],
      [['C3', 'G3', 'C4', 'E4'], 4],
      [['D3', 'A3', 'D4', 'F#4'], 4],
      [['G2', 'D3', 'G3', 'B3'], 4],
      [['G2', 'D3', 'F3', 'B3'], 4],
      // B1 8 小节
      [['C3', 'G3', 'C4', 'E4'], 4],
      [['D3', 'A3', 'D4', 'F#4'], 4],
      [['B2', 'F#3', 'A3', 'D4'], 4],
      [['E2', 'B2', 'G3', 'D4'], 4],
      [['A2', 'E3', 'G3', 'C4'], 4],
      [['D3', 'A3', 'C4', 'F#4'], 4],
      [['G2', 'D3', 'G3', 'B3'], 4],
      [['G2', 'D3', 'F3', 'B3'], 4],
      // B2 8 小节
      [['C3', 'G3', 'C4', 'E4'], 4],
      [['D3', 'A3', 'D4', 'F#4'], 4],
      [['B2', 'F#3', 'A3', 'D4'], 4],
      [['E2', 'B2', 'G3', 'D4'], 4],
      [['A2', 'E3', 'G3', 'C4'], 4],
      [['D3', 'A3', 'C4', 'F#4'], 4],
      [['G2', 'D3', 'G3', 'B3'], 4],
      [['G2', 'D3', 'G3', 'B3'], 4],
      // 尾声 3 小节
      [['C3', 'G3', 'B3', 'E4'], 4],
      [['D3', 'A3', 'C4', 'F#4'], 4],
      [['G2', 'D3', 'G3', 'B3'], 4]
    ]
  },
  {
    id: 'wangshi',
    title: '往事只能回味 · 怀旧口琴',
    subtitle: '复音口琴慢板 · 致敬老厂岁月',
    bpm: 92,
    // 温暖抒情 C 大调慢板复音口琴版
    melody: [
      // 前奏轻吟（4小节）
      ['E5', 1], ['G5', 1], ['A5', 1.5], ['G5', 0.5],
      ['E5', 1], ['D5', 1], ['C5', 2],
      ['A4', 1], ['C5', 1], ['D5', 1.5], ['E5', 0.5],
      ['D5', 3], ['R', 1],

      // A1：时光一逝永不回，往事只能回味
      ['G4', 0.5], ['C5', 1], ['C5', 0.5], ['D5', 1], ['E5', 1],
      ['G5', 1.5], ['E5', 0.5], ['D5', 2],
      ['A4', 0.5], ['C5', 1], ['D5', 0.5], ['E5', 1], ['D5', 1],
      ['G4', 3], ['R', 1],

      // A2：忆童年时竹马青梅，两小无猜日夜相随
      ['G4', 0.5], ['C5', 1], ['C5', 0.5], ['D5', 1], ['E5', 1],
      ['G5', 1], ['E5', 1], ['D5', 2],
      ['E5', 0.5], ['D5', 1], ['C5', 0.5], ['A4', 1], ['C5', 0.5], ['D5', 0.5],
      ['C5', 3], ['R', 1],

      // B1：春风又吹红了花蕊，你已经也添了新岁
      ['G5', 0.5], ['G5', 1], ['G5', 0.5], ['A5', 1], ['G5', 0.5], ['E5', 0.5],
      ['D5', 1], ['E5', 2.5], ['R', 0.5],
      ['E5', 0.5], ['E5', 1], ['E5', 0.5], ['G5', 1], ['E5', 0.5], ['D5', 0.5],
      ['C5', 1], ['D5', 2.5], ['R', 0.5],

      // B2：你就要变心像时光难倒回，我只有在梦里相依偎
      ['G4', 0.5], ['C5', 0.5], ['C5', 0.5], ['D5', 0.5], ['E5', 1], ['G5', 1],
      ['E5', 1], ['D5', 0.5], ['C5', 0.5], ['A4', 1], ['G4', 1],
      ['A4', 0.5], ['C5', 0.5], ['D5', 1], ['E5', 1], ['D5', 0.5], ['C5', 0.5],
      ['A4', 0.5], ['C5', 0.5], ['C5', 2.5], ['R', 0.5],

      // 尾声微风回响
      ['E5', 1.5], ['D5', 0.5], ['C5', 2],
      ['R', 2]
    ],
    chords: [
      // 前奏 4 小节
      [['C3', 'G3', 'E4'], 4],
      [['A2', 'E3', 'C4'], 4],
      [['F2', 'C3', 'A3'], 4],
      [['G2', 'D3', 'B3'], 4],
      // A1
      [['C3', 'G3', 'E4'], 4],
      [['E2', 'B2', 'G3'], 4],
      [['A2', 'E3', 'C4'], 4],
      [['G2', 'D3', 'B3'], 4],
      // A2
      [['C3', 'G3', 'E4'], 4],
      [['G2', 'D3', 'B3'], 4],
      [['F2', 'C3', 'A3'], 2], [['G2', 'D3', 'B3'], 2],
      [['C3', 'G3', 'E4'], 4],
      // B1
      [['C3', 'G3', 'E4'], 4],
      [['A2', 'E3', 'C4'], 4],
      [['F2', 'C3', 'A3'], 4],
      [['G2', 'D3', 'B3'], 4],
      // B2
      [['C3', 'G3', 'E4'], 4],
      [['A2', 'E3', 'C4'], 2], [['G2', 'D3', 'B3'], 2],
      [['F2', 'C3', 'A3'], 2], [['G2', 'D3', 'B3'], 2],
      [['C3', 'G3', 'E4'], 4],
      // 尾声
      [['C3', 'G3', 'E4'], 4],
      [['C3', 'G3', 'C4'], 2]
    ]
  },
  {
    id: 'songbie',
    title: '送别 · 夕阳白杨口琴',
    subtitle: '长亭外古道边 · 校园黄昏回忆',
    bpm: 72,
    melody: [
      // 长亭外，古道边，芳草碧连天
      ['G4', 1], ['E4', 0.5], ['G4', 0.5], ['C5', 2],
      ['A4', 1], ['C5', 1], ['G4', 2],
      ['G4', 1], ['C4', 0.5], ['D4', 0.5], ['E4', 1], ['D4', 0.5], ['C4', 0.5],
      ['D4', 3.5], ['R', 0.5],
      // 晚风拂柳笛声残，夕阳山外山
      ['G4', 1], ['E4', 0.5], ['G4', 0.5], ['C5', 1.5], ['B4', 0.5],
      ['A4', 1], ['C5', 1], ['G4', 2],
      ['G4', 1], ['D4', 0.5], ['E4', 0.5], ['F4', 1.5], ['B3', 0.5],
      ['C4', 3.5], ['R', 0.5],
      // 天之涯，地之角，知交半零落
      ['A4', 1], ['C5', 1], ['C5', 2],
      ['B4', 1], ['A4', 0.5], ['B4', 0.5], ['C5', 2],
      ['A4', 0.5], ['B4', 0.5], ['C5', 0.5], ['A4', 0.5], ['A4', 0.5], ['G4', 0.5], ['E4', 0.5], ['C4', 0.5],
      ['D4', 3.5], ['R', 0.5],
      // 一壶浊酒尽余欢，今宵别梦寒
      ['G4', 1], ['E4', 0.5], ['G4', 0.5], ['C5', 1.5], ['B4', 0.5],
      ['A4', 1], ['C5', 1], ['G4', 2],
      ['G4', 1], ['D4', 0.5], ['E4', 0.5], ['F4', 1.5], ['B3', 0.5],
      ['C4', 3.5], ['R', 0.5]
    ],
    chords: [
      [['C3', 'G3', 'E4'], 4],
      [['F2', 'C3', 'A3'], 2], [['C3', 'G3', 'E4'], 2],
      [['C3', 'G3', 'E4'], 4],
      [['G2', 'D3', 'B3'], 4],
      [['C3', 'G3', 'E4'], 4],
      [['F2', 'C3', 'A3'], 2], [['C3', 'G3', 'E4'], 2],
      [['G2', 'D3', 'F3'], 4],
      [['C3', 'G3', 'E4'], 4],
      [['F2', 'C3', 'A3'], 4],
      [['G2', 'D3', 'B3'], 2], [['C3', 'G3', 'E4'], 2],
      [['F2', 'C3', 'A3'], 2], [['C3', 'G3', 'E4'], 2],
      [['G2', 'D3', 'B3'], 4],
      [['C3', 'G3', 'E4'], 4],
      [['F2', 'C3', 'A3'], 2], [['C3', 'G3', 'E4'], 2],
      [['G2', 'D3', 'F3'], 4],
      [['C3', 'G3', 'E4'], 4]
    ]
  },
  {
    id: 'moscow',
    title: '莫斯科郊外的晚上 · 老厂夏夜',
    subtitle: '国营老厂经典口琴小调',
    bpm: 76,
    melody: [
      // 深夜花园里四处静悄悄，只有风儿在轻轻唱
      ['A4', 1], ['C5', 1], ['E5', 1], ['C5', 1],
      ['D5', 2], ['C5', 1], ['B4', 1],
      ['E5', 2], ['D5', 2],
      ['A4', 3], ['R', 1],
      // 夜色多么好，心儿多爽朗
      ['C5', 1], ['E5', 1], ['G5', 1], ['G5', 1],
      ['A5', 2], ['G5', 1], ['F5', 1],
      ['E5', 3.5], ['R', 0.5],
      // 在这迷人的晚上（第一遍）
      ['F5', 1], ['G5', 1], ['A5', 2],
      ['G5', 1], ['F5', 1], ['E5', 1], ['C5', 1],
      ['D5', 1], ['E5', 1], ['F5', 2],
      ['E5', 1], ['D5', 1], ['C5', 2],
      // 悠悠回旋收尾
      ['A4', 1], ['C5', 1], ['E5', 1], ['C5', 1],
      ['D5', 2], ['C5', 1], ['B4', 1],
      ['E5', 2], ['D5', 1], ['B4', 1],
      ['A4', 3.5], ['R', 0.5]
    ],
    chords: [
      [['A2', 'E3', 'C4'], 4],
      [['D2', 'A2', 'F3'], 2], [['E2', 'B2', 'G#3'], 2],
      [['E2', 'B2', 'G#3'], 4],
      [['A2', 'E3', 'C4'], 4],
      [['C3', 'G3', 'E4'], 4],
      [['D2', 'A2', 'F3'], 4],
      [['E2', 'B2', 'G#3'], 4],
      [['D2', 'A2', 'F3'], 4],
      [['A2', 'E3', 'C4'], 4],
      [['D2', 'A2', 'F3'], 4],
      [['C3', 'G3', 'E4'], 4],
      [['A2', 'E3', 'C4'], 4],
      [['D2', 'A2', 'F3'], 2], [['E2', 'B2', 'G#3'], 2],
      [['E2', 'B2', 'G#3'], 4],
      [['A2', 'E3', 'C4'], 4]
    ]
  }
];

/**
 * 生成温暖自然的室外大院脉冲混响缓冲（避免干涩电子感）
 */
function createCourtyardImpulse(ctx, duration = 2.1, decay = 2.6) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * duration);
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, decay);
      const white = Math.random() * 2 - 1;
      // 柔和低通，模拟红砖院墙与杨树林间的暖混响
      lp = lp * 0.72 + white * 0.28;
      data[i] = lp * env * 0.65;
    }
  }
  return buf;
}

/**
 * 生成无缝循环的立体声自然噪声缓冲（用于白杨树叶沙沙声与口琴气息声）
 */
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
    // 首尾 0.15s 交叉淡化，保证循环 100% 无咔哒声
    const fade = Math.floor(rate * 0.15);
    for (let i = 0; i < fade; i++) {
      const k = i / fade;
      out[i] = out[i] * k + out[len - fade + i] * (1 - k);
    }
  }
  return buf;
}

export function createNostalgiaAudioController({ showToast }) {
  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let leavesGain = null;
  let reverbNode = null;
  let noiseBuf = null;

  // 白杨树叶沙沙声节点引用
  let leavesRunning = false;
  let leavesNodes = [];
  let windGustRaf = null;
  let windBaseGainNode = null;
  let leavesFilterHigh = null;
  let leavesFilterMid = null;
  let leavesPanner = null;

  // 播放与曲目状态
  let isPlaying = false;
  let trackIndex = 0;
  let musicEnabled = true;
  let leavesEnabled = true;
  let musicVolume = 0.58;
  let leavesVolume = 0.52;
  let currentSeason = 'summer';

  // 高精度前瞻调度器（Lookahead Scheduler，节拍极其平稳不卡顿）
  let schedulerTimer = null;
  let melIdx = 0;
  let nextMelTime = 0;
  let chordIdx = 0;
  let nextChordTime = 0;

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

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      if (showToast) showToast('当前浏览器不支持 Web Audio 音效');
      return null;
    }
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.9;
    masterGain.connect(ctx.destination);

    // 院落暖混响发送总线
    reverbNode = ctx.createConvolver();
    reverbNode.buffer = createCourtyardImpulse(ctx, 2.2, 2.5);
    const revWet = ctx.createGain();
    revWet.gain.value = 0.34;
    reverbNode.connect(revWet);
    revWet.connect(masterGain);

    musicGain = ctx.createGain();
    musicGain.gain.value = musicEnabled ? musicVolume : 0;
    musicGain.connect(masterGain);
    musicGain.connect(reverbNode);

    leavesGain = ctx.createGain();
    leavesGain.gain.value = leavesEnabled ? leavesVolume : 0;
    leavesGain.connect(masterGain);

    noiseBuf = createPinkNoiseBuffer(ctx, 7);
    return ctx;
  }

  /**
   * 播放一个「24孔复古复音口琴」单音（双簧片微失谐颤音 + 口腔共振峰 + 起吹气息 + 长音手颤）
   */
  function playHarmonicaNote(freq, startTime, duration) {
    if (!ctx || !freq || duration <= 0.04) return;
    const now = startTime;
    const end = now + duration;

    const noteGain = ctx.createGain();
    // 复音口琴柔和起吹与气息收尾包络
    const atk = Math.min(0.11, duration * 0.24);
    const rel = Math.min(0.18, duration * 0.28);
    const peak = 0.24;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(peak, now + atk);
    noteGain.gain.setValueAtTime(peak * 0.88, Math.max(now + atk + 0.01, end - rel));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, end + 0.04);

    // 口腔与铜簧共鸣腔滤波（去掉刺耳电子高频，保留温暖口琴声）
    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.setValueAtTime(Math.min(1850, Math.max(760, freq * 1.95)), now);
    formant.Q.value = 1.35;

    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.setValueAtTime(2200, now);
    warmth.Q.value = 0.7;

    // 主干连接
    warmth.connect(noteGain);
    formant.connect(noteGain);
    noteGain.connect(musicGain);

    // 双簧片振荡器（相差 +7.5 cents，形成标志性复音口琴温柔颤音！）
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const oscSub = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    oscSub.type = 'triangle';

    // 极轻的起音微弯滑入（模拟嘴唇含孔起吹的复古人情味）
    osc1.frequency.setValueAtTime(freq * 0.994, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.055);
    osc2.frequency.setValueAtTime(freq * 0.994, now);
    osc2.frequency.exponentialRampToValueAtTime(freq, now + 0.055);
    osc2.detune.setValueAtTime(7.8, now);
    oscSub.frequency.setValueAtTime(freq, now);

    const g1 = ctx.createGain(); g1.gain.value = 0.34;
    const g2 = ctx.createGain(); g2.gain.value = 0.34;
    const gSub = ctx.createGain(); gSub.gain.value = 0.56;

    osc1.connect(g1); g1.connect(formant); g1.connect(warmth);
    osc2.connect(g2); g2.connect(formant); g2.connect(warmth);
    oscSub.connect(gSub); gSub.connect(warmth);

    // 长音手颤揉音（拖拍超过 0.55 秒自动带出温柔 5Hz 手颤）
    if (duration > 0.55) {
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      vib.frequency.value = 5.1;
      vibGain.gain.setValueAtTime(0.0, now);
      vibGain.gain.linearRampToValueAtTime(3.2, now + 0.32);
      vib.connect(vibGain);
      vibGain.connect(osc1.detune);
      vibGain.connect(osc2.detune);
      vib.start(now);
      vib.stop(end + 0.06);
    }

    // 极轻起吹气声（像真实口琴的微弱呼气感）
    if (noiseBuf) {
      const breath = ctx.createBufferSource();
      breath.buffer = noiseBuf;
      const bFilter = ctx.createBiquadFilter();
      bFilter.type = 'bandpass';
      bFilter.frequency.value = 1450;
      bFilter.Q.value = 2.0;
      const bGain = ctx.createGain();
      bGain.gain.setValueAtTime(0.0001, now);
      bGain.gain.linearRampToValueAtTime(0.032, now + 0.04);
      bGain.gain.exponentialRampToValueAtTime(0.0001, Math.min(end, now + 0.18));
      breath.connect(bFilter);
      bFilter.connect(bGain);
      bGain.connect(musicGain);
      breath.start(now, Math.random() * 4, Math.min(0.22, duration));
    }

    osc1.start(now);
    osc2.start(now);
    oscSub.start(now);
    osc1.stop(end + 0.06);
    osc2.stop(end + 0.06);
    oscSub.stop(end + 0.06);
  }

  /**
   * 播放细腻温暖的「民谣指弹钢弦木吉他」八分音符分解琶音（53231323 经典指法）
   */
  function playFolkGuitarArpeggio(notes, startTime, duration) {
    if (!ctx || !notes || !notes.length) return;
    const n = notes.length;
    const pickOrder = n >= 4
      ? [0, 1, 2, 1, 3, 2, 1, 2]
      : [0, 1, n - 1, 1, 0, 1, n - 1, 1];
    const step = duration / pickOrder.length;

    pickOrder.forEach((idxInChord, stepIdx) => {
      const f = noteToFreq(notes[idxInChord]);
      if (!f) return;
      // 极微小的人性化拨弦时间微偏移，听感更像真人手弹
      const t = startTime + stepIdx * step + (stepIdx % 2 === 1 ? 0.004 : 0);
      if (t >= startTime + duration + 0.05) return;
      const isBass = stepIdx === 0 || idxInChord === 0;
      const sustain = isBass ? Math.min(duration * 0.95, 2.4) : Math.min(duration - stepIdx * step + 0.65, 1.55);

      // 主琴弦（三角波暖箱体）+ 轻柔磷铜拨弦泛音（锯齿波快速衰减）
      const bodyOsc = ctx.createOscillator();
      bodyOsc.type = 'triangle';
      bodyOsc.frequency.setValueAtTime(f, t);

      const stringOsc = ctx.createOscillator();
      stringOsc.type = 'sawtooth';
      stringOsc.frequency.setValueAtTime(f, t);
      stringOsc.detune.setValueAtTime(2.5, t);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(isBass ? 1450 : 2100, t);
      lp.frequency.exponentialRampToValueAtTime(isBass ? 360 : 480, t + sustain);
      lp.Q.value = 0.85;

      const bodyGain = ctx.createGain();
      bodyGain.gain.value = 0.78;
      const strGain = ctx.createGain();
      strGain.gain.setValueAtTime(0.24, t);
      strGain.gain.exponentialRampToValueAtTime(0.015, t + Math.min(0.26, sustain));

      const env = ctx.createGain();
      const peak = isBass ? 0.13 : (stepIdx === 4 ? 0.095 : 0.075);
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(peak, t + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t + sustain);

      bodyOsc.connect(bodyGain); bodyGain.connect(lp);
      stringOsc.connect(strGain); strGain.connect(lp);
      lp.connect(env);
      env.connect(musicGain);

      bodyOsc.start(t);
      stringOsc.start(t);
      bodyOsc.stop(t + sustain + 0.05);
      stringOsc.stop(t + sustain + 0.05);
    });
  }

  /**
   * 播放轻柔的复古木吉他/暖风琴分解和弦铺底
   */
  function playAccompChord(notes, startTime, duration, style) {
    if (style === 'folk_fingerpick') {
      playFolkGuitarArpeggio(notes, startTime, duration);
      return;
    }
    if (!ctx || !notes || !notes.length) return;
    const step = Math.min(0.45, duration / Math.max(3, notes.length + 1));
    // 温和的分解琶音：低音 → 中音 → 高音 → 中音
    const pattern = notes.length >= 3 ? [notes[0], notes[1], notes[2], notes[1]] : notes;
    pattern.forEach((n, idx) => {
      const f = noteToFreq(n);
      if (!f) return;
      const t = startTime + idx * step;
      if (t >= startTime + duration) return;
      const dur = Math.min(duration - idx * step + 0.4, 1.8);

      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(980, t);
      lp.frequency.exponentialRampToValueAtTime(340, t + dur);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(idx === 0 ? 0.085 : 0.058, t + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      osc.connect(lp);
      lp.connect(g);
      g.connect(musicGain);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    });
  }

  /**
   * 启动「北方白杨树叶沙沙声」双层自然风声引擎
   */
  function startPoplarLeaves() {
    if (!ctx || leavesRunning) return;
    leavesRunning = true;
    leavesNodes = [];

    // 动态阵风总增益 + 立体声微风飘移
    windBaseGainNode = ctx.createGain();
    windBaseGainNode.gain.value = 0.42;

    leavesPanner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (leavesPanner) {
      windBaseGainNode.connect(leavesPanner);
      leavesPanner.connect(leavesGain);
    } else {
      windBaseGainNode.connect(leavesGain);
    }

    // 层 1：白杨树圆厚叶片互相碰撞摩擦的清脆「沙沙沙」高频层（2400~3600 Hz）
    const srcHigh = ctx.createBufferSource();
    srcHigh.buffer = noiseBuf;
    srcHigh.loop = true;

    leavesFilterHigh = ctx.createBiquadFilter();
    leavesFilterHigh.type = 'bandpass';
    leavesFilterHigh.frequency.value = 2850;
    leavesFilterHigh.Q.value = 1.15;

    const highGain = ctx.createGain();
    highGain.gain.value = 0.72;

    srcHigh.connect(leavesFilterHigh);
    leavesFilterHigh.connect(highGain);
    highGain.connect(windBaseGainNode);

    // 层 2：微风穿过整排高大白杨树冠的中频柔和风声（720~1150 Hz）
    const srcMid = ctx.createBufferSource();
    srcMid.buffer = noiseBuf;
    srcMid.loop = true;

    leavesFilterMid = ctx.createBiquadFilter();
    leavesFilterMid.type = 'bandpass';
    leavesFilterMid.frequency.value = 820;
    leavesFilterMid.Q.value = 0.85;

    const midGain = ctx.createGain();
    midGain.gain.value = 0.46;

    srcMid.connect(leavesFilterMid);
    leavesFilterMid.connect(midGain);
    midGain.connect(windBaseGainNode);

    // 层 3：极柔和的叶片细碎高频颤动（4600 Hz 轻点缀，像正午风吹白杨银背面叶翻动）
    const srcShimmer = ctx.createBufferSource();
    srcShimmer.buffer = noiseBuf;
    srcShimmer.loop = true;
    const shimFilter = ctx.createBiquadFilter();
    shimFilter.type = 'highpass';
    shimFilter.frequency.value = 4400;
    const shimGain = ctx.createGain();
    shimGain.gain.value = 0.16;
    srcShimmer.connect(shimFilter);
    shimFilter.connect(shimGain);
    shimGain.connect(windBaseGainNode);

    srcHigh.start(0, 0.2);
    srcMid.start(0, 2.4);
    srcShimmer.start(0, 4.1);
    leavesNodes.push(srcHigh, srcMid, srcShimmer);

    // 多周期非规律自然阵风调制（模拟呼和浩特大院里一阵一阵吹过白杨树的沙沙声！）
    const animateWind = () => {
      if (!leavesRunning || !ctx) return;
      const t = ctx.currentTime;
      // 叠加 3 条不同周期的正弦波，制造永不机械重复的真实自然阵风起伏
      const gust =
        0.50 +
        0.24 * Math.sin(t * 0.41) +
        0.16 * Math.sin(t * 0.19 + 1.4) +
        0.10 * Math.sin(t * 0.93 + 0.7);
      const clamped = Math.max(0.16, Math.min(1.0, gust));

      // 随四季微调白杨叶音色（盛夏清脆、深秋干爽沙沙、冬日静谧低沉）
      let highBase = 2650;
      let midBase = 760;
      let seasonScale = 1.0;
      if (currentSeason === 'autumn') {
        highBase = 3100;
        midBase = 880;
        seasonScale = 1.12;
      } else if (currentSeason === 'winter') {
        highBase = 1650;
        midBase = 520;
        seasonScale = 0.78;
      } else if (currentSeason === 'dusk') {
        highBase = 2350;
        midBase = 680;
        seasonScale = 0.94;
      }

      if (windBaseGainNode) {
        windBaseGainNode.gain.setTargetAtTime(clamped * 0.65 * seasonScale, t, 0.18);
      }
      if (leavesFilterHigh) {
        // 阵风来临时，树叶摩擦频率顺势抬高，沙沙声瞬间生动立体！
        leavesFilterHigh.frequency.setTargetAtTime(highBase + clamped * 950, t, 0.2);
      }
      if (leavesFilterMid) {
        leavesFilterMid.frequency.setTargetAtTime(midBase + clamped * 320, t, 0.25);
      }
      if (leavesPanner) {
        // 风从东边操场杨树林轻轻拂向西边平房院子，左右声道缓缓摇曳
        leavesPanner.pan.setTargetAtTime(Math.sin(t * 0.23) * 0.42, t, 0.3);
      }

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
    leavesNodes.forEach((src) => {
      try { src.stop(); } catch {}
    });
    leavesNodes = [];
  }

  /**
   * 乐曲高精度前瞻调度循环
   */
  function scheduleTick() {
    if (!isPlaying || !ctx) return;
    const track = TRACKS[trackIndex];
    const secPerBeat = 60 / track.bpm;
    const horizon = ctx.currentTime + 0.28;

    while (nextMelTime < horizon) {
      const [note, beats] = track.melody[melIdx];
      const dur = beats * secPerBeat;
      if (musicEnabled && note && note !== 'R') {
        // 略留极短换气间隙（94% 时值），让乐句呼吸自然
        playHarmonicaNote(noteToFreq(note), nextMelTime, dur * 0.94);
      }
      nextMelTime += dur;
      melIdx++;
      if (melIdx >= track.melody.length) {
        // 一曲终了：停顿 1.6 秒静听白杨树叶沙沙声，然后自动循环下一首怀旧口琴曲
        trackIndex = (trackIndex + 1) % TRACKS.length;
        melIdx = 0;
        chordIdx = 0;
        nextMelTime += 1.6;
        nextChordTime = nextMelTime;
        syncUI();
        break;
      }
    }

    while (nextChordTime < horizon) {
      const curTrack = TRACKS[trackIndex];
      const chordList = curTrack.chords;
      if (!chordList || !chordList.length) break;
      const [notes, beats] = chordList[chordIdx % chordList.length];
      const dur = beats * secPerBeat;
      if (musicEnabled) {
        playAccompChord(notes, nextChordTime, dur, curTrack.guitarStyle);
      }
      nextChordTime += dur;
      chordIdx++;
    }
  }

  function applyVolumes() {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (musicGain) {
      musicGain.gain.setTargetAtTime(musicEnabled ? musicVolume : 0.0001, t, 0.08);
    }
    if (leavesGain) {
      leavesGain.gain.setTargetAtTime(leavesEnabled ? leavesVolume : 0.0001, t, 0.12);
    }
  }

  function startPlayback() {
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    isPlaying = true;
    applyVolumes();
    startPoplarLeaves();

    melIdx = 0;
    chordIdx = 0;
    const startAt = audioCtx.currentTime + 0.08;
    nextMelTime = startAt;
    nextChordTime = startAt;

    clearInterval(schedulerTimer);
    schedulerTimer = setInterval(scheduleTick, 90);
    scheduleTick();
    syncUI();
  }

  function stopPlayback() {
    isPlaying = false;
    clearInterval(schedulerTimer);
    schedulerTimer = null;
    stopPoplarLeaves();
    if (ctx && ctx.state === 'running') {
      // 平滑淡出后暂停，彻底零噼啪杂音
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
      setTimeout(() => {
        if (!isPlaying && ctx && ctx.state === 'running') {
          ctx.suspend();
          masterGain.gain.setValueAtTime(0.9, ctx.currentTime);
        }
      }, 140);
    }
    syncUI();
  }

  function switchTrack(delta) {
    trackIndex = (trackIndex + delta + TRACKS.length) % TRACKS.length;
    melIdx = 0;
    chordIdx = 0;
    if (isPlaying && ctx) {
      const startAt = ctx.currentTime + 0.06;
      nextMelTime = startAt;
      nextChordTime = startAt;
    } else {
      startPlayback();
    }
    syncUI();
    if (showToast) showToast(`正在演奏：${TRACKS[trackIndex].title}`);
  }

  function setSeason(season) {
    currentSeason = season || 'summer';
  }

  function syncUI() {
    const tr = TRACKS[trackIndex];
    if (fabBtn) {
      fabBtn.classList.toggle('playing', isPlaying);
      fabBtn.title = isPlaying ? `正在演奏：${tr.title}` : '怀旧民谣吉他口琴与白杨树叶沙沙声';
    }
    if (fabLabel) {
      fabLabel.textContent = isPlaying ? '演奏' : '音乐';
    }
    if (btnPlayPause) {
      btnPlayPause.textContent = isPlaying ? '⏸ 暂停' : '▶ 播放';
    }
    if (trackTitleEl) trackTitleEl.textContent = tr.title;
    if (trackSubEl) trackSubEl.textContent = tr.subtitle;
    if (chkMusic) chkMusic.checked = musicEnabled;
    if (chkLeaves) chkLeaves.checked = leavesEnabled;
  }

  // 事件绑定
  if (fabBtn && panelEl) {
    fabBtn.onclick = (e) => {
      e.stopPropagation();
      const willOpen = !panelEl.classList.contains('open');
      panelEl.classList.toggle('open', willOpen);
      // 首次点击「怀旧口琴」按钮时，直接奏响《往事只能回味》口琴 + 白杨树叶沙沙声！
      if (!isPlaying && willOpen) {
        startPlayback();
        const curName = TRACKS[trackIndex].title.split(' · ')[0];
        if (showToast) showToast(`🎵 已开启《${curName}》民谣吉他口琴与白杨树叶沙沙声`);
      }
    };
  }
  if (closePanelBtn && panelEl) {
    closePanelBtn.onclick = () => panelEl.classList.remove('open');
  }
  document.addEventListener('click', (e) => {
    if (!panelEl || !panelEl.classList.contains('open')) return;
    if (panelEl.contains(e.target) || (fabBtn && fabBtn.contains(e.target))) return;
    panelEl.classList.remove('open');
  });

  if (btnPlayPause) {
    btnPlayPause.onclick = () => {
      if (isPlaying) {
        stopPlayback();
        if (showToast) showToast('已暂停怀旧口琴与风声');
      } else {
        startPlayback();
        if (showToast) showToast(`🎵 正在演奏：${TRACKS[trackIndex].title}`);
      }
    };
  }
  if (btnPrev) btnPrev.onclick = () => switchTrack(-1);
  if (btnNext) btnNext.onclick = () => switchTrack(1);

  if (chkMusic) {
    chkMusic.onchange = (e) => {
      musicEnabled = e.target.checked;
      applyVolumes();
    };
  }
  if (chkLeaves) {
    chkLeaves.onchange = (e) => {
      leavesEnabled = e.target.checked;
      applyVolumes();
    };
  }
  if (rngMusic) {
    rngMusic.value = String(Math.round(musicVolume * 100));
    rngMusic.oninput = (e) => {
      musicVolume = Number(e.target.value) / 100;
      if (musicVolume > 0.01 && !musicEnabled) {
        musicEnabled = true;
        if (chkMusic) chkMusic.checked = true;
      }
      applyVolumes();
    };
  }
  if (rngLeaves) {
    rngLeaves.value = String(Math.round(leavesVolume * 100));
    rngLeaves.oninput = (e) => {
      leavesVolume = Number(e.target.value) / 100;
      if (leavesVolume > 0.01 && !leavesEnabled) {
        leavesEnabled = true;
        if (chkLeaves) chkLeaves.checked = true;
      }
      applyVolumes();
    };
  }

  syncUI();

  return {
    startPlayback,
    stopPlayback,
    setSeason,
    isPlaying: () => isPlaying
  };
}
