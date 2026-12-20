// Reads the Markdown posts in content/blog at build time. Server only.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { Marked, Renderer } from "marked";
import sharp from "sharp";

import { categoryId, showDrafts } from "./post-meta.js";

const POSTS_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "blog");
const PUBLIC_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "public");
const REQUIRED_FIELDS = ["title", "description", "date", "category", "cover", "coverAlt"];
const KNOWN_FIELDS = new Set([...REQUIRED_FIELDS, "draft"]);

const escapeHtml = (text) =>
  String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function isRealDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function parseFrontmatter(raw, file) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file}: the file must start with a --- block (title, description, date, category, cover, coverAlt).`);

  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const colon = line.indexOf(":");
    if (colon === -1) throw new Error(`${file}: cannot read the line "${line}". It should look like "title: ...".`);
    const key = line.slice(0, colon).trim();
    if (!KNOWN_FIELDS.has(key)) throw new Error(`${file}: unknown field "${key}".`);
    fields[key] = line
      .slice(colon + 1)
      .trim()
      .replace(/^(["'])(.*)\1$/, "$2");
  }
  return { fields, body: match[2] };
}

// "/blog/x/cover.webp" -> absolute path inside public/, or null for remote images.
export function publicFile(src) {
  if (!src.startsWith("/")) return null;
  return path.join(/*turbopackIgnore: true*/ PUBLIC_DIR, decodeURI(src));
}

export function parsePost(file, raw) {
  const slug = file.replace(/\.md$/, "");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${file}: the file name becomes the link, so use only a-z, 0-9 and dashes.`);
  }

  // Files saved or pasted on a Mac can hold decomposed Vietnamese letters.
  const { fields, body } = parseFrontmatter(raw.normalize("NFC"), file);

  for (const field of REQUIRED_FIELDS) {
    if (!fields[field]) throw new Error(`${file}: missing "${field}".`);
  }
  if (!isRealDate(fields.date)) throw new Error(`${file}: date must look like 2026-11-07.`);

  const category = categoryId(fields.category);
  if (!category) throw new Error(`${file}: category must be "Hướng dẫn AI" or "Làm web cho doanh nghiệp".`);

  const coverFile = publicFile(fields.cover);
  if (!coverFile || !existsSync(coverFile)) throw new Error(`${file}: cover ${fields.cover} is not in public/.`);

  if (fields.draft && fields.draft !== "true") throw new Error(`${file}: draft can only be "true" (or leave it out).`);

  return {
    slug,
    title: fields.title,
    description: fields.description,
    date: fields.date,
    category: fields.category,
    categoryId: category,
    cover: fields.cover,
    coverAlt: fields.coverAlt,
    draft: fields.draft === "true",
    body,
  };
}

export function loadPosts({ dir = POSTS_DIR, drafts = showDrafts() } = {}) {
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => parsePost(file, readFileSync(path.join(/*turbopackIgnore: true*/ dir, file), "utf8")))
    .filter((post) => drafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export function getPost(slug, options) {
  return loadPosts(options).find((post) => post.slug === slug);
}

// Every image a post body uses, in order: [{ href, text, title }].
export function bodyImages(body) {
  const found = [];
  new Marked({ gfm: true }).walkTokens(new Marked({ gfm: true }).lexer(body), (token) => {
    if (token.type === "image") found.push({ href: token.href, text: token.text, title: token.title });
  });
  return found;
}

async function imageSizes(body) {
  const sizes = new Map();
  for (const { href } of bodyImages(body)) {
    const file = publicFile(href);
    if (!file || sizes.has(href)) continue;
    if (!existsSync(file)) throw new Error(`Image ${href} is not in public/.`);
    const { width, height } = await sharp(file).metadata();
    sizes.set(href, { width, height });
  }
  return sizes;
}

function makeRenderer(sizes) {
  return new Marked({
    gfm: true,
    renderer: {
      link({ href, title, tokens }) {
        const external = /^https?:\/\//.test(href) ? ' target="_blank" rel="noopener noreferrer"' : "";
        const titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
        return `<a href="${escapeHtml(href)}"${titleAttr}${external}>${this.parser.parseInline(tokens)}</a>`;
      },
      // ![what the picture shows](/blog/slug/file.webp "Optional caption")
      image({ href, title, text }) {
        const size = sizes.get(href);
        const dims = size ? ` width="${size.width}" height="${size.height}"` : "";
        const img = `<img src="${escapeHtml(href)}" alt="${escapeHtml(text)}"${dims} loading="lazy" decoding="async">`;
        return title ? `<figure>${img}<figcaption>${escapeHtml(title)}</figcaption></figure>` : img;
      },
      // A paragraph that is only one image becomes the figure itself.
      paragraph({ tokens }) {
        if (tokens.length === 1 && tokens[0].type === "image") return this.parser.parseInline(tokens);
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      },
      table(token) {
        return `<div class="table-wrap">${Renderer.prototype.table.call(this, token)}</div>`;
      },
    },
  });
}

export async function renderPost(post) {
  const sizes = await imageSizes(post.body);
  return makeRenderer(sizes).parse(post.body);
}

// What the list needs, without the post bodies.
export function postSummary({ body: _body, ...summary }) {
  return summary;
}
