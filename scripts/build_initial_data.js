const fs = require('fs');
const path = require('path');

// 用户实测校准：大院东西围墙净宽（u: 0.082 ~ 0.965, 跨度 0.883）= 500 米
// 因此整张 860x856 卫星图对应世界尺寸约 566 米 x 566 米
const WORLD = 566;
const buildings = [];
const props = [];
let bSeq = 1;

function addBoxByUV(opts) {
  const u = (opts.u1 + opts.u2) / 2;
  const v = (opts.v1 + opts.v2) / 2;
  const w = Math.max(4, +(Math.abs(opts.u2 - opts.u1) * WORLD).toFixed(1));
  const d = Math.max(4, +(Math.abs(opts.v2 - opts.v1) * WORLD).toFixed(1));
  buildings.push({
    id: opts.id || `b_${bSeq++}`,
    name: opts.name,
    zone: opts.zone,
    type: opts.type,
    u: +u.toFixed(4),
    v: +v.toFixed(4),
    w,
    d,
    floors: opts.floors || 1,
    height: opts.height || (opts.floors ? opts.floors * 3.0 + 1.1 : 4.0),
    rot: opts.rot || 0,
    wallColor: opts.wallColor || '#e2d5bf',
    roofColor: opts.roofColor || '#7d8c8e',
    signText: opts.signText || '',
    pinLabel: opts.pinLabel || '',
    showPin: !!opts.showPin,
    ...(opts.layout ? { layout: opts.layout } : {}),
    memory: opts.memory || null
  });
}

// =========================================================================
// 1. 北半区 · 西北老平房家属院（2004 卫星图完整复原 + 2009 实拍拆迁前夕记忆）
// =========================================================================
function addBungalowColumn(colName, u1, u2, vStart, vEnd, count, zoneLabel, startIdx = 1, customOpts = {}) {
  const step = (vEnd - vStart) / count;
  const roofPalette = customOpts.roofPalette || ['#9c6e58', '#8d6552', '#a67760', '#7e6357', '#946a55'];
  const wallPalette = customOpts.wallPalette || ['#c9866b', '#d49a7c', '#c37f64', '#d8b79b'];
  for (let i = 0; i < count; i++) {
    const v1 = vStart + i * step + 0.0025;
    const v2 = v1 + step * 0.56;
    const idx = startIdx + i;

    let mem = null;
    if (colName === '9排' && i === 9) {
      mem = {
        year: '2004复原 · 2009实拍',
        title: '居民区 9排老红砖平房与「46号」老门牌',
        story: '2004 年卫星图里居民区 1~10 排是整整齐齐的红砖小院。到了 2009 年 4 月回去重访时，老平房已经陆续拆成断壁残垣，残墙上只剩一块红底白字的「46」号门牌。在 3D 社区里，我们把 2004 年完好时的平房巷子重新立了起来。',
        photo: './assets/photos/bungalow_wall.jpg',
        photoCaption: '2009-04-09 实拍：西北老红砖平房墙体与后方宿舍楼',
        photos: [
          { src: './assets/photos/bungalow_wall.jpg', caption: '2009-04-09 实拍：正在拆除中的西北老红砖平房墙体' },
          { src: './assets/photos/bungalow_46.jpg', caption: '2009-04-09 实拍：红砖残墙上最后的「46」号老门牌' }
        ],
        showBillboard: true
      };
    } else if (colName === '教工排房' && i === 2) {
      mem = {
        year: '2009-04-09 实拍',
        title: '小学操场西侧红砖平房与铁双杠、蓝篮板',
        story: '操场西侧是一排暗红色砖墙、白木窗框的老平房教室。沿着红砖院墙立着一对铁双杠，旁边操场上有铁架蓝色篮球板、爬杆和吊环，围墙白墙上画着蓝色的运动小人剪影，往南一抬头就能看见厂区高耸的大烟囱和大水塔。',
        photo: './assets/photos/school_redbrick.jpg',
        photoCaption: '2009-04-09 实拍：操场西侧暗红砖白窗平房教室',
        photos: [
          { src: './assets/photos/school_redbrick.jpg', caption: '2009-04-09 实拍：操场西侧暗红砖白窗平房教室' }
        ],
        showBillboard: true
      };
    }

    addBoxByUV({
      id: `bungalow_${colName}_${idx}`,
      name: colName === '教工排房' && i === 2 ? '小学西侧红砖平房与操场器材' : `${colName} ${idx}巷平房`,
      zone: zoneLabel,
      type: 'bungalow',
      u1, u2, v1, v2,
      floors: 1,
      height: 3.5,
      wallColor: wallPalette[(i + startIdx) % wallPalette.length],
      roofColor: roofPalette[(i + startIdx) % roofPalette.length],
      memory: mem
    });
  }
}

// 居民区北段 10 排平房（严格按用户图示从东向西编号 1排 ~ 10排！）
// 西半边：10排、9排、8排、7排（均 13 栋横竖严丝合缝对齐）
addBungalowColumn('10排', 0.102, 0.178, 0.032, 0.304, 13, '居民区10排', 1);
addBungalowColumn('9排', 0.194, 0.256, 0.032, 0.304, 13, '居民区9排', 1);
addBungalowColumn('8排', 0.268, 0.340, 0.032, 0.304, 13, '居民区8排', 1);
addBungalowColumn('7排', 0.354, 0.432, 0.032, 0.304, 13, '居民区7排', 1);

addBungalowColumn('南二排', 0.178, 0.248, 0.334, 0.456, 6, '西北老平房区', 1);
addBungalowColumn('南三排', 0.262, 0.336, 0.334, 0.456, 6, '西北老平房区', 1);
addBungalowColumn('南四排', 0.352, 0.428, 0.334, 0.456, 6, '西北老平房区', 1);

addBoxByUV({
  id: 'b_west_shop_1',
  name: '西门综合服务部',
  zone: '职工生活区',
  type: 'public_hall',
  u1: 0.088, u2: 0.166, v1: 0.338, v2: 0.365,
  floors: 2, height: 7.2, wallColor: '#e5dfd2', roofColor: '#8d9b99', signText: '职工服务部'
});
addBoxByUV({
  id: 'b_west_shop_2',
  name: '西院储煤/副食库',
  zone: '职工生活区',
  type: 'workshop',
  u1: 0.084, u2: 0.162, v1: 0.370, v2: 0.415,
  floors: 1, height: 5.2, wallColor: '#dfe3e0', roofColor: '#9eb4ad'
});
addBoxByUV({
  id: 'b_west_shop_3',
  name: '生活区西侧平房',
  zone: '职工生活区',
  type: 'bungalow',
  u1: 0.086, u2: 0.155, v1: 0.422, v2: 0.456,
  floors: 1, height: 3.8, wallColor: '#d9d2c3', roofColor: '#869492'
});

