import * as THREE from '../vendor/three.module.js';
import { getFacadeTextures, getExactPrimarySchoolTextures, getAuditoriumTextures, getRedBrickTowerTexture, getOldShopTextures, getGuardHouseTextures, createSignTexture, createBillboardTexture, createShaolinPosterTexture, createTicketWindowTexture, createVerticalPlaqueTexture } from './textures.js';

const outlineMat = new THREE.LineBasicMaterial({
  color: 0x36302a,
  transparent: true,
  opacity: 0.34
});

// 居民区平房小院共享材质（全院 ~150 栋平房复用，保持高帧率丝滑流畅）
const YARD_WALL_MAT = new THREE.MeshLambertMaterial({ color: 0xb66c54 }); // 1.8m 红砖小院围墙
const YARD_CAP_MAT = new THREE.MeshLambertMaterial({ color: 0xcfc6b6 });  // 墙顶水泥压檐与门眉
const YARD_DOOR_MAT = new THREE.MeshLambertMaterial({ color: 0x3a6450 }); // 复古深绿双开小院门
const YARD_FLOOR_MAT = new THREE.MeshLambertMaterial({ color: 0xd9d0be }); // 院内整洁砖坪

/**
 * 将多个轴对齐长方体合并为单一 BufferGeometry，大幅降低 Draw Call
 * boxes: Array<{ x, y, z, w, h, d }>
 */
