"use client";

import { motion } from "framer-motion";

import type { MusingNote } from "@/lib/musings";

const tapeTilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

function distributeColumns<T>(items: T[], count: number): { item: T; index: number }[][] {
  const cols: { item: T; index: number }[][] = Array.from({ length: count }, () => []);
  items.forEach((item, index) => {
    cols[index % count].push({ item, index });
  });
  return cols;
}

function MusingNoteCard({ note, index }: { note: MusingNote; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="musing-note relative rounded-2xl border border-white/75 bg-[#fffdf8]/78 px-6 pb-5 pt-7 shadow-[0_6px_24px_rgba(0,0,0,0.08)] backdrop-blur-2xl saturate-180 select-text"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2 left-1/2 h-4 w-14 -translate-x-1/2 rounded-[2px] border border-white/80 bg-white/55 shadow-[0_1px_4px_rgba(0,0,0,0.08)] backdrop-blur-md ${tapeTilts[index % tapeTilts.length]}`}
      />
      <div
        className="musing-prose text-[15px] leading-[1.82] text-[#1d1d21]"
        dangerouslySetInnerHTML={{ __html: note.html }}
      />
      <div className="mt-5 flex justify-end">
        <time
          dateTime={note.isoDate}
          className="text-[13.5px] tracking-wide text-black/45 select-none"
        >
          {note.displayDate}
        </time>
      </div>
    </motion.article>
  );
}

export default function MusingsContent({ musings }: { musings: MusingNote[] }) {
  const cols3 = distributeColumns(musings, 3);
  const cols2 = distributeColumns(musings, 2);

  return (
    <div className="mx-auto w-full">
      <h1 className="mb-8 text-2xl font-bold text-[var(--text-primary)]">随记</h1>

      {musings.length === 0 ? (
        <div className="musing-note max-w-sm rounded-2xl border border-white/75 bg-[#fffdf8]/78 p-6 text-black/55 shadow-sm backdrop-blur-2xl saturate-180">
          还没有写下随记。
        </div>
      ) : (
        <>
          {/* Mobile: 1 column */}
          <div className="flex flex-col gap-5 pt-2 sm:hidden">
            {musings.map((note, index) => (
              <MusingNoteCard key={note.slug} note={note} index={index} />
            ))}
          </div>

          {/* Tablet: 2 columns row-first */}
          <div className="hidden pt-2 sm:grid sm:grid-cols-2 sm:items-start sm:gap-5 lg:hidden">
            {cols2.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-5">
                {col.map(({ item, index }) => (
                  <MusingNoteCard key={item.slug} note={item} index={index} />
                ))}
              </div>
            ))}
          </div>

          {/* Desktop: 3 columns row-first, independent vertical stacking */}
          <div className="hidden pt-2 lg:grid lg:grid-cols-3 lg:items-start lg:gap-5">
            {cols3.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-5">
                {col.map(({ item, index }) => (
                  <MusingNoteCard key={item.slug} note={item} index={index} />
                ))}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
