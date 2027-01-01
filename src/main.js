import * as THREE from '../vendor/three.module.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import {
  buildBuilding,
  buildProp,
  buildLivingAgent,
  buildSoccerPlayer,
  buildSoccerBall,
  buildBasketballPlayer,
  buildBasketball,
  buildVintageBus,
  buildPlayChild,
  buildQueueAdult,
  buildPopsicleGranny,
  buildCoalTrikePusher,
  buildStreetPedestrian,
  buildRoamerPerson,
  ROAMER_STYLE_PRESETS,
  buildUgcProp,
  buildHomeMarker,
  buildGoalBurstEffect,
  buildElderlyMan,
  buildChessTable,
  buildCardTable,
  uvToWorld,
  worldToUV
} from './builders.js';
import {
  createPlaygroundTexture,
  createBasketballCourtTexture,
  createCoalYardTexture,
  getRedBrickFenceTexture
} from './textures.js';
import { createGuestbookController } from './guestbook.js';
import { createNostalgiaAudioController } from './audio.js';
import { createUgcController, getAvatarMeta } from './ugc.js';

const STORAGE_KEY = 'hhht_machine_tool_2004_v30';

// =========================================================================
// 1. 场景、渲染器与灯光初始化
// =========================================================================
const canvasWrap = document.getElementById('canvasWrap');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xefe8d8);
scene.fog = new THREE.FogExp2(0xefe8d8, 0.00072);

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.5, 2200);
camera.position.set(295, 290, 325);

const isMobileOrWechat = /MicroMessenger|Mobile|Android|iPhone|iPad/i.test(navigator.userAgent || '');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: !isMobileOrWechat, powerPreference: 'high-performance' });
} catch {
  renderer = new THREE.WebGLRenderer({ antialias: false });
}
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileOrWechat ? 1.5 : 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
canvasWrap.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.maxPolarAngle = Math.PI / 2 - 0.04;
controls.minDistance = 16;
controls.maxDistance = 880;
controls.screenSpacePanning = false; // 左键按住沿水平地面顺滑平移
controls.zoomToCursor = true;        // 滚轮朝向鼠标指针处精准缩放
controls.mouseButtons = {
  LEFT: THREE.MOUSE.PAN,             // 鼠标左键按住：平移；单击：选取
  MIDDLE: THREE.MOUSE.ROTATE,        // 鼠标中键按住：旋转 3D 模型
  RIGHT: null                        // 鼠标右键单击：显示全部（全院全景）
};
controls.touches = {
  ONE: THREE.TOUCH.ROTATE,           // 手机默认单指旋转（支持右侧按钮一键切换单指移动）
  TWO: THREE.TOUCH.DOLLY_PAN         // 双指捏合放大缩小 + 双指平移
};
controls.rotateSpeed = 0.78;
controls.panSpeed = 0.95;
controls.target.set(0, 0, 10);

// 光照系统
const hemiLight = new THREE.HemisphereLight(0xfff9eb, 0x9b907e, 0.92);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff1d6, 1.45);
sunLight.position.set(220, 310, 190);
sunLight.castShadow = true;
const shadowRes = isMobileOrWechat ? 1024 : 2048;
sunLight.shadow.mapSize.set(shadowRes, shadowRes);
sunLight.shadow.camera.near = 40;
sunLight.shadow.camera.far = 1100;
const dShadow = 360;
sunLight.shadow.camera.left = -dShadow;
sunLight.shadow.camera.right = dShadow;
sunLight.shadow.camera.top = dShadow;
sunLight.shadow.camera.bottom = -dShadow;
sunLight.shadow.bias = -0.00045;
scene.add(sunLight);

// =========================================================================
// 2. 全局状态
// =========================================================================
let defaultData = null;
let currentData = null;
let currentMode = 'orbit'; // 'orbit' | 'walk' | 'ugc'
let currentSeason = 'summer'; // 'summer' | 'dusk' | 'autumn' | 'winter'
let satOpacity = 0.52;
let showSatellite = false;
let showPins = true;
let showBillboards = true;

let selectedBuildingId = null;
let selectionHelper = null;

// 场景分组容器
const groundGroup = new THREE.Group();
const dynamicGroup = new THREE.Group();
const ugcGroup = new THREE.Group();
const agentGroup = new THREE.Group();
const smokeGroup = new THREE.Group();
scene.add(groundGroup, dynamicGroup, ugcGroup, agentGroup, smokeGroup);
const homePinItems = [];
let latestUgcData = { homes: [], props: [] };

let satelliteMesh = null;
let baseGroundMesh = null;
let snowPoints = null;

const envRefs = {
  litMaterials: [],
  foliageMaterials: [],
  snowMeshes: [],
  billboards: [],
  flags: [],
  smokeEmitters: [],
  lampCones: []
};

const buildingMeshMap = new Map();
const smokeParticles = [];
const livingAgents = [];
const soccerState = {
  players: [],
  ball: null,
  ballPos: new THREE.Vector3(),
  ballTarget: new THREE.Vector3(),
  ballStart: new THREE.Vector3(),
  passT: 0,
  passDur: 1.2,
  pauseTimer: 0,
  bounds: null,
  goalWest: null,
  goalEast: null,
  goalBurst: null,
  saveBurst: null,
  attackTeam: 'red',      // 'red' 攻东门(+X)，'blue' 攻西门(-X)
  phase: 'dribble',       // 'dribble' | 'pass' | 'shoot' | 'deflect' | 'celebrate'
  shotOutcome: 'goal',    // 'goal'(30%) | 'saved'(50%门将飞扑) | 'post'(20%击柱弹出)
  passCount: 0,
  carrier: null,
  receiver: null,
  shooter: null,
  phaseTimer: 0,
  goalCornerZ: 0,
  keeperDiveDir: 1,
  reboundStart: new THREE.Vector3(),
  reboundEnd: new THREE.Vector3()
};

const basketballCourtsState = [];
const vintageBuses = [];
const busLitMaterials = [];
const busHeadlightCones = [];
const CHESS_GAMES = [
  {
    name: '橘中秘 · 顺炮直车破横车',
    subtitle: '名局一 · 古谱经典双车中炮强攻（29 步）',
    moves: [
      [7,7,4,7,'炮二平五','红方当头炮先声夺人'],
      [7,2,4,2,'炮8平5','黑方顺手炮针锋相对'],
      [7,9,6,7,'马二进三','红跳正马护中兵'],
      [7,0,6,2,'马8进7','黑跃正马守中卒'],
      [8,9,7,9,'车一平二','红出直车抢占要道'],
      [8,0,8,1,'车9进1','黑起横车暗藏杀机'],
      [7,9,7,3,'车二进六','红过河车强行压境'],
      [8,1,3,1,'车9平4','黑横车占肋反击'],
      [7,3,6,3,'车二平三','红平车吃卒压马'],
      [3,1,3,8,'车4进7','黑车直插红方下二路'],
      [4,7,4,3,'炮五进四','红中炮轰卒一声将军！', true],
      [3,0,4,1,'士4进5','黑补士稳住中宫'],
      [1,9,2,7,'马八进七','红跳左马护中防反'],
      [1,0,2,2,'马2进3','黑跳正马连环防守'],
      [0,9,1,9,'车九平八','红双车全线出动'],
      [0,0,1,0,'车1平2','黑出左车准备对攻'],
      [6,3,6,2,'车三进一','红车悍然砍掉黑7路马！'],
      [1,2,1,6,'炮2进4','黑左炮过河寻机反扑'],
      [6,2,6,1,'车三进一','红车再进一步紧逼九宫'],
      [1,0,1,4,'车2进4','黑车巡河企图兑子'],
      [6,1,5,1,'车三平四','红车切入肋道威胁砍士'],
      [4,0,3,0,'将5平4','黑将避开中路炮车威胁'],
      [5,1,5,0,'车四进一','红车砍掉黑底士将军！', true],
      [3,0,3,1,'将4进1','黑将被迫上二楼躲避'],
      [5,0,5,1,'车四退一','红车退守肋线步步紧逼'],
      [3,1,3,2,'将4进1','黑将再上三楼已成孤军'],
      [5,1,4,1,'车四平五','红车再砍中士大势已定！'],
      [1,4,4,4,'车2平5','黑车平中做最后抵抗'],
      [4,1,4,2,'车五退一','红车退吃黑中炮照将，红方胜定！', true]
    ]
  },
  {
    name: '中炮过河车破屏风马',
    subtitle: '名局二 · 大院老棋友最爱经典布局（25 步）',
    moves: [
      [7,7,4,7,'炮二平五','红方中炮开局稳健大气'],
      [7,0,6,2,'马8进7','黑方屏风马以静制动'],
      [7,9,6,7,'马二进三','红方正马护兵'],
      [6,3,6,4,'卒7进1','黑挺7路卒活马制敌'],
      [8,9,7,9,'车一平二','红亮直车虎视眈眈'],
      [8,0,7,0,'车9平8','黑出直车针锋相对'],
      [7,9,7,3,'车二进六','红过河车直压卒林线'],
      [1,0,2,2,'马2进3','黑双马屏风阵型成型'],
      [4,6,4,5,'兵五进一','红挺中兵强行中路突破'],
      [3,0,4,1,'士4进5','黑补士加固中路'],
      [4,5,4,4,'兵五进一','红中兵渡河直冲黑营'],
      [4,3,4,4,'卒5进1','黑中卒吃兵寸土必争'],
      [6,7,4,6,'马三进五','红跃盘头马借势助威'],
      [1,2,1,6,'炮2进4','黑左炮过河封锁红马'],
      [4,6,5,4,'马五进四','红马渡河扑向黑方腹地'],
      [7,2,7,1,'炮8退1','黑退炮准备平中打马'],
      [5,4,6,2,'马四进三','红马一脚踏掉黑7路马！'],
      [7,1,6,1,'炮8平7','黑平炮瞄准红过河马'],
      [7,3,7,0,'车二进三','红车沉底直吃黑8路车！'],
      [4,0,3,0,'将5平4','黑将避让防沉底绝杀'],
      [7,0,6,0,'车二平三','红底车砍象直逼九宫'],
      [3,0,3,1,'将4进1','黑将被迫上浮避险'],
      [6,0,6,1,'车三退一','红车顺手再砍黑7路炮！'],
      [3,1,3,2,'将4进1','黑将登三楼进退维谷'],
      [6,1,4,1,'车三平五','红车砍中士锁死胜局！', true]
    ]
  }
];

const auditoriumElders = {
  chessTable: null,
  cardTable: null,
  chessPlayers: [],
  chessSpectators: [],
  cardPlayers: [],
  cardSpectators: [],
  chessGameIdx: 0,
  chessStepIdx: 0,        // 已走步数 0..moves.length
  chessAnimT: 1,          // 当前走子弧线动画进度 0..1
  chessAnimPiece: null,
  chessAnimFrom: null,
  chessAnimTo: null,
  chessMoveTimer: 0,
  chessTurn: 0,
  chessPaused: false,
  chessResetHold: 0,
  chessLastMove: null,
  cardMoveTimer: 0,
  cardTurn: 0
};
const alleyKidsState = {
  jumpRope: null,
  rubberBand: null,
  hideSeek: null
};
const eastAlleyKidsState = {
  fireworks: null,
  marbles: null,
  chickenFights: []
};
const gymKidsState = {
  barsPlayers: [],
  ringsPlayer: null,
  spectators: []
};
const streetLifeState = {
  grannies: [],
  iceBuyerKid: null,
  coalTrikes: [],
  pedestrians: []
};
const auditoriumQueue = [];
// 全院标注地点多人自动溜达引擎（常驻领队：管理员「潘强」 + 老街坊登录起名派出的自定义溜达小人）
const ADMIN_ROAMER_ID = 'admin_panqiang';
const MY_ROAMER_STORAGE_KEY = 'hhht_my_roamer_v1';
const GUEST_SPAWN_NODES = [
  'ew_6', 'ew_8', 'school_front', 'al_6_hall', 'ew_5', 'mid_gate_s',
  'fac_off_s', 'ew_9', 'plaza_e', 'ew_4', 'fac_main_s', 'ew_3'
];
const roamerState = {
  agents: [],      // 第 0 位常驻「管理员 · 潘强」，后续为云端玩家溜达小人
  stops: [],       // 全院有标注的建筑与名场面打卡清单
  followedId: null // 当前正在跟拍的小人 id（null 表示未跟拍）
};
function loadMyRoamerLocal() {
  try {
    const raw = localStorage.getItem(MY_ROAMER_STORAGE_KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    return obj && obj.id && obj.editToken ? obj : null;
  } catch {
    return null;
  }
}
function saveMyRoamerLocal(obj) {
  try {
    if (!obj) localStorage.removeItem(MY_ROAMER_STORAGE_KEY);
    else localStorage.setItem(MY_ROAMER_STORAGE_KEY, JSON.stringify(obj));
  } catch {}
}
function escapeRoamerHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
// 漫步玩家小人
const walker = {
  mesh: null,
  pos: new THREE.Vector3(-88, 0, 195), // 初始站在南门小转盘北侧主干道
  yaw: 0, // 0 朝北(-Z)
  pitch: -0.18,
  camDist: 20,        // 当前第三人称跟拍距离（支持滚轮/按钮平滑缩放 6m ~ 85m）
  targetCamDist: 20,
  fpFov: 46,          // 第一人称焦距 FOV（支持滚轮/按钮平滑缩放 22° ~ 70°）
  targetFpFov: 46,
  targetPoint: null,
  keys: { w: false, s: false, a: false, d: false },
  firstPerson: false,
  dragging: false,
  lastX: 0,
  lastY: 0
};

// 相机平滑过渡目标
let camAnim = null;

// =========================================================================
// 3. 构建地面、2004卫星底图、道路与特殊功能区
// =========================================================================
function buildGround(data) {
  while (groundGroup.children.length) groundGroup.remove(groundGroup.children[0]);
  const W = data.meta.worldSize || 600;

  // 外围暖纸延展背景地面
  const outerGeo = new THREE.PlaneGeometry(W * 4, W * 4);
  const outerMat = new THREE.MeshLambertMaterial({ color: 0xe7dfc9 });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  outerMesh.rotation.x = -Math.PI / 2;
  outerMesh.position.y = -0.35;
  outerMesh.receiveShadow = true;
  groundGroup.add(outerMesh);
  baseGroundMesh = outerMesh;

  // 大院基础地台（微缩沙盘底座厚度感！）
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(W + 12, 8, W + 12),
    new THREE.MeshLambertMaterial({ color: 0xcabca0 })
  );
  plinth.position.y = -4.25;
  plinth.receiveShadow = true;
  groundGroup.add(plinth);

  // 大院内暖色手绘地面
  const innerGround = new THREE.Mesh(
    new THREE.PlaneGeometry(W, W),
    new THREE.MeshLambertMaterial({ color: 0xddd2b8 })
  );
  innerGround.rotation.x = -Math.PI / 2;
  innerGround.position.y = -0.08;
  innerGround.receiveShadow = true;
  innerGround.userData = { kind: 'ground' };
  groundGroup.add(innerGround);

  // 卫星底图叠加层（按需懒加载：默认隐藏时不占首屏流量，勾选「卫星底图」或进入校准模式才下载）
  satelliteMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(W, W),
    new THREE.MeshLambertMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: satOpacity,
      depthWrite: false
    })
  );
  satelliteMesh.rotation.x = -Math.PI / 2;
  satelliteMesh.position.y = 0.04;
  satelliteMesh.receiveShadow = true;
  satelliteMesh.visible = false;
  satelliteMesh.userData = {
    kind: 'ground',
    satUrl: data.meta.satelliteImage || './assets/satellite_2004.jpg',
    satLoaded: false
  };
  groundGroup.add(satelliteMesh);

  // 绘制道路（略高于底图，半透明柔和融合，不完全盖死卫星纹理）
  const roadMatMain = new THREE.MeshLambertMaterial({ color: 0xbcb6a8, transparent: true, opacity: 0.72 });
  const roadMatSub = new THREE.MeshLambertMaterial({ color: 0xcbc4b4, transparent: true, opacity: 0.66 });

  (data.roads || []).forEach((r) => {
    const p1 = uvToWorld(r.u1, r.v1, W);
    const p2 = uvToWorld(r.u2, r.v2, W);
    const dx = p2.x - p1.x;
    const dz = p2.z - p1.z;
    const len = Math.hypot(dx, dz);
    const roadMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(r.width || 10, len),
      r.style === 'avenue' ? roadMatMain : roadMatSub
    );
    roadMesh.rotation.x = -Math.PI / 2;
    roadMesh.rotation.z = -Math.atan2(dx, dz);
    roadMesh.position.set((p1.x + p2.x) / 2, 0.09, (p1.z + p2.z) / 2);
    roadMesh.receiveShadow = true;
    groundGroup.add(roadMesh);
  });

  // 特殊地表区（东北煤场、子弟小学操场、双篮球场、生活区广场、三角花坛）
  const pgTex = createPlaygroundTexture();
  const bbTex = createBasketballCourtTexture();
  const coalTex = createCoalYardTexture();

  (data.zones || []).forEach((z) => {
    const cx = ((z.u1 + z.u2) / 2 - 0.5) * W;
    const cz = ((z.v1 + z.v2) / 2 - 0.5) * W;
    const zw = Math.abs(z.u2 - z.u1) * W;
    const zd = Math.abs(z.v2 - z.v1) * W;

    if (z.type === 'playground') {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(zw, zd),
        new THREE.MeshLambertMaterial({ map: pgTex, transparent: true, opacity: 0.92 })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(cx, 0.14, cz);
      m.receiveShadow = true;
      groundGroup.add(m);
    } else if (z.type === 'basketball_courts') {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(zw, zd),
        new THREE.MeshLambertMaterial({ map: bbTex, transparent: true, opacity: 0.94 })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(cx, 0.15, cz);
      m.receiveShadow = true;
      groundGroup.add(m);
    } else if (z.type === 'coal_yard') {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(zw, zd),
        new THREE.MeshLambertMaterial({ map: coalTex, transparent: true, opacity: 0.92 })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(cx, 0.14, cz);
      m.receiveShadow = true;
      groundGroup.add(m);
    } else if (z.type === 'plaza') {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(zw, zd),
        new THREE.MeshLambertMaterial({ color: 0xd9cfb7, transparent: true, opacity: 0.8 })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(cx, 0.12, cz);
      m.receiveShadow = true;
      groundGroup.add(m);
    } else if (z.type === 'triangle_garden') {
      const shape = new THREE.Shape();
      shape.moveTo(-zw / 2, -zd / 2);
      shape.lineTo(zw / 2, -zd / 2);
      shape.lineTo(zw / 2, zd / 2);
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.5, bevelEnabled: false });
      geo.rotateX(Math.PI / 2);
      const triMat = new THREE.MeshLambertMaterial({ color: 0x678f56 });
      envRefs.foliageMaterials.push(triMat);
      const m = new THREE.Mesh(geo, triMat);
      m.position.set(cx, 0.55, cz);
      m.receiveShadow = true;
      groundGroup.add(m);
    }
  });

  // 厂区及大院周边 3 米高红砖围墙（带错缝红砖贴图、顶部压顶与等距红砖垛柱！）
  const fenceTexBase = getRedBrickFenceTexture();
  const pillarMat = new THREE.MeshLambertMaterial({ color: 0x924335 });
  const capMat = new THREE.MeshLambertMaterial({ color: 0x837368 });
  const wallH = 3.0; // 严格 3 米高红砖墙

  const addFence = (u1, v1, u2, v2) => {
    const p1 = uvToWorld(u1, v1, W);
    const p2 = uvToWorld(u2, v2, W);
    const dx = p2.x - p1.x;
    const dz = p2.z - p1.z;
    const len = Math.hypot(dx, dz);
    if (len < 1) return;

    const tex = fenceTexBase.clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, Math.round(len / 8)), 1);
    const wallSideMat = new THREE.MeshLambertMaterial({ map: tex });
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, wallH, len),
      [wallSideMat, wallSideMat, capMat, pillarMat, pillarMat, pillarMat]
    );
    wall.position.set((p1.x + p2.x) / 2, wallH / 2, (p1.z + p2.z) / 2);
    wall.rotation.y = Math.atan2(dx, dz);
    wall.castShadow = true;
    wall.receiveShadow = true;
    groundGroup.add(wall);

    // 沿墙每隔 12 米加一根凸出红砖砖垛（老厂红砖围墙标志特征）
    const pillarCount = Math.max(2, Math.floor(len / 12) + 1);
    const pGeo = new THREE.BoxGeometry(0.95, wallH + 0.18, 0.95);
    for (let i = 0; i < pillarCount; i++) {
      const t = i / (pillarCount - 1);
      const pm = new THREE.Mesh(pGeo, pillarMat);
      pm.position.set(p1.x + dx * t, (wallH + 0.18) / 2, p1.z + dz * t);
      pm.castShadow = true;
      groundGroup.add(pm);
    }
  };

  // 大院四周围墙（西、东、北、南；西大门、东大门与南大门留出通行豁口）
  addFence(0.082, 0.025, 0.082, 0.310); // 西红砖围墙北段（至西大门北柱）
  addFence(0.082, 0.334, 0.082, 0.962); // 西红砖围墙南段（自西大门南柱起）
  addFence(0.965, 0.025, 0.965, 0.310); // 东红砖围墙北段（至东大门北柱）
  addFence(0.965, 0.334, 0.965, 0.962); // 东红砖围墙南段（自东大门南柱起）
  addFence(0.082, 0.025, 0.965, 0.025); // 北红砖围墙
  addFence(0.082, 0.962, 0.326, 0.962); // 南红砖围墙西段
  addFence(0.382, 0.962, 0.965, 0.962); // 南红砖围墙东段

  // 生产厂区北侧分界红砖围墙（按用户红线把西段一路补齐至厂中门西柱 u=0.424，东段自厂中门东柱 u=0.448 连向东侧）
  addFence(0.082, 0.468, 0.424, 0.468); // 厂区北墙西段（已沿红线完整补齐至厂中门！）
  addFence(0.448, 0.468, 0.642, 0.468); // 厂区北墙中段
  addFence(0.678, 0.468, 0.965, 0.468); // 厂区北墙东段（紧邻小学操场南侧与东北煤场北侧）
  // 子弟小学西北校门段红砖围墙（东接教学楼西北墙角 u=0.780，西接蓝色铁栅栏校门东门柱 u=0.7755）
  addFence(0.7755, 0.340, 0.7800, 0.340);

  // 厂幼儿园及 3 层红砖宿舍楼大院 5 段围合院墙（高 2.2m，红砖墙身 + 水泥压顶与端柱）
  const addCourtyardWall = (u1, v1, u2, v2, hWall = 2.2) => {
    const p1 = uvToWorld(u1, v1, W);
    const p2 = uvToWorld(u2, v2, W);
    const dx = p2.x - p1.x;
    const dz = p2.z - p1.z;
    const len = Math.hypot(dx, dz);
    if (len < 0.8) return;

    const tex = fenceTexBase.clone();
    tex.needsUpdate = true;
    tex.repeat.set(Math.max(1, Math.round(len / 7)), 1);
    const sideMat = new THREE.MeshLambertMaterial({ map: tex });
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, hWall, len),
      [sideMat, sideMat, capMat, pillarMat, pillarMat, pillarMat]
    );
    wall.position.set((p1.x + p2.x) / 2, hWall / 2, (p1.z + p2.z) / 2);
    wall.rotation.y = Math.atan2(dx, dz);
    wall.castShadow = true;
    wall.receiveShadow = true;
    groundGroup.add(wall);

    const pCount = Math.max(2, Math.floor(len / 10) + 1);
    const pGeo = new THREE.BoxGeometry(0.68, hWall + 0.14, 0.68);
    for (let i = 0; i < pCount; i++) {
      const t = i / (pCount - 1);
      const pm = new THREE.Mesh(pGeo, pillarMat);
      pm.position.set(p1.x + dx * t, (hWall + 0.14) / 2, p1.z + dz * t);
      pm.castShadow = true;
      groundGroup.add(pm);
    }
  };
  addCourtyardWall(0.546, 0.352, 0.546, 0.376); // 幼儿园西上段（北西排 ↔ 南西排）
  addCourtyardWall(0.680, 0.352, 0.680, 0.376); // 幼儿园东上段（北东排 ↔ 南东排）
  addCourtyardWall(0.546, 0.388, 0.546, 0.425); // 幼儿园西下段（南西排 ↔ 西 3 层红砖宿舍楼）
  addCourtyardWall(0.680, 0.388, 0.680, 0.425); // 幼儿园东下段（南东排 ↔ 东 3 层红砖宿舍楼）
  addCourtyardWall(0.606, 0.425, 0.622, 0.425); // 两栋 3 层红砖宿舍楼北沿中间围墙
  // 子弟小学西侧 3 排教工排房西沿与西南空地校园红砖围墙（沿 u=0.700 直连南侧 3m 红砖大围墙 v=0.468）
  addCourtyardWall(0.700, 0.3543, 0.700, 0.3652, 2.8); // 教工 1排 ↔ 2排西沿
  addCourtyardWall(0.700, 0.3790, 0.700, 0.3898, 2.8); // 教工 2排 ↔ 3排西沿
  addCourtyardWall(0.700, 0.4036, 0.700, 0.4680, 2.8); // 教工 3排西南角 → 厂区北侧 3m 大围墙

  // 校园篮球场北侧银灰色透空铁栅栏（沿教学楼东翼北角 u=0.866 直连东红砖围墙 u=0.965，v=0.339）
  const addSilverIronFence = (u1, v1, u2, v2) => {
    const p1 = uvToWorld(u1, v1, W);
    const p2 = uvToWorld(u2, v2, W);
    const dx = p2.x - p1.x;
    const dz = p2.z - p1.z;
    const len = Math.hypot(dx, dz);
    if (len < 1) return;

    const fg = new THREE.Group();
    fg.position.set(p1.x, 0, p1.z);
    fg.rotation.y = Math.atan2(dx, dz); // 本地 +Z 沿围栏方向

    const baseMat = new THREE.MeshLambertMaterial({ color: 0xbcb5a8 });
    const postMat = new THREE.MeshLambertMaterial({ color: 0x9c8e80 });
    const silverMat = new THREE.MeshLambertMaterial({ color: 0xb8c2ca }); // 经典银灰色金属漆

    // 底部 0.55m 矮水泥/砖基座
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.55, len), baseMat);
    base.position.set(0, 0.275, len / 2);
    base.castShadow = true;
    base.receiveShadow = true;
    fg.add(base);

    // 上、中、下三道银灰色横铁杆
    [0.72, 1.92, 2.28].forEach((hy) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, len), silverMat);
      rail.position.set(0, hy, len / 2);
      rail.castShadow = true;
      fg.add(rail);
    });

    // 每隔 5 米立一根带小帽的砖/水泥分隔柱
    const bayCount = Math.max(2, Math.round(len / 5.0));
    const colGeo = new THREE.BoxGeometry(0.56, 2.55, 0.56);
    const capGeo = new THREE.BoxGeometry(0.68, 0.14, 0.68);
    for (let i = 0; i <= bayCount; i++) {
      const lz = (len * i) / bayCount;
      const col = new THREE.Mesh(colGeo, postMat);
      col.position.set(0, 1.275, lz);
      col.castShadow = true;
      const cap = new THREE.Mesh(capGeo, baseMat);
      cap.position.set(0, 2.6, lz);
      fg.add(col, cap);
    }

    // 银灰色细密竖向铁栅栏杆 + 顶部小尖头 + 装饰圆环
    const barStep = 0.42;
    const barGeo = new THREE.CylinderGeometry(0.028, 0.028, 1.9, 5);
    const tipGeo = new THREE.ConeGeometry(0.048, 0.16, 4);
    const ringGeo = new THREE.TorusGeometry(0.14, 0.024, 5, 10);
    for (let z = 0.35; z < len - 0.3; z += barStep) {
      // 跳过分隔柱位置
      const modBay = z % (len / bayCount);
      if (modBay < 0.34 || modBay > (len / bayCount) - 0.34) continue;
      const bar = new THREE.Mesh(barGeo, silverMat);
      bar.position.set(0, 1.5, z);
      bar.castShadow = true;
      const tip = new THREE.Mesh(tipGeo, silverMat);
      tip.position.set(0, 2.5, z);
      fg.add(bar, tip);

      if (Math.round(z / barStep) % 2 === 0) {
        const ring = new THREE.Mesh(ringGeo, silverMat);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(0, 2.1, z);
        fg.add(ring);
      }
    }

    groundGroup.add(fg);
  };

  addSilverIronFence(0.866, 0.339, 0.965, 0.339);
}

// =========================================================================
// 4. 构建建筑、设施、烟囱白烟、大院通勤小人
// =========================================================================
function rebuildScene(keepSelectedId = null) {
  while (dynamicGroup.children.length) dynamicGroup.remove(dynamicGroup.children[0]);
  buildingMeshMap.clear();
  envRefs.litMaterials.length = 0;
  envRefs.foliageMaterials.length = 0;
  envRefs.snowMeshes.length = 0;
  envRefs.billboards.length = 0;
  envRefs.flags.length = 0;
  envRefs.smokeEmitters.length = 0;
  envRefs.lampCones.length = 0;

  const W = currentData.meta.worldSize || 600;

  (currentData.buildings || []).forEach((b) => {
    const mesh = buildBuilding(b, W, envRefs);
    dynamicGroup.add(mesh);
    buildingMeshMap.set(b.id, mesh);
  });

  (currentData.props || []).forEach((p) => {
    const mesh = buildProp(p, W, envRefs);
    dynamicGroup.add(mesh);
  });

  // 同步实景画框显隐
  envRefs.billboards.forEach((bb) => { bb.visible = showBillboards; });

  // 保持季节状态
  applySeason(currentSeason, true);

  // 恢复选中框
  if (keepSelectedId && buildingMeshMap.has(keepSelectedId)) {
    selectBuilding(keepSelectedId);
  } else {
    clearSelection();
  }

  // 重建悬浮记忆气泡 DOM
  rebuildPinOverlay();
  // 同步更新底部地标与自定义备注快捷栏
  buildLandmarkBar();
  // 同步刷新大院溜达小人的标注地点巡游清单
  refreshRoamerStops();
  // 更新底部统计
  updateStats();
}

function initLivingAgents() {
  while (agentGroup.children.length) agentGroup.remove(agentGroup.children[0]);
  livingAgents.length = 0;
  const W = currentData.meta.worldSize || 600;

  // 1) 在全院主干道上放置 12 位骑二八大杠的职工
  const bikeRoutes = [
    { u1: 0.354, v1: 0.50, u2: 0.354, v2: 0.95 }, // 厂区西主干道
    { u1: 0.12, v1: 0.322, u2: 0.96, v2: 0.322 }, // 生活区东西主街（直通东西大门）
    { u1: 0.660, v1: 0.48, u2: 0.660, v2: 0.94 }, // 厂区东干道
    { u1: 0.14, v1: 0.746, u2: 0.88, v2: 0.746 }  // 主车间南路
  ];

  for (let i = 0; i < 12; i++) {
    const r = bikeRoutes[i % bikeRoutes.length];
    const p1 = uvToWorld(r.u1, r.v1, W);
    const p2 = uvToWorld(r.u2, r.v2, W);
    const mesh = buildLivingAgent(true);
    agentGroup.add(mesh);
    livingAgents.push({
      mesh,
      points: [p1, p2],
      t: Math.random(),
      dir: Math.random() > 0.5 ? 1 : -1,
      speed: 0.015 + Math.random() * 0.014,
      laneOffset: (Math.random() - 0.5) * 3.8
    });
  }

  // 2) 上班必经之路专项车流：14 位骑二八大杠上下班的工人穿梭于「社区 ↔ 厂中门栅栏门与传达室 ↔ 绕行雕塑与三角花坛 ↔ 厂区车间」
  const commutePaths = [
    // 路线A：生活区中轴路 -> 穿过厂中门(0.436, 0.468) -> 沿雕塑北侧广场绕至西主干道 -> 南厂区主干道
    [
      uvToWorld(0.440, 0.10, W),
      uvToWorld(0.438, 0.322, W),
      uvToWorld(0.436, 0.468, W),
      uvToWorld(0.434, 0.486, W),
      uvToWorld(0.362, 0.486, W),
      uvToWorld(0.355, 0.540, W),
      uvToWorld(0.355, 0.840, W)
    ],
    // 路线B：生活区东西主街东段 -> 拐入厂中门(0.436, 0.468) -> 绕经办公楼前与主车间北路 -> 东车间
    [
      uvToWorld(0.690, 0.322, W),
      uvToWorld(0.440, 0.322, W),
      uvToWorld(0.436, 0.468, W),
      uvToWorld(0.442, 0.505, W),
      uvToWorld(0.442, 0.562, W),
      uvToWorld(0.655, 0.562, W)
    ],
    // 路线C：西北平房区东西主街 -> 拐入厂中门(0.436, 0.468) -> 经雕塑北侧拐向西主干道 -> 西区一/二车间
    [
      uvToWorld(0.180, 0.322, W),
      uvToWorld(0.436, 0.322, W),
      uvToWorld(0.436, 0.468, W),
      uvToWorld(0.432, 0.486, W),
      uvToWorld(0.358, 0.486, W),
      uvToWorld(0.354, 0.562, W),
      uvToWorld(0.180, 0.562, W)
    ]
  ];

  for (let i = 0; i < 14; i++) {
    const pts = commutePaths[i % commutePaths.length];
    const mesh = buildLivingAgent(true);
    agentGroup.add(mesh);
    // 计算折线总长，匀速平滑穿门
    const segLens = [];
    let totalLen = 0;
    for (let k = 0; k < pts.length - 1; k++) {
      const l = Math.hypot(pts[k + 1].x - pts[k].x, pts[k + 1].z - pts[k].z);
      segLens.push(l);
      totalLen += l;
    }
    const dir = i % 2 === 0 ? 1 : -1;
    livingAgents.push({
      mesh,
      points: pts,
      segLens,
      totalLen,
      t: (i / 14 + Math.random() * 0.05) % 1,
      dir,
      speed: (8.5 + (i % 4) * 1.4) / Math.max(1, totalLen), // 真实自行车速度约 8.5~13 m/s
      laneOffset: dir * (1.2 + (i % 3) * 0.75) // 靠右双车道井然有序穿过铁栅栏厂中门！
    });
  }

  // 在生活广场放 4 位散步居民（操场上专门安排 20 名小学生踢足球！）
  const s = { u1: 0.46, v1: 0.385, u2: 0.525, v2: 0.412 };
  for (let i = 0; i < 4; i++) {
    const p1 = uvToWorld(s.u1 + Math.random() * (s.u2 - s.u1), s.v1 + Math.random() * (s.v2 - s.v1), W);
    const p2 = uvToWorld(s.u1 + Math.random() * (s.u2 - s.u1), s.v1 + Math.random() * (s.v2 - s.v1), W);
    const mesh = buildLivingAgent(false);
    agentGroup.add(mesh);
    livingAgents.push({
      mesh,
      points: [p1, p2],
      t: Math.random(),
      dir: 1,
      speed: 0.04 + Math.random() * 0.03,
      laneOffset: 0
    });
  }

  // 初始化操场 20 名小学生 10v10 校园足球赛（红队 10 人 vs 蓝队 10 人 + 黑白足球）
  initSoccerMatch(W);
  // 初始化全院 4 块篮球场，每场 10 人（5v5，共 40 名球员 + 4 颗动态运球/投篮橙色篮球）
  initBasketballMatches(W);
  // 初始化厂区西主干道（通南门）一红一蓝两辆老式公交车往返穿梭
  initVintageBuses(W);
  // 初始化 7排与8排中间胡同里 10 个孩子玩跳绳、跳皮筋、捉迷藏
  initAlleyKidsPlay(W);
  // 初始化 3排与4排中间道路上 14 个孩子放烟花爆竹二踢脚、玩弹珠、玩顶腿游戏
  initEastAlleyKidsPlay(W);
  // 初始化子弟小学两副双杠与体操吊环上正在锻炼玩耍的小学生
  initGymKids(W);
  // 初始化学校门前卖冰棍老奶奶、街上推三轮买煤居民与街头往来行人
  initStreetLife(W);
  // 初始化大礼堂东面《少林寺》售票窗口前排队买票的职工与孩子
  initAuditoriumQueue(W);
  // 初始化大礼堂门口西侧下象棋、东侧打扑克牌的退休老大爷与观棋老街坊
  initAuditoriumElders(W);
  // 初始化在大院各标注地点间悠闲串门溜达的专属小人
  initRoamer(W);

  // 创建玩家漫步小人
  walker.mesh = buildLivingAgent(false);
  // 玩家戴一顶亮色小帽方便辨认
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.36, 0.20, 10),
    new THREE.MeshLambertMaterial({ color: 0xc94935 })
  );
  cap.position.y = 2.18;
  walker.mesh.add(cap);
  walker.mesh.scale.setScalar(1.3);
  walker.mesh.position.copy(walker.pos);
  walker.mesh.visible = false;
  scene.add(walker.mesh);
}