function mergeBoxes(boxes) {
  const count = boxes.length;
  const positions = new Float32Array(count * 24 * 3);
  const normals = new Float32Array(count * 24 * 3);
  const indices = new Uint32Array(count * 36);

  const faceDefs = [
    // +X
    { n: [1, 0, 0], c: [[0.5, -0.5, 0.5], [0.5, -0.5, -0.5], [0.5, 0.5, -0.5], [0.5, 0.5, 0.5]] },
    // -X
    { n: [-1, 0, 0], c: [[-0.5, -0.5, -0.5], [-0.5, -0.5, 0.5], [-0.5, 0.5, 0.5], [-0.5, 0.5, -0.5]] },
    // +Y
    { n: [0, 1, 0], c: [[-0.5, 0.5, 0.5], [0.5, 0.5, 0.5], [0.5, 0.5, -0.5], [-0.5, 0.5, -0.5]] },
    // -Y
    { n: [0, -1, 0], c: [[-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [0.5, -0.5, 0.5], [-0.5, -0.5, 0.5]] },
    // +Z
    { n: [0, 0, 1], c: [[-0.5, -0.5, 0.5], [0.5, -0.5, 0.5], [0.5, 0.5, 0.5], [-0.5, 0.5, 0.5]] },
    // -Z
    { n: [0, 0, -1], c: [[0.5, -0.5, -0.5], [-0.5, -0.5, -0.5], [-0.5, 0.5, -0.5], [0.5, 0.5, -0.5]] }
  ];

  let vCursor = 0;
  let iCursor = 0;
  for (let b = 0; b < count; b++) {
    const { x, y, z, w, h, d } = boxes[b];
    for (let f = 0; f < 6; f++) {
      const fd = faceDefs[f];
      const baseV = vCursor;
      for (let k = 0; k < 4; k++) {
        const idx3 = vCursor * 3;
        positions[idx3] = x + fd.c[k][0] * w;
        positions[idx3 + 1] = y + fd.c[k][1] * h;
        positions[idx3 + 2] = z + fd.c[k][2] * d;
        normals[idx3] = fd.n[0];
        normals[idx3 + 1] = fd.n[1];
        normals[idx3 + 2] = fd.n[2];
        vCursor++;
      }
      indices[iCursor++] = baseV;
      indices[iCursor++] = baseV + 1;
      indices[iCursor++] = baseV + 2;
      indices[iCursor++] = baseV;
      indices[iCursor++] = baseV + 2;
      indices[iCursor++] = baseV + 3;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  return geo;
}

function addOutline(mesh) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, 28);
  const line = new THREE.LineSegments(edges, outlineMat);
  mesh.add(line);
  return line;
}

/**
 * 归一化坐标 (u, v) <-> 世界坐标 (x, z)
 */
export function uvToWorld(u, v, worldSize = 600) {
  return {
    x: (u - 0.5) * worldSize,
    z: (v - 0.5) * worldSize
  };
}

export function worldToUV(x, z, worldSize = 600) {
  return {
    u: x / worldSize + 0.5,
    v: z / worldSize + 0.5
  };
}

/**
 * 构建一栋参数化手绘卡通建筑
 */
export function buildBuilding(item, worldSize, envRefs) {
  const group = new THREE.Group();
  group.userData = { kind: 'building', id: item.id, item };

  const { x, z } = uvToWorld(item.u, item.v, worldSize);
  group.position.set(x, 0, z);
  group.rotation.y = item.rot || 0;

  const w = item.w;
  const d = item.d;
  const h = item.height || (item.floors * 3.1 + 1.2);
  const type = item.type || 'apt_grey';

  // 专属分支：厂门 / 校门传达室（支持一门两窗 & 一门一窗两种清爽红砖门卫房！）
  if (type === 'guard_house') {
    const layout = item.layout || 'one_door_two_windows';
    const isOneOne = layout === 'one_door_one_window';
    const gtex = getGuardHouseTextures(item.wallColor || '#c98468', layout);
    const matFront = new THREE.MeshLambertMaterial({
      map: gtex.frontMap,
      emissive: new THREE.Color(0xffc970),
      emissiveMap: gtex.frontEmissive,
      emissiveIntensity: 0
    });
    const matSide = new THREE.MeshLambertMaterial({ map: gtex.sideMap });
    const roofMat = new THREE.MeshLambertMaterial({ color: item.roofColor || '#8d5b49' });
    const stoneMat = new THREE.MeshLambertMaterial({ color: 0xe6dfd0 });
    envRefs.litMaterials.push(matFront);

    // 1) 主体（+Z 正面：一门两窗 或 一门一窗；其余三面整洁红砖墙）
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      [matSide, matSide, roofMat, matSide, matFront, matSide]
    );
    body.position.y = h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    addOutline(body);
    group.add(body);

    // 2) 简洁平顶压檐与门上小雨棚（一门一窗时小雨棚与台阶精准对准左侧小门！）
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.42, d + 0.5), roofMat);
    cap.position.y = h + 0.21;
    cap.castShadow = true;
    addOutline(cap);
    group.add(cap);

    const doorOffsetX = isOneOne ? -w * 0.24 : 0;
    const canopyW = isOneOne ? Math.min(1.65, w * 0.42) : Math.min(2.6, w * 0.36);
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(canopyW, 0.16, 0.95), stoneMat);
    canopy.position.set(doorOffsetX, Math.min(2.65, h * 0.76), d / 2 + 0.47);
    canopy.castShadow = true;
    addOutline(canopy);
    group.add(canopy);

    // 门前一步石台阶
    const step = new THREE.Mesh(new THREE.BoxGeometry(canopyW - 0.1, 0.22, 0.8), stoneMat);
    step.position.set(doorOffsetX, 0.11, d / 2 + 0.4);
    step.receiveShadow = true;
    group.add(step);

    // 精致小门牌（「传达室」挂在门檐上方，比例协调不突兀）
    if (item.signText) {
      const signTex = createSignTexture(item.signText, '#355c4a', '#faf3e1');
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(Math.min(2.8, w * 0.68), 0.56),
        new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })
      );
      sign.position.set(0, h + 0.18, d / 2 + 0.3);
      group.add(sign);
    }

    // 冬雪屋顶覆盖
    const snowCap = new THREE.Mesh(
      new THREE.BoxGeometry(w - 0.2, 0.24, d - 0.2),
      new THREE.MeshLambertMaterial({ color: 0xf4f7fb })
    );
    snowCap.position.y = h + 0.46;
    snowCap.visible = false;
    group.add(snowCap);
    envRefs.snowMeshes.push(snowCap);

    return group;
  }

  // 专属分支：大院单层高挑「职工商店」（比普通平房高一倍，只有一层，长宽与普通平房完全一致！）
  if (type === 'old_shop') {
    const stex = getOldShopTextures(item.wallColor || '#c9866b');
    const matFront = new THREE.MeshLambertMaterial({
      map: stex.map,
      emissive: new THREE.Color(0xffc066),
      emissiveMap: stex.emissiveMap,
      emissiveIntensity: 0
    });
    const wallPlain = new THREE.MeshLambertMaterial({ color: item.wallColor || '#c9866b' });
    const roofMat = new THREE.MeshLambertMaterial({ color: item.roofColor || '#8d5b49' });
    const trimMat = new THREE.MeshLambertMaterial({ color: '#e6ded0' });
    envRefs.litMaterials.push(matFront);

    // 1) 单层高挑主体（高度为普通平房 3.5m 的两倍 = 7.0m，长宽严格等于原平房）
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      [wallPlain, wallPlain, roofMat, wallPlain, matFront, wallPlain]
    );
    body.position.y = h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    addOutline(body);
    group.add(body);

    // 2) 沿街高门脸女儿墙（朝南略高出屋檐，老国营商店经典外观！）
    const parapetFront = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.9, 0.45), trimMat);
    parapetFront.position.set(0, h + 0.45, d / 2 - 0.15);
    addOutline(parapetFront);
    group.add(parapetFront);

    // 3) 温和双坡瓦顶（与周围老红砖平房屋顶风格呼应，但整体高出一倍气派十足）
    const ridgeH = Math.min(2.0, d * 0.26);
    const shape = new THREE.Shape();
    shape.moveTo(-d / 2 - 0.3, 0);
    shape.lineTo(0, ridgeH);
    shape.lineTo(d / 2 + 0.3, 0);
    shape.closePath();
    const extrude = new THREE.ExtrudeGeometry(shape, { depth: w + 0.5, bevelEnabled: false });
    extrude.translate(0, 0, -(w + 0.5) / 2);
    extrude.rotateY(Math.PI / 2);
    const roof = new THREE.Mesh(extrude, roofMat);
    roof.position.y = h;
    roof.castShadow = true;
    addOutline(roof);
    group.add(roof);

    // 4) 沿街小遮阳雨棚 + 商店迎客两级台阶（取消院墙，直接临街开门迎客！）
    const awning = new THREE.Mesh(
      new THREE.BoxGeometry(w - 1.2, 0.22, 1.5),
      new THREE.MeshLambertMaterial({ color: '#b44332' })
    );
    awning.position.set(0, 3.65, d / 2 + 0.72);
    awning.rotation.x = 0.16;
    awning.castShadow = true;
    group.add(awning);

    const step = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.6, 0.4, 1.4),
      new THREE.MeshLambertMaterial({ color: '#d4ccbc' })
    );
    step.position.set(0, 0.2, d / 2 + 0.7);
    step.receiveShadow = true;
    group.add(step);

    // 冬雪屋顶覆盖
    const snowRoof = roof.clone();
    snowRoof.material = new THREE.MeshLambertMaterial({ color: 0xf4f7fb });
    snowRoof.position.y = h + 0.14;
    snowRoof.visible = false;
    group.add(snowRoof);
    envRefs.snowMeshes.push(snowRoof);

    return group;
  }

  // 专属分支：红砖红顶老国营职工大礼堂（大跨红瓦坡顶 + 四柱门廊台阶 + 三角山花 + 红五角星！）
  if (type === 'auditorium') {
    const atex = getAuditoriumTextures(item.wallColor || '#a6493b');
    const brickMat = new THREE.MeshLambertMaterial({ color: item.wallColor || '#a6493b' });
    const roofRedMat = new THREE.MeshLambertMaterial({ color: item.roofColor || '#c54330' });
    const stoneMat = new THREE.MeshLambertMaterial({ color: '#ece4d2' });
    const starRedMat = new THREE.MeshLambertMaterial({
      color: '#de2a1e',
      emissive: '#ff5238',
      emissiveIntensity: 0.25
    });

    const matSide = new THREE.MeshLambertMaterial({
      map: atex.sideMap,
      emissive: new THREE.Color(0xffbd66),
      emissiveMap: atex.sideEmissive,
      emissiveIntensity: 0
    });
    const matFront = new THREE.MeshLambertMaterial({
      map: atex.frontMap,
      emissive: new THREE.Color(0xffbd66),
      emissiveMap: atex.frontEmissive,
      emissiveIntensity: 0
    });
    envRefs.litMaterials.push(matSide, matFront);

    // 1) 主礼堂红砖大厅（高挑大方，长轴沿南北或东西，正面朝南 +Z）
    const hallBody = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      [matSide, matSide, roofRedMat, brickMat, matFront, matSide]
    );
    hallBody.position.set(0, h / 2, 0);
    hallBody.castShadow = true;
    hallBody.receiveShadow = true;
    addOutline(hallBody);
    group.add(hallBody);

    // 2) 大跨度双坡红瓦人字屋顶（屋脊贯通东西，坡面向南北舒展，超级气派！）
    const ridgeH = Math.min(5.6, Math.max(3.6, d * 0.24));
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-d / 2 - 1.0, 0);
    roofShape.lineTo(0, ridgeH);
    roofShape.lineTo(d / 2 + 1.0, 0);
    roofShape.closePath();

    const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: w + 1.6, bevelEnabled: false });
    roofGeo.translate(0, 0, -(w + 1.6) / 2);
    roofGeo.rotateY(Math.PI / 2);

    const roofMesh = new THREE.Mesh(roofGeo, roofRedMat);
    roofMesh.position.y = h;
    roofMesh.castShadow = true;
    roofMesh.receiveShadow = true;
    addOutline(roofMesh);
    group.add(roofMesh);

    // 屋顶脊线饰条
    const ridgeBeam = new THREE.Mesh(new THREE.BoxGeometry(w + 1.8, 0.45, 0.65), stoneMat);
    ridgeBeam.position.set(0, h + ridgeH + 0.1, 0);
    group.add(ridgeBeam);

    // 3) 正面经典四柱门廊 + 三级宽阔台阶 + 复古三角山花门楼（朝 +Z 方向）
    const porchW = Math.min(w * 0.62, 19);
    const porchD = 4.6;
    const porchH = h * 0.84;

    // 门前三级庄重台阶
    for (let s = 0; s < 3; s++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(porchW + 2.6 - s * 0.7, 0.35, porchD + 2.2 - s * 0.65),
        stoneMat
      );
      step.position.set(0, 0.175 + s * 0.34, d / 2 + porchD / 2 + 0.3 - s * 0.15);
      step.receiveShadow = true;
      group.add(step);
    }

    // 四根高大方形廊柱（米白水刷石柱身 + 红砖柱基）
    const colOffsets = [-0.42, -0.16, 0.16, 0.42];
    colOffsets.forEach((ratio) => {
      const cx = porchW * ratio;
      const colMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, porchH - 1.0, 0.95), stoneMat);
      colMesh.position.set(cx, (porchH - 1.0) / 2 + 0.9, d / 2 + porchD - 0.5);
      colMesh.castShadow = true;
      addOutline(colMesh);
      group.add(colMesh);
    });

    // 门廊大横额檐口
    const porchBeam = new THREE.Mesh(new THREE.BoxGeometry(porchW + 1.4, 1.45, porchD + 0.6), brickMat);
    porchBeam.position.set(0, porchH + 0.45, d / 2 + porchD / 2);
    porchBeam.castShadow = true;
    addOutline(porchBeam);
    group.add(porchBeam);

    // 门廊顶部大气三角山花 + 红瓦小坡顶
    const pedH = 3.2;
    const pedShape = new THREE.Shape();
    pedShape.moveTo(-porchW / 2 - 0.9, 0);
    pedShape.lineTo(0, pedH);
    pedShape.lineTo(porchW / 2 + 0.9, 0);
    pedShape.closePath();

    const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: porchD + 0.8, bevelEnabled: false });
    pedGeo.translate(0, 0, -(porchD + 0.8) / 2);
    const pedMesh = new THREE.Mesh(pedGeo, roofRedMat);
    pedMesh.position.set(0, porchH + 1.15, d / 2 + porchD / 2);
    pedMesh.castShadow = true;
    addOutline(pedMesh);
    group.add(pedMesh);

    // 三角山花正中醒目的经典红五角星（圆盘衬底 + 五角星立体造型）
    const starShape = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? 1.15 : 0.48;
      const px = Math.cos(ang) * rad;
      const py = -Math.sin(ang) * rad;
      if (i === 0) starShape.moveTo(px, py);
      else starShape.lineTo(px, py);
    }
    starShape.closePath();
    const starMesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(starShape, { depth: 0.25, bevelEnabled: false }),
      starRedMat
    );
    starMesh.position.set(0, porchH + 2.45, d / 2 + porchD + 0.42);
    group.add(starMesh);

    // 门额复古红底金字大招牌（「职工大礼堂」）
    const signLabel = item.signText || '职工大礼堂';
    const signTex = createSignTexture(signLabel, '#a82b1e', '#ffefbf');
    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(Math.min(porchW - 0.8, 14), 1.35),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    signBoard.position.set(0, porchH + 0.45, d / 2 + porchD + 0.34);
    group.add(signBoard);

    // 4) 礼堂门口两侧红砖墙：大幅复古电影海报橱窗《少林寺》！
    const sideWallSpan = (w - porchW) / 2;
    const posterW = Math.min(7.2, Math.max(4.6, sideWallSpan * 0.72));
    const posterH = posterW * (272 / 384);
    const frameWoodMat = new THREE.MeshLambertMaterial({ color: 0x5c261c });
    const posterEaveMat = new THREE.MeshLambertMaterial({ color: 0x3b4846 });

    [
      { x: -(porchW / 2 + sideWallSpan / 2), variant: 'main' },
      { x: +(porchW / 2 + sideWallSpan / 2), variant: 'schedule' }
    ].forEach(({ x: px, variant }) => {
      const pg = new THREE.Group();
      pg.position.set(px, 3.85, d / 2 + 0.14);

      // 立体深红木宣传橱窗外框
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(posterW + 0.55, posterH + 0.55, 0.24),
        frameWoodMat
      );
      frame.castShadow = true;
      addOutline(frame);
      pg.add(frame);

      // 《少林寺》高清手绘复古海报画面（傍晚模式橱窗微亮）
      const pTex = createShaolinPosterTexture(variant);
      const pMat = new THREE.MeshLambertMaterial({
        map: pTex,
        emissive: new THREE.Color(0xffdfa0),
        emissiveMap: pTex,
        emissiveIntensity: 0
      });
      envRefs.litMaterials.push(pMat);
      const art = new THREE.Mesh(new THREE.PlaneGeometry(posterW, posterH), pMat);
      art.position.z = 0.14;
      pg.add(art);

      // 橱窗顶小防雨遮阳灯檐
      const eave = new THREE.Mesh(
        new THREE.BoxGeometry(posterW + 0.9, 0.16, 0.72),
        posterEaveMat
      );
      eave.position.set(0, posterH / 2 + 0.34, 0.3);
      eave.rotation.x = 0.16;
      eave.castShadow = true;
      pg.add(eave);

      group.add(pg);
    });

    // 5) 礼堂东面（+X 外墙偏南侧）：复古立体「售票处」窗口 + 小雨棚 + 递票窗台 + 绿铁管排队护栏！
    const twGroup = new THREE.Group();
    twGroup.position.set(w / 2, 0, Math.min(d * 0.22, 3.6));
    twGroup.rotation.y = Math.PI / 2; // 朝向正东 (+X)

    const twTex = createTicketWindowTexture();
    const twMat = new THREE.MeshLambertMaterial({
      map: twTex.map,
      emissive: new THREE.Color(0xffcf70),
      emissiveMap: twTex.emissiveMap,
      emissiveIntensity: 0
    });
    envRefs.litMaterials.push(twMat);

    // 立体微凸水刷石窗套 + 复古铁护栏半圆递票口窗口
    const twFrame = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.55, 0.28), stoneMat);
    twFrame.position.set(0, 2.35, 0.12);
    twFrame.castShadow = true;
    addOutline(twFrame);
    const twFace = new THREE.Mesh(new THREE.PlaneGeometry(3.25, 2.2), twMat);
    twFace.position.set(0, 2.35, 0.28);
    twGroup.add(twFrame, twFace);

    // 窗下水泥递票台面 + 窗下红砖抹灰台座
    const counter = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.22, 0.72), stoneMat);
    counter.position.set(0, 1.15, 0.38);
    counter.castShadow = true;
    addOutline(counter);
    const apron = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.05, 0.32), new THREE.MeshLambertMaterial({ color: 0xbcb3a2 }));
    apron.position.set(0, 0.525, 0.16);
    twGroup.add(counter, apron);

    // 售票处上方红底白字招牌 + 斜坡小红铁皮遮雨棚
    const ticketSignTex = createSignTexture('售票处 · 少林寺', '#b82e20', '#fff5d8');
    const ticketSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 0.78),
      new THREE.MeshBasicMaterial({ map: ticketSignTex, side: THREE.DoubleSide })
    );
    ticketSign.position.set(0, 4.18, 0.24);
    twGroup.add(ticketSign);

    const twCanopy = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.18, 1.85), roofRedMat);
    twCanopy.position.set(0, 3.72, 0.96);
    twCanopy.rotation.x = 0.18;
    twCanopy.castShadow = true;
    addOutline(twCanopy);
    twGroup.add(twCanopy);

    // 窗前水泥小踏台 + 东侧复古深绿铁管排队护栏（引导观众自南向北井然排队买票）
    const pad = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.14, 2.7), new THREE.MeshLambertMaterial({ color: 0xd4cdbf }));
    pad.position.set(-2.6, 0.07, 1.35);
    pad.receiveShadow = true;
    twGroup.add(pad);

    const railMat = new THREE.MeshLambertMaterial({ color: 0x35614c });
    const railLen = 8.4;
    const railXStart = -7.2;
    const railBarTop = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, railLen, 6), railMat);
    railBarTop.rotation.z = Math.PI / 2;
    railBarTop.position.set(railXStart + railLen / 2, 1.02, 2.38);
    const railBarMid = railBarTop.clone();
    railBarMid.position.y = 0.56;
    twGroup.add(railBarTop, railBarMid);
    for (let i = 0; i <= 4; i++) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.08, 6), railMat);
      post.position.set(railXStart + (railLen * i) / 4, 0.54, 2.38);
      post.castShadow = true;
      twGroup.add(post);
    }

    group.add(twGroup);

    // 冬雪屋顶覆盖
    const snowRoof = roofMesh.clone();
    snowRoof.material = new THREE.MeshLambertMaterial({ color: 0xf5f8fc });
    snowRoof.scale.set(0.99, 1.03, 0.99);
    snowRoof.position.y = h + 0.2;
    snowRoof.visible = false;
    group.add(snowRoof);
    envRefs.snowMeshes.push(snowRoof);

    // 街角记忆画框（放在礼堂前东侧空地，不挡主入口）
    if (item.memory && item.memory.showBillboard) {
      const bb = buildPhotoBillboard(item);
      bb.position.set(w * 0.45, 0, d / 2 + 6.5);
      group.add(bb);
      envRefs.billboards.push(bb);
    }

    return group;
  }

  // 专属分支：呼和浩特机床附件厂子弟小学（严格按 2009 实拍红砖 2 层、浅 U 型双翼、精确 16 窗建模！）
  if (type === 'school') {
    const stex = getExactPrimarySchoolTextures(item.wallColor || '#a54f40');
    const brickPlain = new THREE.MeshLambertMaterial({ color: item.wallColor || '#a54f40' });
    const trimRed = new THREE.MeshLambertMaterial({ color: '#8f2d25' });
    const roofFlatMat = new THREE.MeshLambertMaterial({ color: '#8d8881' });

    const matMainFront = new THREE.MeshLambertMaterial({
      map: stex.mainFront,
      emissive: new THREE.Color(0xffb85c),
      emissiveMap: stex.mainEmissive,
      emissiveIntensity: 0
    });
    const matMainBack = new THREE.MeshLambertMaterial({ map: stex.mainBack });
    const matWingFront = new THREE.MeshLambertMaterial({
      map: stex.wingFront,
      emissive: new THREE.Color(0xffb85c),
      emissiveMap: stex.wingFrontEmissive,
      emissiveIntensity: 0
    });
    const matWingWest = new THREE.MeshLambertMaterial({
      map: stex.wingWest,
      emissive: new THREE.Color(0xffb85c),
      emissiveMap: stex.wingWestEmissive,
      emissiveIntensity: 0
    });
    envRefs.litMaterials.push(matMainFront, matWingFront, matWingWest);

    // 浅 U 型结构：中间主楼（占总宽 74%）+ 左右两端各向前（+Z 朝操场）凸出的小翼楼
    const wingW = Math.max(6.5, w * 0.13);
    const mainW = w - wingW * 2;
    const wingExtraD = 3.2; // 左右翼朝操场凸出 3.2 米（完全复刻 school_main.jpg！）
    const wingD = d + wingExtraD;

    // 1) 中间两层主楼
    const mainBody = new THREE.Mesh(
      new THREE.BoxGeometry(mainW, h, d),
      [brickPlain, brickPlain, roofFlatMat, brickPlain, matMainFront, matMainBack]
    );
    mainBody.position.set(0, h / 2, 0);
    mainBody.castShadow = true;
    mainBody.receiveShadow = true;
    addOutline(mainBody);
    group.add(mainBody);

    // 暗红色挑檐（只做屋顶四周一圈挑檐，中间露出真实浅灰水泥平顶！）
    const mainTrim = new THREE.Mesh(new THREE.BoxGeometry(mainW + 0.8, 0.48, d + 0.9), trimRed);
    mainTrim.position.set(0, h + 0.24, 0.05);
    addOutline(mainTrim);
    group.add(mainTrim);
    const mainSlab = new THREE.Mesh(new THREE.BoxGeometry(mainW - 0.6, 0.16, d - 0.6), roofFlatMat);
    mainSlab.position.set(0, h + 0.45, 0.05);
    group.add(mainSlab);

    // 2) 左翼凸出楼（西端，朝西面带「坚持以人为本 构建和谐校园」标语！）
    const leftWing = new THREE.Mesh(
      new THREE.BoxGeometry(wingW, h + 0.35, wingD),
      [brickPlain, matWingWest, roofFlatMat, brickPlain, matWingFront, brickPlain]
    );
    leftWing.position.set(-mainW / 2 - wingW / 2, (h + 0.35) / 2, wingExtraD / 2);
    leftWing.castShadow = true;
    leftWing.receiveShadow = true;
    addOutline(leftWing);
    group.add(leftWing);

    const leftTrim = new THREE.Mesh(new THREE.BoxGeometry(wingW + 0.7, 0.48, wingD + 0.9), trimRed);
    leftTrim.position.set(leftWing.position.x, h + 0.59, wingExtraD / 2);
    addOutline(leftTrim);
    group.add(leftTrim);
    const leftSlab = new THREE.Mesh(new THREE.BoxGeometry(wingW - 0.6, 0.16, wingD - 0.6), roofFlatMat);
    leftSlab.position.set(leftWing.position.x, h + 0.80, wingExtraD / 2);
    group.add(leftSlab);

    // 3) 右翼凸出楼（东端，朝东面对称应用同款带贯穿侧门的红砖立面！）
    const rightWing = new THREE.Mesh(
      new THREE.BoxGeometry(wingW, h + 0.35, wingD),
      [matWingWest, brickPlain, roofFlatMat, brickPlain, matWingFront, brickPlain]
    );
    rightWing.position.set(mainW / 2 + wingW / 2, (h + 0.35) / 2, wingExtraD / 2);
    rightWing.castShadow = true;
    rightWing.receiveShadow = true;
    addOutline(rightWing);
    group.add(rightWing);

    const rightTrim = new THREE.Mesh(new THREE.BoxGeometry(wingW + 0.7, 0.48, wingD + 0.9), trimRed);
    rightTrim.position.set(rightWing.position.x, h + 0.59, wingExtraD / 2);
    addOutline(rightTrim);
    group.add(rightTrim);
    const rightSlab = new THREE.Mesh(new THREE.BoxGeometry(wingW - 0.6, 0.16, wingD - 0.6), roofFlatMat);
    rightSlab.position.set(rightWing.position.x, h + 0.80, wingExtraD / 2);
    group.add(rightSlab);

    // 3.5) 教学楼贯穿东西走廊的西侧门（-X）与东侧门（+X）立体小雨棚与两级迎客台阶！
    const sideStepMat = new THREE.MeshLambertMaterial({ color: 0xd8d0c0 });
    [-1, 1].forEach((sideSign) => {
      const sg = new THREE.Group();
      sg.position.set(sideSign * (w / 2), 0, wingExtraD / 2);
      sg.rotation.y = sideSign > 0 ? Math.PI / 2 : -Math.PI / 2;

      // 暗红挑檐小门雨棚（与正面主入口雨棚同风格）
      const sCanopy = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.24, 1.35), trimRed);
      sCanopy.position.set(0, 3.45, 0.66);
      sCanopy.castShadow = true;
      addOutline(sCanopy);
      sg.add(sCanopy);

      // 门前两级迎客石台阶
      const st1 = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.20, 1.45), sideStepMat);
      st1.position.set(0, 0.10, 0.72);
      st1.receiveShadow = true;
      const st2 = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.18, 0.95), sideStepMat);
      st2.position.set(0, 0.28, 0.48);
      st2.receiveShadow = true;
      sg.add(st1, st2);

      group.add(sg);
    });

    // 4) 一层正中入口小平雨棚 + 楼前红砖长条台基 & 居中主席台（严格照 school_main.jpg！）
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.35, 2.0), trimRed);
    canopy.position.set(0, 3.8, d / 2 + 1.0);
    canopy.castShadow = true;
    group.add(canopy);

    const baseStep = new THREE.Mesh(
      new THREE.BoxGeometry(w + 1.6, 0.65, 3.2),
      new THREE.MeshLambertMaterial({ color: 0xa04a3d })
    );
    baseStep.position.set(0, 0.32, d / 2 + 1.6);
    baseStep.receiveShadow = true;
    group.add(baseStep);

    // 门前居中红砖包边领操主席台
    const stage = new THREE.Mesh(
      new THREE.BoxGeometry(11.5, 0.9, 3.6),
      new THREE.MeshLambertMaterial({ color: 0x913c31 })
    );
    stage.position.set(1.5, 0.45, d / 2 + 3.4);
    stage.receiveShadow = true;
    addOutline(stage);
    group.add(stage);

    // 5) 屋顶正中一对经典校园高音大喇叭（school_main.jpg 屋顶清晰可见！）
    const spkMat = new THREE.MeshLambertMaterial({ color: 0xcbd0d2 });
    const spkPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.3, 6), new THREE.MeshLambertMaterial({ color: 0x555a5e }));
    spkPole.position.set(0, h + 1.15, d / 2 - 0.8);
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.95, 8), spkMat);
    hornL.position.set(-0.42, h + 1.65, d / 2 - 0.5);
    hornL.rotation.z = Math.PI / 2.6;
    const hornR = hornL.clone();
    hornR.position.x = 0.42;
    hornR.rotation.z = -Math.PI / 2.6;
    group.add(spkPole, hornL, hornR);

    // 屋顶冬雪层
    const snowMat = new THREE.MeshLambertMaterial({ color: 0xf6f8fb });
    const sMain = new THREE.Mesh(new THREE.BoxGeometry(mainW - 0.4, 0.3, d - 0.4), snowMat);
    sMain.position.set(0, h + 0.68, 0);
    sMain.visible = false;
    const sLeft = new THREE.Mesh(new THREE.BoxGeometry(wingW - 0.4, 0.3, wingD - 0.4), snowMat);
    sLeft.position.set(leftWing.position.x, h + 1.0, wingExtraD / 2);
    sLeft.visible = false;
    const sRight = sLeft.clone();
    sRight.position.x = rightWing.position.x;
    group.add(sMain, sLeft, sRight);
    envRefs.snowMeshes.push(sMain, sLeft, sRight);

    // 街角实景老照片画框（放到西翼外侧校门口旁，完全不遮挡正面 16 扇窗与校训）
    if (item.memory && item.memory.showBillboard) {
      const bb = buildPhotoBillboard(item);
      bb.position.set(-w * 0.58, 0, d / 2 + 6.5);
      group.add(bb);
      envRefs.billboards.push(bb);
    }

    return group;
  }

  const isBungalow = type === 'bungalow';
  // 居民长排平房统一按 8 户人家划分（门窗重复数与 8 户小院隔墙、8 扇院门严格 1:1 对位！）
  const bungalowUnitCount = isBungalow
    ? (w >= 30 ? 8 : (w >= 18 ? 4 : (w >= 10 ? 2 : 1)))
    : 1;

  let matFront = null;
  let matBack = null;
  let matShort = null;
  const matPlain = new THREE.MeshLambertMaterial({ color: item.wallColor || '#dfd5c3' });
  const roofMat = new THREE.MeshLambertMaterial({ color: item.roofColor || '#7d8f8e' });

  if (isBungalow) {
    const frontTex = getFacadeTextures('bungalow_unit_front', item.wallColor, 1);
    const backTex = getFacadeTextures('bungalow_unit_back', item.wallColor, 1);
    const plainTex = getFacadeTextures('bungalow_plain', item.wallColor, 1);

    const mapF = frontTex.map.clone();
    mapF.needsUpdate = true;
    mapF.repeat.set(bungalowUnitCount, 1);
    const emF = frontTex.emissiveMap.clone();
    emF.needsUpdate = true;
    emF.repeat.set(bungalowUnitCount, 1);

    const mapB = backTex.map.clone();
    mapB.needsUpdate = true;
    mapB.repeat.set(bungalowUnitCount, 1);
    const emB = backTex.emissiveMap.clone();
    emB.needsUpdate = true;
    emB.repeat.set(bungalowUnitCount, 1);

    matFront = new THREE.MeshLambertMaterial({
      map: mapF,
      emissive: new THREE.Color(0xffb85c),
      emissiveMap: emF,
      emissiveIntensity: 0
    });
    matBack = new THREE.MeshLambertMaterial({
      map: mapB,
      emissive: new THREE.Color(0xffb85c),
      emissiveMap: emB,
      emissiveIntensity: 0
    });
    // 东西两头山墙：完全无门无窗的实心红砖墙
    matShort = new THREE.MeshLambertMaterial({ map: plainTex.map });
    envRefs.litMaterials.push(matFront, matBack);
  } else {
    const { map, emissiveMap } = getFacadeTextures(type, item.wallColor, item.floors || 1);

    // 按建筑长度动态重复贴图，避免拉长变形
    const mapLong = map.clone();
    mapLong.needsUpdate = true;
    mapLong.repeat.set(Math.max(1, Math.round(w / 14)), 1);

    const emLong = emissiveMap.clone();
    emLong.needsUpdate = true;
    emLong.repeat.set(Math.max(1, Math.round(w / 14)), 1);

    const mapShort = map.clone();
    mapShort.needsUpdate = true;
    mapShort.repeat.set(Math.max(1, Math.round(d / 14)), 1);

    const emShort = emissiveMap.clone();
    emShort.needsUpdate = true;
    emShort.repeat.set(Math.max(1, Math.round(d / 14)), 1);

    matFront = new THREE.MeshLambertMaterial({
      map: mapLong,
      emissive: new THREE.Color(0xffb85c),
      emissiveMap: emLong,
      emissiveIntensity: 0
    });
    matBack = matFront;
    matShort = new THREE.MeshLambertMaterial({
      map: mapShort,
      emissive: new THREE.Color(0xffb85c),
      emissiveMap: emShort,
      emissiveIntensity: 0
    });
    envRefs.litMaterials.push(matFront, matShort);
  }

  // 主体盒体（BoxGeometry 面序：+X东, -X西, +Y顶, -Y底, +Z南正面, -Z北背面）
  const bodyGeo = new THREE.BoxGeometry(w, h, d);
  const bodyMesh = new THREE.Mesh(bodyGeo, [
    matShort, matShort, roofMat, matPlain, matFront, matBack
  ]);
  bodyMesh.position.y = h / 2;
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  addOutline(bodyMesh);
  group.add(bodyMesh);

  // 屋顶积雪层（冬日初雪模式自动显形）
  const addSnowCap = (geo, posY, rotX = 0) => {
    const snowMat = new THREE.MeshLambertMaterial({ color: 0xf6f8fb });
    const snow = new THREE.Mesh(geo, snowMat);
    snow.position.y = posY;
    snow.rotation.x = rotX;
    snow.visible = false;
    group.add(snow);
    envRefs.snowMeshes.push(snow);
    return snow;
  };

  if (type === 'apt_red') {
    // 双坡人字红瓦屋顶（极高辨识度！）
    const ridgeH = Math.min(4.2, d * 0.24);
    const shape = new THREE.Shape();
    shape.moveTo(-d / 2 - 0.6, 0);
    shape.lineTo(0, ridgeH);
    shape.lineTo(d / 2 + 0.6, 0);
    shape.closePath();

    const extrude = new THREE.ExtrudeGeometry(shape, { depth: w + 1.0, bevelEnabled: false });
    extrude.translate(0, 0, -(w + 1.0) / 2);
    extrude.rotateY(Math.PI / 2);

    const roof = new THREE.Mesh(extrude, roofMat);
    roof.position.y = h;
    roof.castShadow = true;
    roof.receiveShadow = true;
    addOutline(roof);
    group.add(roof);

    // 屋顶薄雪层
    const snowRoof = roof.clone();
    snowRoof.material = new THREE.MeshLambertMaterial({ color: 0xf5f8fc });
    snowRoof.scale.set(0.99, 1.03, 0.99);
    snowRoof.position.y = h + 0.18;
    snowRoof.visible = false;
    group.add(snowRoof);
    envRefs.snowMeshes.push(snowRoof);
  } else if (type === 'school') {
    // 2009 实拍校正：2 层白墙平顶教学楼 + 浅灰女儿墙 + 红砖台基石阶 + 入口门廊
    const parapet = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.6, 0.95, d + 0.6),
      new THREE.MeshLambertMaterial({ color: 0xf2efe9 })
    );
    parapet.position.y = h + 0.48;
    addOutline(parapet);
    group.add(parapet);

    // 红砖台基台阶（朝南向操场）
    const steps = new THREE.Mesh(
      new THREE.BoxGeometry(w + 1.2, 0.9, 2.2),
      new THREE.MeshLambertMaterial({ color: 0x994a3f })
    );
    steps.position.set(0, 0.45, d / 2 + 1.1);
    group.add(steps);

    addSnowCap(new THREE.BoxGeometry(w - 0.4, 0.35, d - 0.4), h + 0.95);
  } else if (type === 'bungalow') {
    // 北方老平房：双坡瓦顶 + 砖砌小烟囱 + 矮院墙
    const ridgeH = Math.min(1.6, d * 0.22);
    const shape = new THREE.Shape();
    shape.moveTo(-d / 2 - 0.3, 0);
    shape.lineTo(0, ridgeH);
    shape.lineTo(d / 2 + 0.3, 0);
    shape.closePath();
    const extrude = new THREE.ExtrudeGeometry(shape, { depth: w + 0.5, bevelEnabled: false });
    extrude.translate(0, 0, -(w + 0.5) / 2);
    extrude.rotateY(Math.PI / 2);

    const roof = new THREE.Mesh(extrude, roofMat);
    roof.position.y = h;
    roof.castShadow = true;
    addOutline(roof);
    group.add(roof);

    // 小砖烟囱（8 户两户合用 1 座，共 4 座对称立于屋脊，超有北方老厂生活气息）
    const chimMat = new THREE.MeshLambertMaterial({ color: 0x8d5243 });
    const chimCount = bungalowUnitCount >= 8 ? 4 : Math.max(1, Math.round(bungalowUnitCount / 2));
    for (let i = 0; i < chimCount; i++) {
      const cx = -w / 2 + (w / chimCount) * (i + 0.5);
      const chim = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.45, 0.62), chimMat);
      chim.position.set(cx, h + ridgeH * 0.75, -d * 0.14);
      group.add(chim);
    }

    // 户户独门小院：1.8 米高红砖围墙（东西两端+户间隔墙+南围墙）+ 8 户每户深绿双开小院门 + 院内方砖地坪！
    // 院子南北宽度严格 1:1 等于平房宽度（yardD = d），户数与正立面 8 户门窗严格 1:1 对齐！
    if (d <= 8 && !(item.id && (item.id.startsWith('b_kinder_') || item.id.startsWith('bungalow_教工排房_')))) {
      const wallH = 1.8;
      const yardD = d;
      const wallT = 0.26;
      const zStart = d / 2;
      const zFront = d / 2 + yardD;
      const unitCount = bungalowUnitCount;
      const unitW = w / unitCount;

      const wallBoxes = [];
      const capBoxes = [];
      const doorBoxes = [];

      // 1) 南北向隔墙（两端外墙 + 每两户之间隔墙，8 户共 9 道，高 1.8m）
      for (let i = 0; i <= unitCount; i++) {
        const gx = -w / 2 + i * unitW;
        wallBoxes.push({ x: gx, y: wallH / 2, z: zStart + yardD / 2, w: wallT, h: wallH, d: yardD + wallT });
        capBoxes.push({ x: gx, y: wallH + 0.04, z: zStart + yardD / 2, w: wallT + 0.08, h: 0.08, d: yardD + wallT + 0.08 });
      }

      // 2) 每户南围墙（中间留真实豁口）+ 红砖小门垛 + 水泥门眉 + 复古深绿双开小院门
      const gateW = Math.min(1.65, unitW * 0.36);
      const gateH = 1.72;
      for (let i = 0; i < unitCount; i++) {
        const leftX = -w / 2 + i * unitW;
        const rightX = leftX + unitW;
        const midX = (leftX + rightX) / 2;
        const gL = midX - gateW / 2;
        const gR = midX + gateW / 2;

        // 门左侧南墙段
        const segLW = gL - leftX;
        if (segLW > 0.15) {
          wallBoxes.push({ x: (leftX + gL) / 2, y: wallH / 2, z: zFront, w: segLW, h: wallH, d: wallT });
          capBoxes.push({ x: (leftX + gL) / 2, y: wallH + 0.04, z: zFront, w: segLW + 0.06, h: 0.08, d: wallT + 0.08 });
        }
        // 门右侧南墙段
        const segRW = rightX - gR;
        if (segRW > 0.15) {
          wallBoxes.push({ x: (gR + rightX) / 2, y: wallH / 2, z: zFront, w: segRW, h: wallH, d: wallT });
          capBoxes.push({ x: (gR + rightX) / 2, y: wallH + 0.04, z: zFront, w: segRW + 0.06, h: 0.08, d: wallT + 0.08 });
        }

        // 门两侧略高的红砖小门垛 + 顶部水泥过梁门眉
        wallBoxes.push(
          { x: gL, y: (wallH + 0.14) / 2, z: zFront, w: 0.38, h: wallH + 0.14, d: 0.40 },
          { x: gR, y: (wallH + 0.14) / 2, z: zFront, w: 0.38, h: wallH + 0.14, d: 0.40 }
        );
        capBoxes.push({ x: midX, y: wallH + 0.16, z: zFront, w: gateW + 0.62, h: 0.14, d: 0.48 });

        // 实体复古深绿双开小院门（左右双叶，中间留细门缝清晰可见！）
        const leafW = (gateW - 0.12) / 2;
        doorBoxes.push(
          { x: midX - leafW / 2 - 0.03, y: gateH / 2, z: zFront, w: leafW, h: gateH, d: 0.12 },
          { x: midX + leafW / 2 + 0.03, y: gateH / 2, z: zFront, w: leafW, h: gateH, d: 0.12 }
        );
      }

      const yardWallMesh = new THREE.Mesh(mergeBoxes(wallBoxes), YARD_WALL_MAT);
      yardWallMesh.castShadow = true;
      yardWallMesh.receiveShadow = true;
      const yardCapMesh = new THREE.Mesh(mergeBoxes(capBoxes), YARD_CAP_MAT);
      yardCapMesh.receiveShadow = true;
      const yardDoorMesh = new THREE.Mesh(mergeBoxes(doorBoxes), YARD_DOOR_MAT);
      yardDoorMesh.castShadow = true;

      // 3) 小院内部整洁砖坪地面
      const yardFloor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, yardD), YARD_FLOOR_MAT);
      yardFloor.position.set(0, 0.04, zStart + yardD / 2);
      yardFloor.receiveShadow = true;

      group.add(yardFloor, yardWallMesh, yardCapMesh, yardDoorMesh);
    }

    const snowRoof = roof.clone();
    snowRoof.material = new THREE.MeshLambertMaterial({ color: 0xf4f7fb });
    snowRoof.position.y = h + 0.12;
    snowRoof.visible = false;
    group.add(snowRoof);
    envRefs.snowMeshes.push(snowRoof);
  } else if (type === 'sawtooth_factory') {
    // 标志性多跨锯齿形天窗工业大厂房！
    const bays = Math.max(2, Math.min(5, Math.round(d / 15)));
    const bayD = d / bays;
    const sawH = Math.min(4.2, bayD * 0.28);
    const glassMat = new THREE.MeshLambertMaterial({
      color: 0x7ea5b8,
      emissive: 0xffe09c,
      emissiveIntensity: 0
    });
    envRefs.litMaterials.push(glassMat);

    for (let i = 0; i < bays; i++) {
      const zCenter = -d / 2 + bayD * (i + 0.5);
      const shape = new THREE.Shape();
      shape.moveTo(-bayD / 2, 0);
      shape.lineTo(-bayD / 2 + bayD * 0.18, sawH);
      shape.lineTo(bayD / 2, 0);
      shape.closePath();

      const extrude = new THREE.ExtrudeGeometry(shape, { depth: w - 0.6, bevelEnabled: false });
      extrude.translate(0, 0, -(w - 0.6) / 2);
      extrude.rotateY(Math.PI / 2);

      const saw = new THREE.Mesh(extrude, roofMat);
      saw.position.set(0, h, zCenter);
      saw.castShadow = true;
      addOutline(saw);
      group.add(saw);

      // 北侧采光玻璃条
      const gStrip = new THREE.Mesh(new THREE.BoxGeometry(w - 2.4, sawH * 0.72, 0.25), glassMat);
      gStrip.position.set(0, h + sawH * 0.45, zCenter - bayD * 0.36);
      gStrip.rotation.x = -0.25;
      group.add(gStrip);

      const snowBay = saw.clone();
      snowBay.material = new THREE.MeshLambertMaterial({ color: 0xf3f7fb });
      snowBay.position.y = h + 0.15;
      snowBay.visible = false;
      group.add(snowBay);
      envRefs.snowMeshes.push(snowBay);
    }
  } else if (type === 'apt_grey') {
    // 平顶板楼：女儿墙 + 楼梯间出屋面小亭 + 铁皮水箱
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.9, d + 0.5), matPlain);
    parapet.position.y = h + 0.45;
    addOutline(parapet);
    group.add(parapet);

    const stairCount = Math.max(2, Math.min(4, Math.floor(w / 18)));
    for (let i = 0; i < stairCount; i++) {
      const sx = -w * 0.34 + (w * 0.68 * i) / (stairCount - 1);
      const stair = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.5, 4.4), matPlain);
      stair.position.set(sx, h + 1.25, -d * 0.12);
      stair.castShadow = true;
      addOutline(stair);
      group.add(stair);
    }
    addSnowCap(new THREE.BoxGeometry(w - 0.4, 0.35, d - 0.4), h + 0.85);
  } else if (type === 'office_building') {
    // 厂区办公大楼：女儿墙 + 顶楼大红字招牌（东西南北四面均由下方统一生成立体门口与雨棚！）
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 1.1, d + 0.8), matPlain);
    parapet.position.y = h + 0.55;
    addOutline(parapet);
    group.add(parapet);

    addSnowCap(new THREE.BoxGeometry(w - 0.4, 0.35, d - 0.4), h + 0.95);
  } else if (type === 'boiler_house') {
    // 锅炉房：深灰金属斜顶 + 输煤走廊伸向东侧煤场
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 1.4, d + 0.6), roofMat);
    cap.position.y = h + 0.7;
    addOutline(cap);
    group.add(cap);

    // 输煤皮带斜廊（通向东面大煤场）
    const conveyor = new THREE.Mesh(
      new THREE.BoxGeometry(22, 2.6, 3.2),
      new THREE.MeshLambertMaterial({ color: 0x565c62 })
    );
    conveyor.position.set(w / 2 + 9, h * 0.52, 0);
    conveyor.rotation.z = -0.34;
    conveyor.castShadow = true;
    addOutline(conveyor);
    group.add(conveyor);

    addSnowCap(new THREE.BoxGeometry(w - 0.5, 0.35, d - 0.5), h + 1.45);
  } else {
    // 普通车间 / 俱乐部 / 礼堂
    const cap = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.8, d + 0.5), roofMat);
    cap.position.y = h + 0.4;
    addOutline(cap);
    group.add(cap);
    addSnowCap(new THREE.BoxGeometry(w - 0.5, 0.35, d - 0.5), h + 0.85);
  }

  // 为所有多层楼房（办公楼 / 食堂浴池公共楼 / 红砖宿舍楼 / 灰板楼）添加「东、西、南、北」四面实体门口（门框 + 双开玻璃门 + 雨棚 + 台阶）
  if (type === 'office_building' || type === 'public_hall' || type === 'apt_red' || type === 'apt_grey') {
    const isOffice = (type === 'office_building');
    const frameMat = new THREE.MeshLambertMaterial({ color: 0xe6dfd0 });
    const canopyMat = new THREE.MeshLambertMaterial({ color: isOffice ? 0xcfd4d4 : 0x8e9596 });
    const doorWoodMat = new THREE.MeshLambertMaterial({
      color: isOffice ? 0x6f2d24 : (type === 'apt_red' ? 0x3b5c4b : 0x3d555e)
    });
    const doorGlassMat = new THREE.MeshLambertMaterial({
      color: 0x354d5a,
      emissive: 0xffd27a,
      emissiveIntensity: 0
    });
    const stepMat = new THREE.MeshLambertMaterial({ color: 0xd4cdbf });
    envRefs.litMaterials.push(doorGlassMat);

    const doorH = Math.min(3.45, Math.max(2.6, h * 0.34));
    const addEntrance = (px, pz, rotY, wallSpan, isMainAxis) => {
      if (wallSpan < 7.5) return;
      const eg = new THREE.Group();
      eg.position.set(px, 0, pz);
      eg.rotation.y = rotY;

      const doorW = Math.min(wallSpan * 0.24, isMainAxis && isOffice ? 5.6 : 3.8);
      const canopyD = isMainAxis && isOffice ? 2.4 : 1.55;

      // 1) 微凸门套背板（干净遮挡底层窗口贴图，立体层次感十足）
      const surround = new THREE.Mesh(
        new THREE.BoxGeometry(doorW + 1.15, doorH + 0.65, 0.28),
        frameMat
      );
      surround.position.set(0, (doorH + 0.65) / 2, 0.12);
      addOutline(surround);
      eg.add(surround);

      // 2) 双开复古大门（左右两扇门板 + 上半透明玻璃格 + 中间门缝与银把手）
      const leafW = (doorW - 0.14) / 2;
      [-1, 1].forEach((side) => {
        const lx = side * (leafW / 2 + 0.04);
        const leaf = new THREE.Mesh(
          new THREE.BoxGeometry(leafW, doorH - 0.12, 0.12),
          doorWoodMat
        );
        leaf.position.set(lx, (doorH - 0.12) / 2 + 0.12, 0.26);
        eg.add(leaf);

        const glass = new THREE.Mesh(
          new THREE.BoxGeometry(leafW * 0.66, doorH * 0.44, 0.05),
          doorGlassMat
        );
        glass.position.set(lx, doorH * 0.62, 0.31);
        eg.add(glass);

        const handle = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 0.36, 0.08),
          frameMat
        );
        handle.position.set(side * 0.18, doorH * 0.42, 0.34);
        eg.add(handle);
      });

      // 门顶横亮子玻璃窗
      const transom = new THREE.Mesh(
        new THREE.BoxGeometry(doorW - 0.1, 0.42, 0.08),
        doorGlassMat
      );
      transom.position.set(0, doorH + 0.18, 0.28);
      eg.add(transom);

      // 3) 门廊雨棚与两侧小支柱
      const canopy = new THREE.Mesh(
        new THREE.BoxGeometry(doorW + 1.7, 0.28, canopyD),
        canopyMat
      );
      canopy.position.set(0, doorH + 0.66, canopyD / 2 + 0.05);
      canopy.castShadow = true;
      addOutline(canopy);
      eg.add(canopy);

      [-1, 1].forEach((side) => {
        const post = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, doorH + 0.45, 0.24),
          frameMat
        );
        post.position.set(side * (doorW / 2 + 0.62), (doorH + 0.45) / 2 + 0.12, canopyD - 0.18);
        post.castShadow = true;
        eg.add(post);
      });

      // 4) 门前两级迎客石台阶
      const step1 = new THREE.Mesh(new THREE.BoxGeometry(doorW + 2.1, 0.2, canopyD + 0.55), stepMat);
      step1.position.set(0, 0.1, (canopyD + 0.55) / 2);
      step1.receiveShadow = true;
      const step2 = new THREE.Mesh(new THREE.BoxGeometry(doorW + 1.5, 0.18, canopyD + 0.1), stepMat);
      step2.position.set(0, 0.28, (canopyD + 0.1) / 2);
      step2.receiveShadow = true;
      eg.add(step1, step2);

      group.add(eg);
    };

    // 南 (+Z)、北 (-Z)、东 (+X)、西 (-X) 四面全部开门！
    addEntrance(0, d / 2, 0, w, true);
    addEntrance(0, -d / 2, Math.PI, w, true);
    addEntrance(w / 2, 0, Math.PI / 2, d, false);
    addEntrance(-w / 2, 0, -Math.PI / 2, d, false);
  }

  // 复古大招牌（办公楼/子弟小学/主车间/俱乐部/红顶楼等）
  if (item.signText) {
    const signW = Math.min(w * 0.78, Math.max(12, item.signText.length * 2.5));
    const signH = 2.6;
    const isRed = (type === 'office_building' || type === 'school' || type === 'apt_red');
    const signTex = createSignTexture(
      item.signText,
      isRed ? '#b63a28' : '#2d4f49',
      '#fff8e8'
    );
    const signMesh = new THREE.Mesh(
      new THREE.BoxGeometry(signW, signH, 0.45),
      [
        roofMat, roofMat, roofMat, roofMat,
        new THREE.MeshBasicMaterial({ map: signTex }),
        new THREE.MeshBasicMaterial({ map: signTex })
      ]
    );
    const ySign = (type === 'apt_red') ? h + 4.4 : h + 2.2;
    signMesh.position.set(0, ySign, 0);
    group.add(signMesh);
  }

  // 如果带有记忆卡片且启用了实景「时空画框」，在建筑南侧街角立起一面可点击的老照片立牌！
  if (item.memory && item.memory.showBillboard) {
    const bb = buildPhotoBillboard(item);
    bb.position.set(0, 0, d / 2 + 5.2);
    group.add(bb);
    envRefs.billboards.push(bb);
  }

  return group;
}

