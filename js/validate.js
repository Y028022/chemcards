/* ============================================================
   validate.js — 卡片数据校验与归一化
   原则: 任何单卡坏数据只降级或剔除、绝不崩溃;
   所有问题汇总为 warnings 数组, 由界面启动横幅与 tools/check.html 展示。
   ============================================================ */
(function () {
  'use strict';

  var CJK = /[一-鿿㐀-䶿]/;

  function hasText(v) { return typeof v === 'string' && v.trim().length > 0; }

  function cleanText(v) { return hasText(v) ? v : ''; }

  var Validate = {

    /* manifest: {categories:[{id..}], chapters:[{id..}]}
       cardsByChapter: {chapterId: [card...]}
       formulasByChapter: {chapterId: {index: {plain, mathml}}}
       返回 { cards: 全量归一化卡片数组, byChapter: {chapterId:[card]}, warnings: [str] } */
    run: function (manifest, cardsByChapter, formulasByChapter) {
      var warnings = [];
      var chapterIds = {};
      var catIds = {};
      (manifest.chapters || []).forEach(function (c) { chapterIds[c.id] = true; });
      (manifest.categories || []).forEach(function (c) { catIds[c.id] = true; });

      var cards = [];
      var byChapter = {};
      var autoId = 1;
      var seenIds = {};

      // manifest 声明的章节必须有对应数据文件, 缺失时明确告警(而非静默 0 张)
      (manifest.chapters || []).forEach(function (ch) {
        var arr = cardsByChapter[ch.id];
        if (!Array.isArray(arr) || !arr.length) {
          warnings.push('manifest 声明了章节 "' + ch.id + '"，但对应数据文件缺失或为空(检查 data/cards-' + ch.id + '.js 是否被 index.html 引用)。');
        }
      });

      Object.keys(cardsByChapter).forEach(function (chap) {
        var arr = cardsByChapter[chap];
        if (!Array.isArray(arr)) {
          warnings.push('章节 "' + chap + '" 的数据不是数组，已跳过该章。');
          return;
        }
        arr.forEach(function (raw, i) {
          if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
            warnings.push('[' + chap + '#' + i + '] 不是对象，已剔除。');
            return;
          }
          var c = {
            id: cleanText(raw.id),
            chapter: cleanText(raw.chapter) || chap,
            category: cleanText(raw.category),
            en: cleanText(raw.en),
            zh: cleanText(raw.zh),
            note: cleanText(raw.note),
            formula: null,
            source: cleanText(raw.source)
          };
          var where = '[' + (c.id || chap + '#' + i) + ']';

          if (!chapterIds[c.chapter]) {
            warnings.push(where + ' chapter="' + c.chapter + '" 不在 manifest 中，已归入「未归类」组。');
            c.chapter = 'other';
          }
          if (!catIds[c.category]) {
            warnings.push(where + ' category="' + (c.category || '空') + '" 不是合法类型，已归入「未分类」。');
            c.category = 'other';
          }
          if (!c.id) {
            c.id = 'auto-' + (autoId++);
            warnings.push(where + ' 缺少 id，已自动补发 ' + c.id + '。');
          }
          if (seenIds[c.id]) {
            c.id = c.id + '-d' + (autoId++);
            warnings.push(where + ' id 重复，已改名为 ' + c.id + '。');
          }
          seenIds[c.id] = true;
          if (!c.en) {
            if (c.zh) {
              c.en = c.zh;
              warnings.push(where + ' 缺少英文正面(en)，已用中文顶替。');
            } else {
              warnings.push(where + ' 缺少 en 与 zh，该卡将被剔除。');
              return;
            }
          }
          if (!c.zh) {
            c.zh = '—';
            warnings.push(where + ' 缺少中文背面(zh)，显示为 "—"。');
          }
          if (CJK.test(c.en) && c.zh !== c.en) {
            warnings.push(where + ' 正面 en 含有汉字，请检查数据。');
          }
          if (raw.formula && typeof raw.formula === 'object') {
            c.formula = {
              index: (raw.formula.index != null && raw.formula.index !== '') ? String(raw.formula.index) : null,
              plain: cleanText(raw.formula.plain),
              mathml: hasText(raw.formula.mathml) ? raw.formula.mathml : null
            };
          }
          if (c.category === 'formula' && !c.formula) {
            c.formula = { index: null, plain: '', mathml: null };
            warnings.push(where + ' 是公式卡但缺少 formula 字段，正面将只显示英文名。');
          }
          if (c.formula && c.formula.index != null && c.formula.index !== '') {
            var reg = formulasByChapter[c.chapter] || {};
            if (!reg[c.formula.index] && !c.formula.mathml && !c.formula.plain) {
              warnings.push(where + ' formula.index=' + c.formula.index + ' 在公式注册表中不存在。');
            }
          }
          cards.push(c);
          byChapter[c.chapter] = byChapter[c.chapter] || [];
          byChapter[c.chapter].push(c);
        });
      });

      // 公式注册表 mathml 结构抽查(懒校验, 只报告明显异常)
      Object.keys(formulasByChapter).forEach(function (chap) {
        var reg = formulasByChapter[chap];
        Object.keys(reg).forEach(function (idx) {
          var f = reg[idx];
          if (!f || typeof f !== 'object') {
            warnings.push('公式注册表 ' + chap + '#' + idx + ' 格式异常。');
          }
        });
      });

      return { cards: cards, byChapter: byChapter, warnings: warnings };
    },

    /* MathML 字符串是否能被解析(缓存于 Data)
       注意: 必须用 XML 解析器(text/xml) —— HTML 解析器对坏标记容错,
       parsererror 分支永远不会触发, 会漏检所有坏 MathML */
    mathmlParsable: function (mathml) {
      if (!mathml) return false;
      try {
        var doc = new DOMParser().parseFromString(mathml, 'text/xml');
        if (doc.getElementsByTagName('parsererror').length) return false;
        return doc.getElementsByTagName('math').length > 0;
      } catch (e) { return false; }
    }
  };

  window.Validate = Validate;
})();
