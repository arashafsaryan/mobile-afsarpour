/**
 * Lightweight article markup used by the admin editor and the public article page.
 *
 * Line rules:
 *   "## heading"  -> section heading (h2)
 *   "### heading" -> sub heading (h3)
 *   "- item"      -> bullet list item
 *   "> tip"       -> highlight/callout box
 *   other lines   -> paragraphs (blank line separates paragraphs)
 */

export const ARTICLE_CATEGORY_LABELS = {
  hardware: "سخت‌افزار",
  software: "نرم‌افزار",
};

export const ARTICLE_CATEGORY_SLUGS = ["hardware", "software"];

export const parseArticleContent = (content = "") => {
  const lines = String(content || "").replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let paragraph = [];
  let list = null;
  let headingIndex = 0;

  const flushParagraph = () => {
    const text = paragraph.join(" ").trim();
    if (text) blocks.push({ type: "paragraph", text });
    paragraph = [];
  };

  const flushList = () => {
    if (list && list.items.length > 0) blocks.push(list);
    list = null;
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      return;
    }

    if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "heading", level: 3, text: line.slice(4).trim() });
      return;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      headingIndex += 1;
      blocks.push({
        type: "heading",
        level: 2,
        text: line.slice(3).trim(),
        id: `section-${headingIndex}`,
      });
      return;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      if (!list) list = { type: "list", items: [] };
      list.items.push(line.slice(2).trim());
      return;
    }

    if (line.startsWith("> ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "tip", text: line.slice(2).trim() });
      return;
    }

    flushList();
    paragraph.push(line);
  });

  flushParagraph();
  flushList();
  return blocks;
};

/** Table of contents: every second-level heading with its anchor id. */
export const getArticleToc = (content = "") =>
  parseArticleContent(content)
    .filter((block) => block.type === "heading" && block.level === 2)
    .map((block) => ({ id: block.id, text: block.text }));

/** Plain text used for search and reading-time estimates. */
export const articleToPlainText = (content = "") =>
  String(content || "")
    .replace(/^#{2,3}\s*/gm, "")
    .replace(/^[-<>]\s?/gm, "")
    .replace(/\s+/g, " ")
    .trim();

export const getReadingMinutes = (content = "") => {
  const words = articleToPlainText(content).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
};

export const formatArticleDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  } catch {
    return "";
  }
};
