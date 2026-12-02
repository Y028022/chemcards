/* ============================================================
   data.js — 数据装配: manifest + 卡片 + 公式注册表
   - 启动三阶段: 归一化(validate.js) → 建索引(按章节×类别 id 桶) → 供 UI 查询
   - 公式解析链: card.formula.mathml → 注册表[index].mathml
                → card.formula.plain → 注册表[index].plain → 缺失提示
   ============================================================ */
(function () {
  'use strict';

  var manifest = null;
  var cards = [];          // 归一化后的全量卡片
  var byId = {};
  var byChapter = {};      // chapterId -> [card]
  var indexByChapCat = {}; // chapterId -> {cat: [ids]}
  var formulas = {};       // chapterId -> {idx: {plain, mathml}}
  var warnings = [];
  var mathmlCache = {};    // chapter|idx -> 'ok' | 'bad'
  var loadFatal = null;

  function init() {
    manifest = window.CHEMCARDS_MANIFEST;
    if (!manifest || !Array.isArray(manifest.chapters) || !Array.isArray(manifest.categories)) {
      loadFatal = 'data/manifest.js 缺失或格式错误：找不到章节与类型定义。';
      return;
    }
    var rawCards = window.CHEMCARDS_CARDS || {};
    var rawFormulas = window.CHEMCARDS_FORMULAS || {};
    formulas = rawFormulas;

    var result = Validate.run(manifest, rawCards, rawFormulas);
    warnings = result.warnings;
    byChapter = result.byChapter;
    cards = result.cards;

    cards.forEach(function (c) { byId[c.id] = c; });
    Object.keys(byChapter).forEach(function (chap) {
      indexByChapCat[chap] = {};
      byChapter[chap].forEach(function (c) {
        indexByChapCat[chap][c.category] = indexByChapCat[chap][c.category] || [];
        indexByChapCat[chap][c.category].push(c.id);
      });
    });
  }

  function chapterIds() {
    var ids = (manifest.chapters || []).map(function (c) { return c.id; });
    if (byChapter['other']) ids.push('other');
    return ids;
  }

  function categoryIds() {
    var ids = (manifest.categories || []).map(function (c) { return c.id; });
    var hasOther = false;
    Object.keys(indexByChapCat).forEach(function (chap) {
      if (indexByChapCat[chap]['other'] && indexByChapCat[chap]['other'].length) hasOther = true;
    });
    if (hasOther) ids.push('other');
    return ids;
  }

  function countIn(chap, cat) {
    var m = indexByChapCat[chap];
    return (m && m[cat]) ? m[cat].length : 0;
  }

  /* filters: {chapters: null|[...], cats: null|[...], favOnly, unmasteredOnly}
     AND 语义: 章节∩类型, 再叠加收藏/未掌握过滤 */
  function pool(filters) {
    filters = filters || {};
    var chaps = filters.chapters || chapterIds();
    var cats = filters.cats || categoryIds();
    var ids = [];
    chaps.forEach(function (chap) {
      cats.forEach(function (cat) {
        var arr = indexByChapCat[chap] && indexByChapCat[chap][cat];
        if (arr) ids = ids.concat(arr);
      });
    });
    if (filters.favOnly) {
      var favSet = {};
      State.favIds().forEach(function (id) { favSet[id] = true; });
      ids = ids.filter(function (id) { return favSet[id]; });
    }
    if (filters.unmasteredOnly) {
      ids = ids.filter(function (id) { return !State.isMastered(id); });
    }
    return ids;
  }

  function get(id) { return byId[id] || null; }

  function formulaOf(card) {
    var fx = card.formula;
    if (!fx) return null;
    var regPlain = null;
    if (fx.index != null) {
      var reg = formulas[card.chapter];
      var entry = reg && reg[String(fx.index)];
      if (entry) regPlain = entry.plain || null;
    }
    var out = null;
    if (fx.mathml && mathmlOK(fx.mathml)) {
      out = { mathml: fx.mathml, plain: fx.plain || regPlain || '' };
    } else if (fx.index != null) {
      var reg2 = formulas[card.chapter];
      var entry2 = reg2 && reg2[String(fx.index)];
      if (entry2 && entry2.mathml && mathmlOK(entry2.mathml)) {
        out = { mathml: entry2.mathml, plain: entry2.plain || fx.plain || '' };
      } else if (entry2 && entry2.plain) {
        out = { mathml: null, plain: entry2.plain };
      }
    }
    if (!out && fx.plain) out = { mathml: null, plain: fx.plain };
    if (!out) return null;
    // 多占位公式组: 卡片 plain 含多个公式(比注册表单条更全)时, 作为完整文本版一并给出
    if (fx.plain && regPlain && fx.plain !== regPlain &&
        (fx.plain.indexOf(regPlain) >= 0 || fx.plain.indexOf(';') >= 0)) {
      out.extraPlain = fx.plain;
    }
    return out;
  }

  /* 缓存键用 mathml 字符串本身: 卡片级与注册表级共用同一字符串即共用结果,
     不同字符串绝不互相污染 */
  function mathmlOK(mathml) {
    if (mathmlCache[mathml] === undefined) {
      mathmlCache[mathml] = Validate.mathmlParsable(mathml) ? 'ok' : 'bad';
    }
    return mathmlCache[mathml] === 'ok';
  }

  window.Data = {
    init: init,
    manifest: function () { return manifest; },
    cards: function () { return cards; },
    warnings: function () { return warnings; },
    loadFatal: function () { return loadFatal; },
    chapterIds: chapterIds,
    categoryIds: categoryIds,
    countIn: countIn,
    countChapCat: countIn,
    pool: pool,
    get: get,
    formulaOf: formulaOf,
    chapterById: function (id) {
      var cs = (manifest.chapters || []).filter(function (c) { return c.id === id; });
      return cs[0] || null;
    },
    categoryById: function (id) {
      var cs = (manifest.categories || []).filter(function (c) { return c.id === id; });
      return cs[0] || null;
    }
  };
})();
