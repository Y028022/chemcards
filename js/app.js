/* ============================================================
   app.js — 化工原理英语复习卡 · 界面与交互
   学习状态机: IDLE → (建队) → FRONT(正面英文) → BACK(翻面中文)
              → GRADED(判级闪卡 0.38s) → 下一张 → 队列空 → SUMMARY
   ============================================================ */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* ---------- 会话状态 ---------- */
  var ui = {
    mode: 'idle',            // 'idle' | 'study'
    side: 'front',           // 'front' | 'back'
    chapters: null,          // null=全部, 否则 id 数组
    cats: null,              // null=全部
    favChapters: null,       // 收藏夹抽屉内的章节筛选
    grading: false,
    gradeTimer: null,        // 判级 380ms 定时器句柄(结束时必须清理)
    study: null,             // {queue, pos, drawn, know, unknown, wrongIds, reappear, started}
    pausedStudy: null,       // 提前结束且队列未抽完的本轮(可继续)
    current: null,           // 当前卡片
    lastWrongIds: []         // 上一轮错卡, 供总结页重练
  };

  var CAT_BG = {
    term: '#DCEBFF', concept: '#DCF3DF', formula: '#EAE0FF',
    qanda: '#FFE7D1', pitfall: '#FFDFE7', other: '#EFECE9'
  };

  /* ============================================================
     初始化
     ============================================================ */
  function init() {
    Data.init();
    State.init();

    if (Data.loadFatal()) {
      showFatal(Data.loadFatal());
      return;
    }

    buildWarnbar();
    renderTopbar();
    bindStaticEvents();
    registerSW();
    syncSettingsUI(); // 设置 → 界面(含筛选 chips、开关、动效类)
  }

  /* 把 State 中的设置同步到全部界面控件(导入/重置后也要调用) */
  function syncSettingsUI() {
    var s = State.get().settings;
    ui.chapters = s.chapters;
    ui.cats = s.cats;
    $('favOnlyToggle').checked = !!s.favOnly;
    $('unmasteredToggle').checked = !!s.unmasteredOnly;
    $('focusToggle').checked = !!s.focus;
    $('motionToggle').checked = !!s.reduceMotion;
    applyBodyClasses();
    renderFilters();
    renderSessionSize();
    renderFormulaMode();
    renderGoalButtons();
    updatePoolCount();
    updateGoalPill();
  }

  function showFatal(msg) {
    var box = el('div', 'warnbar');
    box.style.cssText = 'display:block;max-width:640px;margin:80px auto;padding:24px;font-size:15px;';
    box.textContent = '❌ ' + msg + ' 请检查文件是否完整（见 维护指南.md）。';
    document.body.appendChild(box);
  }

  function applyBodyClasses() {
    var s = State.get().settings;
    document.body.classList.toggle('focus-mode', !!s.focus);
    document.body.classList.toggle('reduce-motion', !!s.reduceMotion);
  }

  function buildWarnbar() {
    var warnings = Data.warnings();
    if (!warnings.length) return;
    var bar = el('div', 'warnbar');
    bar.appendChild(el('span', null, '⚠️ 数据检查发现 ' + warnings.length + ' 条问题（不影响使用，详情见 tools/check.html 与维护指南）'));
    var btn = el('button', null, '查看明细');
    var detail = el('div', 'warn-detail', warnings.slice(0, 60).join('\n'));
    btn.addEventListener('click', function () { bar.classList.toggle('open'); });
    bar.appendChild(btn);
    bar.appendChild(detail);
    var topbar = document.querySelector('.topbar');
    topbar.parentNode.insertBefore(bar, topbar.nextSibling);
  }

  /* ============================================================
     筛选器
     ============================================================ */
  function renderFilters() {
    var chBox = $('chapterChips');
    chBox.innerHTML = '';
    Data.chapterIds().forEach(function (id) {
      var meta = Data.chapterById(id) || { nameZh: '未归类', emoji: '❓' };
      var total = 0;
      Data.categoryIds().forEach(function (cat) { total += Data.countIn(id, cat); });
      var chip = el('button', 'chip chapter-chip' + (isChapOn(id) ? ' on' : ' off'));
      chip.type = 'button';
      chip.appendChild(el('span', 'chip-emoji', meta.emoji || '📚'));
      chip.appendChild(el('span', null, meta.nameZh || id));
      chip.appendChild(el('span', 'chip-count', String(total)));
      chip.addEventListener('click', function () { toggleChapter(id); });
      chBox.appendChild(chip);
    });

    var catBox = $('categoryChips');
    catBox.innerHTML = '';
    Data.categoryIds().forEach(function (id) {
      var meta = Data.categoryById(id) || { nameZh: '未分类', emoji: '🏷️' };
      var total = 0;
      Data.chapterIds().forEach(function (chap) { total += Data.countIn(chap, id); });
      var chip = el('button', 'chip cat-chip cat-' + id + (isCatOn(id) ? ' on' : ' off'));
      chip.type = 'button';
      chip.appendChild(el('span', 'chip-emoji', meta.emoji || '🏷️'));
      chip.appendChild(el('span', null, meta.nameZh || id));
      chip.appendChild(el('span', 'chip-count', String(total)));
      chip.addEventListener('click', function () { toggleCat(id); });
      catBox.appendChild(chip);
    });
  }

  function isChapOn(id) { return ui.chapters === null || ui.chapters.indexOf(id) >= 0; }
  function isCatOn(id) { return ui.cats === null || ui.cats.indexOf(id) >= 0; }

  /* 语义: 全选状态下点某个 chip → 只留该章/该类型(符合"选择后只抽该种类");
     部分选中时点 chip → 加入/移除; 全部移除 → 恢复全选 */
  function toggleChapter(id) {
    var all = Data.chapterIds();
    if (ui.chapters === null) {
      ui.chapters = [id]; // 全选 → 只留这一个
    } else {
      var i = ui.chapters.indexOf(id);
      if (i >= 0) { ui.chapters.splice(i, 1); } else { ui.chapters.push(id); }
      if (ui.chapters.length === 0) { ui.chapters = null; toast('至少保留一个章节，已恢复全选'); }
      else if (ui.chapters.length === all.length) ui.chapters = null; // 全选 = null
    }
    State.setSettings({ chapters: ui.chapters });
    renderFilters(); updatePoolCount();
  }

  function toggleCat(id) {
    var all = Data.categoryIds();
    if (ui.cats === null) {
      ui.cats = [id]; // 全选 → 只留这一个
    } else {
      var i = ui.cats.indexOf(id);
      if (i >= 0) { ui.cats.splice(i, 1); } else { ui.cats.push(id); }
      if (ui.cats.length === 0) { ui.cats = null; toast('至少保留一个类型，已恢复全选'); }
      else if (ui.cats.length === all.length) ui.cats = null;
    }
    State.setSettings({ cats: ui.cats });
    renderFilters(); updatePoolCount();
  }

  function currentFilters() {
    return {
      chapters: ui.chapters,
      cats: ui.cats,
      favOnly: $('favOnlyToggle').checked,
      unmasteredOnly: $('unmasteredToggle').checked
    };
  }

  function updatePoolCount() {
    var n = Data.pool(currentFilters()).length;
    $('poolCount').textContent = '符合条件 ' + n + ' 张';
  }

  function renderSessionSize() {
    var size = State.get().settings.sessionSize;
    document.querySelectorAll('#sessionSizeRow .size-btn').forEach(function (b) {
      b.classList.toggle('selected', Number(b.getAttribute('data-size')) === size);
    });
  }

  function renderFormulaMode() {
    var mode = State.get().settings.formulaMode;
    document.querySelectorAll('#formulaModeRow .size-btn').forEach(function (b) {
      b.classList.toggle('selected', b.getAttribute('data-mode') === mode);
    });
  }

  function renderGoalButtons() {
    var goal = State.get().settings.goal;
    document.querySelectorAll('.size-btn[data-goal]').forEach(function (b) {
      b.classList.toggle('selected', Number(b.getAttribute('data-goal')) === goal);
    });
  }

  /* ============================================================
     顶栏
     ============================================================ */
  function renderTopbar() {
    $('favCount').textContent = State.favCount();
    updateGoalPill();
  }

  function updateGoalPill() {
    var goal = State.get().settings.goal || 20;
    var drawn = Math.min(State.todayDrawn(), goal);
    var deg = Math.round(drawn / goal * 360);
    $('goalRing').style.setProperty('--goal-deg', deg + 'deg');
    $('goalText').textContent = '今日 ' + drawn + ' / ' + goal;
  }

  /* ============================================================
     学习状态机
     ============================================================ */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function startStudy(idsOverride) {
    // 清掉可能残留的判级定时器(否则过期 draw() 会作用到新会话)
    if (ui.gradeTimer) { clearTimeout(ui.gradeTimer); ui.gradeTimer = null; }
    // 让触发按钮失焦, 防止后续 Enter/空格再次误触发
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    var ids = idsOverride || Data.pool(currentFilters());
    if (!ids.length) {
      toast('😢 没有符合条件的卡片，试试调整筛选');
      return;
    }
    var queue = shuffle(ids);
    var size = State.get().settings.sessionSize;
    if (size > 0 && queue.length > size) queue = queue.slice(0, size);
    ui.study = {
      queue: queue, pos: 0,
      drawn: 0, know: 0, unknown: 0,
      wrongIds: [], reappear: {}, started: Date.now()
    };
    ui.mode = 'study';
    closeAllDrawers();
    showStudyUI(true);
    draw();
  }

  function showStudyUI(on) {
    $('cardWrap').hidden = !on;
    $('cardMeta').hidden = !on;
    $('actionBar').hidden = !on;
    $('hintline').hidden = !on;
    $('emptyBox').hidden = on;
  }

  function draw() {
    var st = ui.study;
    if (!st || st.pos >= st.queue.length) { endRound(); return; }
    var card = Data.get(st.queue[st.pos++]);
    if (!card) { draw(); return; } // 防御
    ui.current = card;
    ui.side = 'front';
    ui.grading = false;
    var cardEl = $('card');
    cardEl.classList.remove('flipped', 'graded-good', 'graded-bad');
    cardEl.setAttribute('data-category', card.category);
    $('cardWrap').style.setProperty('--tape-color', CAT_BG[card.category] || '#EFECE9');

    renderFront(card);
    renderBack(card);
    renderMeta(card);
    st.drawn += 1;
    State.recordDrawn();
    updateGoalPill();
    updateActionButtons();
  }

  function renderFront(card) {
    var isFormula = card.category === 'formula';
    $('frontTitle').textContent = isFormula ? card.en : '';
    $('frontTitle').style.display = isFormula ? '' : 'none';
    $('frontText').textContent = isFormula ? '' : card.en;
    $('frontText').style.display = isFormula ? 'none' : '';
    renderFormulaInto($('frontMath'), card);
  }

  function renderBack(card) {
    $('backTitle').textContent = card.zh;
    $('backNote').textContent = card.note || '';
    $('backNote').style.display = card.note ? '' : 'none';
    renderFormulaInto($('backMath'), card);
  }

  function renderFormulaInto(container, card) {
    container.innerHTML = '';
    if (card.category !== 'formula') {
      container.style.display = 'none';
      return;
    }
    container.style.display = '';
    var f = Data.formulaOf(card);
    var mode = State.get().settings.formulaMode;
    var fullText = f && (f.extraPlain || f.plain);
    if (mode === 'mathml' && f && f.mathml) {
      container.innerHTML = f.mathml;
      if (f.extraPlain) {
        container.appendChild(el('div', 'math-extra', f.extraPlain));
      }
    } else if (fullText) {
      container.appendChild(el('span', 'math-fallback', fullText));
    } else {
      container.appendChild(el('span', 'math-fallback', '（公式见原文图片）'));
    }
  }

  function renderMeta(card) {
    var chapMeta = Data.chapterById(card.chapter) || { nameZh: '未归类', emoji: '❓' };
    var catMeta = Data.categoryById(card.category) || { nameZh: '未分类', emoji: '🏷️' };
    var chip = $('metaChapter');
    chip.textContent = (chapMeta.emoji || '📚') + ' ' + (chapMeta.nameZh || card.chapter);
    var badge = $('metaCategory');
    badge.className = 'badge cat-badge cat-' + card.category;
    badge.textContent = (catMeta.emoji || '🏷️') + ' ' + (catMeta.nameZh || card.category);
    $('metaCount').textContent = '第 ' + ui.study.drawn + ' 张 · 已看 ' + ui.study.drawn;
    $('metaSource').textContent = card.source ? '📎 ' + card.source : '';
    // 已掌握标记
    if (State.isMastered(card.id)) {
      $('metaCount').textContent += ' · ✅已掌握';
    }
  }

  function updateActionButtons() {
    $('flipBtn').querySelector('.flip-btn-label').textContent = (ui.side === 'front') ? '显示中文' : '返回英文';
    $('cardFavBtn').classList.toggle('on', State.isFav(ui.current.id));
    $('cardFavBtn').textContent = State.isFav(ui.current.id) ? '★' : '⭐';
    $('cardFavBtn').title = State.isFav(ui.current.id) ? '取消收藏 (S)' : '收藏 (S)';
    $('knowBtn').disabled = false;
    $('unknownBtn').disabled = false;
    $('skipBtn').disabled = false;
    $('flipBtn').disabled = false;
  }

  function flip(toSide) {
    if (ui.mode !== 'study' || !ui.current) return;
    ui.side = (toSide === 'back') ? 'back' : (toSide === 'front') ? 'front' : (ui.side === 'front' ? 'back' : 'front');
    $('card').classList.toggle('flipped', ui.side === 'back');
    updateActionButtons();
  }

  function grade(ok) {
    if (ui.mode !== 'study' || ui.grading || !ui.current) return;
    ui.grading = true;
    var st = ui.study;
    var card = ui.current;
    var result = State.grade(card.id, ok);
    if (ok) {
      st.know += 1;
      if (result.masteredNow) toast('🎉 连续认识 2 次，「' + card.zh.slice(0, 12) + '…」已掌握！');
    } else {
      st.unknown += 1;
      st.wrongIds.push(card.id);
      var times = st.reappear[card.id] || 0;
      if (times < 2) {
        st.reappear[card.id] = times + 1;
        var rest = st.queue.length - st.pos;
        var at = st.pos + 2 + Math.floor(Math.random() * Math.max(rest, 1));
        st.queue.splice(Math.min(at, st.queue.length), 0, card.id);
      }
    }
    $('card').classList.add(ok ? 'graded-good' : 'graded-bad');
    $('knowBtn').disabled = true;
    $('unknownBtn').disabled = true;
    $('flipBtn').disabled = true;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    var stRef = ui.study; // 会话引用: 定时器只在会话未变时生效
    ui.gradeTimer = setTimeout(function () {
      ui.gradeTimer = null;
      if (ui.study === stRef && ui.mode === 'study') draw();
    }, 380);
  }

  function skip() {
    if (ui.mode !== 'study' || ui.grading || !ui.current) return;
    ui.study.queue.push(ui.current.id);
    draw();
  }

  function endRound() {
    if (ui.mode !== 'study') return;
    ui.mode = 'idle';
    var st = ui.study;
    if (ui.gradeTimer) { clearTimeout(ui.gradeTimer); ui.gradeTimer = null; }
    ui.lastWrongIds = st.wrongIds.slice();
    ui.pausedStudy = (st.pos < st.queue.length) ? st : null; // 队列未抽完可继续本轮
    showStudyUI(false);
    $('emptyText').textContent = '本轮完成！';
    $('emptySub').textContent = '点击左侧「开始学习」再来一轮，或去总结页重练错卡';
    showSummary(st);
    ui.current = null;
    ui.study = null;
  }

  function showSummary(st) {
    var total = st.know + st.unknown;
    var rate = total ? Math.round(st.know / total * 100) : 0;
    $('summaryEmoji').textContent = rate >= 80 ? '🎉' : rate >= 50 ? '💪' : '📚';
    $('summaryTitle').textContent = (st.pos < st.queue.length) ? '本轮提前结束' : '本轮完成！';
    $('summaryStats').innerHTML = '';
    var tiles = [
      ['已看', st.drawn], ['认识', st.know], ['不认识', st.unknown], ['正确率', rate + '%']
    ];
    tiles.forEach(function (t) {
      var tile = el('div', 'stat-tile');
      tile.appendChild(el('div', 'stat-num', String(t[1])));
      tile.appendChild(el('div', 'stat-label', t[0]));
      $('summaryStats').appendChild(tile);
    });
    var wrongBox = $('summaryWrongBox');
    var wrongList = $('summaryWrongList');
    wrongList.innerHTML = '';
    if (st.wrongIds.length) {
      wrongBox.hidden = false;
      // 去重保持顺序
      var seen = {};
      st.wrongIds.forEach(function (id) {
        if (seen[id]) return;
        seen[id] = true;
        var c = Data.get(id);
        if (!c) return;
        var item = el('div', 'wrong-item');
        item.appendChild(el('div', 'wrong-en', c.en));
        item.appendChild(el('div', 'wrong-zh', c.zh));
        item.addEventListener('click', function () { hideSummary(); startStudy([id]); });
        wrongList.appendChild(item);
      });
    } else {
      wrongBox.hidden = true;
    }
    $('summaryResumeBtn').hidden = !ui.pausedStudy;
    openOverlay('summary');
  }

  function hideSummary() { closeOverlay('summary'); }
  function openOverlay(name) {
    $('summaryBackdrop').hidden = (name !== 'summary');
    $('summaryBox').hidden = (name !== 'summary');
    $('helpBackdrop').hidden = (name !== 'help');
    $('helpBox').hidden = (name !== 'help');
  }
  function closeOverlay(name) {
    if (name === 'summary') { $('summaryBackdrop').hidden = true; $('summaryBox').hidden = true; }
    if (name === 'help') { $('helpBackdrop').hidden = true; $('helpBox').hidden = true; }
  }
  function anyOverlayOpen() {
    return !$('summaryBox').hidden || !$('helpBox').hidden;
  }

  /* ============================================================
     收藏
     ============================================================ */
  function toggleFavCurrent() {
    if (ui.mode !== 'study' || !ui.current) return;
    var on = State.toggleFav(ui.current.id);
    $('cardFavBtn').classList.toggle('on', on);
    $('cardFavBtn').textContent = on ? '★' : '⭐';
    $('favCount').textContent = State.favCount();
    toast(on ? '⭐ 已收藏' : '已取消收藏');
  }

  function renderFavPanel() {
    $('favDrawerCount').textContent = '(' + State.favCount() + ')';
    var chBox = $('favChapterChips');
    chBox.innerHTML = '';
    // 章节筛选: null=全部
    var chipAll = el('button', 'chip chapter-chip' + (ui.favChapters === null ? ' on' : ' off'));
    chipAll.type = 'button';
    chipAll.textContent = '全部';
    chipAll.addEventListener('click', function () { ui.favChapters = null; renderFavPanel(); });
    chBox.appendChild(chipAll);
    Data.chapterIds().forEach(function (id) {
      var meta = Data.chapterById(id) || { nameZh: '未归类', emoji: '❓' };
      var chip = el('button', 'chip chapter-chip' + (ui.favChapters !== null && ui.favChapters.indexOf(id) >= 0 ? ' on' : ' off'));
      chip.type = 'button';
      chip.appendChild(el('span', 'chip-emoji', meta.emoji || '📚'));
      chip.appendChild(el('span', null, meta.nameZh || id));
      chip.addEventListener('click', function () {
        if (ui.favChapters === null) ui.favChapters = Data.chapterIds().slice();
        var i = ui.favChapters.indexOf(id);
        if (i >= 0) { ui.favChapters.splice(i, 1); } else { ui.favChapters.push(id); }
        if (ui.favChapters.length === 0 || ui.favChapters.length === Data.chapterIds().length) ui.favChapters = null;
        renderFavPanel();
      });
      chBox.appendChild(chip);
    });

    var list = $('favList');
    list.innerHTML = '';
    var ids = State.favIds();
    var shown = 0;
    ids.forEach(function (id) {
      var c = Data.get(id);
      if (!c) return;
      if (ui.favChapters !== null && ui.favChapters.indexOf(c.chapter) < 0) return;
      shown++;
      var chapMeta = Data.chapterById(c.chapter) || { nameZh: '未归类', emoji: '❓' };
      var catMeta = Data.categoryById(c.category) || { nameZh: '未分类', emoji: '🏷️' };
      var item = el('div', 'fav-item');
      var main = el('div', 'fav-main');
      main.appendChild(el('div', 'fav-en', c.en));
      main.appendChild(el('div', 'fav-zh', c.zh));
      var metaRow = el('div', 'fav-meta');
      var b1 = el('span', 'badge cat-badge cat-' + c.category, (catMeta.emoji || '') + ' ' + (catMeta.nameZh || ''));
      var b2 = el('span', 'chip chapter-chip', (chapMeta.emoji || '') + ' ' + (chapMeta.nameZh || ''));
      metaRow.appendChild(b1);
      metaRow.appendChild(b2);
      main.appendChild(metaRow);
      item.appendChild(main);
      var unstar = el('button', 'fav-unstar', '★');
      unstar.title = '取消收藏';
      unstar.addEventListener('click', function (e) {
        e.stopPropagation();
        State.toggleFav(id);
        $('favCount').textContent = State.favCount();
        if (ui.mode === 'study' && ui.current) updateActionButtons();
        renderFavPanel();
      });
      item.appendChild(unstar);
      item.addEventListener('click', function () {
        closeDrawer('favDrawer');
        startStudy([id]);
      });
      list.appendChild(item);
    });
    if (!shown) list.appendChild(el('div', 'fav-empty', '还没有收藏的卡片哦，学习中点 ⭐ 即可收藏。'));
  }

  /* ============================================================
     统计
     ============================================================ */
  function renderStats() {
    var t = State.totals();
    var tiles = [
      [t.drawn, '累计抽卡'],
      [t.know, '累计认识'],
      [State.masteredCount(), '已掌握'],
      [State.favCount(), '收藏'],
      [State.streakDays(), '连续打卡天'],
      [State.todayDrawn(), '今日已学']
    ];
    var grid = $('statsGrid');
    grid.innerHTML = '';
    tiles.forEach(function (pair) {
      var tile = el('div', 'stat-tile');
      tile.appendChild(el('div', 'stat-num', String(pair[0])));
      tile.appendChild(el('div', 'stat-label', pair[1]));
      grid.appendChild(tile);
    });
    // 目标环
    var goal = State.get().settings.goal || 20;
    var drawn = Math.min(State.todayDrawn(), goal);
    $('goalRingBig').style.setProperty('--goal-deg', Math.round(drawn / goal * 360) + 'deg');
    $('goalBigText').textContent = drawn + ' / ' + goal;
    $('goalStreak').textContent = '🔥 连续打卡 ' + State.streakDays() + ' 天';
    // 近 7 天点阵
    var dots = $('goalDots');
    dots.innerHTML = '';
    var dayNames = ['日', '一', '二', '三', '四', '五', '六'];
    var daily = State.dailyMap();
    var today = new Date();
    for (var i = 6; i >= 0; i--) {
      var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      var key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      var rec = daily[key];
      var done = !!(rec && rec.drawn >= goal);
      var dot = el('span', 'goal-dot' + (done ? ' done' : '') + (i === 0 ? ' today' : ''), dayNames[d.getDay()]);
      dot.title = key + ' ' + (rec ? rec.drawn : 0) + ' 张';
      dots.appendChild(dot);
    }
  }

  function doExport() {
    var json = State.exportJSON();
    var blob = new Blob([json], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = el('a');
    a.href = url;
    var d = new Date();
    a.download = 'chemcards-backup-' + d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast('📤 备份已导出');
  }

  function doImport(text) {
    var res = State.importJSON(text, 'merge'); // 先解析预览
    if (res.error) { toast('❌ ' + res.error); return; }
    // 预览确认: 合并 / 覆盖
    var choice = window.confirm(
      '备份内容：收藏 ' + res.counts.favorites + ' 条、掌握记录 ' + res.counts.mastery + ' 条。\n\n' +
      '点「确定」= 合并导入（收藏取并集、掌握取较高水平，本机统计与设置保留）\n' +
      '点「取消」= 覆盖导入（收藏/掌握/统计/设置全部以备份为准，界面会同步刷新）'
    );
    var final = State.importJSON(text, choice ? 'merge' : 'overwrite');
    if (final.error) { toast('❌ ' + final.error); return; }
    renderTopbar();
    renderStats();
    syncSettingsUI(); // 覆盖模式会带入备份中的设置, 全部控件重同步
    if (ui.mode === 'study' && ui.current) updateActionButtons();
    toast('📥 导入完成（' + (choice ? '合并' : '覆盖') + '模式）');
  }

  /* ============================================================
     抽屉 / 弹层 / Toast
     ============================================================ */
  function openDrawer(name) {
    closeAllDrawers();
    closeAllOverlays();
    $('favDrawerBackdrop').hidden = (name !== 'favDrawer');
    $('favDrawer').hidden = (name !== 'favDrawer');
    $('statsDrawerBackdrop').hidden = (name !== 'statsDrawer');
    $('statsDrawer').hidden = (name !== 'statsDrawer');
    $('settingsDrawerBackdrop').hidden = (name !== 'settingsDrawer');
    $('settingsDrawer').hidden = (name !== 'settingsDrawer');
    if (name === 'favDrawer') renderFavPanel();
    if (name === 'statsDrawer') renderStats();
  }
  function closeDrawer(name) {
    $('favDrawerBackdrop').hidden = true; $('favDrawer').hidden = true;
    $('statsDrawerBackdrop').hidden = true; $('statsDrawer').hidden = true;
    $('settingsDrawerBackdrop').hidden = true; $('settingsDrawer').hidden = true;
  }
  function closeAllDrawers() { closeDrawer(); }
  function anyDrawerOpen() {
    return !$('favDrawer').hidden || !$('statsDrawer').hidden || !$('settingsDrawer').hidden;
  }
  function closeAllOverlays() {
    closeOverlay('summary');
    closeOverlay('help');
  }

  var toastTimer = null;
  function toast(msg) {
    window.__showToast = toast; // state.js 用
    var t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    t.style.animation = 'none';
    void t.offsetWidth; // 重启动画
    t.style.animation = '';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2400);
  }
  window.__showToast = toast;

  /* ============================================================
     键盘
     ============================================================ */
  function onKey(e) {
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    var k = e.key;

    if (k === '?') { e.preventDefault(); openOverlay('help'); return; }

    // 学习快捷键只在无弹层/无抽屉时生效(帮助/设置打开时按空格不应翻面)
    var blocked = anyOverlayOpen() || anyDrawerOpen();

    if (ui.mode === 'study' && !blocked) {
      if (k === ' ' || k === 'Spacebar' || k === 'Enter' || k === 'f' || k === 'F') { e.preventDefault(); flip(); }
      else if (k === 'ArrowLeft' || k === '1') { e.preventDefault(); grade(false); }
      else if (k === 'ArrowRight' || k === '2') { e.preventDefault(); grade(true); }
      else if (k === 's' || k === 'S') { e.preventDefault(); toggleFavCurrent(); }
      else if (k === 'Escape') { e.preventDefault(); endRound(); }
      return;
    }

    if (k === 'Escape') {
      if (anyOverlayOpen()) closeAllOverlays();
      else if (anyDrawerOpen()) closeAllDrawers();
    }
  }

  /* ============================================================
     PWA: 仅 http(s) 注册, file:// 自动跳过
     ============================================================ */
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    var proto = window.location.protocol;
    var host = window.location.hostname;
    // Service Worker 只在安全上下文可用: https, 或 localhost/127.0.0.1 的 http
    // file:// 双击打开时自动跳过, 不影响使用
    var secure = (proto === 'https:') ||
      (proto === 'http:' && (host === 'localhost' || host === '127.0.0.1'));
    if (!secure) return;
    navigator.serviceWorker.register('sw.js').catch(function () { /* 静默失败 */ });
  }

  /* ============================================================
     静态事件绑定
     ============================================================ */
  function bindStaticEvents() {
    // 开始学习
    $('startBtn').addEventListener('click', function () { startStudy(); });
    $('favOnlyQuick').addEventListener('click', function () {
      $('favOnlyToggle').checked = true;
      State.setSettings({ favOnly: true });
      updatePoolCount();
      startStudy();
    });

    // 筛选
    $('chAllBtn').addEventListener('click', function () { ui.chapters = null; State.setSettings({ chapters: null }); renderFilters(); updatePoolCount(); });
    $('catAllBtn').addEventListener('click', function () { ui.cats = null; State.setSettings({ cats: null }); renderFilters(); updatePoolCount(); });
    $('favOnlyToggle').addEventListener('change', function () { State.setSettings({ favOnly: this.checked }); updatePoolCount(); });
    $('unmasteredToggle').addEventListener('change', function () { State.setSettings({ unmasteredOnly: this.checked }); updatePoolCount(); });

    // 每轮张数
    document.querySelectorAll('#sessionSizeRow .size-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        State.setSettings({ sessionSize: Number(b.getAttribute('data-size')) });
        renderSessionSize();
      });
    });
    // 每日目标
    document.querySelectorAll('.size-btn[data-goal]').forEach(function (b) {
      b.addEventListener('click', function () {
        State.setSettings({ goal: Number(b.getAttribute('data-goal')) });
        renderGoalButtons(); updateGoalPill();
      });
    });
    // 公式模式
    document.querySelectorAll('#formulaModeRow .size-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        State.setSettings({ formulaMode: b.getAttribute('data-mode') });
        renderFormulaMode();
        if (ui.mode === 'study' && ui.current) { renderFront(ui.current); renderBack(ui.current); }
      });
    });

    // 卡片交互
    $('card').addEventListener('click', function () { flip(); });
    $('flipBtn').addEventListener('click', function () { flip(); });
    $('knowBtn').addEventListener('click', function () { grade(true); });
    $('unknownBtn').addEventListener('click', function () { grade(false); });
    $('skipBtn').addEventListener('click', function () { skip(); });
    $('cardFavBtn').addEventListener('click', function () { toggleFavCurrent(); });
    $('endBtn').addEventListener('click', function () { endRound(); });

    // 顶栏
    $('favBtn').addEventListener('click', function () { openDrawer('favDrawer'); });
    $('statsBtn').addEventListener('click', function () { openDrawer('statsDrawer'); });
    $('settingsBtn').addEventListener('click', function () { openDrawer('settingsDrawer'); });
    $('helpBtn').addEventListener('click', function () { openOverlay('help'); });
    $('brandBtn').addEventListener('click', function () {
      if (ui.mode === 'study') endRound();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 抽屉关闭
    document.querySelectorAll('.close-btn').forEach(function (b) {
      b.addEventListener('click', function () { closeDrawer(b.getAttribute('data-close')); });
    });
    ['favDrawerBackdrop', 'statsDrawerBackdrop', 'settingsDrawerBackdrop'].forEach(function (id) {
      $(id).addEventListener('click', function () { closeAllDrawers(); });
    });
    // 弹层关闭
    $('summaryBackdrop').addEventListener('click', function () { hideSummary(); });
    $('summaryCloseBtn').addEventListener('click', function () { hideSummary(); });
    $('summaryRetryBtn').addEventListener('click', function () {
      // 去重(同一张卡本轮可能因回插被判「不认识」多次)
      var seen = {};
      var ids = (ui.lastWrongIds || []).filter(function (id) { if (seen[id]) return false; seen[id] = true; return true; });
      hideSummary();
      if (ids.length) startStudy(ids);
      else toast('本轮没有错卡 🎉');
    });
    $('summaryResumeBtn').addEventListener('click', function () {
      if (!ui.pausedStudy) return;
      var st = ui.pausedStudy;
      ui.pausedStudy = null;
      hideSummary();
      ui.study = st;
      ui.mode = 'study';
      showStudyUI(true);
      draw();
    });
    $('helpBackdrop').addEventListener('click', function () { closeOverlay('help'); });
    document.querySelectorAll('#helpBox [data-close]').forEach(function (b) {
      b.addEventListener('click', function () { closeOverlay('help'); });
    });

    // 收藏夹抽屉
    $('favStudyBtn').addEventListener('click', function () {
      var ids = State.favIds().filter(function (id) {
        var c = Data.get(id);
        return c && (ui.favChapters === null || ui.favChapters.indexOf(c.chapter) >= 0);
      });
      closeDrawer('favDrawer');
      startStudy(ids);
    });

    // 备份
    $('exportBtn').addEventListener('click', doExport);
    $('importBtn').addEventListener('click', function () { $('importFile').click(); });
    $('importFile').addEventListener('change', function () {
      var file = this.files && this.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { doImport(String(reader.result)); };
      reader.readAsText(file, 'utf-8');
      this.value = '';
    });
    $('resetBtn').addEventListener('click', function () {
      if (window.confirm('确定清空所有收藏与学习进度吗？（界面与筛选设置会保留）\n此操作不可恢复，建议先导出备份。')) {
        State.resetProgress();
        renderTopbar(); renderStats(); renderFavPanel();
        syncSettingsUI();
        toast('🗑️ 已清空进度（设置保留）');
      }
    });

    // 设置
    $('focusToggle').addEventListener('change', function () {
      State.setSettings({ focus: this.checked });
      applyBodyClasses();
    });
    $('motionToggle').addEventListener('change', function () {
      State.setSettings({ reduceMotion: this.checked });
      applyBodyClasses();
    });

    // 键盘
    document.addEventListener('keydown', onKey);

    // 关闭页面前冲刷防抖中的保存
    window.addEventListener('pagehide', function () { State.saveNow(); });

    // 移动端筛选面板折叠
    var panelToggle = $('panelToggle');
    if (panelToggle) {
      panelToggle.addEventListener('click', function () {
        $('sidePanel').classList.toggle('collapsed');
        panelToggle.textContent = $('sidePanel').classList.contains('collapsed') ? '🎛️ 展开筛选设置 ▸' : '🎛️ 收起筛选设置 ▾';
      });
    }
  }

  /* ---------- 启动 ---------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* ============================================================
     测试钩子(对用户无影响) + 自动化测试(?autotest=1)
     ============================================================ */
  window.__ChemCards = {
    get ui() { return ui; },
    startStudy: startStudy,
    flip: flip,
    grade: grade,
    skip: skip,
    endRound: endRound,
    toggleFavCurrent: toggleFavCurrent,
    openDrawer: openDrawer,
    closeAllDrawers: closeAllDrawers,
    toast: toast
  };

  function runAutotest() {
    var out = [];
    var pass = 0, fail = 0;
    function t(name, cond, detail) {
      out.push((cond ? 'PASS' : 'FAIL') + ' | ' + name + (detail ? ' | ' + detail : ''));
      if (cond) pass++; else fail++;
    }
    function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

    setTimeout(function () {
      var total = Data.cards().length;
      var poolN = Data.pool(currentFilters()).length;
      t('数据加载', total > 500, '共 ' + total + ' 张');
      t('筛选池', poolN === total, 'pool=' + poolN);
      t('无警告', Data.warnings().length === 0, 'warnings=' + Data.warnings().length);
      t('筛选chips渲染', document.querySelectorAll('#chapterChips .chip').length === Data.chapterIds().length, '章节chips=' + document.querySelectorAll('#chapterChips .chip').length);
      t('类别chips渲染', document.querySelectorAll('#categoryChips .chip').length === Data.categoryIds().length, '类别chips=' + document.querySelectorAll('#categoryChips .chip').length);
      t('初始卡片隐藏', getComputedStyle($('cardWrap')).display === 'none', getComputedStyle($('cardWrap')).display);
      t('初始操作栏隐藏', getComputedStyle($('actionBar')).display === 'none', getComputedStyle($('actionBar')).display);
      t('初始meta隐藏', getComputedStyle($('cardMeta')).display === 'none', getComputedStyle($('cardMeta')).display);
      t('空状态可见', getComputedStyle($('emptyBox')).display !== 'none', '');
      // MathML 校验器: 坏 XML 必须被检出(修复后为 XML 解析器)
      t('坏mathml被检出', Validate.mathmlParsable('<math><mfrac></math>') === false, '');
      t('好mathml通过', Validate.mathmlParsable('<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mn>1</mn><mn>2</mn></mfrac></math>') === true, '');

      // chip 单选语义: 全选状态下点击 → 只留该类
      var firstCat = Data.categoryIds()[0];
      document.querySelectorAll('#categoryChips .chip')[0].click();
      t('chip单选语义', ui.cats !== null && ui.cats.length === 1 && ui.cats[0] === firstCat, JSON.stringify(ui.cats));
      var expected = Data.chapterIds().reduce(function (s, ch) { return s + Data.countIn(ch, firstCat); }, 0);
      t('池=该类型数量', Data.pool(currentFilters()).length === expected, expected + ' 张');
      $('catAllBtn').click();
      t('恢复全选', ui.cats === null, '');

      startStudy();
      t('开始学习', ui.mode === 'study' && !!ui.current, 'mode=' + ui.mode);
      var fTitle = $('frontTitle').textContent;
      var fText = $('frontText').textContent;
      var fMath = $('frontMath').innerHTML.length;
      t('正面渲染', (fTitle + fText).length > 0 || fMath > 0, 'title=' + fTitle.slice(0, 20) + ' text=' + fText.slice(0, 20));
      t('背面渲染', $('backTitle').textContent.length > 0, $('backTitle').textContent.slice(0, 20));
      t('meta渲染', $('metaCategory').textContent.length > 0 && $('metaChapter').textContent.length > 0, $('metaChapter').textContent + ' / ' + $('metaCategory').textContent);

      // 公式卡渲染验证: 抽一个 formula 卡
      var fcard = Data.cards().filter(function (c) { return c.category === 'formula'; })[0];
      var fdone = Data.formulaOf(fcard);
      t('公式解析', !!(fdone && (fdone.mathml || fdone.plain)), fcard.id);

      flip();
      t('翻面', $('card').classList.contains('flipped'), '');
      flip();
      t('翻回', !$('card').classList.contains('flipped'), '');

      // 键盘路径: 空格翻面/翻回, S 收藏, 数字键判级
      document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
      t('空格翻面', $('card').classList.contains('flipped'), '');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
      t('空格翻回', !$('card').classList.contains('flipped'), '');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      t('Enter翻面', $('card').classList.contains('flipped'), '');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      t('Enter翻回', !$('card').classList.contains('flipped'), '');

      // 弹层打开时学习快捷键被门控
      openOverlay('help');
      var sideBefore = $('card').classList.contains('flipped');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
      t('弹层下空格不翻面', $('card').classList.contains('flipped') === sideBefore, '');
      closeOverlay('help');

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'S' }));
      t('S键收藏', State.isFav(ui.current.id) && State.favCount() >= 1, 'fav=' + State.favCount());

      toggleFavCurrent();
      t('按钮取消收藏', !State.isFav(ui.current.id), '');
      toggleFavCurrent();
      t('按钮重新收藏', State.isFav(ui.current.id), '');

      document.dispatchEvent(new KeyboardEvent('keydown', { key: '2' }));
      t('键盘判级锁定', ui.grading === true, '');
      sleep(500).then(function () {
        t('判级后抽新卡', ui.mode === 'study' && ui.study.drawn >= 2, 'drawn=' + ui.study.drawn);
        t('统计累计', State.totals().drawn >= 2 && State.totals().know >= 1, JSON.stringify(State.totals()));

        document.dispatchEvent(new KeyboardEvent('keydown', { key: '1' }));
        return sleep(500);
      }).then(function () {
        t('不认识入错卡', ui.study.wrongIds.length >= 1 && ui.study.unknown >= 1, 'wrong=' + ui.study.wrongIds.length);
        endRound();
        t('结束本轮', ui.mode === 'idle', '');
        t('总结弹层', !$('summaryBox').hidden, '');
        t('错卡清单', ui.lastWrongIds.length >= 1 && document.querySelectorAll('#summaryWrongList .wrong-item').length >= 1, '');
        // 提前结束时队列未抽完 → 可继续本轮
        t('继续本轮可见', !$('summaryResumeBtn').hidden, '');
        $('summaryResumeBtn').click();
        t('继续本轮恢复', ui.mode === 'study' && ui.study.pos >= 1, 'pos=' + (ui.study ? ui.study.pos : 0));
        endRound();
        t('再次结束', ui.mode === 'idle' && !$('summaryBox').hidden, '');
        $('summaryRetryBtn').click();
        t('重练错卡', ui.mode === 'study' && ui.study.queue.length >= 1, 'queue=' + (ui.study ? ui.study.queue.length : 0));
        endRound();
        $('summaryCloseBtn').click();
        t('关闭总结', $('summaryBox').hidden, '');

        openDrawer('statsDrawer');
        t('统计抽屉', !$('statsDrawer').hidden && document.querySelectorAll('#statsGrid .stat-tile').length === 6, '');
        t('统计抽屉可见', getComputedStyle($('statsDrawer')).display !== 'none', '');
        closeAllDrawers();
        openDrawer('favDrawer');
        t('收藏抽屉', !$('favDrawer').hidden && document.querySelectorAll('#favList .fav-item').length >= 1, '');
        t('收藏抽屉可见', getComputedStyle($('favDrawer')).display !== 'none', '');
        closeAllDrawers();
        t('抽屉实际关闭', getComputedStyle($('favDrawer')).display === 'none' && getComputedStyle($('statsDrawer')).display === 'none', '');

        var result = el('div');
        result.id = 'autotest-results';
        result.style.cssText = 'position:fixed;bottom:0;left:0;right:0;z-index:999;background:#FFFDFA;border-top:3px solid #3A3444;padding:10px 16px;font:12px/1.6 monospace;max-height:40vh;overflow:auto;white-space:pre-wrap;';
        result.textContent = 'AUTOTEST ' + (fail === 0 ? 'ALL PASS' : 'FAILURES') + ' (pass=' + pass + ' fail=' + fail + ')\n' + out.join('\n');
        document.body.appendChild(result);
      });
    }, 800);
  }

  if (/autotest=1/.test(window.location.search)) {
    runAutotest();
  }
})();
