import * as THREE from '../vendor/three.module.js';

const facadeCache = new Map();
const signCache = new Map();

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function shadeHex(hex, percent) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + percent));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + percent));
  const b = Math.min(255, Math.max(0, (num & 255) + percent));
  return `rgb(${r},${g},${b})`;
}

/**
 * 程序化生成老国营厂区与家属院的立面贴图 + 夜晚窗户自发光贴图
 */
export function getFacadeTextures(type, wallColor = '#e2d5bf', floors = 5) {
  const key = `${type}|${wallColor}|${floors}`;
  if (facadeCache.has(key)) return facadeCache.get(key);

  const W = 256;
  const H = 256;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  const ec = makeCanvas(W, H);
  const ectx = ec.getContext('2d');
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, W, H);

  // 基础墙面色 + 轻微纸墨/水刷石噪点
  ctx.fillStyle = wallColor;
  ctx.fillRect(0, 0, W, H);

  // 颗粒肌理
  for (let i = 0; i < 480; i++) {
    const x = (i * 73) % W;
    const y = (i * 137) % H;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(40,35,28,0.05)' : 'rgba(255,255,255,0.06)';
    ctx.fillRect(x, y, 3, 2);
  }

  // 底部勒脚（老建筑经典的深灰水泥墙裙）
  ctx.fillStyle = 'rgba(72, 68, 62, 0.28)';
  ctx.fillRect(0, H - 22, W, 22);

  if (type === 'bungalow_plain') {
    // 红砖平房东西两头山墙：同款横向砖缝与水泥墙裙，完全无门无窗
    ctx.strokeStyle = 'rgba(92, 50, 38, 0.22)';
    ctx.lineWidth = 1;
    for (let y = 12; y < H - 22; y += 14) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  } else if (type === 'bungalow_unit_front') {
    // 红砖平房单户朝南院内立面（与 8 户小院隔墙 1:1 严格对齐：每户 1 扇深绿房门 + 1 扇宽大三格白框窗）
    ctx.strokeStyle = 'rgba(92, 50, 38, 0.22)';
    ctx.lineWidth = 1;
    for (let y = 12; y < H - 22; y += 14) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    // 户间极淡砖柱分隔线（与院墙隔墙对齐）
    ctx.fillStyle = 'rgba(84, 46, 34, 0.16)';
    ctx.fillRect(0, 0, 5, H - 22);
    ctx.fillRect(W - 5, 0, 5, H - 22);

    // 左侧：1 扇老式深绿木门（含顶部亮子小窗）
    const dx = 28;
    const dy = H - 144;
    const dw = 56;
    const dh = 122;
    ctx.fillStyle = '#3f634f';
    ctx.fillRect(dx, dy, dw, dh);
    ctx.strokeStyle = '#e9e1d2';
    ctx.lineWidth = 3;
    ctx.strokeRect(dx, dy, dw, dh);
    // 门顶亮子玻璃
    ctx.fillStyle = '#3a505c';
    ctx.fillRect(dx + 5, dy + 5, dw - 10, 22);
    ctx.strokeStyle = '#e9e1d2';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(dx + dw / 2, dy + 5);
    ctx.lineTo(dx + dw / 2, dy + 27);
    ctx.stroke();

    // 右侧：1 扇宽大三格白框老玻璃窗
    const wx = 104;
    const wy = H - 142;
    const ww = 124;
    const wh = 74;
    ctx.fillStyle = '#3c525f';
    ctx.fillRect(wx, wy, ww, wh);
    ctx.strokeStyle = '#f2eadb';
    ctx.lineWidth = 4;
    ctx.strokeRect(wx, wy, ww, wh);
    // 窗台石条
    ctx.fillStyle = '#cfc5b4';
    ctx.fillRect(wx - 4, wy + wh + 1, ww + 8, 7);
    // 三格竖棂 + 上横亮子
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wx + ww / 3, wy);
    ctx.lineTo(wx + ww / 3, wy + wh);
    ctx.moveTo(wx + (ww * 2) / 3, wy);
    ctx.lineTo(wx + (ww * 2) / 3, wy + wh);
    ctx.moveTo(wx, wy + wh * 0.32);
    ctx.lineTo(wx + ww, wy + wh * 0.32);
    ctx.stroke();

    // 傍晚暖黄灯光
    ectx.fillStyle = '#ffcb77';
    ectx.fillRect(wx + 4, wy + 4, ww - 8, wh - 8);
    ectx.fillRect(dx + 6, dy + 6, dw - 12, 20);
  } else if (type === 'bungalow_unit_back') {
    // 红砖平房单户朝北胡同背立面（北方排房背墙不开门，每户正中 1 扇双格保暖后窗）
    ctx.strokeStyle = 'rgba(92, 50, 38, 0.22)';
    ctx.lineWidth = 1;
    for (let y = 12; y < H - 22; y += 14) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(84, 46, 34, 0.14)';
    ctx.fillRect(0, 0, 4, H - 22);
    ctx.fillRect(W - 4, 0, 4, H - 22);

    const wx = 78;
    const wy = H - 146;
    const ww = 100;
    const wh = 64;
    ctx.fillStyle = '#3c525f';
    ctx.fillRect(wx, wy, ww, wh);
    ctx.strokeStyle = '#f2eadb';
    ctx.lineWidth = 4;
    ctx.strokeRect(wx, wy, ww, wh);
    ctx.fillStyle = '#cfc5b4';
    ctx.fillRect(wx - 4, wy + wh + 1, ww + 8, 6);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wx + ww / 2, wy);
    ctx.lineTo(wx + ww / 2, wy + wh);
    ctx.moveTo(wx, wy + wh * 0.36);
    ctx.lineTo(wx + ww, wy + wh * 0.36);
    ctx.stroke();

    ectx.fillStyle = '#ffcb77';
    ectx.fillRect(wx + 4, wy + 4, ww - 8, wh - 8);
  } else if (type === 'bungalow') {
    // 红砖平房：横竖砖缝 + 温暖木窗 + 绿铁/木门
    ctx.strokeStyle = 'rgba(92, 50, 38, 0.22)';
    ctx.lineWidth = 1;
    for (let y = 12; y < H - 22; y += 14) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    const cols = 4;
    const cellW = W / cols;
    for (let i = 0; i < cols; i++) {
      const cx = i * cellW;
      if (i === 1) {
        // 小院门/房门
        ctx.fillStyle = '#4e6c5a';
        ctx.fillRect(cx + 14, H - 108, 34, 86);
        ctx.strokeStyle = '#33483b';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx + 14, H - 108, 34, 86);
      } else {
        // 老木格窗
        const wx = cx + 12;
        const wy = H - 118;
        const ww = 38;
        const wh = 48;
        ctx.fillStyle = '#3e5460';
        ctx.fillRect(wx, wy, ww, wh);
        ctx.strokeStyle = '#f2eadb';
        ctx.lineWidth = 3;
        ctx.strokeRect(wx, wy, ww, wh);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(wx + ww / 2, wy);
        ctx.lineTo(wx + ww / 2, wy + wh);
        ctx.moveTo(wx, wy + wh * 0.45);
        ctx.lineTo(wx + ww, wy + wh * 0.45);
        ctx.stroke();

        // 傍晚窗户发光
        if (i !== 3) {
          ectx.fillStyle = '#ffcb77';
          ectx.fillRect(wx + 3, wy + 3, ww - 6, wh - 6);
        }
      }
    }
  } else if (type === 'apt_red' || type === 'apt_grey') {
    // 多层职工宿舍板楼：若为红砖外墙（如 3 层红砖红瓦宿舍），叠印细腻红砖横缝肌理！
    if (type === 'apt_red') {
      ctx.strokeStyle = 'rgba(235, 224, 206, 0.22)';
      ctx.lineWidth = 1;
      for (let by = 8; by < H - 22; by += 10) {
        ctx.beginPath();
        ctx.moveTo(0, by);
        ctx.lineTo(W, by);
        ctx.stroke();
      }
    }

    // 层间腰线 + 整齐窗格 + 复古阳台（窗户数量减半，宽敞疏朗）
    const rows = Math.max(3, Math.min(7, floors));
    const cols = 3;
    const rowH = (H - 28) / rows;
    const colW = W / cols;

    for (let r = 0; r < rows; r++) {
      const yBase = 10 + r * rowH;
      // 层间淡灰线
      ctx.fillStyle = 'rgba(80, 75, 65, 0.14)';
      ctx.fillRect(0, yBase + rowH - 3, W, 2);

      for (let col = 0; col < cols; col++) {
        const xBase = col * colW;
        const isBalcony = (col === 1);
        const ww = Math.round(colW * 0.54);
        const wx = xBase + (colW - ww) / 2;
        const wy = yBase + 6;
        const wh = rowH * 0.58;

        // 窗户玻璃
        ctx.fillStyle = '#435c69';
        ctx.fillRect(wx, wy, ww, wh);
        // 老式浅绿/白色窗框
        ctx.strokeStyle = '#efe9dc';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(wx, wy, ww, wh);
        ctx.beginPath();
        ctx.moveTo(wx + ww / 2, wy);
        ctx.lineTo(wx + ww / 2, wy + wh);
        ctx.stroke();

        if (isBalcony) {
          // 凸阳台半栏板
          ctx.fillStyle = shadeHex(wallColor, -18);
          ctx.fillRect(wx - 4, wy + wh * 0.55, ww + 8, rowH * 0.34);
          ctx.strokeStyle = 'rgba(50,55,52,0.35)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(wx - 4, wy + wh * 0.55, ww + 8, rowH * 0.34);
        }

        // 随机窗户傍晚亮灯（确定性伪随机，稳定不闪烁）
        const hash = (r * 17 + col * 31 + floors * 13) % 10;
        if (hash < 6) {
          ectx.fillStyle = hash % 2 === 0 ? '#ffd07d' : '#ffba5c';
          ectx.fillRect(wx + 2, wy + 2, ww - 4, isBalcony ? wh * 0.5 : wh - 4);
        }
      }
    }
  } else if (type === 'sawtooth_factory' || type === 'workshop' || type === 'boiler_house' || type === 'tool_workshop') {
    // 工业大厂房：高大的工业方格采光窗 + 砖柱/混凝土柱 + 车间大门
    const cols = 6;
    const colW = W / cols;

    // 红色工业腰线（老国营厂经典涂装）
    ctx.fillStyle = type === 'boiler_house' ? 'rgba(65, 58, 55, 0.45)' : 'rgba(165, 78, 62, 0.22)';
    ctx.fillRect(0, H * 0.56, W, 10);

    for (let i = 0; i < cols; i++) {
      const x = i * colW;
      // 工业立柱
      ctx.fillStyle = 'rgba(70, 68, 62, 0.16)';
      ctx.fillRect(x, 0, 5, H);

      // 高侧大钢窗
      const wx = x + 9;
      const wy = 24;
      const ww = colW - 14;
      const wh = 82;
      ctx.fillStyle = '#3d5159';
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeStyle = '#cdd6d6';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(wx, wy, ww, wh);
      for (let gx = 1; gx < 3; gx++) {
        ctx.beginPath();
        ctx.moveTo(wx + (ww * gx) / 3, wy);
        ctx.lineTo(wx + (ww * gx) / 3, wy + wh);
        ctx.stroke();
      }
      for (let gy = 1; gy < 4; gy++) {
        ctx.beginPath();
        ctx.moveTo(wx, wy + (wh * gy) / 4);
        ctx.lineTo(wx + ww, wy + (wh * gy) / 4);
        ctx.stroke();
      }

      // 夜间加班车间灯火
      if (i % 2 === 0 || type === 'boiler_house') {
        ectx.fillStyle = '#ffe199';
        ectx.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
      }

      // 底部车间铁大门（工具车间还原 2009 实拍醒目大红色铁门！）
      if (i === 2 || i === 3) {
        ctx.fillStyle = type === 'tool_workshop' ? '#be342b' : '#4e5d63';
        ctx.fillRect(x + 6, H - 96, colW - 8, 96);
        ctx.strokeStyle = type === 'tool_workshop' ? '#7b1d17' : '#2d373b';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 6, H - 96, colW - 8, 96);
      }
    }
  } else if (type === 'school') {
    // 2009 实拍还原：2 层白瓷砖墙 + 暗红砖台基 + 深红木格大窗 + 红色校训方牌感
    ctx.fillStyle = '#8b3e36';
    ctx.fillRect(0, H - 28, W, 28);
    ctx.fillStyle = '#c83b2c';
    ctx.fillRect(0, 0, W, 10);

    const rows = Math.max(2, Math.min(3, floors));
    const cols = 6;
    const rowH = (H - 42) / rows;
    const colW = W / cols;
    for (let r = 0; r < rows; r++) {
      const yBase = 14 + r * rowH;
      for (let col = 0; col < cols; col++) {
        const wx = col * colW + 6;
        const wy = yBase + 10;
        const ww = colW - 12;
        const wh = rowH * 0.64;
        ctx.fillStyle = '#475c66';
        ctx.fillRect(wx, wy, ww, wh);
        // 实拍特色深红色窗框
        ctx.strokeStyle = '#8e322b';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(wx, wy, ww, wh);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(wx + ww / 2, wy);
        ctx.lineTo(wx + ww / 2, wy + wh);
        ctx.moveTo(wx, wy + wh * 0.36);
        ctx.lineTo(wx + ww, wy + wh * 0.36);
        ctx.stroke();

        if ((r + col) % 2 === 0) {
          ectx.fillStyle = '#ffdf93';
          ectx.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
        }
      }
    }
  } else {
    // 教学楼 / 办公楼 / 公共楼：窗户数量减半，疏朗端庄的大格窗
    const rows = Math.max(2, Math.min(5, floors));
    const cols = 3;
    const rowH = (H - 34) / rows;
    const colW = W / cols;

    // 檐口装饰带
    ctx.fillStyle = type === 'school' ? '#b8533b' : '#6b7576';
    ctx.fillRect(0, 0, W, 12);

    for (let r = 0; r < rows; r++) {
      const yBase = 16 + r * rowH;
      // 层间轻淡腰线
      ctx.fillStyle = 'rgba(80, 75, 65, 0.12)';
      ctx.fillRect(0, yBase + rowH - 3, W, 2);

      for (let col = 0; col < cols; col++) {
        const ww = Math.round(colW * 0.52);
        const wx = col * colW + (colW - ww) / 2;
        const wy = yBase + 6;
        const wh = rowH * 0.64;

        ctx.fillStyle = '#3f5a69';
        ctx.fillRect(wx, wy, ww, wh);
        ctx.strokeStyle = '#f5f0e6';
        ctx.lineWidth = 2.4;
        ctx.strokeRect(wx, wy, ww, wh);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(wx + ww / 2, wy);
        ctx.lineTo(wx + ww / 2, wy + wh);
        ctx.moveTo(wx, wy + wh * 0.35);
        ctx.lineTo(wx + ww, wy + wh * 0.35);
        ctx.stroke();

        if ((r + col) % 2 === 0) {
          ectx.fillStyle = '#ffda88';
          ectx.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);
        }
      }
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const emissiveMap = new THREE.CanvasTexture(ec);
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.ClampToEdgeWrapping;

  const res = { map, emissiveMap };
  facadeCache.set(key, res);
  return res;
}

