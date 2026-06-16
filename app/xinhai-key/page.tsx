import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "心海之匙 - 心海轩",
  description:
    "心海之匙：开启内心秩序的一把钥匙。破妄、显真、铸钥——一套关于自我观察与日常实践的心智方法。",
};

export default function XinhaiKeyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* 页面标题 */}
      <h1 className="text-3xl font-bold text-ink mb-2">心海之匙</h1>
      <p className="text-lg text-ash mb-4">开启内心秩序的一把钥匙</p>
      <p className="text-ink/80 mb-12">
        不是教人成功，而是帮人不再溺水。
      </p>

      {/* 心海之匙是什么 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">
          心海之匙是什么
        </h2>
        <p className="text-ink/90 leading-relaxed">
          心海之匙不是一套神秘理论，也不是成功学方法。它更像一套个人心智操作手册。
        </p>
        <p className="text-ink/90 leading-relaxed mt-4">
          当一个人被情绪、焦虑、关系、事业、得失、名利牵引时，他往往以为问题在外面。但心海之匙提醒我们：外面的风浪不可控，真正可修的是自己回到深海的能力。
        </p>
      </section>

      {/* 三层隐喻 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">
          三层隐喻：海面、深海、钥匙
        </h2>
        <div className="grid gap-4">
          <div className="bg-paper border border-deep-blue/10 rounded-lg p-5">
            <h3 className="font-semibold text-deep-blue mb-2">海面</h3>
            <p className="text-sm text-ink/80">
              波浪翻涌之处——情绪、欲望、外界评价、焦虑得失，皆在此处
            </p>
          </div>
          <div className="bg-paper border border-deep-blue/10 rounded-lg p-5">
            <h3 className="font-semibold text-deep-blue mb-2">深海</h3>
            <p className="text-sm text-ink/80">
              风浪之下的宁静——本心、觉知、不动之处
            </p>
          </div>
          <div className="bg-paper border border-deep-blue/10 rounded-lg p-5">
            <h3 className="font-semibold text-deep-blue mb-2">钥匙</h3>
            <p className="text-sm text-ink/80">
              帮助你从海面回到深海的方法——观照、阅读、实践
            </p>
          </div>
        </div>
      </section>

      {/* 三个核心模块 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">
          核心路径：破妄 → 显真 → 铸钥
        </h2>
        <div className="space-y-4">
          <div className="flex gap-4 items-start">
            <span className="text-2xl text-cinnabar font-bold">破</span>
            <div>
              <h3 className="font-semibold text-ink">破妄</h3>
              <p className="text-sm text-ink/80">
                看见自己被观念、情绪、欲望和外界评价牵引
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-2xl text-cinnabar font-bold">显</span>
            <div>
              <h3 className="font-semibold text-ink">显真</h3>
              <p className="text-sm text-ink/80">
                回到本心，理解&ldquo;心海&rdquo;不是形容词，而是生命底层系统
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-2xl text-cinnabar font-bold">铸</span>
            <div>
              <h3 className="font-semibold text-ink">铸钥</h3>
              <p className="text-sm text-ink/80">
                以儒为表、道为骨、佛为心，形成拿得起、想得开、放得下的实践路径
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 儒道佛 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">
          儒为表，道为骨，佛为心
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center p-5 border border-deep-blue/10 rounded-lg">
            <p className="text-2xl mb-2">儒</p>
            <p className="text-sm font-semibold text-ink">为表</p>
            <p className="text-xs text-ash mt-1">入世、担当、日用伦常</p>
          </div>
          <div className="text-center p-5 border border-deep-blue/10 rounded-lg">
            <p className="text-2xl mb-2">道</p>
            <p className="text-sm font-semibold text-ink">为骨</p>
            <p className="text-xs text-ash mt-1">顺应、自然、无为而治</p>
          </div>
          <div className="text-center p-5 border border-deep-blue/10 rounded-lg">
            <p className="text-2xl mb-2">佛</p>
            <p className="text-sm font-semibold text-ink">为心</p>
            <p className="text-xs text-ash mt-1">觉照、放下、不执不缚</p>
          </div>
        </div>
      </section>

      {/* 持匙者三戒 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">持匙者三戒</h2>
        <div className="space-y-3">
          <div className="flex gap-3 items-baseline">
            <span className="text-cinnabar font-bold">止语</span>
            <span className="text-ink/80 text-sm">
              少解释，回到行动
            </span>
          </div>
          <div className="flex gap-3 items-baseline">
            <span className="text-cinnabar font-bold">无畏</span>
            <span className="text-ink/80 text-sm">
              不匮乏，心量如海
            </span>
          </div>
          <div className="flex gap-3 items-baseline">
            <span className="text-cinnabar font-bold">无执</span>
            <span className="text-ink/80 text-sm">
              不执着，连方法也不成为枷锁
            </span>
          </div>
        </div>
      </section>

      {/* 内容分层 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">阅读路径</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-deep-blue/20">
                <th className="text-left py-2 pr-4 text-ash">层级</th>
                <th className="text-left py-2 pr-4 text-ash">主题</th>
                <th className="text-left py-2 text-ash">适合</th>
              </tr>
            </thead>
            <tbody className="text-ink/90">
              <tr className="border-b border-deep-blue/10">
                <td className="py-2 pr-4 font-medium">入门</td>
                <td className="py-2 pr-4">
                  什么是心海、什么是钥匙、为什么不要在沙滩上找鱼
                </td>
                <td className="py-2">新读者</td>
              </tr>
              <tr className="border-b border-deep-blue/10">
                <td className="py-2 pr-4 font-medium">基础</td>
                <td className="py-2 pr-4">
                  心池到心海、思想构字、知道、光明、修行
                </td>
                <td className="py-2">想建立理解的人</td>
              </tr>
              <tr className="border-b border-deep-blue/10">
                <td className="py-2 pr-4 font-medium">进阶</td>
                <td className="py-2 pr-4">
                  一念归位、磨镜回光、三境修达人、禅观世事虚实
                </td>
                <td className="py-2">深度读者</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">实修</td>
                <td className="py-2 pr-4">
                  每日精进、晨念四习惯、必认真不当真
                </td>
                <td className="py-2">想落地实践的人</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA */}
      <div className="flex flex-wrap gap-4">
        <Link
          href="/shiguang"
          className="inline-block bg-deep-blue text-white px-6 py-3 rounded-lg hover:bg-deep-blue/90 transition-colors"
        >
          阅读时光微言
        </Link>
        <Link
          href="/notes"
          className="inline-block border border-deep-blue text-deep-blue px-6 py-3 rounded-lg hover:bg-deep-blue/5 transition-colors"
        >
          进入读书笔记库
        </Link>
      </div>
    </main>
  );
}
