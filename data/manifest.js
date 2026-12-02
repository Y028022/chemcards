/* ============================================================
   manifest.js — 章节与卡片类型索引
   新增章节步骤见 维护指南.md, 大致为:
     1. 复制 data/_template-chapter.js 改名为 cards-<新id>.js 并填充卡片
     2. 在 index.html 按同样顺序加一行 <script src="data/cards-<新id>.js">
     3. 在本文件 chapters 数组末尾复制一条目, 修改 id/nameZh/nameEn/emoji/color/prefix
   ============================================================ */
window.CHEMCARDS_MANIFEST = {
  app: 'chemcards',
  schemaVersion: 1,

  categories: [
    { id: 'term',     nameZh: '术语概念', nameEn: 'Terms',    emoji: '📖', desc: '词汇表中英对照' },
    { id: 'concept',  nameZh: '核心概念', nameEn: 'Concepts', emoji: '💡', desc: '核心概念中英对照' },
    { id: 'formula',  nameZh: '公式',     nameEn: 'Formulas', emoji: '🧮', desc: '核心公式与符号' },
    { id: 'qanda',    nameZh: '简答速记', nameEn: 'Q&A',      emoji: '💬', desc: '英文简答与解题步骤速记' },
    { id: 'pitfall',  nameZh: '易错点',   nameEn: 'Pitfalls', emoji: '⚠️', desc: '高频易错点' }
  ],

  chapters: [
    {
      id: 'absorption',
      nameZh: '吸收',
      nameEn: 'Gas Absorption',
      emoji: '🫧',
      color: '#5BB8E8',
      prefix: 'abs'
    },
    {
      id: 'drying',
      nameZh: '干燥',
      nameEn: 'Drying of Process Materials',
      emoji: '☀️',
      color: '#F5A623',
      prefix: 'dry'
    },
    {
      id: 'fluid',
      nameZh: '流体阻力与流量计',
      nameEn: 'Fluid Resistance & Flow Measurement',
      emoji: '🌊',
      color: '#4CAF7D',
      prefix: 'flo'
    },
    {
      id: 'distillation',
      nameZh: '蒸馏',
      nameEn: 'Distillation',
      emoji: '⚗️',
      color: '#9C7BE8',
      prefix: 'dis'
    }
  ]
};