// =========================================================================
// 2. 北半区东半边：6排 ~ 1排（严格按用户标注从东向西 1排→10排！）
// =========================================================================
// 6排：去掉最南 3 排平房腾空迁入红砖红顶大礼堂，保留北段 10 排
addBungalowColumn('6排', 0.450, 0.532, 0.032, 0.2412, 10, '居民区6排', 1);

// 红砖红顶职工大礼堂：迁至 6排最南端，门口台阶与左右两侧最南排平房（v≈0.301）齐平，绝不挡路！
addBoxByUV({
  id: 'b_red_auditorium',
  name: '职工大礼堂（红砖红顶）',
  zone: '生活区中心',
  type: 'auditorium',
  u1: 0.456, u2: 0.526, v1: 0.252, v2: 0.290,
  floors: 2, height: 9.4,
  wallColor: '#a6493b',
  roofColor: '#c54330',
  signText: '呼和浩特机床附件厂大礼堂',
  memory: {
    year: '老厂精神地标',
    title: '红砖红顶职工大礼堂与灯光篮球场',
    story: '坐落在东西主街北侧、与左右红砖平房齐平的职工大礼堂，高挑的红砖拱窗、四柱门廊、三角山花与鲜红五角星气派非凡。大礼堂正南隔一条宽敞的主街，就是两块带高杆照明路灯的灯光篮球场——夏天晚饭后，大院里最热闹的地方就是这里！',
    photo: '',
    photoCaption: '可在编辑模式上传大礼堂与灯光篮球场的老照片',
    showBillboard: false
  }
});

// 5排、4排（中东两列）
addBungalowColumn('5排', 0.550, 0.612, 0.032, 0.304, 13, '居民区5排', 1);
addBungalowColumn('4排', 0.620, 0.682, 0.032, 0.304, 13, '居民区4排', 1);

// 3排、2排、1排（东北三列，1排在最东靠东围墙）
addBungalowColumn('3排', 0.700, 0.768, 0.032, 0.304, 13, '居民区3排', 1);
addBungalowColumn('2排', 0.776, 0.844, 0.032, 0.304, 13, '居民区2排', 1);
addBungalowColumn('1排', 0.862, 0.940, 0.032, 0.304, 13, '居民区1排', 1);

// 将子弟小学正对面（2排最南端）原地改为单层高挑「职工商店」：长宽与普通平房完全一样，仅一层，高度翻倍（7.0m）！
const eastShop = buildings.find((b) => b.id === 'bungalow_2排_13');
if (eastShop) {
  eastShop.name = '大院职工商店（百货副食）';
  eastShop.zone = '生活区商业';
  eastShop.type = 'old_shop';
  eastShop.floors = 1;
  eastShop.height = 7.0;
  eastShop.wallColor = '#c9866b';
  eastShop.roofColor = '#8c5a48';
  eastShop.signText = '职工商店 · 百货副食';
  eastShop.memory = {
    year: '大院老商店',
    title: '小学正对面的单层高挑职工商店',
    story: '就在子弟小学北门主街正对面，长宽和普通平房一模一样，但屋顶比周围住房足足高出一倍！高挑敞亮的单层大店面，一排落地大橱窗里摆满日用百货、副食烟酒、作业本和冰棍，是大人打酱油、孩子们放学冲过去买零食最常光顾的地方。',
    photo: '',
    photoCaption: '可在编辑模式上传老商店的珍贵照片',
    showBillboard: false
  };
}

// 严格按用户图片中的 1 ~ 10 排位置，仅为居民区这 10 排打上清晰排号标注（其他杂乱悬浮气泡全部隐藏！）
const rowPinPlan = [
  { col: '1排', idx: 4 },
  { col: '2排', idx: 6 },
  { col: '3排', idx: 7 },
  { col: '4排', idx: 7 },
  { col: '5排', idx: 8 },
  { col: '6排', idx: 8 },
  { col: '7排', idx: 8 },
  { col: '8排', idx: 9 },
  { col: '9排', idx: 10 },
  { col: '10排', idx: 10 }
];
rowPinPlan.forEach(({ col, idx }) => {
  const target = buildings.find((b) => b.id === `bungalow_${col}_${idx}`);
  if (target) {
    target.showPin = true;
    target.pinLabel = col;
    if (col === '6排') {
      target.memory = {
        year: '2009-04-09 实拍',
        title: '居民区 6排与大院街道',
        story: '居民区 6排正南紧连红砖红顶职工大礼堂。点击可翻看 2009 年重回大院拍下的水泥大院主街、老楼与笔直的灰砖长围墙。',
        photo: './assets/photos/apt_row.jpg',
        photoCaption: '2009-04-09 实拍：后来翻建的 5 层职工宿舍板楼实景',
        photos: [
          { src: './assets/photos/apt_row.jpg', caption: '2009-04-09 实拍：后来翻建的 5 层职工宿舍板楼实景' }
        ],
        showBillboard: true
      };
    } else if (!target.memory) {
      target.memory = {
        year: '2004年 · 职工居民区',
        title: `呼和浩特机床附件厂居民区 · ${col}`,
        story: `这里是呼和浩特机床附件厂北生活区红砖平房 ${col}。点击下方按钮可以补充 ${col} 哪户邻居的回忆故事或上传当年老照片。`,
        photo: '',
        photoCaption: `居民区 ${col} 档案`,
        showBillboard: false
      };
    }
  }
});

