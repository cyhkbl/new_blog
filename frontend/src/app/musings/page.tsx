import type { Metadata } from "next";

import "./yozai.css";
import MusingsContent from "@/components/MusingsContent";
import { getAllMusings } from "@/lib/musings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "随记 · 空白棱的小站",
  description: "零碎的随记与日常感悟",
};

export default function MusingsPage() {
  const musings = getAllMusings();
  return <MusingsContent musings={musings} />;
}