/**
 * 实景「时空画框」立牌（把老照片立在真实 3D 街角）
 */
export function buildPhotoBillboard(item) {
  const g = new THREE.Group();
  g.userData = { kind: 'building', id: item.id, item, isBillboard: true };

  const poleMat = new THREE.MeshLambertMaterial({ color: 0x5b4636 });
  const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 4.2, 6), poleMat);
  p1.position.set(-2.6, 2.1, 0);
  const p2 = p1.clone();
  p2.position.set(2.6, 2.1, 0);
  g.add(p1, p2);

  const tex = createBillboardTexture(
    item.memory.photo || '',
    item.memory.title || item.name,
    item.memory.year || '2004'
  );
  const boardMat = new THREE.MeshBasicMaterial({ map: tex });
  const frameMat = new THREE.MeshLambertMaterial({ color: 0x624735 });
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 5.1, 0.28),
    [frameMat, frameMat, frameMat, frameMat, boardMat, boardMat]
  );
  board.position.y = 5.4;
  board.castShadow = true;
  addOutline(board);
  g.add(board);

  return g;
}

/**
 * 构建特殊设施：红白大烟囱、煤山、厂大门、小转盘、旗杆、宣传栏、白杨树
 */
export function buildProp(prop, worldSize, envRefs) {
  const g = new THREE.Group();
  g.userData = { kind: 'prop', id: prop.id, prop };
  const { x, z } = uvToWorld(prop.u, prop.v, worldSize);
  g.position.set(x, 0, z);
  const s = prop.scale || 1;

  if (prop.type === 'chimney') {
    // 经典国营厂红白相间高耸烟囱（36 米）
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 3.8, 6, 12),
      new THREE.MeshLambertMaterial({ color: 0x7a6c63 })
    );
    base.position.y = 3;
    base.castShadow = true;
    g.add(base);

    const segCount = 6;
    const segH = 4.8;
    for (let i = 0; i < segCount; i++) {
      const rBot = 2.65 - i * 0.22;
      const rTop = 2.65 - (i + 1) * 0.22;
      const isTopBand = i >= 3;
      const col = isTopBand ? (i % 2 === 0 ? 0xc84835 : 0xf4efe3) : 0xa38e7f;
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(rTop, rBot, segH, 12),
        new THREE.MeshLambertMaterial({ color: col })
      );
      seg.position.y = 6 + segH * (i + 0.5);
      seg.castShadow = true;
      g.add(seg);
    }

    // 登记烟囱顶部的白烟发射器
    envRefs.smokeEmitters.push({
      x,
      y: (6 + segCount * segH) * s,
      z
    });
    g.scale.setScalar(s);
  } else if (prop.type === 'water_tower') {
    // 按 2009 实拍 boiler_tower.jpg 1:1 复刻：红砖砌筑大水塔（红砖筒身+加固铁箍+红砖圆水箱+平顶铁护栏与避雷针！）
    const brickTex = getRedBrickTowerTexture();
    const shaftTex = brickTex.clone();
    shaftTex.needsUpdate = true;
    shaftTex.repeat.set(2, 3);
    const tankTex = brickTex.clone();
    tankTex.needsUpdate = true;
    tankTex.repeat.set(3, 1.2);

    const redBrickShaftMat = new THREE.MeshLambertMaterial({ map: shaftTex });
    const redBrickTankMat = new THREE.MeshLambertMaterial({ map: tankTex });
    const concreteBandMat = new THREE.MeshLambertMaterial({ color: 0x8d877e });
    const ironRingMat = new THREE.MeshLambertMaterial({ color: 0x3f4347 });

    // 1) 红砖砌筑细长圆柱塔身（下粗上微收）
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.55, 16.5, 16), redBrickShaftMat);
    shaft.position.y = 8.25;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    addOutline(shaft);
    g.add(shaft);

    // 塔身上 5 道实体加固深色铁箍环（boiler_tower.jpg 清晰可见！）
    for (let i = 0; i < 5; i++) {
      const hy = 3.2 + i * 2.8;
      const r = 2.55 - (hy / 16.5) * 0.5 + 0.06;
      const band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 6, 18), ironRingMat);
      band.rotation.x = Math.PI / 2;
      band.position.y = hy;
      g.add(band);
    }

    // 2) 颈部灰水泥过渡环 + 倒圆台混凝土承托座
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.08, 3.2, 16), concreteBandMat);
    neck.position.y = 18.1;
    neck.castShadow = true;
    g.add(neck);

    const flare = new THREE.Mesh(new THREE.CylinderGeometry(4.15, 2.15, 1.8, 18), concreteBandMat);
    flare.position.y = 20.6;
    flare.castShadow = true;
    addOutline(flare);
    g.add(flare);

    // 3) 红砖砌筑上部圆柱大水箱
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.1, 5.4, 18), redBrickTankMat);
    tank.position.y = 24.2;
    tank.castShadow = true;
    tank.receiveShadow = true;
    addOutline(tank);
    g.add(tank);

    // 4) 顶部水泥平顶压檐 + 环绕细铁安全护栏 + 细长避雷针（严格还原实拍平顶！）
    const roofRim = new THREE.Mesh(new THREE.CylinderGeometry(4.42, 4.35, 0.55, 18), concreteBandMat);
    roofRim.position.y = 27.15;
    addOutline(roofRim);
    g.add(roofRim);

    const railRingTop = new THREE.Mesh(new THREE.TorusGeometry(4.15, 0.06, 6, 20), ironRingMat);
    railRingTop.rotation.x = Math.PI / 2;
    railRingTop.position.y = 28.45;
    const railRingMid = railRingTop.clone();
    railRingMid.position.y = 27.95;
    g.add(railRingTop, railRingMid);

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.1, 5), ironRingMat);
      post.position.set(Math.cos(a) * 4.15, 27.95, Math.sin(a) * 4.15);
      g.add(post);
    }

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 3.2, 6), ironRingMat);
    rod.position.set(0, 29.0, 0);
    g.add(rod);

    g.scale.setScalar(s);
  } else if (prop.type === 'football_goal') {
    // 操场足球场两头的实体 3D 白色足球门（带门柱、横梁、后支架与半透明白球网！）
    const postMat = new THREE.MeshLambertMaterial({ color: 0xf7f5f0 });
    const netMat = new THREE.MeshLambertMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    const gw = 6.8;  // 门宽
    const gh = 2.6;  // 门高
    const gd = 2.0;  // 门深

    // 左右立柱与横梁
    const pL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, gh, 8), postMat);
    pL.position.set(-gw / 2, gh / 2, 0);
    pL.castShadow = true;
    const pR = pL.clone();
    pR.position.x = gw / 2;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, gw + 0.2, 8), postMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, gh, 0);
    bar.castShadow = true;

    // 后斜撑
    const bL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, Math.hypot(gh, gd), 6), postMat);
    bL.position.set(-gw / 2, gh / 2, -gd / 2);
    bL.rotation.x = Math.atan2(gd, gh);
    const bR = bL.clone();
    bR.position.x = gw / 2;

    // 半透明白球网（背面、顶面与两侧）
    const backNet = new THREE.Mesh(new THREE.PlaneGeometry(gw, Math.hypot(gh, gd)), netMat);
    backNet.position.set(0, gh / 2, -gd / 2);
    backNet.rotation.x = Math.atan2(gd, gh);

    const sideShape = new THREE.Shape();
    sideShape.moveTo(0, 0);
    sideShape.lineTo(gd, 0);
    sideShape.lineTo(0, gh);
    sideShape.closePath();
    const sideGeo = new THREE.ShapeGeometry(sideShape);
    const sideL = new THREE.Mesh(sideGeo, netMat);
    sideL.rotation.y = Math.PI / 2;
    sideL.position.set(-gw / 2, 0, 0);
    const sideR = sideL.clone();
    sideR.position.x = gw / 2;

    g.add(pL, pR, bar, bL, bR, backNet, sideL, sideR);
    g.rotation.y = prop.rot || 0;
    g.scale.setScalar(s);
  } else if (prop.type === 'court_lamp') {
    // 老厂区灯光篮球场高杆照明路灯（9.5m 水泥/灰铁高杆 + 挑臂 + 泛光灯罩 + 傍晚自动亮灯！）
    const poleMat = new THREE.MeshLambertMaterial({ color: 0x8e959a });
    const hoodMat = new THREE.MeshLambertMaterial({ color: 0x3b484e });
    const bulbMat = new THREE.MeshLambertMaterial({
      color: 0xfff8dc,
      emissive: 0xffd87a,
      emissiveIntensity: 0
    });
    envRefs.litMaterials.push(bulbMat);

    // 底座与高杆
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.8, 8), new THREE.MeshLambertMaterial({ color: 0x9c968b }));
    plinth.position.y = 0.4;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 9.2, 8), poleMat);
    pole.position.y = 5.0;
    pole.castShadow = true;

    // 朝向球场内侧（+X 方向，通过 prop.rot 控制朝东或朝西）的挑臂与大泛光灯头
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 0.12), poleMat);
    arm.position.set(0.85, 9.3, 0);
    arm.rotation.z = 0.14;

    // 复古工业大泛光灯罩（梯形外壳）
    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.36, 1.45), hoodMat);
    hood.position.set(1.65, 9.38, 0);
    hood.rotation.z = -0.35;
    addOutline(hood);

    // 发光灯面（傍晚模式自动高亮！）
    const bulb = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.28), bulbMat);
    bulb.rotation.x = Math.PI / 2;
    bulb.rotation.y = -0.35;
    bulb.position.set(1.6, 9.18, 0);

    // 夜间柔光光锥（仅傍晚亮灯时可见）
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xffe49c,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(4.8, 9.0, 12, 1, true), glowMat);
    cone.position.set(2.8, 4.6, 0);
    cone.rotation.z = 0.18;
    cone.visible = false;
    if (!envRefs.lampCones) envRefs.lampCones = [];
    envRefs.lampCones.push(cone);

    g.add(plinth, pole, arm, hood, bulb, cone);
    g.rotation.y = prop.rot || 0;
    g.scale.setScalar(s);
  } else if (prop.type === 'basketball_hoop') {
    // 2009 实拍同款：蓝色篮板 + 蓝色三角铁架篮球架
    const steel = new THREE.MeshLambertMaterial({ color: 0x2c63a6 });
    const blueBoard = new THREE.MeshLambertMaterial({ color: 0x2268c2 });
    const orangeRim = new THREE.MeshLambertMaterial({ color: 0xdf5828 });

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 3.6, 8), steel);
    pole.position.set(0, 1.8, -0.7);
    pole.castShadow = true;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1.0), steel);
    arm.position.set(0, 3.5, -0.25);
    const board = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.35, 0.14), blueBoard);
    board.position.set(0, 3.65, 0.25);
    board.castShadow = true;
    addOutline(board);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.05, 6, 12), orangeRim);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 3.22, 0.62);

    g.add(pole, arm, board, rim);
    g.rotation.y = prop.rot || 0;
    g.scale.setScalar(s);
  } else if (prop.type === 'playground_gear') {
    // 老式校园体操吊环架（带垂绳与双圆形木吊环）+ 旁侧独立双杠（完全脱离教学楼墙体！）
    const steel = new THREE.MeshLambertMaterial({ color: 0x3b6f9e });
    const ropeMat = new THREE.MeshLambertMaterial({ color: 0xf4efe3 });
    const ringWoodMat = new THREE.MeshLambertMaterial({ color: 0xe2be82 });
    const barMat = new THREE.MeshLambertMaterial({ color: 0xe6c896 });
    const padMat = new THREE.MeshLambertMaterial({ color: 0xdcd0b6 });

    // 1) 东侧：高大标准体操吊环架（x = +1.35，高 4.4m × 宽 3.4m，含底部斜撑脚、两条白吊绳与一对原木圆吊环！）
    const rg = new THREE.Group();
    rg.position.set(1.35, 0, 0);

    const rPad = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.12, 2.4), padMat);
    rPad.position.y = 0.06;
    rPad.receiveShadow = true;
    rg.add(rPad);

    const frameH = 4.4;
    const frameW = 3.4;
    [-frameW / 2, frameW / 2].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, frameH, 8), steel);
      post.position.set(px, frameH / 2, 0);
      post.castShadow = true;
      rg.add(post);

      // 前后八字斜支撑脚（典型室外体操吊环稳固支架）
      [-1, 1].forEach((sz) => {
        const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.8, 6), steel);
        strut.position.set(px, 0.72, sz * 0.48);
        strut.rotation.x = -sz * 0.56;
        strut.castShadow = true;
        rg.add(strut);
      });
    });

    const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, frameW + 0.35, 8), steel);
    topBar.rotation.z = Math.PI / 2;
    topBar.position.set(0, frameH, 0);
    topBar.castShadow = true;
    rg.add(topBar);

    // 顶梁下垂挂的两条长吊绳 + 一对醒目圆形木质体操吊环！
    const ropeLen = 2.05;
    [-0.52, 0.52].forEach((rx) => {
      const hook = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.16), steel);
      hook.position.set(rx, frameH - 0.05, 0);
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, ropeLen, 6), ropeMat);
      rope.position.set(rx, frameH - ropeLen / 2 - 0.08, 0);
      rope.castShadow = true;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.048, 8, 16), ringWoodMat);
      ring.position.set(rx, frameH - ropeLen - 0.28, 0);
      ring.castShadow = true;
      rg.add(hook, rope, ring);
    });
    g.add(rg);

    // 2) 西侧：独立南北向铁双杠（x = -2.4，完全在开阔空地上，离教学楼红砖东墙留足 3.5m 间距！）
    const bg = new THREE.Group();
    bg.position.set(-2.4, 0, 0);

    const bPad = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 4.4), padMat);
    bPad.position.y = 0.06;
    bPad.receiveShadow = true;
    bg.add(bPad);

    [[-0.45, -1.4], [0.45, -1.4], [-0.45, 1.4], [0.45, 1.4]].forEach(([ox, oz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 1.85, 8), steel);
      leg.position.set(ox, 0.96, oz);
      leg.castShadow = true;
      bg.add(leg);
    });
    [-0.45, 0.45].forEach((ox) => {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.8, 8), barMat);
      rail.rotation.x = Math.PI / 2;
      rail.position.set(ox, 1.92, 0);
      rail.castShadow = true;
      bg.add(rail);
    });
    g.add(bg);

    g.scale.setScalar(s);
  } else if (prop.type === 'parallel_bars') {
    // 老式校园经典红砖墙下铁双杠（防摔细沙池边框 + 4 根复古蓝铁钢管立柱与底座横梁 + 2 根平行木色双杠横杆）
    const curbMat = new THREE.MeshLambertMaterial({ color: 0xc9beab });
    const sandMat = new THREE.MeshLambertMaterial({ color: 0xded2b8 });
    const postMat = new THREE.MeshLambertMaterial({ color: 0x2c639c }); // 复古校园油漆蓝钢管
    const barWoodMat = new THREE.MeshLambertMaterial({ color: 0xe6c896 }); // 经典打磨原木色双杠横杆

    // 底部防摔细沙垫框
    const curb = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.14, 3.4), curbMat);
    curb.position.y = 0.07;
    curb.receiveShadow = true;
    const sand = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.16, 2.9), sandMat);
    sand.position.y = 0.08;
    sand.receiveShadow = true;
    g.add(curb, sand);

    // 底部两道固定横铁座
    [-1.75, 1.75].forEach((ox) => {
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 1.45), postMat);
      tie.position.set(ox, 0.18, 0);
      tie.castShadow = true;
      g.add(tie);
    });

    // 4 根带法兰盘与顶端夹头的蓝铁立柱（高 2.1m，清晰挺拔）
    const postCoords = [
      [-1.75, -0.56], [-1.75, 0.56],
      [1.75, -0.56],  [1.75, 0.56]
    ];
    postCoords.forEach(([ox, oz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.105, 2.05, 8), postMat);
      leg.position.set(ox, 1.15, oz);
      leg.castShadow = true;
      const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.22), postMat);
      clamp.position.set(ox, 2.16, oz);
      g.add(leg, clamp);
    });

    // 两根平行原木色双杠横杆（长 4.8m，平行间距 1.12m）
    [-0.56, 0.56].forEach((oz) => {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 4.8, 10), barWoodMat);
      rail.rotation.z = Math.PI / 2;
      rail.position.set(0, 2.26, oz);
      rail.castShadow = true;
      g.add(rail);
    });

    g.rotation.y = prop.rot || 0;
    g.scale.setScalar(s);
  } else if (prop.type === 'coal_pile') {
    // 东北煤场黑煤山（错落多峰立体黑煤堆！）
    const coalMat = new THREE.MeshLambertMaterial({ color: 0x26282c });
    const coalDark = new THREE.MeshLambertMaterial({ color: 0x1a1c1f });
    const mainPeak = new THREE.Mesh(new THREE.ConeGeometry(13.5, 8.2, 7), coalMat);
    mainPeak.position.y = 4.1;
    mainPeak.rotation.y = 0.4;
    mainPeak.castShadow = true;
    mainPeak.receiveShadow = true;
    addOutline(mainPeak);
    g.add(mainPeak);

    const sub1 = new THREE.Mesh(new THREE.ConeGeometry(9.2, 5.5, 6), coalDark);
    sub1.position.set(7.2, 2.75, 4.2);
    sub1.castShadow = true;
    g.add(sub1);

    const sub2 = new THREE.Mesh(new THREE.ConeGeometry(7.8, 4.4, 6), coalMat);
    sub2.position.set(-7.5, 2.2, -3.5);
    sub2.castShadow = true;
    g.add(sub2);

    g.scale.setScalar(s);
  } else if (prop.type === 'iron_gate') {
    // 经典老式红砖门柱 + 铁栅栏双开大门（带镂空圆环花纹，微敞开方便通行！）
    const brickColMat = new THREE.MeshLambertMaterial({ color: 0xa24a3b });
    const capMat = new THREE.MeshLambertMaterial({ color: 0xd9d2c2 });
    const lampMat = new THREE.MeshLambertMaterial({
      color: 0xfff3cf,
      emissive: 0xffc864,
      emissiveIntensity: 0
    });
    envRefs.litMaterials.push(lampMat);

    const ironMat = new THREE.MeshLambertMaterial({ color: prop.barColor || 0x3b444b });
    const span = prop.span || 12.6; // 豁口总宽（两红砖大柱中心距）
    const isCompact = span < 8;
    const colW = isCompact ? 0.92 : 1.35;
    const colH = isCompact ? 3.35 : 3.8;

    // 左右两座厚实红砖门柱 + 水泥顶帽 + 门柱球灯
    [-span / 2, span / 2].forEach((px) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(colW, colH, colW), brickColMat);
      col.position.set(px, colH / 2, 0);
      col.castShadow = true;
      col.receiveShadow = true;
      addOutline(col);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(colW + 0.24, 0.24, colW + 0.24), capMat);
      cap.position.set(px, colH + 0.12, 0);
      addOutline(cap);

      const globe = new THREE.Mesh(new THREE.SphereGeometry(isCompact ? 0.26 : 0.34, 10, 10), lampMat);
      globe.position.set(px, colH + 0.48, 0);

      g.add(col, cap, globe);
    });

    // 若配置了校门柱竖排挂牌（如「呼和浩特机床附件厂子弟学校」），挂在东门柱朝北外立面！
    if (prop.plaqueText) {
      const pTex = createVerticalPlaqueTexture(prop.plaqueText, '#faf6ec', '#b8251e');
      const plaqueW = Math.min(0.62, colW * 0.68);
      const plaqueH = Math.min(2.65, colH * 0.78);
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(plaqueW + 0.06, plaqueH + 0.06, 0.08),
        new THREE.MeshLambertMaterial({ color: 0xe6dfd0 })
      );
      board.position.set(span / 2, colH * 0.52, -colW / 2 - 0.05);
      board.castShadow = true;

      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(plaqueW, plaqueH),
        new THREE.MeshBasicMaterial({ map: pTex })
      );
      face.position.set(span / 2, colH * 0.52, -colW / 2 - 0.10);
      face.rotation.y = Math.PI; // 朝向 -Z（正北主街方向）
      g.add(board, face);
    }

    // 构建单扇铁栅栏门叶（宽 leafW，高 2.75m，含上下横梁、竖铁条与中上部圆环花纹）
    const makeGateLeaf = (leafW, pivotSign) => {
      const leaf = new THREE.Group();
      const gateH = 2.75;
      const dir = pivotSign; // +1 向右伸展，-1 向左伸展

      // 上、中、下三道横铁梁
      [0.32, 1.75, 2.25, gateH - 0.1].forEach((hy) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(leafW, 0.1, 0.1), ironMat);
        rail.position.set((dir * leafW) / 2, hy, 0);
        rail.castShadow = true;
        leaf.add(rail);
      });

      // 左右边框立柱
      [0.06, leafW - 0.06].forEach((lx) => {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.12, gateH, 0.12), ironMat);
        st.position.set(dir * lx, gateH / 2 + 0.15, 0);
        leaf.add(st);
      });

      // 均匀竖向铁栅栏尖顶竖杆
      const barCount = Math.max(6, Math.round(leafW / 0.42));
      for (let i = 1; i < barCount; i++) {
        const bx = dir * (leafW * (i / barCount));
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, gateH - 0.22, 6), ironMat);
        bar.position.set(bx, gateH / 2 + 0.18, 0);
        bar.castShadow = true;
        leaf.add(bar);

        // 顶部经典小矛尖
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.2, 4), ironMat);
        tip.position.set(bx, gateH + 0.14, 0);
        leaf.add(tip);

        // 上横带之间的老式铁艺装饰小圆环
        if (i % 2 === 1) {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.028, 6, 12), ironMat);
          ring.position.set(bx, 2.0, 0);
          leaf.add(ring);
        }
      }
      return leaf;
    };

    const leafW = span / 2 - (isCompact ? 0.48 : 0.72);
    // 左门叶向内敞开、右门叶向内敞开，支持按大门自定义开启角度
    const leftLeaf = makeGateLeaf(leafW, 1);
    leftLeaf.position.set(-span / 2 + (isCompact ? 0.45 : 0.68), 0, 0);
    leftLeaf.rotation.y = prop.openAngleL !== undefined ? prop.openAngleL : 1.15;

    const rightLeaf = makeGateLeaf(leafW, -1);
    rightLeaf.position.set(span / 2 - (isCompact ? 0.45 : 0.68), 0, 0);
    rightLeaf.rotation.y = prop.openAngleR !== undefined ? prop.openAngleR : -0.95;

    g.add(leftLeaf, rightLeaf);
    g.rotation.y = prop.rot || 0;
    g.scale.setScalar(s);
  } else if (prop.type === 'factory_gate') {
    // 经典国营厂大门门楼 + 传达室
    const pillarMat = new THREE.MeshLambertMaterial({ color: 0xe8e0cf });
    const trimMat = new THREE.MeshLambertMaterial({ color: 0xb63c2a });

    const pL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 7.6, 2.2), pillarMat);
    pL.position.set(-7.2, 3.8, 0);
    pL.castShadow = true;
    addOutline(pL);

    const pR = pL.clone();
    pR.position.set(7.2, 3.8, 0);

    const beam = new THREE.Mesh(new THREE.BoxGeometry(17.6, 2.4, 2.6), trimMat);
    beam.position.set(0, 7.6, 0);
    beam.castShadow = true;
    addOutline(beam);

    // 厂名横匾
    const signTex = createSignTexture(prop.signText || '呼和浩特机床附件厂', '#b63a28', '#fff5dc');
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(15.6, 2.0),
      new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })
    );
    sign.position.set(0, 7.6, 1.36);
    const signBack = sign.clone();
    signBack.position.z = -1.36;
    signBack.rotation.y = Math.PI;

    // 门卫传达室（一个小门 + 两扇窗户清爽立面）
    const sgTex = getGuardHouseTextures('#e4dccb');
    const sgFrontMat = new THREE.MeshLambertMaterial({
      map: sgTex.frontMap,
      emissive: new THREE.Color(0xffca72),
      emissiveMap: sgTex.frontEmissive,
      emissiveIntensity: 0
    });
    const sgSideMat = new THREE.MeshLambertMaterial({ map: sgTex.sideMap });
    envRefs.litMaterials.push(sgFrontMat);
    const guard = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 3.6, 4.2),
      [sgSideMat, sgSideMat, pillarMat, pillarMat, sgFrontMat, sgFrontMat]
    );
    guard.position.set(11.4, 1.8, 0);
    guard.castShadow = true;
    addOutline(guard);
    const gRoof = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.5, 4.8), trimMat);
    gRoof.position.set(11.4, 3.8, 0);

    g.add(pL, pR, beam, sign, signBack, guard, gRoof);
    g.scale.setScalar(s);
  } else if (prop.type === 'statue') {
    // 老国营厂经典「高台汉白玉站立人像雕塑」（多级台基 + 高方碑底座 + 经典长衣站立挥手人像）
    const marbleMat = new THREE.MeshLambertMaterial({ color: 0xf3eee3 });
    const stoneBaseMat = new THREE.MeshLambertMaterial({ color: 0xd9d1c2 });
    const trimMat = new THREE.MeshLambertMaterial({ color: 0xb44432 });
    const grassMat = new THREE.MeshLambertMaterial({ color: 0x5c854e });
    envRefs.foliageMaterials.push(grassMat);

    // 1) 底部绿化花坛围框 + 两级庄重石台阶
    const bed = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.35, 6.8), stoneBaseMat);
    bed.position.y = 0.175;
    bed.receiveShadow = true;
    addOutline(bed);
    const turf = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.38, 6.1), grassMat);
    turf.position.y = 0.22;

    const step1 = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.45, 4.8), stoneBaseMat);
    step1.position.y = 0.58;
    step1.receiveShadow = true;
    addOutline(step1);

    const step2 = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.45, 3.6), marbleMat);
    step2.position.y = 1.03;
    step2.receiveShadow = true;
    addOutline(step2);

    // 2) 高耸方碑石底座 + 顶部多层线脚 + 正面红底铭牌装饰
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.5, 2.3), marbleMat);
    pedestal.position.y = 3.0;
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    addOutline(pedestal);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.36, 2.7), stoneBaseMat);
    cap.position.y = 4.92;
    cap.castShadow = true;
    addOutline(cap);

    const plaque = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.72, 0.08), trimMat);
    plaque.position.set(0, 3.3, 1.16);

    // 3) 汉白玉全身站立挥手人像（总高约 5.2m，含底座总高约 10.3m）
    const fig = new THREE.Group();
    fig.position.y = 5.1;

    // 脚下雕塑小圆台
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.32, 12), marbleMat);
    plinth.position.y = 0.16;

    // 稳健双腿与长呢大衣下摆（略微外展的雕塑剪影）
    const coatLower = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.86, 2.35, 10), marbleMat);
    coatLower.position.y = 1.48;
    coatLower.castShadow = true;

    // 宽厚双肩与上身
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.58, 1.55, 10), marbleMat);
    chest.position.y = 3.35;
    chest.scale.set(1.15, 1, 0.72);
    chest.castShadow = true;

    // 左臂自然垂于身侧
    const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 1.55, 8), marbleMat);
    armL.position.set(-0.78, 3.15, 0.05);
    armL.rotation.z = 0.14;
    armL.castShadow = true;

    // 右臂向前上方昂扬挥手致意（老国营厂门前经典雕像姿势！）
    const armRUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.17, 1.05, 8), marbleMat);
    armRUpper.position.set(0.84, 3.85, 0.32);
    armRUpper.rotation.z = -0.68;
    armRUpper.rotation.x = -0.45;
    armRUpper.castShadow = true;

    const armRFore = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.95, 8), marbleMat);
    armRFore.position.set(1.26, 4.48, 0.62);
    armRFore.rotation.z = -0.32;
    armRFore.rotation.x = -0.35;
    armRFore.castShadow = true;

    // 颈部与微昂头部
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.35, 8), marbleMat);
    neck.position.y = 4.25;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 12), marbleMat);
    head.position.set(0, 4.72, 0.04);
    head.scale.set(0.95, 1.08, 1.0);
    head.castShadow = true;

    fig.add(plinth, coatLower, chest, armL, armRUpper, armRFore, neck, head);
    g.add(bed, turf, step1, step2, pedestal, cap, plaque, fig);
    g.rotation.y = prop.rot || 0;
    g.scale.setScalar(s);
  } else if (prop.type === 'roundabout') {
    // 南门主干道标志性圆形小转盘花坛
    const curb = new THREE.Mesh(
      new THREE.CylinderGeometry(7.2, 7.6, 0.8, 24),
      new THREE.MeshLambertMaterial({ color: 0xd9d2c2 })
    );
    curb.position.y = 0.4;
    curb.receiveShadow = true;
    const grass = new THREE.Mesh(
      new THREE.CylinderGeometry(6.2, 6.2, 0.9, 24),
      new THREE.MeshLambertMaterial({ color: 0x6c935b })
    );
    grass.position.y = 0.55;
    const bush = new THREE.Mesh(
      new THREE.DodecahedronGeometry(2.6, 1),
      new THREE.MeshLambertMaterial({ color: 0x4f7a47 })
    );
    bush.position.y = 2.4;
    bush.castShadow = true;
    envRefs.foliageMaterials.push(grass.material, bush.material);
    g.add(curb, grass, bush);
    g.scale.setScalar(s);
  } else if (prop.type === 'flagpole') {
    // 子弟小学操场升旗台（略高出红砖领操台 0.14m，层次分明且杜绝共面闪烁）
    const dais = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 1.04, 5.2),
      new THREE.MeshLambertMaterial({ color: 0xe6dfd0 })
    );
    dais.position.y = 0.52;
    dais.receiveShadow = true;
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.2, 13.5, 8),
      new THREE.MeshLambertMaterial({ color: 0xd9dde0 })
    );
    pole.position.y = 7.2;
    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 2.0),
      new THREE.MeshLambertMaterial({ color: 0xd83428, side: THREE.DoubleSide })
    );
    flag.position.set(1.65, 12.6, 0);
    envRefs.flags.push(flag);
    g.add(dais, pole, flag);
  } else if (prop.type === 'bulletin') {
    // 生活区红顶绿底宣传栏
    const legMat = new THREE.MeshLambertMaterial({ color: 0x5c574f });
    const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 3.2, 0.3), legMat);
    l1.position.set(-3.2, 1.6, 0);
    const l2 = l1.clone();
    l2.position.x = 3.2;
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 2.2, 0.35),
      new THREE.MeshLambertMaterial({ color: 0x355e4c })
    );
    board.position.y = 2.4;
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(7.6, 0.45, 1.4),
      new THREE.MeshLambertMaterial({ color: 0xb84330 })
    );
    roof.position.y = 3.7;
    g.add(l1, l2, board, roof);
  } else if (prop.type === 'tree') {
    const shade = (Math.abs(Math.round(x * 13 + z * 7)) % 3);
    const leafColors = [0x58824b, 0x679153, 0x4c7442];
    const leafMat = new THREE.MeshLambertMaterial({ color: leafColors[shade] });
    leafMat.userData.summerColor = leafColors[shade];
    envRefs.foliageMaterials.push(leafMat);

    if (prop.variant === 'poplar') {
      // 呼和浩特北方挺拔高大白杨树（总高约 8.6m，正好与 2 层红砖教学楼齐高！）
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.42, 4.6, 7),
        new THREE.MeshLambertMaterial({ color: 0x9b9284 }) // 白杨经典浅灰白树皮
      );
      trunk.position.y = 2.3;
      trunk.castShadow = true;

      const cLow = new THREE.Mesh(new THREE.DodecahedronGeometry(2.15, 1), leafMat);
      cLow.position.set(0, 4.9, 0);
      cLow.scale.set(0.88, 1.35, 0.88);
      cLow.castShadow = true;

      const cMid = new THREE.Mesh(new THREE.DodecahedronGeometry(1.75, 1), leafMat);
      cMid.position.set(0, 6.9, 0);
      cMid.scale.set(0.82, 1.35, 0.82);
      cMid.castShadow = true;

      const cTop = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 1), leafMat);
      cTop.position.set(0, 8.3, 0);
      cTop.scale.set(0.75, 1.25, 0.75);
      cTop.castShadow = true;

      g.add(trunk, cLow, cMid, cTop);
    } else {
      // 普通大院白杨/国槐
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38, 0.56, 4.4, 6),
        new THREE.MeshLambertMaterial({ color: 0x7c624d })
      );
      trunk.position.y = 2.2;
      trunk.castShadow = true;

      const c1 = new THREE.Mesh(new THREE.DodecahedronGeometry(3.1, 1), leafMat);
      c1.position.set(0, 6.2, 0);
      c1.scale.set(1, 1.25, 1);
      c1.castShadow = true;

      const c2 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.2, 1), leafMat);
      c2.position.set(1.2, 4.8, 0.8);
      c2.castShadow = true;

      g.add(trunk, c1, c2);
    }
    g.scale.setScalar(s);
  }

  return g;
}