// 生活区东西中轴线（v=0.322）南侧公共建筑（广场灯光篮球场以南的食堂/浴池、幼儿园、厂医院）保持不变
addBoxByUV({
  id: 'b_plaza_south_hall',
  name: '中心广场南楼（食堂/浴池）',
  zone: '生活区中心',
  type: 'public_hall',
  u1: 0.452, u2: 0.534, v1: 0.418, v2: 0.452,
  floors: 2, height: 8.2, wallColor: '#dfd6c7', roofColor: '#7d8a89', signText: '职工食堂·小卖部'
});
// -------------------------------------------------------------------------
// 厂幼儿园（4 排红砖平房围合的对称双庭院，严格对照图二卫星图！）
// -------------------------------------------------------------------------
addBoxByUV({
  id: 'b_kinder_nw',
  name: '厂幼儿园（北西排平房）',
  zone: '厂幼儿园',
  type: 'bungalow',
  u1: 0.546, u2: 0.604, v1: 0.340, v2: 0.352,
  floors: 1, height: 3.6, wallColor: '#c77f63', roofColor: '#9c5a44',
  signText: '厂幼儿园',
  memory: {
    year: '大院童年记忆',
    title: '厂幼儿园：4 排红砖平房围成的温暖大院',
    story: '由四排红砖平房围合而成的厂幼儿园，南北两排对称排开，中间围出两个敞亮的绿荫小院，南西排还带一个可爱的小凸厅。院子南边长着一片高大茂密的大白杨树林，再往南隔着树林就是两栋 3 层红砖红瓦宿舍楼。',
    photo: '',
    photoCaption: '欢迎上传当年在厂幼儿园拍的童年照片',
    showBillboard: false
  }
});
addBoxByUV({
  id: 'b_kinder_ne',
  name: '厂幼儿园（北东排平房）',
  zone: '厂幼儿园',
  type: 'bungalow',
  u1: 0.622, u2: 0.680, v1: 0.340, v2: 0.352,
  floors: 1, height: 3.6, wallColor: '#c77f63', roofColor: '#9c5a44'
});
addBoxByUV({
  id: 'b_kinder_sw',
  name: '厂幼儿园（南西排平房）',
  zone: '厂幼儿园',
  type: 'bungalow',
  u1: 0.546, u2: 0.604, v1: 0.376, v2: 0.388,
  floors: 1, height: 3.6, wallColor: '#c77f63', roofColor: '#9c5a44'
});
// 南西排北侧标志性小凸厅（图二左下红箭头处清晰可见！）
addBoxByUV({
  id: 'b_kinder_sw_porch',
  name: '幼儿园小门厅',
  zone: '厂幼儿园',
  type: 'bungalow',
  u1: 0.568, u2: 0.584, v1: 0.367, v2: 0.376,
  floors: 1, height: 3.7, wallColor: '#c98468', roofColor: '#9c5a44'
});
addBoxByUV({
  id: 'b_kinder_se',
  name: '厂幼儿园（南东排平房）',
  zone: '厂幼儿园',
  type: 'bungalow',
  u1: 0.622, u2: 0.680, v1: 0.376, v2: 0.388,
  floors: 1, height: 3.6, wallColor: '#c77f63', roofColor: '#9c5a44'
});

// -------------------------------------------------------------------------
// 幼儿园南侧：两栋 3 层红砖红瓦职工宿舍楼（严格对照图二底部两栋对称红顶楼！）
// -------------------------------------------------------------------------
addBoxByUV({
  id: 'b_courtyard_s1',
  name: '3 层红砖红瓦宿舍楼（西栋）',
  zone: '职工宿舍区',
  type: 'apt_red',
  u1: 0.544, u2: 0.606, v1: 0.425, v2: 0.452,
  floors: 3, height: 10.6,
  wallColor: '#a84f3f',
  roofColor: '#bd4532',
  signText: '红砖宿舍西楼'
});
addBoxByUV({
  id: 'b_courtyard_s2',
  name: '3 层红砖红瓦宿舍楼（东栋）',
  zone: '职工宿舍区',
  type: 'apt_red',
  u1: 0.622, u2: 0.684, v1: 0.425, v2: 0.452,
  floors: 3, height: 10.6,
  wallColor: '#a84f3f',
  roofColor: '#bd4532',
  signText: '红砖宿舍东楼'
});

// =========================================================================
// 4. 北半区东南部 · 子弟小学与双篮球场、大操场（东西中轴线 v=0.322 以南）
// =========================================================================

// 小学西侧暗红砖白窗平房教室（严格照 4x 放大卫星图：北段 3 排平房，南侧 v: 0.415~0.455 留作西侧空地！）
addBungalowColumn('教工排房', 0.700, 0.758, 0.338, 0.412, 3, '子弟学校区', 1, {
  wallPalette: ['#8d3b38', '#96423e'],
  roofPalette: ['#6c5850', '#7a6359']
});

// 子弟小学校门西侧传达室（紧贴教工排房东山墙 u=0.758，一门一窗清爽红砖门卫房，正面朝北面向主街！）
addBoxByUV({
  id: 'b_school_guard',
  name: '子弟小学传达室',
  zone: '子弟学校区',
  type: 'guard_house',
  layout: 'one_door_one_window',
  u1: 0.7580, u2: 0.7652, v1: 0.3390, v2: 0.3515,
  floors: 1, height: 3.5,
  rot: Math.PI,
  wallColor: '#a24c3e',
  roofColor: '#7a594d',
  signText: '传达室',
  memory: {
    year: '2009-04-09 实拍',
    title: '子弟小学校门传达室与蓝色铁栅栏校门',
    story: '紧挨着蓝色铁栅栏校门西侧的小红砖传达室，简单朴实的一门一窗，上下学铃声响起时，门卫大爷推开小门拉开蓝色大铁门，迎送着背书包的厂区孩子们。',
    photo: '',
    photoCaption: '可在编辑模式上传校门传达室的老照片',
    showBillboard: false
  }
});

// 呼和浩特机床附件厂子弟小学教学楼（严格贴合 4x 放大卫星图轮廓：u: 0.780~0.866 宽约 48.7m，v: 0.340~0.368！）
addBoxByUV({
  id: 'b_primary_school',
  name: '呼和浩特机床附件厂子弟小学',
  zone: '子弟学校区',
  type: 'school',
  u1: 0.780, u2: 0.866, v1: 0.340, v2: 0.368,
  floors: 2, height: 7.6,
  wallColor: '#a64d3e',
  roofColor: '#8f2d25',
  signText: '',
  memory: {
    year: '2004红砖原貌 · 2009实拍',
    title: '呼和浩特机床附件厂子弟小学：两层红砖教学楼与「诚实好学上进」',
    story: '经典的两层红砖教学楼（2009年外墙翻新贴白瓷砖），浅 U 型对称双翼结构，左右各三间教室加中间门厅（二层正好 16 扇红格大窗），一二层墙面上工整贴着「诚实 好学 上进」「文明 友善 和谐」十二个红字校训，屋顶架着一对大喇叭，门前是红砖台基和宽阔的黄土大操场。',
    photo: './assets/photos/school_main.jpg',
    photoCaption: '2009-04-09 实拍：2 层教学楼完整窗格排布与浅 U 型双翼结构',
    photos: [
      { src: './assets/photos/school_main.jpg', caption: '2009-04-09 实拍：子弟小学 2 层教学楼全景（左6窗+中门厅+右6窗）' },
      { src: './assets/photos/school_motto.jpg', caption: '2009-04-09 实拍：教学楼正面立柱、红格窗与校训' },
      { src: './assets/photos/school_board.jpg', caption: '2009-04-09 实拍：粉青色菱形花砖校报宣传栏' },
      { src: './assets/photos/school_redbrick.jpg', caption: '2009-04-09 实拍：校园西侧暗红砖平房教室' }
    ],
    showBillboard: true
  }
});

