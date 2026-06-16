import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "联系心海 - 心海轩",
  description: "与心海交流、关注公众号、加入读书会。",
};

export default function ContactPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* 页面标题 */}
      <h1 className="text-3xl font-bold text-ink mb-2">联系心海</h1>
      <p className="text-lg text-ash mb-12">
        欢迎同频的人，一起在经典里找到自己。
      </p>

      {/* 公众号 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">微信公众号</h2>
        <div className="border border-deep-blue/10 rounded-lg p-8 flex flex-col items-center">
          {/* 占位二维码 */}
          <div className="w-48 h-48 bg-deep-blue/5 border-2 border-dashed border-deep-blue/20 rounded-lg flex items-center justify-center mb-4">
            <span className="text-sm text-ash">公众号二维码</span>
          </div>
          <p className="text-ink/80 text-sm">
            扫码关注「心海轩」公众号，获取最新读书笔记与精进微言
          </p>
        </div>
      </section>

      {/* 个人微信 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">个人微信</h2>
        <div className="border border-deep-blue/10 rounded-lg p-8 flex flex-col items-center">
          {/* 占位二维码 */}
          <div className="w-48 h-48 bg-deep-blue/5 border-2 border-dashed border-deep-blue/20 rounded-lg flex items-center justify-center mb-4">
            <span className="text-sm text-ash">个人微信二维码</span>
          </div>
          <p className="text-ink/80 text-sm">
            如需一对一交流，欢迎添加心海个人微信
          </p>
        </div>
      </section>

      {/* 读书会 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">心海读书会</h2>
        <div className="bg-deep-blue/5 rounded-lg p-6">
          <p className="text-ink/90 leading-relaxed">
            心海读书会是一个以东方经典阅读为核心的小型交流圈。不做打卡，不做裂变，只做真实的共读与对话。
          </p>
          <p className="text-ink/70 text-sm mt-4">
            读书会筹备中，敬请关注公众号获取最新消息。
          </p>
        </div>
      </section>

      {/* 合作交流 */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-ink mb-4">合作交流</h2>
        <p className="text-ink/90 leading-relaxed">
          如有内容合作、读书会共建、线下活动等意向，欢迎通过微信联系。
        </p>
      </section>

      {/* 说明 */}
      <div className="border-t border-deep-blue/10 pt-6">
        <p className="text-sm text-ink/60">
          心海轩所有内容为个人读书笔记与学习感悟，不构成学术定论、心理治疗、医疗建议或宗教教义传播。
        </p>
      </div>
    </main>
  );
}
