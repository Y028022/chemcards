/* ============================================================
   sw.js — Service Worker(仅在 http/https 部署时注册, file:// 自动跳过)
   策略: 安装时预缓存核心资源 + 运行时网络优先、缓存兜底
     - 在线时始终请求网络, 成功则更新缓存 → 更新内容后刷新即见新版本
     - 离线时回退缓存 → 在线访问过一次后即可离线使用
   维护提示: 新增章节(新 data/*.js 文件)后, 请把文件名加进下方
   CORE_ASSETS 列表, 或升级 CACHE_NAME 的版本号。
   ============================================================ */
var CACHE_NAME = 'chemcards-v1';

/* 首次安装即预缓存全部核心资源, 保证"访问一次后断网可用" */
var CORE_ASSETS = [
  './',
  'index.html',
  'css/style.css',
  'js/state.js',
  'js/validate.js',
  'js/data.js',
  'js/app.js',
  'data/manifest.js',
  'data/formulas-absorption.js',
  'data/formulas-drying.js',
  'data/formulas-fluid.js',
  'data/formulas-distillation.js',
  'data/cards-absorption.js',
  'data/cards-drying.js',
  'data/cards-fluid.js',
  'data/cards-distillation.js',
  'manifest.webmanifest',
  'assets/icons/icon-192.png',
  'assets/icons/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (c) {
      return c.addAll(CORE_ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE_NAME) return caches.delete(k); // 清理旧版本缓存
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = e.request.url;
  if (url.indexOf(self.location.origin) !== 0) return; // 只处理本站资源

  e.respondWith(
    fetch(e.request).then(function (res) {
      // 只缓存成功响应(200), 失败/404 不污染缓存
      if (res && res.status === 200) {
        var copy = res.clone();
        e.waitUntil(
          caches.open(CACHE_NAME).then(function (c) { return c.put(e.request, copy); })
        );
      }
      return res;
    }).catch(function () {
      // 离线: 先精确匹配, 再回退 index.html(SPA 导航)
      return caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
        return hit || caches.match('index.html');
      });
    })
  );
});
