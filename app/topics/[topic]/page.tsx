import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DigitalHashForward } from "@/components/hash-forward";
import { Container, PageIntro, TextLink } from "@/components/editorial";
import { articlesForTopic } from "@/lib/content/articles";
import { readingMinutes } from "@/lib/content/articles";
import { pageMetadata } from "@/lib/content/seo";
import { topicById, topics } from "@/lib/content/topics";

export function generateStaticParams() {
  return topics.map((topic) => ({ topic: topic.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const { topic: id } = await params;
  const topic = topicById(id);
  return pageMetadata({
    title: topic?.title ?? "Theme",
    description: topic?.intro[0] ?? topic?.deck ?? "A Macro Atlas theme.",
    path: `/topics/${id}`,
  });
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic: id } = await params;
  const topic = topicById(id);
  if (!topic) notFound();
  const essays = articlesForTopic(topic.id);

  return (
    <Container className="py-12">
      {topic.id === "digital-infrastructure" ? <DigitalHashForward /> : null}
      <p className="text-sm text-[#3f4651]">
        <TextLink href="/topics">Themes</TextLink>
        <span> / {topic.title}</span>
      </p>
      <div className="mt-6 max-w-[70ch]">
        <PageIntro kicker="Theme" title={topic.title} deck={topic.intro[0]} />
        {topic.intro.slice(1).map((paragraph) => (
          <p key={paragraph} className="mt-4 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
      <ol className="mt-12 max-w-[70ch] space-y-8 border-t border-[#e4e6ea] pt-8">
        {essays.map((article, index) => (
          <li key={article.id}>
            <p className="text-sm text-[#3f4651]">{String(index + 1).padStart(2, "0")}</p>
            <h2 className="mt-2 text-2xl font-medium leading-snug">
              <Link href={`/topics/${topic.id}/${article.slug}`} className="underline-offset-4 hover:underline">
                {article.title}
              </Link>
            </h2>
            <p className="mt-2 leading-relaxed">{article.deck}</p>
            <p className="mt-2 text-sm text-[#3f4651]">
              {readingMinutes(article)} min read · Updated {article.updated}
            </p>
          </li>
        ))}
      </ol>
    </Container>
  );
}
