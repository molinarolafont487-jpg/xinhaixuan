import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gold-light/50 bg-ocean text-white/80">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-[family-name:var(--font-song)] text-lg text-white mb-2">
              心海轩
            </h3>
            <p className="text-sm text-white/60">
              在时光里读经典，在生活里做自己
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-medium text-white/90 mb-3">导航</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  关于心海
                </Link>
              </li>
              <li>
                <Link href="/xinhai-key" className="hover:text-white transition-colors">
                  心海之匙
                </Link>
              </li>
              <li>
                <Link href="/shiguang" className="hover:text-white transition-colors">
                  时光微言
                </Link>
              </li>
              <li>
                <Link href="/notes" className="hover:text-white transition-colors">
                  读书笔记
                </Link>
              </li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h4 className="text-sm font-medium text-white/90 mb-3">声明</h4>
            <p className="text-xs text-white/50 leading-relaxed">
              本站内容为心海个人读书笔记、学习感悟与生活观察。所有文字仅代表个人学习体会，不构成学术定论、心理治疗、医疗建议或宗教教义传播。
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/40">
          © 2026 心海轩 xinhaixuan.cn
        </div>
      </div>
    </footer>
  );
}