/**
 * 更新轻量级进球/空心入网庆祝闪光环动画（progress ∈ [0, 1]）
 */
function updateGoalBurst(burst, progress) {
  if (!burst) return;
  if (progress <= 0 || progress >= 1) {
    burst.visible = false;
    return;
  }
  burst.visible = true;
  const { ring, ringMat, sparks } = burst.userData;
  const fade = 1 - progress;
  if (ring && ringMat) {
    ring.scale.setScalar(1 + progress * 3.8);
    ringMat.opacity = fade * 0.88;
  }
  if (sparks) {
    for (const sp of sparks) {
      const u = sp.userData;
      const dist = progress * 2.4;
      sp.position.set(
        u.dirX * dist,
        u.dirY * progress * 2.6 - progress * progress * 1.4,
        u.dirZ * dist
      );
      sp.rotation.y = progress * 6;
      sp.scale.setScalar(Math.max(0.01, fade * 1.15));
      sp.material.opacity = fade * 0.95;
    }
  }
}

/**
 * 在子弟小学足球场内安排 20 名小学生（红队 10 人 vs 蓝队 10 人）动态踢球：
 * 每次攻防转换后，进攻方经配合推进至对方禁区起脚爆射入网、守门员飞扑、全队举臂欢呼，
 * 随后中圈开球交换球权，另一方发起反击设法进球！
 */
function initSoccerMatch(W) {
  soccerState.players = [];
  // 足球场实际范围：东西 u: 0.794~0.930，南北 v: 0.398~0.450
  const minPt = uvToWorld(0.794, 0.398, W);
  const maxPt = uvToWorld(0.930, 0.450, W);
  const cx = (minPt.x + maxPt.x) / 2;
  const cz = (minPt.z + maxPt.z) / 2;
  const fw = maxPt.x - minPt.x;
  const fh = maxPt.z - minPt.z;
  soccerState.bounds = { minX: minPt.x, maxX: maxPt.x, minZ: minPt.z, maxZ: maxPt.z, cx, cz, fw, fh };
  // 精确对齐东西两侧足球门中心坐标（p_goal_west u=0.790, p_goal_east u=0.934, v=0.424）
  const gw = uvToWorld(0.790, 0.424, W);
  const ge = uvToWorld(0.934, 0.424, W);
  soccerState.goalWest = new THREE.Vector3(gw.x - 0.55, 1.1, gw.z);
  soccerState.goalEast = new THREE.Vector3(ge.x + 0.55, 1.1, ge.z);

  // 10 人阵型归一化坐标：1 门将 + 3 后卫 + 3 中场 + 3 前锋
  const redFormation = [
    { rx: -0.47, rz: 0.00, keeper: true, role: 'gk' },
    { rx: -0.32, rz: -0.30, role: 'def' }, { rx: -0.34, rz: 0.00, role: 'def' }, { rx: -0.32, rz: 0.30, role: 'def' },
    { rx: -0.14, rz: -0.32, role: 'mid' }, { rx: -0.10, rz: 0.04, role: 'mid' }, { rx: -0.14, rz: 0.32, role: 'mid' },
    { rx: 0.08, rz: -0.24, role: 'fwd' }, { rx: 0.14, rz: 0.00, role: 'fwd' }, { rx: 0.08, rz: 0.24, role: 'fwd' }
  ];
  const blueFormation = [
    { rx: 0.47, rz: 0.00, keeper: true, role: 'gk' },
    { rx: 0.32, rz: -0.30, role: 'def' }, { rx: 0.34, rz: 0.00, role: 'def' }, { rx: 0.32, rz: 0.30, role: 'def' },
    { rx: 0.14, rz: -0.32, role: 'mid' }, { rx: 0.10, rz: -0.04, role: 'mid' }, { rx: 0.14, rz: 0.32, role: 'mid' },
    { rx: -0.08, rz: -0.24, role: 'fwd' }, { rx: -0.14, rz: 0.00, role: 'fwd' }, { rx: -0.08, rz: 0.24, role: 'fwd' }
  ];

  const spawnTeam = (team, form) => {
    form.forEach((slot, idx) => {
      const mesh = buildSoccerPlayer(team, !!slot.keeper);
      const hx = cx + slot.rx * fw;
      const hz = cz + slot.rz * fh;
      mesh.position.set(hx, 0, hz);
      agentGroup.add(mesh);
      soccerState.players.push({
        mesh,
        team,
        role: slot.role,
        isKeeper: !!slot.keeper,
        homeX: hx,
        homeZ: hz,
        speed: slot.keeper ? 6.0 : (slot.role === 'fwd' ? 8.8 : 7.2 + (idx % 3) * 0.6),
        phase: idx * 1.1 + (team === 'blue' ? 0.5 : 0)
      });
    });
  };

  spawnTeam('red', redFormation);
  spawnTeam('blue', blueFormation);

  const ball = buildSoccerBall();
  soccerState.ball = ball;
  soccerState.ballPos.set(cx, 0.42, cz);
  soccerState.ballStart.copy(soccerState.ballPos);
  soccerState.ballTarget.copy(soccerState.ballPos);
  ball.position.copy(soccerState.ballPos);
  agentGroup.add(ball);

  const burst = buildGoalBurstEffect(0xffd24d);
  agentGroup.add(burst);
  soccerState.goalBurst = burst;

  const saveBurst = buildGoalBurstEffect(0x4fd1ff);
  agentGroup.add(saveBurst);
  soccerState.saveBurst = saveBurst;

  // 初始由红队开球进攻东门
  soccerState.attackTeam = 'red';
  soccerState.phase = 'dribble';
  soccerState.shotOutcome = 'goal';
  soccerState.passCount = 0;
  soccerState.carrier = soccerState.players.find((p) => p.team === 'red' && p.role === 'mid') || soccerState.players[5];
  soccerState.receiver = null;
  soccerState.shooter = null;
  soccerState.phaseTimer = 1.1;
}

function updateSoccerMatch(dt, elapsed) {
  if (!soccerState.ball || !soccerState.bounds) return;
  const b = soccerState.bounds;
  const atkDir = soccerState.attackTeam === 'red' ? 1 : -1; // red -> +X 东门，blue -> -X 西门
  const targetGoal = soccerState.attackTeam === 'red' ? soccerState.goalEast : soccerState.goalWest;
  const atkField = soccerState.players.filter((p) => p.team === soccerState.attackTeam && !p.isKeeper);
  const atkFwds = atkField.filter((p) => p.role === 'fwd');

  // 1) 攻防转换一次 -> 配合推进 -> 起脚射门（严格 30% 进球 / 50% 门将神勇飞扑扑救 / 20% 砸中门柱弹出）-> 立即攻防转换！
  if (soccerState.phase === 'dribble') {
    const c = soccerState.carrier || atkField[0];
    const dirX = Math.sin(c.mesh.rotation.y);
    const dirZ = Math.cos(c.mesh.rotation.y);
    soccerState.ballPos.set(
      c.mesh.position.x + dirX * 0.95,
      0.42 + Math.abs(Math.sin(elapsed * 10)) * 0.14,
      c.mesh.position.z + dirZ * 0.95
    );
    soccerState.ball.position.copy(soccerState.ballPos);
    soccerState.ball.rotation.x += dt * 7;

    soccerState.phaseTimer -= dt;
    const distToGoal = Math.abs(targetGoal.x - c.mesh.position.x);
    if (soccerState.phaseTimer <= 0) {
      if (soccerState.passCount < 2 && distToGoal > 16) {
        const candidates = soccerState.passCount === 0
          ? atkField.filter((p) => p !== c && p.role !== 'def')
          : atkFwds.filter((p) => p !== c);
        const rec = candidates.length
          ? candidates[Math.floor(Math.random() * candidates.length)]
          : atkFwds[0];
        soccerState.receiver = rec;
        soccerState.ballStart.copy(soccerState.ballPos);
        const leadX = Math.max(b.minX + 6, Math.min(b.maxX - 6, rec.mesh.position.x + atkDir * 6.5));
        const leadZ = Math.max(b.minZ + 3, Math.min(b.maxZ - 3, rec.mesh.position.z * 0.7 + b.cz * 0.3));
        soccerState.ballTarget.set(leadX, 0.42, leadZ);
        soccerState.passT = 0;
        soccerState.passDur = Math.max(0.65, Math.min(1.2, soccerState.ballStart.distanceTo(soccerState.ballTarget) / 22));
        soccerState.phase = 'pass';
        soccerState.passCount++;
      } else {
        // 突入禁区前沿，起脚劲射！按 30% 进球 / 50% 门将扑救 / 20% 砸柱弹出 随机决出悬念
        soccerState.shooter = c;
        soccerState.ballStart.copy(soccerState.ballPos);
        const roll = Math.random();
        const cornerSign = Math.random() < 0.5 ? -1 : 1;
        if (roll < 0.30) {
          soccerState.shotOutcome = 'goal';
          soccerState.goalCornerZ = b.cz + cornerSign * (1.25 + Math.random() * 1.0);
          soccerState.keeperDiveDir = -cornerSign; // 守门员扑反方向，目送入网
          soccerState.ballTarget.set(targetGoal.x, 1.35 + Math.random() * 0.5, soccerState.goalCornerZ);
        } else if (roll < 0.80) {
          soccerState.shotOutcome = 'saved';
          soccerState.goalCornerZ = b.cz + cornerSign * (1.1 + Math.random() * 1.15);
          soccerState.keeperDiveDir = cornerSign;  // 守门员精准预判同侧飞身鱼跃扑救！
          // 在门线前 1.2m 被守门员一掌扑出
          soccerState.ballTarget.set(targetGoal.x - atkDir * 1.35, 1.25 + Math.random() * 0.45, soccerState.goalCornerZ);
        } else {
          soccerState.shotOutcome = 'post';
          soccerState.goalCornerZ = b.cz + cornerSign * 2.95; // 精准砸中门柱！
          soccerState.keeperDiveDir = cornerSign;
          soccerState.ballTarget.set(targetGoal.x - atkDir * 0.55, 1.7 + Math.random() * 0.5, soccerState.goalCornerZ);
        }
        soccerState.passT = 0;
        soccerState.passDur = Math.max(0.52, Math.min(0.92, soccerState.ballStart.distanceTo(soccerState.ballTarget) / 30));
        soccerState.phase = 'shoot';
      }
    }
  } else if (soccerState.phase === 'pass') {
    soccerState.passT += dt / soccerState.passDur;
    if (soccerState.passT >= 1) {
      soccerState.ballPos.copy(soccerState.ballTarget);
      soccerState.ball.position.copy(soccerState.ballPos);
      soccerState.carrier = soccerState.receiver || atkFwds[0];
      soccerState.phase = 'dribble';
      soccerState.phaseTimer = soccerState.passCount >= 2 ? 1.05 : 0.9;
    } else {
      const t = soccerState.passT;
      soccerState.ballPos.lerpVectors(soccerState.ballStart, soccerState.ballTarget, t);
      soccerState.ballPos.y = 0.42 + Math.sin(t * Math.PI) * 1.5;
      soccerState.ball.position.copy(soccerState.ballPos);
      soccerState.ball.rotation.x += dt * 10;
      soccerState.ball.rotation.z += dt * 6;
    }
  } else if (soccerState.phase === 'shoot') {
    soccerState.passT += dt / soccerState.passDur;
    if (soccerState.passT >= 1) {
      if (soccerState.shotOutcome === 'goal') {
        // ⚽ 30% 球进了！滚网 + 金色闪光 + 全队欢呼
        soccerState.ballPos.set(targetGoal.x, 0.55, soccerState.goalCornerZ);
        soccerState.ball.position.copy(soccerState.ballPos);
        if (soccerState.goalBurst) {
          soccerState.goalBurst.position.set(targetGoal.x - atkDir * 0.8, 1.4, soccerState.goalCornerZ);
        }
        soccerState.phase = 'celebrate';
        soccerState.phaseTimer = 1.85;
      } else {
        // 🧤 守门员神勇扑救弹出 / 砸中立柱弹飞！触发冰蓝扑救特效并斜向弹开
        soccerState.reboundStart.copy(soccerState.ballTarget);
        const sideKick = (soccerState.goalCornerZ >= b.cz ? 1 : -1) * (4.8 + Math.random() * 4.5);
        soccerState.reboundEnd.set(
          Math.max(b.minX + 4, Math.min(b.maxX - 4, targetGoal.x - atkDir * (9 + Math.random() * 6))),
          0.42,
          Math.max(b.minZ + 2, Math.min(b.maxZ - 2, soccerState.goalCornerZ + sideKick))
        );
        if (soccerState.saveBurst) {
          soccerState.saveBurst.position.copy(soccerState.ballTarget);
        }
        soccerState.passT = 0;
        soccerState.passDur = 0.85;
        soccerState.phase = 'deflect';
      }
    } else {
      const t = soccerState.passT;
      soccerState.ballPos.lerpVectors(soccerState.ballStart, soccerState.ballTarget, t);
      soccerState.ballPos.y += Math.sin(t * Math.PI) * 1.3;
      soccerState.ball.position.copy(soccerState.ballPos);
      soccerState.ball.rotation.x += dt * 18;
      soccerState.ball.rotation.z += dt * 12;
    }
  } else if (soccerState.phase === 'deflect') {
    // 扑救/击柱后的弹飞轨迹 + 冰蓝扑救光环 -> 防守方得球立刻攻防转换反击！
    soccerState.passT += dt / soccerState.passDur;
    updateGoalBurst(soccerState.saveBurst, Math.min(1, soccerState.passT * 1.35));
    if (soccerState.passT >= 1) {
      updateGoalBurst(soccerState.saveBurst, 1);
      soccerState.attackTeam = soccerState.attackTeam === 'red' ? 'blue' : 'red';
      soccerState.phase = 'dribble';
      soccerState.passCount = 0;
      const newAtkPlayers = soccerState.players.filter((p) => p.team === soccerState.attackTeam && !p.isKeeper);
      // 由离落点最近的反击方后卫/中场接球发动快攻！
      let nearest = newAtkPlayers[0], bestD = Infinity;
      for (const p of newAtkPlayers) {
        const d = Math.hypot(p.mesh.position.x - soccerState.reboundEnd.x, p.mesh.position.z - soccerState.reboundEnd.z);
        if (d < bestD) { bestD = d; nearest = p; }
      }
      soccerState.carrier = nearest;
      soccerState.receiver = null;
      soccerState.shooter = null;
      soccerState.phaseTimer = 1.05;
      soccerState.ballPos.copy(soccerState.reboundEnd);
      soccerState.ball.position.copy(soccerState.ballPos);
      if (nearest) {
        nearest.mesh.position.set(soccerState.reboundEnd.x, 0, soccerState.reboundEnd.z);
      }
    } else {
      const t = soccerState.passT;
      soccerState.ballPos.lerpVectors(soccerState.reboundStart, soccerState.reboundEnd, t);
      soccerState.ballPos.y = 0.42 + Math.sin(t * Math.PI) * (soccerState.shotOutcome === 'post' ? 2.6 : 1.9);
      soccerState.ball.position.copy(soccerState.ballPos);
      soccerState.ball.rotation.x -= dt * 14;
      soccerState.ball.rotation.z += dt * 10;
    }
  } else if (soccerState.phase === 'celebrate') {
    soccerState.phaseTimer -= dt;
    const progress = 1 - Math.max(0, soccerState.phaseTimer) / 1.85;
    updateGoalBurst(soccerState.goalBurst, Math.min(1, progress * 1.35));
    const netBounce = Math.abs(Math.sin(progress * Math.PI * 3)) * Math.max(0, 1 - progress * 1.8) * 0.65;
    soccerState.ball.position.set(targetGoal.x, 0.42 + netBounce, soccerState.goalCornerZ);

    if (soccerState.phaseTimer <= 0) {
      updateGoalBurst(soccerState.goalBurst, 1);
      // 中圈开球！攻防转换，轮到另一队进攻
      soccerState.attackTeam = soccerState.attackTeam === 'red' ? 'blue' : 'red';
      soccerState.phase = 'dribble';
      soccerState.passCount = 0;
      const newAtkMid = soccerState.players.find((p) => p.team === soccerState.attackTeam && p.role === 'mid')
        || soccerState.players.find((p) => p.team === soccerState.attackTeam && !p.isKeeper);
      soccerState.carrier = newAtkMid;
      soccerState.receiver = null;
      soccerState.shooter = null;
      soccerState.phaseTimer = 1.05;
      soccerState.ballPos.set(b.cx, 0.42, b.cz);
      soccerState.ball.position.copy(soccerState.ballPos);
      if (newAtkMid) {
        newAtkMid.mesh.position.set(b.cx - (soccerState.attackTeam === 'red' ? 1.2 : -1.2), 0, b.cz);
      }
    }
  }

  // 2) 驱动 20 名球员跑位、冲刺带球、守门员飞身侧扑与扑救振臂/进球欢呼！
  const bp = soccerState.ballPos;
  let closestDef = null, minDefD = Infinity;
  for (const p of soccerState.players) {
    if (p.isKeeper || p.team === soccerState.attackTeam) continue;
    const d = Math.hypot(p.mesh.position.x - bp.x, p.mesh.position.z - bp.z);
    if (d < minDefD) { minDefD = d; closestDef = p; }
  }

  for (const p of soccerState.players) {
    const isOffense = p.team === soccerState.attackTeam;
    const isDefendingGk = p.isKeeper && !isOffense;

    if (soccerState.phase === 'celebrate') {
      p.mesh.rotation.z = 0;
      if (isOffense) {
        const hop = Math.abs(Math.sin(elapsed * 9.5 + p.phase));
        p.mesh.position.y = hop * (p === soccerState.shooter ? 0.72 : 0.42);
        p.mesh.rotation.y = Math.atan2(targetGoal.x - p.mesh.position.x, b.cz - p.mesh.position.z);
        p.mesh.userData.legL.rotation.x = 0;
        p.mesh.userData.legR.rotation.x = 0;
        if (p.mesh.userData.armL && p.mesh.userData.armR) {
          p.mesh.userData.armL.rotation.x = -2.65;
          p.mesh.userData.armR.rotation.x = -2.65;
          p.mesh.userData.armL.rotation.z = 0.35;
          p.mesh.userData.armR.rotation.z = -0.35;
        }
      } else {
        p.mesh.position.y = 0;
        if (p.mesh.userData.armL && p.mesh.userData.armR) {
          p.mesh.userData.armL.rotation.x = -0.2;
          p.mesh.userData.armR.rotation.x = -0.2;
          p.mesh.userData.armL.rotation.z = 0.3;
          p.mesh.userData.armR.rotation.z = -0.3;
        }
      }
      continue;
    }

    p.mesh.position.y = 0;
    p.mesh.rotation.z = 0;

    let tx, tz;
    if (p.isKeeper) {
      tx = p.homeX;
      if (isDefendingGk && (soccerState.phase === 'shoot' || soccerState.phase === 'deflect')) {
        // 守门员全力鱼跃飞扑扑救！扑救成功时身体水平飞出托球随后起身振臂
        const isDeflect = soccerState.phase === 'deflect';
        const diveT = isDeflect ? Math.max(0, 1 - soccerState.passT * 1.4) : Math.min(1, soccerState.passT * 1.25);
        tz = b.cz + soccerState.keeperDiveDir * diveT * (soccerState.shotOutcome === 'saved' ? 2.15 : 2.5);
        p.mesh.position.y = Math.sin(diveT * Math.PI) * 0.65;
        p.mesh.rotation.z = -soccerState.keeperDiveDir * diveT * 1.05;
        if (p.mesh.userData.armL && p.mesh.userData.armR) {
          p.mesh.userData.armL.rotation.x = -2.5;
          p.mesh.userData.armR.rotation.x = -2.5;
        }
      } else {
        tz = b.cz + Math.max(-2.8, Math.min(2.8, (bp.z - b.cz) * 0.55));
      }
    } else if (p === soccerState.carrier && soccerState.phase === 'dribble') {
      tx = targetGoal.x - atkDir * (soccerState.passCount >= 2 ? 10.5 : 18.0);
      tz = b.cz + Math.sin(elapsed * 1.6 + p.phase) * 4.5;
    } else if (p === soccerState.receiver && soccerState.phase === 'pass') {
      tx = soccerState.ballTarget.x;
      tz = soccerState.ballTarget.z;
    } else if (p === closestDef) {
      tx = bp.x + atkDir * 2.0;
      tz = bp.z;
    } else {
      const shiftX = atkDir * (isOffense ? 11.0 : 5.5) + (bp.x - b.cx) * 0.35;
      tx = p.homeX + shiftX + Math.sin(elapsed * 1.2 + p.phase) * 2.2;
      tz = p.homeZ + (bp.z - b.cz) * 0.32 + Math.cos(elapsed * 1.1 + p.phase) * 2.0;
      tx = Math.max(b.minX + 3.5, Math.min(b.maxX - 3.5, tx));
      tz = Math.max(b.minZ + 1.8, Math.min(b.maxZ - 1.8, tz));
    }

    const dx = tx - p.mesh.position.x;
    const dz = tz - p.mesh.position.z;
    const dist = Math.hypot(dx, dz);
    if (dist > 0.35) {
      const boost = (p === soccerState.carrier || p === soccerState.receiver) ? 1.38 : 1.0;
      const step = Math.min(dist, p.speed * boost * dt);
      p.mesh.position.x += (dx / dist) * step;
      p.mesh.position.z += (dz / dist) * step;
      p.mesh.rotation.y = Math.atan2(dx, dz);
      const swing = Math.sin(elapsed * 12 + p.phase) * 0.62;
      p.mesh.userData.legL.rotation.x = swing;
      p.mesh.userData.legR.rotation.x = -swing;
      if (p.mesh.userData.armL && p.mesh.userData.armR) {
        p.mesh.userData.armL.rotation.x = -swing * 0.85;
        p.mesh.userData.armR.rotation.x = swing * 0.85;
        p.mesh.userData.armL.rotation.z = 0.14;
        p.mesh.userData.armR.rotation.z = -0.14;
      }
    } else {
      p.mesh.rotation.y = Math.atan2(bp.x - p.mesh.position.x, bp.z - p.mesh.position.z);
      p.mesh.userData.legL.rotation.x = 0;
      p.mesh.userData.legR.rotation.x = 0;
      if (p.mesh.userData.armL && p.mesh.userData.armR) {
        p.mesh.userData.armL.rotation.x = p.isKeeper ? -0.95 : 0;
        p.mesh.userData.armR.rotation.x = p.isKeeper ? -0.95 : 0;
        p.mesh.userData.armL.rotation.z = p.isKeeper ? 0.65 : 0.12;
        p.mesh.userData.armR.rotation.z = p.isKeeper ? -0.65 : -0.12;
      }
    }
  }
}

/**
 * 为全院 4 块篮球场各安排 10 名球员（5v5 攻防对决）：
 * 每次攻防转换后，进攻方快攻推进 -> 配合传球 -> 起跳高弧线投篮空心入网 -> 篮网下方闪现进球光环并落地弹起 -> 交换球权反击！
 */
function initBasketballMatches(W) {
  basketballCourtsState.length = 0;

  // 全院 4 块标准水泥篮球场精确范围与篮架位置（精确对齐 community.json 中 basketball_hoop 坐标）
  const courts = [
    { name: '小学1号场', u1: 0.896, u2: 0.9145, v1: 0.347, v2: 0.377, hu: 0.9052, hvn: 0.344, hvs: 0.380, teamA: 0xd94334, teamB: 0x2d6ec4, scale: 0.95 },
    { name: '小学2号场', u1: 0.9255, u2: 0.944, v1: 0.347, v2: 0.377, hu: 0.9349, hvn: 0.344, hvs: 0.380, teamA: 0x3b8c5c, teamB: 0xe3902c, scale: 0.95 },
    { name: '广场西灯光场', u1: 0.4645, u2: 0.4855, v1: 0.354, v2: 0.389, hu: 0.4750, hvn: 0.3515, hvs: 0.3915, teamA: 0xc83f32, teamB: 0x2e64b8, scale: 1.14 },
    { name: '广场东灯光场', u1: 0.4975, u2: 0.5185, v1: 0.354, v2: 0.389, hu: 0.5080, hvn: 0.3515, hvs: 0.3915, teamA: 0x2b7a78, teamB: 0xd99b26, scale: 1.14 }
  ];

  const formA = [
    { rx: 0.00, rz: -0.08 }, { rx: -0.34, rz: -0.18 }, { rx: 0.34, rz: -0.18 },
    { rx: -0.22, rz: -0.34 }, { rx: 0.22, rz: -0.34 }
  ];
  const formB = [
    { rx: 0.00, rz: 0.08 }, { rx: -0.32, rz: 0.16 }, { rx: 0.32, rz: 0.16 },
    { rx: -0.20, rz: 0.32 }, { rx: 0.20, rz: 0.32 }
  ];

  courts.forEach((cfg, cIdx) => {
    const pMin = uvToWorld(cfg.u1, cfg.v1, W);
    const pMax = uvToWorld(cfg.u2, cfg.v2, W);
    const cx = (pMin.x + pMax.x) / 2;
    const cz = (pMin.z + pMax.z) / 2;
    const cw = pMax.x - pMin.x;
    const ch = pMax.z - pMin.z;

    // 篮圈实际中心世界坐标（与 builders.js rim 局部 z=+0.62, y=3.22 严丝合缝）
    const hnBase = uvToWorld(cfg.hu, cfg.hvn, W);
    const hsBase = uvToWorld(cfg.hu, cfg.hvs, W);
    const hoopNorth = new THREE.Vector3(hnBase.x, 3.22, hnBase.z + 0.62);
    const hoopSouth = new THREE.Vector3(hsBase.x, 3.22, hsBase.z - 0.62);

    const players = [];
    const spawnSide = (teamIdx, form, shirtHex, shortHex) => {
      form.forEach((slot, idx) => {
        const mesh = buildBasketballPlayer(shirtHex, shortHex, cfg.scale);
        const hx = cx + slot.rx * cw;
        const hz = cz + slot.rz * ch;
        mesh.position.set(hx, 0, hz);
        agentGroup.add(mesh);
        players.push({
          mesh,
          team: teamIdx,
          roleIdx: idx,
          rx: slot.rx,
          rz: slot.rz,
          speed: 5.4 + (idx % 3) * 0.7,
          phase: cIdx * 1.7 + teamIdx * 2.1 + idx * 0.9
        });
      });
    };

    spawnSide(0, formA, cfg.teamA, 0x29323a);
    spawnSide(1, formB, cfg.teamB, 0xf3efe6);

    const ball = buildBasketball();
    ball.position.set(cx, 1.2, cz);
    agentGroup.add(ball);

    const burst = buildGoalBurstEffect(0xffaa33);
    agentGroup.add(burst);
    const blockBurst = buildGoalBurstEffect(0x4fd1ff);
    agentGroup.add(blockBurst);

    basketballCourtsState.push({
      bounds: { minX: pMin.x, maxX: pMax.x, minZ: pMin.z, maxZ: pMax.z, cx, cz, cw, ch },
      hoopNorth,
      hoopSouth,
      players,
      ball,
      goalBurst: burst,
      blockBurst,
      attackTeam: cIdx % 2, // 0 攻北筐(-Z)，1 攻南筐(+Z)
      carrierIdx: cIdx % 2 === 0 ? 0 : 5,
      blockerIdx: cIdx % 2 === 0 ? 5 : 0,
      mode: 'dribble',      // 'dribble' | 'pass' | 'shoot_arc' | 'swish_drop' | 'block_deflect' | 'rim_bounce' | 'celebrate'
      shotOutcome: 'swish', // 'swish'(30%进球) | 'blocked'(35%霸气大帽) | 'rim_bounce'(35%砸筐打铁)
      passCount: 0,
      timer: 0.9 + cIdx * 0.35,
      flightT: 0,
      flightDur: 0.75,
      flightStart: new THREE.Vector3(cx, 1.2, cz),
      flightEnd: new THREE.Vector3(cx, 1.2, cz),
      reboundStart: new THREE.Vector3(cx, 2.5, cz),
      reboundEnd: new THREE.Vector3(cx, 0.36, cz),
      activeHoop: cIdx % 2 === 0 ? hoopNorth : hoopSouth,
      nextCarrierIdx: 0
    });
  });
}

