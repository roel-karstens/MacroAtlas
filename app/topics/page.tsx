import Link from "next/link";
import { Container, PageIntro } from "@/components/editorial";
import { articlesForTopic, readingMinutes } from "@/lib/content/articles";
import { pageMetadata } from "@/lib/content/seo";
import { themesInOrder } from "@/lib/content/registry";
import { topics } from "@/lib/content/topics";

export const metadata = pageMetadata({
  title: "Themes",
  description: "Energy, digital infrastructure, food and agriculture, and rates. Each theme is a short list of articles.",
  path: "/topics",
});

export default function TopicsPage() {
  return (
    <Container className="py-12">
      <PageIntro
        kicker="Themes"
        title="Four themes."
        deck="Energy, digital infrastructure, food and agriculture, and rates. Materials and currencies are not themes in this edition."
      />
      <div className="mt-12 space-y-12">
        {themesInOrder(topics).map((topic) => (
          <section key={topic.id} className="max-w-[70ch] border-t border-[#e4e6ea] pt-8">
            <h2 className="font-display text-4xl leading-none font-semibold">
              <Link href={`/topics/${topic.id}`} className="underline-offset-4 hover:underline">
                {topic.title}
              </Link>
            </h2>
            <p className="mt-4 leading-relaxed text-[#3f4651]">{topic.intro[0]}</p>
            <ul className="mt-6 space-y-5">
              {articlesForTopic(topic.id).map((article) => (
                <li key={article.id}>
                  <Link href={`/topics/${topic.id}/${article.slug}`} className="text-lg underline underline-offset-4">
                    {article.title}
                  </Link>
                  <p className="mt-1 leading-relaxed">{article.deck}</p>
                  <p className="mt-1 text-sm text-[#3f4651]">{readingMinutes(article)} min read</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Container>
  );
}
