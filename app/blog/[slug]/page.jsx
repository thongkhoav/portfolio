import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BsTiktok } from "react-icons/bs";
import { SiZalo } from "react-icons/si";
import SiteShell from "../../components/site-shell";
import { channels } from "@/utils/data/channels";
import { personalData } from "@/utils/data/personal-data";
import { getPost, loadPosts, renderPost } from "@/utils/blog/posts";
import CopyCode from "../components/copy-code";
import PostMetaLine from "../components/post-meta-line";

export const dynamicParams = false;

export function generateStaticParams() {
  return loadPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const title = `${post.title} | Thống Khoa`;
  const url = `/blog/${post.slug}`;
  const image = { url: post.cover, alt: post.coverAlt };
  return {
    title,
    description: post.description,
    alternates: { canonical: url },
    robots: post.draft ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description: post.description,
      url,
      locale: "vi_VN",
      type: "article",
      publishedTime: post.date,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: post.description, images: [post.cover] },
  };
}

function AuthorCard({ post }) {
  const isGuide = post.categoryId === "huong-dan-ai";
  return (
    <aside className="mt-14 flex flex-col gap-5 rounded-3xl border border-line bg-surface p-6 sm:flex-row sm:items-center">
      <Image
        src="/image/avatar-hero.jpg"
        alt="Ảnh Thống Khoa"
        width={96}
        height={96}
        className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top"
      />
      <div className="min-w-0">
        <p className="text-lg font-bold text-heading">Mình là Thống Khoa</p>
        <p className="mt-1 leading-relaxed text-muted">
          {isGuide
            ? "Dev ở Sài Gòn, làm phần mềm cùng AI mỗi ngày. Mình quay lại cách làm trên TikTok, bài ở đây là bản đầy đủ để bạn làm theo."
            : "Dev ở Sài Gòn, nhận làm web, app cho shop và doanh nghiệp nhỏ. Hỏi giá hay hỏi cách làm, bạn cứ nhắn, mình trả lời trong ngày."}
        </p>
        {isGuide ? (
          <a
            href={channels.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-heading px-5 font-semibold text-ink transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <BsTiktok aria-hidden="true" /> Xem video trên TikTok {channels.tiktok.handle}
          </a>
        ) : (
          <a
            href={personalData.zalo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 font-semibold text-on-brand transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <SiZalo aria-hidden="true" size={22} /> Nhắn Zalo cho mình
          </a>
        )}
      </div>
    </aside>
  );
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const html = await renderPost(post);

  return (
    <SiteShell lang="vi">
      <article className="mx-auto max-w-[44rem] pt-8 pb-6 sm:pt-12">
        <Link href="/blog" className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-heading">
          ← Tất cả bài viết
        </Link>
        <div className="mt-3">
          <PostMetaLine post={post} />
        </div>
        <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-heading text-balance sm:text-[2.6rem]">
          {post.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{post.description}</p>
        <div className="relative mt-8 aspect-[40/21] overflow-hidden rounded-2xl border border-line bg-surface-2">
          <Image src={post.cover} alt={post.coverAlt} fill priority sizes="(min-width: 768px) 704px, 100vw" className="object-cover" />
        </div>
        <div className="post-body mt-10" dangerouslySetInnerHTML={{ __html: html }} />
        <CopyCode />
        <AuthorCard post={post} />
      </article>
    </SiteShell>
  );
}