function updateBasketballMatches(dt, elapsed) {
  for (const st of basketballCourtsState) {
    const b = st.bounds;
    const atkDir = st.attackTeam === 0 ? -1 : 1; // -1 攻北筐，+1 攻南筐
    const targetHoop = st.attackTeam === 0 ? st.hoopNorth : st.hoopSouth;

    // 1) 更新 10 名球员的 5v5 攻防跑位、起跳投篮、防守高跳追身大帽盖帽与庆祝
    st.players.forEach((p, idx) => {
      const isOffense = p.team === st.attackTeam;

      if (st.mode === 'celebrate') {
        if (isOffense) {
          const hop = Math.abs(Math.sin(elapsed * 10 + p.phase));
          p.mesh.position.y = hop * (idx === st.carrierIdx ? 0.58 : 0.32);
          p.mesh.userData.armL.rotation.x = -2.5;
          p.mesh.userData.armR.rotation.x = -2.5;
        } else {
          p.mesh.position.y = 0;
          p.mesh.userData.armL.rotation.x = -0.3;
          p.mesh.userData.armR.rotation.x = -0.3;
        }
        p.mesh.userData.legL.rotation.x = 0;
        p.mesh.userData.legR.rotation.x = 0;
        return;
      }

      const baseZOffset = atkDir * (isOffense ? b.ch * 0.24 : b.ch * 0.29);
      const spreadX = p.rx * b.cw * (isOffense ? 0.92 : 0.72);
      const spreadZ = Math.abs(p.rz) * b.ch * 0.56 * atkDir;

      let tx = b.cx + spreadX + Math.sin(elapsed * 1.45 + p.phase) * 1.15;
      let tz = b.cz + baseZOffset * 0.36 + spreadZ + Math.cos(elapsed * 1.3 + p.phase) * 1.05;

      // 控球者压向三分弧/篮下准备出手
      if (idx === st.carrierIdx && st.mode === 'dribble') {
        tx = b.cx + Math.sin(elapsed * 1.3 + p.phase) * (b.cw * 0.24);
        tz = b.cz + atkDir * (b.ch * (st.passCount >= 1 ? 0.30 : 0.16));
      }
      // 盖帽防守手积极紧逼到射手身前准备封盖！
      if (idx === st.blockerIdx && (st.mode === 'dribble' || st.mode === 'shoot_arc')) {
        const shooter = st.players[st.carrierIdx];
        if (shooter) {
          tx = shooter.mesh.position.x + (targetHoop.x - shooter.mesh.position.x) * 0.24;
          tz = shooter.mesh.position.z + (targetHoop.z - shooter.mesh.position.z) * 0.24;
        }
      }

      tx = Math.max(b.minX + 0.75, Math.min(b.maxX - 0.75, tx));
      tz = Math.max(b.minZ + 1.0, Math.min(b.maxZ - 1.0, tz));

      const dx = tx - p.mesh.position.x;
      const dz = tz - p.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.2) {
        const step = Math.min(dist, p.speed * (idx === st.blockerIdx ? 1.25 : 1.0) * dt);
        p.mesh.position.x += (dx / dist) * step;
        p.mesh.position.z += (dz / dist) * step;
        p.mesh.rotation.y = Math.atan2(dx, dz);
        const swing = Math.sin(elapsed * 10.5 + p.phase) * 0.48;
        p.mesh.userData.legL.rotation.x = swing;
        p.mesh.userData.legR.rotation.x = -swing;
      } else {
        p.mesh.rotation.y = Math.atan2(targetHoop.x - p.mesh.position.x, targetHoop.z - p.mesh.position.z);
        p.mesh.userData.legL.rotation.x = 0;
        p.mesh.userData.legR.rotation.x = 0;
      }

      // 射手起跳投篮 vs 防守者纵身跃起送上血帽封盖！
      if (idx === st.carrierIdx && st.mode === 'shoot_arc' && st.flightT < 0.42) {
        p.mesh.rotation.y = Math.atan2(targetHoop.x - p.mesh.position.x, targetHoop.z - p.mesh.position.z);
        p.mesh.position.y = Math.sin((st.flightT / 0.42) * Math.PI) * 0.82;
        p.mesh.userData.armL.rotation.x = -2.55;
        p.mesh.userData.armR.rotation.x = -2.55;
      } else if (idx === st.blockerIdx && ((st.mode === 'shoot_arc' && st.flightT < 0.48) || (st.mode === 'block_deflect' && st.flightT < 0.45))) {
        const shooter = st.players[st.carrierIdx];
        if (shooter) p.mesh.rotation.y = Math.atan2(shooter.mesh.position.x - p.mesh.position.x, shooter.mesh.position.z - p.mesh.position.z);
        const jumpP = st.mode === 'shoot_arc' ? Math.min(1, st.flightT / 0.36) : Math.max(0, 1 - st.flightT / 0.45);
        p.mesh.position.y = Math.sin(jumpP * Math.PI * 0.5) * (st.shotOutcome === 'blocked' ? 1.08 : 0.72);
        p.mesh.userData.armL.rotation.x = -2.85;
        p.mesh.userData.armR.rotation.x = -2.85;
      } else {
        p.mesh.position.y = 0;
        const armRaise = !isOffense ? -1.15 + Math.sin(elapsed * 4 + p.phase) * 0.25 : -0.45;
        p.mesh.userData.armL.rotation.x = armRaise;
        p.mesh.userData.armR.rotation.x = idx === st.carrierIdx ? -0.7 + Math.sin(elapsed * 14) * 0.35 : armRaise;
      }
    });

    // 2) 攻防转换一次 -> 运球推进 + 传球 -> 起跳投篮（严格 30% 进球 / 35% 追身大帽 / 35% 砸筐打铁抢板）-> 立即攻防转换！
    const carrier = st.players[st.carrierIdx];
    if (st.mode === 'dribble') {
      const bounce = Math.abs(Math.sin(elapsed * 9.5 + st.carrierIdx)) * 1.05;
      const dirX = Math.sin(carrier.mesh.rotation.y);
      const dirZ = Math.cos(carrier.mesh.rotation.y);
      st.ball.position.set(
        carrier.mesh.position.x + dirX * 0.62,
        0.36 + bounce,
        carrier.mesh.position.z + dirZ * 0.62
      );
      st.timer -= dt;
      if (st.timer <= 0) {
        st.flightStart.copy(st.ball.position);
        st.flightT = 0;
        if (st.passCount < 1) {
          st.mode = 'pass';
          st.flightDur = 0.52;
          const baseIdx = st.attackTeam === 0 ? 0 : 5;
          const nextIdx = baseIdx + ((st.carrierIdx - baseIdx + 1 + Math.floor(Math.random() * 4)) % 5);
          st.nextCarrierIdx = nextIdx;
          const mate = st.players[nextIdx];
          st.flightEnd.set(mate.mesh.position.x, 1.35, mate.mesh.position.z);
          st.passCount++;
        } else {
          // 选出最近防守队员作为本回合封盖大帽手
          const defBase = st.attackTeam === 0 ? 5 : 0;
          let bestDef = defBase, bestD = Infinity;
          for (let k = defBase; k < defBase + 5; k++) {
            const dp = st.players[k];
            const d = Math.hypot(dp.mesh.position.x - carrier.mesh.position.x, dp.mesh.position.z - carrier.mesh.position.z);
            if (d < bestD) { bestD = d; bestDef = k; }
          }
          st.blockerIdx = bestDef;
          st.activeHoop = targetHoop;
          // 严格 30% 进球 / 35% 霸气大帽扇飞 / 35% 砸筐打铁抢板
          const roll = Math.random();
          st.shotOutcome = roll < 0.30 ? 'swish' : (roll < 0.65 ? 'blocked' : 'rim_bounce');
          st.mode = 'shoot_arc';
          st.flightDur = 0.90;
          const rimJitterX = st.shotOutcome === 'rim_bounce' ? (Math.random() < 0.5 ? -0.36 : 0.36) : 0;
          st.flightEnd.set(targetHoop.x + rimJitterX, targetHoop.y + 0.18, targetHoop.z);
        }
      }
    } else if (st.mode === 'pass') {
      st.flightT += dt / st.flightDur;
      if (st.flightT >= 1) {
        st.carrierIdx = st.nextCarrierIdx;
        st.mode = 'dribble';
        st.timer = 0.95 + Math.random() * 0.5;
      } else {
        st.ball.position.lerpVectors(st.flightStart, st.flightEnd, st.flightT);
        st.ball.position.y += Math.sin(st.flightT * Math.PI) * 1.25;
        st.ball.rotation.x += dt * 9;
      }
    } else if (st.mode === 'shoot_arc') {
      st.flightT += dt / st.flightDur;
      // 🖐️ 35% 霸气大帽！当球飞到出手上升段 t >= 0.34 时被高跳防守队员一巴掌扇飞！
      if (st.shotOutcome === 'blocked' && st.flightT >= 0.34) {
        st.reboundStart.copy(st.ball.position);
        const sideDir = Math.random() < 0.5 ? -1 : 1;
        st.reboundEnd.set(
          Math.max(b.minX + 0.9, Math.min(b.maxX - 0.9, st.ball.position.x + sideDir * (3.2 + Math.random() * 2.2))),
          0.36,
          Math.max(b.minZ + 1.2, Math.min(b.maxZ - 1.2, st.ball.position.z - atkDir * (3.8 + Math.random() * 2.8)))
        );
        if (st.blockBurst) {
          st.blockBurst.position.copy(st.ball.position);
        }
        st.mode = 'block_deflect';
        st.flightT = 0;
        st.flightDur = 0.72;
      } else if (st.flightT >= 1) {
        if (st.shotOutcome === 'swish') {
          // 🏀 30% 空心入网！垂直刷网坠落 + 金色光环
          st.mode = 'swish_drop';
          st.flightT = 0;
          st.flightDur = 0.58;
          if (st.goalBurst) {
            st.goalBurst.position.set(st.activeHoop.x, st.activeHoop.y - 0.15, st.activeHoop.z);
          }
        } else {
          // 🧱 35% 投篮砸筐打铁弹出！向篮下外侧弹飞由防守抢篮板
          st.reboundStart.copy(st.flightEnd);
          st.reboundEnd.set(
            Math.max(b.minX + 0.9, Math.min(b.maxX - 0.9, st.activeHoop.x + (Math.random() - 0.5) * 4.6)),
            0.36,
            Math.max(b.minZ + 1.2, Math.min(b.maxZ - 1.2, st.activeHoop.z - atkDir * (2.6 + Math.random() * 2.5)))
          );
          st.mode = 'rim_bounce';
          st.flightT = 0;
          st.flightDur = 0.68;
        }
      } else {
        st.ball.position.lerpVectors(st.flightStart, st.flightEnd, st.flightT);
        st.ball.position.y += Math.sin(st.flightT * Math.PI) * 2.85;
        st.ball.rotation.x += dt * 13;
      }
    } else if (st.mode === 'swish_drop') {
      st.flightT += dt / st.flightDur;
      updateGoalBurst(st.goalBurst, Math.min(1, st.flightT));
      if (st.flightT >= 1) {
        updateGoalBurst(st.goalBurst, 1);
        st.mode = 'celebrate';
        st.timer = 0.85;
      } else {
        const t = st.flightT;
        let y;
        if (t < 0.65) {
          const k = t / 0.65;
          y = st.activeHoop.y + 0.18 - k * k * (st.activeHoop.y - 0.18);
        } else {
          const k = (t - 0.65) / 0.35;
          y = 0.36 + Math.sin(k * Math.PI) * 0.92;
        }
        st.ball.position.set(st.activeHoop.x, y, st.activeHoop.z);
        st.ball.rotation.x += dt * 6;
      }
    } else if (st.mode === 'block_deflect' || st.mode === 'rim_bounce') {
      st.flightT += dt / st.flightDur;
      if (st.mode === 'block_deflect') updateGoalBurst(st.blockBurst, Math.min(1, st.flightT * 1.4));
      if (st.flightT >= 1) {
        updateGoalBurst(st.blockBurst, 1);
        // 攻防转换！防守方收下盖帽球 / 保护下后场篮板立即发动反击！
        st.attackTeam = 1 - st.attackTeam;
        st.passCount = 0;
        st.carrierIdx = st.attackTeam === 0 ? Math.floor(Math.random() * 5) : 5 + Math.floor(Math.random() * 5);
        st.mode = 'dribble';
        st.timer = 1.05 + Math.random() * 0.45;
      } else {
        const t = st.flightT;
        st.ball.position.lerpVectors(st.reboundStart, st.reboundEnd, t);
        st.ball.position.y = Math.max(0.36, st.ball.position.y + Math.sin(t * Math.PI) * (st.mode === 'block_deflect' ? 1.45 : 1.75));
        st.ball.rotation.x -= dt * 15;
        st.ball.rotation.z += dt * 9;
      }
    } else if (st.mode === 'celebrate') {
      st.timer -= dt;
      if (st.timer <= 0) {
        // 进球后底线发球，攻防转换！
        st.attackTeam = 1 - st.attackTeam;
        st.passCount = 0;
        st.carrierIdx = st.attackTeam === 0 ? Math.floor(Math.random() * 5) : 5 + Math.floor(Math.random() * 5);
        st.mode = 'dribble';
        st.timer = 1.15 + Math.random() * 0.45;
      }
    }
  }
}

/**
 * 在厂区西主干道（红框：北起厂区分界大道、经南门圆形小转盘、穿南大门红门楼往返）
 * 安排一红一蓝两辆老式国营公交车靠右双车道往返穿梭
 */
function initVintageBuses(W) {
  vintageBuses.length = 0;
  busLitMaterials.length = 0;
  busHeadlightCones.length = 0;

  // 闭合平滑往返轨道（靠右行驶 + 逆时针优雅绕行南门小转盘 + 穿南大门门楼 + 南北两端平滑调头）
  const loopUV = [
    // 北端路口（红框顶边内侧，距分界围墙留足安全距离）向南切入西车道
    [0.354, 0.484],
    [0.349, 0.496],
    [0.349, 0.530],
    [0.349, 0.625],
    [0.349, 0.725],
    [0.349, 0.812],
    // 逆时针贴西外弧优雅绕过南门圆形小转盘（圆心 0.350, 0.852，零穿模）
    [0.340, 0.830],
    [0.3328, 0.852],
    [0.340, 0.874],
    [0.349, 0.890],
    // 沿南段西车道穿过南大门红门楼，在门外厂南环路平滑调头
    [0.349, 0.935],
    [0.349, 0.962],
    [0.3515, 0.974],
    [0.354, 0.978],
    [0.3565, 0.974],
    // 切入东车道向北穿回南大门红门楼
    [0.359, 0.962],
    [0.359, 0.935],
    [0.359, 0.890],
    // 逆时针贴东外弧绕过南门圆形小转盘
    [0.367, 0.872],
    [0.369, 0.852],
    [0.367, 0.832],
    [0.359, 0.812],
    // 沿厂区主干道东车道笔直向北返回北端路口
    [0.359, 0.725],
    [0.359, 0.625],
    [0.359, 0.530],
    [0.359, 0.496]
  ];

  const ctrlPts = loopUV.map(([u, v]) => {
    const p = uvToWorld(u, v, W);
    return new THREE.Vector3(p.x, 0, p.z);
  });
  const curve = new THREE.CatmullRomCurve3(ctrlPts, true, 'centripetal', 0.5);
  const totalLen = curve.getLength();

  const configs = [
    { color: 'red', startU: 0.14, speedMps: 15.2 },  // 红色 1 路老公交：初始在北段向南驶来
    { color: 'blue', startU: 0.64, speedMps: 14.6 }  // 蓝色通勤班车：初始在南段向北驶来，与红车精彩对向错车
  ];

  configs.forEach((cfg, idx) => {
    const mesh = buildVintageBus(cfg.color);
    agentGroup.add(mesh);

    if (mesh.userData.litMaterials) busLitMaterials.push(...mesh.userData.litMaterials);
    if (mesh.userData.headlightCones) busHeadlightCones.push(...mesh.userData.headlightCones);

    const pos = curve.getPointAt(cfg.startU);
    const tan = curve.getTangentAt(cfg.startU);
    mesh.position.copy(pos);
    mesh.rotation.y = Math.atan2(tan.x, tan.z);

    vintageBuses.push({
      mesh,
      curve,
      totalLen,
      u: cfg.startU,
      speedMps: cfg.speedMps,
      phase: idx * 2.1
    });
  });
}

function updateVintageBuses(dt, elapsed) {
  if (!vintageBuses.length) return;
  const wheelRadius = 0.62;
  for (const bus of vintageBuses) {
    const distStep = bus.speedMps * dt;
    bus.u = (bus.u + distStep / bus.totalLen) % 1;

    const pos = bus.curve.getPointAt(bus.u);
    const tan = bus.curve.getTangentAt(bus.u);
    bus.mesh.position.set(pos.x, 0, pos.z);
    bus.mesh.rotation.y = Math.atan2(tan.x, tan.z);

    // 4 个车轮按真实线速度向前滚转
    const wheelAngleDelta = distStep / wheelRadius;
    if (bus.mesh.userData.wheels) {
      for (const wg of bus.mesh.userData.wheels) {
        wg.rotation.x += wheelAngleDelta;
      }
    }
    // 细微的老式钢板弹簧悬架律动感
    if (bus.mesh.userData.bodyGroup) {
      bus.mesh.userData.bodyGroup.position.y = Math.sin(elapsed * 9.5 + bus.phase) * 0.035;
    }
  }
}

/**
 * 在居民区 7排（u1=0.354）与 8排（u2=0.340）中间的宽敞胡同（u≈0.347, 宽约 7.9m）
 * 安排 10 个童年小伙伴：跳大绳（3人）+ 跳皮筋（3人）+ 胡同捉迷藏（4人）
 */
function initAlleyKidsPlay(W) {
  // ---- 1) 跳大绳组（3 人：2 摇绳 + 1 跳绳 + 动态弧形大跳绳）----
  const jrCenter = uvToWorld(0.347, 0.236, W);
  const turnerN = buildPlayChild({ shirtHex: 0xe66543, pantsHex: 0x2f5378, isGirl: true, scale: 1.0 });
  turnerN.position.set(jrCenter.x, 0, jrCenter.z - 2.45);
  turnerN.rotation.y = 0;

  const turnerS = buildPlayChild({ shirtHex: 0x3b86b8, pantsHex: 0x374756, hasCap: true, capHex: 0xd94b38, scale: 1.02 });
  turnerS.position.set(jrCenter.x, 0, jrCenter.z + 2.45);
  turnerS.rotation.y = Math.PI;

  const jumper = buildPlayChild({ shirtHex: 0xf0b93c, pantsHex: 0x2e4e6e, isGirl: true, scale: 0.96 });
  jumper.position.set(jrCenter.x, 0, jrCenter.z);
  jumper.rotation.y = Math.PI * 0.5;

  // 实体可见大跳绳（16 段圆润绳节，甩动弧线一眼清晰！）
  const ropeSegs = [];
  const ropeMat = new THREE.MeshLambertMaterial({ color: 0xf7e6c4 });
  const ropeCount = 16;
  for (let i = 0; i < ropeCount; i++) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 6), ropeMat);
    agentGroup.add(seg);
    ropeSegs.push(seg);
  }
  agentGroup.add(turnerN, turnerS, jumper);
  alleyKidsState.jumpRope = {
    center: jrCenter,
    turnerN,
    turnerS,
    jumper,
    ropeSegs
  };

  // ---- 2) 跳皮筋组（3 人：2 撑皮筋女孩 + 1 跳皮筋女孩 + 两条彩色弹性皮筋）----
  const rbCenter = uvToWorld(0.347, 0.194, W);
  const holderN = buildPlayChild({ shirtHex: 0xe87b8c, pantsHex: 0x3c5273, isGirl: true, scale: 0.98 });
  holderN.position.set(rbCenter.x, 0, rbCenter.z - 2.35);
  holderN.rotation.y = 0;
  holderN.userData.legL.rotation.z = -0.18;
  holderN.userData.legR.rotation.z = 0.18;

  const holderS = buildPlayChild({ shirtHex: 0x5aa676, pantsHex: 0x3a4a63, isGirl: true, scale: 0.98 });
  holderS.position.set(rbCenter.x, 0, rbCenter.z + 2.35);
  holderS.rotation.y = Math.PI;
  holderS.userData.legL.rotation.z = -0.18;
  holderS.userData.legR.rotation.z = 0.18;

  const rbJumper = buildPlayChild({ shirtHex: 0xd9483b, pantsHex: 0x2b4d70, isGirl: true, scale: 0.95 });
  rbJumper.position.set(rbCenter.x, 0, rbCenter.z);
  rbJumper.rotation.y = Math.PI * 0.5;

  // 两条彩色橡皮筋（左右各 2 段折线圆柱，随踩压弹性下沉）
  const bandMats = [
    new THREE.MeshLambertMaterial({ color: 0xf46c85 }),
    new THREE.MeshLambertMaterial({ color: 0xf7cf47 })
  ];
  const bands = bandMats.map((mat) => {
    const segA = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1, 6), mat);
    const segB = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1, 6), mat);
    agentGroup.add(segA, segB);
    return { segA, segB };
  });
  agentGroup.add(holderN, holderS, rbJumper);
  alleyKidsState.rubberBand = {
    center: rbCenter,
    holderN,
    holderS,
    jumper: rbJumper,
    bands
  };

  // ---- 3) 胡同捉迷藏组（4 人：1 个找人小伙伴 + 3 个贴墙探头躲藏小伙伴）----
  const countSpot = uvToWorld(0.3522, 0.157, W); // 7排西红砖墙边数数点
  const seeker = buildPlayChild({ shirtHex: 0x3978b5, pantsHex: 0x2f3b48, hasCap: true, capHex: 0xf0be3c, scale: 1.04 });
  seeker.position.set(countSpot.x, 0, countSpot.z);
  agentGroup.add(seeker);

  const patrolWaypoints = [
    uvToWorld(0.3522, 0.157, W),
    uvToWorld(0.3470, 0.156, W),
    uvToWorld(0.3465, 0.146, W),
    uvToWorld(0.3470, 0.162, W),
    uvToWorld(0.3465, 0.171, W),
    uvToWorld(0.3500, 0.168, W),
    uvToWorld(0.3480, 0.157, W),
    uvToWorld(0.3522, 0.157, W)
  ];

  const hiderSpecs = [
    { u: 0.3418, v: 0.148, peekDirX: 1, shirtHex: 0xe35d42, pantsHex: 0x354d63, isGirl: false, hasCap: true, capHex: 0x458b66 },
    { u: 0.3418, v: 0.168, peekDirX: 1, shirtHex: 0xf29f38, pantsHex: 0x33475e, isGirl: true },
    { u: 0.3522, v: 0.169, peekDirX: -1, shirtHex: 0x56a374, pantsHex: 0x2e455c, isGirl: false }
  ];

  const hiders = hiderSpecs.map((spec, idx) => {
    const base = uvToWorld(spec.u, spec.v, W);
    const mesh = buildPlayChild(spec);
    mesh.position.set(base.x, 0, base.z);
    mesh.rotation.y = spec.peekDirX > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    agentGroup.add(mesh);
    return {
      mesh,
      baseX: base.x,
      baseZ: base.z,
      peekDirX: spec.peekDirX,
      phase: idx * 1.9
    };
  });

  alleyKidsState.hideSeek = {
    seeker,
    countSpot,
    patrolWaypoints,
    hiders
  };
}

function positionCylinderBetween(mesh, p1, p2) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const dz = p2.z - p1.z;
  const len = Math.hypot(dx, dy, dz) || 0.001;
  mesh.position.set((p1.x + p2.x) * 0.5, (p1.y + p2.y) * 0.5, (p1.z + p2.z) * 0.5);
  mesh.scale.set(1, len, 1);
  const dir = new THREE.Vector3(dx / len, dy / len, dz / len);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
}

function updateAlleyKidsPlay(dt, elapsed) {
  // 1) 跳大绳实时动画
  const jr = alleyKidsState.jumpRope;
  if (jr) {
    const phase = elapsed * 5.0;
    const sinP = Math.sin(phase);
    const cosP = Math.cos(phase);

    // 两端摇绳小伙伴挥臂画圈
    jr.turnerN.userData.armR.rotation.x = -0.8 + sinP * 0.65;
    jr.turnerN.userData.armR.rotation.z = -0.25 + cosP * 0.35;
    jr.turnerS.userData.armR.rotation.x = -0.8 + sinP * 0.65;
    jr.turnerS.userData.armR.rotation.z = -0.25 + cosP * 0.35;

    // 绳子空间曲线：两端在摇绳手位，中段甩出宽大圆弧
    const { x: cx, z: cz } = jr.center;
    const handY = 1.05 + sinP * 0.24;
    const handX = cosP * 0.26;
    const n = jr.ropeSegs.length;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const arch = Math.sin(t * Math.PI);
      const px = cx + handX + cosP * 1.48 * arch;
      const py = Math.max(0.08, handY + 0.35 * arch + sinP * 1.38 * arch);
      const pz = cz - 2.15 + 4.30 * t;
      pts.push(new THREE.Vector3(px, py, pz));
    }
    for (let i = 0; i < n; i++) {
      positionCylinderBetween(jr.ropeSegs[i], pts[i], pts[i + 1]);
    }

    // 中间跳绳小伙伴在绳子扫低点（sinP < -0.15）精准同步起跳！
    const jumpFactor = Math.max(0, -sinP - 0.1) / 0.9;
    const jumpY = Math.pow(jumpFactor, 0.85) * 0.78;
    jr.jumper.userData.root.position.y = jumpY;
    jr.jumper.userData.legL.rotation.x = jumpFactor * 0.55;
    jr.jumper.userData.legR.rotation.x = jumpFactor * 0.55;
    jr.jumper.userData.armL.rotation.z = 0.28 + jumpFactor * 0.52;
    jr.jumper.userData.armR.rotation.z = -0.28 - jumpFactor * 0.52;
  }

  // 2) 跳皮筋实时动画
  const rb = alleyKidsState.rubberBand;
  if (rb) {
    const beat = elapsed * 4.4;
    const hop = Math.abs(Math.sin(beat));
    const stepCycle = Math.sin(beat * 0.5); // 左右跨跳节奏
    const { x: cx, z: cz } = rb.center;

    // 中间小女孩左右轻快跨跳、双脚交替踩筋与拍手
    rb.jumper.position.set(cx + stepCycle * 0.42, 0, cz + Math.sin(beat * 0.25) * 0.35);
    rb.jumper.userData.root.position.y = hop * 0.48;
    rb.jumper.userData.legL.rotation.x = Math.sin(beat) * 0.55;
    rb.jumper.userData.legR.rotation.x = -Math.sin(beat) * 0.55;
    rb.jumper.userData.armL.rotation.z = 0.35 + hop * 0.45;
    rb.jumper.userData.armR.rotation.z = -0.35 - hop * 0.45;

    // 两位撑皮筋小女孩轻轻随节拍晃身打拍子
    rb.holderN.userData.headGroup.rotation.y = Math.sin(beat * 0.5) * 0.16;
    rb.holderS.userData.headGroup.rotation.y = -Math.sin(beat * 0.5) * 0.16;

    // 两条彩色橡皮筋随踩踏产生弹性微颤
    const bandY = 0.48;
    const dip = (1 - hop) * 0.12;
    [-0.24, 0.24].forEach((xOff, idx) => {
      const pN = new THREE.Vector3(cx + xOff, bandY, cz - 2.28);
      const pS = new THREE.Vector3(cx + xOff, bandY, cz + 2.28);
      const press = (idx === 0 && stepCycle < 0) || (idx === 1 && stepCycle >= 0) ? dip : 0;
      const pMid = new THREE.Vector3(cx + xOff + stepCycle * 0.08, bandY - press, rb.jumper.position.z);
      positionCylinderBetween(rb.bands[idx].segA, pN, pMid);
      positionCylinderBetween(rb.bands[idx].segB, pMid, pS);
    });
  }

  // 3) 胡同捉迷藏实时动画（5 秒蒙眼数数 + 9 秒胡同巡逻寻找）
  const hs = alleyKidsState.hideSeek;
  if (hs) {
    const cycle = elapsed % 14.0;
    const isCounting = cycle < 5.0;
    const sk = hs.seeker;

    if (isCounting) {
      // 面向 7排红砖墙、双臂抬起捂眼数数
      sk.position.set(hs.countSpot.x, 0, hs.countSpot.z);
      sk.rotation.y = Math.PI * 0.5;
      sk.userData.root.position.y = 0;
      sk.userData.armL.rotation.x = -2.25;
      sk.userData.armR.rotation.x = -2.25;
      sk.userData.armL.rotation.z = -0.35;
      sk.userData.armR.rotation.z = 0.35;
      sk.userData.legL.rotation.x = 0;
      sk.userData.legR.rotation.x = 0;
      sk.userData.headGroup.rotation.y = Math.sin(elapsed * 3.5) * 0.12;
    } else {
      // 转身沿胡同快步巡逻，边跑边左右张望找藏起来的小伙伴！
      const patrolT = (cycle - 5.0) / 9.0;
      const wps = hs.patrolWaypoints;
      const segCount = wps.length - 1;
      const fIdx = Math.min(segCount - 0.0001, patrolT * segCount);
      const i0 = Math.floor(fIdx);
      const frac = fIdx - i0;
      const p0 = wps[i0];
      const p1 = wps[i0 + 1];

      const nx = p0.x + (p1.x - p0.x) * frac;
      const nz = p0.z + (p1.z - p0.z) * frac;
      sk.position.set(nx, 0, nz);
      const dx = p1.x - p0.x;
      const dz = p1.z - p0.z;
      if (Math.hypot(dx, dz) > 0.01) {
        sk.rotation.y = Math.atan2(dx, dz);
      }

      const stride = Math.sin(elapsed * 11.0);
      sk.userData.root.position.y = Math.abs(stride) * 0.12;
      sk.userData.legL.rotation.x = stride * 0.65;
      sk.userData.legR.rotation.x = -stride * 0.65;
      sk.userData.armL.rotation.x = -stride * 0.55;
      sk.userData.armR.rotation.x = stride * 0.55;
      sk.userData.armL.rotation.z = 0.12;
      sk.userData.armR.rotation.z = -0.12;
      sk.userData.headGroup.rotation.y = Math.sin(elapsed * 4.5) * 0.52;
    }

    // 3 个躲藏小伙伴：找人的离得远就探头偷看并招手，走近立刻蹲低紧贴墙躲藏！
    for (const h of hs.hiders) {
      const dist = Math.hypot(sk.position.x - h.baseX, sk.position.z - h.baseZ);
      const danger = !isCounting && dist < 7.2;
      const peekWave = Math.max(0, Math.sin(elapsed * 1.9 + h.phase));

      if (danger) {
        // 赶紧缩回墙根蹲低躲好！
        h.mesh.position.x += (h.baseX - h.mesh.position.x) * Math.min(1, dt * 8);
        h.mesh.userData.root.position.y += (-0.34 - h.mesh.userData.root.position.y) * Math.min(1, dt * 8);
        h.mesh.userData.armL.rotation.x = -0.8;
        h.mesh.userData.armR.rotation.x = -0.8;
        h.mesh.userData.armR.rotation.z = -0.15;
      } else {
        // 悄悄探出半个身子东张西望，找人数数时还会朝对面小伙伴小幅挥手！
        const targetX = h.baseX + h.peekDirX * (0.35 + peekWave * 0.65);
        h.mesh.position.x += (targetX - h.mesh.position.x) * Math.min(1, dt * 5);
        h.mesh.userData.root.position.y += (-0.08 - h.mesh.userData.root.position.y) * Math.min(1, dt * 5);
        h.mesh.userData.headGroup.rotation.y = Math.sin(elapsed * 3.0 + h.phase) * 0.45;
        h.mesh.userData.armL.rotation.x = 0;
        h.mesh.userData.armR.rotation.x = isCounting ? -2.2 : -0.35;
        h.mesh.userData.armR.rotation.z = isCounting ? -0.45 + Math.sin(elapsed * 8 + h.phase) * 0.32 : -0.18;
      }
    }
  }
}

/**
 * 在居民区 3排（u1=0.700）与 4排（u2=0.682）中间宽敞道路（u=0.691, 宽约 10.2m）
 * 安排 14 个童年小伙伴：放烟花爆竹二踢脚（6人）+ 玩弹珠（4人）+ 顶腿/斗鸡游戏（4人，2对）
 */