/**
 * 构建带活力的移动角色（完整四肢：骑二八大杠上下班职工握把踩蹬 + 散步居民摆臂迈步）
 */
export function buildLivingAgent(isCyclist = false) {
  const g = new THREE.Group();
  const shirtColors = [0x3d678c, 0xc75b45, 0x4b7d65, 0xd8a24a, 0x5c6678, 0x9b5a68];
  const col = shirtColors[Math.floor(Math.random() * shirtColors.length)];
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xf0cfa8 });
  const shirtMat = new THREE.MeshLambertMaterial({ color: col });
  const pantsMat = new THREE.MeshLambertMaterial({ color: 0x2c3642 });
  const shoeMat = new THREE.MeshLambertMaterial({ color: 0x25282c });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0x231f1d });

  if (isCyclist) {
    // 1) 复古黑色二八大杠自行车（前后旋转轮 + 三角车架 + 车座 + 镀铬车把龙头）
    const frameMat = new THREE.MeshLambertMaterial({ color: 0x22262a });
    const chromeMat = new THREE.MeshLambertMaterial({ color: 0xcfd6da });
    const wheels = [];

    const makeWheel = (zPos) => {
      const wg = new THREE.Group();
      wg.position.set(0, 0.46, zPos);
      const tire = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.065, 6, 14), frameMat);
      tire.rotation.y = Math.PI / 2;
      tire.castShadow = true;
      const sp1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.84, 0.04), chromeMat);
      const sp2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.84), chromeMat);
      wg.add(tire, sp1, sp2);
      g.add(wg);
      wheels.push(wg);
    };
    makeWheel(0.76);
    makeWheel(-0.76);

    // 二八大杠经典横梁与三角车架
    const topTube = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.05, 6), frameMat);
    topTube.rotation.x = Math.PI / 2;
    topTube.position.set(0, 0.94, 0.05);
    const downTube = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.92, 6), frameMat);
    downTube.rotation.x = -0.82;
    downTube.position.set(0, 0.68, 0.25);
    const seatTube = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.86, 6), frameMat);
    seatTube.rotation.x = -0.22;
    seatTube.position.set(0, 0.76, -0.32);
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.82, 6), frameMat);
    fork.rotation.x = -0.26;
    fork.position.set(0, 0.82, 0.64);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.34), frameMat);
    seat.position.set(0, 1.18, -0.38);

    // 镀铬车龙头与左右车把胶套
    const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.74, 8), chromeMat);
    handlebar.rotation.z = Math.PI / 2;
    handlebar.position.set(0, 1.24, 0.56);
    [-0.36, 0.36].forEach((hx) => {
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.16, 6), frameMat);
      grip.rotation.z = Math.PI / 2;
      grip.position.set(hx, 1.24, 0.52);
      g.add(grip);
    });
    g.add(topTube, downTube, seatTube, fork, seat, handlebar);

    // 2) 骑车职工（完整有胳膊握车把 + 有双腿踩脚蹬！）
    const rider = new THREE.Group();
    rider.position.set(0, 1.16, -0.28);

    // 双腿（分跨车架两侧，动画时交替上下踩脚蹬！）
    const makeBikeLeg = (xOff) => {
      const p = new THREE.Group();
      p.position.set(xOff, 0.06, 0.06);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.72, 7), pantsMat);
      leg.position.y = -0.34;
      leg.castShadow = true;
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.28), shoeMat);
      shoe.position.set(0, -0.70, 0.08);
      p.add(leg, shoe);
      return p;
    };
    const legL = makeBikeLeg(-0.20);
    const legR = makeBikeLeg(0.20);
    rider.add(legL, legR);

    // 微微前倾的骑车上身
    const upper = new THREE.Group();
    upper.rotation.x = 0.24;

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.32, 0.84, 8), shirtMat);
    torso.position.y = 0.44;
    torso.castShadow = true;
    upper.add(torso);

    // 左右两条完整立体胳膊（带袖子 + 前臂 + 手掌），稳稳向前伸出紧握车把！
    const makeBikeArm = (side) => {
      const p = new THREE.Group();
      p.position.set(side * 0.34, 0.74, 0.04);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.78, 7), shirtMat);
      arm.position.y = -0.38;
      arm.castShadow = true;
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 7, 7), skinMat);
      hand.position.y = -0.78;
      p.add(arm, hand);
      // 向前斜伸，让手掌正好扣在车把 (side*0.36, 1.24, 0.52) 上！
      p.rotation.x = -1.16;
      p.rotation.z = side * 0.04;
      return p;
    };
    const armL = makeBikeArm(-1);
    const armR = makeBikeArm(1);
    upper.add(armL, armR);

    // 头部与头发/工人帽
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 9, 9), skinMat);
    head.position.set(0, 1.08, 0.02);
    head.castShadow = true;
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.295, 9, 6, 0, Math.PI * 2, 0, Math.PI * 0.55),
      hairMat
    );
    hair.position.set(0, 1.12, 0.02);
    upper.add(head, hair);

    rider.add(upper);
    g.add(rider);
    g.userData = { isCyclist: true, wheels, legL, legR, armL, armR };
    return g;
  }

  // 非骑车角色（散步居民 & 漫步玩家小人：完整可动双腿、鞋子、双臂、手掌与头部）
  const root = new THREE.Group();
  g.add(root);

  const makeLeg = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 0.76, 0);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.10, 0.74, 7), pantsMat);
    leg.position.y = -0.37;
    leg.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.28), shoeMat);
    shoe.position.set(0, -0.72, 0.05);
    p.add(leg, shoe);
    return p;
  };
  const legL = makeLeg(-0.15);
  const legR = makeLeg(0.15);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.84, 8), shirtMat);
  torso.position.y = 1.18;
  torso.castShadow = true;

  const makeArm = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 1.50, 0);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.078, 0.64, 7), shirtMat);
    arm.position.y = -0.31;
    arm.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.08, 7, 7), skinMat);
    hand.position.y = -0.65;
    p.add(arm, hand);
    return p;
  };
  const armL = makeArm(-0.37);
  const armR = makeArm(0.37);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.30, 9, 9), skinMat);
  head.position.y = 1.88;
  head.castShadow = true;
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.315, 9, 6, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hair.position.y = 1.92;

  root.add(legL, legR, torso, armL, armR, head, hair);
  g.userData = { isCyclist: false, root, legL, legR, armL, armR };
  return g;
}