// =========================================================================
// 5. 南半区 · 呼和浩特机床附件厂生产厂区（东西实测 500 米）
// =========================================================================
// 厂中门西侧传达室（紧邻厂中门铁栅栏门西门柱内侧，对应用户绿色方框标注位置！）
addBoxByUV({
  id: 'b_mid_gate_guard',
  name: '厂门传达室',
  zone: '生产厂区',
  type: 'guard_house',
  u1: 0.409, u2: 0.423, v1: 0.471, v2: 0.484,
  floors: 1, height: 3.6,
  wallColor: '#c98468',
  roofColor: '#8d5b49',
  signText: '传达室',
  memory: {
    year: '2004年 · 上下班必经之路',
    title: '社区到工厂的北厂门、传达室与自行车洪流',
    story: '这座紧挨着铁栅栏厂门的红砖传达室，是每天上下班的必经之地。清晨七点半和傍晚下班铃一响，成群结队的工人骑着二八大杠从社区穿过这道铁栅栏大门，跟传达室老师傅打个招呼，绕过三角花坛涌向各个车间。',
    photo: '',
    photoCaption: '可在编辑模式上传北厂门与传达室的老照片',
    showBillboard: false
  }
});

addBoxByUV({
  id: 'b_factory_office',
  name: '呼和浩特机床附件厂办公大楼',
  zone: '生产厂区',
  type: 'office_building',
  u1: 0.450, u2: 0.594, v1: 0.486, v2: 0.546,
  floors: 4, height: 15.0,
  wallColor: '#dfd8ca',
  roofColor: '#6f797d',
  signText: '呼和浩特机床附件厂',
  memory: {
    year: '2004卫星 · 东西500m',
    title: '南北交界的厂办公楼与三角花坛',
    story: '迈过生活区与厂区的分界大门，迎面就是三角花坛和庄重的厂办公楼。整座大院东西宽约 500 米，北面是职工生活区与子弟学校，南面是轰鸣的生产车间，记录了老牌国营机械厂几十年的沧桑岁月。',
    photo: '',
    photoCaption: '可在编辑模式上传厂办公楼的老照片',
    photos: [],
    showBillboard: false
  }
});

// 中央多跨锯齿天窗主厂房
addBoxByUV({
  id: 'b_main_workshop',
  name: '中央多跨机加工主厂房',
  zone: '生产厂区',
  type: 'sawtooth_factory',
  u1: 0.388, u2: 0.616, v1: 0.595, v2: 0.728,
  floors: 2, height: 13.0,
  wallColor: '#dcd8cf',
  roofColor: '#7c8b8e',
  signText: '机加工主车间',
  memory: {
    year: '2004卫星 · 生产心脏',
    title: '全厂核心：五跨锯齿天窗机加工主厂房',
    story: '整座厂区面积最大的核心主厂房，高大宽敞的锯齿天窗采光充足，四周环绕着成排的白杨绿荫。每天上班铃一响，成百上千台机床在厂房里齐鸣，三爪卡盘与机床附件从这里销往全国各地。',
    photo: './assets/photos/tool_ws_inside1.jpg',
    photoCaption: '2009-04-10 实拍：厂区机加工车间内部高大厂房与一排排机床',
    photos: [
      { src: './assets/photos/tool_ws_inside1.jpg', caption: '2009-04-10 实拍：车间内高大的钢架屋顶与机床阵列' }
    ],
    showBillboard: true
  }
});

// 西厂区车间群
addBoxByUV({
  id: 'b_west_ws_top1', name: '西区北 1 号长车间', zone: '西生产区', type: 'workshop',
  u1: 0.166, u2: 0.332, v1: 0.530, v2: 0.553, floors: 2, height: 8.8, wallColor: '#e8e7e2', roofColor: '#98a6a8'
});
addBoxByUV({
  id: 'b_west_ws_top2', name: '西区北 2 号辅房', zone: '西生产区', type: 'workshop',
  u1: 0.160, u2: 0.332, v1: 0.562, v2: 0.582, floors: 1, height: 6.2, wallColor: '#d5cdc0', roofColor: '#7f8380'
});
addBoxByUV({
  id: 'b_west_ws_mid1', name: '西区一车间（双跨大厂房）', zone: '西生产区', type: 'sawtooth_factory',
  u1: 0.142, u2: 0.332, v1: 0.596, v2: 0.654, floors: 2, height: 11.2, wallColor: '#d4ccbc', roofColor: '#8d9080', signText: '西一车间'
});
addBoxByUV({
  id: 'b_west_ws_mid2', name: '西区二车间（机修/热处理）', zone: '西生产区', type: 'sawtooth_factory',
  u1: 0.142, u2: 0.332, v1: 0.666, v2: 0.725, floors: 2, height: 11.0, wallColor: '#d1d5d6', roofColor: '#6f7e88', signText: '西二车间'
});
addBoxByUV({
  id: 'b_west_aux_south', name: '西区辅助料棚', zone: '西生产区', type: 'workshop',
  u1: 0.165, u2: 0.320, v1: 0.762, v2: 0.802, floors: 1, height: 6.8, wallColor: '#d6cfc2', roofColor: '#8b8e84'
});
addBoxByUV({
  id: 'b_west_ws_south1', name: '西南装配与成品车间', zone: '西生产区', type: 'sawtooth_factory',
  u1: 0.138, u2: 0.326, v1: 0.848, v2: 0.902, floors: 2, height: 10.6, wallColor: '#e7e6e1', roofColor: '#aab4b2', signText: '装配成品车间'
});
addBoxByUV({
  id: 'b_west_ws_south2', name: '西南锯齿仓库', zone: '西生产区', type: 'workshop',
  u1: 0.140, u2: 0.324, v1: 0.908, v2: 0.948, floors: 1, height: 7.4, wallColor: '#cfc7b9', roofColor: '#7b7c74'
});
addBoxByUV({
  id: 'b_sw_vertical', name: '西南角长库房', zone: '西生产区', type: 'workshop',
  u1: 0.104, u2: 0.134, v1: 0.798, v2: 0.916, floors: 2, height: 8.2, wallColor: '#d9d3c7', roofColor: '#8d9692'
});
addBoxByUV({
  id: 'b_sw_red_corner', name: '西南角红顶小楼', zone: '西生产区', type: 'apt_red',
  u1: 0.102, u2: 0.134, v1: 0.922, v2: 0.952, floors: 2, height: 7.6, wallColor: '#eae1cf', roofColor: '#cf4c3a'
});