function initEastAlleyKidsPlay(W) {
  // =======================================================================
  // 1) 南段 · 放烟花、爆竹与二踢脚（6 个孩子，u = 0.691, v = 0.232）
  // =======================================================================
  const fwCenter = uvToWorld(0.691, 0.232, W);
  const redPaperMat = new THREE.MeshLambertMaterial({ color: 0xd92c22 });
  const goldTrimMat = new THREE.MeshLambertMaterial({ color: 0xf4c848 });
  const darkCapMat = new THREE.MeshLambertMaterial({ color: 0x3a2a24 });

  // 1a) 地面喷泉小烟花筒（偏西 -1.35m）
  const fountPos = new THREE.Vector3(fwCenter.x - 1.35, 0, fwCenter.z + 0.55);
  const fountTube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.20, 0.56, 10), redPaperMat);
  fountTube.position.set(fountPos.x, 0.28, fountPos.z);
  const fountBand = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.12, 10), goldTrimMat);
  fountBand.position.set(fountPos.x, 0.36, fountPos.z);
  agentGroup.add(fountTube, fountBand);

  const fountainSparks = [];
  const sparkColors = [0xffea78, 0xffa638, 0xff5a36, 0xfff8c8];
  for (let i = 0; i < 16; i++) {
    const sp = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 6, 6),
      new THREE.MeshBasicMaterial({ color: sparkColors[i % sparkColors.length] })
    );
    agentGroup.add(sp);
    fountainSparks.push({
      mesh: sp,
      seed: i * 0.618,
      ang: (i / 16) * Math.PI * 2 * 2.3,
      rad: 0.35 + (i % 5) * 0.24,
      maxH: 2.3 + (i % 4) * 0.65
    });
  }

  // 1b) 地面大红鞭炮爆竹串 + 满地喜庆红纸屑 + 噼啪爆闪火花与青白烟团（偏东 +1.3m）
  const crkPos = new THREE.Vector3(fwCenter.x + 1.25, 0, fwCenter.z + 0.65);
  for (let i = 0; i < 7; i++) {
    const cr = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.26, 6), redPaperMat);
    cr.rotation.z = Math.PI / 2;
    cr.rotation.y = (i % 2 === 0 ? 0.55 : -0.55);
    cr.position.set(crkPos.x + (i % 2 === 0 ? -0.14 : 0.14), 0.06, crkPos.z - 0.55 + i * 0.18);
    agentGroup.add(cr);
  }
  // 撒落一地的过年红爆竹纸屑
  for (let i = 0; i < 20; i++) {
    const a = (i * 2.399) % (Math.PI * 2);
    const r = 0.4 + ((i * 37) % 10) * 0.16;
    const scrap = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.02, 0.09),
      i % 4 === 0 ? goldTrimMat : redPaperMat
    );
    scrap.position.set(crkPos.x + Math.cos(a) * r, 0.02, crkPos.z + Math.sin(a) * r);
    scrap.rotation.y = a;
    agentGroup.add(scrap);
  }
  const crackerFlash = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: true, opacity: 0.9 })
  );
  crackerFlash.position.set(crkPos.x, 0.28, crkPos.z);
  const crackerSmoke = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.65, 1),
    new THREE.MeshLambertMaterial({ color: 0xebeae4, transparent: true, opacity: 0.45 })
  );
  crackerSmoke.position.set(crkPos.x, 0.9, crkPos.z);
  agentGroup.add(crackerFlash, crackerSmoke);

  // 1c) 中央大红「二踢脚」双响炮（地面第一响 → 火箭冲天 14.5m → 高空绽放 24 颗彩色烟花星！）
  const etjPos = new THREE.Vector3(fwCenter.x, 0, fwCenter.z - 0.35);
  const etjBase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.46, 8), redPaperMat);
  etjBase.position.set(etjPos.x, 0.23, etjPos.z);
  agentGroup.add(etjBase);

  const etjRocket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.10, 0.13, 0.52, 8),
    new THREE.MeshBasicMaterial({ color: 0xffe066 })
  );
  const etjTail = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 1.35, 8),
    new THREE.MeshBasicMaterial({ color: 0xff942e, transparent: true, opacity: 0.85 })
  );
  etjTail.position.y = -0.85;
  etjRocket.add(etjTail);
  agentGroup.add(etjRocket);

  const etjGroundFlash = new THREE.Mesh(
    new THREE.SphereGeometry(0.75, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe47a, transparent: true, opacity: 0.95 })
  );
  etjGroundFlash.position.set(etjPos.x, 0.45, etjPos.z);
  agentGroup.add(etjGroundFlash);

  const burstStars = [];
  const burstPalette = [0xff4b3e, 0xffd84a, 0x4be3ff, 0xff6ee0, 0x76ff7a];
  const starCount = 24;
  for (let i = 0; i < starCount; i++) {
    // 均匀分布在三维球面上（黄金螺旋球面分布）
    const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const dx = Math.sin(phi) * Math.cos(theta);
    const dy = Math.cos(phi);
    const dz = Math.sin(phi) * Math.sin(theta);
    const mat = new THREE.MeshBasicMaterial({
      color: burstPalette[i % burstPalette.length],
      transparent: true,
      opacity: 1
    });
    const star = new THREE.Mesh(new THREE.SphereGeometry(0.24, 7, 7), mat);
    agentGroup.add(star);
    burstStars.push({ mesh: star, dir: new THREE.Vector3(dx, dy, dz), speed: 4.8 + (i % 3) * 0.9 });
  }

  // 1d) 6 个放炮围观小伙伴（1 个勇敢点炮冲刺男孩 + 5 个捂耳欢呼小伙伴）
  const lighter = buildPlayChild({ shirtHex: 0xd94436, pantsHex: 0x2b3e54, hasCap: true, capHex: 0x2c6eb5, scale: 1.02 });
  agentGroup.add(lighter);

  const watcherSpecs = [
    { dx: -3.25, dz: -1.15, shirtHex: 0xf0be3c, pantsHex: 0x2e4a69, isGirl: true },
    { dx: -3.15, dz:  1.85, shirtHex: 0x458e66, pantsHex: 0x313d4a, hasCap: true, capHex: 0xd94b38 },
    { dx:  3.25, dz: -1.25, shirtHex: 0xe8748b, pantsHex: 0x354d6e, isGirl: true },
    { dx:  3.20, dz:  1.90, shirtHex: 0x3a7ab8, pantsHex: 0x2d3744, hasCap: true, capHex: 0xf0be3c },
    { dx: -0.65, dz:  3.35, shirtHex: 0xe67e3e, pantsHex: 0x2d4864, isGirl: false }
  ];
  const watchers = watcherSpecs.map((sp, idx) => {
    const mesh = buildPlayChild({ ...sp, scale: 0.98 });
    const wx = fwCenter.x + sp.dx;
    const wz = fwCenter.z + sp.dz;
    mesh.position.set(wx, 0, wz);
    mesh.rotation.y = Math.atan2(fwCenter.x - wx, fwCenter.z - wz);
    agentGroup.add(mesh);
    return { mesh, phase: idx * 1.15 };
  });

  eastAlleyKidsState.fireworks = {
    center: fwCenter,
    fountPos,
    fountainSparks,
    crkPos,
    crackerFlash,
    crackerSmoke,
    etjPos,
    etjRocket,
    etjGroundFlash,
    burstStars,
    lighter,
    watchers
  };

  // =======================================================================
  // 2) 中段 · 玩弹珠（玻璃球）游戏（4 个孩子半蹲围圈，u = 0.691, v = 0.192）
  // =======================================================================
  const mbCenter = uvToWorld(0.691, 0.192, W);
  // 地面 3 个小土坑环
  const pitMat = new THREE.MeshLambertMaterial({ color: 0x8f7c62 });
  const pitRingMat = new THREE.MeshLambertMaterial({ color: 0xbda98a });
  const pitCoords = [
    [0, 0],
    [-0.75, -0.45],
    [0.72, 0.48]
  ];
  pitCoords.forEach(([px, pz]) => {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.04, 12), pitRingMat);
    ring.position.set(mbCenter.x + px, 0.02, mbCenter.z + pz);
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 10), pitMat);
    hole.position.set(mbCenter.x + px, 0.025, mbCenter.z + pz);
    agentGroup.add(ring, hole);
  });

  // 7 颗晶莹彩色玻璃弹珠（含 1 颗主弹射弹珠 + 1 颗被撞目标弹珠 + 5 颗地面散落弹珠）
  const marbleColors = [0x2688e6, 0xe84238, 0x30b868, 0xf2c230, 0x9b5de5, 0x2ec4b6, 0xff7b3a];
  const makeMarble = (col, x, z) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.115, 10, 10),
      new THREE.MeshLambertMaterial({ color: col, emissive: col, emissiveIntensity: 0.18 })
    );
    m.position.set(x, 0.115, z);
    m.castShadow = true;
    agentGroup.add(m);
    return m;
  };
  const shooterMarble = makeMarble(marbleColors[0], mbCenter.x - 0.9, mbCenter.z);
  const targetMarble = makeMarble(marbleColors[1], mbCenter.x + 0.15, mbCenter.z + 0.1);
  [
    [-0.45, 0.62], [0.58, -0.52], [-0.22, -0.70], [0.82, -0.10], [-0.62, -0.18]
  ].forEach(([mx, mz], i) => {
    makeMarble(marbleColors[(i + 2) % marbleColors.length], mbCenter.x + mx, mbCenter.z + mz);
  });

  // 4 个半蹲围圈玩弹珠的小男孩
  const mbKidSpecs = [
    { ang: 0.25,  shirtHex: 0x3c78b8, pantsHex: 0x2c3b4c, hasCap: true, capHex: 0xe66543 },
    { ang: 1.85,  shirtHex: 0xe05944, pantsHex: 0x2d4359, hasCap: false },
    { ang: 3.40,  shirtHex: 0x4b996b, pantsHex: 0x2a3848, hasCap: true, capHex: 0xf0be3c },
    { ang: 4.95,  shirtHex: 0xeba938, pantsHex: 0x33475e, isGirl: false }
  ];
  const mbKids = mbKidSpecs.map((sp, idx) => {
    const mesh = buildPlayChild({ ...sp, scale: 0.98 });
    const r = 1.55;
    const kx = mbCenter.x + Math.cos(sp.ang) * r;
    const kz = mbCenter.z + Math.sin(sp.ang) * r;
    mesh.position.set(kx, 0, kz);
    mesh.rotation.y = Math.atan2(mbCenter.x - kx, mbCenter.z - kz);
    // 半蹲伏身看弹珠姿势
    mesh.userData.root.position.y = -0.30;
    mesh.userData.legL.rotation.x = -0.78;
    mesh.userData.legR.rotation.x = -0.78;
    agentGroup.add(mesh);
    return { mesh, x: kx, z: kz, phase: idx * 1.5 };
  });

  eastAlleyKidsState.marbles = {
    center: mbCenter,
    kids: mbKids,
    shooterMarble,
    targetMarble
  };

  // =======================================================================
  // 3) 北段 · 顶腿（斗鸡 / 撞拐）游戏（4 个孩子，分 2 对 1v1，u = 0.688 & 0.694, v = 0.153）
  // =======================================================================
  eastAlleyKidsState.chickenFights = [];
  const fightPairs = [
    {
      center: uvToWorld(0.6882, 0.156, W),
      axis: 'z',
      a: { shirtHex: 0xd9483b, pantsHex: 0x2a3c52, hasCap: true, capHex: 0xf2c238 },
      b: { shirtHex: 0x3574b5, pantsHex: 0x2c3644, hasCap: false },
      phase: 0
    },
    {
      center: uvToWorld(0.6938, 0.149, W),
      axis: 'z',
      a: { shirtHex: 0x4ca16b, pantsHex: 0x2d4054, hasCap: false },
      b: { shirtHex: 0xeb9b38, pantsHex: 0x303b4a, hasCap: true, capHex: 0x3574b5 },
      phase: 1.45
    }
  ];

  fightPairs.forEach((fp) => {
    const kidA = buildPlayChild({ ...fp.a, scale: 1.02 });
    const kidB = buildPlayChild({ ...fp.b, scale: 1.02 });
    kidA.rotation.y = 0;        // 朝南 +Z
    kidB.rotation.y = Math.PI;  // 朝北 -Z
    // 经典「顶腿 / 斗鸡」金鸡独立抱腿姿势（右腿高高横屈在身前，双手抱膝/小腿！）
    [kidA, kidB].forEach((k) => {
      k.userData.legR.rotation.x = -1.32;
      k.userData.legR.rotation.z = -0.45;
      k.userData.armL.rotation.x = -0.95;
      k.userData.armR.rotation.x = -0.95;
      k.userData.armL.rotation.z = -0.22;
      k.userData.armR.rotation.z = 0.22;
    });
    agentGroup.add(kidA, kidB);
    eastAlleyKidsState.chickenFights.push({
      center: fp.center,
      kidA,
      kidB,
      phase: fp.phase
    });
  });
}

function updateEastAlleyKidsPlay(dt, elapsed) {
  // 1) 放烟花、爆竹与二踢脚动画
  const fw = eastAlleyKidsState.fireworks;
  if (fw) {
    // 1a) 喷泉小烟花持续喷射跃动金色星火
    for (const sp of fw.fountainSparks) {
      const t = (elapsed * 1.85 + sp.seed) % 1;
      const y = 0.56 + Math.sin(t * Math.PI) * sp.maxH;
      const r = t * sp.rad;
      sp.mesh.position.set(
        fw.fountPos.x + Math.cos(sp.ang + elapsed * 1.4) * r,
        y,
        fw.fountPos.z + Math.sin(sp.ang + elapsed * 1.4) * r
      );
      sp.mesh.scale.setScalar(Math.max(0.15, (1 - t) * 1.35));
    }

    // 1b) 地面小红爆竹噼啪闪光与袅袅白烟
    const crkPulse = Math.sin(elapsed * 26.0);
    const crkPop = crkPulse > 0.55;
    fw.crackerFlash.visible = crkPop;
    if (crkPop) {
      fw.crackerFlash.scale.setScalar(0.55 + Math.random() * 0.75);
      fw.crackerFlash.position.z = fw.crkPos.z + (Math.sin(elapsed * 9.0) * 0.45);
    }
    const smT = (elapsed * 0.45) % 1;
    fw.crackerSmoke.position.set(fw.crkPos.x + smT * 0.8, 0.6 + smT * 2.8, fw.crkPos.z);
    fw.crackerSmoke.scale.setScalar(0.6 + smT * 1.9);
    fw.crackerSmoke.material.opacity = 0.45 * (1 - smT);

    // 1c) 二踢脚 4.4 秒完整双响周期：
    // [0.0~0.9s] 勇敢小孩弯腰点火 → [0.9~1.5s] 小孩捂耳飞跑撤退 → [1.5~1.85s] 地面第一响亮闪
    // [1.85~2.55s] 拖尾火箭冲上 14.5m 高空 → [2.55~4.2s] 高空第二响 24 颗彩色烟花球绚丽绽放！
    const cyc = elapsed % 4.4;
    const safeX = fw.etjPos.x;
    const safeZ = fw.etjPos.z - 3.25;
    const nearX = fw.etjPos.x - 0.55;
    const nearZ = fw.etjPos.z - 0.85;
    const lt = fw.lighter;

    if (cyc < 0.9) {
      // 弯腰凑近点二踢脚引线
      const k = Math.min(1, cyc / 0.45);
      lt.position.set(safeX + (nearX - safeX) * k, 0, safeZ + (nearZ - safeZ) * k);
      lt.rotation.y = Math.atan2(fw.etjPos.x - lt.position.x, fw.etjPos.z - lt.position.z);
      lt.userData.root.position.y = -0.22 * k;
      lt.userData.armR.rotation.x = -1.25;
      lt.userData.armL.rotation.x = -0.3;
      lt.userData.legL.rotation.x = Math.sin(elapsed * 12) * 0.4 * (1 - k);
      lt.userData.legR.rotation.x = -Math.sin(elapsed * 12) * 0.4 * (1 - k);
    } else if (cyc < 1.55) {
      // 点完立刻转身双手捂耳往回快跑躲避！
      const k = (cyc - 0.9) / 0.65;
      lt.position.set(nearX + (safeX - nearX) * k, 0, nearZ + (safeZ - nearZ) * k);
      lt.rotation.y = Math.PI; // 朝北跑回安全区
      const s = Math.sin(elapsed * 18);
      lt.userData.root.position.y = Math.abs(s) * 0.16;
      lt.userData.legL.rotation.x = s * 0.78;
      lt.userData.legR.rotation.x = -s * 0.78;
      lt.userData.armL.rotation.x = -2.4;
      lt.userData.armR.rotation.x = -2.4;
    } else {
      // 站定转身仰望二踢脚冲天炸烟花
      lt.position.set(safeX, 0, safeZ);
      lt.rotation.y = 0;
      lt.userData.legL.rotation.x = 0;
      lt.userData.legR.rotation.x = 0;
      const cheer = cyc > 2.55 ? Math.max(0, Math.sin((cyc - 2.55) * 10)) : 0;
      lt.userData.root.position.y = cheer * 0.34;
      lt.userData.armL.rotation.x = -2.55;
      lt.userData.armR.rotation.x = -2.55;
      lt.userData.headGroup.rotation.x = -0.45;
    }

    // 地面第一响闪光
    const showGroundBang = cyc >= 1.50 && cyc < 1.90;
    fw.etjGroundFlash.visible = showGroundBang;
    if (showGroundBang) {
      const f = (cyc - 1.50) / 0.40;
      fw.etjGroundFlash.scale.setScalar(0.6 + f * 1.8);
      fw.etjGroundFlash.material.opacity = 1 - f;
    }

    // 火箭升空段
    const showRocket = cyc >= 1.72 && cyc < 2.55;
    fw.etjRocket.visible = showRocket;
    const peakY = 14.5;
    if (showRocket) {
      const rT = (cyc - 1.72) / (2.55 - 1.72);
      const easeOut = 1 - Math.pow(1 - rT, 1.8);
      fw.etjRocket.position.set(fw.etjPos.x, 0.5 + easeOut * (peakY - 0.5), fw.etjPos.z);
    }

    // 高空第二响：24 颗彩色烟花粒子绚丽绽放散落！
    const showBurst = cyc >= 2.55 && cyc < 4.25;
    for (const st of fw.burstStars) {
      st.mesh.visible = showBurst;
      if (showBurst) {
        const bT = (cyc - 2.55) / (4.25 - 2.55);
        const spread = (1 - Math.pow(1 - bT, 2.2)) * st.speed;
        const gravityDrop = bT * bT * 3.8;
        st.mesh.position.set(
          fw.etjPos.x + st.dir.x * spread,
          peakY + st.dir.y * spread - gravityDrop,
          fw.etjPos.z + st.dir.z * spread
        );
        st.mesh.scale.setScalar(Math.max(0.15, (1 - bT * 0.75) * 1.4));
        st.mesh.material.opacity = Math.max(0, 1 - bT * bT);
      }
    }

    // 5 个围观小伙伴捂耳、仰望与烟花绽放欢呼蹦跳！
    const coverEars = cyc >= 1.35 && cyc < 2.65;
    const lookUp = cyc >= 1.85 && cyc < 4.15;
    for (const w of fw.watchers) {
      const u = w.mesh.userData;
      if (coverEars) {
        u.armL.rotation.x = -2.35;
        u.armR.rotation.x = -2.35;
        u.armL.rotation.z = -0.35;
        u.armR.rotation.z = 0.35;
      } else {
        u.armL.rotation.x = showBurst ? -2.7 : -0.25;
        u.armR.rotation.x = showBurst ? -2.7 : -0.25;
        u.armL.rotation.z = showBurst ? 0.45 : 0.15;
        u.armR.rotation.z = showBurst ? -0.45 : -0.15;
      }
      u.headGroup.rotation.x = lookUp ? -0.48 : 0;
      const hop = showBurst ? Math.max(0, Math.sin(elapsed * 7.5 + w.phase)) * 0.32 : 0;
      u.root.position.y = hop;
    }
  }

  // 2) 玩弹珠（玻璃球）实时弹射动画
  const mb = eastAlleyKidsState.marbles;
  if (mb) {
    const turnDur = 2.4;
    const turnIdx = Math.floor(elapsed / turnDur) % mb.kids.length;
    const t = (elapsed % turnDur) / turnDur;
    const activeKid = mb.kids[turnIdx];

    // 4 个孩子轮流伸手弹射玻璃珠，其余低头专注观战或欢呼拍手
    mb.kids.forEach((k, idx) => {
      const u = k.mesh.userData;
      if (idx === turnIdx) {
        // 瞄准 (0~0.35) → 弹指发射 (0.35~0.55) → 收手看结果
        const flick = t > 0.32 && t < 0.52 ? -1.45 : -0.85;
        u.armR.rotation.x = flick;
        u.armL.rotation.x = -0.45;
        u.headGroup.rotation.x = 0.35;
      } else {
        u.armR.rotation.x = -0.5 + Math.sin(elapsed * 4 + k.phase) * 0.15;
        u.armL.rotation.x = -0.5;
        u.headGroup.rotation.x = 0.28;
        u.headGroup.rotation.y = Math.sin(elapsed * 2.2 + k.phase) * 0.28;
      }
    });

    // 主弹珠从当前出手的孩子身前飞出撞击目标弹珠！
    const sx = mb.center.x + (activeKid.x - mb.center.x) * 0.62;
    const sz = mb.center.z + (activeKid.z - mb.center.z) * 0.62;
    const tx = mb.center.x + (mb.center.x - activeKid.x) * 0.08;
    const tz = mb.center.z + (mb.center.z - activeKid.z) * 0.08;
    const hitX = mb.center.x + (mb.center.x - activeKid.x) * 0.55;
    const hitZ = mb.center.z + (mb.center.z - activeKid.z) * 0.55;

    if (t < 0.35) {
      mb.shooterMarble.position.set(sx, 0.115, sz);
      mb.targetMarble.position.set(tx, 0.115, tz);
    } else if (t < 0.62) {
      const f = (t - 0.35) / 0.27;
      mb.shooterMarble.position.set(sx + (tx - sx) * f, 0.115, sz + (tz - sz) * f);
      mb.targetMarble.position.set(tx, 0.115, tz);
    } else {
      const f = Math.min(1, (t - 0.62) / 0.30);
      const ease = 1 - Math.pow(1 - f, 2);
      mb.shooterMarble.position.set(tx, 0.115, tz);
      mb.targetMarble.position.set(tx + (hitX - tx) * ease, 0.115, tz + (hitZ - tz) * ease);
    }
  }

  // 3) 顶腿（斗鸡 / 撞拐）游戏动画（2 对 1v1 单脚蹦跳冲顶！）
  for (const fp of eastAlleyKidsState.chickenFights) {
    const cyc = (elapsed + fp.phase) % 2.2;
    // [0~1.1s] 单脚蓄力蹦跳逼近 → [1.1~1.35s] 膝盖对撞「顶腿」！ → [1.35~2.2s] 后弹跳开再蓄力
    let dist = 1.25;
    let hopY = 0;
    let tilt = 0;
    if (cyc < 1.1) {
      const p = cyc / 1.1;
      dist = 1.25 - p * 0.72;
      hopY = Math.abs(Math.sin(p * Math.PI * 3)) * 0.36;
      tilt = 0.12;
    } else if (cyc < 1.38) {
      const p = (cyc - 1.1) / 0.28;
      dist = 0.53 + Math.sin(p * Math.PI) * 0.12;
      hopY = Math.sin(p * Math.PI) * 0.42;
      tilt = -0.22 * Math.sin(p * Math.PI); // 顶撞瞬间轻微后仰弹性！
    } else {
      const p = (cyc - 1.38) / 0.82;
      dist = 0.53 + p * 0.72;
      hopY = Math.abs(Math.sin(p * Math.PI * 2)) * 0.28;
      tilt = -0.10 * (1 - p);
    }

    fp.kidA.position.set(fp.center.x, 0, fp.center.z - dist);
    fp.kidB.position.set(fp.center.x, 0, fp.center.z + dist);
    fp.kidA.userData.root.position.y = hopY;
    fp.kidB.userData.root.position.y = hopY;
    fp.kidA.userData.root.rotation.x = tilt;
    fp.kidB.userData.root.rotation.x = tilt;
  }
}

/**
 * 为校园两副双杠（西南空地红砖墙下双杠 + 教学楼东翼双杠）以及体操吊环安排动态锻炼玩耍的小朋友
 */
function initGymKids(W) {
  gymKidsState.barsPlayers = [];
  gymKidsState.ringsPlayer = null;
  gymKidsState.spectators = [];

  const propsList = (currentData && currentData.props) || [];

  // 1) 西南空地红砖墙下双杠（p_school_parallel_bars，rot=PI/2 南北向，barY = 2.26 * scale）
  const pWestBars = propsList.find((p) => p.id === 'p_school_parallel_bars');
  if (pWestBars) {
    const pos = uvToWorld(pWestBars.u, pWestBars.v, W);
    const sc = pWestBars.scale || 1.12;
    const barY = 2.26 * sc;

    const kid = buildPlayChild({ shirtHex: 0xe04f3e, pantsHex: 0x2b3e56, hasCap: true, capHex: 0xf2c138, scale: 1.04 });
    const totalS = 1.04 * 1.12;
    const baseY = barY - 0.62 * totalS;
    kid.position.set(pos.x, baseY, pos.z);
    kid.rotation.y = 0; // 面朝南，双臂左右撑住两根南北向原木横杆
    kid.userData.armL.rotation.z = -0.30;
    kid.userData.armR.rotation.z = 0.30;
    agentGroup.add(kid);

    gymKidsState.barsPlayers.push({
      mesh: kid,
      baseX: pos.x,
      baseY,
      baseZ: pos.z,
      phase: 0,
      swingAmp: 0.92,
      travelAmp: 0.45
    });

    // 旁侧排队加油的小伙伴
    const buddy = buildPlayChild({ shirtHex: 0x3b86b8, pantsHex: 0x314152, isGirl: true, scale: 0.96 });
    buddy.position.set(pos.x + 2.0, 0, pos.z + 0.5);
    buddy.rotation.y = -Math.PI * 0.55;
    agentGroup.add(buddy);
    gymKidsState.spectators.push({ mesh: buddy, phase: 0.6 });
  }

  // 2) 教学楼东翼与篮球场之间的双杠 + 体操吊环（p_playground_gear）
  const pEastGear = propsList.find((p) => p.id === 'p_playground_gear');
  if (pEastGear) {
    const pos = uvToWorld(pEastGear.u, pEastGear.v, W);
    const sc = pEastGear.scale || 1.0;

    // 2a) 东翼独立双杠（局部 x = -2.4, barY = 1.92）
    const eastBarX = pos.x - 2.4 * sc;
    const eastBarZ = pos.z;
    const eastBarY = 1.92 * sc;

    const kid2 = buildPlayChild({ shirtHex: 0x459968, pantsHex: 0x2c3c4f, hasCap: true, capHex: 0xd94b38, scale: 0.96 });
    const totalS2 = 0.96 * 1.12;
    const baseY2 = eastBarY - 0.62 * totalS2;
    kid2.position.set(eastBarX, baseY2, eastBarZ);
    kid2.rotation.y = 0;
    kid2.userData.armL.rotation.z = -0.24;
    kid2.userData.armR.rotation.z = 0.24;
    agentGroup.add(kid2);

    gymKidsState.barsPlayers.push({
      mesh: kid2,
      baseX: eastBarX,
      baseY: baseY2,
      baseZ: eastBarZ,
      phase: 1.7,
      swingAmp: 0.85,
      travelAmp: 0.35
    });

    // 2b) 东翼标准体操吊环（局部 x = +1.35，两圆环底沿 y = 1.87 * sc，左右间距 ±0.52 * sc）
    const ringX = pos.x + 1.35 * sc;
    const ringZ = pos.z;
    const ringGripY = 1.89 * sc;

    const ringKid = buildPlayChild({ shirtHex: 0x3574b8, pantsHex: 0x2a3646, hasCap: false, scale: 0.98 });
    const totalSR = 0.98 * 1.12;
    // 双臂高举过头紧抓两只原木圆环（局部手掌高约 1.62）
    const ringBaseY = ringGripY - 1.60 * totalSR;
    ringKid.position.set(ringX, ringBaseY, ringZ);
    ringKid.rotation.y = 0;
    ringKid.userData.armL.rotation.x = Math.PI;
    ringKid.userData.armR.rotation.x = Math.PI;
    ringKid.userData.armL.rotation.z = -0.18;
    ringKid.userData.armR.rotation.z = 0.18;
    agentGroup.add(ringKid);

    gymKidsState.ringsPlayer = {
      mesh: ringKid,
      baseX: ringX,
      baseY: ringBaseY,
      baseZ: ringZ
    };

    // 操场器械旁加油鼓掌的小伙伴
    const buddy2 = buildPlayChild({ shirtHex: 0xf0b93c, pantsHex: 0x324763, isGirl: true, scale: 0.95 });
    buddy2.position.set(ringX + 0.2, 0, ringZ + 2.35);
    buddy2.rotation.y = Math.PI;
    agentGroup.add(buddy2);
    gymKidsState.spectators.push({ mesh: buddy2, phase: 2.1 });
  }
}

function updateGymKids(dt, elapsed) {
  // 1) 两副双杠小人：双臂撑杠屈伸起伏 + 双腿并拢前后大摆荡！
  for (const bp of gymKidsState.barsPlayers) {
    const u = bp.mesh.userData;
    const swing = Math.sin(elapsed * 3.8 + bp.phase);
    const dip = (Math.sin(elapsed * 1.9 + bp.phase) * 0.5 + 0.5) * 0.22;

    bp.mesh.position.set(
      bp.baseX,
      bp.baseY - dip,
      bp.baseZ + Math.sin(elapsed * 0.95 + bp.phase) * bp.travelAmp
    );
    // 双腿并拢前后欢快摇荡，身体随之轻盈前倾/后仰
    u.legL.rotation.x = swing * bp.swingAmp;
    u.legR.rotation.x = swing * bp.swingAmp;
    u.root.rotation.x = -swing * 0.20;
    // 撑杠臂屈伸时肩部微张
    u.armL.rotation.x = swing * 0.16;
    u.armR.rotation.x = swing * 0.16;
    u.headGroup.rotation.x = swing * 0.12;
  }

  // 2) 体操吊环小人：双手紧握两只木吊环做引体向上 + 悬垂举腿前后摆荡！
  const rp = gymKidsState.ringsPlayer;
  if (rp) {
    const u = rp.mesh.userData;
    const pullCycle = Math.sin(elapsed * 2.2) * 0.5 + 0.5; // 0=自然悬垂, 1=拉起引体向上
    const legSwing = Math.sin(elapsed * 3.4);

    // 悬垂拉起时身体优雅上移 0.34m，双臂微外展贴合圆环
    rp.mesh.position.set(rp.baseX, rp.baseY + pullCycle * 0.34, rp.baseZ);
    u.armL.rotation.z = -0.18 - pullCycle * 0.32;
    u.armR.rotation.z = 0.18 + pullCycle * 0.32;
    // 双腿屈膝离地悬垂，随引体向上高高收腹举腿、前后摆荡！
    u.legL.rotation.x = -0.58 - pullCycle * 0.55 + legSwing * 0.36;
    u.legR.rotation.x = -0.58 - pullCycle * 0.55 + legSwing * 0.36;
    u.root.rotation.x = legSwing * 0.16;
    u.headGroup.rotation.x = -0.18;
  }

  // 3) 旁侧排队加油小伙伴抬头欢呼鼓掌
  for (const sp of gymKidsState.spectators) {
    const u = sp.mesh.userData;
    const cheer = Math.max(0, Math.sin(elapsed * 5.2 + sp.phase));
    u.root.position.y = cheer * 0.14;
    u.armL.rotation.x = -1.6 - cheer * 0.5;
    u.armR.rotation.x = -1.6 - cheer * 0.5;
    u.headGroup.rotation.x = -0.25;
  }
}

/**
 * 初始化学校门前 2 位卖冰棍的老奶奶（+ 买冰棍小孩）、街上 3 辆推三轮买煤的居民，以及 16 位街头行人
 */
function initStreetLife(W) {
  streetLifeState.grannies = [];
  streetLifeState.iceBuyerKid = null;
  streetLifeState.coalTrikes = [];
  streetLifeState.pedestrians = [];

  // 1) 子弟小学蓝色校门前 2 位卖冰棍的老奶奶（一西一东守在校门口东西主街路沿，绝不挡门！）
  const grannySpecs = [
    { variant: 'bench', u: 0.7618, v: 0.3338, rotY: Math.PI - 0.38 }, // 传达室北侧路边：坐小木凳 + 木架白冰棍箱
    { variant: 'cart',  u: 0.7765, v: 0.3338, rotY: Math.PI + 0.35 }  // 红砖围墙外树荫旁：二轮手推冰棍小车
  ];
  grannySpecs.forEach((sp, idx) => {
    const mesh = buildPopsicleGranny(sp.variant);
    const p = uvToWorld(sp.u, sp.v, W);
    mesh.position.set(p.x, 0, p.z);
    mesh.rotation.y = sp.rotY;
    agentGroup.add(mesh);
    streetLifeState.grannies.push({ mesh, phase: idx * 1.6 });
  });

  // 站在西侧冰棍箱前兴奋仰头买冰棍的红领巾小朋友
  const buyerKid = buildPlayChild({ shirtHex: 0xe35242, pantsHex: 0x2c4768, hasCap: true, capHex: 0xf2c238, scale: 0.96 });
  const bkPos = uvToWorld(0.7634, 0.3304, W);
  buyerKid.position.set(bkPos.x, 0, bkPos.z);
  buyerKid.rotation.y = -0.42; // 面向西南冰棍箱和老奶奶
  agentGroup.add(buyerKid);
  streetLifeState.iceBuyerKid = buyerKid;

  // 2) 街上 3 辆推三轮买煤的居民（装满乌黑煤块与蜂窝煤 + 铁煤铲）
  const trikeRoutes = [
    // 就在子弟小学门前 ↔ 幼儿园/大礼堂门前这段东西主街上缓缓推煤！
    { u1: 0.56, v1: 0.322, u2: 0.92, v2: 0.322, startT: 0.52, dir: -1, lane: 1.8, speedMps: 3.1, shirt: 0x455c70 },
    // 东西主街西段居民区前推煤
    { u1: 0.14, v1: 0.322, u2: 0.46, v2: 0.322, startT: 0.38, dir: 1,  lane: -1.8, speedMps: 2.9, shirt: 0x526158 },
    // 东区主路（从锅炉大煤场方向往居民区推煤，避开 3/4 排北段放炮儿童）
    { u1: 0.691, v1: 0.275, u2: 0.691, v2: 0.458, startT: 0.45, dir: -1, lane: 1.9, speedMps: 2.8, shirt: 0x5c534a }
  ];
  trikeRoutes.forEach((tr, idx) => {
    const p1 = uvToWorld(tr.u1, tr.v1, W);
    const p2 = uvToWorld(tr.u2, tr.v2, W);
    const totalLen = Math.hypot(p2.x - p1.x, p2.z - p1.z) || 1;
    const mesh = buildCoalTrikePusher(tr.shirt);
    agentGroup.add(mesh);
    streetLifeState.coalTrikes.push({
      mesh,
      p1,
      p2,
      totalLen,
      t: tr.startT,
      dir: tr.dir,
      lane: tr.lane,
      speedMps: tr.speedMps,
      phase: idx * 2.0
    });
  });

  // 3) 街上 16 位往来步行的行人（买菜提篮阿姨、散步老人、下班工人、背书包学生）
  const pedPalette = [
    { shirtHex: 0xc95443, pantsHex: 0x2c3846, isWoman: true,  hasBasket: true },
    { shirtHex: 0x3f6b91, pantsHex: 0x29333e, isWoman: false, hasBag: true },
    { shirtHex: 0x5d6e62, pantsHex: 0x2d353c, isElder: true,  isWoman: false },
    { shirtHex: 0xd99b43, pantsHex: 0x33475e, isWoman: true,  hasBasket: false },
    { shirtHex: 0x4b7d65, pantsHex: 0x2c3642, isWoman: false, hasBag: false },
    { shirtHex: 0xb8687a, pantsHex: 0x303b4a, isWoman: true,  hasBasket: true },
    { shirtHex: 0x596678, pantsHex: 0x283038, isElder: true,  isWoman: true },
    { shirtHex: 0x3b76a8, pantsHex: 0x2c3b4c, isWoman: false, hasBag: true }
  ];
  const pedRoutes = [
    // 生活区东西主街（小学门前 ↔ 职工商店 ↔ 大礼堂 ↔ 西大门）8 位行人，靠南北路边行走
    { u1: 0.70, v1: 0.322, u2: 0.94, v2: 0.322, t: 0.24, dir: 1,  lane: -3.6 },
    { u1: 0.68, v1: 0.322, u2: 0.92, v2: 0.322, t: 0.42, dir: -1, lane:  3.6 },
    { u1: 0.46, v1: 0.322, u2: 0.80, v2: 0.322, t: 0.78, dir: -1, lane: -3.5 },
    { u1: 0.44, v1: 0.322, u2: 0.78, v2: 0.322, t: 0.35, dir: 1,  lane:  3.7 },
    { u1: 0.20, v1: 0.322, u2: 0.56, v2: 0.322, t: 0.55, dir: 1,  lane: -3.6 },
    { u1: 0.14, v1: 0.322, u2: 0.48, v2: 0.322, t: 0.25, dir: -1, lane:  3.6 },
    { u1: 0.52, v1: 0.322, u2: 0.86, v2: 0.322, t: 0.68, dir: 1,  lane: -3.4 },
    { u1: 0.12, v1: 0.322, u2: 0.42, v2: 0.322, t: 0.72, dir: -1, lane: -3.5 },
    // 生活区中轴路（大礼堂西侧 ↔ 厂中门）4 位行人
    { u1: 0.440, v1: 0.10, u2: 0.440, v2: 0.45, t: 0.22, dir: 1,  lane:  3.2 },
    { u1: 0.440, v1: 0.10, u2: 0.440, v2: 0.45, t: 0.58, dir: -1, lane: -3.2 },
    { u1: 0.440, v1: 0.26, u2: 0.440, v2: 0.46, t: 0.42, dir: 1,  lane:  3.0 },
    { u1: 0.440, v1: 0.08, u2: 0.440, v2: 0.31, t: 0.75, dir: -1, lane: -3.0 },
    // 东区主路南段（幼儿园与小学西侧林荫道）4 位行人
    { u1: 0.691, v1: 0.28, u2: 0.691, v2: 0.45, t: 0.18, dir: 1,  lane: -3.1 },
    { u1: 0.691, v1: 0.28, u2: 0.691, v2: 0.45, t: 0.52, dir: -1, lane:  3.1 },
    { u1: 0.691, v1: 0.31, u2: 0.691, v2: 0.46, t: 0.80, dir: -1, lane: -2.9 },
    { u1: 0.541, v1: 0.32, u2: 0.541, v2: 0.46, t: 0.40, dir: 1,  lane:  2.2 }
  ];

  pedRoutes.forEach((pr, idx) => {
    const style = pedPalette[idx % pedPalette.length];
    const isKidWalker = (idx === 0 || idx === 6);
    const mesh = isKidWalker
      ? buildPlayChild({ shirtHex: style.shirtHex, pantsHex: style.pantsHex, isGirl: idx === 6, hasCap: idx === 0, scale: 0.96 })
      : buildStreetPedestrian({ ...style, scale: style.isElder ? 0.94 : 1.0 });

    const p1 = uvToWorld(pr.u1, pr.v1, W);
    const p2 = uvToWorld(pr.u2, pr.v2, W);
    const totalLen = Math.hypot(p2.x - p1.x, p2.z - p1.z) || 1;
    agentGroup.add(mesh);
    streetLifeState.pedestrians.push({
      mesh,
      p1,
      p2,
      totalLen,
      t: pr.t,
      dir: pr.dir,
      lane: pr.lane,
      speedMps: style.isElder ? 1.85 : (isKidWalker ? 2.75 : 2.35 + (idx % 3) * 0.25),
      phase: idx * 1.4
    });
  });
}

