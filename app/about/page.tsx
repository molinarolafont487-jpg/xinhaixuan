import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于心海 - 心海轩",
  description:
    "徐立兵，号心海，从工程图纸到心海蓝图，十年读经典的个人思想空间。",
};

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* 页面标题 */}
      <h1 className="text-3xl font-bold text-ink mb-2">关于心海</h1>
      <p className="text-lg text-ash mb-12">从工程图纸到心海蓝图</p>

      {/* 一、他是谁 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">他是谁</h2>
        <p className="text-ink/90 leading-relaxed">
          徐立兵，号心海，湖南常德人，毕业于西安建筑科技大学工民建专业。
        </p>
        <p className="text-ink/90 leading-relaxed mt-4">
          他曾长期从事工程信息化、BIM数字化、全过程咨询管理与高校培训教育工作。工程世界训练了他的结构思维、系统思维和项目思维，也让他更早看见：很多人生困境，并不只是能力问题，而是心念、认知、欲望、执着和关系结构的问题。
        </p>
      </section>

      {/* 二、为什么开始读经典 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">
          为什么开始读经典
        </h2>
        <p className="text-ink/90 leading-relaxed">
          2016年起，他开始持续阅读东方经典，从《心经》《金刚经》《道德经》、阳明心学，到《大学》《中庸》《黄帝内经》《易经》，并将阅读所得持续记录为笔记。
        </p>
        <p className="text-ink/90 leading-relaxed mt-4">
          这些笔记后来被整理成《时光·微言》与《心海之匙》系列。
        </p>
      </section>

      {/* 三、为什么叫"心海" */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">
          为什么叫&ldquo;心海&rdquo;
        </h2>
        <p className="text-ink/90 leading-relaxed">
          烦恼如海面波浪，外境一动，波浪即起；本心如深海静寂，风浪之下，仍有不动之处。心海，不只是形容词，而是对生命底层秩序的一种描述。
        </p>
      </section>

      {/* 四、什么是心海之匙 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">什么是心海之匙</h2>
        <p className="text-ink/90 leading-relaxed">
          心海之匙是帮助一个人从&ldquo;海面&rdquo;回到&ldquo;深海&rdquo;的那把钥匙——一套关于自我观察、经典阅读与日常实践的心智方法。它的核心不是让人逃离生活，而是重新看见生活。
        </p>
      </section>

      {/* 五、十年阅读路径 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">十年阅读路径</h2>
        <div className="border-l-2 border-deep-blue/30 pl-6 space-y-4">
          <div>
            <span className="text-sm text-ash">2016</span>
            <p className="text-ink/90">
              开始系统阅读《心经》《金刚经》，记录微信碎思
            </p>
          </div>
          <div>
            <span className="text-sm text-ash">2017–2018</span>
            <p className="text-ink/90">
              深入《道德经》、阳明心学，形成"知行合一"实践笔记
            </p>
          </div>
          <div>
            <span className="text-sm text-ash">2019–2020</span>
            <p className="text-ink/90">
              研读《大学》《中庸》《易经》，整理"六经注我"系列
            </p>
          </div>
          <div>
            <span className="text-sm text-ash">2021–2023</span>
            <p className="text-ink/90">
              《时光·微言》成册，"心海之匙"体系初步成型
            </p>
          </div>
          <div>
            <span className="text-sm text-ash">2024–2026</span>
            <p className="text-ink/90">
              《心海之匙·进阶篇10讲》完成，心海轩官网建立
            </p>
          </div>
        </div>
      </section>

      {/* 六、主理人寄语 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">主理人寄语</h2>
        <blockquote className="border-l-4 border-cinnabar/60 pl-4 italic text-ink/80">
          心海轩，就是这些笔记、思考、感悟和实践方法的公开沉淀。我不做标准答案，只记录自己如何读、如何想、如何用。如果你也是一个在生活中寻找内心秩序的人，欢迎你来这里坐坐。
        </blockquote>
      </section>

      {/* 七、联系心海 */}
      <section>
        <h2 className="text-xl font-semibold text-ink mb-4">联系心海</h2>
        <p className="text-ink/90">
          如需交流，请前往
          <a href="/contact" className="text-deep-blue underline mx-1">
            联系心海
          </a>
          页面。
        </p>
      </section>
    </main>
  );
}
