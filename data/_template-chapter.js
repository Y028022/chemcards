/* ============================================================
   _template-chapter.js — 新增章节的卡片文件模板
   ============================================================
   使用方法(详见 维护指南.md):
     1. 把本文件复制为 cards-<新章节id>.js
     2. 只改下面方括号 [ ] 之间的内容, 保持首尾两行不变
     3. 在 index.html 中按章节顺序加一行:
        <script src="data/cards-<新章节id>.js"></script>
     4. 在 data/manifest.js 的 chapters 数组里加一条目

   卡片对象字段说明(每张卡一个对象, 对象之间用英文逗号分隔):
   {
     "id": "myid-term-001",          // 全站唯一 id, 建议 <章前缀>-<类型>-<序号>
     "chapter": "myid",              // 必须与 manifest 中章节 id 一致
     "category": "term",             // 五选一: term术语 | concept概念 | formula公式 | qanda简答 | pitfall易错点
     "en": "gas absorption",         // 正面(英文), 必填
     "zh": "气体吸收",                // 背面(中文名), 必填
     "note": "答题要点或解释",         // 可选, 背面小字
     "formula": null,                // 仅 formula 卡填写: {"index": 1, "plain": "p*=Ex"}
     //                                index 对应 data/formulas-<章节id>.js 中的公式编号
     "source": "03 词汇"              // 可选, 内容出处, 便于核对
   }
   ============================================================ */
(function () {
  window.CHEMCARDS_CARDS = window.CHEMCARDS_CARDS || {};
  window.CHEMCARDS_CARDS["myid"] = [
    // ↓↓↓ 在这里复制粘贴卡片对象 ↓↓↓

    { "id": "myid-term-001", "chapter": "myid", "category": "term", "en": "example term", "zh": "示例术语", "note": "", "formula": null, "source": "示例" }

    // ↑↑↑ 复制粘贴卡片对象 ↑↑↑
  ];
})();