function updateStreetLife(dt, elapsed) {
  // 1) 校门前卖冰棍老奶奶悠闲摇大蒲扇 + 买冰棍小朋友轻踮脚指着冰棍箱
  for (const gr of streetLifeState.grannies) {
    const u = gr.mesh.userData;
    if (u.fanGroup) {
      u.fanGroup.rotation.y = Math.sin(elapsed * 4.2 + gr.phase) * 0.52;
    }
    if (u.armR) {
      u.armR.rotation.x = -0.92 + Math.sin(elapsed * 4.2 + gr.phase) * 0.16;
    }
    if (u.headGroup) {
      u.headGroup.rotation.y = Math.sin(elapsed * 1.4 + gr.phase) * 0.28;
    }
  }
  if (streetLifeState.iceBuyerKid) {
    const u = streetLifeState.iceBuyerKid.userData;
    const hop = Math.max(0, Math.sin(elapsed * 4.5));
    u.root.position.y = hop * 0.12;
    u.armR.rotation.x = -1.15 + Math.sin(elapsed * 3.0) * 0.18;
  }

  // 2) 街上推三轮买煤的居民（匀速推行 + 三轮真实滚转 + 双腿交替迈步）
  for (const tr of streetLifeState.coalTrikes) {
    const step = tr.speedMps * dt;
    tr.t += (step / tr.totalLen) * tr.dir;
    if (tr.t > 1) { tr.t = 1; tr.dir = -1; }
    if (tr.t < 0) { tr.t = 0; tr.dir = 1; }

    const x = tr.p1.x + (tr.p2.x - tr.p1.x) * tr.t;
    const z = tr.p1.z + (tr.p2.z - tr.p1.z) * tr.t;
    const dx = (tr.p2.x - tr.p1.x) * tr.dir;
    const dz = (tr.p2.z - tr.p1.z) * tr.dir;
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len;
    const nz = dx / len;

    tr.mesh.position.set(x + nx * tr.lane, 0, z + nz * tr.lane);
    tr.mesh.rotation.y = Math.atan2(dx, dz);

    const u = tr.mesh.userData;
    if (u.wheels) {
      const wheelRot = step / 0.44;
      for (const wg of u.wheels) wg.rotation.x += wheelRot;
    }
    const stride = Math.sin(elapsed * 5.6 + tr.phase);
    if (u.legL && u.legR) {
      u.legL.rotation.x = stride * 0.52;
      u.legR.rotation.x = -stride * 0.52;
    }
  }

  // 3) 街头 16 位往来行人自然迈步摆臂
  for (const ped of streetLifeState.pedestrians) {
    const step = ped.speedMps * dt;
    ped.t += (step / ped.totalLen) * ped.dir;
    if (ped.t > 1) { ped.t = 1; ped.dir = -1; }
    if (ped.t < 0) { ped.t = 0; ped.dir = 1; }

    const x = ped.p1.x + (ped.p2.x - ped.p1.x) * ped.t;
    const z = ped.p1.z + (ped.p2.z - ped.p1.z) * ped.t;
    const dx = (ped.p2.x - ped.p1.x) * ped.dir;
    const dz = (ped.p2.z - ped.p1.z) * ped.dir;
    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len;
    const nz = dx / len;

    ped.mesh.position.set(x + nx * ped.lane, 0, z + nz * ped.lane);
    ped.mesh.rotation.y = Math.atan2(dx, dz);

    const u = ped.mesh.userData;
    const stride = Math.sin(elapsed * 5.8 + ped.phase);
    if (u.legL && u.legR) {
      u.legL.rotation.x = stride * 0.48;
      u.legR.rotation.x = -stride * 0.48;
    }
    if (u.armL && u.armR) {
      u.armL.rotation.x = -stride * 0.34;
      u.armR.rotation.x = stride * 0.28;
    }
    if (u.root) {
      u.root.position.y = Math.abs(stride) * 0.05;
    }
  }
}

/**
 * 在职工大礼堂东面「售票处」窗口前安排 8 位职工与孩子排长队抢购《少林寺》电影票
 */
function initAuditoriumQueue(W) {
  auditoriumQueue.length = 0;
  const hall = (currentData && currentData.buildings || []).find((b) => b.type === 'auditorium');
  if (!hall) return;

  const hallPos = uvToWorld(hall.u, hall.v, W);
  const winX = hallPos.x + hall.w / 2;
  const winZ = hallPos.z + Math.min(hall.d * 0.22, 3.6);

  const specs = [
    { kind: 'adult', shirtHex: 0x355f88, pantsHex: 0x263240, isWoman: false, dz: 0.0, dx: 1.12, role: 'buyer' },
    { kind: 'adult', shirtHex: 0xc94a3d, pantsHex: 0x35424f, isWoman: true,  dz: 1.12, dx: 1.46, role: 'chat' },
    { kind: 'child', shirtHex: 0xf0be3c, pantsHex: 0x2f4d6d, hasCap: true, capHex: 0x3b7bb8, dz: 2.05, dx: 1.32, role: 'kid' },
    { kind: 'adult', shirtHex: 0x5d6970, pantsHex: 0x2c343b, isWoman: false, dz: 3.12, dx: 1.52, role: 'wait' },
    { kind: 'adult', shirtHex: 0xd97d68, pantsHex: 0x384a5e, isWoman: true,  dz: 4.18, dx: 1.36, role: 'peek' },
    { kind: 'child', shirtHex: 0xe66a84, pantsHex: 0x354b6e, isGirl: true,   dz: 5.08, dx: 1.54, role: 'kid' },
    { kind: 'adult', shirtHex: 0x45735c, pantsHex: 0x29333c, isWoman: false, dz: 6.12, dx: 1.42, role: 'wait' },
    { kind: 'adult', shirtHex: 0x4a698c, pantsHex: 0x2d3845, isWoman: false, dz: 7.22, dx: 1.62, role: 'tail' }
  ];

  specs.forEach((sp, idx) => {
    const mesh = sp.kind === 'child'
      ? buildPlayChild({ shirtHex: sp.shirtHex, pantsHex: sp.pantsHex, isGirl: !!sp.isGirl, hasCap: !!sp.hasCap, capHex: sp.capHex, scale: 0.96 })
      : buildQueueAdult({ shirtHex: sp.shirtHex, pantsHex: sp.pantsHex, isWoman: !!sp.isWoman, scale: 1.0 });

    const bx = winX + sp.dx;
    const bz = winZ + sp.dz;
    mesh.position.set(bx, 0.14, bz);
    // 队首面朝西面对售票窗口，后面的人面向北朝窗口排队
    const baseRotY = sp.role === 'buyer' ? -Math.PI * 0.5 : Math.PI;
    mesh.rotation.y = baseRotY;
    agentGroup.add(mesh);

    auditoriumQueue.push({
      mesh,
      role: sp.role,
      baseX: bx,
      baseZ: bz,
      baseRotY,
      phase: idx * 1.35
    });
  });
}

function updateAuditoriumQueue(dt, elapsed) {
  for (const q of auditoriumQueue) {
    const u = q.mesh.userData;
    if (!u) continue;
    const wave = Math.sin(elapsed * 2.4 + q.phase);

    if (q.role === 'buyer') {
      // 队首正微微前倾伸手往半圆售票口递钱拿《少林寺》电影票
      u.armR.rotation.x = -1.15 + Math.sin(elapsed * 3.8) * 0.22;
      u.armL.rotation.x = -0.55;
      u.headGroup.rotation.x = 0.08 + Math.sin(elapsed * 2.5) * 0.06;
    } else if (q.role === 'kid') {
      // 来看《少林寺》的小朋友兴奋地原地轻蹦、挥手向前张望
      const hop = Math.max(0, Math.sin(elapsed * 5.2 + q.phase));
      u.root.position.y = hop * 0.24;
      u.armL.rotation.z = 0.22 + hop * 0.28;
      u.armR.rotation.z = -0.22 - hop * 0.28;
      u.headGroup.rotation.y = Math.sin(elapsed * 2.8 + q.phase) * 0.35;
    } else if (q.role === 'peek') {
      // 侧身伸头向售票窗口张望还有几个人
      q.mesh.position.x = q.baseX + Math.sin(elapsed * 1.4 + q.phase) * 0.18;
      u.headGroup.rotation.y = -0.28 + wave * 0.22;
    } else if (q.role === 'chat') {
      // 回头照看身后小朋友、轻声聊天
      q.mesh.rotation.y = q.baseRotY + Math.sin(elapsed * 1.2 + q.phase) * 0.36;
      u.headGroup.rotation.y = Math.sin(elapsed * 2.2 + q.phase) * 0.35;
    } else {
      // 耐心等候，轻微自然晃身张望
      u.headGroup.rotation.y = wave * 0.28;
      u.armL.rotation.x = wave * 0.08;
      u.armR.rotation.x = -wave * 0.08;
    }
  }
}

/**
 * 在职工大礼堂门口前坪树荫下安排退休老大爷：
 * - 西侧：楚河汉界象棋局（2 位对坐落子的老大爷 + 3 位背手/指点观棋的老大爷）
 * - 东侧：四方扑克牌局（4 位围坐出牌的老大爷 + 2 位摇蒲扇看牌的老大爷）
 */
function initAuditoriumElders(W) {
  auditoriumElders.chessPlayers = [];
  auditoriumElders.chessSpectators = [];
  auditoriumElders.cardPlayers = [];
  auditoriumElders.cardSpectators = [];
  auditoriumElders.chessTable = null;
  auditoriumElders.cardTable = null;

  const hall = (currentData && currentData.buildings || []).find((b) => b.type === 'auditorium');
  if (!hall) return;
  const hallPos = uvToWorld(hall.u, hall.v, W);
  // 礼堂南侧有前伸门廊台阶，桌面整体置于台阶前宽阔前坪树荫下（完全脱离台阶边缘，不挡大门与售票队）
  const frontZ = hallPos.z + hall.d / 2 + 8.6;

  // ===== 1) 大礼堂门口西侧前坪：中国象棋桌 + 2 位对弈大爷 + 3 位观棋大爷 =====
  const chessX = hallPos.x - 13.6;
  const chessZ = frontZ;
  const chessTable = buildChessTable();
  chessTable.position.set(chessX, 0, chessZ);
  agentGroup.add(chessTable);
  auditoriumElders.chessTable = chessTable;

  const chessPair = [
    { dx: -1.22, dz: 0, rotY: Math.PI / 2,  shirtHex: 0xf1eee6, pantsHex: 0x2c3846, hatType: 'straw', holdFan: false },
    { dx: 1.22,  dz: 0, rotY: -Math.PI / 2, shirtHex: 0x5c6b78, pantsHex: 0x242c35, hatType: 'cap',   holdFan: false }
  ];
  chessPair.forEach((sp, idx) => {
    const m = buildElderlyMan({
      shirtHex: sp.shirtHex, pantsHex: sp.pantsHex, hatType: sp.hatType, seated: true, scale: 1.04
    });
    m.position.set(chessX + sp.dx, 0, chessZ + sp.dz);
    m.rotation.y = sp.rotY;
    agentGroup.add(m);
    auditoriumElders.chessPlayers.push({ mesh: m, side: idx, phase: idx * 1.9 });
  });

  const chessSpecs = [
    { dx: -0.35, dz: -1.42, rotY: 0.18,          shirtHex: 0x6c7c66, pantsHex: 0x2a333c, hatType: 'none',  holdFan: true,  role: 'fan' },
    { dx: 0.65,  dz: -1.36, rotY: -0.35,         shirtHex: 0xe6decb, pantsHex: 0x35404d, hatType: 'cap',   holdFan: false, role: 'point' },
    { dx: 0.12,  dz: 1.44,  rotY: Math.PI - 0.1, shirtHex: 0x3b5978, pantsHex: 0x273038, hatType: 'straw', holdFan: false, role: 'backhands' }
  ];
  chessSpecs.forEach((sp, idx) => {
    const m = buildElderlyMan({
      shirtHex: sp.shirtHex, pantsHex: sp.pantsHex, hatType: sp.hatType, seated: false, holdFan: sp.holdFan, scale: 1.02
    });
    m.position.set(chessX + sp.dx, 0, chessZ + sp.dz);
    m.rotation.y = sp.rotY;
    agentGroup.add(m);
    auditoriumElders.chessSpectators.push({ mesh: m, role: sp.role, baseRotY: sp.rotY, phase: idx * 1.7 + 0.4 });
  });

  // ===== 2) 大礼堂门口东侧前坪：四方打扑克牌桌 + 4 位打牌大爷 + 2 位看牌大爷（置于右树东侧空地，避开树冠与售票队） =====
  const cardX = hallPos.x + 15.2;
  const cardZ = frontZ + 0.4;
  const cardTable = buildCardTable();
  cardTable.position.set(cardX, 0, cardZ);
  agentGroup.add(cardTable);
  auditoriumElders.cardTable = cardTable;

  const cardSeats = [
    { dx: 0,     dz: -1.26, rotY: 0,            shirtHex: 0xefece2, pantsHex: 0x2b3642, hatType: 'none' },
    { dx: 1.26,  dz: 0,     rotY: -Math.PI / 2, shirtHex: 0x4b6a82, pantsHex: 0x262e38, hatType: 'cap' },
    { dx: 0,     dz: 1.26,  rotY: Math.PI,      shirtHex: 0x6b7762, pantsHex: 0x2f3842, hatType: 'straw' },
    { dx: -1.26, dz: 0,     rotY: Math.PI / 2,  shirtHex: 0xd9cbb4, pantsHex: 0x303b48, hatType: 'none' }
  ];
  cardSeats.forEach((sp, idx) => {
    const m = buildElderlyMan({
      shirtHex: sp.shirtHex, pantsHex: sp.pantsHex, hatType: sp.hatType, seated: true, holdCards: true, scale: 1.04
    });
    m.position.set(cardX + sp.dx, 0, cardZ + sp.dz);
    m.rotation.y = sp.rotY;
    agentGroup.add(m);
    auditoriumElders.cardPlayers.push({ mesh: m, seat: idx, phase: idx * 1.45 });
  });

  const cardSpecs = [
    { dx: -1.28, dz: -1.22, rotY: Math.PI * 0.25,  shirtHex: 0x5d6e7a, pantsHex: 0x2b343e, hatType: 'straw', holdFan: true },
    { dx: 1.26,  dz: 1.18,  rotY: -Math.PI * 0.75, shirtHex: 0xe8e2d4, pantsHex: 0x34404d, hatType: 'cap',   holdFan: false }
  ];
  cardSpecs.forEach((sp, idx) => {
    const m = buildElderlyMan({
      shirtHex: sp.shirtHex, pantsHex: sp.pantsHex, hatType: sp.hatType, seated: false, holdFan: sp.holdFan, scale: 1.02
    });
    m.position.set(cardX + sp.dx, 0, cardZ + sp.dz);
    m.rotation.y = sp.rotY;
    agentGroup.add(m);
    auditoriumElders.cardSpectators.push({ mesh: m, holdFan: sp.holdFan, baseRotY: sp.rotY, phase: idx * 2.1 + 0.8 });
  });

  auditoriumElders.chessMoveTimer = 0;
  auditoriumElders.chessTurn = 0;
  auditoriumElders.chessStepIdx = 0;
  auditoriumElders.chessAnimT = 1;
  auditoriumElders.chessAnimPiece = null;
  auditoriumElders.chessResetHold = 0;
  auditoriumElders.chessLastMove = null;
  auditoriumElders.cardMoveTimer = 0;
  auditoriumElders.cardTurn = 0;
  syncChessBoardToStep(auditoriumElders.chessGameIdx, 0, false);
}

/**
 * 将 3D 象棋桌 32 枚汉字棋子与 2D 实时观战棋盘精确同步到指定名局的第 stepCount 步
 */
function syncChessBoardToStep(gameIdx, stepCount, animateLast = false) {
  auditoriumElders.chessGameIdx = gameIdx % CHESS_GAMES.length;
  const game = CHESS_GAMES[auditoriumElders.chessGameIdx];
  const clamped = Math.max(0, Math.min(game.moves.length, stepCount));
  auditoriumElders.chessStepIdx = clamped;
  auditoriumElders.chessTurn = clamped % 2; // 0 红方(西), 1 黑方(东)
  auditoriumElders.chessAnimPiece = null;
  auditoriumElders.chessAnimT = 1;
  auditoriumElders.chessLastMove = clamped > 0 ? game.moves[clamped - 1] : null;

  const tbl = auditoriumElders.chessTable;
  if (tbl && tbl.userData && tbl.userData.pieces) {
    const { pieces, boardToLocal, captureSlotLocal } = tbl.userData;
    // 复原 32 子初始状态
    const grid = Array.from({ length: 10 }, () => Array(9).fill(null));
    pieces.forEach((p) => {
      p.col = p.initCol;
      p.row = p.initRow;
      p.captured = false;
      grid[p.row][p.col] = p;
    });
    let capRed = 0, capBlk = 0;
    let movedPiece = null, prevPos = null, dstPos = null;

    for (let i = 0; i < clamped; i++) {
      const [c1, r1, c2, r2] = game.moves[i];
      const mover = grid[r1][c1];
      const victim = grid[r2][c2];
      if (victim) {
        victim.captured = true;
        const slot = captureSlotLocal(victim.side, victim.side === 'r' ? capRed++ : capBlk++);
        victim.mesh.position.set(slot.x, slot.y, slot.z);
      }
      if (mover) {
        if (animateLast && i === clamped - 1) {
          movedPiece = mover;
          prevPos = boardToLocal(c1, r1);
          dstPos = boardToLocal(c2, r2);
        }
        grid[r1][c1] = null;
        grid[r2][c2] = mover;
        mover.col = c2;
        mover.row = r2;
      }
    }
    pieces.forEach((p) => {
      if (!p.captured && p !== movedPiece) {
        const pos = boardToLocal(p.col, p.row);
        p.mesh.position.set(pos.x, pos.y, pos.z);
      }
    });
    if (movedPiece && prevPos && dstPos) {
      auditoriumElders.chessAnimPiece = movedPiece;
      auditoriumElders.chessAnimFrom = prevPos;
      auditoriumElders.chessAnimTo = dstPos;
      auditoriumElders.chessAnimT = 0;
      movedPiece.mesh.position.set(prevPos.x, prevPos.y, prevPos.z);
    }
  }
  renderChessViewer2D();
}

/**
 * 渲染大礼堂象棋 2D 高清实时观战棋盘（仅在浮层展开时重绘，零额外开销）
 */
