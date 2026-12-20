# Vo Thong Khoa - Software Engineer Portfolio

Personal portfolio for Vo Thong Khoa, a Software Engineer based in Ho Chi Minh City, Viet Nam.

## Profile

- GitHub: [thongkhoav](https://github.com/thongkhoav)
- LinkedIn: [Vo Thong Khoa](https://www.linkedin.com/in/khoa-vo-thong-38a68329b/)
- LeetCode: [thongkhoavo](https://leetcode.com/u/thongkhoavo/)
- Resume: [Google Drive](https://drive.google.com/file/d/1d9KYrL7AS741sCLEZjRDkwpDUB2Tzehy/view?usp=sharing)

## Featured Project

The portfolio currently features the Task Management App:

- Frontend: [Next.js repository](https://github.com/thongkhoav/fe_task_nextjs)
- Backend: [NestJS repository](https://github.com/thongkhoav/be_task_nestjs)
- Demo: [fe-task-nextjs.vercel.app](https://fe-task-nextjs.vercel.app)

## Tech Stack

- Next.js 16 and React 19
- Tailwind CSS 4 and Sass
- Node.js built-in test runner

## Content Configuration

Shared profile information lives in `utils/data/personal-data.js`. Experience, education, skills, and project content live in the other files under `utils/data/`.

## Add a blog post

Posts are Vietnamese Markdown files in `content/blog/`. The file name becomes the link: `content/blog/ten-bai.md` is `/blog/ten-bai` (a-z, 0-9 and dashes only).

```markdown
---
title: Tiêu đề bài
description: Một hai câu tóm tắt, hiện ở danh sách bài và khi chia sẻ link.
date: 2026-12-20
category: Hướng dẫn AI            # or: Làm web cho doanh nghiệp
cover: /blog/ten-bai/cover.webp
coverAlt: Ảnh bìa cho thấy gì
draft: true                       # optional: hidden on the live site, visible on preview deploys
---

Nội dung bài. Ảnh trong bài:

![Ảnh cho thấy gì](/blog/ten-bai/hinh-1.webp "Chú thích dưới ảnh (không bắt buộc)")
```

Put the images in `public/blog/<slug>/`. Code blocks get a Copy button, so sample prompts go in a ```` ```text ```` block. Run `npm test` before pushing: it fails on a missing cover, an image without alt text or a link to a post that does not exist.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm test
npm run lint
npm run build
```

## Environment

Google Tag Manager is optional:

```env
NEXT_PUBLIC_GTM=
```