// 中南厂区：含 2009 实拍的「工具车间」（白墙 + 醒目大红车间大门！）
addBoxByUV({
  id: 'b_sc_ws_1', name: '南区成品发运车间', zone: '南生产区', type: 'sawtooth_factory',
  u1: 0.376, u2: 0.494, v1: 0.762, v2: 0.835, floors: 2, height: 10.5, wallColor: '#dde3de', roofColor: '#9fb3a8', signText: '成品车间'
});
addBoxByUV({
  id: 'b_sc_ws_2',
  name: '工具车间',
  zone: '南生产区',
  type: 'tool_workshop',
  u1: 0.504, u2: 0.628, v1: 0.762, v2: 0.802,
  floors: 2, height: 9.8,
  wallColor: '#eef0ee',
  roofColor: '#7a8486',
  signText: '工具车间',
  memory: {
    year: '2009-04-10 实拍',
    title: '工具车间：白墙大红铁门、青翠松柏与轰鸣机床',
    story: '2009 年 4 月 10 日雨后重访工具车间！车间外是干净的白墙、醒目的大红色铁门和门前笔直的松柏树；推门进去，高挑的工业厂房里整齐排列着一排排绿灰涂装的车床与数控机床，满满都是老机加人的青春记忆。（如实际在厂区其他栋，可在「卫星校准」模式直接点挪位置）',
    photo: './assets/photos/tool_ws_inside1.jpg',
    photoCaption: '2009-04-10 实拍：工具车间内部车床与数控机床实景',
    photos: [
      { src: './assets/photos/tool_ws_inside1.jpg', caption: '2009-04-10 实拍：工具车间内部车床与数控机床实景' }
    ],
    showBillboard: true
  }
});
addBoxByUV({
  id: 'b_sc_aux_1', name: '南门东办公辅楼', zone: '南生产区', type: 'office_building',
  u1: 0.382, u2: 0.495, v1: 0.850, v2: 0.888, floors: 3, height: 11.0, wallColor: '#ded7c8', roofColor: '#7a8687'
});
addBoxByUV({
  id: 'b_sc_south_gate_bldg', name: '南大门门卫与接待长楼', zone: '南生产区', type: 'office_building',
  u1: 0.376, u2: 0.578, v1: 0.920, v2: 0.952, floors: 2, height: 8.2, wallColor: '#e4ddd0', roofColor: '#8d9b95', signText: '安全生产 · 文明兴厂'
});

// 东厂区 · 锅炉房、大水塔与东北黑色大煤场（按 2009 实拍 boiler_tower.jpg 独立排布：西水塔 → 主烟囱 → 锅炉大楼 → 东副烟囱 → 大煤场，零重合！）
addBoxByUV({
  id: 'b_boiler_house',
  name: '厂区锅炉房、大烟囱与水塔',
  zone: '煤场与动力区',
  type: 'boiler_house',
  u1: 0.762, u2: 0.834, v1: 0.486, v2: 0.542,
  floors: 3, height: 13.8,
  wallColor: '#9c7e5d',
  roofColor: '#5c5955',
  signText: '动力锅炉房',
  memory: {
    year: '2009-04-09 实拍',
    title: '东北大煤场、黄砖锅炉楼、双烟囱与红砖大水塔',
    story: '从子弟小学操场往南一望，最震撼的天际线就是这座深黄褐色的三层锅炉大楼、紧挨着独立矗立的双大烟囱和红砖砌筑的「厂区大水塔」！东面紧邻着 2004 卫星图里那片醒目的黑色大煤场，呼和浩特漫长的冬天里，全厂车间和家属院的暖气全靠它烧得热腾腾。',
    photo: './assets/photos/boiler_front.jpg',
    photoCaption: '2009-04-09 实拍：锅炉房红砖辅房与后方大烟囱',
    photos: [
      { src: './assets/photos/boiler_front.jpg', caption: '2009-04-09 实拍：锅炉房红砖辅房与后方烟囱近景' },
      { src: './assets/photos/boiler_yard.jpg', caption: '2009-04-09 实拍：厂区绿铁门砖房与锅炉大楼' }
    ],
    showBillboard: true
  }
});
addBoxByUV({
  id: 'b_power_substation',
  name: '锅炉房浴室',
  zone: '煤场与动力区',
  type: 'public_hall',
  u1: 0.665, u2: 0.712, v1: 0.480, v2: 0.532,
  floors: 2, height: 8.0,
  wallColor: '#d7d3cb',
  roofColor: '#7a8a8e',
  signText: '职工浴室',
  memory: {
    year: '2004年 · 大院生活记忆',
    title: '锅炉房浴室',
    story: '紧挨着大水塔和动力锅炉房的厂职工浴室，借着锅炉房源源不断的蒸汽和热水，呼和浩特再冷的冬天里面也永远热气腾腾。下班后或周末拎着小澡筐、揣上澡票去洗个痛快的热水澡，是一代附件厂职工和孩子最温暖的记忆。',
    photo: '',
    photoCaption: '可在编辑模式上传当年浴室或厂区老照片',
    showBillboard: false
  }
});

// 东厂区中南部：铸造车间 + 紧邻的「木工车间（木模/包装箱）」！
addBoxByUV({
  id: 'b_east_foundry', name: '东区铸造/锻压车间', zone: '东生产区', type: 'sawtooth_factory',
  u1: 0.682, u2: 0.848, v1: 0.606, v2: 0.692, floors: 2, height: 11.6, wallColor: '#cfc8bc', roofColor: '#787e80', signText: '铸造车间'
});
addBoxByUV({
  id: 'b_east_long_wh',
  name: '木工车间（木模 / 包装）',
  zone: '东生产区',
  type: 'workshop',
  u1: 0.682, u2: 0.855, v1: 0.702, v2: 0.728,
  floors: 1, height: 7.2,
  wallColor: '#dfd6c6',
  roofColor: '#98a39e',
  signText: '木工车间',
  memory: {
    year: '2009-04-11 实拍',
    title: '木工车间：松木刨花香、铸造木模与「厂防火须知」',
    story: '2009 年 4 月 11 日走进木工车间，门口白墙上还挂着字迹清晰的老牌子「厂防火须知」和一台红色老座机。屋里阳光透过格子木窗洒在厚重的木工案台上，摆着刚打磨好的半圆形铸造木模、圆盘木模和成摞的产品木包装箱，空气里满是熟悉的松木刨花香。',
    photo: './assets/photos/wood_ws_lathe.jpg',
    photoCaption: '2009-04-11 实拍：大型木工车床上的圆形铸造木模',
    photos: [
      { src: './assets/photos/wood_ws_lathe.jpg', caption: '2009-04-11 实拍：大型木工车床上的圆形木模' },
      { src: './assets/photos/wood_ws_boxes.jpg', caption: '2009-04-11 实拍：成摞钉好的机床附件木包装箱' },
      { src: './assets/photos/wood_ws_notice.jpg', caption: '2009-04-11 实拍：门口白墙上的「厂防火须知」与红色老座机' }
    ],
    showBillboard: true
  }
});
addBoxByUV({
  id: 'b_east_yellow_ws', name: '东区热处理/辅助车间', zone: '东生产区', type: 'workshop',
  u1: 0.694, u2: 0.870, v1: 0.764, v2: 0.800, floors: 2, height: 8.8, wallColor: '#e2d7bc', roofColor: '#b9ac86'
});
addBoxByUV({
  id: 'b_se_ws_1', name: '东南综合一车间', zone: '东生产区', type: 'sawtooth_factory',
  u1: 0.682, u2: 0.892, v1: 0.830, v2: 0.892, floors: 2, height: 10.6, wallColor: '#cfd2d1', roofColor: '#70797d'
});
addBoxByUV({
  id: 'b_se_ws_2', name: '东南综合二车间', zone: '东生产区', type: 'workshop',
  u1: 0.682, u2: 0.900, v1: 0.902, v2: 0.946, floors: 1, height: 7.6, wallColor: '#d8d5cc', roofColor: '#818988'
});
addBoxByUV({
  id: 'b_se_east_block', name: '东南角配房/仓库', zone: '东生产区', type: 'workshop',
  u1: 0.910, u2: 0.958, v1: 0.822, v2: 0.942, floors: 2, height: 8.2, wallColor: '#d7d1c6', roofColor: '#7c8485'
});

