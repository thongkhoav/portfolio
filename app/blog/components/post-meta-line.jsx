import { formatDate } from "@/utils/blog/post-meta";

export default function PostMetaLine({ post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
      <span className="rounded-full border border-line px-3 py-0.5 font-medium text-muted">{post.category}</span>
      <time dateTime={post.date} className="text-muted">
        {formatDate(post.date)}
      </time>
      {post.draft ? (
        <span className="rounded-full bg-brand px-3 py-0.5 font-semibold text-on-brand">Bản nháp</span>
      ) : null}
    </div>
  );
}
