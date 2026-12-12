/*!
 * Wanko Romochi —— 右下角的看板娘
 *
 * 模型：Live2D Cubism 官方示例数据 Wankoromochi（Cubism 3 / moc3），
 *       按 Live2D Free Material License 与 Sample Data Terms of Use 使用。
 * 渲染：pixi.js 6 + pixi-live2d-display（Cubism 4 runtime）+ live2dcubismcore。
 *
 * 所有依赖都在 /live2d/vendor/ 与 /live2d/model/wanko/ 本地托管，不请求外部 CDN。
 */
(() => {
  'use strict';

  if (window.__wankoBoot) return;
  window.__wankoBoot = true;

  const root = document.getElementById('wanko');
  if (!root || root.dataset.booted === '1') return;
  root.dataset.booted = '1';

  const canvas = root.querySelector('canvas');
  const closeBtn = root.querySelector('.wanko-close');

  const LIB = [
    '/live2d/vendor/pixi.min.js',
    '/live2d/vendor/live2dcubismcore.min.js',
    '/live2d/vendor/pixi-live2d-display.cubism4.min.js',
  ];
  const MODEL = '/live2d/model/wanko/Wanko.model3.json';

  const load = (src) =>
    new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = () => resolve(src);
      s.onerror = () => reject(new Error('无法加载 ' + src));
      document.head.appendChild(s);
    });

  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  async function boot() {
    for (const src of LIB) {
      await load(src);
    }
    if (!window.PIXI || !window.PIXI.live2d) {
      throw new Error('Live2D 运行时未就绪');
    }

    const app = new PIXI.Application({
      view: canvas,
      backgroundAlpha: 0,
      antialias: true,
      autoDensity: true,
      resolution: Math.min(window.devicePixelRatio || 1, 2),
      resizeTo: root,
    });

    const model = await PIXI.live2d.Live2DModel.from(MODEL, { autoInteract: true });
    app.stage.addChild(model);

    const mw = model.internalModel.width || 1;
    const mh = model.internalModel.height || 1;
    let box = null; // 模型真正画出来的范围（本地坐标），量一次就够

    // 按可见范围等比缩放：脚底贴底边、水平居中，容器里不留透明边
    const layout = () => {
      const w = app.renderer.width / app.renderer.resolution;
      const h = app.renderer.height / app.renderer.resolution;
      const bw = box ? box.w : mw;
      const bh = box ? box.h : mh;
      const s = Math.min(w / bw, h / bh) * 0.98;
      model.scale.set(s);
      try {
        model.anchor.set(0.5, 1);
      } catch (e) {
        model.pivot.set(mw / 2, mh);
      }
      if (box) {
        model.x = w / 2 - (box.x + box.w / 2 - mw / 2) * s;
        model.y = h - (box.y + box.h - mh) * s;
      } else {
        model.x = w / 2;
        model.y = h;
      }
    };
    layout();

    // 先渲染一帧，读像素找出小狗实际占的区域，把透明边裁掉
    try {
      app.renderer.render(app.stage);
      const res = app.renderer.resolution;
      const gl = app.renderer.gl;
      const W = app.view.width;
      const H = app.view.height;
      const buf = new Uint8Array(W * H * 4);
      gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf);
      let minX = W;
      let minY = H;
      let maxX = -1;
      let maxY = -1;
      for (let y = 0; y < H; y++) {
        const row = y * W * 4;
        for (let x = 0; x < W; x++) {
          if (buf[row + x * 4 + 3] > 6) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX > minX && maxY > minY) {
        const s0 = model.scale.x;
        const left = minX / res;
        const top = (H - 1 - maxY) / res;
        const wpx = (maxX - minX + 1) / res;
        const hpx = (maxY - minY + 1) / res;
        box = {
          x: (left - model.x) / s0 + mw / 2,
          y: (top - model.y) / s0 + mh,
          w: wpx / s0,
          h: hpx / s0,
        };
        // 容器收到小狗那么大，再按屏宽给一个合适的可见高度
        const vw = window.innerWidth;
        const targetH = vw < 480 ? 120 : vw >= 960 ? 200 : vw >= 768 ? 170 : 140;
        const k = targetH / hpx;
        root.style.width = Math.round(wpx * k) + 'px';
        root.style.height = Math.round(targetH) + 'px';
        app.renderer.resize(root.clientWidth, root.clientHeight);
        layout();
      }
    } catch (e) {
      /* 读不到像素就维持原来的尺寸 */
    }

    app.renderer.on('resize', layout);

    // 拖动：整块挪位置；没挪动则算“点一下”，播摸头动作
    let lastX = 0;
    let lastY = 0;
    let dragging = false;
    let distance = 0;

    canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true;
      distance = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
      root.classList.add('is-dragging');
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      distance += Math.abs(dx) + Math.abs(dy);
      if (distance < 4) return;

      const rect = root.getBoundingClientRect();
      const left = clamp(rect.left + dx, 0, window.innerWidth - rect.width);
      const top = clamp(rect.top + dy, 0, window.innerHeight - rect.height);
      root.style.left = left + 'px';
      root.style.top = top + 'px';
      root.style.right = 'auto';
      root.style.bottom = 'auto';
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      root.classList.remove('is-dragging');
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      if (distance < 4) {
        try {
          model.motion('TapBody');
        } catch (err) {
          /* 模型没有这组动作时安静跳过 */
        }
      }
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    root.classList.add('is-ready');
  }

  closeBtn &&
    closeBtn.addEventListener('click', () => {
      root.classList.add('is-hidden');
      const chip = document.getElementById('wanko-restore');
      if (chip) chip.hidden = false;
      try {
        sessionStorage.setItem('wanko:hidden', '1');
      } catch (e) {
        /* 隐私模式下忽略 */
      }
    });

  boot().catch((err) => {
    console.warn('[wanko]', err);
    root.remove();
  });
})();
