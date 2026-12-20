import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

import { showDrafts } from "../utils/blog/post-meta.js";
import { bodyImages, loadPosts, parsePost, publicFile, renderPost } from "../utils/blog/posts.js";

const DIR = path.join(process.cwd(), "content", "blog");
const all = () => loadPosts({ drafts: true });

test("every post parses, with a valid slug and a known category", () => {
  const files = readdirSync(DIR).filter((f) => f.endsWith(".md"));
  assert.ok(files.length >= 3);
  for (const post of all()) {
    assert.match(post.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(["huong-dan-ai", "lam-web"].includes(post.categoryId), post.slug);
  }
});

test("every post has a cover file and cover alt text", () => {
  for (const post of all()) {
    assert.ok(existsSync(publicFile(post.cover)), `${post.slug}: ${post.cover}`);
    assert.ok(post.coverAlt.length >= 15, `${post.slug}: coverAlt too short`);
  }
});

test("every image in a post body exists and has alt text", () => {
  for (const post of all()) {
    for (const image of bodyImages(post.body)) {
      assert.ok(image.text.trim().length >= 15, `${post.slug}: ${image.href} needs real alt text`);
      const file = publicFile(image.href);
      if (file) assert.ok(existsSync(file), `${post.slug}: ${image.href} missing`);
    }
  }
});

test("internal blog links point at real posts", () => {
  const slugs = new Set(all().map((p) => p.slug));
  for (const post of all()) {
    for (const [, slug] of post.body.matchAll(/\]\(\/blog\/([a-z0-9-]+)\)/g)) {
      assert.ok(slugs.has(slug), `${post.slug} links to missing /blog/${slug}`);
    }
  }
});

test("no leftover placeholders from the old service blog", () => {
  for (const post of all()) assert.doesNotMatch(post.body, /\{\{\s*[a-z-]+\s*\}\}/, post.slug);
});

test("rendered images carry their size, and a titled image becomes a figure", async () => {
  const post = all().find((p) => p.slug === "website-can-nhung-gi");
  const html = await renderPost(post);
  assert.match(html, /<figure><img src="\/blog\/website-can-nhung-gi\/nam-khoan\.webp" alt="[^"]+" width="1600" height="1040"/);
  assert.match(html, /<figcaption>/);
});

test("drafts are hidden on the production deploy only", () => {
  assert.equal(showDrafts({ VERCEL_ENV: "production" }), false);
  assert.equal(showDrafts({ VERCEL_ENV: "preview" }), true);
  assert.equal(showDrafts({}), true);
  const live = loadPosts({ drafts: false });
  assert.ok(live.every((p) => !p.draft));
});

test("bad front matter is rejected with a clear message", () => {
  assert.throws(() => parsePost("Bad Name.md", "---\ntitle: x\n---\n"), /a-z, 0-9/);
  const raw = readFileSync(path.join(DIR, "website-can-nhung-gi.md"), "utf8");
  assert.throws(() => parsePost("x.md", raw.replace(/^cover: .*$/m, "")), /missing "cover"/);
  assert.throws(() => parsePost("x.md", raw.replace("Làm web cho doanh nghiệp", "Khác")), /category/);
});
