
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;

import {
  getNotionBlockImageUrl,
  getPublishedArticleById,
  type NotionBlock,
  type NotionRichTextItem,
} from "@/app/lib/notion";

const supportedLocales = ["zh-CN", "en", "ja"] as const;

type Locale = (typeof supportedLocales)[number];

type ArticleRouteProps = {
  params: Promise<{
    locale: string;
    id: string;
  }>;
};

const copy = {
  "zh-CN": {
    back: "返回社团文章",
    author: "作者",
    published: "发布日期",
    notFound: "文章不存在或尚未发布。",
    imageAlt: "文章插图",
  },
  en: {
    back: "Back to club articles",
    author: "Author",
    published: "Published",
    notFound: "This article does not exist or has not been published.",
    imageAlt: "Article illustration",
  },
  ja: {
    back: "クラブの記事一覧に戻る",
    author: "作者",
    published: "公開日",
    notFound: "記事が存在しないか、まだ公開されていません。",
    imageAlt: "記事の画像",
  },
} as const;

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getRichText(block: NotionBlock): NotionRichTextItem[] {
  const content = block[block.type];

  if (!isRecord(content)) return [];

  const richText = content.rich_text ?? content.title;

  if (!Array.isArray(richText)) return [];

  return richText.filter(
    (item): item is NotionRichTextItem =>
      isRecord(item) &&
      (typeof item.plain_text === "string" ||
        item.plain_text === undefined),
  );
}

function RichText({
  items,
}: {
  items: NotionRichTextItem[];
}) {
  return (
    <>
      {items.map((item, index) => {
        let content: ReactNode = item.plain_text ?? "";

        if (item.annotations?.code) {
          content = (
            <code className="rounded bg-surface-container px-1.5 py-0.5 font-mono text-sm">
              {content}
            </code>
          );
        }

        if (item.annotations?.bold) {
          content = <strong>{content}</strong>;
        }

        if (item.annotations?.italic) {
          content = <em>{content}</em>;
        }

        if (item.annotations?.strikethrough) {
          content = <s>{content}</s>;
        }

        if (item.annotations?.underline) {
          content = <u>{content}</u>;
        }

        if (item.href) {
          content = (
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="text-primary underline underline-offset-4"
            >
              {content}
            </a>
          );
        }

        return <span key={index}>{content}</span>;
      })}
    </>
  );
}

function ArticleBlock({ block }: { block: NotionBlock }) {
  const items = getRichText(block);

  switch (block.type) {
    case "paragraph":
      return (
        <p className="my-5 text-base leading-8 text-on-surface">
          <RichText items={items} />
        </p>
      );

    case "heading_1":
      return (
        <h2 className="mb-5 mt-12 text-3xl font-semibold tracking-tight">
          <RichText items={items} />
        </h2>
      );

    case "heading_2":
      return (
        <h3 className="mb-4 mt-10 text-2xl font-semibold tracking-tight">
          <RichText items={items} />
        </h3>
      );

    case "heading_3":
      return (
        <h4 className="mb-3 mt-8 text-xl font-semibold">
          <RichText items={items} />
        </h4>
      );

    case "bulleted_list_item":
      return (
        <li className="ml-6 list-disc py-1.5 text-base leading-8">
          <RichText items={items} />
        </li>
      );

    case "numbered_list_item":
      return (
        <li className="ml-6 list-decimal py-1.5 text-base leading-8">
          <RichText items={items} />
        </li>
      );

    case "quote":
      return (
        <blockquote className="my-6 border-l-2 border-primary pl-5 text-lg leading-8 text-on-surface-variant">
          <RichText items={items} />
        </blockquote>
      );

    case "callout":
      return (
        <aside className="my-6 border-l-2 border-outline-variant pl-5 text-sm leading-7 text-on-surface-variant">
          <RichText items={items} />
        </aside>
      );

    case "code":
      return (
        <pre className="my-6 overflow-x-auto rounded-xl bg-surface-container p-5 text-sm leading-7">
          <code>
            <RichText items={items} />
          </code>
        </pre>
      );

    case "image": {
      const content = block.image;

      if (!isRecord(content)) return null;

      const imageUrl = getNotionBlockImageUrl(block);

      if (!imageUrl) return null;

      const caption = Array.isArray(content.caption)
        ? content.caption
            .filter(isRecord)
            .map((item) =>
              typeof item.plain_text === "string"
                ? item.plain_text
                : "",
            )
            .join("")
        : "";

      return (
        <figure className="my-8">
          <Image
            src={imageUrl}
            alt={caption || "Article illustration"}
            width={1600}
            height={1000}
            unoptimized
            className="h-auto w-full rounded-xl object-contain"
          />

          {caption && (
            <figcaption className="mt-3 text-center text-sm leading-6 text-on-surface-variant">
              {caption}
            </figcaption>
          )}
        </figure>
      );
    }

    case "divider":
      return <hr className="my-8 border-outline-variant" />;

    default:
      return null;
  }
}

function formatDate(date: string, locale: Locale): string {
  if (!date) return "";

  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return date;

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(parsed);
}

export default async function ArticleDetailPage({
  params,
}: ArticleRouteProps) {
  const { locale, id } = await params;

  if (!supportedLocales.includes(locale as Locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const t = copy[currentLocale];

  let result: Awaited<ReturnType<typeof getPublishedArticleById>>;

  try {
    result = await getPublishedArticleById(id);
  } catch (error) {
    console.error("Failed to load Notion article:", error);
    notFound();
  }

  if (!result) {
    notFound();
  }

  const { article, blocks } = result;

  return (
    <main className="min-h-screen bg-surface text-on-surface">
      <article className="mx-auto w-full max-w-4xl px-5 pb-24 pt-12 sm:px-8 lg:px-12">
        <Link
          href={`/${currentLocale}/club`}
          className="md3-state-layer md3-button inline-flex min-h-10 items-center gap-2 border border-outline-variant px-4 text-sm font-medium text-on-surface-variant"
        >
          <span aria-hidden="true">←</span>
          {t.back}
        </Link>

        <header className="mb-12 mt-12 border-b border-outline-variant pb-10">
          {article.category && (
            <span className="md3-label mb-5 inline-flex rounded-full bg-secondary-container px-3 py-1 text-on-secondary-container">
              {article.category}
            </span>
          )}

          <h1 className="md3-headline font-semibold text-on-surface sm:text-5xl">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mt-6 text-lg leading-8 text-on-surface-variant">
              {article.excerpt}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-on-surface-variant">
            {article.author && (
              <span>
                {t.author}: {article.author}
              </span>
            )}

            {article.publishDate && (
              <span>
                {t.published}: {formatDate(article.publishDate, currentLocale)}
              </span>
            )}
          </div>
        </header>

        <div className="article-content">
          {blocks.map((block) => (
            <ArticleBlock key={block.id} block={block} />
          ))}
        </div>

        <footer className="mt-16 border-t border-outline-variant pt-8">
          <Link
            href={`/${currentLocale}/club`}
            className="md3-state-layer md3-button inline-flex min-h-10 items-center gap-2 bg-secondary-container px-5 text-sm font-semibold text-on-secondary-container"
          >
            ← {t.back}
          </Link>
        </footer>
      </article>
    </main>
  );
}
