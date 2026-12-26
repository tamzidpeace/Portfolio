export interface BlogPostMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  file?: string;
  externalUrl?: string;
  source?: string;
  readingTime?: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}
