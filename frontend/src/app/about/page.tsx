import type { Metadata } from "next";

import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "关于我 | 空白棱的小站",
  description: "学术经历、研究项目、获奖与阶段性方向",
};

export default function AboutPage() {
  return <AboutContent />;
}