/**
 * 厂门 / 校门传达室（门卫小屋）专属立面：
 * layout: 'one_door_two_windows' (一门两窗) | 'one_door_one_window' (一门一窗)
 */
export function getGuardHouseTextures(wallColor = '#c98468', layout = 'one_door_two_windows') {
  const key = `guard_house|${wallColor}|${layout}`;
  if (facadeCache.has(key)) return facadeCache.get(key);

  const makeBrickBase = (W, H) => {
    const c = makeCanvas(W, H);
    const ctx = c.getContext('2d');
    ctx.fillStyle = wallColor;
    ctx.fillRect(0, 0, W, H);
    // 细红砖横竖缝肌理
    ctx.strokeStyle = 'rgba(92, 50, 38, 0.22)';
    ctx.lineWidth = 1;
    for (let y = 12; y < H - 18; y += 12) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    // 顶部檐口压条 + 底部灰水泥墙裙
    ctx.fillStyle = '#e8e0cf';
    ctx.fillRect(0, 0, W, 10);
    ctx.fillStyle = 'rgba(72, 68, 62, 0.34)';
    ctx.fillRect(0, H - 18, W, 18);
    return { c, ctx };
  };

  const drawWindow = (ctx, ectx, x, y, w, h) => {
    // 水泥窗台
    ctx.fillStyle = '#e6dfd0';
    ctx.fillRect(x - 4, y + h, w + 8, 6);
    // 玻璃
    ctx.fillStyle = '#38515e';
    ctx.fillRect(x, y, w, h);
    // 亮白木格窗框
    ctx.strokeStyle = '#f4ede0';
    ctx.lineWidth = 3.2;
    ctx.strokeRect(x, y, w, h);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y);
    ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h * 0.36);
    ctx.lineTo(x + w, y + h * 0.36);
    ctx.stroke();
    // 傍晚值班灯光
    if (ectx) {
      ectx.fillStyle = '#ffd680';
      ectx.fillRect(x + 3, y + 3, w - 6, h - 6);
    }
  };

  const drawSmallDoor = (ctx, ectx, dx, dy, dw, dh) => {
    ctx.fillStyle = '#ece5d6';
    ctx.fillRect(dx - 4, dy - 4, dw + 8, dh + 4);
    ctx.fillStyle = '#3f6350';
    ctx.fillRect(dx, dy, dw, dh);
    ctx.strokeStyle = '#253c30';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(dx, dy, dw, dh);
    // 门上半小玻璃窗
    ctx.fillStyle = '#3a5360';
    ctx.fillRect(dx + 8, dy + 8, dw - 16, 30);
    ctx.strokeStyle = '#ece5d6';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(dx + 8, dy + 8, dw - 16, 30);
    if (ectx) {
      ectx.fillStyle = '#ffcf72';
      ectx.fillRect(dx + 9, dy + 9, dw - 18, 28);
    }
    // 小门把手
    ctx.fillStyle = '#dfd6b6';
    ctx.fillRect(dx + dw - 10, dy + dh * 0.54, 5, 9);
  };

  const W = 256;
  const H = 144;
  const { c: fc, ctx: fctx } = makeBrickBase(W, H);
  const fec = makeCanvas(W, H);
  const fectx = fec.getContext('2d');
  fectx.fillStyle = '#000000';
  fectx.fillRect(0, 0, W, H);

  if (layout === 'one_door_one_window') {
    // 校门小传达室：左 1 个小门 + 右 1 扇清晰大窗（严格一门一窗！）
    drawSmallDoor(fctx, fectx, 34, 34, 62, H - 18 - 34);
    drawWindow(fctx, fectx, 134, 40, 84, 58);
  } else {
    // 厂门传达室：左 1 扇窗 + 中间 1 个小门 + 右 1 扇窗（一门两窗）
    drawWindow(fctx, fectx, 22, 42, 54, 52);
    drawWindow(fctx, fectx, W - 22 - 54, 42, 54, 52);
    drawSmallDoor(fctx, fectx, 104, 38, 48, H - 18 - 38);
  }

  // 侧面与背面：简洁红砖墙（不堆满窗户）
  const { c: sc } = makeBrickBase(W, H);

  const frontMap = new THREE.CanvasTexture(fc);
  frontMap.colorSpace = THREE.SRGBColorSpace;
  const frontEmissive = new THREE.CanvasTexture(fec);
  frontEmissive.colorSpace = THREE.SRGBColorSpace;
  const sideMap = new THREE.CanvasTexture(sc);
  sideMap.colorSpace = THREE.SRGBColorSpace;

  const res = { frontMap, frontEmissive, sideMap };
  facadeCache.set(key, res);
  return res;
}