// =========================================================================
// 6. 特殊设施（新增 2009 实拍发现的厂区大水塔、双烟囱、操场蓝篮板与双杠！）
// =========================================================================
props.push(
  // 独立矗立在锅炉房外侧空地的红砖大水塔、主大烟囱与东副烟囱（完全在建筑外侧，零重合，严格呼应 boiler_tower.jpg 左右顺序！）
  { id: 'p_water_tower', type: 'water_tower', name: '厂区红砖大水塔', u: 0.727, v: 0.502, scale: 1.1 },
  { id: 'p_chimney_main', type: 'chimney', name: '锅炉房主大烟囱', u: 0.747, v: 0.514, scale: 1.22 },
  { id: 'p_chimney_sub', type: 'chimney', name: '锅炉房副烟囱', u: 0.846, v: 0.486, scale: 0.84 },
  // 东北大煤场立体煤山
  { id: 'p_coal_1', type: 'coal_pile', name: '大煤堆东', u: 0.915, v: 0.525, scale: 1.6 },
  { id: 'p_coal_2', type: 'coal_pile', name: '大煤堆北', u: 0.875, v: 0.508, scale: 1.3 },
  { id: 'p_coal_3', type: 'coal_pile', name: '大煤堆南', u: 0.930, v: 0.568, scale: 1.35 },
  { id: 'p_coal_4', type: 'coal_pile', name: '小煤堆', u: 0.872, v: 0.565, scale: 0.98 },
  { id: 'p_slag_1', type: 'coal_pile', name: '东料场渣堆', u: 0.928, v: 0.748, scale: 1.2 },
  // 厂区南北分界大门（无红横梁老式双开铁栅栏门！）、南大门 & 东西围墙对称铁栅栏大门
  { id: 'p_gate_mid', type: 'iron_gate', name: '生活区—厂区铁栅栏中门', u: 0.436, v: 0.468, rot: 0, scale: 1.0 },
  { id: 'p_factory_statue', type: 'statue', name: '厂区入口站立人像雕塑', u: 0.386, v: 0.502, rot: -0.45, scale: 1.0 },
  { id: 'p_gate_south', type: 'factory_gate', name: '厂区南大门', u: 0.354, v: 0.962, scale: 1.1, signText: '呼和浩特机床附件厂' },
  { id: 'p_gate_east', type: 'iron_gate', name: '生活区铁栅栏东大门', u: 0.965, v: 0.322, rot: Math.PI / 2, scale: 1.0 },
  { id: 'p_gate_west', type: 'iron_gate', name: '生活区铁栅栏西大门', u: 0.082, v: 0.322, rot: -Math.PI / 2, scale: 1.0 },
  // 子弟小学北侧蓝色铁栅栏校门（东接红砖围墙 u=0.7755，西接学校传达室 u=0.7655，东门柱挂「呼和浩特机床附件厂子弟学校」竖排校牌！）
  { id: 'p_gate_school', type: 'iron_gate', name: '子弟小学蓝色铁栅栏校门', u: 0.7705, v: 0.340, rot: 0, span: 5.66, barColor: '#256bb8', openAngleL: -0.35, openAngleR: 0.35, plaqueText: '呼和浩特机床附件厂子弟学校', scale: 1.0 },
  // 南门圆形小转盘
  { id: 'p_roundabout', type: 'roundabout', name: '南门小转盘花坛', u: 0.350, v: 0.852, scale: 0.96 },
  // 子弟小学操场：升旗台 + 足球场两头实体球门 + 2009实拍蓝篮板双篮球场 + 铁双杠攀爬架
  { id: 'p_flagpole', type: 'flagpole', name: '子弟小学升旗台', u: 0.823, v: 0.376, scale: 0.92 },
  // 操场大足球场东西两头实体球门（朝向中场，对应操场 v: 0.384~0.464 中线 v=0.424）
  { id: 'p_goal_west', type: 'football_goal', name: '操场西侧足球门', u: 0.790, v: 0.424, rot: Math.PI / 2, scale: 1.05 },
  { id: 'p_goal_east', type: 'football_goal', name: '操场东侧足球门', u: 0.934, v: 0.424, rot: -Math.PI / 2, scale: 1.05 },
  // 东侧双连标准比例（1.83:1）水泥篮球场，4 座蓝色篮板精准对齐球场底线正中
  { id: 'p_hoop_1n', type: 'basketball_hoop', name: '1号篮球场北篮架', u: 0.9052, v: 0.344, rot: 0, scale: 0.95 },
  { id: 'p_hoop_1s', type: 'basketball_hoop', name: '1号篮球场南篮架', u: 0.9052, v: 0.380, rot: Math.PI, scale: 0.95 },
  { id: 'p_hoop_2n', type: 'basketball_hoop', name: '2号篮球场北篮架', u: 0.9349, v: 0.344, rot: 0, scale: 0.95 },
  { id: 'p_hoop_2s', type: 'basketball_hoop', name: '2号篮球场南篮架', u: 0.9349, v: 0.380, rot: Math.PI, scale: 0.95 },
  // 子弟小学东翼与篮球场之间开阔空地：标准体操吊环架 + 独立铁双杠（完全脱离教学楼墙体，零穿模！）
  { id: 'p_playground_gear', type: 'playground_gear', name: '操场体操吊环与铁双杠', u: 0.8775, v: 0.369, scale: 1.0 },
  // 子弟小学西南空地、校园西红砖围墙内侧经典铁双杠（对应用户蓝色箭头标注位置！）
  { id: 'p_school_parallel_bars', type: 'parallel_bars', name: '子弟小学西墙下双杠', u: 0.713, v: 0.425, rot: Math.PI / 2, scale: 1.12 },
  // 生活区中心广场（原礼堂位置）两块灯光篮球场：4 座蓝篮板 + 东西两旁 6 根高杆照明路灯！
  { id: 'p_plaza_hoop_1n', type: 'basketball_hoop', name: '广场西篮球场北篮架', u: 0.4750, v: 0.3515, rot: 0, scale: 0.98 },
  { id: 'p_plaza_hoop_1s', type: 'basketball_hoop', name: '广场西篮球场南篮架', u: 0.4750, v: 0.3915, rot: Math.PI, scale: 0.98 },
  { id: 'p_plaza_hoop_2n', type: 'basketball_hoop', name: '广场东篮球场北篮架', u: 0.5080, v: 0.3515, rot: 0, scale: 0.98 },
  { id: 'p_plaza_hoop_2s', type: 'basketball_hoop', name: '广场东篮球场南篮架', u: 0.5080, v: 0.3915, rot: Math.PI, scale: 0.98 },
  // 篮球场西旁 3 根高杆照明路灯（灯臂朝东 +X，rot: 0）
  { id: 'p_lamp_w1', type: 'court_lamp', name: '篮球场西照明灯1', u: 0.452, v: 0.352, rot: 0, scale: 1.0 },
  { id: 'p_lamp_w2', type: 'court_lamp', name: '篮球场西照明灯2', u: 0.452, v: 0.372, rot: 0, scale: 1.0 },
  { id: 'p_lamp_w3', type: 'court_lamp', name: '篮球场西照明灯3', u: 0.452, v: 0.392, rot: 0, scale: 1.0 },
  // 篮球场东旁 3 根高杆照明路灯（灯臂朝西 -X，rot: Math.PI）
  { id: 'p_lamp_e1', type: 'court_lamp', name: '篮球场东照明灯1', u: 0.531, v: 0.352, rot: Math.PI, scale: 1.0 },
  { id: 'p_lamp_e2', type: 'court_lamp', name: '篮球场东照明灯2', u: 0.531, v: 0.372, rot: Math.PI, scale: 1.0 },
  { id: 'p_lamp_e3', type: 'court_lamp', name: '篮球场东照明灯3', u: 0.531, v: 0.392, rot: Math.PI, scale: 1.0 },
  // 生活区宣传栏（移至广场南侧边沿，不挡灯光球场）
  { id: 'p_bulletin', type: 'bulletin', name: '生活区宣传栏', u: 0.491, v: 0.408, scale: 1.0 }
);

