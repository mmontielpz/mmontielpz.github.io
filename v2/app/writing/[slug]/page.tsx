import type { Metadata } from "next";
import { pageMetadata } from "../../metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { markdownArticles, readHugoArticleBody } from "../../../content/writing";

export function generateStaticParams() {
  return markdownArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = markdownArticles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return pageMetadata({
    title: article.seoTitle ?? article.title,
    description: article.summary,
    path: article.href,
    type: "article",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = markdownArticles.find((a) => a.slug === slug);
  if (!article || !article.sourceFile) notFound();

  const blocks = readHugoArticleBody(article.sourceFile);

  return (
    <article className="prose">
      <p className="hero-eyebrow">
        <Link href="/writing/">← Back to Writing</Link> · Published {article.date}
      </p>
      <h1>{article.title}</h1>
      <ul className="tag-list" style={{ marginBottom: "2rem" }}>
        {article.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      {blocks.map((block, i) => {
        if (block.startsWith("## ")) {
          return <h2 key={i}>{block.slice(3)}</h2>;
        }
        if (block.startsWith("### ")) {
          return <h3 key={i}>{block.slice(4)}</h3>;
        }
        if (block === "---") {
          return <hr key={i} style={{ border: 0, borderTop: "1px solid var(--border)", margin: "2rem 0" }} />;
        }
        if (block.split("\n").every((line) => line.trim().startsWith("- "))) {
          return (
            <ul key={i}>
              {block.split("\n").map((line, j) => (
                <li key={j}>{line.trim().slice(2)}</li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{block.replace(/\n/g, " ")}</p>;
      })}
    </article>
  );
}
