/**
 * 气泡钳制
 *
 * widget 把 #waifu-tips 绝对定位在 #waifu 里面（right: 18px / top: -78px）。
 * 看板娘被拖到屏幕左侧或顶部时，气泡会跟着跑出视口；这里在每次拖拽结束、
 * 窗口尺寸变化后量一次气泡的矩形，用 inline right/top 把它推回视口内。
 *
 * 注意：不能用 transform 修正 —— waifu.css 里的 waifu-shake 动画会覆盖 inline transform。
 */
(function () {
  "use strict";

  var PAD = 8;

  function clampTip() {
    var tip = document.getElementById("waifu-tips");
    if (!tip) return;

    // 先复位上一次的修正，量出 CSS 里的原始位置
    tip.style.right = "";
    tip.style.top = "";
    var cs = getComputedStyle(tip);
    var baseRight = parseFloat(cs.right);
    var baseTop = parseFloat(cs.top);
    if (isNaN(baseRight)) baseRight = 18;
    if (isNaN(baseTop)) baseTop = -78;

    var rect = tip.getBoundingClientRect();
    if (!rect.width || !rect.height) return; // 还没渲染出来

    var vw = document.documentElement.clientWidth;

    var dx = 0;
    if (rect.left < PAD) dx = PAD - rect.left;
    else if (rect.right > vw - PAD) dx = vw - PAD - rect.right;
    if (dx) tip.style.right = Math.round(baseRight - dx) + "px";

    // 被拖到顶部时，气泡整体下移，别粘在屏幕外面
    if (rect.top < PAD) tip.style.top = Math.round(baseTop + (PAD - rect.top)) + "px";
  }

  function later(fn, delay) {
    return function () {
      setTimeout(fn, delay);
    };
  }

  function bind() {
    if (!document.getElementById("waifu-tips")) return false;
    // 拖动结束（鼠标 / 手指）后各补一次
    document.addEventListener("mouseup", later(clampTip, 60), true);
    document.addEventListener("touchend", later(clampTip, 60), true);
    window.addEventListener("resize", later(clampTip, 120));
    setTimeout(clampTip, 800);
    return true;
  }

  var tries = 0;
  var timer = setInterval(function () {
    if (bind() || ++tries > 80) clearInterval(timer);
  }, 250);
})();
