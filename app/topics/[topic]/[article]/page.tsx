import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChainMap } from "@/components/chain-map";
import { GridFigure } from "@/components/digital-hub";
import { ElectricityCharts, InferenceCostChart, TokenMixCalculator } from "@/components/digital-charts";
import { FaoExcerptTable } from "@/components/fao-excerpt";
import { EurostatFoodCharts } from "@/components/food-charts";
import { FoodNotes } from "@/components/food-notes";
import { FoodChain } from "@/components/food-chain";
import { FoodComparison } from "@/components/food-comparison";
import { FoodLevelSketch } from "@/components/food-level-sketch";
import { BondModelPanel } from "@/components/bond-model-panel";
import { OilModelPanel } from "@/components/oil-model-panel";
import { ElectricityFigure } from "@/components/electricity-figures";
import { Container, TextLink } from "@/components/editorial";
import { ScenarioFan } from "@/components/scenario-fan";
import { articleBySlug, articles, articlesForTopic, readingMinutes } from "@/lib/content/articles";
import { topicById } from "@/lib/content/topics";
import { sourceById } from "@/lib/content/sources";
import { wikipediaAdaptation } from "@/lib/content/rights";
import { pageMetadata } from "@/lib/content/seo";
import { electricityShortAnswer } from "@/lib/data/electricity";
import { wheatShortAnswer } from "@/lib/data/wheat-story";
import { WheatExporterTable, WheatHarvest, WheatMaps, WheatTimeline } from "@/components/wheat-question";

const gridAliases: Record<string, string[]> = {
  overview: ["data-centers"],
  system: ["networks"],
  value: ["chips"],
  dynamics: ["capabilities"],
  indicators: ["activity"],
};