function renderChessViewer2D() {
  const panel = document.getElementById('chessViewerPanel');
  if (!panel || !panel.classList.contains('open')) return;
  const canvas = document.getElementById('chessBoard2d');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const padX = 24, padY = 24;
  const dx = (W - padX * 2) / 8;
  const dy = (H - padY * 2) / 9;

  // 1) 暖木色棋盘底与网格
  ctx.fillStyle = '#e9c888';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#6c421f';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(padX - 6, padY - 6, W - (padX - 6) * 2, H - (padY - 6) * 2);
  ctx.lineWidth = 1.25;
  for (let r = 0; r <= 9; r++) {
    const y = padY + r * dy;
    ctx.beginPath(); ctx.moveTo(padX, y); ctx.lineTo(W - padX, y); ctx.stroke();
  }
  for (let c = 0; c <= 8; c++) {
    const x = padX + c * dx;
    ctx.beginPath(); ctx.moveTo(x, padY); ctx.lineTo(x, padY + 4 * dy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, padY + 5 * dy); ctx.lineTo(x, padY + 9 * dy); ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(padX, padY + 4 * dy); ctx.lineTo(padX, padY + 5 * dy);
  ctx.moveTo(W - padX, padY + 4 * dy); ctx.lineTo(W - padX, padY + 5 * dy);
  ctx.stroke();
  // 九宫斜线
  [0, 7].forEach((r0) => {
    ctx.beginPath();
    ctx.moveTo(padX + 3 * dx, padY + r0 * dy); ctx.lineTo(padX + 5 * dx, padY + (r0 + 2) * dy);
    ctx.moveTo(padX + 5 * dx, padY + r0 * dy); ctx.lineTo(padX + 3 * dx, padY + (r0 + 2) * dy);
    ctx.stroke();
  });
  ctx.fillStyle = '#5c3416';
  ctx.font = 'bold 18px "KaiTi", "STKaiti", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('楚 河', W * 0.30, padY + 4.5 * dy);
  ctx.fillText('汉 界', W * 0.70, padY + 4.5 * dy);

  // 2) 高亮最新一步起止位置与箭头轨迹
  const lm = auditoriumElders.chessLastMove;
  if (lm) {
    const [c1, r1, c2, r2] = lm;
    const x1 = padX + c1 * dx, y1 = padY + r1 * dy;
    const x2 = padX + c2 * dx, y2 = padY + r2 * dy;
    ctx.strokeStyle = 'rgba(202, 56, 38, 0.75)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(202, 56, 38, 0.25)';
    ctx.beginPath(); ctx.arc(x1, y1, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c83424';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(x2 - 15, y2 - 15, 30, 30);
  }

  // 3) 绘制当前棋盘上所有未吃掉的 3D 同步汉字棋子
  const tbl = auditoriumElders.chessTable;
  if (tbl && tbl.userData && tbl.userData.pieces) {
    for (const p of tbl.userData.pieces) {
      if (p.captured) continue;
      const x = padX + p.col * dx;
      const y = padY + p.row * dy;
      const r = 14.5;
      ctx.save();
      ctx.shadowColor = 'rgba(40, 22, 8, 0.32)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;
      const g = ctx.createRadialGradient(x - 3, y - 3, 2, x, y, r);
      g.addColorStop(0, '#faf0d2');
      g.addColorStop(1, '#d9b574');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      const ink = p.side === 'r' ? '#b9241a' : '#1b2026';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(x, y, r - 2.4, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = ink;
      ctx.font = 'bold 16px "KaiTi", "STKaiti", "SimSun", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.char, x, y + 1);
    }
  }

  // 4) 更新中文记谱解说条与名局标题
  const game = CHESS_GAMES[auditoriumElders.chessGameIdx];
  const subEl = document.getElementById('cvGameSubtitle');
  if (subEl) subEl.textContent = game.subtitle;
  const banner = document.getElementById('cvMoveBanner');
  if (banner) {
    const step = auditoriumElders.chessStepIdx;
    if (step === 0) {
      banner.textContent = '开局摆阵 · 红方先手准备落子';
      banner.classList.remove('is-check');
    } else {
      const sideLabel = step % 2 === 1 ? '红方' : '黑方';
      const note = lm[4], comment = lm[5], isChk = !!lm[6];
      banner.textContent = `第 ${step}/${game.moves.length} 步 · ${sideLabel}【${note}】${comment}`;
      banner.classList.toggle('is-check', isChk);
    }
  }
  document.querySelectorAll('.cv-game-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.chessGame) === auditoriumElders.chessGameIdx);
  });
  const ppBtn = document.getElementById('btnChessPlayPause');
  if (ppBtn) ppBtn.textContent = auditoriumElders.chessPaused ? '▶ 继续' : '⏸ 暂停';
}

function openChessViewerPanel() {
  const panel = document.getElementById('chessViewerPanel');
  if (!panel) return;
  panel.classList.add('open');
  renderChessViewer2D();
}

function closeChessViewerPanel() {
  const panel = document.getElementById('chessViewerPanel');
  if (panel) panel.classList.remove('open');
}

function updateAuditoriumElders(dt, elapsed) {
  // 1) 真实象棋名局：32 枚汉字棋子逐回合按古谱走子、吃子摆桌沿，东西两位大爷同步落子！
  if (auditoriumElders.chessTable) {
    const game = CHESS_GAMES[auditoriumElders.chessGameIdx];
    const stepInterval = 2.4;

    if (!auditoriumElders.chessPaused) {
      if (auditoriumElders.chessStepIdx >= game.moves.length) {
        auditoriumElders.chessResetHold += dt;
        if (auditoriumElders.chessResetHold >= 4.2) {
          auditoriumElders.chessResetHold = 0;
          syncChessBoardToStep((auditoriumElders.chessGameIdx + 1) % CHESS_GAMES.length, 0, false);
        }
      } else {
        auditoriumElders.chessMoveTimer += dt;
        if (auditoriumElders.chessMoveTimer >= stepInterval) {
          auditoriumElders.chessMoveTimer -= stepInterval;
          syncChessBoardToStep(auditoriumElders.chessGameIdx, auditoriumElders.chessStepIdx + 1, true);
        }
      }
    }

    // 驱动刚走出的 3D 棋子平滑抬起划弧线精准落入目标交叉点
    if (auditoriumElders.chessAnimPiece && auditoriumElders.chessAnimT < 1) {
      auditoriumElders.chessAnimT = Math.min(1, auditoriumElders.chessAnimT + dt / 0.65);
      const t = auditoriumElders.chessAnimT;
      const ease = 0.5 - 0.5 * Math.cos(t * Math.PI);
      const f = auditoriumElders.chessAnimFrom;
      const to = auditoriumElders.chessAnimTo;
      auditoriumElders.chessAnimPiece.mesh.position.set(
        f.x + (to.x - f.x) * ease,
        f.y + Math.sin(t * Math.PI) * 0.24,
        f.z + (to.z - f.z) * ease
      );
    }

    const moverSide = auditoriumElders.chessStepIdx > 0 ? (auditoriumElders.chessStepIdx - 1) % 2 : 0;
    const isMovingNow = auditoriumElders.chessAnimT < 1;

    auditoriumElders.chessPlayers.forEach((cp, idx) => {
      const u = cp.mesh.userData;
      const isTurn = idx === moverSide;
      u.headGroup.rotation.x = 0.26 + Math.sin(elapsed * 1.8 + cp.phase) * 0.05;
      u.headGroup.rotation.y = Math.sin(elapsed * 1.2 + cp.phase) * 0.14;
      if (isTurn && isMovingNow) {
        const lift = Math.sin(auditoriumElders.chessAnimT * Math.PI);
        u.armR.rotation.x = -0.68 - lift * 0.78;
        u.armL.rotation.x = -0.44;
      } else {
        u.armR.rotation.x = -0.58 + Math.sin(elapsed * 2.2 + cp.phase) * 0.08;
        u.armL.rotation.x = -0.48;
      }
    });

    auditoriumElders.chessSpectators.forEach((sp) => {
      const u = sp.mesh.userData;
      u.headGroup.rotation.x = 0.28 + Math.sin(elapsed * 2.1 + sp.phase) * 0.08;
      u.headGroup.rotation.y = Math.sin(elapsed * 1.5 + sp.phase) * 0.22;
      if (sp.role === 'backhands') {
        u.armL.rotation.x = 0.48;
        u.armR.rotation.x = 0.48;
        u.armL.rotation.z = -0.25;
        u.armR.rotation.z = 0.25;
      } else if (sp.role === 'point') {
        u.armR.rotation.x = -0.95 + Math.sin(elapsed * 3.2 + sp.phase) * 0.24;
        u.armL.rotation.x = 0.35;
      } else {
        u.armR.rotation.x = -0.75 + Math.sin(elapsed * 4.5 + sp.phase) * 0.25;
        u.armR.rotation.z = -0.18;
        u.armL.rotation.x = 0.32;
      }
    });
  }

  // 2) 打牌桌：4 位老大爷轮流抬手甩牌到桌心，旁观大爷摇扇叫好！
  if (auditoriumElders.cardTable) {
    auditoriumElders.cardMoveTimer += dt;
    const cycle = 1.65;
    if (auditoriumElders.cardMoveTimer >= cycle) {
      auditoriumElders.cardMoveTimer -= cycle;
      auditoriumElders.cardTurn = (auditoriumElders.cardTurn + 1) % 4;
    }
    const p = auditoriumElders.cardMoveTimer / cycle;
    const seatVecs = [[0, -0.62], [0.62, 0], [0, 0.62], [-0.62, 0]];

    auditoriumElders.cardPlayers.forEach((cp, idx) => {
      const u = cp.mesh.userData;
      const isTurn = idx === auditoriumElders.cardTurn;
      // 左手端着扇形扑克牌轻微晃动理牌
      u.armL.rotation.x = -0.98 + Math.sin(elapsed * 2.5 + cp.phase) * 0.06;
      u.headGroup.rotation.x = 0.20 + Math.sin(elapsed * 2.2 + cp.phase) * 0.07;
      u.headGroup.rotation.y = Math.sin(elapsed * 1.9 + cp.phase) * 0.24;
      if (isTurn && p > 0.35 && p < 0.78) {
        // 右手帅气扬起拍桌出牌！
        const slap = Math.sin(((p - 0.35) / 0.43) * Math.PI);
        u.armR.rotation.x = -0.75 - slap * 0.95;
      } else {
        u.armR.rotation.x = -0.62 + Math.sin(elapsed * 3.0 + cp.phase) * 0.10;
      }
    });

    const fc = auditoriumElders.cardTable.userData.flyingCard;
    if (fc) {
      const sv = seatVecs[auditoriumElders.cardTurn];
      const flyT = p < 0.45 ? 0 : Math.min(1, (p - 0.45) / 0.35);
      fc.position.set(
        sv[0] * (1 - flyT),
        0.94 + Math.sin(flyT * Math.PI) * 0.28,
        sv[1] * (1 - flyT)
      );
      fc.rotation.y = flyT * 2.4 + auditoriumElders.cardTurn * 1.1;
    }

    auditoriumElders.cardSpectators.forEach((sp) => {
      const u = sp.mesh.userData;
      u.headGroup.rotation.x = 0.25;
      u.headGroup.rotation.y = Math.sin(elapsed * 2.0 + sp.phase) * 0.32;
      if (sp.holdFan) {
        u.armR.rotation.x = -0.78 + Math.sin(elapsed * 4.8 + sp.phase) * 0.28;
        u.armL.rotation.x = 0.36;
      } else {
        u.armL.rotation.x = 0.45;
        u.armR.rotation.x = 0.45;
      }
    });
  }
}

// =========================================================================
// 4.9 大院标注地点自动溜达小人（真实道路图寻路，绝不穿墙，支持一键跟拍）
// =========================================================================
const ROAMER_GRAPH_NODES = {
  // 生活区东西主街 (v=0.322)
  ew_10: { u: 0.186, v: 0.322 },
  ew_9:  { u: 0.262, v: 0.322 },
  ew_8:  { u: 0.347, v: 0.322 },
  ew_7:  { u: 0.440, v: 0.322 },
  ew_6:  { u: 0.541, v: 0.322 },
  ew_5:  { u: 0.616, v: 0.322 },
  ew_4:  { u: 0.691, v: 0.322 },
  ew_3:  { u: 0.770, v: 0.322 },
  ew_2:  { u: 0.853, v: 0.322 },
  ew_1:  { u: 0.952, v: 0.322 },
  // 居民区 1排~10排 各胡同中线（避开平房与1.8m小院围墙）
  al_10:     { u: 0.186, v: 0.229 },
  al_9:      { u: 0.262, v: 0.220 },
  al_8:      { u: 0.347, v: 0.194 },
  al_7:      { u: 0.440, v: 0.187 },
  al_6_hall: { u: 0.541, v: 0.275 },
  al_6:      { u: 0.541, v: 0.187 },
  al_5:      { u: 0.616, v: 0.175 },
  al_4:      { u: 0.691, v: 0.190 },
  al_3:      { u: 0.772, v: 0.160 },
  al_2_shop: { u: 0.853, v: 0.291 },
  al_2:      { u: 0.853, v: 0.145 },
  al_1:      { u: 0.952, v: 0.103 },
  // 生活区南段（大礼堂广场、厂幼儿园、子弟小学校门与校园）
  mid_gate_n:      { u: 0.436, v: 0.452 },
  plaza_e:         { u: 0.541, v: 0.365 },
  kinder_e:        { u: 0.691, v: 0.375 },
  kinder_s:        { u: 0.691, v: 0.456 },
  school_gate_out: { u: 0.770, v: 0.334 },
  school_gate_in:  { u: 0.770, v: 0.354 },
  school_yard_w:   { u: 0.770, v: 0.378 },
  school_front:    { u: 0.823, v: 0.378 },
  school_gym:      { u: 0.878, v: 0.378 },
  // 生产厂区道路网（穿过厂中门 u=0.436 与东干道口 u=0.660）
  fac_w_n:      { u: 0.354, v: 0.484 },
  mid_gate_s:   { u: 0.436, v: 0.484 },
  fac_off_n:    { u: 0.522, v: 0.478 },
  fac_e_gate:   { u: 0.656, v: 0.482 },
  fac_w_mid:    { u: 0.354, v: 0.562 },
  fac_mid_c:    { u: 0.442, v: 0.562 },
  fac_off_s:    { u: 0.522, v: 0.562 },
  fac_e_n:      { u: 0.656, v: 0.562 },
  fac_boiler_s: { u: 0.798, v: 0.562 },
  fac_w_s:      { u: 0.354, v: 0.746 },
  fac_main_s:   { u: 0.502, v: 0.746 },
  fac_tool_n:   { u: 0.566, v: 0.746 },
  fac_e_s:      { u: 0.656, v: 0.746 },
  fac_wood_s:   { u: 0.768, v: 0.746 },
  fac_w_south:  { u: 0.354, v: 0.885 }
};

const ROAMER_GRAPH_EDGES = [
  ['ew_10', 'ew_9'], ['ew_9', 'ew_8'], ['ew_8', 'ew_7'], ['ew_7', 'ew_6'],
  ['ew_6', 'ew_5'], ['ew_5', 'ew_4'], ['ew_4', 'ew_3'], ['ew_3', 'ew_2'], ['ew_2', 'ew_1'],
  ['ew_10', 'al_10'], ['ew_9', 'al_9'], ['ew_8', 'al_8'], ['ew_7', 'al_7'],
  ['ew_6', 'al_6_hall'], ['al_6_hall', 'al_6'],
  ['ew_5', 'al_5'], ['ew_4', 'al_4'], ['ew_3', 'al_3'],
  ['ew_2', 'al_2_shop'], ['al_2_shop', 'al_2'], ['ew_1', 'al_1'],
  ['ew_7', 'mid_gate_n'], ['ew_6', 'plaza_e'], ['ew_4', 'kinder_e'], ['kinder_e', 'kinder_s'],
  ['ew_3', 'school_gate_out'], ['school_gate_out', 'school_gate_in'],
  ['school_gate_in', 'school_yard_w'], ['school_yard_w', 'school_front'], ['school_front', 'school_gym'],
  // 穿过厂中门与东通道进入南生产厂区
  ['mid_gate_n', 'mid_gate_s'],
  ['kinder_s', 'fac_e_gate'],
  // 厂区内部道路网
  ['fac_w_n', 'mid_gate_s'], ['mid_gate_s', 'fac_off_n'], ['fac_off_n', 'fac_e_gate'],
  ['fac_w_n', 'fac_w_mid'], ['mid_gate_s', 'fac_mid_c'],
  ['fac_w_mid', 'fac_mid_c'], ['fac_mid_c', 'fac_off_s'], ['fac_off_s', 'fac_e_n'], ['fac_e_n', 'fac_boiler_s'],
  ['fac_e_gate', 'fac_e_n'], ['fac_e_n', 'fac_e_s'],
  ['fac_w_mid', 'fac_w_s'], ['fac_w_s', 'fac_w_south'],
  ['fac_w_s', 'fac_main_s'], ['fac_main_s', 'fac_tool_n'], ['fac_tool_n', 'fac_e_s'], ['fac_e_s', 'fac_wood_s']
];

const roamerAdj = (() => {
  const adj = {};
  Object.keys(ROAMER_GRAPH_NODES).forEach((k) => { adj[k] = []; });
  ROAMER_GRAPH_EDGES.forEach(([a, b]) => {
    const na = ROAMER_GRAPH_NODES[a];
    const nb = ROAMER_GRAPH_NODES[b];
    if (!na || !nb) return;
    const dist = Math.hypot(na.u - nb.u, na.v - nb.v);
    adj[a].push({ id: b, w: dist });
    adj[b].push({ id: a, w: dist });
  });
  return adj;
})();

function findNearestRoamerNode(u, v) {
  let bestId = 'ew_7';
  let bestD = Infinity;
  for (const [id, n] of Object.entries(ROAMER_GRAPH_NODES)) {
    const d = Math.hypot(n.u - u, n.v - v);
    if (d < bestD) {
      bestD = d;
      bestId = id;
    }
  }
  return bestId;
}

function findRoamerNodePath(startId, endId) {
  if (startId === endId) return [startId];
  const dist = {};
  const prev = {};
  const visited = new Set();
  Object.keys(ROAMER_GRAPH_NODES).forEach((k) => { dist[k] = Infinity; });
  dist[startId] = 0;

  while (true) {
    let cur = null;
    let curD = Infinity;
    for (const k of Object.keys(ROAMER_GRAPH_NODES)) {
      if (!visited.has(k) && dist[k] < curD) {
        curD = dist[k];
        cur = k;
      }
    }
    if (!cur || cur === endId) break;
    visited.add(cur);
    for (const edge of roamerAdj[cur] || []) {
      const nd = curD + edge.w;
      if (nd < dist[edge.id]) {
        dist[edge.id] = nd;
        prev[edge.id] = cur;
      }
    }
  }

  const res = [];
  let p = endId;
  while (p) {
    res.push(p);
    if (p === startId) break;
    p = prev[p];
  }
  res.reverse();
  return res.length > 0 && res[0] === startId ? res : [startId, endId];
}

function collectRoamerStops(W) {
  if (!currentData) return [];
  const stops = [];
  const usedKeys = new Set();

  // 针对重点地标指定最佳路边打卡节点，确保站在门前/景观前视野最好且绝不穿墙
  const preferredNodeMap = {
    b_red_auditorium: 'al_6_hall',
    b_primary_school: 'school_front',
    b_school_guard: 'school_gate_out',
    b_kinder_nw: 'plaza_e',
    b_mid_gate_guard: 'mid_gate_s',
    b_factory_office: 'fac_off_s',
    b_main_workshop: 'fac_main_s',
    b_sc_ws_2: 'fac_tool_n',
    b_east_long_wh: 'fac_wood_s',
    b_boiler_house: 'fac_boiler_s',
    b_power_substation: 'fac_e_n',
    bungalow_2排_13: 'al_2_shop',
    bungalow_教工排房_3: 'kinder_e'
  };

  // 1) 收集全院所有「有标注/记忆气泡/用户改过备注」的建筑
  (currentData.buildings || []).forEach((b) => {
    if (!b.showPin && !b.pinLabel && !b.memory && !b.userEdited) return;
    const label = (b.userEdited && (b.customLabel || b.name)) || b.pinLabel || b.name;
    if (!label) return;
    const nodeId = preferredNodeMap[b.id] || findNearestRoamerNode(b.u, b.v);
    const nodeUV = ROAMER_GRAPH_NODES[nodeId];
    const standPos = uvToWorld(nodeUV.u, nodeUV.v, W);
    const lookPos = uvToWorld(b.u, b.v, W);
    const key = `b_${b.id}`;
    if (usedKeys.has(key)) return;
    usedKeys.add(key);
    stops.push({ id: key, label, nodeId, standPos, lookPos });
  });

  // 2) 加入底部精选热闹名场面标注点（放烟花、买冰棍、跳绳捉迷藏、双杠吊环、厂门公交大道）
  const extraScenes = [
    { id: 'sc_fireworks', label: '放烟花与弹珠胡同', nodeId: 'al_4', lookU: 0.691, lookV: 0.195 },
    { id: 'sc_jumprope',  label: '7/8排跳绳捉迷藏',  nodeId: 'al_8', lookU: 0.347, lookV: 0.194 },
    { id: 'sc_popsicle',  label: '校门买冰棍摊',     nodeId: 'school_gate_out', lookU: 0.770, lookV: 0.340 },
    { id: 'sc_gym',       label: '操场双杠与吊环',   nodeId: 'school_gym', lookU: 0.878, lookV: 0.369 },
    { id: 'sc_bus',       label: '南门公交大道',     nodeId: 'fac_w_south', lookU: 0.354, lookV: 0.895 }
  ];
  extraScenes.forEach((sc) => {
    const nodeUV = ROAMER_GRAPH_NODES[sc.nodeId];
    if (!nodeUV) return;
    stops.push({
      id: sc.id,
      label: sc.label,
      nodeId: sc.nodeId,
      standPos: uvToWorld(nodeUV.u, nodeUV.v, W),
      lookPos: uvToWorld(sc.lookU, sc.lookV, W)
    });
  });

  return stops;
}

function refillRoamerQueueFor(agent) {
  const arr = [...roamerState.stops];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (agent.targetStop && arr.length > 1 && arr[0].id === agent.targetStop.id) {
    arr.push(arr.shift());
  }
  agent.queue = arr;
}

function getRoamerById(id) {
  return roamerState.agents.find((a) => a.id === id) || null;
}

function refreshRoamerStops() {
  if (!currentData || !roamerState.agents.length) return;
  const W = currentData.meta.worldSize || 600;
  roamerState.stops = collectRoamerStops(W);
  roamerState.agents.forEach((agent) => {
    if (agent.targetStop) {
      const updated = roamerState.stops.find((s) => s.id === agent.targetStop.id);
      if (updated) agent.targetStop.label = updated.label;
    }
    refillRoamerQueueFor(agent);
    updateRoamerPinEl(agent);
  });
  updateRoamerHudText();
}

function planNextRoamerTripFor(agent) {
  if (!agent || !roamerState.stops.length) return;
  if (!agent.queue.length) refillRoamerQueueFor(agent);
  const nextStop = agent.queue.shift();
  if (!agent.queue.length) refillRoamerQueueFor(agent);
  agent.nextPreviewStop = agent.queue[0] || null;

  const W = currentData.meta.worldSize || 600;
  const curUV = worldToUV(agent.pos.x, agent.pos.z, W);
  const startNode = agent.currentNodeId || findNearestRoamerNode(curUV.u, curUV.v);
  const nodeIds = findRoamerNodePath(startNode, nextStop.nodeId);

  const pts = [];
  nodeIds.forEach((nid, idx) => {
    const uv = ROAMER_GRAPH_NODES[nid];
    if (!uv) return;
    const wp = uvToWorld(uv.u, uv.v, W);
    if (idx === 0 && Math.hypot(wp.x - agent.pos.x, wp.z - agent.pos.z) < 2.2) return;
    pts.push({ x: wp.x, z: wp.z, nodeId: nid });
  });
  if (pts.length === 0) {
    pts.push({ x: nextStop.standPos.x, z: nextStop.standPos.z, nodeId: nextStop.nodeId });
  }

  agent.targetStop = nextStop;
  agent.path = pts;
  agent.pathIdx = 0;
  agent.mode = 'walk';
  updateRoamerPinEl(agent);
  if (roamerState.followedId === agent.id) updateRoamerHudText();
}

function updateRoamerPinEl(agent) {
  if (!agent || !agent.pinEl) return;
  const stopName = agent.targetStop ? agent.targetStop.label : '大院街区';
  const verb = agent.mode === 'dwell' ? '正在' : '前往';
  const safeName = escapeRoamerHtml(agent.name);
  const safeStop = escapeRoamerHtml(stopName);
  const isFollowed = roamerState.followedId === agent.id;

  agent.pinEl.className = `roamer-pin ${agent.isAdmin ? 'is-admin' : (agent.isMine ? 'is-mine' : 'is-guest')}${isFollowed ? ' is-followed' : ''}`;
  if (agent.isAdmin) {
    agent.pinEl.innerHTML = `<span class="roamer-role-tag">${safeName}</span><span>${verb}：${safeStop}</span>`;
  } else if (agent.isMine) {
    agent.pinEl.innerHTML = `<span class="roamer-role-tag">✨ 我</span><span>${safeName} · ${verb}：${safeStop}</span>`;
  } else {
    agent.pinEl.innerHTML = `<span class="roamer-role-tag">🚶 老街坊</span><span>${safeName} · ${verb}：${safeStop}</span>`;
  }
}

function updateRoamerHudText() {
  roamerState.agents.forEach(updateRoamerPinEl);
  const hud = document.getElementById('roamerHud');
  if (!hud) return;

  const target = roamerState.followedId ? getRoamerById(roamerState.followedId) : null;
  if (!target) {
    hud.style.display = 'none';
    return;
  }

  hud.style.display = 'flex';
  const stopName = escapeRoamerHtml(target.targetStop ? target.targetStop.label : '大院街区');
  const nextName = escapeRoamerHtml(target.nextPreviewStop ? target.nextPreviewStop.label : '下一处地标');
  const whoLabel = target.isAdmin
    ? `🚶 ${escapeRoamerHtml(target.name)}`
    : (target.isMine ? `✨ 我的小人 · ${escapeRoamerHtml(target.name)}` : `🚶 老街坊 · ${escapeRoamerHtml(target.name)}`);
  const actionTxt = target.mode === 'dwell'
    ? `<strong>${whoLabel}</strong> 正在参观「${stopName}」· 下一站 ${nextName}`
    : `<strong>${whoLabel}</strong> 正前往「${stopName}」`;

  const myLocal = loadMyRoamerLocal();
  const myBtnHtml = myLocal
    ? `<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="修改我的小人名字/装扮或退出溜达">✏️ 我的小人</button>`
    : `<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="起个名字，派自己的小人进大院溜达">✨ 我也来溜达</button>`;
  const switchBtnHtml = roamerState.agents.length > 1
    ? `<button id="btnRoamerSwitch" class="roamer-hud-btn" title="切换跟拍大院里的下一位小人">🔄 换一位 (${roamerState.agents.length})</button>`
    : '';

  hud.innerHTML = `
    <span>${actionTxt}</span>
    <button id="btnRoamerNext" class="roamer-hud-btn" title="让TA立刻前往下一个标注地点">⏭️ 去下一站</button>
    ${switchBtnHtml}
    ${myBtnHtml}
    <button id="btnRoamerStop" class="roamer-hud-btn stop" title="退出跟拍视角">✕ 退出</button>
  `;
  const btnNext = document.getElementById('btnRoamerNext');
  const btnSwitch = document.getElementById('btnRoamerSwitch');
  const btnMine = document.getElementById('btnRoamerOpenMine');
  const btnStop = document.getElementById('btnRoamerStop');
  if (btnNext) btnNext.onclick = () => { planNextRoamerTripFor(target); };
  if (btnSwitch) {
    btnSwitch.onclick = () => {
      const idx = roamerState.agents.findIndex((a) => a.id === target.id);
      const nextAgent = roamerState.agents[(idx + 1) % roamerState.agents.length];
      if (nextAgent) startFollowRoamer(nextAgent.id);
    };
  }
  if (btnMine) btnMine.onclick = () => { openRoamerLoginModal(); };
  if (btnStop) btnStop.onclick = () => { stopFollowRoamer(); };
}

function startFollowRoamer(targetId = ADMIN_ROAMER_ID) {
  const agent = getRoamerById(targetId) || roamerState.agents[0];
  if (!agent || !agent.mesh) return;
  if (currentMode !== 'orbit') {
    setMode('orbit');
  }
  clearSelection();
  roamerState.followedId = agent.id;
  setActiveLandmarkBtn(agent.isMine ? 'lm_my_roamer' : 'lm_roamer');
  const p = agent.pos;
  flyTo([p.x + 24, 24, p.z + 30], [p.x, 1.8, p.z]);
  updateRoamerHudText();
  const title = agent.name;
  showToast(`已开始跟着「${title}」溜达！可随时滚轮缩放或中键旋转查看四周`);
}

function stopFollowRoamer(silent = false) {
  if (!roamerState.followedId) return;
  roamerState.followedId = null;
  if (activeLandmarkId === 'lm_roamer' || activeLandmarkId === 'lm_my_roamer') {
    setActiveLandmarkBtn('');
  }
  updateRoamerHudText();
  if (!silent) showToast('已退出跟拍，大家会继续在大院里自由溜达');
}

function createRoamerAgentInstance({ id, name, style, isAdmin = false, isMine = false, spawnNodeId = 'ew_7', W }) {
  const mesh = buildRoamerPerson(isAdmin ? 'admin' : style);
  agentGroup.add(mesh);

  const nodeUV = ROAMER_GRAPH_NODES[spawnNodeId] || ROAMER_GRAPH_NODES.ew_7;
  const startPt = uvToWorld(nodeUV.u, nodeUV.v, W);
  const pos = new THREE.Vector3(startPt.x, 0, startPt.z);
  mesh.position.copy(pos);

  const pinEl = document.createElement('button');
  pinEl.className = 'roamer-pin';
  pinEl.title = `点击跟着「${name}」逛大院`;
  pinEl.onclick = (e) => {
    e.stopPropagation();
    startFollowRoamer(id);
  };
  document.body.appendChild(pinEl);

  const agent = {
    id,
    name,
    style: isAdmin ? 'admin' : style,
    isAdmin,
    isMine,
    mesh,
    pinEl,
    pos,
    yaw: 0,
    queue: [],
    currentNodeId: spawnNodeId,
    targetStop: null,
    nextPreviewStop: null,
    path: [],
    pathIdx: 0,
    mode: 'walk',
    dwellTimer: 0,
    speed: isAdmin ? 7.4 : (6.3 + Math.random() * 1.4),
    animPhase: Math.random() * Math.PI * 2
  };

  refillRoamerQueueFor(agent);
  if (isAdmin) {
    const firstIdx = agent.queue.findIndex((s) => s.id === 'b_red_auditorium' || s.id === 'b_primary_school');
    if (firstIdx > 0) {
      const [first] = agent.queue.splice(firstIdx, 1);
      agent.queue.unshift(first);
    }
  }
  planNextRoamerTripFor(agent);
  return agent;
}

function disposeRoamerAgent(agent) {
  if (!agent) return;
  if (agent.mesh && agent.mesh.parent) agent.mesh.parent.remove(agent.mesh);
  if (agent.pinEl && agent.pinEl.parentNode) agent.pinEl.parentNode.removeChild(agent.pinEl);
}

function initRoamer(W) {
  roamerState.agents.forEach(disposeRoamerAgent);
  roamerState.agents = [];
  roamerState.stops = collectRoamerStops(W);

  // 第 0 位常驻主角：小强（明黄小草帽 + 薄荷青夹克）
  const panqiang = createRoamerAgentInstance({
    id: ADMIN_ROAMER_ID,
    name: '小强',
    style: 'admin',
    isAdmin: true,
    isMine: false,
    spawnNodeId: 'ew_7',
    W
  });
  roamerState.agents.push(panqiang);

  // 若已拉取过云端访客溜达小人，立即同步恢复
  if (latestUgcData && Array.isArray(latestUgcData.roamers)) {
    syncGuestRoamers(latestUgcData.roamers);
  }
}

function syncGuestRoamers(cloudList = []) {
  if (!currentData) return;
  const W = currentData.meta.worldSize || 600;
  const visibleGuests = (Array.isArray(cloudList) ? cloudList : [])
    .filter((r) => r && !r.hidden)
    .slice(0, 20);

  // 校验本机保存的小人是否仍有效（若已被管理员删除，自动退出本地登录态）
  let myLocal = loadMyRoamerLocal();
  if (myLocal && !visibleGuests.some((r) => r.id === myLocal.id)) {
    // 若管理员仅屏蔽或已删除，重新同步本地态
    const existsEvenHidden = (Array.isArray(cloudList) ? cloudList : []).some((r) => r && r.id === myLocal.id);
    if (!existsEvenHidden) {
      saveMyRoamerLocal(null);
      myLocal = null;
    }
  }
  const myId = myLocal ? myLocal.id : null;

  const incomingIds = new Set(visibleGuests.map((r) => r.id));

  // 1) 移除云端已退出/被删除/被屏蔽的访客小人（永远保留管理员潘强）
  const kept = [];
  roamerState.agents.forEach((agent) => {
    if (agent.isAdmin || incomingIds.has(agent.id)) {
      kept.push(agent);
    } else {
      if (roamerState.followedId === agent.id) {
        roamerState.followedId = null;
      }
      disposeRoamerAgent(agent);
    }
  });
  roamerState.agents = kept;

  // 2) 更新已有访客小人（改名/换装）或新增访客小人
  visibleGuests.forEach((r, idx) => {
    const isMine = Boolean(myId && r.id === myId);
    if (isMine && myLocal && (myLocal.name !== r.name || myLocal.style !== r.style)) {
      saveMyRoamerLocal({ ...myLocal, name: r.name, style: r.style });
    }
    const existing = roamerState.agents.find((a) => a.id === r.id);
    if (existing) {
      existing.name = r.name;
      existing.isMine = isMine;
      if (existing.style !== r.style) {
        existing.style = r.style;
        const oldPos = existing.pos.clone();
        const oldYaw = existing.yaw;
        if (existing.mesh && existing.mesh.parent) existing.mesh.parent.remove(existing.mesh);
        const newMesh = buildRoamerPerson(r.style);
        newMesh.position.copy(oldPos);
        newMesh.rotation.y = oldYaw;
        agentGroup.add(newMesh);
        existing.mesh = newMesh;
      }
      updateRoamerPinEl(existing);
    } else {
      const spawnNodeId = GUEST_SPAWN_NODES[idx % GUEST_SPAWN_NODES.length];
      const agent = createRoamerAgentInstance({
        id: r.id,
        name: r.name,
        style: r.style,
        isAdmin: false,
        isMine,
        spawnNodeId,
        W
      });
      roamerState.agents.push(agent);
    }
  });

  buildLandmarkBar();
  updateRoamerHudText();
  updateStats();
}

function updateRoamer(dt, elapsed) {
  const lerpAngle = (a, b, t) => {
    let diff = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    return a + diff * Math.min(1, t);
  };

  for (const agent of roamerState.agents) {
    const m = agent.mesh;
    if (!m) continue;
    const u = m.userData;
    const prevX = agent.pos.x;
    const prevZ = agent.pos.z;
    const phase = elapsed + (agent.animPhase || 0);

    if (agent.mode === 'walk') {
      const wp = agent.path[agent.pathIdx];
      if (!wp) {
        agent.mode = 'dwell';
        agent.dwellTimer = 3.6 + Math.random() * 1.4;
        updateRoamerPinEl(agent);
        if (roamerState.followedId === agent.id) updateRoamerHudText();
      } else {
        const dx = wp.x - agent.pos.x;
        const dz = wp.z - agent.pos.z;
        const dist = Math.hypot(dx, dz);
        const step = agent.speed * dt;
        if (dist <= step + 0.35) {
          agent.pos.x = wp.x;
          agent.pos.z = wp.z;
          if (wp.nodeId) agent.currentNodeId = wp.nodeId;
          agent.pathIdx++;
          if (agent.pathIdx >= agent.path.length) {
            agent.mode = 'dwell';
            agent.dwellTimer = 3.8 + Math.random() * 1.4;
            updateRoamerPinEl(agent);
            if (roamerState.followedId === agent.id) updateRoamerHudText();
          }
        } else {
          agent.pos.x += (dx / dist) * step;
          agent.pos.z += (dz / dist) * step;
          const targetYaw = Math.atan2(dx, dz);
          agent.yaw = lerpAngle(agent.yaw, targetYaw, dt * 8);
        }

        const stride = Math.sin(phase * 7.2);
        if (u.legL && u.legR) {
          u.legL.rotation.x = stride * 0.52;
          u.legR.rotation.x = -stride * 0.52;
        }
        if (u.armL && u.armR) {
          u.armL.rotation.x = -stride * 0.42;
          u.armR.rotation.x = stride * 0.42;
          u.armR.rotation.z = 0;
        }
        if (u.headGroup) {
          u.headGroup.rotation.y = Math.sin(phase * 1.6) * 0.14;
        }
        if (u.root) {
          u.root.position.y = Math.abs(stride) * 0.08;
        }
      }
    } else {
      agent.dwellTimer -= dt;
      if (agent.targetStop && agent.targetStop.lookPos) {
        const lx = agent.targetStop.lookPos.x - agent.pos.x;
        const lz = agent.targetStop.lookPos.z - agent.pos.z;
        if (Math.hypot(lx, lz) > 0.5) {
          agent.yaw = lerpAngle(agent.yaw, Math.atan2(lx, lz), dt * 5);
        }
      }
      if (u.legL && u.legR) {
        u.legL.rotation.x *= 0.85;
        u.legR.rotation.x *= 0.85;
      }
      if (u.armL && u.armR) {
        u.armL.rotation.x *= 0.85;
        const admireWave = Math.max(0, Math.sin(phase * 1.8));
        u.armR.rotation.x = -0.35 - admireWave * 0.55;
      }
      if (u.headGroup) {
        u.headGroup.rotation.y = Math.sin(phase * 2.1) * 0.42;
      }
      if (u.root) {
        u.root.position.y = Math.sin(phase * 2.5) * 0.025;
      }
      if (agent.dwellTimer <= 0) {
        planNextRoamerTripFor(agent);
      }
    }

    m.position.copy(agent.pos);
    m.rotation.y = agent.yaw;

    if (u.ring) {
      const pulse = 1 + Math.sin(phase * 3.4) * 0.10;
      u.ring.scale.setScalar(pulse);
    }

    // 跟拍模式：将当前跟拍小人的位移同步叠加到相机与目标点
    if (roamerState.followedId === agent.id && currentMode === 'orbit') {
      const moveDx = agent.pos.x - prevX;
      const moveDz = agent.pos.z - prevZ;
      if (camAnim) {
        camAnim.endPos.x += moveDx;
        camAnim.endPos.z += moveDz;
        camAnim.endLook.x += moveDx;
        camAnim.endLook.z += moveDz;
      } else {
        camera.position.x += moveDx;
        camera.position.z += moveDz;
        controls.target.x += moveDx;
        controls.target.z += moveDz;
      }
    }
  }
}

// -------------------------------------------------------------------------
// 老街坊登录起名派小人进院溜达弹窗（创建 / 改名换装 / 退出溜达）
// -------------------------------------------------------------------------
const roamerModalOverlay = document.getElementById('roamerLoginOverlay');
const closeRoamerModalBtn = document.getElementById('closeRoamerModalBtn');
const roamerModalTitle = document.getElementById('roamerModalTitle');
const roamerModalSub = document.getElementById('roamerModalSub');
const roamerNameInput = document.getElementById('roamerNameInput');
const roamerStyleGrid = document.getElementById('roamerStyleGrid');
const btnRoamerSave = document.getElementById('btnRoamerSave');
const btnRoamerFollowMine = document.getElementById('btnRoamerFollowMine');
const btnRoamerLeave = document.getElementById('btnRoamerLeave');
const GUEST_STYLE_KEYS = ['blue', 'red', 'orange', 'purple', 'khaki', 'green'];
let selectedRoamerStyle = 'blue';
let roamerModalBusy = false;

function renderRoamerStyleGrid() {
  if (!roamerStyleGrid) return;
  roamerStyleGrid.innerHTML = GUEST_STYLE_KEYS.map((key) => {
    const st = ROAMER_STYLE_PRESETS[key];
    return `
      <button type="button" class="roamer-style-chip ${key === selectedRoamerStyle ? 'active' : ''}" data-rstyle="${key}">
        <span class="roamer-style-swatch" style="background:${st.badgeBg}"></span>
        <span>${st.label}</span>
      </button>
    `;
  }).join('');
}

function openRoamerLoginModal() {
  if (!roamerModalOverlay) return;
  const myLocal = loadMyRoamerLocal();
  if (myLocal) {
    if (roamerModalTitle) roamerModalTitle.textContent = `🚶 我的小人「${myLocal.name}」正在大院溜达`;
    if (roamerModalSub) roamerModalSub.textContent = '你可以随时给自己的小人改名、换装扮，或退出溜达让TA回家休息';
    if (roamerNameInput) roamerNameInput.value = myLocal.name || '';
    selectedRoamerStyle = GUEST_STYLE_KEYS.includes(myLocal.style) ? myLocal.style : 'blue';
    if (btnRoamerSave) btnRoamerSave.textContent = '💾 保存修改';
    if (btnRoamerFollowMine) btnRoamerFollowMine.style.display = 'inline-flex';
    if (btnRoamerLeave) btnRoamerLeave.style.display = 'inline-flex';
  } else {
    if (roamerModalTitle) roamerModalTitle.textContent = '🚶 报到入园 · 起个名字去溜达';
    if (roamerModalSub) roamerModalSub.textContent = '起个名字登录后，大院里就会多出一个属于你的小人到处串门溜达';
    if (roamerNameInput) {
      const homeName = document.getElementById('ugcHomeName');
      roamerNameInput.value = (homeName && homeName.value.trim()) ? homeName.value.trim().slice(0, 12) : '';
    }
    selectedRoamerStyle = GUEST_STYLE_KEYS[Math.floor(Math.random() * GUEST_STYLE_KEYS.length)];
    if (btnRoamerSave) btnRoamerSave.textContent = '🚶 登录并出发溜达';
    if (btnRoamerFollowMine) btnRoamerFollowMine.style.display = 'none';
    if (btnRoamerLeave) btnRoamerLeave.style.display = 'none';
  }
  renderRoamerStyleGrid();
  roamerModalOverlay.classList.add('open');
  setTimeout(() => { if (roamerNameInput) roamerNameInput.focus(); }, 60);
}

function closeRoamerLoginModal() {
  if (roamerModalOverlay) roamerModalOverlay.classList.remove('open');
}

if (roamerStyleGrid) {
  roamerStyleGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-rstyle]');
    if (!btn) return;
    selectedRoamerStyle = btn.getAttribute('data-rstyle');
    renderRoamerStyleGrid();
  });
}
if (closeRoamerModalBtn) closeRoamerModalBtn.onclick = closeRoamerLoginModal;
if (roamerModalOverlay) {
  roamerModalOverlay.addEventListener('click', (e) => {
    if (e.target === roamerModalOverlay) closeRoamerLoginModal();
  });
}
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && roamerModalOverlay && roamerModalOverlay.classList.contains('open')) {
    closeRoamerLoginModal();
  }
});

if (btnRoamerFollowMine) {
  btnRoamerFollowMine.onclick = () => {
    const myLocal = loadMyRoamerLocal();
    closeRoamerLoginModal();
    if (myLocal) startFollowRoamer(myLocal.id);
  };
}

