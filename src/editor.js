import { generateVintagePlaceholderPhoto } from './textures.js';

export const PRESETS = [
  { key: 'bungalow_long', buildType: 'bungalow', label: '红砖平房·长', w: 42.5, d: 6.5, floors: 1, height: 3.5, wallColor: '#c9866b', roofColor: '#9c6e58', signText: '' },
  { key: 'bungalow_mid', buildType: 'bungalow', label: '红砖平房·中', w: 34.5, d: 6.5, floors: 1, height: 3.5, wallColor: '#d49a7c', roofColor: '#8d6552', signText: '' },
  { key: 'bungalow_short', buildType: 'bungalow', label: '红砖平房·短', w: 20.0, d: 6.5, floors: 1, height: 3.5, wallColor: '#c37f64', roofColor: '#946a55', signText: '' },
  { key: 'apt_red', buildType: 'apt_red', label: '红顶宿舍楼', w: 46, d: 14, floors: 5, height: 16.4, wallColor: '#ddd2c1', roofColor: '#c94c38', signText: '' },
  { key: 'apt_grey', buildType: 'apt_grey', label: '灰顶板楼', w: 48, d: 14, floors: 5, height: 16.0, wallColor: '#cec4b5', roofColor: '#7a8f8e', signText: '' },
  { key: 'auditorium', buildType: 'auditorium', label: '红砖红顶礼堂', w: 34, d: 20, floors: 2, height: 9.2, wallColor: '#a6493b', roofColor: '#c54330', signText: '职工大礼堂' },
  { key: 'public_hall', buildType: 'public_hall', label: '小卖部/公建', w: 22, d: 12, floors: 2, height: 7.4, wallColor: '#e8dfc9', roofColor: '#8d9b99', signText: '大院小卖部' },
  { key: 'sawtooth_factory', buildType: 'sawtooth_factory', label: '锯齿大厂房', w: 68, d: 32, floors: 2, height: 11.5, wallColor: '#d7d1c5', roofColor: '#7c8b8e', signText: '新建车间' },
  { key: 'tree', label: '大白杨树', isProp: true, propType: 'tree', variant: 'poplar', scale: 0.94 },
  { key: 'coal_pile', label: '黑煤堆', isProp: true, propType: 'coal_pile', scale: 1.2 }
];

