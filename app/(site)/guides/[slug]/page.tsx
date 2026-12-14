import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { ARTICLES, articlePath, getArticle } from "@/lib/articles";
import { loadSeason, recoveryMilestones, surgeryNotes, datedSurgeries } from "@/lib/article-data";
import { ArticleShell } from "@/components/articles/ArticleShell";
import { NbaAchilles, NflAchillesByPosition, NflAclReturns, NflTearToSurgery, NflTurfVsGrass } from "@/components/articles/bodies";
import { statsOgImage, OG_STYLE } from "@/lib/og";
import { SITE_NAME } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Not found", robots: { index: false } };
  const og = statsOgImage(a.league, OG_STYLE);
  const path = articlePath(a.slug);
  return {
    title: { absolute: `${a.title} | ${SITE_NAME}` },
    description: a.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: a.title,
      description: a.description,
      siteName: SITE_NAME,
      publishedTime: a.published,
      section: `${a.league} data guides`,
      images: [{ ...og, alt: a.title }],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.description, images: [og.url] },
  };
}

async function Body({ params }: Props) {
  const { slug } = await params;
  await connection();
  const a = getArticle(slug);
  if (!a) notFound();
  const data = await loadSeason(a.league);
  let body: React.ReactNode;
  switch (a.slug) {
    case "nfl-achilles-tears-2026-by-position":
      body = <NflAchillesByPosition data={data} />;
      break;
    case "nfl-acl-achilles-tears-turf-vs-grass-2026":
      body = <NflTurfVsGrass data={data} />;
      break;
    case "nfl-tear-to-surgery-times-2026":
      body = <NflTearToSurgery data={data} notes={await surgeryNotes("NFL", data.stats.season)} />;
      break;
    case "nfl-acl-return-timelines":
      body = <NflAclReturns milestones={await recoveryMilestones("NFL", "ACL")} />;
      break;
    case "nba-achilles-tears-2026-27":
      body = <NbaAchilles data={data} surgeries={await datedSurgeries("NBA", data.stats.season)} />;
      break;
    default:
      notFound();
  }
  return (
    <ArticleShell meta={a} updated={data.stats.updated}>
      {body}
    </ArticleShell>
  );
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<main className="mx-auto min-h-screen max-w-4xl px-4 py-10 sm:px-6" aria-busy="true" />}>
      <Body params={params} />
    </Suspense>
  );
}