/**
 * 构建操场踢足球的卡通小学生球员（红队/蓝队 + 守门员，完整双臂、小手、双腿与小白球鞋）
 */
export function buildSoccerPlayer(team = 'red', isKeeper = false) {
  const g = new THREE.Group();
  const shirtHex = isKeeper ? (team === 'red' ? 0xe8b238 : 0x399c6c) : (team === 'red' ? 0xd94334 : 0x2d6ec4);
  const shortHex = team === 'red' ? 0x2c3640 : 0xf2f0ea;
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xf1cfa8 });
  const shirtMat = new THREE.MeshLambertMaterial({ color: shirtHex });
  const shortMat = new THREE.MeshLambertMaterial({ color: shortHex });
  const shoeMat = new THREE.MeshLambertMaterial({ color: 0xf4f1e8 });

  // 左右双腿（带短裤、小腿与小白球鞋，髋部轴心摆动）
  const makeLeg = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 0.62, 0);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.105, 0.28, 7), shortMat);
    thigh.position.y = -0.14;
    const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.078, 0.30, 7), skinMat);
    calf.position.y = -0.42;
    calf.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.10, 0.27), shoeMat);
    shoe.position.set(0, -0.58, 0.05);
    p.add(thigh, calf, shoe);
    return p;
  };
  const legL = makeLeg(-0.14);
  const legR = makeLeg(0.14);

  // 球衣上身
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.32, 0.78, 8), shirtMat);
  torso.position.y = 1.00;
  torso.castShadow = true;

  // 左右双臂（带球衣短袖、手臂与小手，肩部轴心自然摆动！）
  const makeArm = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 1.30, 0);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.08, 0.22, 6), shirtMat);
    sleeve.position.y = -0.10;
    const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.062, 0.36, 6), skinMat);
    fore.position.y = -0.36;
    fore.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.068, 6, 6), skinMat);
    hand.position.y = -0.56;
    p.add(sleeve, fore, hand);
    return p;
  };
  const armL = makeArm(-0.34);
  const armR = makeArm(0.34);

  // 小红领巾点缀
  const scarf = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.32, 4),
    new THREE.MeshLambertMaterial({ color: 0xe22c24 })
  );
  scarf.rotation.x = Math.PI;
  scarf.position.set(0, 1.32, 0.22);

  // 头部与头发
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.29, 8, 8), skinMat);
  head.position.y = 1.66;
  head.castShadow = true;

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55),
    new THREE.MeshLambertMaterial({ color: 0x23201e })
  );
  hair.position.y = 1.71;

  g.add(legL, legR, torso, armL, armR, scarf, head, hair);
  g.userData.legL = legL;
  g.userData.legR = legR;
  g.userData.armL = armL;
  g.userData.armR = armR;
  g.scale.setScalar(1.05);
  return g;
}

/**
 * 构建清晰可见的黑白足球
 */
export function buildSoccerBall() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 128, 64);
  ctx.fillStyle = '#1e2226';
  for (let y = 8; y < 64; y += 22) {
    for (let x = ((y / 22) % 2) * 14; x < 128; x += 28) {
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 12, 12),
    new THREE.MeshLambertMaterial({ map: tex })
  );
  ball.castShadow = true;
  return ball;
}

/**
 * 构建打篮球的卡通球员（完整双臂、小手、球衣短袖、双腿与小白球鞋）
 */
export function buildBasketballPlayer(shirtHex = 0xd94b38, shortHex = 0x2a343d, scale = 1.05) {
  const g = new THREE.Group();
  const legMat = new THREE.MeshLambertMaterial({ color: shortHex });
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xf1cfa8 });
  const shirtMat = new THREE.MeshLambertMaterial({ color: shirtHex });
  const shoeMat = new THREE.MeshLambertMaterial({ color: 0xf4f1e8 });

  const makeLeg = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 0.64, 0);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.105, 0.28, 7), legMat);
    thigh.position.y = -0.14;
    const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.08, 0.32, 7), skinMat);
    calf.position.y = -0.44;
    calf.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.10, 0.28), shoeMat);
    shoe.position.set(0, -0.60, 0.05);
    p.add(thigh, calf, shoe);
    return p;
  };
  const legL = makeLeg(-0.14);
  const legR = makeLeg(0.14);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.33, 0.84, 8), shirtMat);
  torso.position.y = 1.04;
  torso.castShadow = true;

  // 双臂（肩部轴心：带短袖、手臂与手掌，运球/防守/投篮时灵活挥动）
  const makeArm = (side) => {
    const p = new THREE.Group();
    p.position.set(side * 0.35, 1.36, 0.04);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.08, 0.20, 6), shirtMat);
    sleeve.position.y = -0.09;
    const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.065, 0.40, 6), skinMat);
    fore.position.y = -0.36;
    fore.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.072, 6, 6), skinMat);
    hand.position.y = -0.58;
    p.add(sleeve, fore, hand);
    p.rotation.z = -side * 0.20;
    return p;
  };
  const armL = makeArm(-1);
  const armR = makeArm(1);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), skinMat);
  head.position.y = 1.69;
  head.castShadow = true;

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.29, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.52),
    new THREE.MeshLambertMaterial({ color: 0x221f1d })
  );
  hair.position.y = 1.74;

  g.add(legL, legR, torso, armL, armR, head, hair);
  g.userData.legL = legL;
  g.userData.legR = legR;
  g.userData.armL = armL;
  g.userData.armR = armR;
  g.scale.setScalar(scale);
  return g;
}

/**
 * 构建经典橙色带黑筋线篮球
 */
export function buildBasketball() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e06924';
  ctx.fillRect(0, 0, 128, 64);
  ctx.strokeStyle = '#2a1d15';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 32);
  ctx.lineTo(128, 32);
  ctx.moveTo(32, 0);
  ctx.lineTo(32, 64);
  ctx.moveTo(96, 0);
  ctx.lineTo(96, 64);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 10, 10),
    new THREE.MeshLambertMaterial({ map: tex })
  );
  ball.castShadow = true;
  return ball;
}

/**
 * 构建 80/90 年代经典老式国营公交车（红白涂装 / 蓝白涂装）
 * 车头朝向 +Z，长 11.2m × 宽 3.0m × 高 3.65m，含车顶换气天窗、大耳朵后视镜、
 * 路线牌箱、可旋转车轮、傍晚自动亮起的车厢暖光与圆大灯光束
 */
