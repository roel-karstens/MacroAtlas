import Link from "next/link";
import { ChoroplethMap } from "@/components/choropleth-map";
import { Container } from "@/components/editorial";
import { articlesForTopic, readingMinutes } from "@/lib/content/articles";
import { pageMetadata } from "@/lib/content/seo";
import { themesInOrder } from "@/lib/content/registry";
import { topics } from "@/lib/content/topics";
import { countrySum, sliceRows } from "@/lib/data/crop-atlas";
import { wheatTradeFacts } from "@/lib/data/wheat-story";
import { formatNumber } from "@/lib/format";

export const metadata = pageMetadata({
  description:
    "Dated articles on oil, wheat, computing and bond yields. Charts and calculators sit inside the articles. Not investment advice.",
  path: "/",
});

export default function HomePage() {
  const facts = wheatTradeFacts();
  const russia = facts.exporters[0];
  const ukraine = facts.exporters.find((row) => row.iso3 === "UKR")!;
  const rows = sliceRows("wheat", "export-quantity", 2024);

  return (
    <Container className="py-14 md:py-20">
      <header className="max-w-[70ch]">
        <p className="text-sm text-[#3f4651]">Macro Atlas</p>
        <h1 className="mt-4 font-display text-[3.2rem] leading-[0.92] font-semibold tracking-[-0.03em] md:text-7xl">
          Dated research on the physical economy.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-[#3f4651]">
          Four themes: energy, digital infrastructure, food and agriculture, and rates. Each one is a small set of articles. The charts, maps and calculators live inside those articles, next to the claim they support. Snapshots, not a live feed, and not investment advice.
        </p>
      </header>
      <div className="mt-16 space-y-16">
        {themesInOrder(topics).map((topic) => (
          <section key={topic.id} className="border-t border-[#e4e6ea] pt-8">
            <h2 className="font-display text-4xl leading-none font-semibold md:text-5xl">
              <Link href={`/topics/${topic.id}`} className="underline-offset-4 hover:underline">
                {topic.title}
              </Link>
            </h2>
            <p className="mt-4 max-w-[70ch] leading-relaxed text-[#3f4651]">{topic.intro[0]}</p>
            <ul className="mt-8 max-w-[70ch] space-y-8">
              {articlesForTopic(topic.id).map((article) => (
                <li key={article.id}>
                  <h3 className="text-2xl font-medium leading-snug">
                    <Link href={`/topics/${topic.id}/${article.slug}`} className="underline-offset-4 hover:underline">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 leading-relaxed">{article.deck}</p>
                  <p className="mt-2 text-sm text-[#3f4651]">{readingMinutes(article)} min read</p>
                  {article.slug === "where-wheat-comes-from" ? (
                    <figure className="mt-5 border border-[#e4e6ea] bg-white p-3">
                      <ChoroplethMap
                        rows={rows}
                        total={countrySum(rows)}
                        outlineIsos={["RUS", "UKR"]}
                        label="Share of reported wheat export tonnes in 2024. Equirectangular Natural Earth map."
                      />
                      <figcaption className="mt-3 text-xs leading-relaxed text-[#3f4651]">
                        Six countries reported {formatNumber(facts.top6Share2024, 1)}% of reported wheat export tonnes in 2024. Russia’s share moved from {formatNumber(russia.share2021, 1)}% in 2021 to {formatNumber(russia.share2024, 1)}%. Ukraine’s moved from {formatNumber(ukraine.share2021, 1)}% to {formatNumber(ukraine.share2024, 1)}%. Source: FAOSTAT Trade, export quantity, 2024, share of reported exports. CC BY 4.0. Ukraine’s 2021 and 2024 figures are not a like-for-like territory. Retrieved 7 November 2026. The full reading is the article.
                      </figcaption>
                    </figure>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Container>
  );
}
