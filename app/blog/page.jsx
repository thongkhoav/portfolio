import SiteShell from "../components/site-shell";
import { CATEGORIES } from "@/utils/blog/post-meta";
import { loadPosts, postSummary } from "@/utils/blog/posts";
import PostCard from "./components/post-card";

const title = "Blog | Thống Khoa";
const description =
  "Hướng dẫn dùng AI làm việc thật, từng bước có câu nhắn để copy, và chuyện làm web cho doanh nghiệp bằng lời dễ hiểu.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title,
    description,
    url: "/blog",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/image/work-home-desk.jpg", width: 1600, height: 1200 }],
  },
};

export default function BlogPage() {
  const posts = loadPosts().map(postSummary);
  const groups = CATEGORIES.map((category) => ({
    ...category,
    posts: posts.filter((post) => post.categoryId === category.id),
  })).filter((group) => group.posts.length > 0);

  return (
    <SiteShell lang="vi">
      <div className="pt-10 pb-6 sm:pt-16">
        <h1 className="text-4xl font-bold tracking-tight text-heading text-balance sm:text-5xl">
          Mình viết lại những gì mình làm
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Hướng dẫn đi kèm các video trên TikTok, và chuyện làm web cho người không làm kỹ thuật.
        </p>
        {groups.length > 1 ? (
          <nav aria-label="Các mục" className="mt-6 flex flex-wrap gap-2">
            {groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-semibold text-heading transition-colors hover:border-brand"
              >
                {group.label}
                <span className="ml-2 text-muted">{group.posts.length}</span>
              </a>
            ))}
          </nav>
        ) : null}
      </div>

      {groups.map((group, groupIndex) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24 py-8">
          <h2 id={`${group.id}-title`} className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            {group.label}
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted">{group.intro}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {group.posts.map((post, i) => (
              <PostCard key={post.slug} post={post} priority={groupIndex === 0 && i < 2} />
            ))}
          </div>
        </section>
      ))}

      {groups.length === 0 ? <p className="py-10 text-lg text-muted">Chưa có bài nào.</p> : null}
    </SiteShell>
  );
}
