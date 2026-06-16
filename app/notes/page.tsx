import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "读书笔记 - 心海轩",
  description: "用经典照见日常。按经典、主题、难度分类的读书笔记库。",
};

const classics = [
  "《大学》",
  "《道德经》",
  "《金刚经》",
  "《心经》",
  "阳明心学",
  "《易经》",
  "《黄帝内经》",
  "《西游记》",
  "《红楼梦》",
];

const themes = [
  "思想",
  "知道",
  "修行",
  "善贷且成",
  "常念光明",
  "六经注我",
  "大道至简",
  "不动如也",
  "生生不息",
  "一念归位",
  "磨镜回光",
  "三境修达人",
];

const levels = ["入门读", "深读", "进阶读", "实修读", "微言短读"];

const sampleArticles = [
  "为什么读了很多书，人生还是没有改变？",
  "「思」是心田种田，「想」是心观树相",
  "把《西游记》读成一部修行攻略",
  "六经注我：不是解释经典，而是照见自己",
  "善贷且成：从心池到心海的一生实修",
  "不动如也：遇事不慌的底层心法",
  "必认真，不当真：做事与放下之间的平衡",
  "生生不息：干就完了",
];

export default function NotesPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* 页面标题 */}
      <h1 className="text-3xl font-bold text-ink mb-2">读书笔记库</h1>
      <p className="text-lg text-ash mb-12">
        不为全知全能，只为点醒自己。
      </p>

      {/* 按经典分类 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">按经典分类</h2>
        <div className="flex flex-wrap gap-2">
          {classics.map((c) => (
            <span
              key={c}
              className="px-3 py-1.5 bg-deep-blue/5 text-deep-blue text-sm rounded-full border border-deep-blue/15"
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* 按主题分类 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">按主题分类</h2>
        <div className="flex flex-wrap gap-2">
          {themes.map((t) => (
            <span
              key={t}
              className="px-3 py-1.5 bg-cinnabar/5 text-cinnabar text-sm rounded-full border border-cinnabar/15"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* 按阅读难度分类 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">按阅读难度</h2>
        <div className="flex flex-wrap gap-2">
          {levels.map((l) => (
            <span
              key={l}
              className="px-3 py-1.5 bg-ink/5 text-ink/70 text-sm rounded-full border border-ink/10"
            >
              {l}
            </span>
          ))}
        </div>
      </section>

      {/* 文章列表 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-6">精选文章</h2>
        <div className="space-y-3">
          {sampleArticles.map((title) => (
            <article
              key={title}
              className="border border-deep-blue/10 rounded-lg p-5 hover:border-deep-blue/30 transition-colors cursor-pointer"
            >
              <h3 className="font-medium text-ink">{title}</h3>
              <p className="text-sm text-ash mt-1">
                内容整理中，敬请期待
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 说明 */}
      <div className="bg-deep-blue/5 rounded-lg p-6">
        <p className="text-sm text-ink/70">
          读书笔记库正在持续更新中。每篇文章将包含原文来源、心海摘记、现代解释、生活场景与行动建议。
        </p>
      </div>
    </main>
  );
}