/**
 * 严格按照 2009 实拍照片（school_main.jpg / school_motto.jpg / school_gate.jpg）
 * 1:1 定制呼和浩特机床附件厂子弟小学：2 层红砖房、精确窗户数量与校训方牌
 */
export function getExactPrimarySchoolTextures(wallColor = '#a54f40') {
  const key = `exact_school|${wallColor}`;
  if (facadeCache.has(key)) return facadeCache.get(key);

  const drawRedBrickWall = (ctx, W, H) => {
    ctx.fillStyle = wallColor;
    ctx.fillRect(0, 0, W, H);
    // 细腻红砖横向灰缝与错缝立缝
    const brickH = 8;
    const brickW = 18;
    ctx.strokeStyle = 'rgba(235, 224, 206, 0.24)';
    ctx.lineWidth = 1;
    for (let y = 0; y < H; y += brickH) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
      const offset = ((y / brickH) % 2) * (brickW / 2);
      for (let x = offset; x < W; x += brickW) {
        // 轻微砖色明暗变化
        if (((x * 13 + y * 7) % 11) === 0) {
          ctx.fillStyle = 'rgba(70, 26, 18, 0.14)';
          ctx.fillRect(x + 1, y + 1, brickW - 2, brickH - 2);
        } else if (((x * 17 + y * 5) % 13) === 0) {
          ctx.fillStyle = 'rgba(215, 130, 102, 0.12)';
          ctx.fillRect(x + 1, y + 1, brickW - 2, brickH - 2);
        }
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + brickH);
        ctx.stroke();
      }
    }
    // 顶部暗红挑檐阴影 + 底部深红砖台基
    ctx.fillStyle = 'rgba(55, 20, 16, 0.28)';
    ctx.fillRect(0, 0, W, 10);
    ctx.fillStyle = 'rgba(82, 34, 28, 0.36)';
    ctx.fillRect(0, H - 16, W, 16);
  };

  // 实拍同款 3列x4行 细格深红木窗
  const drawSchoolWindow = (ctx, ectx, x, y, w, h, lit = true) => {
    // 浅灰窗台线
    ctx.fillStyle = '#d6cfc2';
    ctx.fillRect(x - 2, y + h, w + 4, 4);
    // 玻璃深蓝灰底
    ctx.fillStyle = '#384c57';
    ctx.fillRect(x, y, w, h);
    // 深红色外框与3x4细窗格
    ctx.strokeStyle = '#7c251d';
    ctx.lineWidth = 2.6;
    ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = '#923026';
    ctx.lineWidth = 1.4;
    for (let c = 1; c < 3; c++) {
      ctx.beginPath();
      ctx.moveTo(x + (w * c) / 3, y);
      ctx.lineTo(x + (w * c) / 3, y + h);
      ctx.stroke();
    }
    for (let r = 1; r < 4; r++) {
      ctx.beginPath();
      ctx.moveTo(x, y + (h * r) / 4);
      ctx.lineTo(x + w, y + (h * r) / 4);
      ctx.stroke();
    }
    if (lit && ectx) {
      ectx.fillStyle = '#ffd985';
      ectx.fillRect(x + 3, y + 3, w - 6, h - 6);
    }
  };

  // 1) 主楼正立面 (1024x256)：精确左6窗 + 中门厅(二层4窗/一层2窗+大门) + 右6窗
  const W = 1024;
  const H = 256;
  const cMain = makeCanvas(W, H);
  const ctx = cMain.getContext('2d');
  const eMain = makeCanvas(W, H);
  const ectx = eMain.getContext('2d');
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, W, H);

  drawRedBrickWall(ctx, W, H);

  // 16 个等距开间槽位，严格对应照片：
  // 0..5 = 左3间教室（每2窗1根壁柱，上方挂「诚实好学上进」）
  // 6..9 = 中央门厅区（二层4扇窗；一层6号左窗 + 7~8合并大门 + 9号右窗）
  // 10..15 = 右3间教室（每2窗1根壁柱，上方挂「文明友善和谐」）
  const padX = 24;
  const spanW = W - padX * 2;
  const slotW = spanW / 16;
  const winW = slotW * 0.62;
  const winH2 = 72; // 二层窗高
  const winH1 = 76; // 一层窗高
  const y2 = 22;
  const y1 = 148;

  // 凸出的结构壁柱（每间教室之间一根，还原 school_motto.jpg 里的立柱！）
  const pillarIndices = [0, 2, 4, 6, 10, 12, 14, 16];
  pillarIndices.forEach((pi) => {
    const px = padX + pi * slotW - 5;
    ctx.fillStyle = 'rgba(220, 198, 178, 0.32)';
    ctx.fillRect(px, 10, 10, H - 26);
    ctx.strokeStyle = 'rgba(72, 28, 20, 0.25)';
    ctx.lineWidth = 1;
    ctx.strokeRect(px, 10, 10, H - 26);
  });

  // 左右对称八字校训：「团 结 紧 张」「严 肃 活 泼」（居中排布于左右各 6 扇窗中的第 2~5 窗位）
  const leftMottoMap = { 1: '团', 2: '结', 3: '紧', 4: '张' };
  const rightMottoMap = { 11: '严', 12: '肃', 13: '活', 14: '泼' };

  for (let i = 0; i < 16; i++) {
    const cx = padX + (i + 0.5) * slotW;
    const wx = cx - winW / 2;

    // 二层全部 16 扇窗
    drawSchoolWindow(ctx, ectx, wx, y2, winW, winH2, (i % 3) !== 1);

    // 一层：7 和 8 合并成正中深色玻璃双开大门，其余 14 扇窗
    if (i === 7) {
      const doorW = slotW * 1.66;
      const doorH = 104;
      const dx = padX + 7 * slotW + (slotW * 2 - doorW) / 2;
      const dy = H - doorH - 4;
      ctx.fillStyle = '#2d3538';
      ctx.fillRect(dx, dy, doorW, doorH);
      ctx.strokeStyle = '#6d2b22';
      ctx.lineWidth = 3;
      ctx.strokeRect(dx, dy, doorW, doorH);
      // 双开门中缝与玻璃门格
      ctx.strokeStyle = '#8b999e';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dx + doorW / 2, dy);
      ctx.lineTo(dx + doorW / 2, dy + doorH);
      ctx.moveTo(dx, dy + 28);
      ctx.lineTo(dx + doorW, dy + 28);
      ctx.stroke();
      ectx.fillStyle = '#ffe5a3';
      ectx.fillRect(dx + 8, dy + 8, doorW - 16, doorH - 18);
    } else if (i !== 8) {
      drawSchoolWindow(ctx, ectx, wx, y1, winW, winH1, (i % 2) === 0);
    }

    // 一二层之间：白底红字八字校训方牌（「团 结 紧 张」「严 肃 活 泼」）
    const ch = leftMottoMap[i] || rightMottoMap[i] || null;
    if (ch) {
      const bw = 42;
      const bh = 42;
      const bx = cx - bw / 2;
      const by = 100;
      ctx.fillStyle = '#f8f4ea';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = 'rgba(130, 118, 102, 0.65)';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = '#c82b23';
      ctx.font = 'bold 30px "Microsoft YaHei", "SimHei", serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ch, cx, by + bh / 2 + 1);
    }
  }

  // 2) 背面立面 (1024x256)：同样 2 层红砖与整齐教室后窗（不重复）
  const cBack = makeCanvas(W, H);
  const bctx = cBack.getContext('2d');
  drawRedBrickWall(bctx, W, H);
  for (let i = 0; i < 16; i++) {
    const cx = padX + (i + 0.5) * slotW;
    const wx = cx - winW / 2;
    drawSchoolWindow(bctx, null, wx, y2, winW, winH2, false);
    drawSchoolWindow(bctx, null, wx, y1, winW, winH1, false);
  }

  // 3) 左右凸翼朝南面 (256x256)：严格按 school_main.jpg 左右翼，居中上下各 1 扇大窗
  const cWingF = makeCanvas(256, 256);
  const wfCtx = cWingF.getContext('2d');
  const eWingF = makeCanvas(256, 256);
  const ewfCtx = eWingF.getContext('2d');
  ewfCtx.fillStyle = '#000000';
  ewfCtx.fillRect(0, 0, 256, 256);
  drawRedBrickWall(wfCtx, 256, 256);
  drawSchoolWindow(wfCtx, ewfCtx, 96, 24, 64, 72, true);
  drawSchoolWindow(wfCtx, ewfCtx, 96, 148, 64, 76, true);

  // 4) 左右翼东西外侧面 (512x256)：二层 5 扇红格大窗；一层两侧各 2 扇窗 + 正中(i=2)改为贯穿东西走廊的双开侧门！
  const cWingW = makeCanvas(512, 256);
  const wwCtx = cWingW.getContext('2d');
  const eWingW = makeCanvas(512, 256);
  const ewwCtx = eWingW.getContext('2d');
  ewwCtx.fillStyle = '#000000';
  ewwCtx.fillRect(0, 0, 512, 256);
  drawRedBrickWall(wwCtx, 512, 256);
  for (let i = 0; i < 5; i++) {
    const wx = 32 + i * 94;
    drawSchoolWindow(wwCtx, ewwCtx, wx, 24, 54, 72, i % 2 === 0);
    if (i === 2) {
      // 正中第 3 格一层：改为复古校园双开木格玻璃侧门（贯穿教学楼东西走廊！）
      const dx = wx - 6;
      const dw = 66;
      const dh = 104;
      const dy = 256 - dh - 4;
      // 浅米白水刷石门套
      wwCtx.fillStyle = '#ebe4d6';
      wwCtx.fillRect(dx - 5, dy - 5, dw + 10, dh + 5);
      // 复古深绿漆双开门板
      wwCtx.fillStyle = '#335947';
      wwCtx.fillRect(dx, dy, dw, dh);
      wwCtx.strokeStyle = '#1f362b';
      wwCtx.lineWidth = 3;
      wwCtx.strokeRect(dx, dy, dw, dh);
      // 门顶横亮子 + 左右两扇玻璃窗格
      wwCtx.fillStyle = '#2d434e';
      wwCtx.fillRect(dx + 5, dy + 5, dw - 10, 20);
      wwCtx.fillRect(dx + 6, dy + 30, dw / 2 - 9, 40);
      wwCtx.fillRect(dx + dw / 2 + 3, dy + 30, dw / 2 - 9, 40);
      wwCtx.strokeStyle = '#ece5d6';
      wwCtx.lineWidth = 1.8;
      wwCtx.strokeRect(dx + 5, dy + 5, dw - 10, 20);
      wwCtx.strokeRect(dx + 6, dy + 30, dw / 2 - 9, 40);
      wwCtx.strokeRect(dx + dw / 2 + 3, dy + 30, dw / 2 - 9, 40);
      // 双门中缝与门把手
      wwCtx.strokeStyle = '#1c2f26';
      wwCtx.lineWidth = 2.4;
      wwCtx.beginPath();
      wwCtx.moveTo(dx + dw / 2, dy + 27);
      wwCtx.lineTo(dx + dw / 2, dy + dh);
      wwCtx.stroke();
      wwCtx.fillStyle = '#e6d8b5';
      wwCtx.fillRect(dx + dw / 2 - 7, dy + 64, 4, 12);
      wwCtx.fillRect(dx + dw / 2 + 3, dy + 64, 4, 12);
      // 傍晚走廊暖光透出
      ewwCtx.fillStyle = '#ffd984';
      ewwCtx.fillRect(dx + 6, dy + 6, dw - 12, 18);
      ewwCtx.fillRect(dx + 7, dy + 31, dw / 2 - 11, 38);
      ewwCtx.fillRect(dx + dw / 2 + 4, dy + 31, dw / 2 - 11, 38);
    } else {
      drawSchoolWindow(wwCtx, ewwCtx, wx, 148, 54, 76, i % 2 === 1);
    }
  }

  const mkTex = (canvas, isColor = true) => {
    const t = new THREE.CanvasTexture(canvas);
    if (isColor) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  const pack = {
    mainFront: mkTex(cMain, true),
    mainEmissive: mkTex(eMain, false),
    mainBack: mkTex(cBack, true),
    wingFront: mkTex(cWingF, true),
    wingFrontEmissive: mkTex(eWingF, false),
    wingWest: mkTex(cWingW, true),
    wingWestEmissive: mkTex(eWingW, false)
  };
  facadeCache.set(key, pack);
  return pack;
}

