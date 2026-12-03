import fs from "fs";
import path from "path";

import matter from "gray-matter";

const musingsDir = path.join(process.cwd(), "content", "musings");

export interface MusingNote {
  slug: string;
  displayDate: string;
  isoDate: string;
  html: string;
}

interface ParsedDate {
  displayDate: string;
  isoDate: string;
  sortKey: string;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatChinaDate(ms: number): { isoDate: string; sortKey: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(new Date(ms));

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  const isoDate = `${get("year")}-${get("month")}-${get("day")}`;
  return {
    isoDate,
    sortKey: `${isoDate}T${get("hour")}:${get("minute")}:${get("second")}`,
  };
}

function parseMusingDate(raw: unknown, filename: string, mtimeMs: number): ParsedDate {
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    const year = raw.getUTCFullYear();
    const month = pad2(raw.getUTCMonth() + 1);
    const day = pad2(raw.getUTCDate());
    const hh = pad2(raw.getUTCHours());
    const mm = pad2(raw.getUTCMinutes());
    const ss = pad2(raw.getUTCSeconds());
    const isoDate = `${year}-${month}-${day}`;
    return {
      displayDate: `${year}.${month}.${day}`,
      isoDate,
      sortKey: `${isoDate}T${hh}:${mm}:${ss}`,
    };
  }

  const candidate =
    typeof raw === "string" && raw.trim()
      ? raw.trim()
      : filename.match(/^(\d{4}[-./]\d{1,2}[-./]\d{1,2})/)?.[1] ?? "";

  const m = candidate.match(
    /^(\d{4})[-./](\d{1,2})[-./](\d{1,2})(?:[T\s](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/
  );
  if (m) {
    const year = m[1];
    const month = pad2(Number(m[2]));
    const day = pad2(Number(m[3]));
    const hh = pad2(Number(m[4] ?? 0));
    const mm = pad2(Number(m[5] ?? 0));
    const ss = pad2(Number(m[6] ?? 0));
    const isoDate = `${year}-${month}-${day}`;
    return {
      displayDate: `${year}.${month}.${day}`,
      isoDate,
      sortKey: `${isoDate}T${hh}:${mm}:${ss}`,
    };
  }

  const fallback = formatChinaDate(mtimeMs);
  return {
    displayDate: fallback.isoDate.replaceAll("-", "."),
    isoDate: fallback.isoDate,
    sortKey: fallback.sortKey,
  };
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isSafeUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") || trimmed.startsWith("./") || trimmed.startsWith("../") || trimmed.startsWith("#")) {
    return true;
  }
  return /^(https?:|mailto:|data:image\/)/i.test(trimmed);
}

const PH_CODE = "\u0000MCODE";
const PH_TOKEN = "\u0000MTOK";

function formatInline(text: string): string {
  const codeTokens: string[] = [];
  const mediaTokens: string[] = [];
  let result = escapeHtml(text);

  result = result.replace(/`([^`]+)`/g, (_, code) => {
    codeTokens.push(`<code>${code}</code>`);
    return `${PH_CODE}${codeTokens.length - 1}\u0000`;
  });

  result = result.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (full, alt, url) => {
    if (!isSafeUrl(url)) return full;
    mediaTokens.push(`<img src="${url}" alt="${alt}" loading="lazy" />`);
    return `${PH_TOKEN}${mediaTokens.length - 1}\u0000`;
  });

  result = result.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (full, label, url) => {
    if (!isSafeUrl(url)) return full;
    mediaTokens.push(`<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`);
    return `${PH_TOKEN}${mediaTokens.length - 1}\u0000`;
  });

  result = result
    .replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");

  result = result
    .replace(new RegExp(`${PH_TOKEN}(\\d+)\u0000`, "g"), (_, i) => mediaTokens[Number(i)])
    .replace(new RegExp(`${PH_CODE}(\\d+)\u0000`, "g"), (_, i) => codeTokens[Number(i)]);

  return result;
}

export function renderMusingMarkdown(md: string): string {
  const cleaned = md.replace(/<!--[\s\S]*?-->/g, "").replace(/\r\n/g, "\n");
  const lines = cleaned.split("\n");
  const html: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith("```")) {
      const block: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        block.push(lines[i]);
        i += 1;
      }
      i += 1;
      html.push(`<pre><code>${escapeHtml(block.join("\n"))}</code></pre>`);
      continue;
    }

    if (/^#{1,6}\s+/.test(trimmed)) {
      const level = trimmed.match(/^#+/)?.[0].length ?? 1;
      html.push(`<h${level}>${formatInline(trimmed.slice(level).trim())}</h${level}>`);
      i += 1;
      continue;
    }

    if (/^([-*_])\1{2,}$/.test(trimmed)) {
      html.push("<hr />");
      i += 1;
      continue;
    }

    if (trimmed.startsWith(">")) {
      const block: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        block.push(lines[i].trim().replace(/^>\s?/, ""));
        i += 1;
      }
      html.push(`<blockquote>${block.map((entry) => `<p>${formatInline(entry)}</p>`).join("")}</blockquote>`);
      continue;
    }

    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(`<li>${formatInline(lines[i].trim().replace(/^[-*+]\s+/, ""))}</li>`);
        i += 1;
      }
      html.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${formatInline(lines[i].trim().replace(/^\d+\.\s+/, ""))}</li>`);
        i += 1;
      }
      html.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    const paragraph: string[] = [trimmed];
    i += 1;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        next.startsWith("```") ||
        /^#{1,6}\s+/.test(next) ||
        /^([-*_])\1{2,}$/.test(next) ||
        next.startsWith(">") ||
        /^[-*+]\s+/.test(next) ||
        /^\d+\.\s+/.test(next)
      ) {
        break;
      }
      paragraph.push(next);
      i += 1;
    }
    html.push(`<p>${paragraph.map((line) => formatInline(line)).join("<br />")}</p>`);
  }

  return html.join("\n");
}

function getMusingFiles(): string[] {
  if (!fs.existsSync(musingsDir)) return [];
  return fs
    .readdirSync(musingsDir)
    .filter(
      (f) =>
        (f.endsWith(".md") || f.endsWith(".mdx")) &&
        !f.startsWith("_") &&
        !f.startsWith(".") &&
        f.toLowerCase() !== "readme.md"
    );
}

export function getAllMusings(): MusingNote[] {
  const files = getMusingFiles();

  const items = files.map((filename) => {
    const slug = filename.replace(/\.mdx?$/, "");
    const filePath = path.join(musingsDir, filename);
    const stat = fs.statSync(filePath);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);
    const parsedDate = parseMusingDate(data.date, slug, stat.mtimeMs);
    const explicitOrder = typeof data.order === "number" ? data.order : null;

    return {
      slug,
      displayDate: parsedDate.displayDate,
      isoDate: parsedDate.isoDate,
      html: renderMusingMarkdown(content),
      _sortKey: parsedDate.sortKey,
      _order: explicitOrder,
      _mtimeMs: stat.mtimeMs,
    };
  });

  return items
    .sort((a, b) => {
      const dateCmp = b._sortKey.localeCompare(a._sortKey);
      if (dateCmp !== 0) return dateCmp;
      if (a._order !== null || b._order !== null) {
        return (a._order ?? Number.MAX_SAFE_INTEGER) - (b._order ?? Number.MAX_SAFE_INTEGER);
      }
      if (b._mtimeMs !== a._mtimeMs) return b._mtimeMs - a._mtimeMs;
      return a.slug.localeCompare(b.slug);
    })
    .map(({ slug, displayDate, isoDate, html }) => ({
      slug,
      displayDate,
      isoDate,
      html,
    }));
}