function addTreeLine(prefix, u1, v1, u2, v2, count, extra = {}) {
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    props.push({
      id: `tree_${prefix}_${i}`,
      type: 'tree',
      variant: extra.variant || 'normal',
      name: extra.name || '大院白杨树',
      u: +(u1 + (u2 - u1) * t).toFixed(4),
      v: +(v1 + (v2 - v1) * t).toFixed(4),
      scale: extra.scale
        ? +(extra.scale + ((i * 29) % 5) * 0.03).toFixed(2)
        : +(0.82 + ((i * 37) % 10) * 0.038).toFixed(2)
    });
  }
}

// 子弟小学背面一排与 2 层楼齐高的挺拔大白杨树（精准对齐教学楼 u: 0.780~0.866 正后方 v: 0.332）
addTreeLine('school_back_poplar', 0.780, 0.332, 0.866, 0.332, 7, {
  variant: 'poplar',
  name: '小学背后大白杨树',
  scale: 0.94
});
// 校园东北围墙北侧白杨树
addTreeLine('school_ne_poplar', 0.880, 0.332, 0.952, 0.332, 5, {
  variant: 'poplar',
  name: '篮球场北侧白杨树',
  scale: 0.90
});
// 操场东墙根与西墙根下面各一排挺拔白杨树！
addTreeLine('pg_west_poplar', 0.768, 0.382, 0.768, 0.456, 6, {
  variant: 'poplar',
  name: '操场西墙根白杨树',
  scale: 0.92
});
addTreeLine('pg_east_poplar', 0.956, 0.382, 0.956, 0.456, 6, {
  variant: 'poplar',
  name: '操场东墙根白杨树',
  scale: 0.92
});
// 学校操场南墙根（3米高红砖围墙内侧 v=0.462）一排挺拔白杨树！
addTreeLine('pg_south_poplar', 0.780, 0.461, 0.944, 0.461, 10, {
  variant: 'poplar',
  name: '学校南墙根白杨树',
  scale: 0.92
});

addTreeLine('main_n', 0.382, 0.578, 0.620, 0.578, 12);
addTreeLine('main_w', 0.372, 0.592, 0.372, 0.728, 7);
addTreeLine('ws2_s', 0.145, 0.736, 0.330, 0.736, 9);
addTreeLine('ws3_n', 0.145, 0.836, 0.326, 0.836, 9);
addTreeLine('road_w', 0.340, 0.535, 0.340, 0.825, 11);
// 幼儿园与 3 层红砖宿舍院落周边杨树林（严格对照图二卫星图所有树影位置，全部种北方挺拔白杨树！）
// 1) 幼儿园北侧沿路白杨树排
addTreeLine('kinder_n', 0.548, 0.331, 0.678, 0.331, 9, { variant: 'poplar', name: '幼儿园北侧白杨树', scale: 0.88 });
// 2) 幼儿园与宿舍东侧沿路白杨树排（图二右侧明显纵列）
addTreeLine('kinder_e', 0.686, 0.342, 0.686, 0.450, 8, { variant: 'poplar', name: '幼儿园东侧白杨树', scale: 0.90 });
// 3) 幼儿园与广场西侧沿路白杨树排（图二左侧树影）
addTreeLine('kinder_w', 0.538, 0.348, 0.538, 0.435, 6, { variant: 'poplar', name: '幼儿园西侧白杨树', scale: 0.90 });
// 4) 幼儿园中轴过道两侧小白杨
addTreeLine('kinder_mid_w', 0.608, 0.344, 0.608, 0.376, 4, { variant: 'poplar', name: '幼儿园院内白杨树', scale: 0.72 });
addTreeLine('kinder_mid_e', 0.618, 0.344, 0.618, 0.376, 4, { variant: 'poplar', name: '幼儿园院内白杨树', scale: 0.72 });
// 5) 幼儿园与 3 层红砖红瓦宿舍楼之间的茂密大白杨树林（图二中下方那片标志性浓密树冠！）
addTreeLine('court_t_row1', 0.596, 0.402, 0.674, 0.402, 6, { variant: 'poplar', name: '院落中心大白杨林', scale: 1.04 });
addTreeLine('court_t_row2', 0.586, 0.414, 0.672, 0.414, 6, { variant: 'poplar', name: '院落中心大白杨林', scale: 1.00 });
// 6) 幼儿园与广场之间原重复树线删去（由上方 kinder_w 替代），仅保留广场西侧树
addTreeLine('plaza_w', 0.444, 0.338, 0.444, 0.408, 3, { variant: 'poplar', name: '广场西白杨树', scale: 0.92 });
addTreeLine('tri_t', 0.402, 0.525, 0.425, 0.542, 3);
addTreeLine('off_n', 0.455, 0.476, 0.585, 0.476, 6);
addTreeLine('sgate_t', 0.400, 0.906, 0.580, 0.906, 8);
addTreeLine('life_ew', 0.455, 0.328, 0.532, 0.328, 4, { variant: 'poplar', name: '主街白杨树', scale: 0.88 });