function compressImageFile(file, maxWidth = 840) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function createEditorController(api) {
  const panel = document.getElementById('editorPanel');
  const presetGrid = document.getElementById('presetGrid');
  const formWrap = document.getElementById('editFormWrap');
  const emptyTip = document.getElementById('editEmptyTip');
  const placeBanner = document.getElementById('placeBanner');
  const demolishBtn = document.getElementById('btnDemolishMode');
  const undoBtn = document.getElementById('btnUndoEdit');

  let activePreset = null;
  let cloneTemplate = null; // 复制同款建筑模板（支持连续点击卫星图摆放）
  let moveMode = false;
  let demolishMode = false;
  const undoStack = [];

  function pushUndo() {
    const data = api.getData();
    if (!data) return;
    undoStack.push(JSON.stringify(data));
    if (undoStack.length > 25) undoStack.shift();
    updateUndoBtn();
  }

  function updateUndoBtn() {
    if (!undoBtn) return;
    undoBtn.disabled = undoStack.length === 0;
    undoBtn.textContent = undoStack.length ? `↩️ 撤销(${undoStack.length})` : '↩️ 撤销';
  }
  updateUndoBtn();

  undoBtn.addEventListener('click', () => {
    if (!undoStack.length) {
      api.showToast('没有可撤销的操作');
      return;
    }
    const prev = JSON.parse(undoStack.pop());
    updateUndoBtn();
    api.replaceData(prev, true);
    renderSelectedBuilding(null);
    api.showToast('已撤销上一步操作');
  });

  // 渲染新增摆件按钮
  presetGrid.innerHTML = '';
  PRESETS.forEach((p) => {
    const btn = document.createElement('button');
    btn.className = 'preset-btn';
    btn.textContent = `+ ${p.label}`;
    btn.dataset.key = p.key;
    btn.title = p.isProp ? p.label : `${p.label}（${p.w}m × ${p.d}m）`;
    btn.addEventListener('click', () => {
      if (activePreset && activePreset.key === p.key) {
        clearActionModes();
      } else {
        clearActionModes();
        setActivePreset(p);
      }
    });
    presetGrid.appendChild(btn);
  });

  function clearActionModes() {
    activePreset = null;
    cloneTemplate = null;
    moveMode = false;
    demolishMode = false;
    presetGrid.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'));
    const mvBtn = document.getElementById('btnMoveBuilding');
    if (mvBtn) mvBtn.classList.remove('active');
    const clBtn = document.getElementById('btnClonePlace');
    if (clBtn) clBtn.classList.remove('active');
    if (demolishBtn) demolishBtn.classList.remove('active');
    updateBanner();
  }

  function setActivePreset(preset) {
    activePreset = preset;
    presetGrid.querySelectorAll('.preset-btn').forEach((b) => {
      b.classList.toggle('active', preset && b.dataset.key === preset.key);
    });
    updateBanner();
  }

  function setMoveMode(flag) {
    moveMode = flag;
    const mvBtn = document.getElementById('btnMoveBuilding');
    if (mvBtn) mvBtn.classList.toggle('active', moveMode);
    updateBanner();
  }

  function setCloneTemplate(item) {
    cloneTemplate = item ? JSON.parse(JSON.stringify(item)) : null;
    const clBtn = document.getElementById('btnClonePlace');
    if (clBtn) clBtn.classList.toggle('active', !!cloneTemplate);
    updateBanner();
  }

  function setDemolishMode(flag) {
    demolishMode = flag;
    if (demolishBtn) demolishBtn.classList.toggle('active', demolishMode);
    updateBanner();
  }

  function updateBanner() {
    if (demolishMode) {
      placeBanner.style.display = 'flex';
      placeBanner.innerHTML = `<span>🔨 <strong>快速拆除模式</strong>：直接点击任意建筑、树木或设施即可拆除（支持撤销）</span><button id="cancelActionBtn">退出拆除</button>`;
      document.getElementById('cancelActionBtn').onclick = () => clearActionModes();
    } else if (cloneTemplate) {
      placeBanner.style.display = 'flex';
      placeBanner.innerHTML = `<span>📋 <strong>连续复制模式</strong>：点击卫星图连续摆放同款「${cloneTemplate.name}」（${cloneTemplate.w}×${cloneTemplate.d}m）</span><button id="cancelActionBtn">完成</button>`;
      document.getElementById('cancelActionBtn').onclick = () => clearActionModes();
    } else if (activePreset) {
      placeBanner.style.display = 'flex';
      const dim = activePreset.isProp ? '' : `（${activePreset.w}×${activePreset.d}m）`;
      placeBanner.innerHTML = `<span>📍 请点击卫星图连续放置：<strong>${activePreset.label}${dim}</strong></span><button id="cancelActionBtn">完成</button>`;
      document.getElementById('cancelActionBtn').onclick = () => clearActionModes();
    } else if (moveMode) {
      placeBanner.style.display = 'flex';
      placeBanner.innerHTML = `<span>🧭 请点击卫星图上的新位置移动当前建筑</span><button id="cancelActionBtn">取消</button>`;
      document.getElementById('cancelActionBtn').onclick = () => clearActionModes();
    } else {
      placeBanner.style.display = 'none';
    }
  }

  demolishBtn.addEventListener('click', () => {
    const next = !demolishMode;
    clearActionModes();
    setDemolishMode(next);
  });

  let nameManuallyEdited = false;

  function renderSelectedBuilding(item) {
    nameManuallyEdited = false;
    if (!item) {
      emptyTip.style.display = 'block';
      formWrap.style.display = 'none';
      return;
    }
    emptyTip.style.display = 'none';
    formWrap.style.display = 'block';

    const mem = item.memory || {
      year: '老厂记忆',
      title: item.name,
      story: '',
      photo: '',
      photoCaption: '',
      showBillboard: false
    };

    document.getElementById('edName').value = item.name || '';
    document.getElementById('edZone').value = item.zone || '';
    document.getElementById('edType').value = item.type || 'apt_grey';
    document.getElementById('edW').value = item.w;
    document.getElementById('edD').value = item.d;
    document.getElementById('edFloors').value = item.floors || 1;
    document.getElementById('edHeight').value = +(item.height || 10).toFixed(1);
    document.getElementById('edRot').value = Math.round(((item.rot || 0) * 180) / Math.PI);
    document.getElementById('edWallColor').value = item.wallColor || '#e2d5bf';
    document.getElementById('edRoofColor').value = item.roofColor || '#7d8c8e';
    document.getElementById('edSignText').value = item.signText || '';

    document.getElementById('edMemYear').value = mem.year || '老厂记忆';
    document.getElementById('edMemTitle').value = mem.title || '';
    document.getElementById('edMemStory').value = mem.story || '';
    document.getElementById('edMemBillboard').checked = !!mem.showBillboard;

    const preview = document.getElementById('edPhotoPreview');
    preview.src = mem.photo || generateVintagePlaceholderPhoto(mem.title || item.name, mem.year || '老厂记忆');
  }

  function applyFormToSelected(silent = false) {
    const sel = api.getSelectedBuilding();
    if (!sel) return;
    if (!silent) pushUndo();

    sel.name = document.getElementById('edName').value.trim() || '未命名建筑';
    sel.zone = document.getElementById('edZone').value.trim() || '大院';
    sel.type = document.getElementById('edType').value;
    sel.w = Math.max(4, parseFloat(document.getElementById('edW').value) || sel.w);
    sel.d = Math.max(3, parseFloat(document.getElementById('edD').value) || sel.d);
    sel.floors = Math.max(1, parseInt(document.getElementById('edFloors').value, 10) || 1);
    sel.height = Math.max(2.5, parseFloat(document.getElementById('edHeight').value) || sel.floors * 3.2);
    sel.rot = ((parseFloat(document.getElementById('edRot').value) || 0) * Math.PI) / 180;
    sel.wallColor = document.getElementById('edWallColor').value;
    sel.roofColor = document.getElementById('edRoofColor').value;
    sel.signText = document.getElementById('edSignText').value.trim();

    const mTitle = document.getElementById('edMemTitle').value.trim();
    const mStory = document.getElementById('edMemStory').value.trim();
    const mYear = document.getElementById('edMemYear').value.trim() || '老厂记忆';
    const mBill = document.getElementById('edMemBillboard').checked;
    const prevPhoto = sel.memory ? sel.memory.photo : '';
    const prevPhotos = sel.memory && Array.isArray(sel.memory.photos) ? sel.memory.photos : null;

    // 若用户直接改了「记忆卡片标题」而未单独动上方「建筑名称」，自动把建筑名称与气泡同步改过来！
    if (!nameManuallyEdited && mTitle && mTitle !== sel.name && mTitle.length <= 18) {
      sel.name = mTitle;
      document.getElementById('edName').value = mTitle;
    }
    if (sel.pinLabel) {
      sel.pinLabel = sel.name;
    }

    if (mTitle || mStory || prevPhoto || (prevPhotos && prevPhotos.length) || mBill) {
      sel.memory = {
        year: mYear,
        title: mTitle || sel.name,
        story: mStory,
        photo: prevPhoto || '',
        photoCaption: prevPhoto ? (sel.memory?.photoCaption || '老照片档案') : '可在编辑模式上传老照片',
        photos: prevPhotos || (prevPhoto ? [{ src: prevPhoto, caption: sel.memory?.photoCaption || '老照片档案' }] : []),
        showBillboard: mBill
      };
    } else {
      sel.memory = null;
    }

    if (!silent) {
      sel.userEdited = true;
      sel.customLabel = (mTitle && mTitle.length <= 16 ? mTitle : sel.name);
    }

    api.saveLocal();
    api.rebuildScene(sel.id);
    if (!silent) {
      if (api.isAdminLoggedIn && api.isAdminLoggedIn() && api.syncCloud) {
        api.syncCloud(false);
      } else {
        api.showToast('已本地保存！在上方输入管理员口令登录即可同步到全院线上');
      }
    }
  }

  document.getElementById('btnApplyEdit').addEventListener('click', () => applyFormToSelected(false));

  // 所见即所得实时预览：修改长宽、层数、高度、朝向、样式、配色、招牌时 3D 画面立刻同步变化！
  let liveTimer = null;
  let liveUndoArmed = true;
  const triggerLiveUpdate = (autoSyncHeight = false) => {
    const sel = api.getSelectedBuilding();
    if (!sel) return;
    if (autoSyncHeight) {
      const fl = Math.max(1, parseInt(document.getElementById('edFloors').value, 10) || 1);
      const estH = fl === 1 ? 3.5 : +(fl * 3.1 + 1.0).toFixed(1);
      document.getElementById('edHeight').value = estH;
    }
    if (liveUndoArmed) {
      pushUndo();
      liveUndoArmed = false;
    }
    clearTimeout(liveTimer);
    liveTimer = setTimeout(() => {
      applyFormToSelected(true);
    }, 90);
  };

  const liveInputIds = ['edW', 'edD', 'edHeight', 'edRot', 'edWallColor', 'edRoofColor', 'edSignText', 'edName', 'edMemTitle'];
  liveInputIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('focus', () => { liveUndoArmed = true; });
    el.addEventListener('input', () => {
      if (id === 'edName') nameManuallyEdited = true;
      triggerLiveUpdate(false);
    });
  });

  const floorsEl = document.getElementById('edFloors');
  floorsEl.addEventListener('focus', () => { liveUndoArmed = true; });
  floorsEl.addEventListener('input', () => triggerLiveUpdate(true));

  const typeEl = document.getElementById('edType');
  typeEl.addEventListener('change', () => {
    liveUndoArmed = true;
    triggerLiveUpdate(false);
  });

  document.getElementById('edMemBillboard').addEventListener('change', () => {
    liveUndoArmed = true;
    triggerLiveUpdate(false);
  });

  document.getElementById('btnMoveBuilding').addEventListener('click', () => {
    if (!api.getSelectedBuilding()) return;
    const next = !moveMode;
    clearActionModes();
    setMoveMode(next);
  });

  // 复制同款（点底图连续摆放）
  document.getElementById('btnClonePlace').addEventListener('click', () => {
    const sel = api.getSelectedBuilding();
    if (!sel) return;
    const next = !cloneTemplate;
    clearActionModes();
    if (next) setCloneTemplate(sel);
  });

  // 顺延往南 / 往东按标准行距复制一排同款建筑（平房/板楼排布神器！）
  function cloneOffset(dir) {
    const sel = api.getSelectedBuilding();
    if (!sel) return;
    pushUndo();
    const data = api.getData();
    const W = data.meta.worldSize || 566;
    const gap = sel.type === 'bungalow' ? 5.2 : 10.0;
    const du = dir === 'east' ? (sel.w + 6.0) / W : 0;
    const dv = dir === 'south' ? (sel.d + gap) / W : 0;

    const copy = JSON.parse(JSON.stringify(sel));
    copy.id = `b_copy_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    copy.u = +(sel.u + du).toFixed(4);
    copy.v = +(sel.v + dv).toFixed(4);
    copy.memory = null; // 避免重复复制同一记忆气泡
    data.buildings.push(copy);

    api.saveLocal();
    api.rebuildScene(copy.id);
    renderSelectedBuilding(copy);
    api.showToast(`已按相同尺寸（${copy.w}×${copy.d}m）${dir === 'south' ? '往南顺延复制一排' : '往东并排复制一栋'}`);
  }

  document.getElementById('btnCloneSouth').addEventListener('click', () => cloneOffset('south'));
  document.getElementById('btnCloneEast').addEventListener('click', () => cloneOffset('east'));

  // 方向键微调
  const nudge = (du, dv) => {
    const sel = api.getSelectedBuilding();
    if (!sel) return;
    pushUndo();
    sel.u = +(sel.u + du).toFixed(4);
    sel.v = +(sel.v + dv).toFixed(4);
    api.saveLocal();
    api.rebuildScene(sel.id);
  };
  document.getElementById('nudgeN').onclick = () => nudge(0, -0.003);
  document.getElementById('nudgeS').onclick = () => nudge(0, 0.003);
  document.getElementById('nudgeW').onclick = () => nudge(-0.003, 0);
  document.getElementById('nudgeE').onclick = () => nudge(0.003, 0);

  // 删除选中建筑
  function deleteBuildingById(id) {
    const data = api.getData();
    const target = data.buildings.find((b) => b.id === id);
    if (!target) return;
    pushUndo();
    data.buildings = data.buildings.filter((b) => b.id !== id);
    if (api.getSelectedBuilding()?.id === id) {
      api.clearSelection();
      renderSelectedBuilding(null);
    }
    api.saveLocal();
    api.rebuildScene();
    api.showToast(`已拆除「${target.name}」（可点右上角撤销）`);
  }

  function deletePropById(id) {
    const data = api.getData();
    const target = data.props.find((p) => p.id === id);
    if (!target) return;
    pushUndo();
    data.props = data.props.filter((p) => p.id !== id);
    api.saveLocal();
    api.rebuildScene();
    api.showToast(`已移除「${target.name || target.type}」（可点右上角撤销）`);
  }

  document.getElementById('btnDeleteBuilding').addEventListener('click', () => {
    const sel = api.getSelectedBuilding();
    if (sel) deleteBuildingById(sel.id);
  });

  // Delete 快捷键快速拆除当前选中建筑
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Delete') return;
    if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const sel = api.getSelectedBuilding();
    if (sel && panel.classList.contains('open')) {
      deleteBuildingById(sel.id);
    }
  });

  // 上传本地老照片
  document.getElementById('edPhotoInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    const sel = api.getSelectedBuilding();
    if (!file || !sel) return;
    try {
      pushUndo();
      const dataUrl = await compressImageFile(file, 840);
      if (!sel.memory) {
        sel.memory = {
          year: document.getElementById('edMemYear').value || '老厂记忆',
          title: document.getElementById('edMemTitle').value || sel.name,
          story: document.getElementById('edMemStory').value || '',
          photo: dataUrl,
          photoCaption: file.name,
          photos: [{ src: dataUrl, caption: file.name }],
          showBillboard: true
        };
      } else {
        sel.memory.photo = dataUrl;
        sel.memory.photoCaption = file.name;
        if (!Array.isArray(sel.memory.photos)) sel.memory.photos = [];
        sel.memory.photos.unshift({ src: dataUrl, caption: file.name });
        sel.memory.showBillboard = true;
      }
      document.getElementById('edMemBillboard').checked = true;
      document.getElementById('edPhotoPreview').src = dataUrl;
      api.saveLocal();
      api.rebuildScene(sel.id);
      api.showToast('老照片已绑定，并在街角立起实景画框！');
    } catch (err) {
      api.showToast('照片读取失败，请重试');
    }
    e.target.value = '';
  });

  document.getElementById('btnClearPhoto').addEventListener('click', () => {
    const sel = api.getSelectedBuilding();
    if (!sel || !sel.memory) return;
    pushUndo();
    sel.memory.photo = '';
    sel.memory.photos = [];
    document.getElementById('edPhotoPreview').src = generateVintagePlaceholderPhoto(sel.memory.title || sel.name, sel.memory.year || '老厂记忆');
    api.saveLocal();
    api.rebuildScene(sel.id);
    api.showToast('已恢复默认复古占位图');
  });

  document.getElementById('btnExportJson').addEventListener('click', () => {
    const data = api.getData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `呼和浩特机床附件厂_记忆大院_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    api.showToast('已导出完整社区与老照片存档 JSON');
  });

  document.getElementById('importJsonInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed.buildings || !Array.isArray(parsed.buildings)) throw new Error('格式不正确');
        pushUndo();
        api.replaceData(parsed);
        api.showToast(`已导入存档（共 ${parsed.buildings.length} 栋建筑）`);
      } catch (err) {
        api.showToast('JSON 文件格式错误');
      }
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  });

  document.getElementById('btnResetDefault').addEventListener('click', () => {
    if (confirm('确定恢复到默认初始数据吗？（未导出的本地修改将被清空）')) {
      undoStack.length = 0;
      updateUndoBtn();
      api.resetDefault();
    }
  });

  return {
    show(visible) {
      panel.classList.toggle('open', visible);
      if (visible && api.refreshCloudUI) api.refreshCloudUI();
      if (!visible) clearActionModes();
    },
    isDemolishMode: () => demolishMode,
    renderSelectedBuilding,
    handleObjectDemolish(kind, id) {
      if (!demolishMode) return false;
      if (kind === 'building') {
        deleteBuildingById(id);
        return true;
      }
      if (kind === 'prop') {
        deletePropById(id);
        return true;
      }
      return false;
    },
    handleGroundClick(u, v) {
      if (cloneTemplate) {
        pushUndo();
        const data = api.getData();
        const copy = JSON.parse(JSON.stringify(cloneTemplate));
        copy.id = `b_clone_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
        copy.u = +u.toFixed(4);
        copy.v = +v.toFixed(4);
        copy.memory = null;
        data.buildings.push(copy);
        api.saveLocal();
        api.rebuildScene(copy.id);
        renderSelectedBuilding(copy);
        api.showToast(`已复制放置「${copy.name}」（${copy.w}×${copy.d}m），可继续点击放置`);
        return true;
      }

      if (activePreset) {
        pushUndo();
        const data = api.getData();
        if (activePreset.isProp) {
          const newProp = {
            id: `p_custom_${Date.now()}`,
            type: activePreset.propType,
            variant: activePreset.variant || 'normal',
            name: activePreset.label,
            u: +u.toFixed(4),
            v: +v.toFixed(4),
            scale: activePreset.scale || 1.0
          };
          data.props.push(newProp);
          api.saveLocal();
          api.rebuildScene();
          api.showToast(`已在卫星图放置「${activePreset.label}」，可继续点击摆放`);
        } else {
          const id = `b_custom_${Date.now()}`;
          const newB = {
            id,
            name: activePreset.label,
            zone: v < 0.47 ? '职工生活区' : '生产厂区',
            type: activePreset.buildType || activePreset.key,
            u: +u.toFixed(4),
            v: +v.toFixed(4),
            w: activePreset.w,
            d: activePreset.d,
            floors: activePreset.floors,
            height: activePreset.height,
            rot: 0,
            wallColor: activePreset.wallColor,
            roofColor: activePreset.roofColor,
            signText: activePreset.signText,
            memory: null
          };
          data.buildings.push(newB);
          api.saveLocal();
          api.rebuildScene(id);
          renderSelectedBuilding(newB);
          api.showToast(`已放置「${newB.name}」（${newB.w}×${newB.d}m），可继续点击放置或点完成`);
        }
        return true;
      }

      if (moveMode) {
        const sel = api.getSelectedBuilding();
        if (sel) {
          pushUndo();
          sel.u = +u.toFixed(4);
          sel.v = +v.toFixed(4);
          api.saveLocal();
          api.rebuildScene(sel.id);
          clearActionModes();
          api.showToast(`已将「${sel.name}」移动到新位置`);
          return true;
        }
      }
      return false;
    }
  };
}
