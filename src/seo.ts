interface SeoOptions {
  description: string;
  title?: string;
}

interface SeoMeta {
  content: string;
  name?: string;
  title?: string;
}

const siteTitle = "Are My Colours Accessible";

export const seo = ({ description, title = siteTitle }: SeoOptions): Array<SeoMeta> => [
  { content: title, title },
  { content: description, name: "description" },
  { content: title, name: "og:title" },
  { content: description, name: "og:description" },
  { content: "summary", name: "twitter:card" },
  { content: title, name: "twitter:title" },
  { content: description, name: "twitter:description" },
];
