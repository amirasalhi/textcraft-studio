import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { getTool, tools } from "@/lib/tools";
import { ToolWorkspace } from "@/components/tool-workspace";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);

  if (!tool) {
    return {
      title: "Tool Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://textcraft-studio-ma.vercel.app";

  const canonicalUrl = `${siteUrl}/tools/${tool.slug}`;

  return {
    title: `${tool.name} – Free Online Tool`,
    description: `${tool.description} Free, fast and private. Use the ${tool.name.toLowerCase()} online with no registration required.`,
    keywords: tool.keywords,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: "TextCraft",
      title: `${tool.name} | TextCraft`,
      description: tool.description,
    },

    twitter: {
      card: "summary",
      title: `${tool.name} | TextCraft`,
      description: tool.description,
    },
  };
}
export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();
  const related = tools.filter((t) => t.slug !== slug).slice(0, 3);
  return (
    <main className="tool-page">
      <div className="tool-page-wrap">
        <Link href="/#tools" className="back-link">
          <ArrowLeft size={15} /> All tools
        </Link>
        <div className="tool-page-heading">
          <div>
            <div className="eyebrow dark-eyebrow">
              <span className="eyebrow-line" /> {tool.category.toUpperCase()}{" "}
              TOOL
            </div>
            <h1>{tool.name}</h1>
            <p>{tool.description}</p>
          </div>
          <div className="tool-page-meta">
            <ShieldCheck size={16} /> Private & browser-based
          </div>
        </div>
        <ToolWorkspace slug={tool.slug} />
        <div className="tool-seo-copy">
          <h2>A simple way to {tool.name.toLowerCase()}</h2>
          <p>
            {tool.description} TextCraft is designed to keep the process clear
            and quick. Paste or type your content, use the controls to get the
            result you need, then copy it into your document, project or
            workflow.
          </p>
          <p>
            No account is required. Your text is processed in your browser and
            is not uploaded to our servers by this tool.
          </p>
        </div>
        <div className="related-tools">
          <div>
            <span className="eyebrow dark-eyebrow">
              <span className="eyebrow-line" /> KEEP YOUR FLOW
            </span>
            <h2>More tools to explore</h2>
          </div>
          <div className="related-grid">
            {related.map((t) => (
              <Link href={`/tools/${t.slug}`} key={t.slug}>
                <span className="related-symbol">{t.icon}</span>
                <span>
                  <b>{t.name}</b>
                  <small>{t.short}</small>
                </span>
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