if (btnRoamerSave) {
  btnRoamerSave.onclick = async () => {
    if (roamerModalBusy) return;
    const name = roamerNameInput ? roamerNameInput.value.trim() : '';
    if (name.length < 1 || name.length > 12) {
      showToast('请给自己起个名字（1~12个字）');
      if (roamerNameInput) roamerNameInput.focus();
      return;
    }
    const myLocal = loadMyRoamerLocal();
    roamerModalBusy = true;
    btnRoamerSave.disabled = true;
    try {
      if (myLocal) {
        const res = await fetch(`/api/ugc/roamer/${encodeURIComponent(myLocal.id)}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'X-Owner-Token': myLocal.editToken
          },
          body: JSON.stringify({ name, style: selectedRoamerStyle })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || '修改失败');
        saveMyRoamerLocal({ ...myLocal, name: data.item.name, style: data.item.style });
        await ugcCtrl.reload(true);
        closeRoamerLoginModal();
        startFollowRoamer(myLocal.id);
        showToast(`已更新你的溜达小人「${data.item.name}」！`);
      } else {
        const res = await fetch('/api/ugc/roamer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, style: selectedRoamerStyle })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error || '入园失败');
        saveMyRoamerLocal({
          id: data.item.id,
          name: data.item.name,
          style: data.item.style,
          editToken: data.editToken
        });
        await ugcCtrl.reload(true);
        closeRoamerLoginModal();
        startFollowRoamer(data.item.id);
        showToast(`欢迎「${data.item.name}」进院！你的专属小人已经出发溜达啦`);
      }
    } catch (err) {
      showToast(`操作失败：${err.message}`);
    } finally {
      roamerModalBusy = false;
      btnRoamerSave.disabled = false;
    }
  };
}

if (btnRoamerLeave) {
  btnRoamerLeave.onclick = async () => {
    const myLocal = loadMyRoamerLocal();
    if (!myLocal || roamerModalBusy) return;
    if (!window.confirm(`确认让你的小人「${myLocal.name}」退出大院溜达吗？`)) return;
    roamerModalBusy = true;
    btnRoamerLeave.disabled = true;
    try {
      const res = await fetch(`/api/ugc/roamer/${encodeURIComponent(myLocal.id)}`, {
        method: 'DELETE',
        headers: { 'X-Owner-Token': myLocal.editToken }
      });
      if (res.status !== 404) {
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) throw new Error(data.error || '退出失败');
      }
      saveMyRoamerLocal(null);
      if (roamerState.followedId === myLocal.id) stopFollowRoamer(true);
      await ugcCtrl.reload(true);
      closeRoamerLoginModal();
      showToast(`「${myLocal.name}」已回家休息，欢迎随时再来大院溜达！`);
    } catch (err) {
      showToast(`退出失败：${err.message}`);
    } finally {
      roamerModalBusy = false;
      btnRoamerLeave.disabled = false;
    }
  };
}

// 飘雪粒子系统（冬日初雪模式启用）
function initSnowSystem() {
  const count = 900;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 680;
    positions[i * 3 + 1] = Math.random() * 210 + 5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 680;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 2.3,
    transparent: true,
    opacity: 0.85
  });
  snowPoints = new THREE.Points(geo, mat);
  snowPoints.visible = false;
  scene.add(snowPoints);
}

// =========================================================================
// 5. 四季与时光切换
// =========================================================================
function applySeason(season, silent = false) {
  currentSeason = season;
  document.querySelectorAll('.season-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.season === season);
  });

  const presets = {
    summer: {
      sky: 0xefe8d8,
      fogDensity: 0.00068,
      sunColor: 0xfff1d6,
      sunInt: 1.48,
      sunPos: [220, 310, 190],
      hemiSky: 0xfffaf0,
      hemiGround: 0x9b907e,
      hemiInt: 0.92,
      emissive: 0.0,
      foliageMode: 'summer',
      snow: false
    },
    dusk: {
      sky: 0xd8a88b,
      fogDensity: 0.00088,
      sunColor: 0xff9e5e,
      sunInt: 1.35,
      sunPos: [-280, 115, 160],
      hemiSky: 0xf4b68c,
      hemiGround: 0x4b4252,
      hemiInt: 0.65,
      emissive: 0.95,
      foliageMode: 'dusk',
      snow: false
    },
    autumn: {
      sky: 0xe6e4d8,
      fogDensity: 0.00072,
      sunColor: 0xffe4b3,
      sunInt: 1.4,
      sunPos: [210, 220, 230],
      hemiSky: 0xfff4dd,
      hemiGround: 0x9f8b67,
      hemiInt: 0.88,
      emissive: 0.0,
      foliageMode: 'autumn',
      snow: false
    },
    winter: {
      sky: 0xdce4ea,
      fogDensity: 0.00084,
      sunColor: 0xf0f6ff,
      sunInt: 1.22,
      sunPos: [180, 210, 260],
      hemiSky: 0xeff5fc,
      hemiGround: 0xa5b1bd,
      hemiInt: 0.96,
      emissive: 0.32,
      foliageMode: 'winter',
      snow: true
    }
  };

  const p = presets[season] || presets.summer;
  scene.background.setHex(p.sky);
  scene.fog.color.setHex(p.sky);
  scene.fog.density = p.fogDensity;

  sunLight.color.setHex(p.sunColor);
  sunLight.intensity = p.sunInt;
  sunLight.position.set(...p.sunPos);
  hemiLight.color.setHex(p.hemiSky);
  hemiLight.groundColor.setHex(p.hemiGround);
  hemiLight.intensity = p.hemiInt;

  if (baseGroundMesh) {
    baseGroundMesh.material.color.setHex(p.snow ? 0xe7edf2 : 0xe7dfc9);
  }

  envRefs.litMaterials.forEach((m) => {
    m.emissiveIntensity = p.emissive;
  });
  envRefs.lampCones.forEach((cone) => {
    cone.visible = p.emissive >= 0.3;
  });
  busLitMaterials.forEach((m) => {
    m.emissiveIntensity = p.emissive;
  });
  busHeadlightCones.forEach((cone) => {
    cone.visible = p.emissive >= 0.3;
  });

  const autumnPalette = [0xcfa03e, 0xd88835, 0xb87633];
  envRefs.foliageMaterials.forEach((m, idx) => {
    if (p.foliageMode === 'autumn') {
      m.color.setHex(autumnPalette[idx % autumnPalette.length]);
    } else if (p.foliageMode === 'winter') {
      m.color.setHex(0x8e9d93);
    } else if (p.foliageMode === 'dusk') {
      m.color.setHex(0x466642);
    } else {
      m.color.setHex(m.userData.summerColor || 0x58824b);
    }
  });

  envRefs.snowMeshes.forEach((s) => { s.visible = p.snow; });
  if (snowPoints) snowPoints.visible = p.snow;
  if (audioCtrl) audioCtrl.setSeason(season);

  if (!silent) {
    const names = { summer: '盛夏午后', dusk: '傍晚下班 · 万家灯火', autumn: '呼和浩特深秋金叶', winter: '冬日初雪 · 锅炉供暖季' };
    showToast(`已切换氛围：${names[season]}`);
  }
}

// =========================================================================
// 6. 悬浮记忆气泡 + 复古时空记忆卡片
// =========================================================================
const pinLayer = document.getElementById('pinLayer');
const pinItems = [];

// 桌面鼠标原生 dblclick + 手机触控 480ms 双点双保险（带去重锁，单击绝不误弹标签或卡片）
function bindDoubleActivate(el, onDouble) {
  let lastTapAt = 0;
  let lastFiredAt = 0;
  const fire = (e) => {
    const now = performance.now();
    if (now - lastFiredAt < 260) return;
    lastFiredAt = now;
    lastTapAt = 0;
    onDouble(e);
  };
  el.addEventListener('dblclick', (e) => {
    e.stopPropagation();
    fire(e);
  });
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    const now = performance.now();
    if (now - lastTapAt <= 480 && now - lastFiredAt >= 260) {
      fire(e);
    } else {
      lastTapAt = now;
    }
  });
}

function rebuildPinOverlay() {
  pinLayer.querySelectorAll('.memory-pin').forEach((el) => el.remove());
  pinItems.length = 0;
  if (!currentData) return;

  const W = currentData.meta.worldSize || 600;
  currentData.buildings.forEach((b) => {
    if (!b.showPin && !b.pinLabel) return;
    const labelText = b.pinLabel || b.name;
    const el = document.createElement('button');
    el.className = 'memory-pin';
    el.title = '双击查看建筑记忆或填写标注';
    el.innerHTML = `<span class="pin-dot"></span><span class="pin-text">${labelText}</span>`;
    bindDoubleActivate(el, () => {
      if (currentMode === 'ugc') {
        ugcCtrl.handleMapPick({ u: b.u, v: b.v, y: (b.height || 4) + 0.5, buildingName: b.name });
      } else {
        openMemoryCard(b);
        flyToBuilding(b);
      }
    });
    pinLayer.appendChild(el);
    const { x, z } = uvToWorld(b.u, b.v, W);
    pinItems.push({
      el,
      pos: new THREE.Vector3(x, (b.height || 10) + 5.5, z),
      building: b
    });
  });
}

function rebuildUgcScene(ugcData) {
  latestUgcData = ugcData || { homes: [], props: [] };
  while (ugcGroup.children.length) ugcGroup.remove(ugcGroup.children[0]);
  homePinItems.forEach((hp) => {
    if (hp.el && hp.el.parentNode) hp.el.parentNode.removeChild(hp.el);
  });
  homePinItems.length = 0;
  if (!currentData) return;

  const W = currentData.meta.worldSize || 600;

  // 1) 渲染所有未被屏蔽的玩家小物件（树、草坪、垃圾桶、长椅、石桌、路灯、花坛、二八大杠）
  (latestUgcData.props || []).forEach((p) => {
    if (p.hidden) return;
    const mesh = buildUgcProp(p, W, envRefs);
    ugcGroup.add(mesh);
  });

  // 2) 渲染所有未被屏蔽的玩家「我家标注」（3D 轻标杆 + 卡通头像门牌悬浮气泡）
  (latestUgcData.homes || []).forEach((h) => {
    if (h.hidden) return;
    const marker = buildHomeMarker(h, W);
    ugcGroup.add(marker);

    const av = getAvatarMeta(h.avatar);
    const el = document.createElement('button');
    el.className = 'home-pin';
    const shortTitle = h.address ? `${h.name} · ${h.address}` : h.name;
    el.title = '双击查看或修改家庭标注';
    el.innerHTML = `<span class="home-pin-av" style="background:${av.bg}">${av.emoji}</span><span>${shortTitle}</span>`;
    bindDoubleActivate(el, () => {
      ugcCtrl.openHomeDetail(h);
      const { x, z } = uvToWorld(h.u, h.v, W);
      flyTo([x + 28, 28, z + 34], [x, (h.y || 4) * 0.6, z]);
    });
    pinLayer.appendChild(el);
    const { x, z } = uvToWorld(h.u, h.v, W);
    homePinItems.push({
      el,
      pos: new THREE.Vector3(x, (Number(h.y) || 4.2) + 2.6, z),
      item: h
    });
  });

  // 3) 同步云端老街坊自定义溜达小人
  syncGuestRoamers(latestUgcData.roamers || []);

  applySeason(currentSeason, true);
  updateStats();
}

function updatePinPositions() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const tmp = new THREE.Vector3();

  // 更新大院全部溜达小人（管理员潘强 + 玩家自定义小人）头顶实时动态气泡，点击即可跟拍
  for (const agent of roamerState.agents) {
    if (!agent.pinEl || !agent.mesh) continue;
    if (currentMode !== 'orbit' && currentMode !== 'ugc') {
      agent.pinEl.style.display = 'none';
    } else {
      tmp.set(agent.pos.x, 4.4, agent.pos.z).project(camera);
      if (tmp.z > 1) {
        agent.pinEl.style.display = 'none';
      } else {
        const sx = (tmp.x * 0.5 + 0.5) * w;
        const sy = (-tmp.y * 0.5 + 0.5) * h;
        if (sx < -120 || sx > w + 120 || sy < -40 || sy > h + 40) {
          agent.pinEl.style.display = 'none';
        } else {
          agent.pinEl.style.display = 'flex';
          agent.pinEl.style.transform = `translate(-50%, -100%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
        }
      }
    }
  }

  if (!showPins) {
    pinLayer.style.display = 'none';
    return;
  }
  pinLayer.style.display = 'block';

  for (const item of pinItems) {
    tmp.copy(item.pos).project(camera);
    if (tmp.z > 1) {
      item.el.style.display = 'none';
      continue;
    }
    const sx = (tmp.x * 0.5 + 0.5) * w;
    const sy = (-tmp.y * 0.5 + 0.5) * h;
    if (sx < -80 || sx > w + 80 || sy < -40 || sy > h + 40) {
      item.el.style.display = 'none';
    } else {
      item.el.style.display = 'flex';
      item.el.style.transform = `translate(-50%, -100%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
    }
  }

  // 投影所有玩家的卡通头像家庭门牌气泡
  for (const hp of homePinItems) {
    tmp.copy(hp.pos).project(camera);
    if (tmp.z > 1) {
      hp.el.style.display = 'none';
      continue;
    }
    const sx = (tmp.x * 0.5 + 0.5) * w;
    const sy = (-tmp.y * 0.5 + 0.5) * h;
    if (sx < -100 || sx > w + 100 || sy < -40 || sy > h + 40) {
      hp.el.style.display = 'none';
    } else {
      hp.el.style.display = 'flex';
      hp.el.style.transform = `translate(-50%, -100%) translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
    }
  }
}

const memoryModal = document.getElementById('memoryCard');
const lightbox = document.getElementById('photoLightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
let currentMemoryBuilding = null;
let activeGallery = [];
let activeGalleryIdx = 0;

function renderGallerySlide() {
  const imgEl = document.getElementById('memPhoto');
  const capEl = document.getElementById('memCaption');
  const prevBtn = document.getElementById('btnPrevPhoto');
  const nextBtn = document.getElementById('btnNextPhoto');
  const counterEl = document.getElementById('memPhotoCounter');
  const thumbBar = document.getElementById('memThumbBar');

  const cur = activeGallery[activeGalleryIdx] || activeGallery[0];
  imgEl.src = cur.src;
  capEl.textContent = cur.caption || '老社区实拍记忆';

  const multi = activeGallery.length > 1;
  prevBtn.style.display = multi ? 'block' : 'none';
  nextBtn.style.display = multi ? 'block' : 'none';
  counterEl.style.display = multi ? 'inline-block' : 'none';
  counterEl.textContent = `${activeGalleryIdx + 1} / ${activeGallery.length}`;

  thumbBar.innerHTML = '';
  thumbBar.style.display = multi ? 'flex' : 'none';
  if (multi) {
    activeGallery.forEach((p, idx) => {
      const th = document.createElement('img');
      th.className = 'mem-thumb' + (idx === activeGalleryIdx ? ' active' : '');
      th.src = p.src;
      th.title = p.caption || '';
      th.onclick = () => {
        activeGalleryIdx = idx;
        renderGallerySlide();
      };
      thumbBar.appendChild(th);
    });
  }
}

document.getElementById('btnPrevPhoto').onclick = () => {
  if (activeGallery.length <= 1) return;
  activeGalleryIdx = (activeGalleryIdx - 1 + activeGallery.length) % activeGallery.length;
  renderGallerySlide();
};

document.getElementById('btnNextPhoto').onclick = () => {
  if (activeGallery.length <= 1) return;
  activeGalleryIdx = (activeGalleryIdx + 1) % activeGallery.length;
  renderGallerySlide();
};

document.getElementById('memPhoto').onclick = () => {
  const cur = activeGallery[activeGalleryIdx];
  if (!cur) return;
  lightboxImg.src = cur.src;
  lightboxCaption.textContent = `${document.getElementById('memTitle').textContent} — ${cur.caption || ''}`;
  lightbox.classList.add('open');
};

document.getElementById('closeLightboxBtn').onclick = () => lightbox.classList.remove('open');
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('open');
});

function openMemoryCard(building) {
  currentMemoryBuilding = building;
  const mem = building.memory || {
    year: '老厂记忆',
    title: building.name,
    story: '这栋老建筑还没有录入文字记忆。点击下方按钮，写下你在这里的故事，或者上传一张当年的老照片吧！',
    photo: '',
    photoCaption: '等待老厂友补充照片'
  };

  document.getElementById('memZone').textContent = building.zone || '呼和浩特机床附件厂';
  document.getElementById('memYear').textContent = mem.year || '老厂记忆';
  document.getElementById('memTitle').textContent = mem.title || building.name;
  document.getElementById('memStory').textContent = mem.story || '暂无文字故事，欢迎点击下方补充记忆。';

  const photoWrapEl = memoryModal.querySelector('.mem-photo-wrap');
  if (Array.isArray(mem.photos) && mem.photos.length > 0) {
    activeGallery = mem.photos;
  } else if (mem.photo) {
    activeGallery = [{ src: mem.photo, caption: mem.photoCaption || '老社区实拍记忆' }];
  } else {
    activeGallery = [];
  }
  activeGalleryIdx = 0;
  if (photoWrapEl) {
    photoWrapEl.style.display = activeGallery.length > 0 ? 'block' : 'none';
  }
  if (activeGallery.length > 0) {
    renderGallerySlide();
  }

  const memAdminBar = document.getElementById('memAdminBar');
  const btnMemAdminDelPin = document.getElementById('btnMemAdminDelPin');
  const isAdminLoggedIn = Boolean(sessionStorage.getItem('hhht_guestbook_admin_token'));
  if (memAdminBar) {
    memAdminBar.style.display = isAdminLoggedIn ? 'flex' : 'none';
  }
  if (btnMemAdminDelPin) {
    const hasPin = Boolean(building.showPin || building.pinLabel);
    btnMemAdminDelPin.textContent = hasPin ? '🗑️ 删除此气泡标签' : '🏷️ 恢复气泡标签';
  }

  memoryModal.classList.add('open');
}

const btnMemAdminRename = document.getElementById('btnMemAdminRename');
const btnMemAdminDelPin = document.getElementById('btnMemAdminDelPin');
if (btnMemAdminRename) {
  btnMemAdminRename.onclick = async () => {
    if (!currentMemoryBuilding) return;
    const cur = currentMemoryBuilding.pinLabel || currentMemoryBuilding.name || '';
    const next = window.prompt('请输入新的建筑标签名称（1~20字）：', cur);
    if (next === null) return;
    const trimmed = next.trim();
    if (!trimmed || trimmed.length > 20) {
      showToast('标签名称需为 1~20 字');
      return;
    }
    const ok = await adminRenameBuildingPin(currentMemoryBuilding.id, trimmed);
    if (ok) openMemoryCard(currentMemoryBuilding);
  };
}
if (btnMemAdminDelPin) {
  btnMemAdminDelPin.onclick = async () => {
    if (!currentMemoryBuilding) return;
    const hasPin = Boolean(currentMemoryBuilding.showPin || currentMemoryBuilding.pinLabel);
    if (hasPin) {
      if (!window.confirm(`确认删除地图上「${currentMemoryBuilding.pinLabel || currentMemoryBuilding.name}」的气泡标签吗？（全院生效，随时可在管理台恢复）`)) return;
      const ok = await adminDeleteBuildingPin(currentMemoryBuilding.id);
      if (ok) {
        memoryModal.classList.remove('open');
        clearSelection();
      }
    } else {
      const ok = await adminRestoreBuildingPin(currentMemoryBuilding.id);
      if (ok) openMemoryCard(currentMemoryBuilding);
    }
  };
}

document.getElementById('closeMemoryBtn').onclick = () => {
  memoryModal.classList.remove('open');
  clearSelection();
};

window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (lightbox.classList.contains('open')) {
    lightbox.classList.remove('open');
  } else if (memoryModal.classList.contains('open')) {
    memoryModal.classList.remove('open');
  } else if (currentMode === 'ugc') {
    setMode('orbit');
  }
  ugcCtrl.closeDetail();
});

const btnMarkHomeHere = document.getElementById('btnMarkHomeHere');
if (btnMarkHomeHere) {
  btnMarkHomeHere.onclick = () => {
    const target = currentMemoryBuilding;
    memoryModal.classList.remove('open');
    setMode('ugc');
    if (target) {
      ugcCtrl.handleMapPick({
        u: target.u,
        v: target.v,
        y: (target.height || 4) + 0.5,
        buildingName: target.name
      });
    }
  };
}

// =========================================================================
// 7. 选中高亮 & 射线点击交互
// =========================================================================
function clearSelection() {
  selectedBuildingId = null;
  if (selectionHelper) {
    scene.remove(selectionHelper);
    selectionHelper = null;
  }
}

function selectBuilding(id) {
  clearSelection();
  selectedBuildingId = id;
  const mesh = buildingMeshMap.get(id);
  if (!mesh) return;
  selectionHelper = new THREE.BoxHelper(mesh, 0xd84c35);
  scene.add(selectionHelper);
}

function getSelectedBuilding() {
  if (!selectedBuildingId || !currentData) return null;
  return currentData.buildings.find((b) => b.id === selectedBuildingId) || null;
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0, button: -1 };
// 手机多指触控跟踪：防双指捏合松手误点建筑，并支持漫步模式双指捏合缩放！
const activeTouchPointers = new Map();
let hadMultiTouchInGesture = false;
let walkPinchPrevDist = 0;

function showAllCommunityView() {
  stopFollowRoamer(true);
  if (currentMode === 'walk') {
    setMode('orbit');
  }
  clearSelection();
  setActiveLandmarkBtn('lm_all');
  // 真正将整座东西 500m × 南北 530m 大院四面围墙一栋不落完整装入屏幕中央！
  flyTo([12, 565, 445], [12, 0, -4]);
  showToast('已显示全院全景');
}

// 阻止浏览器默认右键菜单与鼠标中键自动滚屏（autoscroll），让中键旋转与右键显示全部零干扰
renderer.domElement.addEventListener('contextmenu', (e) => {
  e.preventDefault();
});
renderer.domElement.addEventListener('mousedown', (e) => {
  if (e.button === 1) e.preventDefault();
});
renderer.domElement.addEventListener('auxclick', (e) => {
  if (e.button === 1) e.preventDefault();
});

renderer.domElement.addEventListener('pointerdown', (e) => {
  camAnim = null; // 用户开始手动操作时立刻交还相机控制权
  pointerDownPos = { x: e.clientX, y: e.clientY, button: e.button };

  if (e.pointerType === 'touch') {
    activeTouchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activeTouchPointers.size >= 2) {
      hadMultiTouchInGesture = true;
      walker.dragging = false;
      const pts = Array.from(activeTouchPointers.values());
      walkPinchPrevDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    } else {
      hadMultiTouchInGesture = false;
      if (currentMode === 'walk') {
        walker.dragging = true;
        walker.lastX = e.clientX;
        walker.lastY = e.clientY;
      }
    }
    return;
  }

  if (currentMode === 'walk' && (e.button === 0 || e.button === 1)) {
    walker.dragging = true;
    walker.lastX = e.clientX;
    walker.lastY = e.clientY;
  }
});

renderer.domElement.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch' && activeTouchPointers.has(e.pointerId)) {
    activeTouchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    // 手机「走进大院」模式：双指捏合实时平滑拉近/拉远视野！
    if (currentMode === 'walk' && activeTouchPointers.size === 2) {
      const pts = Array.from(activeTouchPointers.values());
      const curDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (walkPinchPrevDist > 0 && Math.abs(curDist - walkPinchPrevDist) > 1.5) {
        const ratio = walkPinchPrevDist / Math.max(10, curDist);
        if (walker.firstPerson) {
          walker.targetFpFov = Math.max(22, Math.min(72, walker.targetFpFov * ratio));
        } else {
          walker.targetCamDist = Math.max(6, Math.min(95, walker.targetCamDist * ratio));
        }
        walkPinchPrevDist = curDist;
      }
      return;
    }
  }

  if (currentMode === 'walk' && walker.dragging) {
    const dx = e.clientX - walker.lastX;
    const dy = e.clientY - walker.lastY;
    walker.lastX = e.clientX;
    walker.lastY = e.clientY;
    walker.yaw -= dx * 0.0055;
    walker.pitch = Math.max(-0.55, Math.min(0.35, walker.pitch - dy * 0.0035));
  }
});

const handlePointerEnd = (e) => {
  if (e.pointerType === 'touch') {
    activeTouchPointers.delete(e.pointerId);
    if (activeTouchPointers.size < 2) {
      walkPinchPrevDist = 0;
    }
    if (activeTouchPointers.size === 0) {
      walker.dragging = false;
      // 稍后复位多指标记，确保随后触发的合成 click 能被正确拦截
      setTimeout(() => { hadMultiTouchInGesture = false; }, 120);
    }
  } else {
    walker.dragging = false;
  }
  // 点击鼠标右键：一键显示全部（飞回全院全景）
  if (e.button === 2 && pointerDownPos.button === 2) {
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (dist <= 8 && e.target === renderer.domElement) {
      showAllCommunityView();
    }
  }
};
window.addEventListener('pointerup', handlePointerEnd);
window.addEventListener('pointercancel', handlePointerEnd);

// 统一画布双击判定（同时兼容桌面原生 dblclick 与手机触控 480ms 双点；单击绝不误弹任何标签/填写框）
let lastCanvasTapTime = 0;
let lastCanvasTapX = 0;
let lastCanvasTapY = 0;
let lastCanvasDoubleFiredAt = 0;

function fireCanvasDouble(clientX, clientY) {
  const now = performance.now();
  if (now - lastCanvasDoubleFiredAt < 260) return;
  lastCanvasDoubleFiredAt = now;
  lastCanvasTapTime = 0;
  handleCanvasDoubleActivate(clientX, clientY);
}

renderer.domElement.addEventListener('dblclick', (e) => {
  if (e.button !== 0 || hadMultiTouchInGesture) return;
  fireCanvasDouble(e.clientX, e.clientY);
});

function handleCanvasDoubleActivate(clientX, clientY) {
  if (document.body.classList.contains('is-zen-preview')) return;
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  // 1) 「🏡 装扮」模式下：双击建筑或地面选定我家位置 / 摆放小物件
  if (currentMode === 'ugc') {
    const tab = ugcCtrl.getActiveTab();
    if (tab === 'home') {
      const bHits = raycaster.intersectObjects(dynamicGroup.children, true);
      if (bHits.length > 0) {
        let obj = bHits[0].object;
        while (obj && !obj.userData.kind) obj = obj.parent;
        if (obj && obj.userData.kind === 'building') {
          const b = obj.userData.item;
          const pt = bHits[0].point;
          const { u, v } = worldToUV(pt.x, pt.z, currentData.meta.worldSize);
          selectBuilding(b.id);
          ugcCtrl.handleMapPick({ u, v, y: (b.height || 4) + 0.4, buildingName: b.name });
          return;
        }
      }
    }
    const gHits = raycaster.intersectObjects(groundGroup.children, true);
    if (gHits.length > 0) {
      const pt = gHits[0].point;
      const { u, v } = worldToUV(pt.x, pt.z, currentData.meta.worldSize);
      if (ugcCtrl.handleMapPick({ u, v, y: 0.4, buildingName: '' })) return;
    }
    return;
  }

  // 2) 鸟瞰模式下：双击大礼堂门口象棋桌 -> 展开实时同步 2D 高清象棋观战棋盘
  if (auditoriumElders.chessTable) {
    const cHits = raycaster.intersectObjects([auditoriumElders.chessTable], true);
    if (cHits.length > 0) {
      openChessViewerPanel();
      showToast('已展开大礼堂门口象棋实时观战棋盘，与 3D 桌面同步对弈');
      return;
    }
  }

  // 2.5) 鸟瞰模式下：双击玩家小物件或家庭标杆 -> 弹出详情与修改删除卡
  const uHits = raycaster.intersectObjects(ugcGroup.children, true);
  if (uHits.length > 0) {
    let obj = uHits[0].object;
    while (obj && !obj.userData.kind) obj = obj.parent;
    if (obj && obj.userData.kind === 'ugc_home') {
      memoryModal.classList.remove('open');
      ugcCtrl.openHomeDetail(obj.userData.item);
      return;
    }
    if (obj && obj.userData.kind === 'ugc_prop') {
      memoryModal.classList.remove('open');
      ugcCtrl.openPropDetail(obj.userData.item);
      return;
    }
  }

  // 3) 鸟瞰模式下：双击建筑 -> 高亮并弹出建筑记忆/填写标签卡
  const bHits = raycaster.intersectObjects(dynamicGroup.children, true);
  if (bHits.length > 0) {
    let obj = bHits[0].object;
    while (obj && !obj.userData.kind) obj = obj.parent;
    if (obj && obj.userData.kind === 'building') {
      const b = obj.userData.item;
      ugcCtrl.closeDetail();
      selectBuilding(b.id);
      openMemoryCard(b);
      return;
    }
  }
}

renderer.domElement.addEventListener('click', (e) => {
  if (e.button !== 0) return;
  // 忽略双指捏合缩放/平移后的松手误点，以及拖拽平移后的松手点击
  if (hadMultiTouchInGesture) return;
  if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 9) return;

  const now = performance.now();
  const isDoubleTap = (now - lastCanvasTapTime <= 480)
    && (now - lastCanvasDoubleFiredAt >= 260)
    && (Math.hypot(e.clientX - lastCanvasTapX, e.clientY - lastCanvasTapY) <= 24);
  if (isDoubleTap) {
    fireCanvasDouble(e.clientX, e.clientY);
    return;
  }
  lastCanvasTapTime = now;
  lastCanvasTapX = e.clientX;
  lastCanvasTapY = e.clientY;

  // 单击仅作无干扰的轻量操作：普通模式清除已打开卡片，漫步模式走到点击位置（绝不误弹标签卡）
  if (currentMode === 'orbit') {
    clearSelection();
    ugcCtrl.closeDetail();
  }

  if (currentMode === 'walk') {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const gHits = raycaster.intersectObjects(groundGroup.children, true);
    if (gHits.length > 0) {
      const p = gHits[0].point;
      const lim = currentData.meta.worldSize / 2 - 8;
      walker.targetPoint = new THREE.Vector3(
        Math.max(-lim, Math.min(lim, p.x)),
        0,
        Math.max(-lim, Math.min(lim, p.z))
      );
    }
  }
});

// =========================================================================
// 8. 双视角切换（鸟瞰沙盘 / 走进大院漫步 / 卫星图编辑）
// =========================================================================
const walkHint = document.getElementById('walkHint');

function setMode(mode) {
  if (mode !== 'orbit') stopFollowRoamer(true);
  currentMode = mode;
  document.body.classList.toggle('mode-walk', mode === 'walk');
  document.querySelectorAll('.mode-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });

  ugcCtrl.show(mode === 'ugc');
  walkHint.style.display = mode === 'walk' ? 'flex' : 'none';

  if (mode === 'walk') {
    controls.enabled = false;
    memoryModal.classList.remove('open');
    ugcCtrl.closeDetail();
    clearSelection();
    if (walker.mesh) {
      walker.mesh.visible = !walker.firstPerson;
      walker.mesh.position.copy(walker.pos);
    }
    showToast('已进入大院漫步！WASD或方向键行走，拖拽转视角，滚轮或双指缩放');
  } else {
    controls.enabled = true;
    const baseFov = window.innerWidth / Math.max(1, window.innerHeight) < 0.85 ? 52 : 42;
    if (Math.abs(camera.fov - baseFov) > 0.1) {
      camera.fov = baseFov;
      camera.updateProjectionMatrix();
    }
    walker.targetPoint = null;
    if (walker.mesh) walker.mesh.visible = false;
    if (mode === 'ugc') {
      memoryModal.classList.remove('open');
      ugcCtrl.closeDetail();
      showToast('🏡 标注我家或选小物件，直接点击 3D 大院即可挂门牌 / 装扮！');
    } else {
      clearSelection();
    }
  }
}

document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => setMode(btn.dataset.mode));
});

// 切换漫步第一人称 / 第三人称
document.getElementById('btnToggleFP').onclick = () => {
  walker.firstPerson = !walker.firstPerson;
  if (walker.mesh && currentMode === 'walk') {
    walker.mesh.visible = !walker.firstPerson;
  }
  if (!walker.firstPerson) {
    const baseFov = window.innerWidth / Math.max(1, window.innerHeight) < 0.85 ? 52 : 42;
    if (Math.abs(camera.fov - baseFov) > 0.1) {
      camera.fov = baseFov;
      camera.updateProjectionMatrix();
    }
  }
  document.getElementById('btnToggleFP').textContent = walker.firstPerson ? '切第三人称小人' : '切第一人称视角';
};

// 走进大院模式：平滑缩放函数（delta < 0 拉近，delta > 0 拉远）
function zoomWalkCamera(delta) {
  if (currentMode !== 'walk') return;
  if (walker.firstPerson) {
    walker.targetFpFov = Math.max(22, Math.min(72, walker.targetFpFov + delta * 5));
  } else {
    const factor = delta > 0 ? 1.22 : 0.82;
    walker.targetCamDist = Math.max(6, Math.min(95, walker.targetCamDist * factor));
  }
}

document.getElementById('btnWalkZoomIn').onclick = () => zoomWalkCamera(-1);
document.getElementById('btnWalkZoomOut').onclick = () => zoomWalkCamera(1);

// 鼠标滚轮：非漫步模式打断飞行动效由 OrbitControls 缩放；漫步模式缩放视野！
renderer.domElement.addEventListener('wheel', (e) => {
  camAnim = null;
  if (currentMode !== 'walk') return;
  e.preventDefault();
  const dir = Math.sign(e.deltaY);
  if (dir !== 0) zoomWalkCamera(dir);
}, { passive: false });

// 键盘控制漫步
window.addEventListener('keydown', (e) => {
  if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
  const k = e.key.toLowerCase();
  if (k === 'w' || e.key === 'ArrowUp') { walker.keys.w = true; walker.targetPoint = null; }
  if (k === 's' || e.key === 'ArrowDown') { walker.keys.s = true; walker.targetPoint = null; }
  if (k === 'a' || e.key === 'ArrowLeft') { walker.keys.a = true; walker.targetPoint = null; }
  if (k === 'd' || e.key === 'ArrowRight') { walker.keys.d = true; walker.targetPoint = null; }
});
window.addEventListener('keyup', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'w' || e.key === 'ArrowUp') walker.keys.w = false;
  if (k === 's' || e.key === 'ArrowDown') walker.keys.s = false;
  if (k === 'a' || e.key === 'ArrowLeft') walker.keys.a = false;
  if (k === 'd' || e.key === 'ArrowRight') walker.keys.d = false;
});

// 飞行定位到地标或建筑
function flyTo(camPos, lookAt) {
  if (currentMode === 'walk') {
    // 漫步模式下直接瞬移小人到目标地标附近！
    walker.pos.set(lookAt[0], 0, lookAt[2] + 18);
    walker.targetPoint = null;
    return;
  }
  camAnim = {
    startPos: camera.position.clone(),
    endPos: new THREE.Vector3(...camPos),
    startLook: controls.target.clone(),
    endLook: new THREE.Vector3(...lookAt),
    t: 0
  };
}

function flyToBuilding(b, highlight = true) {
  if (!b) return;
  const { x, z } = uvToWorld(b.u, b.v, currentData.meta.worldSize);
  const h = b.height || 8;
  const span = Math.max(b.w || 18, b.d || 14);
  const distZ = Math.max(30, Math.min(115, span * 0.95 + 16));
  const distX = Math.max(18, Math.min(68, span * 0.45 + 10));
  const camY = Math.max(22, Math.min(82, h + span * 0.55 + 10));
  flyTo([x + distX, camY, z + distZ], [x, h * 0.42, z]);
  if (highlight && currentMode !== 'walk') {
    selectBuilding(b.id);
  }
}

let activeLandmarkId = 'lm_all';

function setActiveLandmarkBtn(id) {
  activeLandmarkId = id;
  document.querySelectorAll('#landmarkBar .lm-btn').forEach((el) => {
    el.classList.toggle('active', el.dataset.lmId === id);
  });
}

// 渲染底部快捷地标与名场面导览条（自动同步用户修改过的建筑备注与最新位置！）
function buildLandmarkBar() {
  const bar = document.getElementById('landmarkBar');
  if (!bar || !currentData) return;
  bar.innerHTML = '';

  const buildings = currentData.buildings || [];
  const buildingById = new Map(buildings.map((b) => [b.id, b]));
  const boundIds = new Set();

  const makeBtn = (id, icon, label, isCustom, onClick, extraClass = '') => {
    const btn = document.createElement('button');
    btn.className = 'lm-btn' + (isCustom ? ' is-custom' : '') + (extraClass ? ' ' + extraClass : '') + (activeLandmarkId === id ? ' active' : '');
    btn.dataset.lmId = id;
    btn.title = label;
    btn.innerHTML = `<span>${icon}</span><span>${label}</span>`;
    btn.onclick = () => {
      if (id !== 'lm_roamer' && id !== 'lm_my_roamer') stopFollowRoamer(true);
      setActiveLandmarkBtn(id);
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      onClick();
    };
    bar.appendChild(btn);
  };

  // 1) 内置精选场景 + 建筑联动地标（在「全院全景」右侧插入一键「跟着小人溜达」跟拍入口）
  (currentData.landmarks || []).forEach((lm, idx) => {
    let displayLabel = lm.name;
    let linkedB = null;

    if (lm.buildingId) {
      linkedB = buildingById.get(lm.buildingId) || null;
      if (!linkedB) return; // 对应建筑已被拆除时自动隐藏旧标签
      boundIds.add(linkedB.id);
      if (linkedB.userEdited) {
        displayLabel = linkedB.customLabel || linkedB.name || lm.name;
      }
    }

    makeBtn(lm.id, lm.icon || '📍', displayLabel, !!(linkedB && linkedB.userEdited), () => {
      if (lm.dynamicTarget === 'bus') {
        clearSelection();
        if (vintageBuses.length > 0) {
          // 实时追踪正在厂区大道行驶的老式公交车，直接飞到它斜前方近景！
          const busPos = vintageBuses[0].mesh.position;
          flyTo([busPos.x + 30, 22, busPos.z + 34], [busPos.x, 2.2, busPos.z]);
          showToast('已定位至厂区大道正在行驶的老式公交车');
          return;
        }
      }

      if (linkedB) {
        const moved = lm.u !== undefined && (Math.abs(linkedB.u - lm.u) > 0.004 || Math.abs(linkedB.v - lm.v) > 0.004);
        if (!lm.usePresetView || moved || linkedB.userEdited) {
          // 跟着新建筑当前坐标精准拉近居中并高亮选中框！
          flyToBuilding(linkedB, true);
          return;
        }
        // 使用精心构图的预设近景，同时高亮该建筑一眼辨认
        flyTo(lm.cam, lm.look);
        if (currentMode !== 'walk') selectBuilding(linkedB.id);
        return;
      }

      clearSelection();
      flyTo(lm.cam, lm.look);
      if (lm.id === 'lm_elders') {
        openChessViewerPanel();
      } else {
        closeChessViewerPanel();
      }
    });

    if (idx === 0) {
      makeBtn('lm_roamer', '🚶', '跟着小强溜达', false, () => {
        if (roamerState.followedId === ADMIN_ROAMER_ID) {
          stopFollowRoamer();
        } else {
          startFollowRoamer(ADMIN_ROAMER_ID);
        }
      }, 'is-roamer');

      const myLocal = loadMyRoamerLocal();
      const myBtnLabel = myLocal
        ? `我的小人·${myLocal.name.length > 5 ? myLocal.name.slice(0, 5) + '…' : myLocal.name}`
        : '我也来溜达';
      makeBtn('lm_my_roamer', myLocal ? '🎒' : '✨', myBtnLabel, false, () => {
        const curMine = loadMyRoamerLocal();
        if (!curMine) {
          openRoamerLoginModal();
        } else if (roamerState.followedId === curMine.id) {
          openRoamerLoginModal();
        } else {
          startFollowRoamer(curMine.id);
        }
      }, 'is-my-roamer');
    }
  });

  // 2) 自动追加用户在编辑模式修改过备注/名称的新建筑快捷标签，点一下直达该建筑！
  buildings.forEach((b) => {
    if (!b.userEdited || boundIds.has(b.id)) return;
    const rawLabel = b.customLabel || (b.memory && b.memory.title) || b.name || '标注建筑';
    const shortLabel = rawLabel.length > 10 ? rawLabel.slice(0, 10) + '…' : rawLabel;
    const lmId = `lm_custom_${b.id}`;
    makeBtn(lmId, '📌', shortLabel, true, () => {
      flyToBuilding(b, true);
    });
  });
}

