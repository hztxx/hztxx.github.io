/*!
 * 手机上拖动看板娘。
 *
 * live2d-widget 的 drag 只绑了 mousedown / mousemove / mouseup，
 * 触摸屏上手指滑动不会产生 mousemove，所以拖不动（还会把页面滚上去）。
 * 这里把单指触摸翻译成同样的鼠标事件，并关掉 #live2d 的默认触摸滚动。
 */
(() => {
  const attach = (canvas) => {
    if (canvas.dataset.touchDrag === '1') return;
    canvas.dataset.touchDrag = '1';
    // 手指在画布上滑动时不要滚页面
    canvas.style.touchAction = 'none';

    let active = false;

    const fire = (type, touch, target) => {
      (target || canvas).dispatchEvent(
        new MouseEvent(type, {
          bubbles: true,
          cancelable: true,
          view: window,
          clientX: touch.clientX,
          clientY: touch.clientY,
          button: 0,
        })
      );
    };

    canvas.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        active = true;
        // offsetX / offsetY 由浏览器按 clientX 与画布位置算，widget 那边直接用得上
        fire('mousedown', e.touches[0]);
      },
      { passive: true }
    );

    canvas.addEventListener(
      'touchmove',
      (e) => {
        if (!active || e.touches.length !== 1) return;
        e.preventDefault();
        // widget 把监听挂到了 document.onmousemove 上，发在 document 上最稳
        fire('mousemove', e.touches[0], document);
      },
      { passive: false }
    );

    const end = () => {
      if (!active) return;
      active = false;
      document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, view: window }));
    };
    canvas.addEventListener('touchend', end);
    canvas.addEventListener('touchcancel', end);
  };

  const waitForCanvas = () => {
    const found = document.getElementById('live2d');
    if (found) return attach(found);

    // initWidget 是异步建 DOM 的，轮询等它出现（最多 ~15s）
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById('live2d');
      if (el) {
        clearInterval(timer);
        attach(el);
      } else if (++tries > 60) {
        clearInterval(timer);
      }
    }, 250);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', waitForCanvas, { once: true });
  } else {
    waitForCanvas();
  }
})();
