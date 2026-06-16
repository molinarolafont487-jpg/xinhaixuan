import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "时光微言 - 心海轩",
  description:
    "《时光·微言》：我读经典10讲。八载时光淬经典，十讲微言照日常。",
};

const lectures = [
  {
    num: "第一讲",
    title: "读六波罗蜜：诗蕴佛理，儒释相融",
    direction: "佛理入门与生活实践",
  },
  {
    num: "第二讲",
    title: "思想构字密码：当代人该如何思考",
    direction: "汉字、思维、认知",
  },
  {
    num: "第三讲",
    title: "以管理思维解修行",
    direction: "工程/管理逻辑与修心",
  },
  {
    num: "第四讲",
    title: "善贷且成：从心池到心海",
    direction: "心量、接纳、人生实修",
  },
  {
    num: "第五讲",
    title: "常念光明",
    direction: "澄心、照见、笃行",
  },
  {
    num: "第六讲",
    title: "由知求道",
    direction: "从知道到做到",
  },
  {
    num: "第七讲",
    title: "六经注我",
    direction: "用经典把自己活明白",
  },
  {
    num: "第八讲",
    title: "大道至简",
    direction: "从名相到实修",
  },
  {
    num: "第九讲",
    title: "不动如也",
    direction: "用SMART原则重塑心灵成长",
  },
  {
    num: "第十讲",
    title: "生生不息",
    direction: "行动、精进、干就完了",
  },
];

export default function ShiguangPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* 页面标题 */}
      <h1 className="text-3xl font-bold text-ink mb-2">时光微言</h1>
      <p className="text-lg text-ash mb-4">《时光·微言》：我读经典10讲</p>
      <p className="text-ink/80 mb-12">
        八载时光淬经典，十讲微言照日常。
      </p>

      {/* 专题定位 */}
      <section className="mb-12">
        <p className="text-ink/90 leading-relaxed">
          这是心海轩的第一座内容母库。它不是一本学术著作，而是一份个人读经典、用经典、照见生活的学习手札。
        </p>
        <p className="text-ink/90 leading-relaxed mt-4">
          从2016年的微信碎思，到《时光·微言》成册，记录心海把经典读进柴米油盐、职场案头和日常起心动念的过程。
        </p>
      </section>

      {/* 十讲列表 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-6">十讲目录</h2>
        <div className="space-y-4">
          {lectures.map((lecture) => (
            <article
              key={lecture.num}
              className="border border-deep-blue/10 rounded-lg p-5 hover:border-deep-blue/30 transition-colors"
            >
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-sm text-cinnabar font-medium">
                  {lecture.num}
                </span>
                <h3 className="font-semibold text-ink">{lecture.title}</h3>
              </div>
              <p className="text-sm text-ash ml-[3.5rem]">
                {lecture.direction}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 说明 */}
      <div className="bg-deep-blue/5 rounded-lg p-6">
        <p className="text-sm text-ink/70">
          各讲详细内容正在整理中，敬请期待。如需提前交流，欢迎前往「联系心海」页面。
        </p>
      </div>
    </main>
  );
}
