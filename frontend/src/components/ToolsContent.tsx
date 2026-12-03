"use client";

import { motion } from "framer-motion";

const tools = [
  {
    href: "/lyricpost/",
    title: "歌词卡片",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0 } },
};

const item = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" as const } },
};

const cardClass =
  "group block rounded-2xl border border-white/60 bg-white/55 p-6 shadow-sm backdrop-blur-2xl saturate-180 transition-all duration-300 cursor-pointer hover:bg-white/65 hover:shadow-md";

export default function ToolsContent() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <h1 className="mb-8 text-2xl font-bold text-[var(--text-primary)]">小工具</h1>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {tools.map((tool) => (
          <motion.a
            key={tool.href}
            href={tool.href}
            variants={item}
            className={cardClass}
          >
            <h2 className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-black transition">
              {tool.title}
            </h2>
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
}