/**
 * 厂区周边 3 米高红砖围墙贴图（错缝红砖 + 顶层压顶 + 墙脚风化）
 */
export function getRedBrickFenceTexture() {
  if (facadeCache.has('red_brick_fence')) return facadeCache.get('red_brick_fence');
  const W = 256;
  const H = 128;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  // 复古红砖底色
  ctx.fillStyle = '#9c4c3c';
  ctx.fillRect(0, 0, W, H);

  const brickH = 10;
  const brickW = 24;
  ctx.strokeStyle = 'rgba(232, 222, 206, 0.32)';
  ctx.lineWidth = 1.2;

  for (let y = 12; y < H - 14; y += brickH) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
    const rowIdx = Math.floor(y / brickH);
    const offset = (rowIdx % 2) * (brickW / 2);
    for (let x = offset - brickW; x < W; x += brickW) {
      const h = (rowIdx * 17 + Math.abs(x) * 13) % 11;
      if (h < 2) {
        ctx.fillStyle = 'rgba(72, 28, 20, 0.22)';
        ctx.fillRect(x + 1, y + 1, brickW - 2, brickH - 2);
      } else if (h > 8) {
        ctx.fillStyle = 'rgba(196, 108, 82, 0.2)';
        ctx.fillRect(x + 1, y + 1, brickW - 2, brickH - 2);
      }
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + brickH);
      ctx.stroke();
    }
  }

  // 顶部青灰水泥/红砖压顶条
  ctx.fillStyle = '#7e6a5e';
  ctx.fillRect(0, 0, W, 12);
  ctx.fillStyle = 'rgba(40, 22, 16, 0.35)';
  ctx.fillRect(0, 12, W, 3);

  // 底部风化灰土墙脚
  ctx.fillStyle = 'rgba(92, 74, 60, 0.45)';
  ctx.fillRect(0, H - 14, W, 14);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  facadeCache.set('red_brick_fence', tex);
  return tex;
}