export function buildVintageBus(colorScheme = 'red') {
  const isRed = colorScheme !== 'blue';
  const palette = isRed
    ? {
        lower: '#c63b2d',
        lowerHex: 0xc63b2d,
        skirt: '#8f281e',
        skirtHex: 0x8f281e,
        upper: '#f4efe2',
        upperHex: 0xf4efe2,
        stripe: '#f6eedb',
        routeText: '1路  呼市机床附件厂',
        sideText: '呼和浩特公交 · 1路',
        signTextColor: '#b52b1e'
      }
    : {
        lower: '#2d6aa6',
        lowerHex: 0x2d6aa6,
        skirt: '#1e4a76',
        skirtHex: 0x1e4a76,
        upper: '#f4efe2',
        upperHex: 0xf4efe2,
        stripe: '#f6eedb',
        routeText: '班车  呼市机床附件厂',
        sideText: '附件厂通勤班车',
        signTextColor: '#1e548a'
      };

  const g = new THREE.Group();
  const bodyGroup = new THREE.Group();
  g.add(bodyGroup);

  const litMaterials = [];
  const headlightCones = [];

  // 1) 生成带推拉铝合金窗、折叠车门、复古腰线与傍晚车厢暖光的侧面贴图
  const makeSideTextures = (hasDoors) => {
    const w = 512;
    const h = 192;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');

    const ec = document.createElement('canvas');
    ec.width = w;
    ec.height = h;
    const ectx = ec.getContext('2d');
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, w, h);

    // 上半奶白 + 下半红/蓝主色 + 底裙深色
    ctx.fillStyle = palette.upper;
    ctx.fillRect(0, 0, w, 98);
    ctx.fillStyle = palette.lower;
    ctx.fillRect(0, 98, w, 68);
    ctx.fillStyle = palette.skirt;
    ctx.fillRect(0, 166, w, 26);

    // 经典双细腰装饰条
    ctx.fillStyle = palette.stripe;
    ctx.fillRect(0, 106, w, 6);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.fillRect(0, 115, w, 2);

    // 车腰标语小字
    ctx.fillStyle = '#faf3e2';
    ctx.font = 'bold 17px "Microsoft YaHei", "SimHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(palette.sideText, w * 0.5, 140);

    // 绘制一排老式铝合金推拉车窗（若右侧有门，首尾两格为上下折叠门）
    const winCount = 7;
    const marginX = 20;
    const gap = 10;
    const winW = (w - marginX * 2 - gap * (winCount - 1)) / winCount;
    for (let i = 0; i < winCount; i++) {
      const wx = marginX + i * (winW + gap);
      const isDoor = hasDoors && (i === 0 || i === 4);
      if (isDoor) {
        // 复古四折上下车门
        ctx.fillStyle = palette.upper;
        ctx.fillRect(wx, 18, winW, 152);
        ctx.fillStyle = palette.lower;
        ctx.fillRect(wx, 98, winW, 72);
        ctx.strokeStyle = '#474c52';
        ctx.lineWidth = 3;
        ctx.strokeRect(wx + 1, 19, winW - 2, 150);
        // 折叠门中缝
        ctx.beginPath();
        ctx.moveTo(wx + winW * 0.5, 19);
        ctx.lineTo(wx + winW * 0.5, 169);
        ctx.stroke();
        // 门上双窄玻璃窗
        for (let k = 0; k < 2; k++) {
          const dx = wx + 5 + k * (winW * 0.5 - 2);
          const dw = winW * 0.5 - 8;
          ctx.fillStyle = '#334857';
          ctx.fillRect(dx, 26, dw, 66);
          ctx.fillStyle = 'rgba(210,235,248,0.22)';
          ctx.fillRect(dx + 2, 28, dw - 4, 22);
          ectx.fillStyle = '#ffd984';
          ectx.fillRect(dx + 1, 27, dw - 2, 64);
        }
      } else {
        // 外框（银灰铝合金）
        ctx.fillStyle = '#cfd4d8';
        ctx.fillRect(wx - 2, 22, winW + 4, 68);
        // 玻璃本体
        ctx.fillStyle = '#2d4150';
        ctx.fillRect(wx + 2, 26, winW - 4, 60);
        // 玻璃高光与上方气窗横档
        ctx.fillStyle = 'rgba(218, 238, 250, 0.24)';
        ctx.fillRect(wx + 3, 27, winW - 6, 17);
        ctx.fillStyle = '#aeb6bc';
        ctx.fillRect(wx + 1, 45, winW - 2, 3);
        ctx.fillRect(wx + winW * 0.5 - 1, 47, 2, 39);
        // 夜间车厢暖黄透光
        ectx.fillStyle = '#ffd67a';
        ectx.fillRect(wx + 3, 27, winW - 6, 58);
      }
    }

    // 前后轮拱黑橡胶护眉
    [118, w - 118].forEach((cx) => {
      ctx.fillStyle = '#232629';
      ctx.beginPath();
      ctx.arc(cx, h, 34, Math.PI, 0);
      ctx.fill();
    });

    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    const emap = new THREE.CanvasTexture(ec);
    emap.colorSpace = THREE.SRGBColorSpace;
    return { map, emap };
  };

  // 2) 车头复古路线牌箱贴图
  const makeRouteSignTexture = () => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 48;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fffaf0';
    ctx.fillRect(0, 0, 256, 48);
    ctx.strokeStyle = '#3d4248';
    ctx.lineWidth = 5;
    ctx.strokeRect(2, 2, 252, 44);
    ctx.fillStyle = palette.signTextColor;
    ctx.font = 'bold 24px "Microsoft YaHei", "SimHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(palette.routeText, 128, 25);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  };

  const rightTex = makeSideTextures(true);
  const leftTex = makeSideTextures(false);
  const rightMat = new THREE.MeshLambertMaterial({
    map: rightTex.map,
    emissive: 0xffd578,
    emissiveMap: rightTex.emap,
    emissiveIntensity: 0
  });
  const leftMat = new THREE.MeshLambertMaterial({
    map: leftTex.map,
    emissive: 0xffd578,
    emissiveMap: leftTex.emap,
    emissiveIntensity: 0
  });
  litMaterials.push(rightMat, leftMat);

  const upperMat = new THREE.MeshLambertMaterial({ color: palette.upperHex });
  const lowerMat = new THREE.MeshLambertMaterial({ color: palette.lowerHex });
  const skirtMat = new THREE.MeshLambertMaterial({ color: palette.skirtHex });
  const chromeMat = new THREE.MeshLambertMaterial({ color: 0xd5dade });
  const darkMetalMat = new THREE.MeshLambertMaterial({ color: 0x31363c });
  const glassMat = new THREE.MeshLambertMaterial({
    color: 0x2b4050,
    emissive: 0xffd580,
    emissiveIntensity: 0
  });
  litMaterials.push(glassMat);

  // 主车体尺寸（长 11.2m × 宽 2.95m × 高 2.75m，离地 0.65m）
  const L = 11.2;
  const W = 2.95;
  const H = 2.72;
  const baseY = 0.65;

  // 多材质主车厢（+X 右侧带上下车门，-X 左侧纯车窗，顶/底/前后用纯色基底再叠加 3D 细节）
  const chassisMats = [
    leftMat,   // +X（朝车头 +Z 看时左侧，因 Three.js 右手系 +X 为车左、-X 为车右）
    rightMat,  // -X（右侧靠路边上下车门！）
    upperMat,  // +Y 车顶
    darkMetalMat, // -Y 底盘
    upperMat,  // +Z 车头基底
    upperMat   // -Z 车尾基底
  ];
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(W, H, L), chassisMats);
  mainBody.position.y = baseY + H / 2;
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  addOutline(mainBody, 0x2a2622, 0.25);
  bodyGroup.add(mainBody);

  // 车头/车尾下半部复古涂装面与装饰腰线
  const frontLower = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 1.25, 0.14), lowerMat);
  frontLower.position.set(0, baseY + 0.72, L / 2 + 0.02);
  const frontSkirt = new THREE.Mesh(new THREE.BoxGeometry(W + 0.05, 0.34, 0.16), skirtMat);
  frontSkirt.position.set(0, baseY + 0.17, L / 2 + 0.03);
  const frontStripe = new THREE.Mesh(new THREE.BoxGeometry(W + 0.06, 0.1, 0.16), upperMat);
  frontStripe.position.set(0, baseY + 1.22, L / 2 + 0.03);

  const rearLower = frontLower.clone();
  rearLower.position.z = -L / 2 - 0.02;
  const rearSkirt = frontSkirt.clone();
  rearSkirt.position.z = -L / 2 - 0.03;
  const rearStripe = frontStripe.clone();
  rearStripe.position.z = -L / 2 - 0.03;
  bodyGroup.add(frontLower, frontSkirt, frontStripe, rearLower, rearSkirt, rearStripe);

  // 略带弧度的经典奶油白车顶 + 3 个凸起换气天窗盖
  const roofCap = new THREE.Mesh(new THREE.BoxGeometry(W - 0.22, 0.24, L - 0.24), upperMat);
  roofCap.position.y = baseY + H + 0.12;
  roofCap.castShadow = true;
  addOutline(roofCap, 0x3b3630, 0.2);
  bodyGroup.add(roofCap);

  [-3.2, 0, 3.1].forEach((vz) => {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 0.95), upperMat);
    vent.position.set(0, baseY + H + 0.3, vz);
    vent.rotation.x = -0.08;
    addOutline(vent, 0x4b4640, 0.22);
    bodyGroup.add(vent);
  });

  // 车头双片对开前挡风玻璃 + 中竖柱 + 两支小雨刮
  [-0.64, 0.64].forEach((wx) => {
    const pane = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.92, 0.08), glassMat);
    pane.position.set(wx, baseY + 1.88, L / 2 + 0.04);
    bodyGroup.add(pane);
    const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.45, 0.04), darkMetalMat);
    wiper.position.set(wx - 0.18, baseY + 1.62, L / 2 + 0.1);
    wiper.rotation.z = -0.45;
    bodyGroup.add(wiper);
  });
  const pillarMid = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.96, 0.1), upperMat);
  pillarMid.position.set(0, baseY + 1.88, L / 2 + 0.05);
  bodyGroup.add(pillarMid);

  // 额头路线牌箱（傍晚自发光）
  const routeSignMat = new THREE.MeshLambertMaterial({
    map: makeRouteSignTexture(),
    emissive: 0xffe4a8,
    emissiveIntensity: 0
  });
  litMaterials.push(routeSignMat);
  const signBox = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.34, 0.12), darkMetalMat);
  signBox.position.set(0, baseY + 2.52, L / 2 + 0.04);
  const signFace = new THREE.Mesh(new THREE.PlaneGeometry(1.82, 0.28), routeSignMat);
  signFace.position.set(0, baseY + 2.52, L / 2 + 0.11);
  bodyGroup.add(signBox, signFace);

  // 前脸复古散热百叶格栅 + 镀铬菱形车标
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.44, 0.08), darkMetalMat);
  grille.position.set(0, baseY + 0.68, L / 2 + 0.08);
  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.06), chromeMat);
  badge.rotation.z = Math.PI / 4;
  badge.position.set(0, baseY + 1.05, L / 2 + 0.1);
  bodyGroup.add(grille, badge);

  // 左右一对经典圆大灯 + 转向灯 + 傍晚前照柔光光锥
  const headlightMat = new THREE.MeshLambertMaterial({
    color: 0xfff8dc,
    emissive: 0xffe08a,
    emissiveIntensity: 0
  });
  litMaterials.push(headlightMat);
  const amberMat = new THREE.MeshLambertMaterial({ color: 0xe68d28 });
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xffe8a6,
    transparent: true,
    opacity: 0.16,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  [-1.02, 1.02].forEach((lx) => {
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.1, 14), chromeMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(lx, baseY + 0.68, L / 2 + 0.08);
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 14), headlightMat);
    lamp.rotation.x = Math.PI / 2;
    lamp.position.set(lx, baseY + 0.68, L / 2 + 0.09);
    const turn = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.08), amberMat);
    turn.position.set(lx * 1.18, baseY + 0.94, L / 2 + 0.08);
    bodyGroup.add(rim, lamp, turn);

    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.75, 7.2, 12, 1, true), coneMat);
    cone.rotation.x = -Math.PI / 2 - 0.08;
    cone.position.set(lx, baseY + 0.42, L / 2 + 3.7);
    cone.visible = false;
    headlightCones.push(cone);
    bodyGroup.add(cone);
  });

  // 两侧老式「大耳朵」长杆后视镜
  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.05), darkMetalMat);
    arm.position.set(side * (W / 2 + 0.2), baseY + 2.1, L / 2 + 0.12);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.44, 0.22), darkMetalMat);
    mirror.position.set(side * (W / 2 + 0.42), baseY + 1.92, L / 2 + 0.18);
    bodyGroup.add(arm, mirror);
  });

  // 车尾三格后窗 + 红色双尾灯
  [-0.85, 0, 0.85].forEach((rx) => {
    const rWin = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.78, 0.08), glassMat);
    rWin.position.set(rx, baseY + 1.88, -L / 2 - 0.04);
    bodyGroup.add(rWin);
  });
  const tailMat = new THREE.MeshLambertMaterial({
    color: 0xd93226,
    emissive: 0xff3b28,
    emissiveIntensity: 0
  });
  litMaterials.push(tailMat);
  [-1.08, 1.08].forEach((tx) => {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.1), tailMat);
    tail.position.set(tx, baseY + 0.74, -L / 2 - 0.08);
    bodyGroup.add(tail);
  });

  // 前后银灰弧形保险杠
  const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(W + 0.18, 0.26, 0.26), chromeMat);
  frontBumper.position.set(0, baseY + 0.12, L / 2 + 0.16);
  const rearBumper = frontBumper.clone();
  rearBumper.position.z = -L / 2 - 0.16;
  bodyGroup.add(frontBumper, rearBumper);

  // 4 个实体旋转橡胶轮胎（带银白轮毂与十字辐条，滚动清晰可见）
  const tireMat = new THREE.MeshLambertMaterial({ color: 0x222528 });
  const hubMat = new THREE.MeshLambertMaterial({ color: 0xd8dcd6 });
  const wheels = [];
  const wheelCoords = [
    [-W / 2 + 0.06, 0.62, 3.35],
    [W / 2 - 0.06, 0.62, 3.35],
    [-W / 2 + 0.06, 0.62, -3.25],
    [W / 2 - 0.06, 0.62, -3.25]
  ];
  wheelCoords.forEach(([wx, wy, wz]) => {
    const wg = new THREE.Group();
    wg.position.set(wx, wy, wz);

    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.36, 16), tireMat);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.4, 12), hubMat);
    hub.rotation.z = Math.PI / 2;

    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.1), darkMetalMat);
    wg.add(tire, hub, spoke);
    g.add(wg);
    wheels.push(wg);
  });

  g.userData.bodyGroup = bodyGroup;
  g.userData.wheels = wheels;
  g.userData.litMaterials = litMaterials;
  g.userData.headlightCones = headlightCones;
  return g;
}

/**
 * 构建 80/90 年代大院里玩耍的卡通童年小朋友（支持双马尾/小裙子/鸭舌帽，带可动四肢与头部）
 */
export function buildPlayChild(opts = {}) {
  const {
    shirtHex = 0xe05242,
    pantsHex = 0x2e4a6b,
    isGirl = false,
    hasCap = false,
    capHex = 0xe8b538,
    scale = 1.0
  } = opts;

  const g = new THREE.Group();
  const root = new THREE.Group();
  g.add(root);

  const skinMat = new THREE.MeshLambertMaterial({ color: 0xf4d2ab });
  const shirtMat = new THREE.MeshLambertMaterial({ color: shirtHex });
  const pantsMat = new THREE.MeshLambertMaterial({ color: pantsHex });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0x231f1d });
  const shoeMat = new THREE.MeshLambertMaterial({ color: 0xf4f1e8 }); // 经典小白球鞋

  // 左右双腿（旋转轴在髋部，便于奔跑、蹲下与跳皮筋抬腿）
  const makeLeg = (xOff) => {
    const pivot = new THREE.Group();
    pivot.position.set(xOff, 0.56, 0);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.085, 0.50, 7), pantsMat);
    leg.position.y = -0.25;
    leg.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.28), shoeMat);
    shoe.position.set(0, -0.50, 0.05);
    pivot.add(leg, shoe);
    return pivot;
  };
  const legL = makeLeg(-0.13);
  const legR = makeLeg(0.13);
  root.add(legL, legR);

  // 上身躯干（女孩带小百褶裙摆）
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.64, 8), shirtMat);
  torso.position.y = 0.88;
  torso.castShadow = true;
  root.add(torso);

  if (isGirl) {
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.34, 10), pantsMat);
    skirt.position.y = 0.62;
    skirt.castShadow = true;
    root.add(skirt);
  }

  // 左右双臂（旋转轴在肩部，便于摇绳、蒙眼数数、挥手与奔跑）
  const makeArm = (xOff) => {
    const pivot = new THREE.Group();
    pivot.position.set(xOff, 1.12, 0);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.075, 0.22, 6), shirtMat);
    sleeve.position.y = -0.10;
    const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.062, 0.34, 6), skinMat);
    fore.position.y = -0.34;
    fore.castShadow = true;
    pivot.add(sleeve, fore);
    return pivot;
  };
  const armL = makeArm(-0.30);
  const armR = makeArm(0.30);
  root.add(armL, armR);

  // 头部（含发顶、小女孩双马尾/红头绳，或小男孩鸭舌帽）
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.44, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), skinMat);
  head.castShadow = true;
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.295, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hair.position.y = 0.04;
  headGroup.add(head, hair);

  if (isGirl) {
    // 俏皮双羊角小辫 + 红头绳
    const tieMat = new THREE.MeshLambertMaterial({ color: 0xe63932 });
    [-1, 1].forEach((s) => {
      const tie = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 6), tieMat);
      tie.position.set(s * 0.28, 0.08, -0.04);
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.11, 7, 7), hairMat);
      bun.position.set(s * 0.36, 0.02, -0.06);
      bun.scale.set(0.85, 1.25, 0.85);
      headGroup.add(tie, bun);
    });
  } else if (hasCap) {
    const capMat = new THREE.MeshLambertMaterial({ color: capHex });
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.29, 0.14, 10), capMat);
    crown.position.y = 0.22;
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 0.22), capMat);
    brim.position.set(0, 0.17, 0.24);
    headGroup.add(crown, brim);
  }
  root.add(headGroup);

  g.userData = { root, legL, legR, armL, armR, headGroup };
  g.scale.setScalar(scale * 1.12); // 略微放大至鸟瞰与胡同漫步皆清晰醒目的微缩比例
  return g;
}

/**
 * 构建大院里排队买电影票的 80/90 年代成年居民（蓝工装/灰中山装/花衫，带可动手臂与头部）
 */
export function buildQueueAdult(opts = {}) {
  const {
    shirtHex = 0x3b638a,
    pantsHex = 0x2c3642,
    isWoman = false,
    scale = 1.0
  } = opts;

  const g = new THREE.Group();
  const root = new THREE.Group();
  g.add(root);

  const skinMat = new THREE.MeshLambertMaterial({ color: 0xf1cfa8 });
  const shirtMat = new THREE.MeshLambertMaterial({ color: shirtHex });
  const pantsMat = new THREE.MeshLambertMaterial({ color: pantsHex });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0x24201e });

  const makeLeg = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 0.78, 0);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.78, 7), pantsMat);
    leg.position.y = -0.39;
    leg.castShadow = true;
    p.add(leg);
    return p;
  };
  const legL = makeLeg(-0.15);
  const legR = makeLeg(0.15);
  root.add(legL, legR);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.88, 8), shirtMat);
  torso.position.y = 1.22;
  torso.castShadow = true;
  root.add(torso);

  const makeArm = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 1.56, 0);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.72, 6), shirtMat);
    arm.position.y = -0.34;
    arm.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 6, 6), skinMat);
    hand.position.y = -0.72;
    p.add(arm, hand);
    return p;
  };
  const armL = makeArm(-0.40);
  const armR = makeArm(0.40);
  root.add(armL, armR);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.94, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.31, 10, 10), skinMat);
  head.castShadow = true;
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.325, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hair.position.y = 0.04;
  headGroup.add(head, hair);
  if (isWoman) {
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.13, 7, 7), hairMat);
    bun.position.set(0, -0.02, -0.32);
    headGroup.add(bun);
  }
  root.add(headGroup);

  g.userData = { root, legL, legR, armL, armR, headGroup };
  g.scale.setScalar(scale * 1.1);
  return g;
}

/**
 * 构建 80/90 年代学校门前「卖冰棍老奶奶」+ 白色木保温冰棍箱（盖厚棉被、刷「冰棍」大字）+ 摇蒲扇
 * variant: 'bench' (坐小马扎 + 木架冰棍箱) | 'cart' (二轮手推冰棍小车)
 */
export function buildPopsicleGranny(variant = 'bench') {
  const g = new THREE.Group();

  const skinMat = new THREE.MeshLambertMaterial({ color: 0xefd0aa });
  const shirtHex = variant === 'bench' ? 0x48647a : 0x7b4c58; // 复古蓝布衫 / 暗枣红老布衫
  const shirtMat = new THREE.MeshLambertMaterial({ color: shirtHex });
  const apronMat = new THREE.MeshLambertMaterial({ color: 0xece6d8 });
  const pantsMat = new THREE.MeshLambertMaterial({ color: 0x2c343d });
  const silverHairMat = new THREE.MeshLambertMaterial({ color: 0xd8dce0 }); // 银白慈祥发髻
  const woodMat = new THREE.MeshLambertMaterial({ color: 0xa67a52 });
  const boxWhiteMat = new THREE.MeshLambertMaterial({ color: 0xf6f3ea });
  const quiltMat = new THREE.MeshLambertMaterial({ color: variant === 'bench' ? 0xeef3f7 : 0xf4e3cf });
  const fanMat = new THREE.MeshLambertMaterial({ color: 0xdcc07a }); // 经典大蒲扇

  // 1) 白色木保温冰棍箱（+Z 朝前，面向买冰棍的孩子）
  const boxGroup = new THREE.Group();
  boxGroup.position.set(0, 0, 0.92);

  if (variant === 'cart') {
    // 老式二轮手推木冰棍小车（两轮 + 木推把）
    const wheelMat = new THREE.MeshLambertMaterial({ color: 0x26292d });
    [-0.56, 0.56].forEach((wx) => {
      const w = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.055, 6, 14), wheelMat);
      w.rotation.y = Math.PI / 2;
      w.position.set(wx, 0.34, 0);
      w.castShadow = true;
      boxGroup.add(w);
    });
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.48, 6), woodMat);
    leg.position.set(0, 0.24, -0.45);
    boxGroup.add(leg);
    // 车后双推把
    [-0.36, 0.36].forEach((hx) => {
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.72, 6), woodMat);
      handle.rotation.x = Math.PI / 2 - 0.28;
      handle.position.set(hx, 0.78, -0.62);
      boxGroup.add(handle);
    });
  } else {
    // 四腿稳固老木支架
    [[-0.42, -0.30], [0.42, -0.30], [-0.42, 0.30], [0.42, 0.30]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.08), woodMat);
      leg.position.set(lx, 0.26, lz);
      leg.castShadow = true;
      boxGroup.add(leg);
    });
  }

  // 保温白木冰棍箱主体（前后左右刷经典红字「冰棍」）
  const boxH = 0.68;
  const boxY = 0.52 + boxH / 2;
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.02, boxH, 0.76), boxWhiteMat);
  box.position.y = boxY;
  box.castShadow = true;
  addOutline(box);
  boxGroup.add(box);

  const iceSignTex = createSignTexture('冰  棍', '#f7f4eb', '#c82b22');
  const iceSignMat = new THREE.MeshBasicMaterial({ map: iceSignTex, side: THREE.DoubleSide });
  const signF = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.42), iceSignMat);
  signF.position.set(0, boxY, 0.39);
  const signL = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.40), iceSignMat);
  signL.position.set(-0.52, boxY, 0);
  signL.rotation.y = -Math.PI / 2;
  const signR = signL.clone();
  signR.position.x = 0.52;
  signR.rotation.y = Math.PI / 2;
  boxGroup.add(signF, signL, signR);

  // 箱顶盖着的厚棉被（保温老冰棍的灵魂细节！）
  const quilt = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.14, 0.82), quiltMat);
  quilt.position.set(0, boxY + boxH / 2 + 0.06, 0);
  quilt.castShadow = true;
  addOutline(quilt);
  boxGroup.add(quilt);
  g.add(boxGroup);

  // 2) 老奶奶本体（坐小木凳 或 站推车后，右手拿大蒲扇缓缓扇风）
  const granny = new THREE.Group();
  const isSeated = (variant === 'bench');

  if (isSeated) {
    // 老木小板凳 / 小马扎
    const stoolTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.42), woodMat);
    stoolTop.position.set(0, 0.52, -0.15);
    const stoolLegL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.36), woodMat);
    stoolLegL.position.set(-0.24, 0.26, -0.15);
    const stoolLegR = stoolLegL.clone();
    stoolLegR.position.x = 0.24;
    g.add(stoolTop, stoolLegL, stoolLegR);
    granny.position.set(0, -0.24, -0.15);
  } else {
    granny.position.set(0, 0, -0.18);
  }

  // 双腿
  [-0.14, 0.14].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.68, 7), pantsMat);
    leg.position.set(lx, isSeated ? 0.54 : 0.34, isSeated ? 0.18 : 0);
    if (isSeated) leg.rotation.x = -0.65;
    granny.add(leg);
  });

  // 上身老布衫 + 围裙
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.82, 8), shirtMat);
  torso.position.y = 1.06;
  torso.castShadow = true;
  const apron = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.08), apronMat);
  apron.position.set(0, 0.96, 0.30);
  granny.add(torso, apron);

  // 左手自然垂放，右手握着大蒲扇！
  const armL = new THREE.Group();
  armL.position.set(-0.36, 1.38, 0);
  const aLm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.62, 6), shirtMat);
  aLm.position.y = -0.30;
  armL.add(aLm);
  armL.rotation.x = -0.35;

  const armR = new THREE.Group();
  armR.position.set(0.36, 1.38, 0);
  const aRm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.62, 6), shirtMat);
  aRm.position.y = -0.30;
  armR.add(aRm);
  // 经典大蒲扇（扇柄 + 圆形芭蕉扇面）
  const fanGroup = new THREE.Group();
  fanGroup.position.set(0, -0.62, 0.08);
  const fanStick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.28, 5), woodMat);
  fanStick.rotation.x = Math.PI / 2;
  fanStick.position.z = 0.12;
  const fanBlade = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.03, 12), fanMat);
  fanBlade.rotation.z = Math.PI / 2;
  fanBlade.position.set(0, 0.04, 0.32);
  fanGroup.add(fanStick, fanBlade);
  armR.add(fanGroup);
  armR.rotation.x = -0.95;
  granny.add(armL, armR);

  // 慈祥头部 + 银白盘发小发髻
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.72, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.29, 10, 10), skinMat);
  head.castShadow = true;
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.305, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.58),
    silverHairMat
  );
  hair.position.y = 0.04;
  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), silverHairMat);
  bun.position.set(0, 0.02, -0.30);
  headGroup.add(head, hair, bun);
  granny.add(headGroup);

  g.add(granny);
  g.userData = { armR, fanGroup, headGroup };
  g.scale.setScalar(1.12);
  return g;
}

