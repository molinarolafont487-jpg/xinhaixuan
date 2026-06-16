import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* 第一屏：品牌主视觉 */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#f8f6f1] to-[#e8e4dc]">
        {/* 背景装饰 - 水纹SVG */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
            <path d="M0,400 Q300,350 600,400 T1200,400" fill="none" stroke="#1a3a5c" strokeWidth="1" opacity="0.5"/>
            <path d="M0,420 Q300,370 600,420 T1200,420" fill="none" stroke="#1a3a5c" strokeWidth="0.8" opacity="0.4"/>
            <path d="M0,440 Q300,390 600,440 T1200,440" fill="none" stroke="#1a3a5c" strokeWidth="0.6" opacity="0.3"/>
            <path d="M0,460 Q300,410 600,460 T1200,460" fill="none" stroke="#1a3a5c" strokeWidth="0.5" opacity="0.2"/>
          </svg>
        </div>

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          {/* 印章装饰 */}
          <div className="inline-block mb-8 w-16 h-16 border-2 border-[#c23b22] rounded-sm flex items-center justify-center rotate-3">
            <span className="text-[#c23b22] text-lg font-bold" style={{ fontFamily: "serif" }}>心海</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-[#1a3a5c] mb-6 tracking-wider" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            心海轩
          </h1>

          <p className="text-xl md:text-2xl text-[#3a3a3a] mb-4" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            在时光里读经典，在生活里做自己。
          </p>

          <p className="text-base text-[#666] max-w-xl mx-auto mb-12 leading-relaxed">
            十年读书，一把心钥。<br />
            从工程世界走向内心世界，从经典文字走向日常生活。<br />
            心海轩记录一个普通人如何用《大学》《道德经》《金刚经》、阳明心学与东方经典，理解自己、安顿身心、照见人生。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/xinhai-key"
              className="px-8 py-3 bg-[#1a3a5c] text-white rounded hover:bg-[#2a4a6c] transition-colors"
            >
              进入心海之匙
            </Link>
            <Link
              href="/shiguang"
              className="px-8 py-3 border border-[#1a3a5c] text-[#1a3a5c] rounded hover:bg-[#1a3a5c] hover:text-white transition-colors"
            >
              阅读时光微言
            </Link>
          </div>
        </div>

        {/* 底部微光渐变 */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* 第二屏：心海是谁 */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1a3a5c] mb-8 text-center" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            关于心海
          </h2>

          <div className="space-y-6 text-[#3a3a3a] leading-loose">
            <p>
              徐立兵，号心海。
            </p>
            <p>
              七十年代生于湖南常德，工民建专业出身，长期深耕工程信息化、BIM数字化、全过程咨询管理与高校培训教育。
            </p>
            <p>
              前半生，他在图纸、结构、项目、系统中寻找答案；后半程，他开始转向经典、心性、生活与自我观察。
            </p>
            <p>
              自2016年起，他持续阅读《心经》《金刚经》《道德经》、阳明心学、《大学》《中庸》《黄帝内经》《易经》等东方经典，并将读书所得写成笔记，逐步形成"心海之匙"的个人认知体系。
            </p>
            <p className="text-[#666] italic">
              他不做标准答案，只记录自己如何读、如何想、如何用。
            </p>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/about"
              className="inline-block px-6 py-3 border border-[#1a3a5c] text-[#1a3a5c] rounded hover:bg-[#1a3a5c] hover:text-white transition-colors"
            >
              查看完整人物介绍
            </Link>
          </div>
        </div>
      </section>

      {/* 第三屏：心海之匙 */}
      <section className="py-24 px-6 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1a3a5c] mb-4 text-center" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            心海之匙
          </h2>
          <p className="text-center text-[#666] mb-12">不是教人成功，而是帮人不再溺水。</p>

          <p className="text-[#3a3a3a] leading-loose mb-10 max-w-2xl mx-auto text-center">
            "心海之匙"是一套关于自我观察、经典阅读与日常实践的心智方法。它的核心不是让人逃离生活，而是重新看见生活。
          </p>

          {/* 三个核心模块 */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#1a3a5c]/10 flex items-center justify-center">
                <span className="text-[#1a3a5c] text-xl font-bold" style={{ fontFamily: "serif" }}>破</span>
              </div>
              <h3 className="text-lg font-bold text-[#1a3a5c] mb-3">破妄</h3>
              <p className="text-sm text-[#666]">看见自己被观念、情绪、欲望和外界评价牵引</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#1a3a5c]/10 flex items-center justify-center">
                <span className="text-[#1a3a5c] text-xl font-bold" style={{ fontFamily: "serif" }}>显</span>
              </div>
              <h3 className="text-lg font-bold text-[#1a3a5c] mb-3">显真</h3>
              <p className="text-sm text-[#666]">回到本心，理解"心海"不是形容词，而是生命底层系统</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#1a3a5c]/10 flex items-center justify-center">
                <span className="text-[#1a3a5c] text-xl font-bold" style={{ fontFamily: "serif" }}>铸</span>
              </div>
              <h3 className="text-lg font-bold text-[#1a3a5c] mb-3">铸钥</h3>
              <p className="text-sm text-[#666]">以儒为表、道为骨、佛为心，形成拿得起、想得开、放得下的实践路径</p>
            </div>
          </div>

          {/* 持匙者三戒 */}
          <div className="bg-white p-8 rounded-lg shadow-sm max-w-lg mx-auto mb-10">
            <h4 className="text-center text-[#1a3a5c] font-bold mb-4">持匙者三戒</h4>
            <div className="space-y-3 text-sm text-[#3a3a3a]">
              <p><span className="text-[#c23b22] font-bold">止语</span> — 少解释，回到行动</p>
              <p><span className="text-[#c23b22] font-bold">无畏</span> — 不匮乏，心量如海</p>
              <p><span className="text-[#c23b22] font-bold">无执</span> — 不执着，连方法也不成为枷锁</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/xinhai-key"
              className="px-8 py-3 bg-[#1a3a5c] text-white rounded hover:bg-[#2a4a6c] transition-colors text-center"
            >
              进入心海之匙专题
            </Link>
            <Link
              href="/xinhai-key/advanced"
              className="px-8 py-3 border border-[#1a3a5c] text-[#1a3a5c] rounded hover:bg-[#1a3a5c] hover:text-white transition-colors text-center"
            >
              阅读进阶10讲
            </Link>
          </div>
        </div>
      </section>

      {/* 第四屏：内容体系总览 */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1a3a5c] mb-4 text-center" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            从十年笔记，到一套心智地图
          </h2>
          <p className="text-center text-[#666] mb-16">三大内容体系，由浅入深</p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* 时光微言 */}
            <div className="border border-[#e8e4dc] rounded-lg p-8 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-[#1a3a5c] mb-2">时光微言</h3>
              <p className="text-sm text-[#c23b22] mb-4">八载时光淬经典，十讲微言照日常。</p>
              <p className="text-sm text-[#666] mb-6">
                从2016年的微信碎思，到《时光·微言》成册，记录心海把经典读进柴米油盐、职场案头和日常起心动念的过程。
              </p>
              <Link href="/shiguang" className="text-sm text-[#1a3a5c] hover:underline">
                进入专题 →
              </Link>
            </div>

            {/* 心海之匙·进阶篇 */}
            <div className="border border-[#e8e4dc] rounded-lg p-8 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-[#1a3a5c] mb-2">心海之匙·进阶篇</h3>
              <p className="text-sm text-[#c23b22] mb-4">从读经典，到照见自己。</p>
              <p className="text-sm text-[#666] mb-6">
                围绕《大学》重读、日日新、一念归位、磨镜回光等主题，形成更系统的进阶阅读与心智修炼路径。
              </p>
              <Link href="/xinhai-key/advanced" className="text-sm text-[#1a3a5c] hover:underline">
                进入专题 →
              </Link>
            </div>

            {/* 精进微言 */}
            <div className="border border-[#e8e4dc] rounded-lg p-8 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-[#1a3a5c] mb-2">精进微言</h3>
              <p className="text-sm text-[#c23b22] mb-4">每天5分钟，经典变成定海神针。</p>
              <p className="text-sm text-[#666] mb-6">
                包括只管打坐、晨念四习惯、必认真不当真、养生主等短篇笔记，适合日常阅读和每日推送。
              </p>
              <Link href="/notes" className="text-sm text-[#1a3a5c] hover:underline">
                进入笔记库 →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 第五屏：读书笔记库预览 */}
      <section className="py-24 px-6 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#1a3a5c] mb-4 text-center" style={{ fontFamily: "'Noto Serif SC', serif" }}>
            读书笔记库
          </h2>
          <p className="text-center text-[#666] mb-12">不为全知全能，只为点醒自己。</p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              "为什么读了很多书，人生还是没有改变？",
              "「思」是心田种田，「想」是心观树相",
              "六经注我：不是解释经典，而是照见自己",
              "善贷且成：从心池到心海的一生实修",
              "不动如也：遇事不慌的底层心法",
              "必认真，不当真：做事与放下之间的平衡",
            ].map((title, i) => (
              <Link
                key={i}
                href="/notes"
                className="block bg-white p-5 rounded hover:shadow-md transition-shadow border border-[#e8e4dc]"
              >
                <span className="text-[#3a3a3a] text-sm">{title}</span>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/notes"
              className="inline-block px-6 py-3 border border-[#1a3a5c] text-[#1a3a5c] rounded hover:bg-[#1a3a5c] hover:text-white transition-colors"
            >
              查看全部笔记
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