/**
 * 红砖红顶大礼堂专属立面贴图（复古红砖 + 壁柱 + 高大拱形礼堂长窗 + 电影海报栏与大红木门）
 */
export function getAuditoriumTextures(wallColor = '#a6493b') {
  const key = `auditorium|${wallColor}`;
  if (facadeCache.has(key)) return facadeCache.get(key);

  const drawBrickBase = (ctx, W, H) => {
    ctx.fillStyle = wallColor;
    ctx.fillRect(0, 0, W, H);
    const bh = 8;
    const bw = 20;
    ctx.strokeStyle = 'rgba(235, 224, 206, 0.25)';
    ctx.lineWidth = 1;
    for (let y = 0; y < H; y += bh) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
      const off = ((y / bh) % 2) * (bw / 2);
      for (let x = off; x < W; x += bw) {
        if (((x * 11 + y * 7) % 9) === 0) {
          ctx.fillStyle = 'rgba(65, 22, 16, 0.16)';
          ctx.fillRect(x + 1, y + 1, bw - 2, bh - 2);
        }
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + bh);
        ctx.stroke();
      }
    }
    // 顶部经典米白/浅灰檐口线脚 + 底部深红砖台基
    ctx.fillStyle = '#e7dfd0';
    ctx.fillRect(0, 0, W, 12);
    ctx.fillStyle = 'rgba(72, 26, 20, 0.42)';
    ctx.fillRect(0, H - 24, W, 24);
  };

  // 1) 侧面/长立面 (512x256)：高大拱形礼堂长窗 + 红砖凸壁柱
  const cSide = makeCanvas(512, 256);
  const sctx = cSide.getContext('2d');
  const eSide = makeCanvas(512, 256);
  const esctx = eSide.getContext('2d');
  esctx.fillStyle = '#000000';
  esctx.fillRect(0, 0, 512, 256);

  drawBrickBase(sctx, 512, 256);
  const cols = 6;
  const colW = 512 / cols;
  for (let i = 0; i < cols; i++) {
    const x0 = i * colW;
    // 经典砖柱壁柱
    sctx.fillStyle = 'rgba(225, 208, 190, 0.24)';
    sctx.fillRect(x0, 12, 10, 220);
    sctx.strokeStyle = 'rgba(68, 26, 20, 0.32)';
    sctx.strokeRect(x0, 12, 10, 220);

    // 高大拱顶长窗
    const wx = x0 + 20;
    const wy = 46;
    const ww = colW - 30;
    const wh = 136;
    const r = ww / 2;

    const traceArch = (c2d) => {
      c2d.beginPath();
      c2d.arc(wx + r, wy + r, r, Math.PI, 0, false);
      c2d.lineTo(wx + ww, wy + wh);
      c2d.lineTo(wx, wy + wh);
      c2d.closePath();
    };

    sctx.fillStyle = '#32444f';
    traceArch(sctx);
    sctx.fill();
    sctx.strokeStyle = '#efe7d8';
    sctx.lineWidth = 3;
    sctx.stroke();

    // 窗户格子
    sctx.lineWidth = 1.6;
    sctx.beginPath();
    sctx.moveTo(wx + r, wy);
    sctx.lineTo(wx + r, wy + wh);
    for (let gy = 1; gy <= 3; gy++) {
      sctx.moveTo(wx, wy + r + ((wh - r) * gy) / 4);
      sctx.lineTo(wx + ww, wy + r + ((wh - r) * gy) / 4);
    }
    sctx.stroke();

    // 傍晚暖黄演出灯光
    esctx.fillStyle = '#ffd57a';
    traceArch(esctx);
    esctx.fill();
  }

  // 2) 正面入口立面 (512x256)：三联红色大门 + 两侧复古电影海报橱窗 + 上方高窗
  const cFront = makeCanvas(512, 256);
  const fctx = cFront.getContext('2d');
  const eFront = makeCanvas(512, 256);
  const efctx = eFront.getContext('2d');
  efctx.fillStyle = '#000000';
  efctx.fillRect(0, 0, 512, 256);

  drawBrickBase(fctx, 512, 256);

  // 中央三联大红漆木门（开大会、放电影的主入口！）
  for (let d = 0; d < 3; d++) {
    const dx = 166 + d * 62;
    const dy = 132;
    const dw = 54;
    const dh = 112;
    fctx.fillStyle = '#8b241c';
    fctx.fillRect(dx, dy, dw, dh);
    fctx.strokeStyle = '#f2e8d4';
    fctx.lineWidth = 2.5;
    fctx.strokeRect(dx, dy, dw, dh);
    // 门上半截亮窗玻璃
    fctx.fillStyle = '#3b4e5a';
    fctx.fillRect(dx + 8, dy + 10, dw - 16, 40);
    efctx.fillStyle = '#ffe194';
    efctx.fillRect(dx + 8, dy + 10, dw - 16, 40);
    // 上方半圆气窗
    fctx.fillStyle = '#364854';
    fctx.fillRect(dx + 4, dy - 42, dw - 8, 30);
    fctx.strokeStyle = '#efe7d8';
    fctx.lineWidth = 2;
    fctx.strokeRect(dx + 4, dy - 42, dw - 8, 30);
    efctx.fillStyle = '#ffd67d';
    efctx.fillRect(dx + 6, dy - 40, dw - 12, 26);
  }

  // 左右两侧各一扇宣传海报橱窗 + 上方拱窗
  [48, 386].forEach((px, idx) => {
    // 电影/活动宣传橱窗
    fctx.fillStyle = '#f4ebd6';
    fctx.fillRect(px, 144, 78, 64);
    fctx.strokeStyle = '#6f271e';
    fctx.lineWidth = 3;
    fctx.strokeRect(px, 144, 78, 64);
    fctx.fillStyle = idx === 0 ? '#c44632' : '#356054';
    fctx.fillRect(px + 8, 152, 62, 34);
    fctx.fillStyle = '#fff5dc';
    fctx.font = 'bold 13px "Microsoft YaHei", sans-serif';
    fctx.textAlign = 'center';
    fctx.fillText(idx === 0 ? '晚间电影' : '职工大会', px + 39, 174);

    // 上层圆拱窗
    fctx.fillStyle = '#32444f';
    fctx.fillRect(px + 12, 46, 54, 70);
    fctx.strokeStyle = '#efe7d8';
    fctx.lineWidth = 2.5;
    fctx.strokeRect(px + 12, 46, 54, 70);
    efctx.fillStyle = '#ffd57a';
    efctx.fillRect(px + 15, 49, 48, 64);
  });

  const mkTex = (canvas, isColor = true) => {
    const t = new THREE.CanvasTexture(canvas);
    if (isColor) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  const pack = {
    sideMap: mkTex(cSide, true),
    sideEmissive: mkTex(eSide, false),
    frontMap: mkTex(cFront, true),
    frontEmissive: mkTex(eFront, false)
  };
  facadeCache.set(key, pack);
  return pack;
}

/**
 * 厂区红砖水塔专属贴图（老红砖砌筑 + 轻微风化质感）
 */
export function getRedBrickTowerTexture() {
  if (facadeCache.has('red_brick_tower')) return facadeCache.get('red_brick_tower');
  const W = 256;
  const H = 256;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#9c5441';
  ctx.fillRect(0, 0, W, H);

  const bh = 8;
  const bw = 20;
  ctx.strokeStyle = 'rgba(224, 210, 192, 0.28)';
  ctx.lineWidth = 1;
  for (let y = 0; y < H; y += bh) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
    const row = Math.floor(y / bh);
    const off = (row % 2) * (bw / 2);
    for (let x = off - bw; x < W; x += bw) {
      const h = (row * 19 + Math.abs(x) * 13) % 13;
      if (h < 3) {
        ctx.fillStyle = 'rgba(66, 28, 20, 0.2)';
        ctx.fillRect(x + 1, y + 1, bw - 2, bh - 2);
      } else if (h > 10) {
        ctx.fillStyle = 'rgba(188, 108, 80, 0.16)';
        ctx.fillRect(x + 1, y + 1, bw - 2, bh - 2);
      }
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + bh);
      ctx.stroke();
    }
  }

  // 顶部与底部轻微雨水风化深色晕染
  const gTop = ctx.createLinearGradient(0, 0, 0, 34);
  gTop.addColorStop(0, 'rgba(42, 24, 18, 0.32)');
  gTop.addColorStop(1, 'rgba(42, 24, 18, 0)');
  ctx.fillStyle = gTop;
  ctx.fillRect(0, 0, W, 34);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  facadeCache.set('red_brick_tower', tex);
  return tex;
}

