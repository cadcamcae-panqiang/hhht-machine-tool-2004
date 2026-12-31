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
// 五首怀旧音乐盒曲谱（首曲为物理建模 6/8 拍无缝循环原声民谣吉他《白杨旧梦》）
// =========================================================================
const TRACKS = [
  {
    id: 'poplar_folk_guitar',
    title: '白杨旧梦 · 原声民谣吉他',
    subtitle: '6/8拍双木吉他指弹与扫弦 · 无缝循环纯音乐',
    bpm: 132, // 1拍 = 1个八分音符（每小节6拍 ≈ 2.73秒，经典温柔摇曳的6/8拍北方民谣慢板）
    seamlessLoop: true,
    melody: [
      // 【Intro 前奏 4 小节 = 24 拍】左节奏吉他指弹铺底，右主奏吉他清澈点出怀旧动机
      ['E4', 2, { inst: 'guitar_lead', vel: 0.78 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.72 }], ['C5', 2, { inst: 'guitar_lead', vel: 0.85 }], ['B4', 1, { inst: 'guitar_lead', vel: 0.76 }],
      ['G4', 3, { inst: 'guitar_lead', vel: 0.80 }], ['D4', 2, { inst: 'guitar_lead', vel: 0.72 }], ['E4', 1, { inst: 'guitar_lead', vel: 0.74 }],
      ['A4', 2, { inst: 'guitar_lead', vel: 0.82 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.75 }], ['E4', 2, { inst: 'guitar_lead', vel: 0.76 }], ['D4', 1, { inst: 'guitar_lead', vel: 0.70 }],
      ['C4', 3, { inst: 'guitar_lead', vel: 0.78 }], ['R', 2], ['G3', 1, { inst: 'guitar_lead', vel: 0.68 }],

      // 【Verse A1 主歌一段 8 小节 = 48 拍】温暖中音区娓娓道来，像夕阳下坐在红砖院门口听故事
      ['C4', 2, { inst: 'guitar_lead', vel: 0.82 }], ['E4', 1, { inst: 'guitar_lead', vel: 0.84 }], ['G4', 2, { inst: 'guitar_lead', vel: 0.90 }], ['E4', 1, { inst: 'guitar_lead', vel: 0.80 }],
      ['D4', 3, { inst: 'guitar_lead', vel: 0.82 }], ['G4', 2, { inst: 'guitar_lead', vel: 0.84 }], ['E4', 1, { inst: 'guitar_lead', vel: 0.78 }],
      ['E4', 2, { inst: 'guitar_lead', vel: 0.84 }], ['C4', 1, { inst: 'guitar_lead', vel: 0.78 }], ['A4', 2, { inst: 'guitar_lead', vel: 0.92 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.84 }],
      ['E4', 4, { inst: 'guitar_lead', vel: 0.84 }], ['D4', 1, { inst: 'guitar_lead', vel: 0.74 }], ['E4', 1, { inst: 'guitar_lead', vel: 0.78 }],
      ['F4', 2, { inst: 'guitar_lead', vel: 0.86 }], ['A4', 1, { inst: 'guitar_lead', vel: 0.88 }], ['C5', 2, { inst: 'guitar_lead', vel: 0.94 }], ['A4', 1, { inst: 'guitar_lead', vel: 0.84 }],
      ['G4', 3, { inst: 'guitar_lead', vel: 0.86 }], ['E4', 2, { inst: 'guitar_lead', vel: 0.80 }], ['C4', 1, { inst: 'guitar_lead', vel: 0.76 }],
      ['D4', 2, { inst: 'guitar_lead', vel: 0.82 }], ['E4', 1, { inst: 'guitar_lead', vel: 0.84 }], ['F4', 2, { inst: 'guitar_lead', vel: 0.88 }], ['E4', 1, { inst: 'guitar_lead', vel: 0.80 }],
      ['D4', 4, { inst: 'guitar_lead', vel: 0.84 }], ['R', 1], ['G4', 1, { inst: 'guitar_lead', vel: 0.80 }],

      // 【Verse A2 主歌二段 8 小节 = 48 拍】旋律略微上扬，加入柔美滑音感与轻箱鼓微拍
      ['E4', 2, { inst: 'guitar_lead', vel: 0.86 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.88 }], ['C5', 2, { inst: 'guitar_lead', vel: 0.95 }], ['B4', 1, { inst: 'guitar_lead', vel: 0.88 }],
      ['B4', 2, { inst: 'guitar_lead', vel: 0.88 }], ['A4', 1, { inst: 'guitar_lead', vel: 0.84 }], ['G4', 2, { inst: 'guitar_lead', vel: 0.86 }], ['D4', 1, { inst: 'guitar_lead', vel: 0.78 }],
      ['E4', 2, { inst: 'guitar_lead', vel: 0.86 }], ['A4', 1, { inst: 'guitar_lead', vel: 0.90 }], ['C5', 2, { inst: 'guitar_lead', vel: 0.96 }], ['A4', 1, { inst: 'guitar_lead', vel: 0.86 }],
      ['G4', 4, { inst: 'guitar_lead', vel: 0.88 }], ['E4', 1, { inst: 'guitar_lead', vel: 0.80 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.84 }],
      ['A4', 2, { inst: 'guitar_lead', vel: 0.92 }], ['C5', 1, { inst: 'guitar_lead', vel: 0.94 }], ['D5', 2, { inst: 'guitar_lead', vel: 0.98 }], ['C5', 1, { inst: 'guitar_lead', vel: 0.90 }],
      ['G4', 2, { inst: 'guitar_lead', vel: 0.88 }], ['A4', 1, { inst: 'guitar_lead', vel: 0.88 }], ['G4', 2, { inst: 'guitar_lead', vel: 0.86 }], ['E4', 1, { inst: 'guitar_lead', vel: 0.80 }],
      ['D4', 2, { inst: 'guitar_lead', vel: 0.84 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.88 }], ['A4', 2, { inst: 'guitar_lead', vel: 0.92 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.86 }],
      ['C5', 4, { inst: 'guitar_lead', vel: 0.94 }], ['R', 1], ['C5', 1, { inst: 'guitar_lead', vel: 0.90 }],

      // 【Chorus B 副歌 12 小节 = 72 拍】6/8 拍原声民谣扫弦 + 暖贝斯 + 轻箱鼓 + 暖大提琴！含 Fm6 催泪转折
      ['F5', 2, { inst: 'guitar_lead', vel: 1.00 }], ['E5', 1, { inst: 'guitar_lead', vel: 0.95 }], ['C5', 2, { inst: 'guitar_lead', vel: 0.94 }], ['A4', 1, { inst: 'guitar_lead', vel: 0.88 }],
      ['D5', 2, { inst: 'guitar_lead', vel: 0.96 }], ['C5', 1, { inst: 'guitar_lead', vel: 0.92 }], ['B4', 2, { inst: 'guitar_lead', vel: 0.90 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.84 }],
      ['E5', 2, { inst: 'guitar_lead', vel: 0.98 }], ['D5', 1, { inst: 'guitar_lead', vel: 0.94 }], ['B4', 2, { inst: 'guitar_lead', vel: 0.90 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.84 }],
      ['C5', 3, { inst: 'guitar_lead', vel: 0.96 }], ['A4', 2, { inst: 'guitar_lead', vel: 0.88 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.84 }],
      ['A4', 2, { inst: 'guitar_lead', vel: 0.92 }], ['C5', 1, { inst: 'guitar_lead', vel: 0.94 }], ['D5', 2, { inst: 'guitar_lead', vel: 0.98 }], ['C5', 1, { inst: 'guitar_lead', vel: 0.90 }],
      ['B4', 2, { inst: 'guitar_lead', vel: 0.92 }], ['A4', 1, { inst: 'guitar_lead', vel: 0.88 }], ['G4', 3, { inst: 'guitar_lead', vel: 0.90 }],
      ['E5', 3, { inst: 'guitar_lead', vel: 1.00 }], ['D5', 2, { inst: 'guitar_lead', vel: 0.94 }], ['C5', 1, { inst: 'guitar_lead', vel: 0.92 }],
      ['C5', 4, { inst: 'guitar_lead', vel: 0.94 }], ['B4', 1, { inst: 'guitar_lead', vel: 0.88 }], ['C5', 1, { inst: 'guitar_lead', vel: 0.92 }],
      // Fm6 降六级小和弦怀旧一击：Ab4 温柔深情，勾起满院旧时光
      ['D5', 2, { inst: 'guitar_lead', vel: 0.98 }], ['C5', 1, { inst: 'guitar_lead', vel: 0.92 }], ['A4', 2, { inst: 'guitar_lead', vel: 0.90 }], ['C5', 1, { inst: 'guitar_lead', vel: 0.92 }],
      ['C5', 2, { inst: 'guitar_lead', vel: 0.94 }], ['Ab4', 2, { inst: 'guitar_lead', vel: 0.96 }], ['G4', 2, { inst: 'guitar_lead', vel: 0.88 }],
      ['E4', 2, { inst: 'guitar_lead', vel: 0.88 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.90 }], ['C5', 2, { inst: 'guitar_lead', vel: 0.94 }], ['A4', 1, { inst: 'guitar_lead', vel: 0.88 }],
      ['G4', 3, { inst: 'guitar_lead', vel: 0.90 }], ['D5', 2, { inst: 'guitar_lead', vel: 0.92 }], ['B4', 1, { inst: 'guitar_lead', vel: 0.86 }],

      // 【Outro / Loop Bridge 4 小节 = 24 拍】撤鼓回归温柔指弹，自然衔接回第 1 小节 C 和弦实现无缝循环！
      ['A4', 2, { inst: 'guitar_lead', vel: 0.82 }], ['G4', 1, { inst: 'guitar_lead', vel: 0.78 }], ['F4', 2, { inst: 'guitar_lead', vel: 0.80 }], ['E4', 1, { inst: 'guitar_lead', vel: 0.76 }],
      ['D4', 3, { inst: 'guitar_lead', vel: 0.78 }], ['G4', 2, { inst: 'guitar_lead', vel: 0.80 }], ['F4', 1, { inst: 'guitar_lead', vel: 0.76 }],
      ['E4', 3, { inst: 'guitar_lead', vel: 0.80 }], ['C4', 3, { inst: 'guitar_lead', vel: 0.76 }],
      ['D4', 3, { inst: 'guitar_lead', vel: 0.76 }], ['G4', 2, { inst: 'guitar_lead', vel: 0.78 }], ['D4', 1, { inst: 'guitar_lead', vel: 0.72 }]
    ],
    chords: [
      // Intro 4 小节（6拍/小节，柔和 6/8 指弹）
      [['C3', 'G3', 'C4', 'E4', 'G4'], 6, 'folk68_soft'],
      [['B2', 'G3', 'B3', 'D4', 'G4'], 6, 'folk68_soft'],
      [['A2', 'E3', 'A3', 'C4', 'E4'], 6, 'folk68_soft'],
      [['C3', 'G3', 'C4', 'E4', 'G4'], 6, 'folk68_soft'],
      // Verse A1 8 小节（6/8 指弹 + 暖木贝斯）
      [['C3', 'G3', 'C4', 'E4', 'G4'], 6, 'folk68_pick'],
      [['B2', 'G3', 'B3', 'D4', 'G4'], 6, 'folk68_pick'],
      [['A2', 'E3', 'A3', 'C4', 'E4'], 6, 'folk68_pick'],
      [['E2', 'B2', 'E3', 'G3', 'B3'], 6, 'folk68_pick'],
      [['F2', 'C3', 'F3', 'A3', 'E4'], 6, 'folk68_pick'],
      [['E2', 'C3', 'G3', 'C4', 'E4'], 6, 'folk68_pick'],
      [['D2', 'A2', 'D3', 'F3', 'C4'], 6, 'folk68_pick'],
      [['G2', 'D3', 'G3', 'B3', 'D4'], 6, 'folk68_pick'],
      // Verse A2 8 小节（6/8 指弹 + 暖贝斯 + 轻柔木箱鼓）
      [['C3', 'G3', 'C4', 'E4', 'G4'], 6, 'folk68_groove'],
      [['B2', 'G3', 'B3', 'D4', 'G4'], 6, 'folk68_groove'],
      [['A2', 'E3', 'A3', 'C4', 'E4'], 6, 'folk68_groove'],
      [['E2', 'B2', 'E3', 'G3', 'B3'], 6, 'folk68_groove'],
      [['F2', 'C3', 'F3', 'A3', 'C4'], 6, 'folk68_groove'],
      [['E2', 'C3', 'G3', 'C4', 'E4'], 6, 'folk68_groove'],
      [['D2', 'A2', 'D3', 'F3', 'C4'], 6, 'folk68_groove'],
      [['G2', 'D3', 'G3', 'B3', 'F4'], 6, 'folk68_groove'],
      // Chorus B 12 小节（6/8 民谣原声扫弦 + 暖贝斯 + 箱鼓 + 暖大提琴垫音！）
      [['F2', 'C3', 'F3', 'A3', 'C4'], 6, 'folk68_strum'],
      [['G2', 'D3', 'G3', 'B3', 'D4'], 6, 'folk68_strum'],
      [['E2', 'B2', 'E3', 'G3', 'B3'], 6, 'folk68_strum'],
      [['A2', 'E3', 'A3', 'C4', 'E4'], 6, 'folk68_strum'],
      [['D2', 'A2', 'D3', 'F3', 'C4'], 6, 'folk68_strum'],
      [['G2', 'D3', 'G3', 'B3', 'D4'], 6, 'folk68_strum'],
      [['C3', 'G3', 'C4', 'E4', 'G4'], 6, 'folk68_strum'],
      [['C3', 'G3', 'Bb3', 'E4', 'G4'], 6, 'folk68_strum'],
      [['F2', 'C3', 'F3', 'A3', 'C4'], 6, 'folk68_strum'],
      [['F2', 'C3', 'F3', 'Ab3', 'D4'], 6, 'folk68_strum'],
      [['E2', 'C3', 'G3', 'C4', 'E4'], 6, 'folk68_strum'],
      [['G2', 'D3', 'G3', 'B3', 'F4'], 6, 'folk68_strum'],
      // Outro / Seamless Loop Bridge 4 小节（自然滑回 C 大调前奏，零突兀循环）
      [['F2', 'C3', 'F3', 'A3', 'E4'], 6, 'folk68_soft'],
      [['G2', 'D3', 'G3', 'B3', 'D4'], 6, 'folk68_soft'],
      [['C3', 'G3', 'C4', 'E4', 'G4'], 6, 'folk68_soft'],
      [['G2', 'D3', 'G3', 'C4', 'D4'], 6, 'folk68_soft']
    ]
  },
  {
    id: 'laoyuan_folk',
    title: '老院记事 · 民谣室内乐',
    subtitle: '指弹与扫弦吉他 · 复音口琴 · 轻箱鼓 · 暖弦乐',
    bpm: 84,
    melody: [
      // 【Intro 前奏 4 小节 = 16 拍】清澈高音吉他泛音独奏，清晨阳光洒进红砖小院
      ['B4', 1, { inst: 'bell', vel: 0.72 }], ['D5', 0.5, { inst: 'bell', vel: 0.76 }], ['G5', 1.5, { inst: 'bell', vel: 0.85 }], ['F#5', 1, { inst: 'bell', vel: 0.74 }],
      ['E5', 0.5, { inst: 'bell', vel: 0.75 }], ['D5', 1, { inst: 'bell', vel: 0.72 }], ['A4', 1.5, { inst: 'bell', vel: 0.70 }], ['B4', 1, { inst: 'bell', vel: 0.70 }],
      ['G4', 0.5, { inst: 'bell', vel: 0.68 }], ['B4', 0.5, { inst: 'bell', vel: 0.74 }], ['E5', 1.5, { inst: 'bell', vel: 0.84 }], ['D5', 0.5, { inst: 'bell', vel: 0.75 }], ['B4', 1, { inst: 'bell', vel: 0.72 }],
      ['A4', 2, { inst: 'bell', vel: 0.76 }], ['R', 1.5], ['D4', 0.5, { vel: 0.72 }],

      // 【Verse A1 主歌 8 小节 = 32 拍】复音口琴中音区轻声倾诉，灵动切分 + 温柔倚音
      ['G4', 0.75, { vel: 0.80 }], ['A4', 0.25, { vel: 0.78 }], ['B4', 1, { vel: 0.88, grace: 'A4' }], ['D5', 0.5, { vel: 0.90 }], ['B4', 1, { vel: 0.84 }], ['A4', 0.5, { vel: 0.78 }],
      ['A4', 1.5, { vel: 0.84 }], ['G4', 0.5, { vel: 0.78 }], ['F#4', 1, { vel: 0.80 }], ['D4', 1, { vel: 0.74 }],
      ['E4', 0.5, { vel: 0.76 }], ['G4', 0.5, { vel: 0.82 }], ['B4', 1.5, { vel: 0.90, grace: 'A4' }], ['A4', 0.5, { vel: 0.82 }], ['G4', 1, { vel: 0.80 }],
      ['F#4', 1.5, { vel: 0.82 }], ['A4', 0.5, { vel: 0.84 }], ['B4', 1.5, { vel: 0.86 }], ['R', 0.5],
      ['E4', 0.5, { vel: 0.78 }], ['G4', 0.5, { vel: 0.84 }], ['C5', 1.25, { vel: 0.92, grace: 'B4' }], ['B4', 0.25, { vel: 0.82 }], ['A4', 0.5, { vel: 0.82 }], ['G4', 1, { vel: 0.80 }],
      ['B4', 1.5, { vel: 0.88 }], ['D5', 0.5, { vel: 0.90 }], ['B4', 1.25, { vel: 0.84 }], ['G4', 0.75, { vel: 0.78 }],
      ['A4', 0.5, { vel: 0.80 }], ['C5', 1, { vel: 0.88 }], ['B4', 0.5, { vel: 0.84 }], ['A4', 1, { vel: 0.82 }], ['G4', 1, { vel: 0.78 }],
      ['A4', 2.5, { vel: 0.88, grace: 'G4' }], ['R', 1], ['D4', 0.5, { vel: 0.75 }],

      // 【Verse A2 主歌二段 8 小节 = 32 拍】木箱鼓轻拍进入，旋律跃动上扬、充满老厂大院生气
      ['G4', 0.5, { vel: 0.84 }], ['B4', 0.5, { vel: 0.88 }], ['D5', 1.25, { vel: 0.96, grace: 'C5' }], ['E5', 0.25, { vel: 0.92 }], ['D5', 0.5, { vel: 0.90 }], ['B4', 1, { vel: 0.86 }],
      ['A4', 0.75, { vel: 0.86 }], ['B4', 0.25, { vel: 0.86 }], ['A4', 1, { vel: 0.84 }], ['F#4', 1, { vel: 0.82 }], ['D4', 1, { vel: 0.78 }],
      ['G4', 0.5, { vel: 0.84 }], ['B4', 0.5, { vel: 0.88 }], ['E5', 1.5, { vel: 0.98, grace: 'D5' }], ['D5', 0.5, { vel: 0.90 }], ['B4', 1, { vel: 0.86 }],
      ['D5', 1, { vel: 0.92 }], ['B4', 0.5, { vel: 0.86 }], ['A4', 0.5, { vel: 0.84 }], ['F#4', 1.5, { vel: 0.82 }], ['R', 0.5],
      ['G4', 0.5, { vel: 0.86 }], ['C5', 0.5, { vel: 0.92 }], ['E5', 1, { vel: 0.98 }], ['D5', 0.5, { vel: 0.92 }], ['C5', 0.5, { vel: 0.88 }], ['B4', 1, { vel: 0.86 }],
      ['A4', 0.5, { vel: 0.86 }], ['B4', 0.5, { vel: 0.88 }], ['D5', 1.5, { vel: 0.94 }], ['C5', 0.5, { vel: 0.88 }], ['A4', 1, { vel: 0.84 }],
      ['G4', 2.5, { vel: 0.90 }], ['R', 1.5],
      ['R', 1.5], ['G4', 0.5, { vel: 0.86 }], ['A4', 0.5, { vel: 0.90 }], ['B4', 0.5, { vel: 0.94 }], ['D5', 1, { vel: 0.98 }],

      // 【Chorus B 副歌 12 小节 = 48 拍】全乐队民谣扫弦 + 暖弦乐 + 箱鼓！高音区深情绽放 + Cm6 催泪转折
      ['E5', 1.5, { vel: 1.04, grace: 'D5' }], ['G5', 0.5, { vel: 1.08 }], ['E5', 1, { vel: 1.00 }], ['D5', 0.5, { vel: 0.94 }], ['C5', 0.5, { vel: 0.92 }],
      ['D5', 1.25, { vel: 1.02 }], ['E5', 0.25, { vel: 0.98 }], ['D5', 0.5, { vel: 0.96 }], ['A4', 2, { vel: 0.92 }],
      ['B4', 0.5, { vel: 0.92 }], ['D5', 0.5, { vel: 0.98 }], ['F#5', 1.5, { vel: 1.06, grace: 'E5' }], ['E5', 0.5, { vel: 1.00 }], ['D5', 1, { vel: 0.96 }],
      ['B4', 1.5, { vel: 0.94 }], ['A4', 0.5, { vel: 0.88 }], ['G4', 1.5, { vel: 0.88 }], ['R', 0.5],
      ['A4', 0.5, { vel: 0.90 }], ['C5', 0.5, { vel: 0.96 }], ['E5', 1.5, { vel: 1.04, grace: 'D5' }], ['D5', 0.5, { vel: 0.96 }], ['C5', 1, { vel: 0.94 }],
      ['D5', 1, { vel: 1.00 }], ['E5', 0.5, { vel: 1.02 }], ['F#5', 0.5, { vel: 1.04 }], ['D5', 2, { vel: 0.98 }],
      ['G5', 1.5, { vel: 1.10, grace: 'F#5' }], ['F#5', 0.5, { vel: 1.02 }], ['E5', 1, { vel: 1.00 }], ['D5', 1, { vel: 0.96 }],
      ['D5', 2, { vel: 0.96 }], ['R', 0.5], ['B4', 0.5, { vel: 0.92 }], ['C5', 0.5, { vel: 0.96 }], ['D5', 0.5, { vel: 1.00 }],
      // Cm6 经典怀旧神来之笔：降三音 Eb5 温柔触动心弦！
      ['E5', 1.5, { vel: 1.06 }], ['G5', 0.5, { vel: 1.08 }], ['A5', 1, { vel: 1.10 }], ['G5', 1, { vel: 1.02 }],
      ['G5', 1, { vel: 1.02 }], ['Eb5', 1.5, { vel: 1.04, grace: 'D5' }], ['D5', 0.5, { vel: 0.94 }], ['C5', 1, { vel: 0.92 }],
      ['B4', 1, { vel: 0.92 }], ['D5', 1, { vel: 0.98 }], ['G5', 1.5, { vel: 1.04 }], ['D5', 0.5, { vel: 0.92 }],
      ['A4', 1, { vel: 0.90 }], ['B4', 0.5, { vel: 0.92 }], ['C5', 0.5, { vel: 0.94 }], ['A4', 2, { vel: 0.90 }],

      // 【Bridge 桥段 4 小节 = 16 拍】鼓点骤歇，动静反差，黄昏回望悠长深情
      ['B4', 2, { vel: 0.86, grace: 'A4' }], ['G4', 1, { vel: 0.80 }], ['E4', 1, { vel: 0.78 }],
      ['F#4', 1.5, { vel: 0.82 }], ['A4', 0.5, { vel: 0.84 }], ['B4', 2, { vel: 0.86 }],
      ['C5', 1.5, { vel: 0.88 }], ['D5', 0.5, { vel: 0.90 }], ['E5', 1.5, { vel: 0.92 }], ['C5', 0.5, { vel: 0.84 }],
      ['D5', 3, { vel: 0.90 }], ['R', 1],

      // 【Outro 尾声 4 小节 = 16 拍】口琴渐轻收束，最后两小节泛音散入白杨微风
      ['E5', 1, { vel: 0.80 }], ['D5', 0.5, { vel: 0.76 }], ['C5', 0.5, { vel: 0.74 }], ['B4', 2, { vel: 0.78 }],
      ['A4', 1.5, { vel: 0.74 }], ['G4', 0.5, { vel: 0.72 }], ['F#4', 2, { vel: 0.72 }],
      ['G4', 2, { vel: 0.74 }], ['D5', 1, { inst: 'bell', vel: 0.70 }], ['G5', 1, { inst: 'bell', vel: 0.74 }],
      ['B5', 2, { inst: 'bell', vel: 0.65 }], ['R', 2]
    ],
    chords: [
      // Intro 4 小节
      [['G2', 'D3', 'G3', 'B3', 'D4'], 4, 'intro'],
      [['F#2', 'D3', 'A3', 'D4', 'F#4'], 4, 'intro'],
      [['E2', 'B2', 'G3', 'B3', 'D4'], 4, 'intro'],
      [['D2', 'A2', 'D3', 'G3', 'A3'], 4, 'intro'],
      // Verse A1 8 小节（指弹 + 暖木贝斯）
      [['G2', 'D3', 'G3', 'B3', 'D4'], 4, 'verse'],
      [['F#2', 'D3', 'A3', 'D4', 'F#4'], 4, 'verse'],
      [['E2', 'B2', 'G3', 'B3', 'D4'], 4, 'verse'],
      [['B2', 'F#3', 'A3', 'D4', 'F#4'], 4, 'verse'],
      [['C3', 'G3', 'C4', 'E4', 'G4'], 4, 'verse'],
      [['B2', 'G3', 'B3', 'D4', 'G4'], 4, 'verse'],
      [['A2', 'E3', 'G3', 'C4', 'E4'], 4, 'verse'],
      [['D2', 'A2', 'D3', 'F#3', 'C4'], 4, 'verse'],
      // Verse A2 8 小节（加入轻箱鼓律动）
      [['G2', 'D3', 'G3', 'B3', 'D4'], 4, 'verse_groove'],
      [['F#2', 'D3', 'A3', 'D4', 'F#4'], 4, 'verse_groove'],
      [['E2', 'B2', 'G3', 'B3', 'D4'], 4, 'verse_groove'],
      [['B2', 'F#3', 'A3', 'D4', 'F#4'], 4, 'verse_groove'],
      [['C3', 'G3', 'C4', 'E4', 'G4'], 4, 'verse_groove'],
      [['D2', 'A2', 'D3', 'F#3', 'A3'], 4, 'verse_groove'],
      [['G2', 'D3', 'G3', 'B3', 'D4'], 4, 'verse_groove'],
      [['G2', 'D3', 'F3', 'B3', 'D4'], 4, 'verse_groove'],
      // Chorus B 12 小节（全乐队扫弦 + 暖弦乐 + 箱鼓高潮！）
      [['C3', 'G3', 'C4', 'E4', 'G4'], 4, 'chorus'],
      [['D2', 'A2', 'D3', 'F#3', 'A3'], 4, 'chorus'],
      [['B2', 'F#3', 'A3', 'D4', 'F#4'], 4, 'chorus'],
      [['E2', 'B2', 'G3', 'B3', 'D4'], 4, 'chorus'],
      [['A2', 'E3', 'G3', 'C4', 'E4'], 4, 'chorus'],
      [['D2', 'A2', 'D3', 'F#3', 'C4'], 4, 'chorus'],
      [['G2', 'D3', 'G3', 'B3', 'D4'], 4, 'chorus'],
      [['G2', 'D3', 'F3', 'B3', 'D4'], 4, 'chorus'],
      [['C3', 'G3', 'C4', 'E4', 'G4'], 4, 'chorus'],
      [['C3', 'G3', 'A3', 'Eb4', 'G4'], 4, 'chorus'],
      [['B2', 'G3', 'B3', 'D4', 'G4'], 4, 'chorus'],
      [['D2', 'A2', 'D3', 'F#3', 'C4'], 4, 'chorus'],
      // Bridge 4 小节（撤鼓留弦乐与清澈指弹，强动静对比）
      [['E2', 'B2', 'G3', 'B3', 'D4'], 4, 'bridge'],
      [['B2', 'F#3', 'A3', 'D4', 'F#4'], 4, 'bridge'],
      [['C3', 'G3', 'C4', 'E4', 'G4'], 4, 'bridge'],
      [['D2', 'A2', 'D3', 'G3', 'A3'], 4, 'bridge'],
      // Outro 4 小节（温暖慢琶音散入风声）
      [['C3', 'G3', 'B3', 'E4'], 4, 'outro'],
      [['D2', 'A2', 'D3', 'F#3', 'C4'], 4, 'outro'],
      [['G2', 'D3', 'G3', 'B3', 'D4'], 4, 'outro'],
      [['G2', 'D3', 'G3', 'B3', 'G4'], 4, 'outro']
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
  let guitarBus = null;
  let leavesGain = null;
  let reverbNode = null;
  let noiseBuf = null;
  const ksBufferCache = new Map();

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

    // 专属木吉他云杉共鸣箱 EQ 总线（115Hz 木箱低腔 + 245Hz 暖体 + 2.9kHz 钢弦柔泽 + 6.2kHz 去电子毛刺）
    const gBodyLow = ctx.createBiquadFilter();
    gBodyLow.type = 'peaking';
    gBodyLow.frequency.value = 118;
    gBodyLow.Q.value = 1.4;
    gBodyLow.gain.value = 3.6;

    const gBodyWarm = ctx.createBiquadFilter();
    gBodyWarm.type = 'peaking';
    gBodyWarm.frequency.value = 248;
    gBodyWarm.Q.value = 1.6;
    gBodyWarm.gain.value = 2.4;

    const gStringAir = ctx.createBiquadFilter();
    gStringAir.type = 'peaking';
    gStringAir.frequency.value = 2850;
    gStringAir.Q.value = 1.1;
    gStringAir.gain.value = 1.8;

    const gHiCut = ctx.createBiquadFilter();
    gHiCut.type = 'lowpass';
    gHiCut.frequency.value = 6000;
    gHiCut.Q.value = 0.7;

    guitarBus = gBodyLow;
    gBodyLow.connect(gBodyWarm);
    gBodyWarm.connect(gStringAir);
    gStringAir.connect(gHiCut);
    gHiCut.connect(musicGain);

    leavesGain = ctx.createGain();
    leavesGain.gain.value = leavesEnabled ? leavesVolume : 0;
    leavesGain.connect(masterGain);

    noiseBuf = createPinkNoiseBuffer(ctx, 7);
    return ctx;
  }

  /**
   * 播放一个「24孔复古复音口琴」单音（支持力度动态 vel 与装饰倚音滑入 graceFreq）
   */
  function playHarmonicaNote(freq, startTime, duration, vel = 0.9, graceFreq = 0) {
    if (!ctx || !freq || duration <= 0.04) return;
    const now = startTime;
    const end = now + duration;

    const noteGain = ctx.createGain();
    // 复音口琴柔和起吹与气息收尾包络
    const atk = Math.min(0.095, duration * 0.22);
    const rel = Math.min(0.18, duration * 0.28);
    const peak = 0.22 * Math.max(0.45, Math.min(1.2, vel));

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(peak, now + atk);
    noteGain.gain.setValueAtTime(peak * 0.88, Math.max(now + atk + 0.01, end - rel));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, end + 0.04);

    // 口腔与铜簧共鸣腔滤波（力度越大音色略明亮，副歌更有穿透力）
    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.setValueAtTime(Math.min(2050, Math.max(760, freq * (1.85 + vel * 0.18))), now);
    formant.Q.value = 1.35;

    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.setValueAtTime(1950 + vel * 550, now);
    warmth.Q.value = 0.7;

    warmth.connect(noteGain);
    formant.connect(noteGain);
    noteGain.connect(musicGain);

    // 双簧片振荡器（相差 +7.8 cents，形成标志性复音口琴温柔颤音！）
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const oscSub = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    oscSub.type = 'triangle';

    // 倚音自然滑入或极轻起音微弯（极大增强真人吹奏的灵动感）
    const startF = graceFreq && graceFreq > 0 ? graceFreq : freq * 0.994;
    const glideT = graceFreq && graceFreq > 0 ? Math.min(0.085, duration * 0.22) : 0.055;
    osc1.frequency.setValueAtTime(startF, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + glideT);
    osc2.frequency.setValueAtTime(startF, now);
    osc2.frequency.exponentialRampToValueAtTime(freq, now + glideT);
    osc2.detune.setValueAtTime(7.8, now);
    oscSub.frequency.setValueAtTime(startF, now);
    oscSub.frequency.exponentialRampToValueAtTime(freq, now + glideT);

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
   * 播放晶莹温暖的「木吉他高音自然泛音 / 钢片琴」单音（前奏与尾声独奏点缀）
   */
  function playBellHarmonicNote(freq, startTime, duration, vel = 0.75) {
    if (!ctx || !freq) return;
    const t = startTime;
    const ring = Math.max(1.2, duration * 1.6);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, t);
    osc2.frequency.setValueAtTime(freq * 2, t);

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, t);
    g1.gain.linearRampToValueAtTime(0.16 * vel, t + 0.01);
    g1.gain.exponentialRampToValueAtTime(0.0001, t + ring);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.linearRampToValueAtTime(0.045 * vel, t + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + ring * 0.45);

    osc1.connect(g1); g1.connect(musicGain);
    osc2.connect(g2); g2.connect(musicGain);
    osc1.start(t); osc2.start(t);
    osc1.stop(t + ring + 0.05); osc2.stop(t + ring * 0.5 + 0.05);
  }

  /**
   * Karplus-Strong 真实物理建模原声钢弦木吉他拨弦采样（缓存复用，彻底摆脱电子振荡器生硬感！）
   */
  function getKarplusGuitarBuffer(freq, bright = 0.56) {
    if (!ctx || !freq) return null;
    const key = `${Math.round(freq * 10)}_${Math.round(bright * 10)}`;
    if (ksBufferCache.has(key)) return ksBufferCache.get(key);

    const sr = ctx.sampleRate;
    const durSec = freq < 160 ? 3.2 : (freq < 330 ? 2.6 : 2.1);
    const total = Math.floor(sr * durSec);
    const buf = ctx.createBuffer(1, total, sr);
    const out = buf.getChannelData(0);

    // 精确分数周期长度（消除高音音准漂移）
    const exactPeriod = sr / freq;
    const N = Math.max(16, Math.floor(exactPeriod));
    const frac = exactPeriod - N;

    // 1) 拨片/指腹拨弦激励：柔和粉红噪声 + 拨弦位置梳状滤波（模拟离琴桥 ~1/5 处拨响）
    const ring = new Float32Array(N + 2);
    let lp = 0;
    let sum = 0;
    const pickPos = Math.max(2, Math.floor(N * 0.21));
    const rawNoise = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const w = Math.random() * 2 - 1;
      lp = lp * (0.62 - bright * 0.22) + w * (0.38 + bright * 0.22);
      rawNoise[i] = lp;
    }
    for (let i = 0; i < N; i++) {
      const v = rawNoise[i] - 0.65 * rawNoise[(i + N - pickPos) % N];
      ring[i] = v;
      sum += v;
    }
    const dc = sum / N;
    for (let i = 0; i < N; i++) ring[i] -= dc;

    // 2) Karplus-Strong 物理弦振动与琴桥阻尼递推
    const damping = freq < 180 ? 0.9968 : (freq < 400 ? 0.9958 : 0.9942);
    const blend = 0.42 + bright * 0.16; // 越大高频保留越久
    let ptr = 0;
    let prevOut = 0;
    let maxAmp = 0.0001;
    const attackSamples = Math.min(Math.floor(sr * 0.0035), total);

    for (let i = 0; i < total; i++) {
      const cur = ring[ptr];
      const next = ring[(ptr + 1) % N];
      // 分数延迟线性插值保证精准音高
      const interp = cur * (1 - frac) + next * frac;
      const filtered = damping * (blend * interp + (1 - blend) * prevOut);
      prevOut = interp;
      ring[ptr] = filtered;
      ptr = (ptr + 1) % N;

      // 极短 3.5ms 柔起音 + 尾端 40ms 淡出防咔哒
      let env = 1;
      if (i < attackSamples) env = i / attackSamples;
      else if (i > total - 1800) env = Math.max(0, (total - i) / 1800);
      const s = interp * env;
      out[i] = s;
      const a = Math.abs(s);
      if (a > maxAmp) maxAmp = a;
    }

    // 归一化幅度，确保不同音区音量均匀自然
    const norm = 0.86 / maxAmp;
    for (let i = 0; i < total; i++) out[i] *= norm;

    ksBufferCache.set(key, buf);
    return buf;
  }

  /**
   * 播放真实物理建模原声木吉他拨弦（支持左右声场摆位，区分节奏吉他与主奏吉他！）
   */
  function pluckGuitarString(freq, startTime, sustain, gainPeak = 0.14, bright = 1850, panVal = -0.22) {
    if (!ctx || !freq) return;
    const brightNorm = Math.max(0.2, Math.min(0.9, (bright - 1000) / 1600));
    const buf = getKarplusGuitarBuffer(freq, brightNorm);
    if (!buf) return;

    const t = startTime;
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const env = ctx.createGain();
    const playDur = Math.min(buf.duration, Math.max(0.45, sustain));
    env.gain.setValueAtTime(gainPeak, t);
    env.gain.setValueAtTime(gainPeak * 0.92, t + playDur * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, t + playDur + 0.14);

    src.connect(env);
    const dest = guitarBus || musicGain;
    if (ctx.createStereoPanner) {
      const pan = ctx.createStereoPanner();
      pan.pan.value = panVal;
      env.connect(pan);
      pan.connect(dest);
    } else {
      env.connect(dest);
    }
    src.start(t);
    src.stop(t + playDur + 0.18);
  }

  /**
   * 6/8 拍原声民谣木吉他扫弦与轻柔 6/8 箱鼓（专为《白杨旧梦》定制！）
   */
  function playFolk68StrumBar(notes, startTime, duration) {
    if (!ctx || !notes || !notes.length) return;
    const eighth = duration / 6;
    // 经典温柔 6/8 拍民谣扫弦：1(强下) · 3(轻上) · 4(次强下) · 5(轻下) · 6(轻上)
    const pattern = [
      { off: 0, dir: 'down', vol: 0.115, bright: 2050 },
      { off: 2, dir: 'up',   vol: 0.056, bright: 2250 },
      { off: 3, dir: 'down', vol: 0.092, bright: 1950 },
      { off: 4, dir: 'down', vol: 0.060, bright: 1850 },
      { off: 5, dir: 'up',   vol: 0.052, bright: 2200 }
    ];
    pattern.forEach((st) => {
      const baseT = startTime + st.off * eighth;
      const ordered = st.dir === 'down' ? notes : [...notes].slice(1).reverse();
      const spread = st.dir === 'down' ? 0.022 : 0.016;
      ordered.forEach((n, idx) => {
        const f = noteToFreq(n);
        if (!f) return;
        pluckGuitarString(f, baseT + idx * spread, 1.35, st.vol * (idx === 0 ? 1.15 : 0.88), st.bright, -0.24);
      });
    });
  }

  function playCajon68Bar(startTime, duration, full = false) {
    if (!ctx) return;
    const eighth = duration / 6;
    const hitKick = (t, vol) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(98, t);
      osc.frequency.exponentialRampToValueAtTime(45, t + 0.14);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      osc.connect(g); g.connect(musicGain);
      osc.start(t); osc.stop(t + 0.23);
    };
    const hitBrush = (t, vol) => {
      if (!noiseBuf) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1750;
      bp.Q.value = 1.4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      src.connect(bp); bp.connect(g); g.connect(musicGain);
      src.start(t, Math.random() * 4, 0.12);
    };
    hitKick(startTime, full ? 0.15 : 0.10);
    hitBrush(startTime + eighth * 3, full ? 0.068 : 0.042);
    if (full) {
      hitKick(startTime + eighth * 2, 0.065);
      hitKick(startTime + eighth * 5, 0.072);
    }
  }

  /**
   * 温暖圆润的木贝斯 / 低音提琴托底（大幅增强层次感与推进感）
   */
  function playWarmBass(note, startTime, duration, peak = 0.17) {
    const f = noteToFreq(note);
    if (!ctx || !f) return;
    // 确保落入醇厚低音区（55Hz ~ 145Hz）
    const bassF = f > 150 ? f * 0.5 : f;
    const t = startTime;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(bassF, t);

    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(bassF, t);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(340, t);
    lp.frequency.exponentialRampToValueAtTime(160, t + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak, t + 0.028);
    env.gain.setValueAtTime(peak * 0.72, t + duration * 0.55);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc.connect(lp); sub.connect(lp);
    lp.connect(env); env.connect(musicGain);
    osc.start(t); sub.start(t);
    osc.stop(t + duration + 0.05); sub.stop(t + duration + 0.05);
  }

  /**
   * 丝绸般温暖的大提琴/中提琴和声垫音（仅在副歌与桥段缓缓浮起，瞬间拉满老电影怀旧感）
   */
  function playWarmStringPad(notes, startTime, duration, peak = 0.038) {
    if (!ctx || !notes || !notes.length) return;
    const padNotes = notes.slice(1, 4);
    const t = startTime;
    const atk = Math.min(0.75, duration * 0.32);
    const rel = Math.min(0.95, duration * 0.36);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1050, t);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak, t + atk);
    env.gain.setValueAtTime(peak * 0.88, Math.max(t + atk + 0.05, t + duration - rel));
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration + 0.25);

    lp.connect(env);
    env.connect(musicGain);

    padNotes.forEach((n, idx) => {
      const f = noteToFreq(n);
      if (!f) return;
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      o1.type = 'sawtooth';
      o2.type = 'triangle';
      o1.frequency.setValueAtTime(f, t);
      o2.frequency.setValueAtTime(f, t);
      o1.detune.setValueAtTime(idx % 2 === 0 ? -4.5 : 4.5, t);
      o2.detune.setValueAtTime(idx % 2 === 0 ? 3.5 : -3.5, t);
      const g = ctx.createGain();
      g.gain.value = 0.36;
      o1.connect(g); o2.connect(g); g.connect(lp);
      o1.start(t); o2.start(t);
      o1.stop(t + duration + 0.3); o2.stop(t + duration + 0.3);
    });
  }

  /**
   * 轻柔民谣木箱鼓（Cajon）& 拍琴箱节奏引擎（告别呆板无律动！）
   */
  function playCajonBar(startTime, duration, intensity = 'light') {
    if (!ctx) return;
    const beat = duration / 4;

    const hitKick = (t, vol) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(102, t);
      osc.frequency.exponentialRampToValueAtTime(46, t + 0.13);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
      osc.connect(g); g.connect(musicGain);
      osc.start(t); osc.stop(t + 0.22);
    };

    const hitRim = (t, vol) => {
      if (!noiseBuf) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1850;
      bp.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
      src.connect(bp); bp.connect(g);
      if (ctx.createStereoPanner) {
        const pan = ctx.createStereoPanner();
        pan.pan.value = 0.16;
        g.connect(pan); pan.connect(musicGain);
      } else {
        g.connect(musicGain);
      }
      src.start(t, Math.random() * 4, 0.12);
    };

    const hitShaker = (t, vol) => {
      if (!noiseBuf) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 5200;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);
      src.connect(hp); hp.connect(g); g.connect(musicGain);
      src.start(t, Math.random() * 4, 0.08);
    };

    if (intensity === 'light') {
      // 主歌轻律动：第 1 拍暖箱鼓 + 第 2、4 拍轻敲琴箱 + 切分轻底鼓
      hitKick(startTime, 0.11);
      hitRim(startTime + beat * 1, 0.045);
      hitKick(startTime + beat * 2.5, 0.08);
      hitRim(startTime + beat * 3, 0.05);
    } else {
      // 副歌饱满民谣律动：带切分的箱鼓 + 轻柔八分沙锤摇曳
      hitKick(startTime, 0.16);
      hitRim(startTime + beat * 1, 0.072);
      hitKick(startTime + beat * 2.5, 0.13);
      hitRim(startTime + beat * 3, 0.078);
      for (let i = 0; i < 8; i++) {
        hitShaker(startTime + beat * (i * 0.5), i % 2 === 0 ? 0.022 : 0.014);
      }
    }
  }

  /**
   * 真实民谣木吉他扫弦（下扫由低弦到高弦错开 20ms，上扫由高弦到低弦错开 16ms！）
   */
  function playFolkStrumBar(notes, startTime, duration) {
    if (!ctx || !notes || !notes.length) return;
    const beat = duration / 4;
    // 经典民谣抒情扫弦节奏型：下(0) · 下(1) 上(1.5) · 上(2.5) 下(3) 上(3.5)
    const strums = [
      { off: 0.0, dir: 'down', vol: 0.088, bright: 2100 },
      { off: 1.0, dir: 'down', vol: 0.068, bright: 1850 },
      { off: 1.5, dir: 'up',   vol: 0.052, bright: 2300 },
      { off: 2.5, dir: 'up',   vol: 0.058, bright: 2250 },
      { off: 3.0, dir: 'down', vol: 0.076, bright: 1950 },
      { off: 3.5, dir: 'up',   vol: 0.050, bright: 2200 }
    ];
    strums.forEach((st) => {
      const baseT = startTime + st.off * beat;
      const ordered = st.dir === 'down' ? notes : [...notes].slice(1).reverse();
      const spread = st.dir === 'down' ? 0.020 : 0.015;
      ordered.forEach((n, idx) => {
        const f = noteToFreq(n);
        if (!f) return;
        pluckGuitarString(f, baseT + idx * spread, 0.85, st.vol * (idx === 0 ? 1.12 : 0.92), st.bright);
      });
    });
  }

  /**
   * 按段落风格调度整小节多轨伴奏（吉他指弹/扫弦 + 暖贝斯 + 木箱鼓 + 暖弦乐）
   */
  function playAccompChord(notes, startTime, duration, style = '') {
    if (!ctx || !notes || !notes.length) return;

    // 6/8 拍原声民谣吉他体系（《白杨旧梦》专属：柔和指弹 / 流动指弹 / 轻箱鼓指弹 / 深情扫弦）
    if (style === 'folk68_soft' || style === 'folk68_pick' || style === 'folk68_groove') {
      const eighth = duration / 6;
      const n = notes.length;
      // 经典 6/8 拍民谣摇篮指弹：根音(1) → 中低(2) → 高音(3) → 顶弦(4) → 高音(5) → 中低(6)
      const order = [0, 1, Math.min(2, n - 1), Math.min(4, n - 1), Math.min(3, n - 1), Math.min(2, n - 1)];
      const dyn = [1.18, 0.72, 0.80, 0.94, 0.76, 0.70];
      order.forEach((idxInChord, stepIdx) => {
        const f = noteToFreq(notes[idxInChord]);
        if (!f) return;
        const humanOffset = stepIdx % 2 === 1 ? 0.005 : 0;
        const sus = stepIdx === 0 ? Math.min(duration * 0.96, 2.7) : 1.75;
        pluckGuitarString(f, startTime + stepIdx * eighth + humanOffset, sus, 0.108 * dyn[stepIdx], 1900, -0.24);
      });
      if (style === 'folk68_pick' || style === 'folk68_groove') {
        playWarmBass(notes[0], startTime, eighth * 3.1, 0.14);
        playWarmBass(notes[0], startTime + eighth * 3, eighth * 2.8, 0.095);
      }
      if (style === 'folk68_groove') {
        playCajon68Bar(startTime, duration, false);
      }
      return;
    }

    if (style === 'folk68_strum') {
      const eighth = duration / 6;
      playFolk68StrumBar(notes, startTime, duration);
      playWarmBass(notes[0], startTime, eighth * 3.1, 0.17);
      playWarmBass(notes[0], startTime + eighth * 3, eighth * 2.8, 0.13);
      playCajon68Bar(startTime, duration, true);
      playWarmStringPad(notes, startTime, duration, 0.036);
      return;
    }

    if (style === 'intro' || style === 'outro' || style === 'bridge') {
      // 清澈空灵指弹分解 + 暖弦乐（桥段）
      const order = style === 'outro'
        ? [0, 1, 2, Math.min(3, notes.length - 1), notes.length - 1]
        : [0, 1, 2, Math.min(3, notes.length - 1), 2, 1, Math.min(4, notes.length - 1), 2];
      const step = duration / order.length;
      order.forEach((i, k) => {
        const f = noteToFreq(notes[i]);
        if (!f) return;
        pluckGuitarString(f, startTime + k * step, 1.85, k === 0 ? 0.11 : 0.072, 1950);
      });
      if (style === 'bridge') {
        playWarmBass(notes[0], startTime, duration * 0.96, 0.14);
        playWarmStringPad(notes, startTime, duration, 0.042);
      }
      return;
    }

    if (style === 'verse' || style === 'verse_groove') {
      // 主歌带切分呼吸感与低音交替行走的民谣指弹 + 暖木贝斯（A2 加轻箱鼓）
      const n = notes.length;
      const pick = [
        { off: 0.0, idx: 0, vol: 0.115 },
        { off: 0.5, idx: Math.min(2, n - 1), vol: 0.072 },
        { off: 1.0, idx: Math.min(3, n - 1), vol: 0.082 },
        { off: 1.5, idx: Math.min(1, n - 1), vol: 0.068 },
        { off: 2.0, idx: Math.min(4, n - 1), vol: 0.085 },
        { off: 2.5, idx: Math.min(2, n - 1), vol: 0.072 },
        { off: 3.0, idx: Math.min(1, n - 1), vol: 0.076 },
        { off: 3.5, idx: Math.min(3, n - 1), vol: 0.070 }
      ];
      const beat = duration / 4;
      pick.forEach((p) => {
        const f = noteToFreq(notes[p.idx]);
        if (!f) return;
        pluckGuitarString(f, startTime + p.off * beat, 1.45, p.vol, 1900);
      });
      // 第 1 拍主根音 + 第 3.5 拍切分低音，律动立刻立起来！
      playWarmBass(notes[0], startTime, beat * 2.4, 0.15);
      playWarmBass(notes[Math.min(1, n - 1)], startTime + beat * 2.5, beat * 1.45, 0.11);
      if (style === 'verse_groove') {
        playCajonBar(startTime, duration, 'light');
      }
      return;
    }

    if (style === 'chorus') {
      // 副歌全乐队绽放：民谣扫弦 + 行走暖贝斯 + 饱满箱鼓 + 暖弦乐长音铺底！
      const beat = duration / 4;
      playFolkStrumBar(notes, startTime, duration);
      playWarmBass(notes[0], startTime, beat * 2.4, 0.18);
      playWarmBass(notes[0], startTime + beat * 2.5, beat * 1.45, 0.14);
      playCajonBar(startTime, duration, 'full');
      playWarmStringPad(notes, startTime, duration, 0.044);
      return;
    }

    // 其余三首经典怀旧口琴曲：温和木吉他分解 + 轻暖贝斯托底
    const step = Math.min(0.45, duration / Math.max(3, notes.length + 1));
    const pattern = notes.length >= 3 ? [notes[0], notes[1], notes[2], notes[1]] : notes;
    pattern.forEach((n, idx) => {
      const f = noteToFreq(n);
      if (!f) return;
      const t = startTime + idx * step;
      if (t >= startTime + duration) return;
      const dur = Math.min(duration - idx * step + 0.45, 1.75);
      pluckGuitarString(f, t, dur, idx === 0 ? 0.095 : 0.064, 1350);
    });
    playWarmBass(notes[0], startTime, duration * 0.88, 0.11);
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
      const [note, beats, opt] = track.melody[melIdx];
      const dur = beats * secPerBeat;
      if (musicEnabled && note && note !== 'R') {
        const freq = noteToFreq(note);
        const vel = (opt && opt.vel) || 0.9;
        if (opt && opt.inst === 'guitar_lead') {
          // 右微偏(+0.20)清澈主奏原声木吉他，与左微偏节奏吉他自然对话！
          pluckGuitarString(freq, nextMelTime, Math.max(1.25, dur * 1.45), 0.21 * vel, 2280, 0.20);
        } else if (opt && opt.inst === 'bell') {
          playBellHarmonicNote(freq, nextMelTime, dur, vel);
        } else {
          const graceFreq = opt && opt.grace ? noteToFreq(opt.grace) : 0;
          // 略留极短换气间隙（94% 时值），让乐句呼吸自然
          playHarmonicaNote(freq, nextMelTime, dur * 0.94, vel, graceFreq);
        }
      }
      nextMelTime += dur;
      melIdx++;
      if (melIdx >= track.melody.length) {
        if (track.seamlessLoop) {
          // 原声民谣吉他无缝单曲循环：零停顿丝滑接回第 1 小节前奏！
          melIdx = 0;
          chordIdx = 0;
          nextChordTime = nextMelTime;
        } else {
          // 其余怀旧口琴曲：停顿 1.6 秒静听白杨树叶沙沙声，然后自动循环下一首
          trackIndex = (trackIndex + 1) % TRACKS.length;
          melIdx = 0;
          chordIdx = 0;
          nextMelTime += 1.6;
          nextChordTime = nextMelTime;
          syncUI();
        }
        break;
      }
    }

    while (nextChordTime < horizon) {
      const curTrack = TRACKS[trackIndex];
      const chordList = curTrack.chords;
      if (!chordList || !chordList.length) break;
      const [notes, beats, barStyle] = chordList[chordIdx % chordList.length];
      const dur = beats * secPerBeat;
      if (musicEnabled) {
        playAccompChord(notes, nextChordTime, dur, barStyle || curTrack.guitarStyle || '');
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
