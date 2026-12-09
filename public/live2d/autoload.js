/*!
 * Live2D Widget
 * https://github.com/stevenjoezhang/live2d-widget
 *
 * 本站定制：所有资源都从 /live2d/ 本地加载，不依赖 jsDelivr / GitHub CDN。
 */

// 看板娘资源根目录（绝对路径，避免子页面相对路径出错）
const live2d_path = '/live2d/';

// 异步加载 css / js
function loadExternalResource(url, type) {
  return new Promise((resolve, reject) => {
    let tag;

    if (type === 'css') {
      tag = document.createElement('link');
      tag.rel = 'stylesheet';
      tag.href = url;
    } else if (type === 'js') {
      tag = document.createElement('script');
      tag.type = 'module';
      tag.src = url;
    }
    if (tag) {
      tag.onload = () => resolve(url);
      tag.onerror = () => reject(url);
      document.head.appendChild(tag);
    }
  });
}

(async () => {
  // 320px 以下的屏幕实在放不下，直接放弃；手机端靠 site.css 缩到 150px
  if (window.matchMedia('(max-width: 320px)').matches) return;

  // 避免图片资源跨域问题（换装、截图要用 canvas 取像素）
  const OriginalImage = window.Image;
  window.Image = function (...args) {
    const img = new OriginalImage(...args);
    img.crossOrigin = 'anonymous';
    return img;
  };
  window.Image.prototype = OriginalImage.prototype;

  await Promise.all([
    loadExternalResource(live2d_path + 'waifu.css', 'css'),
    loadExternalResource(live2d_path + 'waifu-tips.js', 'js'),
  ]);
  // 本站的样式微调，必须在 waifu.css 之后加载
  await loadExternalResource(live2d_path + 'site.css', 'css');

  // 配置说明见 https://github.com/stevenjoezhang/live2d-widget
  initWidget({
    waifuPath: live2d_path + 'waifu-tips.json',
    cdnPath: live2d_path, // 模型走 /live2d/model/...，见 model_list.json
    cubism2Path: live2d_path + 'live2d.min.js',
    tools: ['hitokoto', 'switch-texture', 'photo', 'info', 'quit'],
    logLevel: 'warn',
    drag: true,
  });

  // 上游的 drag 只绑了鼠标事件，手机上补一层触摸支持
  await loadExternalResource(live2d_path + 'touch-drag.js', 'js');
  // 拖到屏幕边缘时，把气泡推回视口内
  await loadExternalResource(live2d_path + 'tips-anchor.js', 'js');
})();