const data = {
  meta: {
    title: '呼和浩特机床附件厂 · 2004',
    subtitle: '东西净宽 500m 实测校准 · 融合 2009 年 13 张无人物实拍建筑老照片',
    year: 2004,
    worldSize: WORLD,
    eastWestMeters: 500,
    satelliteImage: './assets/satellite_2004.jpg'
  },
  roads: [
    { id: 'r_west_outside', name: '厂西大道', u1: 0.048, v1: 0.00, u2: 0.048, v2: 1.00, width: 25, style: 'avenue' },
    { id: 'r_life_n1', name: '生活区中轴路', u1: 0.440, v1: 0.02, u2: 0.440, v2: 0.47, width: 9.5, style: 'street' },
    { id: 'r_life_n2', name: '红顶楼东路', u1: 0.541, v1: 0.02, u2: 0.541, v2: 0.47, width: 7.5, style: 'street' },
    { id: 'r_life_n3', name: '东区宿舍主路', u1: 0.691, v1: 0.02, u2: 0.691, v2: 0.47, width: 8.5, style: 'street' },
    { id: 'r_life_n4', name: '东北纵路', u1: 0.852, v1: 0.02, u2: 0.852, v2: 0.325, width: 6.5, style: 'lane' },
    { id: 'r_life_top', name: '北围墙路', u1: 0.05, v1: 0.022, u2: 0.97, v2: 0.022, width: 8.5, style: 'street' },
    { id: 'r_life_mid', name: '生活区东西主街', u1: 0.05, v1: 0.322, u2: 1.00, v2: 0.322, width: 10.5, style: 'street' },
    { id: 'r_divider', name: '厂区分界大道', u1: 0.05, v1: 0.468, u2: 0.97, v2: 0.468, width: 12, style: 'avenue' },
    { id: 'r_fac_west', name: '厂区西主干道（通南门）', u1: 0.354, v1: 0.47, u2: 0.354, v2: 0.99, width: 13, style: 'avenue' },
    { id: 'r_fac_east', name: '厂区东干道', u1: 0.660, v1: 0.47, u2: 0.660, v2: 0.96, width: 10.5, style: 'street' },
    { id: 'r_fac_ew1', name: '主车间北路', u1: 0.10, v1: 0.562, u2: 0.86, v2: 0.562, width: 9.5, style: 'street' },
    { id: 'r_fac_ew2', name: '主车间南路', u1: 0.10, v1: 0.746, u2: 0.95, v2: 0.746, width: 10.5, style: 'street' },
    { id: 'r_fac_south', name: '厂南环路', u1: 0.05, v1: 0.964, u2: 0.96, v2: 0.964, width: 11, style: 'street' }
  ],
  zones: [
    { id: 'z_coal_yard', name: '东北大煤场', type: 'coal_yard', u1: 0.842, v1: 0.478, u2: 0.968, v2: 0.598 },
    { id: 'z_slag_yard', name: '东侧煤渣料场', type: 'coal_yard', u1: 0.885, v1: 0.700, u2: 0.965, v2: 0.805 },
    { id: 'z_playground', name: '子弟小学大操场与足球场', type: 'playground', u1: 0.766, v1: 0.384, u2: 0.958, v2: 0.464 },
    { id: 'z_basketball', name: '子弟小学双水泥篮球场', type: 'basketball_courts', u1: 0.888, v1: 0.341, u2: 0.952, v2: 0.383 },
    { id: 'z_plaza', name: '生活区中心广场', type: 'plaza', u1: 0.446, v1: 0.332, u2: 0.538, v2: 0.415 },
    { id: 'z_plaza_basketball', name: '大礼堂前灯光双篮球场', type: 'basketball_courts', u1: 0.456, v1: 0.348, u2: 0.527, v2: 0.395 },
    { id: 'z_triangle', name: '厂门三角花坛', type: 'triangle_garden', u1: 0.388, v1: 0.495, u2: 0.436, v2: 0.556 }
  ],
  buildings,
  props,
  landmarks: [
    { id: 'lm_all', name: '全院全景', icon: '🗺️', u: 0.50, v: 0.50, cam: [12, 565, 445], look: [12, 0, -4] },
    { id: 'lm_bus', name: '老式公交车', icon: '🚌', dynamicTarget: 'bus', u: 0.354, v: 0.72, cam: [-44, 34, 155], look: [-83, 2, 120] },
    { id: 'lm_fireworks', name: '放烟花弹珠', icon: '🎇', u: 0.691, v: 0.195, cam: [108, 36, -110], look: [108, 4, -162] },
    { id: 'lm_popsicle', name: '校门买冰棍', icon: '🍦', u: 0.770, v: 0.334, cam: [164, 24, -124], look: [152, 2, -94] },
    { id: 'lm_jumprope', name: '跳绳捉迷藏', icon: '🪢', u: 0.347, v: 0.194, cam: [-86, 36, -120], look: [-86.6, 2, -170] },
    { id: 'lm_auditorium', name: '少林寺售票', icon: '🎬', buildingId: 'b_red_auditorium', usePresetView: true, u: 0.491, v: 0.271, cam: [34, 28, -90], look: [-2, 4, -128] },
    { id: 'lm_school', name: '子弟小学', icon: '🏫', buildingId: 'b_primary_school', usePresetView: true, u: 0.823, v: 0.354, cam: [185, 34, -22], look: [182, 4, -84] },
    { id: 'lm_gym', name: '双杠与吊环', icon: '🤸', u: 0.8775, v: 0.369, cam: [222, 18, -52], look: [212, 2.5, -75] },
    { id: 'lm_statue', name: '厂门与雕像', icon: '🗿', buildingId: 'b_mid_gate_guard', usePresetView: true, u: 0.416, v: 0.478, cam: [-84, 30, 34], look: [-52, 3, -6] },
    { id: 'lm_coal', name: '锅炉水塔煤场', icon: '⚫', buildingId: 'b_boiler_house', usePresetView: true, u: 0.798, v: 0.514, cam: [168, 42, 74], look: [152, 12, 4] },
    { id: 'lm_main_ws', name: '中央主厂房', icon: '🏭', buildingId: 'b_main_workshop', u: 0.502, v: 0.662, cam: [36, 78, 182], look: [1, 8, 92] },
    { id: 'lm_tool_ws', name: '工具车间', icon: '🔧', buildingId: 'b_sc_ws_2', u: 0.566, v: 0.782, cam: [52, 34, 212], look: [37, 5, 160] },
    { id: 'lm_wood_ws', name: '木工车间', icon: '🪚', buildingId: 'b_east_long_wh', u: 0.768, v: 0.715, cam: [174, 38, 182], look: [152, 5, 122] }
  ]
};

const outPath = path.join(__dirname, '..', 'data', 'community.json');
fs.writeFileSync(outPath, JSON.stringify(data, null, 2), 'utf8');
console.log(`Generated ${outPath}: ${buildings.length} buildings, ${props.length} props, world=${WORLD}m (EW=500m).`);
