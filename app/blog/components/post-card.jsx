import Image from "next/image";
import Link from "next/link";
import PostMetaLine from "./post-meta-line";

export default function PostCard({ post, priority = false }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-brand/70 focus-within:border-heading focus-within:ring-2 focus-within:ring-brand">
      <div className="relative aspect-[40/21] overflow-hidden bg-surface-2">
        <Image
          src={post.cover}
          alt={post.coverAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <PostMetaLine post={post} />
        <h3 className="mt-3 text-xl font-bold leading-snug text-heading text-balance">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 hover:underline focus-visible:underline focus-visible:outline-none">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{post.description}</p>
      </div>
    </article>
  );
}
