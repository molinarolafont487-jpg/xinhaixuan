import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "心海轩 | 在时光里读经典，在生活里做自己",
  description:
    "心海轩是徐立兵先生以心海为名建立的个人思想网站。十年阅读东方经典的笔记、感悟与实践方法。",
  keywords: "心海轩,心海之匙,读书笔记,东方经典,道德经,金刚经,阳明心学,徐立兵",
  openGraph: {
    title: "心海轩 | 在时光里读经典，在生活里做自己",
    description:
      "以工程逻辑读东方经典，以十年笔记照见日常生活。",
    siteName: "心海轩",
    locale: "zh_CN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
