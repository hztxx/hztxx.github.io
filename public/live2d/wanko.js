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

    // 按容器大小等比缩放，脚底贴住底边、水平居中
    const layout = () => {
      const w = app.renderer.width / app.renderer.resolution;
      const h = app.renderer.height / app.renderer.resolution;
      const mw = model.internalModel.width || w;
      const mh = model.internalModel.height || h;
      const s = Math.min(w / mw, h / mh) * 0.96;
      model.scale.set(s);
      try {
        model.anchor.set(0.5, 1);
      } catch (e) {
        model.pivot.set(mw / 2, mh);
      }
      model.x = w / 2;
      model.y = h;
    };
    layout();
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