/**
 * 老国营大院单层高挑「职工商店」立面贴图（只有一层，高门脸 + 落地大玻璃橱窗 + 门洞 + 复古百货副食招牌）
 */
export function getOldShopTextures(wallColor = '#c9866b') {
  const key = `old_shop|${wallColor}`;
  if (facadeCache.has(key)) return facadeCache.get(key);

  const W = 512;
  const H = 256;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const ec = makeCanvas(W, H);
  const ectx = ec.getContext('2d');
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, W, H);

  // 温暖砖红/浅暖外墙底色（带柔和横砖纹）
  ctx.fillStyle = wallColor;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(235, 224, 206, 0.22)';
  ctx.lineWidth = 1;
  for (let y = 12; y < H; y += 10) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // 上半部（高挑单层门脸，绝无二楼窗户！）：浅米色门楣招牌带 + 砖砌压檐线脚
  ctx.fillStyle = '#e7dfd0';
  ctx.fillRect(0, 0, W, 14);
  ctx.fillStyle = '#f3ebd8';
  ctx.fillRect(14, 26, W - 28, 66);
  ctx.strokeStyle = '#9e3828';
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 26, W - 28, 66);

  // 复古大院商店分栏大字（只有一层的高挑大招牌！）
  ctx.fillStyle = '#b93224';
  ctx.font = 'bold 34px "Microsoft YaHei", "SimHei", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('职 工 商 店  ·  百 货 副 食', W / 2, 59, W - 48);

  // 门脸下方深色檐口分界线（单层挑高空间）
  ctx.fillStyle = '#7b3e30';
  ctx.fillRect(0, 102, W, 10);

  // 底部唯一一层：4 跨宽敞落地玻璃大橱窗 + 中央宽阔双开店门（高挑通透！）
  const bays = 5;
  const bayW = W / bays;
  for (let i = 0; i < bays; i++) {
    const x0 = i * bayW;
    // 门面砖柱
    ctx.fillStyle = 'rgba(235, 224, 208, 0.35)';
    ctx.fillRect(x0, 112, 8, H - 112);

    if (i === 2) {
      // 正中宽阔玻璃双开商店大门
      const dx = x0 + 12;
      const dy = 122;
      const dw = bayW - 18;
      const dh = H - dy - 4;
      ctx.fillStyle = '#38584b';
      ctx.fillRect(dx, dy, dw, dh);
      ctx.strokeStyle = '#f5efe0';
      ctx.lineWidth = 3;
      ctx.strokeRect(dx, dy, dw, dh);
      // 门玻璃窗格
      ctx.fillStyle = '#4e6f7a';
      ctx.fillRect(dx + 7, dy + 10, dw / 2 - 11, dh * 0.52);
      ctx.fillRect(dx + dw / 2 + 4, dy + 10, dw / 2 - 11, dh * 0.52);
      // 傍晚暖亮门内灯光
      ectx.fillStyle = '#ffe091';
      ectx.fillRect(dx + 7, dy + 10, dw / 2 - 11, dh * 0.52);
      ectx.fillRect(dx + dw / 2 + 4, dy + 10, dw / 2 - 11, dh * 0.52);
    } else {
      // 宽大的单层商店落地玻璃橱窗（带底部低矮红砖窗台 + 店内货架货品剪影）
      const wx = x0 + 11;
      const wy = 122;
      const ww = bayW - 16;
      const wh = 96;

      // 橱窗玻璃底
      ctx.fillStyle = '#3f5a66';
      ctx.fillRect(wx, wy, ww, wh);
      // 窗内隐约的温暖货架层板与各色商品小盒
      ctx.fillStyle = 'rgba(245, 218, 165, 0.38)';
      ctx.fillRect(wx + 6, wy + 28, ww - 12, 5);
      ctx.fillRect(wx + 6, wy + 56, ww - 12, 5);
      ctx.fillStyle = 'rgba(218, 86, 62, 0.55)';
      ctx.fillRect(wx + 10, wy + 16, 16, 12);
      ctx.fillRect(wx + 38, wy + 44, 18, 12);
      ctx.fillStyle = 'rgba(242, 198, 92, 0.55)';
      ctx.fillRect(wx + 32, wy + 16, 20, 12);
      ctx.fillRect(wx + 14, wy + 44, 16, 12);

      // 白色木窗格框架
      ctx.strokeStyle = '#f3ecdc';
      ctx.lineWidth = 3;
      ctx.strokeRect(wx, wy, ww, wh);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(wx + ww / 2, wy);
      ctx.lineTo(wx + ww / 2, wy + wh);
      ctx.moveTo(wx, wy + 24);
      ctx.lineTo(wx + ww, wy + 24);
      ctx.stroke();

      // 橱窗底部砖墙裙
      ctx.fillStyle = 'rgba(92, 42, 32, 0.38)';
      ctx.fillRect(wx - 2, wy + wh + 2, ww + 4, H - (wy + wh + 2));

      // 傍晚商店橱窗全亮温暖灯光！
      ectx.fillStyle = '#ffd982';
      ectx.fillRect(wx + 3, wy + 3, ww - 6, wh - 6);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const emissiveMap = new THREE.CanvasTexture(ec);

  const pack = { map, emissiveMap };
  facadeCache.set(key, pack);
  return pack;
}

/**
 * 子弟小学大操场贴图（贴边 200m 环形跑道 + 宽阔满场校园足球场！）
 */
export function createPlaygroundTexture() {
  const c = makeCanvas(1024, 512);
  const ctx = c.getContext('2d');

  // 温暖北方黄土操场底色
  ctx.fillStyle = '#d3be97';
  ctx.fillRect(0, 0, 1024, 512);

  // 细腻黄土颗粒
  for (let i = 0; i < 2400; i++) {
    const x = (i * 197) % 1024;
    const y = (i * 89) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 102, 65, 0.14)' : 'rgba(255, 248, 232, 0.16)';
    ctx.fillRect(x, y, 5, 3);
  }

  // 外圈环形跑道（尽量贴近操场外缘，把中间全部空间留给大足球场！）
  const drawOval = (padX, padY) => {
    const r = (512 - padY * 2) / 2;
    ctx.beginPath();
    ctx.arc(padX + r, 256, r, Math.PI / 2, Math.PI * 1.5);
    ctx.lineTo(1024 - padX - r, padY);
    ctx.arc(1024 - padX - r, 256, r, -Math.PI / 2, Math.PI / 2);
    ctx.closePath();
    ctx.stroke();
  };

  // 跑道微深灰土带
  ctx.strokeStyle = 'rgba(150, 136, 114, 0.42)';
  ctx.lineWidth = 42;
  drawOval(24, 34);

  // 白灰粉画的跑道分道线
  ctx.strokeStyle = 'rgba(255, 252, 245, 0.78)';
  ctx.lineWidth = 3.5;
  drawOval(14, 14);
  ctx.lineWidth = 2;
  drawOval(28, 28);
  drawOval(42, 42);
  ctx.lineWidth = 3.5;
  drawOval(56, 56);

  // 宽阔大足球场（几乎占满跑道内圈！）
  const fx = 128;
  const fy = 78;
  const fw = 768;
  const fh = 356;

  // 球场中心略微泛暖绿/浅黄土肌理
  ctx.fillStyle = 'rgba(155, 152, 112, 0.28)';
  ctx.fillRect(fx, fy, fw, fh);

  ctx.strokeStyle = 'rgba(255, 252, 245, 0.88)';
  ctx.lineWidth = 4;
  ctx.strokeRect(fx, fy, fw, fh);

  // 中线与开球中圈
  ctx.beginPath();
  ctx.moveTo(512, fy);
  ctx.lineTo(512, fy + fh);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(512, 256, 62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#fffcf5';
  ctx.beginPath();
  ctx.arc(512, 256, 5, 0, Math.PI * 2);
  ctx.fill();

  // 西侧大禁区、小禁区与罚球弧
  ctx.strokeRect(fx, 256 - 108, 112, 216);
  ctx.strokeRect(fx, 256 - 52, 42, 104);
  ctx.beginPath();
  ctx.arc(fx + 80, 256, 48, -0.82, 0.82);
  ctx.stroke();

  // 东侧大禁区、小禁区与罚球弧
  ctx.strokeRect(fx + fw - 112, 256 - 108, 112, 216);
  ctx.strokeRect(fx + fw - 42, 256 - 52, 42, 104);
  ctx.beginPath();
  ctx.arc(fx + fw - 80, 256, 48, Math.PI - 0.82, Math.PI + 0.82);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 校园双水泥篮球场贴图（严格按 1米=20像素 等比绘制，单场 21.6m x 11.8m，长宽比 1.83:1，零变形！）
 * 对应 3D 区域 36.2m x 23.8m -> Canvas 724 x 476
 */
export function createBasketballCourtTexture() {
  const W = 724;
  const H = 476;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  // 浅灰硬化水泥地
  ctx.fillStyle = '#cfc9bc';
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 1400; i++) {
    const x = (i * 113) % W;
    const y = (i * 67) % H;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(90,88,82,0.08)' : 'rgba(255,255,255,0.1)';
    ctx.fillRect(x, y, 4, 3);
  }

  // 两块并排严格标准比例（1.83:1）的南北向篮球场：每块宽 236px(11.8m) × 长 432px(21.6m)
  const drawOneCourt = (x0, y0, cw, ch) => {
    ctx.fillStyle = 'rgba(176, 168, 152, 0.42)';
    ctx.fillRect(x0, y0, cw, ch);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = 3.5;
    ctx.strokeRect(x0, y0, cw, ch);

    const mx = x0 + cw / 2;
    const my = y0 + ch / 2;

    // 中线与标准正圆中圈（半径 1.8m = 36px，按比例缩放至 30px）
    ctx.beginPath();
    ctx.moveTo(x0, my);
    ctx.lineTo(x0 + cw, my);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(mx, my, 30, 0, Math.PI * 2);
    ctx.stroke();

    // 北半场三秒区 + 罚球半圆 + 标准三分弧
    const keyW = 74;
    const keyH = 92;
    ctx.strokeRect(mx - keyW / 2, y0, keyW, keyH);
    ctx.beginPath();
    ctx.arc(mx, y0 + keyH, 28, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(mx, y0 + 26, 98, 0.22, Math.PI - 0.22);
    ctx.stroke();

    // 南半场三秒区 + 罚球半圆 + 标准三分弧
    ctx.strokeRect(mx - keyW / 2, y0 + ch - keyH, keyW, keyH);
    ctx.beginPath();
    ctx.arc(mx, y0 + ch - keyH, 28, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(mx, y0 + ch - 26, 98, Math.PI + 0.22, Math.PI * 2 - 0.22);
    ctx.stroke();
  };

  drawOneCourt(76, 22, 236, 432);
  drawOneCourt(412, 22, 236, 432);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 东北煤场炭黑地面贴图
 */
export function createCoalYardTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2b2d30';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 1600; i++) {
    const x = (i * 89) % 256;
    const y = (i * 61) % 256;
    const v = 22 + (i % 34);
    ctx.fillStyle = `rgba(${v},${v},${v + 4},0.55)`;
    ctx.fillRect(x, y, 4 + (i % 4), 3 + (i % 3));
  }
  // 淡灰车辙印
  ctx.strokeStyle = 'rgba(110, 108, 102, 0.25)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(10, 180);
  ctx.quadraticCurveTo(120, 145, 240, 210);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 复古厂区/楼栋招牌贴图
 */
export function createSignTexture(text, bgColor = '#b73c2a', textColor = '#fff7e6') {
  const key = `${text}|${bgColor}|${textColor}`;
  if (signCache.has(key)) return signCache.get(key);

  const c = makeCanvas(512, 96);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 96);

  // 金色/米白内边框
  ctx.strokeStyle = 'rgba(255, 244, 214, 0.8)';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 84);

  ctx.fillStyle = textColor;
  ctx.font = 'bold 42px "Microsoft YaHei", "PingFang SC", "Noto Serif SC", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 50, 470);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  signCache.set(key, tex);
  return tex;
}

/**
 * 为尚未上传真实照片的记忆点生成一张极具怀旧冲印感的 2004 老照片占位图（DataURL）
 */
export function generateVintagePlaceholderPhoto(title = '2004 记忆档案', year = '2004.08') {
  const c = makeCanvas(560, 360);
  const ctx = c.getContext('2d');

  // 泛黄老相纸底
  ctx.fillStyle = '#f5eedc';
  ctx.fillRect(0, 0, 560, 360);

  // 照片内框渐变天空（2004 柯达暖胶片感）
  const grad = ctx.createLinearGradient(0, 20, 0, 290);
  grad.addColorStop(0, '#c8d6d0');
  grad.addColorStop(0.55, '#ead8b8');
  grad.addColorStop(1, '#d3ad83');
  ctx.fillStyle = grad;
  ctx.fillRect(20, 20, 520, 275);

  // 手绘老厂区剪影（锯齿厂房 + 大烟囱 + 白杨树 + 宿舍楼）
  ctx.fillStyle = '#5c6662';
  // 锯齿厂房
  ctx.beginPath();
  ctx.moveTo(40, 255);
  ctx.lineTo(40, 195);
  for (let i = 0; i < 4; i++) {
    const x = 40 + i * 48;
    ctx.lineTo(x + 36, 175);
    ctx.lineTo(x + 48, 195);
  }
  ctx.lineTo(232, 255);
  ctx.closePath();
  ctx.fill();

  // 大烟囱与白烟
  ctx.fillStyle = '#7b5548';
  ctx.fillRect(256, 102, 18, 153);
  ctx.fillStyle = '#e6ddd0';
  ctx.fillRect(256, 118, 18, 10);
  ctx.fillRect(256, 140, 18, 10);
  ctx.fillStyle = 'rgba(255,250,240,0.68)';
  ctx.beginPath();
  ctx.arc(274, 92, 16, 0, Math.PI * 2);
  ctx.arc(294, 80, 20, 0, Math.PI * 2);
  ctx.arc(320, 74, 15, 0, Math.PI * 2);
  ctx.fill();

  // 右侧红顶宿舍楼剪影
  ctx.fillStyle = '#8b6f5c';
  ctx.fillRect(320, 158, 185, 97);
  ctx.fillStyle = '#b4533e';
  ctx.beginPath();
  ctx.moveTo(312, 158);
  ctx.lineTo(412, 132);
  ctx.lineTo(513, 158);
  ctx.closePath();
  ctx.fill();
  // 暖黄小窗
  ctx.fillStyle = '#f6dfab';
  for (let r = 0; r < 4; r++) {
    for (let col = 0; col < 6; col++) {
      ctx.fillRect(334 + col * 27, 170 + r * 20, 14, 11);
    }
  }

  // 前景地面
  ctx.fillStyle = '#9c8b70';
  ctx.fillRect(20, 255, 520, 40);

  // 老胶片右下角经典橙红电子日期印
  ctx.fillStyle = '#e8682c';
  ctx.font = 'bold 20px "Consolas", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`'04  08  18`, 520, 282);

  // 底部相纸留白手写说明
  ctx.fillStyle = '#3b4440';
  ctx.font = 'bold 19px "Microsoft YaHei", serif';
  ctx.textAlign = 'left';
  ctx.fillText(title, 26, 330, 380);
  ctx.fillStyle = '#7d7362';
  ctx.font = '14px "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${year} · 待上传老照片`, 536, 330);

  return c.toDataURL('image/jpeg', 0.88);
}