/**
 * 构建街上「推三轮买煤」的经典老式平板三轮煤车（满车黑煤块与蜂窝煤 + 铁煤铲）+ 车后推车居民
 * 车头朝向 +Z
 */
export function buildCoalTrikePusher(shirtHex = 0x455a6e) {
  const g = new THREE.Group();

  const frameMat = new THREE.MeshLambertMaterial({ color: 0x2f353b });
  const tireMat = new THREE.MeshLambertMaterial({ color: 0x1e2124 });
  const woodBedMat = new THREE.MeshLambertMaterial({ color: 0x7a5c40 });
  const coalMat = new THREE.MeshLambertMaterial({ color: 0x1f2226 });
  const coalBrightMat = new THREE.MeshLambertMaterial({ color: 0x2f343a });
  const briquetteMat = new THREE.MeshLambertMaterial({ color: 0x3b3f44 }); // 蜂窝煤
  const skinMat = new THREE.MeshLambertMaterial({ color: 0xefd0aa });
  const shirtMat = new THREE.MeshLambertMaterial({ color: shirtHex });
  const pantsMat = new THREE.MeshLambertMaterial({ color: 0x262e38 });

  const wheels = [];
  const makeWheel = (r, x, y, z) => {
    const wg = new THREE.Group();
    wg.position.set(x, y, z);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(r, 0.065, 6, 14), tireMat);
    tire.rotation.y = Math.PI / 2;
    tire.castShadow = true;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.08, r * 1.8, 0.06), frameMat);
    const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, r * 1.8), frameMat);
    wg.add(tire, spoke, spoke2);
    g.add(wg);
    wheels.push(wg);
  };

  // 1) 三轮平板煤车（前双大轮 + 后单轮，车斗装满黑煤与蜂窝煤）
  makeWheel(0.46, -0.78, 0.46, 0.85);
  makeWheel(0.46,  0.78, 0.46, 0.85);
  makeWheel(0.32,  0.00, 0.32, -0.68);

  // 车厢木板底盘与四面低木帮
  const bed = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.14, 1.95), woodBedMat);
  bed.position.set(0, 0.66, 0.65);
  bed.castShadow = true;
  addOutline(bed);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.44, 1.95), woodBedMat);
  sideL.position.set(-0.68, 0.92, 0.65);
  const sideR = sideL.clone();
  sideR.position.x = 0.68;
  const sideF = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.44, 0.10), woodBedMat);
  sideF.position.set(0, 0.92, 1.60);
  const sideB = sideF.clone();
  sideB.position.z = -0.30;
  g.add(bed, sideL, sideR, sideF, sideB);

  // 车斗里冒尖的乌黑大煤堆（立体多峰黑煤块）
  const mound1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 1), coalMat);
  mound1.scale.set(1.05, 0.72, 1.15);
  mound1.position.set(-0.08, 1.06, 0.92);
  mound1.castShadow = true;
  const mound2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.52, 0), coalBrightMat);
  mound2.scale.set(1.1, 0.62, 0.95);
  mound2.position.set(0.24, 1.02, 0.36);
  mound2.castShadow = true;
  g.add(mound1, mound2);

  // 车尾整齐码放的两叠经典蜂窝煤（一眼认出买煤！）
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const bq = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.18, 10), briquetteMat);
      bq.position.set(-0.36 + col * 0.32, 0.84 + row * 0.19, -0.05);
      bq.castShadow = true;
      g.add(bq);
    }
  }

  // 斜插在煤堆上的一把铁煤铲
  const shovelHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.15, 6), woodBedMat);
  shovelHandle.position.set(0.42, 1.48, 0.62);
  shovelHandle.rotation.z = -0.38;
  shovelHandle.rotation.x = 0.22;
  const shovelBlade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.36), frameMat);
  shovelBlade.position.set(0.22, 1.06, 0.78);
  shovelBlade.rotation.x = 0.3;
  g.add(shovelHandle, shovelBlade);

  // 车后双推把铁架
  [-0.50, 0.50].forEach((hx) => {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.92, 6), frameMat);
    bar.rotation.x = Math.PI / 2 - 0.36;
    bar.position.set(hx, 0.98, -0.68);
    g.add(bar);
  });

  // 2) 车后弯腰推车的买煤居民（可动双腿交替迈步）
  const pusher = new THREE.Group();
  pusher.position.set(0, 0, -1.28);

  const makeLeg = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 0.78, 0);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.10, 0.78, 7), pantsMat);
    leg.position.y = -0.39;
    leg.castShadow = true;
    p.add(leg);
    return p;
  };
  const legL = makeLeg(-0.16);
  const legR = makeLeg(0.16);

  const upper = new THREE.Group();
  upper.position.y = 0.78;
  upper.rotation.x = 0.24; // 推煤车微微前倾发力！

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.33, 0.86, 8), shirtMat);
  torso.position.y = 0.44;
  torso.castShadow = true;
  upper.add(torso);

  // 双臂向前伸直紧握车把
  [-0.36, 0.36].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.08, 0.72, 6), shirtMat);
    arm.position.set(ax, 0.62, 0.32);
    arm.rotation.x = -1.25;
    arm.castShadow = true;
    upper.add(arm);
  });

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.29, 10, 10), skinMat);
  head.position.y = 1.08;
  head.castShadow = true;
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.31, 0.14, 10),
    new THREE.MeshLambertMaterial({ color: 0x3b444d })
  );
  cap.position.y = 1.32;
  upper.add(head, cap);

  pusher.add(legL, legR, upper);
  g.add(pusher);

  g.userData = { wheels, legL, legR };
  g.scale.setScalar(1.12);
  return g;
}

/**
 * 构建街上往来步行的 80/90 年代大院行人（支持买菜提篮、帆布书包，双腿双臂自然摆动）
 */
export function buildStreetPedestrian(opts = {}) {
  const {
    shirtHex = 0x4b7496,
    pantsHex = 0x2c3642,
    isWoman = false,
    isElder = false,
    hasBasket = false,
    hasBag = false,
    scale = 1.0
  } = opts;

  const g = new THREE.Group();
  const root = new THREE.Group();
  g.add(root);

  const skinMat = new THREE.MeshLambertMaterial({ color: 0xf0cfa8 });
  const shirtMat = new THREE.MeshLambertMaterial({ color: shirtHex });
  const pantsMat = new THREE.MeshLambertMaterial({ color: pantsHex });
  const hairMat = new THREE.MeshLambertMaterial({ color: isElder ? 0xd2d6da : 0x231f1d });

  const makeLeg = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 0.78, 0);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.10, 0.78, 7), pantsMat);
    leg.position.y = -0.39;
    leg.castShadow = true;
    p.add(leg);
    return p;
  };
  const legL = makeLeg(-0.15);
  const legR = makeLeg(0.15);
  root.add(legL, legR);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.86, 8), shirtMat);
  torso.position.y = 1.21;
  torso.castShadow = true;
  root.add(torso);

  const makeArm = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 1.54, 0);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.68, 6), shirtMat);
    arm.position.y = -0.33;
    arm.castShadow = true;
    p.add(arm);
    return p;
  };
  const armL = makeArm(-0.38);
  const armR = makeArm(0.38);
  root.add(armL, armR);

  // 可选：复古竹/红塑料买菜小提篮（装满青菜红西红柿）
  if (hasBasket) {
    const basket = new THREE.Group();
    basket.position.set(0.06, -0.72, 0.08);
    const bBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.16, 0.28, 8),
      new THREE.MeshLambertMaterial({ color: 0xc98f4b })
    );
    const veg = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.17, 0),
      new THREE.MeshLambertMaterial({ color: 0x568d4c })
    );
    veg.position.y = 0.16;
    basket.add(bBody, veg);
    armR.add(basket);
  }

  // 可选：复古军绿帆布斜挎/双肩书包
  if (hasBag) {
    const bag = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.42, 0.18),
      new THREE.MeshLambertMaterial({ color: 0x5d7252 })
    );
    bag.position.set(0, 1.22, -0.34);
    root.add(bag);
  }

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.30, 10, 10), skinMat);
  head.position.y = 1.92;
  head.castShadow = true;
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.315, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hair.position.y = 1.96;
  root.add(head, hair);
  if (isWoman) {
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.12, 7, 7), hairMat);
    bun.position.set(0, 1.90, -0.30);
    root.add(bun);
  }

  g.userData = { root, legL, legR, armL, armR };
  g.scale.setScalar(scale * 1.08);
  return g;
}

export const ROAMER_STYLE_PRESETS = {
  admin: {
    label: '管理员装扮',
    badgeBg: '#2e9e7e',
    jacket: 0x2e9e7e,
    hat: 0xf2c94c,
    hatBand: 0xc94935,
    pants: 0x2a3b52,
    ring: 0xf2b84b
  },
  blue: {
    label: '天蓝工装',
    badgeBg: '#3b7bc4',
    jacket: 0x3b7bc4,
    hat: 0x295285,
    hatBand: 0xf6f3ea,
    pants: 0x253245,
    ring: 0x5c9ee6
  },
  red: {
    label: '砖红运动衫',
    badgeBg: '#c84b36',
    jacket: 0xc84b36,
    hat: 0xf4ead5,
    hatBand: 0x992b1c,
    pants: 0x2c3442,
    ring: 0xe36c58
  },
  orange: {
    label: '暖橘毛衣',
    badgeBg: '#de7c2c',
    jacket: 0xde7c2c,
    hat: 0xf6d88b,
    hatBand: 0x7d491e,
    pants: 0x3b4454,
    ring: 0xf29f4b
  },
  purple: {
    label: '丁香紫夹克',
    badgeBg: '#7a59a8',
    jacket: 0x7a59a8,
    hat: 0xf2e9fa,
    hatBand: 0x4e3575,
    pants: 0x2c3144,
    ring: 0x9f7fd1
  },
  khaki: {
    label: '复古卡其',
    badgeBg: '#a67f4c',
    jacket: 0xb58d58,
    hat: 0x4a634b,
    hatBand: 0x6b4728,
    pants: 0x383530,
    ring: 0xd1aa72
  },
  green: {
    label: '松绿校服',
    badgeBg: '#3a8a56',
    jacket: 0x3a8a56,
    hat: 0xf5dd7a,
    hatBand: 0x1e5c35,
    pants: 0x293b47,
    ring: 0x59ba7b
  }
};

/**
 * 构建在大院各标注地点间悠闲串门溜达的专属游览小人（支持管理员潘强招牌装扮 + 6 套老街坊复古装扮）
 */
export function buildRoamerPerson(styleKey = 'admin') {
  const preset = ROAMER_STYLE_PRESETS[styleKey] || ROAMER_STYLE_PRESETS.admin;
  const g = new THREE.Group();
  const root = new THREE.Group();
  g.add(root);

  const skinMat = new THREE.MeshLambertMaterial({ color: 0xf4d3ae });
  const jacketMat = new THREE.MeshLambertMaterial({ color: preset.jacket });
  const collarMat = new THREE.MeshLambertMaterial({ color: 0xfaf7ef });
  const pantsMat = new THREE.MeshLambertMaterial({ color: preset.pants });
  const shoeMat = new THREE.MeshLambertMaterial({ color: 0xf2eee6 });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0x221d1a });
  const hatMat = new THREE.MeshLambertMaterial({ color: preset.hat });
  const hatBandMat = new THREE.MeshLambertMaterial({ color: preset.hatBand });
  const bagMat = new THREE.MeshLambertMaterial({ color: 0x8f5b34 });

  // 脚底定位柔光圈（方便鸟瞰模式一眼找到谁在哪溜达）
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.68, 0.92, 24),
    new THREE.MeshBasicMaterial({
      color: preset.ring,
      transparent: true,
      opacity: styleKey === 'admin' ? 0.48 : 0.36,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.14;
  g.add(ring);

  // 独立双腿 + 小白休闲鞋
  const makeLeg = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 0.80, 0);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.105, 0.72, 8), pantsMat);
    leg.position.y = -0.36;
    leg.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.34), shoeMat);
    shoe.position.set(0, -0.73, 0.06);
    shoe.castShadow = true;
    p.add(leg, shoe);
    return p;
  };
  const legL = makeLeg(-0.155);
  const legR = makeLeg(0.155);
  root.add(legL, legR);

  // 上身薄荷青夹克 + 白立领 + 胸前拉链竖条
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.88, 9), jacketMat);
  torso.position.y = 1.24;
  torso.castShadow = true;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.12, 8), collarMat);
  collar.position.y = 1.70;
  const zipper = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.78, 0.04), collarMat);
  zipper.position.set(0, 1.24, 0.34);
  root.add(torso, collar, zipper);

  // 复古棕色斜挎帆布包（挂在左侧腰际 + 斜肩背带）
  const bag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.34), bagMat);
  bag.position.set(-0.37, 0.96, -0.02);
  bag.castShadow = true;
  const strap = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.96, 0.44), bagMat);
  strap.position.set(-0.04, 1.32, 0);
  strap.rotation.z = 0.56;
  root.add(bag, strap);

  // 独立左右双臂 + 小手
  const makeArm = (xOff) => {
    const p = new THREE.Group();
    p.position.set(xOff, 1.56, 0);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.082, 0.60, 7), jacketMat);
    sleeve.position.y = -0.30;
    sleeve.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 7), skinMat);
    hand.position.y = -0.63;
    p.add(sleeve, hand);
    return p;
  };
  const armL = makeArm(-0.40);
  const armR = makeArm(0.40);
  root.add(armL, armR);

  // 独立可转头部 + 明黄宽檐小草帽（红帽带）
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.96, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.31, 12, 12), skinMat);
  head.castShadow = true;
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.322, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.52),
    hairMat
  );
  hair.position.y = 0.03;
  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.54, 0.06, 14), hatMat);
  hatBrim.position.y = 0.22;
  hatBrim.castShadow = true;
  const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.33, 0.24, 12), hatMat);
  hatCrown.position.y = 0.35;
  hatCrown.castShadow = true;
  const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.335, 0.338, 0.07, 12), hatBandMat);
  hatBand.position.y = 0.27;
  headGroup.add(head, hair, hatBrim, hatCrown, hatBand);
  root.add(headGroup);

  g.userData = { root, legL, legR, armL, armR, headGroup, ring };
  g.scale.setScalar(1.28);
  return g;
}

/**
 * 构建玩家在大院中自由添置的 8 种复古 3D 小物件
 * propType: ugc_poplar | ugc_lawn | ugc_trashbin | ugc_bench | ugc_flowerbed | ugc_stonetable | ugc_lamp | ugc_bike
 */
export function buildUgcProp(item, worldSize, envRefs) {
  const g = new THREE.Group();
  const { x, z } = uvToWorld(item.u, item.v, worldSize);
  g.position.set(x, 0, z);
  g.rotation.y = item.rot || 0;
  g.userData = { kind: 'ugc_prop', id: item.id, item };

  const type = item.propType;

  if (type === 'ugc_poplar') {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.42, 3.8, 7),
      new THREE.MeshLambertMaterial({ color: 0x7b634b })
    );
    trunk.position.y = 1.9;
    trunk.castShadow = true;
    const crownMat = new THREE.MeshLambertMaterial({ color: 0x56874a });
    crownMat.userData = { summerColor: 0x56874a };
    if (envRefs && envRefs.foliageMaterials) envRefs.foliageMaterials.push(crownMat);
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.75, 5.2, 8), crownMat);
    c1.position.y = 5.4;
    c1.castShadow = true;
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(1.25, 3.8, 8), crownMat);
    c2.position.y = 7.8;
    c2.castShadow = true;
    g.add(trunk, c1, c2);
  } else if (type === 'ugc_lawn') {
    // 复古镶边小绿草坪（8m × 5.2m）
    const curb = new THREE.Mesh(
      new THREE.BoxGeometry(8.4, 0.24, 5.6),
      new THREE.MeshLambertMaterial({ color: 0xc5bba8 })
    );
    curb.position.y = 0.12;
    curb.receiveShadow = true;
    const grassMat = new THREE.MeshLambertMaterial({ color: 0x679a55 });
    grassMat.userData = { summerColor: 0x679a55 };
    if (envRefs && envRefs.foliageMaterials) envRefs.foliageMaterials.push(grassMat);
    const grass = new THREE.Mesh(new THREE.BoxGeometry(7.9, 0.16, 5.1), grassMat);
    grass.position.y = 0.20;
    grass.receiveShadow = true;
    g.add(curb, grass);
    // 几簇精致圆球灌木点缀
    const shrubMat = new THREE.MeshLambertMaterial({ color: 0x4f7f43 });
    shrubMat.userData = { summerColor: 0x4f7f43 };
    if (envRefs && envRefs.foliageMaterials) envRefs.foliageMaterials.push(shrubMat);
    [[-2.6, -1.3], [2.4, 1.2], [0.2, -1.4]].forEach(([sx, sz]) => {
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 0), shrubMat);
      bush.position.set(sx, 0.56, sz);
      bush.castShadow = true;
      g.add(bush);
    });
  } else if (type === 'ugc_trashbin') {
    // 80/90 年代街头经典深绿铁皮双格果皮箱
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.22, 0.8),
      new THREE.MeshLambertMaterial({ color: 0xb7afa0 })
    );
    base.position.y = 0.11;
    const binMat = new THREE.MeshLambertMaterial({ color: 0x2e6f56 });
    const binL = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.12, 0.52), binMat);
    binL.position.set(-0.32, 0.78, 0);
    binL.castShadow = true;
    const binR = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.12, 0.52), new THREE.MeshLambertMaterial({ color: 0x3b7c8f }));
    binR.position.set(0.32, 0.78, 0);
    binR.castShadow = true;
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(1.36, 0.14, 0.66),
      new THREE.MeshLambertMaterial({ color: 0x47545a })
    );
    roof.position.y = 1.56;
    roof.castShadow = true;
    [-0.58, 0.58].forEach((px) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.4, 0.08), new THREE.MeshLambertMaterial({ color: 0x3a4347 }));
      post.position.set(px, 0.88, 0);
      g.add(post);
    });
    g.add(base, binL, binR, roof);
  } else if (type === 'ugc_bench') {
    // 红木条 + 黑色铸铁公园/大院长椅
    const woodMat = new THREE.MeshLambertMaterial({ color: 0xa45a38 });
    const ironMat = new THREE.MeshLambertMaterial({ color: 0x2e353b });
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 0.72), woodMat);
    seat.position.set(0, 0.68, 0.04);
    seat.castShadow = true;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.56, 0.12), woodMat);
    back.position.set(0, 1.12, -0.32);
    back.rotation.x = -0.16;
    back.castShadow = true;
    [-1.12, 1.12].forEach((lx) => {
      const legF = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.68, 0.12), ironMat);
      legF.position.set(lx, 0.34, 0.28);
      const legB = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.16, 0.12), ironMat);
      legB.position.set(lx, 0.58, -0.26);
      g.add(legF, legB);
    });
    g.add(seat, back);
  } else if (type === 'ugc_flowerbed') {
    // 红砖矮花坛 + 盛开彩花
    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(1.9, 2.0, 0.56, 10),
      new THREE.MeshLambertMaterial({ color: 0xa84f3b })
    );
    rim.position.y = 0.28;
    rim.castShadow = true;
    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(1.64, 1.64, 0.14, 10),
      new THREE.MeshLambertMaterial({ color: 0x5c4a3a })
    );
    soil.position.y = 0.52;
    const leafMat = new THREE.MeshLambertMaterial({ color: 0x548a48 });
    leafMat.userData = { summerColor: 0x548a48 };
    if (envRefs && envRefs.foliageMaterials) envRefs.foliageMaterials.push(leafMat);
    const mound = new THREE.Mesh(new THREE.SphereGeometry(1.42, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), leafMat);
    mound.position.y = 0.50;
    mound.scale.set(1, 0.58, 1);
    g.add(rim, soil, mound);
    const flowerColors = [0xe85a4f, 0xf4c44e, 0xe87fa8, 0xff9b42];
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const r = i % 2 === 0 ? 0.92 : 0.45;
      const fl = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 6, 6),
        new THREE.MeshLambertMaterial({ color: flowerColors[i % flowerColors.length] })
      );
      fl.position.set(Math.cos(ang) * r, 0.98 + (i % 2) * 0.22, Math.sin(ang) * r);
      g.add(fl);
    }
  } else if (type === 'ugc_stonetable') {
    // 乘凉下象棋圆石桌 + 四张圆石凳
    const stoneMat = new THREE.MeshLambertMaterial({ color: 0xd8d2c5 });
    const darkStone = new THREE.MeshLambertMaterial({ color: 0xb9b2a4 });
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.92, 10), darkStone);
    pillar.position.y = 0.46;
    pillar.castShadow = true;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 0.18, 14), stoneMat);
    top.position.y = 0.98;
    top.castShadow = true;
    top.receiveShadow = true;
    g.add(pillar, top);
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.34, 0.56, 10), stoneMat);
      stool.position.set(Math.cos(ang) * 1.62, 0.28, Math.sin(ang) * 1.62);
      stool.castShadow = true;
      g.add(stool);
    }
  } else if (type === 'ugc_lamp') {
    // 老式铁杆暖光路灯（接入傍晚自动亮灯！）
    const poleMat = new THREE.MeshLambertMaterial({ color: 0x455056 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 6.2, 8), poleMat);
    pole.position.y = 3.1;
    pole.castShadow = true;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.09, 0.09), poleMat);
    arm.position.set(0.55, 6.05, 0);
    const bulbMat = new THREE.MeshLambertMaterial({ color: 0xfff3cb, emissive: 0xffd27a, emissiveIntensity: 0 });
    if (envRefs && envRefs.litMaterials) envRefs.litMaterials.push(bulbMat);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), bulbMat);
    lamp.position.set(1.08, 5.88, 0);
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(2.6, 5.8, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffe299, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
    );
    cone.position.set(1.08, 2.95, 0);
    cone.visible = false;
    if (envRefs && envRefs.lampCones) envRefs.lampCones.push(cone);
    g.add(pole, arm, lamp, cone);
  } else if (type === 'ugc_bike') {
    // 停放在家门口的复古黑色二八大杠自行车
    const frameMat = new THREE.MeshLambertMaterial({ color: 0x1e2226 });
    const rimMat = new THREE.MeshLambertMaterial({ color: 0xcfd6dc });
    const makeWheel = (zPos) => {
      const wg = new THREE.Group();
      wg.position.set(0, 0.44, zPos);
      const tire = new THREE.Mesh(new THREE.TorusGeometry(0.40, 0.055, 6, 14), frameMat);
      tire.rotation.y = Math.PI / 2;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.02, 5, 12), rimMat);
      rim.rotation.y = Math.PI / 2;
      wg.add(tire, rim);
      return wg;
    };
    g.add(makeWheel(0.76), makeWheel(-0.76));
    const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.18, 6), frameMat);
    topBar.rotation.x = Math.PI / 2;
    topBar.position.set(0, 0.96, 0.06);
    const seatPost = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.84, 6), frameMat);
    seatPost.position.set(0, 0.72, -0.32);
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.34), new THREE.MeshLambertMaterial({ color: 0x5c3b24 }));
    saddle.position.set(0, 1.15, -0.34);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.96, 6), rimMat);
    stem.position.set(0, 0.84, 0.62);
    stem.rotation.x = -0.22;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.76, 6), rimMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(0, 1.28, 0.56);
    g.add(topBar, seatPost, saddle, stem, handle);
    g.scale.setScalar(1.22);
  }

  return g;
}

