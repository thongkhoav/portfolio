// Safe to import anywhere: no file system access here.

// Two kinds of readers: people who came from the TikTok videos to follow a
// guide, and business owners reading about getting a website made.
export const CATEGORIES = [
  {
    id: "huong-dan-ai",
    label: "Hướng dẫn AI",
    intro: "Làm theo từng bước, có sẵn câu nhắn để copy. Phần lớn đi kèm một video trên TikTok.",
  },
  {
    id: "lam-web",
    label: "Làm web cho doanh nghiệp",
    intro: "Cho chủ shop, chủ quán muốn có trang web: giải thích bằng lời dễ hiểu, giá và cách mình làm.",
  },
];

export function categoryId(label) {
  return CATEGORIES.find((category) => category.label === label)?.id;
}

// "2026-11-07" -> "07/11/2026"
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

// Drafts show up locally and on Vercel preview deploys so they can be
// reviewed, and stay off the live site until `draft: true` is removed.
export function showDrafts(env = process.env) {
  return env.VERCEL_ENV !== "production";
}