/**
 * 创建可立在 3D 街角的「实景老照片画框」贴图
 */
export function createBillboardTexture(imgOrUrl, title, year, onReady) {
  const c = makeCanvas(512, 360);
  const ctx = c.getContext('2d');

  const drawFrame = (img) => {
    ctx.fillStyle = '#f8f3e4';
    ctx.fillRect(0, 0, 512, 360);
    ctx.strokeStyle = '#5a4232';
    ctx.lineWidth = 14;
    ctx.strokeRect(7, 7, 498, 346);

    if (img) {
      // cover fit
      const bx = 22, by = 22, bw = 468, bh = 258;
      const ir = img.width / img.height;
      const br = bw / bh;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (ir > br) {
        sw = img.height * br;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / br;
        sy = (img.height - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, bx, by, bw, bh);
    }

    ctx.fillStyle = '#2d3b36';
    ctx.font = 'bold 24px "Microsoft YaHei", serif';
    ctx.textAlign = 'left';
    ctx.fillText(title || '老社区记忆', 24, 318, 340);

    ctx.fillStyle = '#b44834';
    ctx.font = 'bold 18px "Consolas", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(year || '2004', 488, 318);
  };

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const src = imgOrUrl || generateVintagePlaceholderPhoto(title, year);
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    drawFrame(img);
    tex.needsUpdate = true;
    if (onReady) onReady(tex);
  };
  img.src = src;

  return tex;
}

/**
 * 1982 年经典手绘复古电影海报：《少林寺》（贴于职工大礼堂门口红砖墙宣传橱窗）
 * variant: 'main' (主宣传海报) | 'schedule' (今晚放映与东侧售票指引海报)
 */