/**
 * 构建玩家「标注我的家」3D 轻标杆（配合头顶悬浮卡通头像门牌气泡）
 */
export function buildHomeMarker(item, worldSize) {
  const g = new THREE.Group();
  const { x, z } = uvToWorld(item.u, item.v, worldSize);
  const baseY = Math.max(0, Number(item.y) || 4.0);
  g.position.set(x, baseY, z);
  g.userData = { kind: 'ugc_home', id: item.id, item };

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.11, 2.2, 6),
    new THREE.MeshLambertMaterial({ color: 0xc94935 })
  );
  pole.position.y = 1.1;
  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 10, 10),
    new THREE.MeshLambertMaterial({ color: 0xf4c44e })
  );
  knob.position.y = 2.25;
  g.add(pole, knob);
  return g;
}

/**
 * 轻量级进球/空心入网庆祝闪光环（金色星点 + 扩散圆环）
 */
export function buildGoalBurstEffect(colorHex = 0xffcf48) {
  const g = new THREE.Group();
  const ringMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.62, 18), ringMat);
  ring.rotation.x = -Math.PI / 2;
  g.add(ring);

  const sparks = [];
  const sparkGeo = new THREE.OctahedronGeometry(0.16, 0);
  for (let i = 0; i < 8; i++) {
    const sm = new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? colorHex : 0xfff7d6,
      transparent: true,
      opacity: 0.95,
      depthWrite: false
    });
    const sp = new THREE.Mesh(sparkGeo, sm);
    const ang = (i / 8) * Math.PI * 2;
    sp.userData = {
      dirX: Math.cos(ang),
      dirZ: Math.sin(ang),
      dirY: 0.75 + (i % 3) * 0.35
    };
    g.add(sp);
    sparks.push(sp);
  }
  g.visible = false;
  g.userData = { ring, ringMat, sparks };
  return g;
}

/**
 * 生成高清中国象棋棋盘 Canvas 纹理（楚河汉界 + 九宫斜线）
 */
let _chessBoardTex = null;
function getChessBoardTexture() {
  if (_chessBoardTex) return _chessBoardTex;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e7c688';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#6b4220';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 236, 236);

  const padX = 24, padY = 20;
  const cols = 8, rows = 9;
  const dx = (256 - padX * 2) / cols;
  const dy = (256 - padY * 2) / rows;
  ctx.lineWidth = 2;
  // 横线
  for (let r = 0; r <= rows; r++) {
    const y = padY + r * dy;
    ctx.beginPath();
    ctx.moveTo(padX, y);
    ctx.lineTo(256 - padX, y);
    ctx.stroke();
  }
  // 竖线（中间楚河汉界断开）
  for (let col = 0; col <= cols; col++) {
    const x = padX + col * dx;
    ctx.beginPath();
    ctx.moveTo(x, padY);
    ctx.lineTo(x, padY + 4 * dy);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, padY + 5 * dy);
    ctx.lineTo(x, padY + 9 * dy);
    ctx.stroke();
  }
  // 左右边竖线贯通
  ctx.beginPath();
  ctx.moveTo(padX, padY + 4 * dy);
  ctx.lineTo(padX, padY + 5 * dy);
  ctx.moveTo(256 - padX, padY + 4 * dy);
  ctx.lineTo(256 - padX, padY + 5 * dy);
  ctx.stroke();
  // 九宫斜线
  const drawPalace = (r0) => {
    ctx.beginPath();
    ctx.moveTo(padX + 3 * dx, padY + r0 * dy);
    ctx.lineTo(padX + 5 * dx, padY + (r0 + 2) * dy);
    ctx.moveTo(padX + 5 * dx, padY + r0 * dy);
    ctx.lineTo(padX + 3 * dx, padY + (r0 + 2) * dy);
    ctx.stroke();
  };
  drawPalace(0);
  drawPalace(7);
  // 楚河 汉界
  ctx.fillStyle = '#5c3418';
  ctx.font = 'bold 17px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('楚 河', 82, 128);
  ctx.fillText('汉 界', 174, 128);

  _chessBoardTex = new THREE.CanvasTexture(c);
  _chessBoardTex.colorSpace = THREE.SRGBColorSpace;
  return _chessBoardTex;
}

/**
 * 构建大礼堂门口「退休老大爷」（支持坐姿下棋/打牌、站姿背手观棋、手持蒲扇或扇形扑克牌）
 */
export function buildElderlyMan({
  shirtHex = 0xebe8df,
  pantsHex = 0x2e3947,
  hatType = 'none', // 'none' | 'straw' | 'cap'
  seated = false,
  holdCards = false,
  holdFan = false,
  scale = 1.02
} = {}) {
  const g = new THREE.Group();
  const root = new THREE.Group();
  g.add(root);

  const skinMat = new THREE.MeshLambertMaterial({ color: 0xf0c9a3 });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0xd8dce0 }); // 花白头发
  const shirtMat = new THREE.MeshLambertMaterial({ color: shirtHex });
  const pantsMat = new THREE.MeshLambertMaterial({ color: pantsHex });
  const shoeMat = new THREE.MeshLambertMaterial({ color: 0x1e2024 });

  // 双腿（坐姿大腿前伸小腿垂下，站姿自然站立）
  const makeLeg = (sx) => {
    const legPivot = new THREE.Group();
    if (seated) {
      legPivot.position.set(sx * 0.14, 0.50, 0.04);
      const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.14, 0.42), pantsMat);
      thigh.position.set(0, 0, 0.18);
      thigh.castShadow = true;
      const shin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.14), pantsMat);
      shin.position.set(0, -0.22, 0.34);
      shin.castShadow = true;
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.09, 0.22), shoeMat);
      shoe.position.set(0, -0.45, 0.38);
      legPivot.add(thigh, shin, shoe);
    } else {
      legPivot.position.set(sx * 0.12, 0.78, 0);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.72, 0.15), pantsMat);
      leg.position.y = -0.36;
      leg.castShadow = true;
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.10, 0.23), shoeMat);
      shoe.position.set(0, -0.73, 0.04);
      legPivot.add(leg, shoe);
    }
    return legPivot;
  };
  const legL = makeLeg(-1);
  const legR = makeLeg(1);

  const hipY = seated ? 0.52 : 0.78;
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.26), shirtMat);
  torso.position.y = hipY + 0.31;
  torso.castShadow = true;

  // 头部 + 花白发 / 草帽 / 解放帽
  const headGroup = new THREE.Group();
  headGroup.position.y = hipY + 0.68;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 10), skinMat);
  head.position.y = 0.14;
  head.castShadow = true;
  headGroup.add(head);

  if (hatType === 'straw') {
    const strawMat = new THREE.MeshLambertMaterial({ color: 0xdfb86c });
    const bandMat = new THREE.MeshLambertMaterial({ color: 0x6b4528 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.04, 14), strawMat);
    brim.position.y = 0.26;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.14, 12), strawMat);
    crown.position.y = 0.33;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.22, 0.04, 12), bandMat);
    band.position.y = 0.29;
    headGroup.add(brim, crown, band);
  } else if (hatType === 'cap') {
    const capMat = new THREE.MeshLambertMaterial({ color: 0x3f4e5c });
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.21, 0.12, 12), capMat);
    capTop.position.y = 0.26;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.03, 0.18), capMat);
    visor.position.set(0, 0.22, 0.16);
    headGroup.add(capTop, visor);
  } else {
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.205, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
    hair.position.y = 0.16;
    headGroup.add(hair);
  }

  // 双臂（含手掌、可选扑克牌扇或蒲扇）
  const makeArm = (sx) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(sx * 0.30, hipY + 0.56, 0);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.52, 0.13), shirtMat);
    upper.position.y = -0.24;
    upper.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 6), skinMat);
    hand.position.y = -0.52;
    armPivot.add(upper, hand);
    return armPivot;
  };
  const armL = makeArm(-1);
  const armR = makeArm(1);

  if (holdCards) {
    // 左手扇形扑克牌
    const cardMat = new THREE.MeshLambertMaterial({ color: 0xfbf8f0 });
    const redMat = new THREE.MeshLambertMaterial({ color: 0xc93b2b });
    for (let k = -1; k <= 1; k++) {
      const card = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.20, 0.015), k === 0 ? redMat : cardMat);
      card.position.set(k * 0.055, -0.50, 0.08 + Math.abs(k) * 0.008);
      card.rotation.z = -k * 0.22;
      armL.add(card);
    }
  }
  if (holdFan) {
    // 右手复古大蒲扇
    const fanHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.022, 0.22, 6),
      new THREE.MeshLambertMaterial({ color: 0x8b6236 })
    );
    fanHandle.position.set(0, -0.56, 0.10);
    fanHandle.rotation.x = Math.PI * 0.35;
    const fanLeaf = new THREE.Mesh(
      new THREE.CylinderGeometry(0.20, 0.18, 0.02, 10),
      new THREE.MeshLambertMaterial({ color: 0xd9be7a })
    );
    fanLeaf.rotation.x = Math.PI * 0.5;
    fanLeaf.position.set(0, -0.62, 0.28);
    armR.add(fanHandle, fanLeaf);
  }

  root.add(legL, legR, torso, headGroup, armL, armR);
  g.scale.setScalar(scale);
  g.userData = { root, torso, headGroup, armL, armR, legL, legR };
  return g;
}

/**
 * 生成单枚中国象棋子高清汉字顶面 Canvas 纹理（朱红 / 墨黑双圈楷体）
 */
const _chessPieceTexCache = new Map();
function getChessPieceTexture(char, isRed) {
  const key = (isRed ? 'r_' : 'b_') + char;
  if (_chessPieceTexCache.has(key)) return _chessPieceTexCache.get(key);
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  // 温润木质底色
  const grad = ctx.createRadialGradient(54, 50, 10, 64, 64, 62);
  grad.addColorStop(0, '#f8e6bd');
  grad.addColorStop(1, '#dcba7e');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(64, 64, 62, 0, Math.PI * 2);
  ctx.fill();

  const ink = isRed ? '#b8251a' : '#1b2026';
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(64, 64, 52, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(64, 64, 45, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = ink;
  ctx.font = 'bold 62px "KaiTi", "STKaiti", "SimSun", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(char, 64, 67);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _chessPieceTexCache.set(key, tex);
  return tex;
}

/**
 * 构建大礼堂门口「中国象棋桌 + 32 枚高清汉字立体棋子 + 四方木凳 + 茶缸」
 * - 棋盘沿东西铺开：红方坐西(x<0)，黑方坐东(x>0)，支持真实 9x10 实战名局逐子对弈与吃子摆桌沿
 */
export function buildChessTable() {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x825132 });
  const stoolMat = new THREE.MeshLambertMaterial({ color: 0x9b6841 });

  // 复古四脚木方桌 (1.76m × 1.76m × 高 0.86m)
  const top = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.10, 1.76), woodMat);
  top.position.y = 0.84;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);
  [[-0.74, -0.74], [0.74, -0.74], [-0.74, 0.74], [0.74, 0.74]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.82, 0.11), woodMat);
    leg.position.set(lx, 0.41, lz);
    leg.castShadow = true;
    g.add(leg);
  });

  // 棋盘旋转 90° 让红方(row=9)朝西坐镇、黑方(row=0)朝东坐镇，与东西两位大爷严格对应！
  const boardGroup = new THREE.Group();
  boardGroup.position.set(0, 0.905, 0);
  boardGroup.rotation.y = -Math.PI / 2;
  g.add(boardGroup);

  const boardW = 1.14;
  const boardH = 1.26;
  const boardMat = new THREE.MeshLambertMaterial({ map: getChessBoardTexture() });
  const board = new THREE.Mesh(new THREE.BoxGeometry(boardW, 0.03, boardH), boardMat);
  boardGroup.add(board);

  // 标准 9×10 交叉点转 boardGroup 局部坐标（与 getChessBoardTexture padX=24, padY=20 严格对齐）
  const gridLeft = -boardW * (0.5 - 24 / 256);
  const gridRight = boardW * (0.5 - 24 / 256);
  const gridTop = -boardH * (0.5 - 20 / 256);
  const gridBottom = boardH * (0.5 - 20 / 256);
  const boardToLocal = (col, row) => ({
    x: gridLeft + (col / 8) * (gridRight - gridLeft),
    y: 0.032,
    z: gridTop + (row / 9) * (gridBottom - gridTop)
  });
  // 被吃棋子在桌沿两排整齐码放的坐标（boardGroup 局部坐标系下，位于棋盘左右桌沿外侧）
  const captureSlotLocal = (side, idx) => {
    const lane = side === 'b' ? -1 : 1; // 被吃的黑子摆红方右侧，被吃的红子摆黑方右侧
    const colOff = Math.floor(idx / 8);
    const rowIdx = idx % 8;
    return {
      x: lane * (boardW * 0.5 + 0.11 + colOff * 0.105),
      y: 0.015,
      z: -0.42 + rowIdx * 0.12
    };
  };

  // 生成全部 32 枚真实汉字立体棋子
  const woodRimMat = new THREE.MeshLambertMaterial({ color: 0xe6c78c });
  const pieceGeo = new THREE.CylinderGeometry(0.052, 0.055, 0.028, 12);
  const initialDefs = [
    // 黑方 16 子 (row 0, 2, 3)
    ['b', '車', 0, 0], ['b', '馬', 1, 0], ['b', '象', 2, 0], ['b', '士', 3, 0], ['b', '將', 4, 0],
    ['b', '士', 5, 0], ['b', '象', 6, 0], ['b', '馬', 7, 0], ['b', '車', 8, 0],
    ['b', '砲', 1, 2], ['b', '砲', 7, 2],
    ['b', '卒', 0, 3], ['b', '卒', 2, 3], ['b', '卒', 4, 3], ['b', '卒', 6, 3], ['b', '卒', 8, 3],
    // 红方 16 子 (row 6, 7, 9)
    ['r', '兵', 0, 6], ['r', '兵', 2, 6], ['r', '兵', 4, 6], ['r', '兵', 6, 6], ['r', '兵', 8, 6],
    ['r', '炮', 1, 7], ['r', '炮', 7, 7],
    ['r', '俥', 0, 9], ['r', '傌', 1, 9], ['r', '相', 2, 9], ['r', '仕', 3, 9], ['r', '帥', 4, 9],
    ['r', '仕', 5, 9], ['r', '相', 6, 9], ['r', '傌', 7, 9], ['r', '俥', 8, 9]
  ];
  const pieces = initialDefs.map(([side, char, col, row], idx) => {
    const topMat = new THREE.MeshLambertMaterial({ map: getChessPieceTexture(char, side === 'r') });
    const mesh = new THREE.Mesh(pieceGeo, [woodRimMat, topMat, woodRimMat]);
    const p = boardToLocal(col, row);
    mesh.position.set(p.x, p.y, p.z);
    // 红方汉字面向红方(西)，黑方汉字面向黑方(东)
    mesh.rotation.y = side === 'r' ? 0 : Math.PI;
    boardGroup.add(mesh);
    return { id: idx, side, char, initCol: col, initRow: row, col, row, captured: false, mesh };
  });

  // 桌角白搪瓷大茶缸
  const mug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.068, 0.15, 10),
    new THREE.MeshLambertMaterial({ color: 0xf4f1e6 })
  );
  mug.position.set(0.72, 0.96, 0.68);
  const mugBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.072, 0.072, 0.035, 10),
    new THREE.MeshLambertMaterial({ color: 0xc23c2c })
  );
  mugBand.position.set(0.72, 0.97, 0.68);
  g.add(mug, mugBand);

  // 东西两侧对弈方木凳
  [-1.28, 1.28].forEach((sx) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.08, 0.54), stoolMat);
    seat.position.set(sx, 0.48, 0);
    seat.castShadow = true;
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.42), woodMat);
    base.position.set(sx, 0.22, 0);
    g.add(seat, base);
  });

  g.traverse((obj) => {
    if (obj.isMesh) obj.userData.pickKind = 'chess_table';
  });
  g.userData = {
    kind: 'chess_table',
    boardGroup,
    pieces,
    boardToLocal,
    captureSlotLocal
  };
  return g;
}

/**
 * 构建大礼堂门口「四方打扑克木桌 + 扑克牌堆 + 4 只木凳 + 茶缸」
 */
export function buildCardTable() {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshLambertMaterial({ color: 0x7a4e2f });
  const clothMat = new THREE.MeshLambertMaterial({ color: 0x3f6e52 }); // 老式墨绿桌面布
  const stoolMat = new THREE.MeshLambertMaterial({ color: 0x996640 });

  const top = new THREE.Mesh(new THREE.BoxGeometry(1.70, 0.10, 1.70), woodMat);
  top.position.y = 0.84;
  top.castShadow = true;
  top.receiveShadow = true;
  const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.02, 1.48), clothMat);
  cloth.position.y = 0.895;
  g.add(top, cloth);

  [[-0.72, -0.72], [0.72, -0.72], [-0.72, 0.72], [0.72, 0.72]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.82, 0.11), woodMat);
    leg.position.set(lx, 0.41, lz);
    leg.castShadow = true;
    g.add(leg);
  });

  // 桌面散落已出扑克牌 + 中心动态飞出的新牌
  const cardWhite = new THREE.MeshLambertMaterial({ color: 0xfbf8f0 });
  const cardRed = new THREE.MeshLambertMaterial({ color: 0xd04032 });
  const cardBack = new THREE.MeshLambertMaterial({ color: 0x355f91 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 0.22), cardBack);
  deck.position.set(-0.34, 0.94, -0.26);
  g.add(deck);

  [[-0.08, 0.05, 0.3], [0.10, -0.04, -0.5], [0.02, 0.12, 1.1], [-0.12, -0.10, 0.8]].forEach(([cx, cz, ry], idx) => {
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.015, 0.21), idx % 2 === 0 ? cardWhite : cardRed);
    c.position.set(cx, 0.915 + idx * 0.005, cz);
    c.rotation.y = ry;
    g.add(c);
  });
  const flyingCard = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.018, 0.22), cardWhite);
  flyingCard.position.set(0, 0.94, 0);
  g.add(flyingCard);

  // 两只搪瓷茶缸
  [[-0.62, 0.60], [0.60, -0.58]].forEach(([mx, mz]) => {
    const mug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.066, 0.14, 10),
      new THREE.MeshLambertMaterial({ color: 0xf3efe4 })
    );
    mug.position.set(mx, 0.97, mz);
    g.add(mug);
  });

  // 东南西北 4 只木凳
  [[0, -1.26], [0, 1.26], [-1.26, 0], [1.26, 0]].forEach(([sx, sz]) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.08, 0.52), stoolMat);
    seat.position.set(sx, 0.48, sz);
    seat.castShadow = true;
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.44, 0.40), woodMat);
    base.position.set(sx, 0.22, sz);
    g.add(seat, base);
  });

  g.userData = { flyingCard };
  return g;
}
