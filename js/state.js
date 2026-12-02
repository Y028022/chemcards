/* ============================================================
   state.js — 学习记录(收藏/掌握/统计/设置)的存取
   - 单一 localStorage key: chemcards:v1, 内含 schema 版本号
   - 读取走迁移链, 写入防抖 500ms, 所有读写 try/catch 降级为内存态
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'chemcards:v1';
  var SCHEMA = 1;

  /* 未来升级示例:
     MIGRATIONS[2] = function (s) { s.xxx = ...; s.schema = 2; return s; };
  */
  var MIGRATIONS = {};

  var DEFAULTS = {
    schema: SCHEMA,
    favorites: {},   // id -> 收藏时间戳
    mastery: {},     // id -> {level:0|1|2, streak, n, ok, last}  2=已掌握
    stats: {
      totals: { drawn: 0, know: 0 },
      daily: {}      // 'YYYY-MM-DD' -> {drawn, know}
    },
    settings: {
      chapters: null,   // null=全部章节; 否则为章节 id 数组
      cats: null,       // null=全部类型
      favOnly: false,
      unmasteredOnly: false,
      sessionSize: 20,  // 0 = 全部
      goal: 20,
      formulaMode: 'mathml', // 'mathml' | 'text'
      focus: false,
      reduceMotion: false
    }
  };

  var state = null;
  var saveTimer = null;
  var memOnly = false;

  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function migrate(s) {
    if (!s || typeof s !== 'object') return null;
    var schema = s.schema || 1;
    while (schema < SCHEMA && MIGRATIONS[schema + 1]) {
      s = MIGRATIONS[schema + 1](s);
      schema = s.schema || schema + 1;
    }
    return s;
  }

  function normalize(s) {
    var out = JSON.parse(JSON.stringify(DEFAULTS));
    if (!s) return out;
    // 逐层合并, 未知键丢弃
    if (typeof s.favorites === 'object' && s.favorites) out.favorites = s.favorites;
    if (typeof s.mastery === 'object' && s.mastery) out.mastery = s.mastery;
    if (s.stats && typeof s.stats === 'object') {
      if (s.stats.totals) out.stats.totals = {
        drawn: num(s.stats.totals.drawn, 0),
        know: num(s.stats.totals.know, 0)
      };
      if (typeof s.stats.daily === 'object' && s.stats.daily) out.stats.daily = s.stats.daily;
    }
    if (s.settings && typeof s.settings === 'object') {
      var o = out.settings, n = s.settings;
      if (n.chapters === null || Array.isArray(n.chapters)) o.chapters = n.chapters;
      if (n.cats === null || Array.isArray(n.cats)) o.cats = n.cats;
      o.favOnly = !!n.favOnly;
      o.unmasteredOnly = !!n.unmasteredOnly;
      o.sessionSize = num(n.sessionSize, 20);
      o.goal = num(n.goal, 20);
      if (n.formulaMode === 'text' || n.formulaMode === 'mathml') o.formulaMode = n.formulaMode;
      o.focus = !!n.focus;
      o.reduceMotion = !!n.reduceMotion;
    }
    return out;
  }

  function num(v, d) { return (typeof v === 'number' && isFinite(v)) ? v : d; }

  function pruneDaily() {
    var ks = Object.keys(state.stats.daily).sort();
    while (ks.length > 90) { delete state.stats.daily[ks.shift()]; }
  }

  function load() {
    if (state) return state;
    var raw = null;
    try {
      raw = window.localStorage.getItem(KEY);
    } catch (e) { /* 隐私模式等 */ }
    var parsed = null, corrupt = false;
    if (raw) {
      try { parsed = JSON.parse(raw); } catch (e) {
        corrupt = true;
        try { window.localStorage.setItem('chemcards:corrupt-' + Date.now(), raw); } catch (e2) {}
      }
    }
    if (corrupt) {
      try { window.localStorage.removeItem(KEY); } catch (e) {}
    }
    state = normalize(migrate(parsed));
    return state;
  }

  function persist() {
    if (memOnly) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      memOnly = true;
      if (window.__showToast) window.__showToast('⚠️ 浏览器存储不可用，本次记录不会被保存');
      return false;
    }
  }

  function save() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 500);
  }

  /* ---------- 对外 API ---------- */
  var State = {
    KEY: KEY,
    SCHEMA: SCHEMA,

    init: function () { return load(); },
    get: function () { return load(); },
    isMemOnly: function () { return memOnly; },

    saveNow: function () { if (saveTimer) clearTimeout(saveTimer); return persist(); },

    /* 收藏 */
    isFav: function (id) { return !!load().favorites[id]; },
    toggleFav: function (id) {
      var s = load();
      if (s.favorites[id]) { delete s.favorites[id]; save(); return false; }
      s.favorites[id] = Date.now(); save(); return true;
    },
    favCount: function () { return Object.keys(load().favorites).length; },
    favIds: function () { return Object.keys(load().favorites); },

    /* 掌握 (连续 2 次认识 = 已掌握 level 2) */
    isMastered: function (id) {
      var m = load().mastery[id];
      return !!(m && m.level >= 2);
    },
    grade: function (id, ok) {
      var s = load();
      var m = s.mastery[id] || { level: 0, streak: 0, n: 0, ok: 0, last: 0 };
      var wasMastered = m.level >= 2;
      m.n += 1;
      m.last = Date.now();
      var masteredNow = false;
      if (ok) {
        m.ok += 1;
        m.streak += 1;
        if (m.streak >= 2) { m.level = 2; masteredNow = !wasMastered; }
        else m.level = Math.max(m.level, 1);
      } else {
        m.streak = 0;
        m.level = Math.min(m.level, 1);
      }
      s.mastery[id] = m;
      s.stats.totals.know += ok ? 1 : 0;
      var t = todayKey();
      var d = s.stats.daily[t] = s.stats.daily[t] || { drawn: 0, know: 0 };
      d.know += ok ? 1 : 0;
      pruneDaily();
      save();
      return { level: m.level, masteredNow: masteredNow };
    },
    masteryLevel: function (id) {
      var m = load().mastery[id];
      return m ? m.level : 0;
    },
    masteredCount: function () {
      var s = load(), c = 0;
      for (var k in s.mastery) if (s.mastery[k].level >= 2) c++;
      return c;
    },

    /* 统计 */
    recordDrawn: function () {
      var s = load();
      s.stats.totals.drawn += 1;
      var t = todayKey();
      var d = s.stats.daily[t] = s.stats.daily[t] || { drawn: 0, know: 0 };
      d.drawn += 1;
      pruneDaily();
      save();
    },
    todayDrawn: function () {
      var s = load(), d = s.stats.daily[todayKey()];
      return d ? d.drawn : 0;
    },
    todayKnow: function () {
      var s = load(), d = s.stats.daily[todayKey()];
      return d ? d.know : 0;
    },
    /* 连续打卡天数: 今天(或昨天)起往回数, 每天 drawn>=goal */
    streakDays: function () {
      var s = load();
      var count = 0;
      var d = new Date();
      // 今天还没达标时, 从昨天开始数
      var td = s.stats.daily[todayKey(d)];
      if (!(td && td.drawn >= s.settings.goal)) d.setDate(d.getDate() - 1);
      while (count < 365) {
        var key = todayKey(d);
        var rec = s.stats.daily[key];
        if (!(rec && rec.drawn >= s.settings.goal)) break;
        count++;
        d.setDate(d.getDate() - 1);
      }
      return count;
    },
    dailyMap: function () { return load().stats.daily; },
    totals: function () { return load().stats.totals; },

    /* 设置 */
    setSettings: function (patch) {
      var s = load();
      for (var k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) s.settings[k] = patch[k];
      save();
    },

    /* 导出/导入 */
    exportJSON: function () {
      var s = load();
      return JSON.stringify({
        app: 'chemcards',
        kind: 'progress-backup',
        schema: SCHEMA,
        exportedAt: new Date().toISOString(),
        data: { favorites: s.favorites, mastery: s.mastery, stats: s.stats, settings: s.settings }
      }, null, 1);
    },
    importJSON: function (text, mode) {
      var obj;
      try { obj = JSON.parse(text); } catch (e) { return { error: '文件不是有效的 JSON' }; }
      if (!obj || obj.app !== 'chemcards' || obj.kind !== 'progress-backup' || !obj.data) {
        return { error: '不是本网站的进度备份文件' };
      }
      var data = obj.data;
      var counts = {
        favorites: Object.keys(data.favorites || {}).length,
        mastery: Object.keys(data.mastery || {}).length
      };
      var s = load();
      if (mode === 'overwrite') {
        s.favorites = data.favorites || {};
        s.mastery = data.mastery || {};
        if (data.settings && typeof data.settings === 'object') {
          for (var k in data.settings) if (Object.prototype.hasOwnProperty.call(data.settings, k)) {
            s.settings[k] = data.settings[k];
          }
        }
        if (data.stats && typeof data.stats === 'object') s.stats = data.stats;
        // 覆盖后仍需归一化保证字段齐全
        s = normalize(s);
      } else { /* merge: 收藏取并集, 掌握取较高 level, stats/settings 保留本地 */
        var f = data.favorites || {};
        for (var id in f) if (!s.favorites[id]) s.favorites[id] = f[id];
        var m = data.mastery || {};
        for (var id2 in m) {
          var inc = m[id2];
          var cur = s.mastery[id2];
          if (!cur || (inc.level > cur.level) ||
              (inc.level === cur.level && (inc.ok || 0) > (cur.ok || 0))) {
            s.mastery[id2] = inc;
          }
        }
      }
      state = s;
      State.saveNow();
      return { counts: counts, mode: mode };
    },
    resetProgress: function () {
      // 只清学习进度(收藏/掌握/统计), 保留用户偏好设置
      var keep = load().settings;
      state = normalize(null);
      state.settings = keep;
      State.saveNow();
    }
  };

  window.State = State;
})();