export function generateStaticParams() {
  return articles.map((article) => ({ topic: article.topicId, article: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string; article: string }>;
}): Promise<Metadata> {
  const { topic, article: slug } = await params;
  const article = articleBySlug(topic, slug);
  return pageMetadata({
    title: article?.title ?? "Article",
    description: article?.shortAnswer || article?.deck || "A Macro Atlas article.",
    path: `/topics/${topic}/${slug}`,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ topic: string; article: string }>;
}) {
  const { topic, article: slug } = await params;
  const article = articleBySlug(topic, slug);
  if (!article) notFound();
  const theme = topicById(article.topicId);
  const standfirst =
    article.id === "where-wheat-comes-from"
      ? wheatShortAnswer()
      : article.id === "dunkelflaute"
        ? electricityShortAnswer()
        : article.shortAnswer || article.deck;
  const others = articlesForTopic(article.topicId).filter((item) => item.id !== article.id);

  return (
    <Container className="py-12">
      <p className="text-sm text-[#3f4651]">
        <TextLink href="/topics">Themes</TextLink>
        <span> / </span>
        <TextLink href={`/topics/${article.topicId}`}>{theme?.title ?? article.topicId}</TextLink>
      </p>
      <header className="mt-6 max-w-[72ch]">
        <h1 className="font-display text-[3rem] leading-[0.92] font-semibold tracking-[-0.03em] md:text-7xl">{article.title}</h1>
        <p className="mt-5 text-xl leading-relaxed text-[#3f4651]">{standfirst}</p>
        <p className="mt-4 text-sm text-[#3f4651]">
          Published {article.published}. Updated {article.updated}. {readingMinutes(article)} min read. Macro Atlas. Dated extracts, not a live feed.
        </p>
      </header>
      <div className="mt-10 lg:grid lg:grid-cols-[14rem_minmax(0,72ch)] lg:items-start lg:gap-12">
        <nav className="mb-8 lg:sticky lg:top-8 lg:mb-0" aria-label="On this page">
          <p className="text-sm font-medium">Contents</p>
          <ol className="mt-3 space-y-2 text-sm">
            {article.sections.map((section, index) => (
              <li key={section.id}>
                <a className="underline-offset-4 hover:underline" href={`#${section.id}`}>
                  {index + 1}. {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0">
          {article.id === "the-physical-digital-chain" ? (
            <div className="mb-10">
              <ChainMap />
            </div>
          ) : null}
          <div className="space-y-12">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                {(article.id === "can-the-grid-keep-up" ? (gridAliases[section.id] ?? []) : []).map((alias) => (
                  <span key={alias} id={alias} className="sr-only" />
                ))}
                <h2 className="font-display text-4xl leading-none font-semibold">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 80)} className="mt-4 max-w-[70ch] leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                <ArticleFigure articleId={article.id} sectionId={section.id} />
                {section.links ? (
                  <ul className="mt-4 max-w-[70ch] space-y-2 text-sm">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <TextLink href={link.href}>{link.label}</TextLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
          <details className="mt-14 max-w-[70ch] border-t border-[#e4e6ea] pt-6">
            <summary className="flex min-h-11 cursor-pointer items-center text-base font-medium">Sources and method</summary>
            <div className="mt-4 space-y-4 text-sm leading-relaxed">
              <p>
                Figures in this article are labelled observation, estimate, official scenario, or illustrative where a chart states a label.{" "}
                <TextLink href="/methodology">Methodology</TextLink> records what is calculated and what is only drawn.
              </p>
              {article.sourceIds.some((id) => id.startsWith("wikipedia-")) ? (
                <p>
                  Wikipedia contributors, retrieved 7 November 2026.{" "}
                  <a className="underline underline-offset-4" href={wikipediaAdaptation.licenseUrl}>
                    {wikipediaAdaptation.licenseName}
                  </a>
                  . {wikipediaAdaptation.changeNote}
                </p>
              ) : null}
              <ul className="space-y-2">
                {article.sourceIds.map((id) => {
                  const source = sourceById(id);
                  if (!source) return null;
                  return (
                    <li key={id}>
                      <Link href={`/sources#${id}`} className="underline underline-offset-4">
                        {source.title}
                      </Link>
                      <span className="text-[#3f4651]">
                        {" "}
                        · {source.publisher} · retrieved {source.retrieved}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </details>
          {article.id === "why-the-grocery-bill-lags" ? <FoodNotes /> : null}
          {others.length > 0 ? (
            <section className="mt-14 max-w-[70ch] border-t border-[#e4e6ea] pt-8">
              <h2 className="text-sm font-medium text-[#3f4651]">More in this theme</h2>
              <ul className="mt-4 space-y-4">
                {others.map((item) => (
                  <li key={item.id}>
                    <Link href={`/topics/${item.topicId}/${item.slug}`} className="text-lg underline underline-offset-4">
                      {item.title}
                    </Link>
                    <p className="mt-1 text-sm leading-relaxed text-[#3f4651]">{item.deck}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>
    </Container>
  );
}

function ArticleFigure({ articleId, sectionId }: { articleId: string; sectionId: string }) {
  if (articleId === "dunkelflaute" && sectionId !== "method") return <ElectricityFigure sectionId={sectionId} />;
  if (articleId === "can-the-grid-keep-up") return <GridFigure sectionId={sectionId} />;
  if (articleId === "the-physical-digital-chain" && sectionId === "data-centers") {
    return (
      <div className="mt-6">
        <ElectricityCharts />
      </div>
    );
  }
  if (articleId === "the-physical-digital-chain" && sectionId === "capabilities") {
    return (
      <div className="mt-6">
        <InferenceCostChart />
        <TokenMixCalculator />
      </div>
    );
  }
  if (articleId === "the-hormuz-question" && sectionId === "what-could-invalidate") {
    return (
      <div className="mt-6">
        <ScenarioFan caption="Illustrative pathways. Not observed Hormuz volumes, and not a price forecast." />
      </div>
    );
  }
  if (articleId === "from-barrel-to-margin" && sectionId === "example") {
    return (
      <div className="mt-6">
        <OilModelPanel />
      </div>
    );
  }
  if (articleId === "when-yields-move" && sectionId === "duration") {
    return (
      <div className="mt-6">
        <BondModelPanel />
      </div>
    );
  }
  if (articleId === "why-the-grocery-bill-lags" && sectionId === "two-prices") {
    return (
      <>
        <FoodComparison />
        <FaoExcerptTable />
        <EurostatFoodCharts />
      </>
    );
  }
  if (articleId === "why-the-grocery-bill-lags" && sectionId === "level") return <FoodLevelSketch />;
  if (articleId === "why-the-grocery-bill-lags" && sectionId === "path") return <FoodChain />;
  if (articleId === "where-wheat-comes-from" && sectionId === "maps") return <WheatMaps />;
  if (articleId === "where-wheat-comes-from" && sectionId === "exporters") return <WheatExporterTable />;
  if (articleId === "where-wheat-comes-from" && sectionId === "harvest") return <WheatHarvest />;
  if (articleId === "where-wheat-comes-from" && sectionId === "black-sea") return <WheatTimeline />;
  return null;
}
