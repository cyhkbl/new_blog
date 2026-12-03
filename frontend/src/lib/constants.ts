export const siteConfig = {
  name: "空白棱的小站",
  description: "技术 · 金融 · 生活 · 二次元",
  navItems: [
    { href: "/", label: "首页" },
    { href: "/articles", label: "文章" },
    { href: "/musings", label: "随记" },
    // 2026-11-29 应要求临时隐藏「关于我」入口（/about 页面与数据都保留），2026-12-30 恢复：取消下面这行注释即可
    // { href: "/about", label: "关于我" },
    { href: "/sites", label: "我的其它站点" },
  ],
} as const;

export const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";