// 底部地标栏左右翻页箭头与鼠标滚轮横向滚动
const lmBarEl = document.getElementById('landmarkBar');
const lmLeftBtn = document.getElementById('lmScrollLeft');
const lmRightBtn = document.getElementById('lmScrollRight');
if (lmLeftBtn && lmBarEl) {
  lmLeftBtn.onclick = () => { lmBarEl.scrollBy({ left: -260, behavior: 'smooth' }); };
}
if (lmRightBtn && lmBarEl) {
  lmRightBtn.onclick = () => { lmBarEl.scrollBy({ left: 260, behavior: 'smooth' }); };
}
if (lmBarEl) {
  lmBarEl.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      lmBarEl.scrollLeft += e.deltaY * 0.9;
    }
  }, { passive: false });
}

// =========================================================================
// 9. UI 控件联动（卫星图滑块、四季按钮、气泡/画框开关、Toast）
// =========================================================================
const toggleSatEl = document.getElementById('toggleSat');

function ensureSatelliteTexture() {
  if (!satelliteMesh || !satelliteMesh.userData || satelliteMesh.userData.satLoaded) return;
  satelliteMesh.userData.satLoaded = true;
  const texLoader = new THREE.TextureLoader();
  const satTex = texLoader.load(satelliteMesh.userData.satUrl || './assets/satellite_2004.jpg');
  satTex.colorSpace = THREE.SRGBColorSpace;
  satTex.anisotropy = 4;
  satelliteMesh.material.map = satTex;
  satelliteMesh.material.needsUpdate = true;
}

function syncSatelliteDisplay() {
  const effectiveVisible = showSatellite && satOpacity > 0.01;
  if (toggleSatEl) toggleSatEl.checked = effectiveVisible;
  if (satelliteMesh) {
    if (effectiveVisible) ensureSatelliteTexture();
    satelliteMesh.material.opacity = satOpacity;
    satelliteMesh.visible = effectiveVisible;
  }
}

function setSatOpacity(v, keepToggle = false) {
  satOpacity = v;
  if (!keepToggle) {
    showSatellite = v > 0.01;
  }
  syncSatelliteDisplay();
}

if (toggleSatEl) {
  toggleSatEl.addEventListener('change', (e) => {
    showSatellite = e.target.checked;
    if (showSatellite && satOpacity <= 0.01) {
      satOpacity = 0.52;
    }
    syncSatelliteDisplay();
    showToast(showSatellite ? '已显示卫星底图' : '已隐藏卫星底图，呈现纯净 3D 社区地面');
  });
}

document.querySelectorAll('.season-btn').forEach((btn) => {
  btn.addEventListener('click', () => applySeason(btn.dataset.season));
});

document.getElementById('togglePins').addEventListener('change', (e) => {
  showPins = e.target.checked;
});

const toggleBillboardsEl = document.getElementById('toggleBillboards');
if (toggleBillboardsEl) {
  toggleBillboardsEl.addEventListener('change', (e) => {
    showBillboards = e.target.checked;
    envRefs.billboards.forEach((bb) => { bb.visible = showBillboards; });
  });
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function updateStats() {
  if (!currentData) return;
  const homeCount = (latestUgcData.homes || []).filter((h) => !h.hidden).length;
  const propCount = (latestUgcData.props || []).filter((p) => !p.hidden).length;
  const roamerCount = roamerState.agents.length || 1;
  const el = document.getElementById('statsText');
  if (el) {
    el.textContent = `建筑 ${currentData.buildings.length} 栋 · 标注 ${homeCount} 户 · 物件 ${propCount} 件 · 溜达 ${roamerCount} 人`;
  }
}

function applyCloudOverrides(baseData, overrides) {
  const merged = JSON.parse(JSON.stringify(baseData));
  if (!overrides || typeof overrides !== 'object') return merged;
  const delSet = new Set(Array.isArray(overrides.deletedIds) ? overrides.deletedIds : []);
  const map = overrides.buildings && typeof overrides.buildings === 'object' ? overrides.buildings : {};

  merged.buildings = (merged.buildings || []).filter((b) => !delSet.has(b.id));
  const idxById = new Map(merged.buildings.map((b, i) => [b.id, i]));
  Object.entries(map).forEach(([id, item]) => {
    if (!item || typeof item !== 'object') return;
    if (idxById.has(id)) {
      merged.buildings[idxById.get(id)] = item;
    } else {
      merged.buildings.push(item);
    }
  });
  return merged;
}

// 初始化玩家共创控制器（标注我家 + 添置小物件 + 本人自助修改/删除）
const ugcCtrl = createUgcController({
  showToast,
  onUgcChanged: (data) => rebuildUgcScene(data),
  onCloseMode: () => setMode('orbit'),
  onOpenUgcMode: () => setMode('ugc'),
  onLocateUV: (u, v) => {
    if (!currentData) return;
    const { x, z } = uvToWorld(u, v, currentData.meta.worldSize || 566);
    flyTo([x + 28, 30, z + 34], [x, 3, z]);
  }
});

// 计算相对初始默认数据的差异补丁并发布到云端 /api/community（管理员删改建筑标签全院同步）
async function publishBuildingOverridesToCloud() {
  const token = sessionStorage.getItem('hhht_guestbook_admin_token') || '';
  if (!token) {
    showToast('请先登录管理员后台后再操作');
    return false;
  }
  if (!currentData || !defaultData) return false;
  const defMap = new Map((defaultData.buildings || []).map((b) => [b.id, b]));
  const curIds = new Set((currentData.buildings || []).map((b) => b.id));
  const changed = {};
  (currentData.buildings || []).forEach((b) => {
    const def = defMap.get(b.id);
    if (!def || JSON.stringify(b) !== JSON.stringify(def)) {
      changed[b.id] = b;
    }
  });
  const deletedIds = (defaultData.buildings || []).filter((b) => !curIds.has(b.id)).map((b) => b.id);
  const res = await fetch('/api/community', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ overrides: { version: 1, buildings: changed, deletedIds } })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    showToast(`云端同步失败：${data.error || res.status}`);
    return false;
  }
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData)); } catch {}
  return true;
}

function getAdminBuildingPins() {
  if (!currentData) return [];
  const defMap = new Map(((defaultData && defaultData.buildings) || []).map((b) => [b.id, b]));
  const items = [];
  (currentData.buildings || []).forEach((b) => {
    const def = defMap.get(b.id);
    const visible = Boolean(b.showPin || b.pinLabel);
    const hadDefaultPin = Boolean(def && (def.showPin || def.pinLabel));
    if (!visible && !hadDefaultPin) return;
    items.push({
      id: b.id,
      label: b.pinLabel || (def && def.pinLabel) || b.name,
      name: b.name,
      zone: b.zone || '',
      u: b.u,
      v: b.v,
      visible
    });
  });
  items.sort((a, b) => Number(b.visible) - Number(a.visible));
  return items;
}

async function adminDeleteBuildingPin(buildingId) {
  if (!currentData) return false;
  const b = (currentData.buildings || []).find((x) => x.id === buildingId);
  if (!b) return false;
  const prev = { showPin: b.showPin, pinLabel: b.pinLabel };
  b.showPin = false;
  b.pinLabel = '';
  const ok = await publishBuildingOverridesToCloud();
  if (!ok) {
    b.showPin = prev.showPin;
    b.pinLabel = prev.pinLabel;
    return false;
  }
  rebuildPinOverlay();
  refreshRoamerStops();
  showToast(`已删除建筑标签「${prev.pinLabel || b.name}」（全院已同步）`);
  return true;
}

async function adminRestoreBuildingPin(buildingId) {
  if (!currentData) return false;
  const b = (currentData.buildings || []).find((x) => x.id === buildingId);
  if (!b) return false;
  const def = ((defaultData && defaultData.buildings) || []).find((x) => x.id === buildingId);
  const prev = { showPin: b.showPin, pinLabel: b.pinLabel };
  b.showPin = true;
  b.pinLabel = (def && def.pinLabel) || b.name || '标注建筑';
  const ok = await publishBuildingOverridesToCloud();
  if (!ok) {
    b.showPin = prev.showPin;
    b.pinLabel = prev.pinLabel;
    return false;
  }
  rebuildPinOverlay();
  refreshRoamerStops();
  showToast(`已恢复显示建筑标签「${b.pinLabel}」（全院已同步）`);
  return true;
}

async function adminRenameBuildingPin(buildingId, newLabel) {
  if (!currentData) return false;
  const b = (currentData.buildings || []).find((x) => x.id === buildingId);
  if (!b) return false;
  const prev = { name: b.name, pinLabel: b.pinLabel, showPin: b.showPin, customLabel: b.customLabel, userEdited: b.userEdited };
  b.showPin = true;
  b.pinLabel = newLabel;
  b.name = newLabel;
  b.customLabel = newLabel;
  b.userEdited = true;
  if (b.memory) b.memory.title = newLabel;
  const ok = await publishBuildingOverridesToCloud();
  if (!ok) {
    Object.assign(b, prev);
    return false;
  }
  rebuildPinOverlay();
  buildLandmarkBar();
  refreshRoamerStops();
  showToast(`已将标签改名为「${newLabel}」（全院已同步）`);
  return true;
}

// 初始化极简记忆留言板 + 管理员五合一标签与内容管理台控制器
const guestbookCtrl = createGuestbookController({
  showToast,
  onAdminDataChanged: () => ugcCtrl.reload(true),
  onLocateUV: (u, v) => {
    if (!currentData) return;
    const { x, z } = uvToWorld(u, v, currentData.meta.worldSize || 566);
    flyTo([x + 28, 30, z + 34], [x, 3, z]);
  },
  getBuildingPins: getAdminBuildingPins,
  onDeleteBuildingPin: adminDeleteBuildingPin,
  onRestoreBuildingPin: adminRestoreBuildingPin,
  onRenameBuildingPin: adminRenameBuildingPin,
  onAdminAuthChanged: () => {
    if (currentMemoryBuilding && memoryModal.classList.contains('open')) {
      openMemoryCard(currentMemoryBuilding);
    }
  }
});

// 初始化怀旧复音口琴 + 白杨树叶沙沙声音乐盒控制器
const audioCtrl = createNostalgiaAudioController({ showToast });

// =========================================================================
// 10. 主渲染循环（动画、烟囱冒烟、雪花、漫步移动）
// =========================================================================
const clock = new THREE.Clock();
let smokeAccum = 0;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, clock.getDelta());
  const elapsed = clock.getElapsedTime();

  // 1) 相机飞行过渡
  if (camAnim) {
    camAnim.t += dt * 1.9;
    const ease = 1 - Math.pow(1 - Math.min(1, camAnim.t), 3);
    camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
    controls.target.lerpVectors(camAnim.startLook, camAnim.endLook, ease);
    if (camAnim.t >= 1) camAnim = null;
  }

  // 2) 漫步模式移动与相机跟随
  if (currentMode === 'walk') {
    const moveSpeed = 24 * dt;
    const forward = new THREE.Vector3(-Math.sin(walker.yaw), 0, -Math.cos(walker.yaw));
    const right = new THREE.Vector3(Math.cos(walker.yaw), 0, -Math.sin(walker.yaw));
    const delta = new THREE.Vector3();

    if (walker.keys.w) delta.add(forward);
    if (walker.keys.s) delta.sub(forward);
    if (walker.keys.a) delta.sub(right);
    if (walker.keys.d) delta.add(right);

    let isWalkingNow = false;
    if (delta.lengthSq() > 0) {
      delta.normalize().multiplyScalar(moveSpeed);
      walker.pos.add(delta);
      walker.mesh.rotation.y = Math.atan2(delta.x, delta.z);
      isWalkingNow = true;
    } else if (walker.targetPoint) {
      const toT = walker.targetPoint.clone().sub(walker.pos);
      const dist = toT.length();
      if (dist < 1.2) {
        walker.targetPoint = null;
      } else {
        toT.normalize().multiplyScalar(Math.min(dist, moveSpeed * 1.1));
        walker.pos.add(toT);
        walker.yaw = Math.atan2(-toT.x, -toT.z);
        walker.mesh.rotation.y = Math.atan2(toT.x, toT.z);
        isWalkingNow = true;
      }
    }

    if (walker.mesh && walker.mesh.userData && walker.mesh.userData.legL) {
      const wu = walker.mesh.userData;
      const wSwing = isWalkingNow ? Math.sin(elapsed * 10) * 0.52 : 0;
      wu.legL.rotation.x = wSwing;
      wu.legR.rotation.x = -wSwing;
      wu.armL.rotation.x = -wSwing * 0.72;
      wu.armR.rotation.x = wSwing * 0.72;
    }

    const lim = (currentData?.meta?.worldSize || 600) / 2 - 8;
    walker.pos.x = Math.max(-lim, Math.min(lim, walker.pos.x));
    walker.pos.z = Math.max(-lim, Math.min(lim, walker.pos.z));
    if (walker.mesh) walker.mesh.position.copy(walker.pos);

    if (walker.firstPerson) {
      // 第一人称平滑变焦（FOV）
      walker.fpFov += (walker.targetFpFov - walker.fpFov) * Math.min(1, dt * 10);
      if (Math.abs(camera.fov - walker.fpFov) > 0.05) {
        camera.fov = walker.fpFov;
        camera.updateProjectionMatrix();
      }
      camera.position.set(walker.pos.x, 3.2, walker.pos.z);
      const look = new THREE.Vector3(
        walker.pos.x - Math.sin(walker.yaw) * 20,
        3.2 + Math.sin(walker.pitch) * 14,
        walker.pos.z - Math.cos(walker.yaw) * 20
      );
      camera.lookAt(look);
    } else {
      // 第三人称平滑缩放跟拍距离（6m 超近街景 ↔ 95m 高空俯瞰）
      walker.camDist += (walker.targetCamDist - walker.camDist) * Math.min(1, dt * 10);
      const camDist = walker.camDist;
      const baseH = camDist * 0.48 + 1.4;
      const camH = baseH - walker.pitch * (camDist * 0.55);
      camera.position.set(
        walker.pos.x + Math.sin(walker.yaw) * camDist,
        Math.max(2.6, camH),
        walker.pos.z + Math.cos(walker.yaw) * camDist
      );
      camera.lookAt(walker.pos.x, 3.0, walker.pos.z);
    }
  } else {
    controls.update();
  }

  // 3) 大院骑车职工与散步居民动画（支持单段与穿厂门多段折线通勤路线）
  for (const a of livingAgents) {
    a.t += a.speed * a.dir * dt;
    if (a.t > 1) { a.t = 1; a.dir = -1; }
    if (a.t < 0) { a.t = 0; a.dir = 1; }

    let x, z, dx, dz;
    const pts = a.points;
    if (pts.length === 2) {
      x = pts[0].x + (pts[1].x - pts[0].x) * a.t;
      z = pts[0].z + (pts[1].z - pts[0].z) * a.t;
      dx = (pts[1].x - pts[0].x) * a.dir;
      dz = (pts[1].z - pts[0].z) * a.dir;
    } else {
      let targetDist = a.t * a.totalLen;
      let segIdx = 0;
      while (segIdx < a.segLens.length - 1 && targetDist > a.segLens[segIdx]) {
        targetDist -= a.segLens[segIdx];
        segIdx++;
      }
      const frac = a.segLens[segIdx] > 0 ? targetDist / a.segLens[segIdx] : 0;
      const pA = pts[segIdx];
      const pB = pts[segIdx + 1];
      x = pA.x + (pB.x - pA.x) * frac;
      z = pA.z + (pB.z - pA.z) * frac;
      dx = (pB.x - pA.x) * a.dir;
      dz = (pB.z - pA.z) * a.dir;
    }

    const len = Math.hypot(dx, dz) || 1;
    const nx = -dz / len;
    const nz = dx / len;
    a.mesh.position.set(x + nx * a.laneOffset, 0, z + nz * a.laneOffset);
    a.mesh.rotation.y = Math.atan2(dx, dz);

    // 驱动骑车工人滚轮+踩脚蹬，以及散步居民摆臂迈步动画！
    const au = a.mesh.userData;
    if (au) {
      if (au.isCyclist) {
        const pedalPhase = elapsed * 9.0 + a.laneOffset;
        if (au.wheels) {
          for (const wg of au.wheels) wg.rotation.x += dt * 16;
        }
        if (au.legL && au.legR) {
          au.legL.rotation.x = -0.35 + Math.sin(pedalPhase) * 0.48;
          au.legR.rotation.x = -0.35 - Math.sin(pedalPhase) * 0.48;
        }
      } else if (au.legL && au.legR) {
        const stride = Math.sin(elapsed * 6.0 + a.t * 15) * 0.46;
        au.legL.rotation.x = stride;
        au.legR.rotation.x = -stride;
        if (au.armL && au.armR) {
          au.armL.rotation.x = -stride * 0.72;
          au.armR.rotation.x = stride * 0.72;
        }
      }
    }
  }

  // 3.5) 操场 20 名小学生踢足球赛 + 4 块篮球场 40 人打篮球 + 公交车 + 7/8排与3/4排胡同儿童游戏 + 礼堂排队买票
  updateSoccerMatch(dt, elapsed);
  updateBasketballMatches(dt, elapsed);
  updateVintageBuses(dt, elapsed);
  updateAlleyKidsPlay(dt, elapsed);
  updateEastAlleyKidsPlay(dt, elapsed);
  updateGymKids(dt, elapsed);
  updateStreetLife(dt, elapsed);
  updateAuditoriumQueue(dt, elapsed);
  updateAuditoriumElders(dt, elapsed);
  updateRoamer(dt, elapsed);

  // 4) 锅炉房红白大烟囱飘烟
  smokeAccum += dt;
  if (smokeAccum > 0.42 && envRefs.smokeEmitters.length > 0) {
    smokeAccum = 0;
    for (const em of envRefs.smokeEmitters) {
      const puff = new THREE.Mesh(
        new THREE.DodecahedronGeometry(2.1, 1),
        new THREE.MeshLambertMaterial({
          color: currentSeason === 'dusk' ? 0xf5d4bd : 0xf4f4f2,
          transparent: true,
          opacity: 0.72
        })
      );
      puff.position.set(em.x, em.y + 1, em.z);
      smokeGroup.add(puff);
      smokeParticles.push({
        mesh: puff,
        age: 0,
        life: 6.5,
        vx: 3.4 + Math.random() * 1.6,
        vy: 4.2 + Math.random() * 1.4,
        vz: 1.2 + Math.random() * 1.2
      });
    }
  }
  for (let i = smokeParticles.length - 1; i >= 0; i--) {
    const sp = smokeParticles[i];
    sp.age += dt;
    if (sp.age >= sp.life) {
      smokeGroup.remove(sp.mesh);
      sp.mesh.geometry.dispose();
      sp.mesh.material.dispose();
      smokeParticles.splice(i, 1);
      continue;
    }
    sp.mesh.position.x += sp.vx * dt;
    sp.mesh.position.y += sp.vy * dt;
    sp.mesh.position.z += sp.vz * dt;
    const ratio = sp.age / sp.life;
    sp.mesh.scale.setScalar(1 + ratio * 2.8);
    sp.mesh.material.opacity = 0.72 * (1 - ratio);
  }

  // 5) 红旗轻摆
  envRefs.flags.forEach((f) => {
    f.rotation.y = Math.sin(elapsed * 3.2) * 0.22;
  });

  // 6) 冬日飘雪动画
  if (snowPoints && snowPoints.visible) {
    const posAttr = snowPoints.geometry.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      let y = posAttr.getY(i) - 18 * dt;
      let x = posAttr.getX(i) + Math.sin(elapsed + i) * 4 * dt;
      if (y < 0) y = 210;
      posAttr.setXY(i, x, y);
    }
    posAttr.needsUpdate = true;
  }

  // 7) 刷新悬浮记忆气泡
  updatePinPositions();

  renderer.render(scene, camera);
}

// =========================================================================
// 10.5 手机横屏/竖屏自适应、触控单手操控垫与虚拟漫步方向键
// =========================================================================
// 仅对纯手指触控主设备（手机/平板）启用 body.is-touch，不误伤桌面触屏电脑或 PC 模拟器宽屏
const isCoarsePointer =
  Boolean(window.matchMedia && window.matchMedia('(pointer: coarse) and (hover: none)').matches);
if (isCoarsePointer) {
  document.body.classList.add('is-touch');
}

const hudTopleftEl = document.getElementById('hudTopleft');
const btnHudCollapse = document.getElementById('btnHudCollapse');
const controlTipTextEl = document.getElementById('controlTipText');
const btnTouchGestureMode = document.getElementById('btnTouchGestureMode');
const btnTouchZoomIn = document.getElementById('btnTouchZoomIn');
const btnTouchZoomOut = document.getElementById('btnTouchZoomOut');
const btnTouchOverview = document.getElementById('btnTouchOverview');

let touchGestureMode = 'rotate'; // 'rotate' | 'pan'
let userToggledHud = false;

function isCompactViewport() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  return w <= 900 || (h <= 520 && w > h);
}

function syncTouchModeUI(silent = false) {
  const isPan = touchGestureMode === 'pan';
  controls.touches = isPan
    ? { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE }
    : { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

  if (btnTouchGestureMode) {
    btnTouchGestureMode.classList.toggle('is-pan', isPan);
    btnTouchGestureMode.innerHTML = isPan
      ? `<span class="tp-ico">✋</span><span class="tp-lbl">单指移动</span>`
      : `<span class="tp-ico">🔄</span><span class="tp-lbl">单指旋转</span>`;
    btnTouchGestureMode.title = isPan
      ? '当前：单指平移大院，双指缩放/旋转（点击切回单指旋转）'
      : '当前：单指旋转视角，双指缩放/平移（点击切换单指移动）';
  }
  if (controlTipTextEl) {
    if (isCoarsePointer || isCompactViewport()) {
      controlTipTextEl.textContent = isPan
        ? '单指平移大院 · 双指缩放与旋转 · 右侧 🗺️ 全览'
        : '单指旋转视角 · 双指缩放与平移 · 右侧 🗺️ 全览';
    } else {
      controlTipTextEl.textContent = '左键拖动平移 · 双击建筑/标签查看填写 · 中键旋转 · 滚轮缩放 · 右键全览';
    }
  }
  if (!silent) {
    showToast(isPan ? '✋ 已切换：单指拖动移动大院，双指捏合缩放/旋转' : '🔄 已切换：单指拖动旋转视角，双指捏合缩放/平移');
  }
}

function zoomOrbitSmooth(scaleFactor) {
  if (currentMode === 'walk') {
    zoomWalkCamera(scaleFactor < 1 ? -1 : 1);
    return;
  }
  camAnim = null;
  const offset = camera.position.clone().sub(controls.target);
  const nextDist = Math.max(controls.minDistance, Math.min(controls.maxDistance, offset.length() * scaleFactor));
  offset.setLength(nextDist);
  const nextPos = controls.target.clone().add(offset);
  camAnim = {
    startPos: camera.position.clone(),
    endPos: nextPos,
    startLook: controls.target.clone(),
    endLook: controls.target.clone(),
    t: 0
  };
}

if (btnTouchGestureMode) {
  btnTouchGestureMode.onclick = () => {
    touchGestureMode = touchGestureMode === 'rotate' ? 'pan' : 'rotate';
    syncTouchModeUI(false);
  };
}
if (btnTouchZoomIn) btnTouchZoomIn.onclick = () => zoomOrbitSmooth(0.74);
if (btnTouchZoomOut) btnTouchZoomOut.onclick = () => zoomOrbitSmooth(1.35);
if (btnTouchOverview) btnTouchOverview.onclick = () => showAllCommunityView();

if (btnHudCollapse && hudTopleftEl) {
  btnHudCollapse.onclick = (e) => {
    e.stopPropagation();
    const collapsed = hudTopleftEl.classList.toggle('is-collapsed');
    btnHudCollapse.classList.toggle('active', !collapsed);
  };
  // 点击面板外任意区域自动收起下拉小卡，保持画面通透
  document.addEventListener('pointerdown', (e) => {
    if (hudTopleftEl.classList.contains('is-collapsed')) return;
    if (hudTopleftEl.contains(e.target) || btnHudCollapse.contains(e.target)) return;
    hudTopleftEl.classList.add('is-collapsed');
    btnHudCollapse.classList.remove('active');
  });
}

// =========================================================================
// 纯净全屏预览往复切换（调用浏览器原生全屏隐藏地址栏/标签页，并隐藏全部页面按钮与气泡标签）
// =========================================================================
const btnZenFullscreen = document.getElementById('btnZenFullscreen');
const btnExitZen = document.getElementById('btnExitZen');
let zenEnteredBrowserFs = false;

function getNativeFullscreenEl() {
  return document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement || null;
}

function enterZenPreview() {
  if (hudTopleftEl) hudTopleftEl.classList.add('is-collapsed');
  if (btnHudCollapse) btnHudCollapse.classList.remove('active');
  const audioPanelEl = document.getElementById('audioPanel');
  if (audioPanelEl) audioPanelEl.classList.remove('open');
  memoryModal.classList.remove('open');
  ugcCtrl.closeDetail();
  stopFollowRoamer(true);
  if (currentMode !== 'orbit') setMode('orbit');

  document.body.classList.add('is-zen-preview');
  zenEnteredBrowserFs = false;

  // 进入纯净全屏预览时，平滑切至「子弟小学」黄金视角（竖屏稍微拉远以完整呈现教学楼、操场与白杨树）
  const isPortrait = window.innerHeight > window.innerWidth;
  if (isPortrait) {
    flyTo([186, 56, 14], [182, 4, -82]);
  } else {
    flyTo([185, 38, -14], [182, 4, -82]);
  }

  // 仅在桌面非触控大屏调用浏览器原生 requestFullscreen（避免手机浏览器强制翻转成横屏！）
  const isMobileLike = isMobileOrWechat || isCoarsePointer || isCompactViewport();
  if (!isMobileLike) {
    const docEl = document.documentElement;
    const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen || docEl.msRequestFullscreen;
    if (req && !getNativeFullscreenEl()) {
      try {
        const p = req.call(docEl);
        zenEnteredBrowserFs = true;
        if (p && typeof p.catch === 'function') {
          p.catch(() => { zenEnteredBrowserFs = false; });
        }
      } catch {
        zenEnteredBrowserFs = false;
      }
    }
  }
  setTimeout(handleViewportResize, 80);
}

function exitZenPreview() {
  document.body.classList.remove('is-zen-preview');
  zenEnteredBrowserFs = false;
  if (getNativeFullscreenEl()) {
    const ex = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (ex) {
      try {
        const p = ex.call(document);
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch {}
    }
  }
  setTimeout(handleViewportResize, 80);
}

if (btnZenFullscreen) {
  btnZenFullscreen.onclick = () => {
    if (document.body.classList.contains('is-zen-preview')) exitZenPreview();
    else enterZenPreview();
  };
}
if (btnExitZen) {
  btnExitZen.onclick = () => exitZenPreview();
}

const onFsChange = () => {
  // 用户按浏览器 Esc 退出系统全屏时，同步恢复大院所有按钮与标签
  if (!getNativeFullscreenEl() && zenEnteredBrowserFs && document.body.classList.contains('is-zen-preview')) {
    document.body.classList.remove('is-zen-preview');
    zenEnteredBrowserFs = false;
  }
  setTimeout(handleViewportResize, 80);
};
document.addEventListener('fullscreenchange', onFsChange);
document.addEventListener('webkitfullscreenchange', onFsChange);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('is-zen-preview')) {
    exitZenPreview();
  }
});

// 手机端「走进大院」虚拟方向键（按住连续行走，松手即停）
document.querySelectorAll('#mobileWalkPad .mwalk-btn').forEach((btn) => {
  const dir = btn.dataset.dir;
  const press = (e) => {
    e.preventDefault();
    walker.keys[dir] = true;
    walker.targetPoint = null;
    btn.classList.add('pressed');
  };
  const release = (e) => {
    if (e) e.preventDefault();
    walker.keys[dir] = false;
    btn.classList.remove('pressed');
  };
  btn.addEventListener('pointerdown', press);
  btn.addEventListener('pointerup', release);
  btn.addEventListener('pointercancel', release);
  btn.addEventListener('pointerleave', release);
});

function handleViewportResize() {
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  const aspect = w / h;
  camera.aspect = aspect;

  // 竖屏自动略微放宽垂直 FOV（52°），让东西 500m 大院在竖屏下也能舒展完整展现；横屏保持 42° 影院比例
  if (!(currentMode === 'walk' && walker.firstPerson)) {
    camera.fov = aspect < 0.85 ? 52 : 42;
  }
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  // 顶栏已整合为 40px 极简单行条，下拉信息卡默认保持收起释放 3D 大院视野
  syncTouchModeUI(true);
}

window.addEventListener('resize', handleViewportResize);
window.addEventListener('orientationchange', () => {
  setTimeout(handleViewportResize, 120);
  setTimeout(handleViewportResize, 320);
});
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', handleViewportResize);
}
handleViewportResize();

// =========================================================================
// 11. 启动加载数据
// =========================================================================
async function bootstrap() {
  const res = await fetch('./data/community.json');
  defaultData = await res.json();

  // 优先拉取云端已发布的全院建筑名称与故事修改（让所有访客与 AI 都看到管理员最新校准！）
  let cloudMerged = JSON.parse(JSON.stringify(defaultData));
  let hasCloudChanges = false;
  try {
    const cRes = await fetch('/api/community', { cache: 'no-store' });
    if (cRes.ok) {
      const cData = await cRes.json();
      if (cData && cData.ok && cData.overrides) {
        const ov = cData.overrides;
        const cnt = Object.keys(ov.buildings || {}).length + (ov.deletedIds || []).length;
        if (cnt > 0) {
          cloudMerged = applyCloudOverrides(defaultData, ov);
          hasCloudChanges = true;
        }
      }
    }
  } catch {
    // 离线或无后端时平滑降级为默认数据
  }

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && !hasCloudChanges) {
    try {
      currentData = JSON.parse(saved);
    } catch {
      currentData = cloudMerged;
    }
  } else {
    currentData = cloudMerged;
    if (hasCloudChanges) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData)); } catch {}
    }
  }

  buildGround(currentData);
  rebuildScene();
  initLivingAgents();
  initSnowSystem();
  buildLandmarkBar();
  syncSatelliteDisplay();
  ugcCtrl.reload(true);

  const loading = document.getElementById('loadingMask');
  if (loading) loading.style.display = 'none';

  // 绑定大礼堂门口「实时象棋观战棋盘」按钮事件（与 3D 桌面 32 枚汉字棋子实时联动）
  document.getElementById('btnCloseChessViewer')?.addEventListener('click', closeChessViewerPanel);
  document.getElementById('btnChessPlayPause')?.addEventListener('click', () => {
    auditoriumElders.chessPaused = !auditoriumElders.chessPaused;
    renderChessViewer2D();
  });
  document.getElementById('btnChessPrev')?.addEventListener('click', () => {
    auditoriumElders.chessPaused = true;
    auditoriumElders.chessMoveTimer = 0;
    syncChessBoardToStep(auditoriumElders.chessGameIdx, auditoriumElders.chessStepIdx - 1, false);
  });
  document.getElementById('btnChessNext')?.addEventListener('click', () => {
    const g = CHESS_GAMES[auditoriumElders.chessGameIdx];
    auditoriumElders.chessMoveTimer = 0;
    if (auditoriumElders.chessStepIdx < g.moves.length) {
      syncChessBoardToStep(auditoriumElders.chessGameIdx, auditoriumElders.chessStepIdx + 1, true);
    }
  });
  document.getElementById('btnChessReset')?.addEventListener('click', () => {
    auditoriumElders.chessMoveTimer = 0;
    auditoriumElders.chessResetHold = 0;
    auditoriumElders.chessPaused = false;
    syncChessBoardToStep(auditoriumElders.chessGameIdx, 0, false);
  });
  document.querySelectorAll('.cv-game-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.chessGame) || 0;
      auditoriumElders.chessMoveTimer = 0;
      auditoriumElders.chessResetHold = 0;
      auditoriumElders.chessPaused = false;
      syncChessBoardToStep(idx, 0, false);
    });
  });

  animate();
  // 3D 大院加载完毕后再后台流式自动循环播放口琴音乐（50% 音量，首屏零加载阻塞！）
  audioCtrl.startAutoPlay();
}

bootstrap().catch((err) => {
  console.error(err);
  document.getElementById('loadingMask').innerHTML = `<div style="color:#a43b2a">场景加载失败：${err.message}<br>请通过本地服务器访问（运行 node server.js）</div>`;
});