export function createShaolinPosterTexture(variant = 'main') {
  const key = `shaolin_poster|${variant}`;
  if (facadeCache.has(key)) return facadeCache.get(key);

  const W = 384;
  const H = 272;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  // 1) 复古手绘电影海报暖金红夕阳底色
  const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
  skyGrad.addColorStop(0, '#a82218');
  skyGrad.addColorStop(0.42, '#dc5b28');
  skyGrad.addColorStop(0.75, '#f2b84b');
  skyGrad.addColorStop(1, '#4b251a');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H);

  // 复古大红日轮
  ctx.fillStyle = 'rgba(255, 232, 168, 0.72)';
  ctx.beginPath();
  ctx.arc(variant === 'main' ? 112 : 272, 118, 66, 0, Math.PI * 2);
  ctx.fill();

  // 远方嵩山层峦剪影
  ctx.fillStyle = '#6f291c';
  ctx.beginPath();
  ctx.moveTo(0, 215);
  ctx.lineTo(68, 152);
  ctx.lineTo(132, 185);
  ctx.lineTo(205, 138);
  ctx.lineTo(288, 178);
  ctx.lineTo(352, 146);
  ctx.lineTo(W, 172);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();

  // 古刹少林山门飞檐剪影
  const tx = variant === 'main' ? 235 : 42;
  ctx.fillStyle = '#331510';
  ctx.fillRect(tx, 162, 108, 64);
  // 歇山飞檐屋顶
  ctx.beginPath();
  ctx.moveTo(tx - 18, 164);
  ctx.lineTo(tx + 54, 132);
  ctx.lineTo(tx + 126, 164);
  ctx.closePath();
  ctx.fill();
  // 古塔剪影
  ctx.fillRect(tx + 96, 112, 18, 105);
  ctx.beginPath();
  ctx.moveTo(tx + 90, 114);
  ctx.lineTo(tx + 105, 92);
  ctx.lineTo(tx + 120, 114);
  ctx.closePath();
  ctx.fill();

  // 手持长棍练武的少林武僧动态剪影（主海报放左侧大剪影，预告海报放右侧）
  const mx = variant === 'main' ? 108 : 280;
  const my = 166;
  ctx.fillStyle = '#24100c';
  ctx.strokeStyle = '#24100c';
  // 光头与身躯
  ctx.beginPath();
  ctx.arc(mx, my - 38, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mx, my - 26);
  ctx.lineTo(mx - 6, my + 8);
  ctx.stroke();
  // 弓步/飞腿动作
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(mx - 6, my + 6);
  ctx.lineTo(mx - 34, my + 42);
  ctx.moveTo(mx - 6, my + 6);
  ctx.lineTo(mx + 34, my + 18);
  ctx.stroke();
  // 举棍双臂与斜穿全画面的少林长棍！
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(mx - 2, my - 18);
  ctx.lineTo(mx + 24, my - 28);
  ctx.moveTo(mx - 2, my - 18);
  ctx.lineTo(mx - 24, my - 4);
  ctx.stroke();
  ctx.strokeStyle = '#f6d88c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(mx - 58, my + 12);
  ctx.lineTo(mx + 62, my - 46);
  ctx.stroke();

  // 顶部复古红金边框装饰
  ctx.strokeStyle = '#f7e4b2';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, W - 16, H - 16);
  ctx.strokeStyle = '#8b1c14';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 14, W - 28, H - 28);

  // 醒目苍劲大字「少林寺」（金色厚描边 + 朱红主体，鸟瞰与走近一眼辨认！）
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 72px "KaiTi", "STKaiti", "SimHei", serif';
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#3a0e0a';
  ctx.strokeText('少林寺', W * 0.5, 68);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#ffe596';
  ctx.strokeText('少林寺', W * 0.5, 68);
  ctx.fillStyle = '#d92218';
  ctx.fillText('少林寺', W * 0.5, 68);

  // 底部放映信息条
  ctx.fillStyle = 'rgba(42, 15, 11, 0.88)';
  ctx.fillRect(16, H - 56, W - 32, 38);
  ctx.fillStyle = '#ffe7a6';
  ctx.font = 'bold 21px "Microsoft YaHei", "SimHei", sans-serif';
  if (variant === 'main') {
    ctx.fillText('大型彩色武打故事片 · 今晚 19:30 放映', W * 0.5, H - 37);
  } else {
    ctx.fillText('票价壹角 · 礼堂东侧窗口售票 ➔', W * 0.5, H - 37);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  facadeCache.set(key, tex);
  return tex;
}

/**
 * 老礼堂东侧「售票窗口」复古贴图（水刷石窗框 + 深绿铁护栏 + 半圆递票口 + 窗内售票员剪影）
 */
export function createTicketWindowTexture() {
  const key = 'auditorium_ticket_window';
  if (facadeCache.has(key)) return facadeCache.get(key);

  const W = 256;
  const H = 192;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  const ec = makeCanvas(W, H);
  const ectx = ec.getContext('2d');
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, W, H);

  // 外圈米白水刷石窗套
  ctx.fillStyle = '#ebe3d3';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#8b7f6e';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, W - 6, H - 6);

  // 内部暖黄室内背景（售票间）
  const wx = 18;
  const wy = 18;
  const ww = W - 36;
  const wh = H - 36;
  const bg = ctx.createLinearGradient(0, wy, 0, wy + wh);
  bg.addColorStop(0, '#5a6a68');
  bg.addColorStop(1, '#364446');
  ctx.fillStyle = bg;
  ctx.fillRect(wx, wy, ww, wh);

  // 傍晚售票室透出温暖鹅黄灯光
  ectx.fillStyle = '#ffd982';
  ectx.fillRect(wx + 2, wy + 2, ww - 4, wh - 4);

  // 窗内隐约可见的售票员阿姨剪影
  ctx.fillStyle = '#222b2d';
  ctx.beginPath();
  ctx.arc(W * 0.5, wy + 64, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(W * 0.5, wy + 132, 42, 46, 0, Math.PI, 0);
  ctx.fill();

  // 老式玻璃上半格与中间横木框
  ctx.strokeStyle = '#d7dfd6';
  ctx.lineWidth = 4;
  ctx.strokeRect(wx, wy, ww, wh);

  // 经典复古深绿铁护栏竖条
  ctx.strokeStyle = '#2f5c49';
  ctx.lineWidth = 4;
  for (let i = 1; i <= 5; i++) {
    const bx = wx + (ww * i) / 6;
    ctx.beginPath();
    ctx.moveTo(bx, wy);
    ctx.lineTo(bx, wy + wh - 42);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(wx, wy + wh - 42);
  ctx.lineTo(wx + ww, wy + wh - 42);
  ctx.stroke();

  // 底部经典「半圆形递票口」小弧洞
  ctx.fillStyle = '#1b2224';
  ctx.beginPath();
  ctx.arc(W * 0.5, wy + wh, 28, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = '#efe7d6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(W * 0.5, wy + wh, 28, Math.PI, 0);
  ctx.stroke();

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const emissiveMap = new THREE.CanvasTexture(ec);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  const res = { map, emissiveMap };
  facadeCache.set(key, res);
  return res;
}

/**
 * 校门柱经典竖排学校门牌贴图（高清白底 + 双细边框 + 四角铆钉 + 竖排校名）
 */
export function createVerticalPlaqueTexture(text = '呼和浩特机床附件厂子弟学校', bg = '#faf6ec', fg = '#1e2226') {
  const key = `vplaque|${text}|${bg}|${fg}`;
  if (signCache.has(key)) return signCache.get(key);

  const W = 128;
  const H = 560;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');

  // 白漆木/搪瓷校牌底面
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 经典红黑细双框
  ctx.strokeStyle = '#9c2c22';
  ctx.lineWidth = 6;
  ctx.strokeRect(5, 5, W - 10, H - 10);
  ctx.strokeStyle = '#d4c8b4';
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, W - 24, H - 24);

  // 上下挂孔小铆钉
  ctx.fillStyle = '#756f66';
  [22, H - 22].forEach((ry) => {
    ctx.beginPath();
    ctx.arc(W / 2, ry, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // 竖排校名大字（逐字居中排版，清晰锐利）
  const chars = Array.from(text);
  const padTop = 36;
  const padBot = 36;
  const availH = H - padTop - padBot;
  const step = availH / Math.max(1, chars.length);
  const fontSize = Math.min(44, Math.floor(step * 0.86));

  ctx.fillStyle = fg;
  ctx.font = `bold ${fontSize}px "KaiTi", "STKaiti", "SimHei", "Microsoft YaHei", serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  chars.forEach((ch, idx) => {
    ctx.fillText(ch, W / 2, padTop + step * (idx + 0.5));
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  signCache.set(key, tex);
  return tex;
}
