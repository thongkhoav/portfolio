# Portfolio (khoariodev.online)

Personal site of Thống Khoa (Rio): Next.js 16 on Vercel, English at `/`, Vietnamese at `/vi`, link page at `/links`, Vietnamese blog at `/blog`. The `service/` folder is a separate static site on Cloudflare Pages (see `service/README.md`).

Design skills: Taste (Leonxlnx/taste-skill), chosen for this personal brand site. Not installed yet: it is about 120 MB, so before a redesign install it into `.claude/skills/` and keep that folder out of git. Smaller changes, the blog included, follow the existing tokens in `app/css/globals.scss` (light and dark). Before a PR, run `impeccable detect` against the running site and the web-design-guidelines review.

## Blog

- One Markdown file per post in `content/blog/`; the file name is the link (`/blog/<file-name>`). Reader in `utils/blog/posts.js`, categories in `utils/blog/post-meta.js`.
- Every post needs a cover image and alt text. Images live in `public/blog/<slug>/`, as `.webp`. Use real photos of Rio or drawn illustrations; no AI-generated images.
- `draft: true` keeps a post off the production deploy; it still shows locally and on Vercel preview deploys.
- Prices in posts are starting prices ("từ"), copied from the live service page. Update both when they change.
- `npm test` checks every post (fields, cover, image alt text, internal links).
