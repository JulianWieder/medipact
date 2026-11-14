import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RatgeberArtikelTemplate } from "@/app/components/templates/RatgeberArtikelTemplate";
import { ratgeberArticles, ratgeberBySlug } from "@/app/content/ratgeberArtikel";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return ratgeberArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ratgeberBySlug[slug];
  if (!article) return {};
  const meta = pageMetadata({
    title: article.metaTitle,
    description: article.description,
    path: `/ratgeber/${article.slug}`,
    type: "article",
  });
  return article.noindex ? { ...meta, robots: { index: false, follow: true } } : meta;
}

export default async function RatgeberArtikelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ratgeberBySlug[slug];
  if (!article) notFound();
  return <RatgeberArtikelTemplate article={article} />;
}
