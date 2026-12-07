import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Headphones,
  MapPin,
  Sparkles,
} from "lucide-react";

import type {
  ClubActivity,
  ClubArticle,
  ClubMusicWork,
  NotionBlock,
} from "@/app/lib/notion";

type Locale = "zh-CN" | "en" | "ja";

type ClubPageProps = {
  locale: Locale;
  clubBlocks: NotionBlock[];
  articles: ClubArticle[];
  musicWorks: ClubMusicWork[];
  activities: ClubActivity[];
};

const copy = {
  "zh-CN": {
    eyebrow: "GCGS VOCALOID CLUB",
    title: "让声音成为创作的起点。",
    description:
      "这里是 GCGS Vocaloid Club 的社团内容中心。我们记录社团动态、成员文章，以及与 Vocaloid 音乐有关的创作与探索。",
    about: "关于社团",
    schedule: "固定活动",
    scheduleValue: "每周三 · 16:30–17:10",
    location: "活动地点",
    locationValue: "美高楼 M507",
    articles: "社团文章",
    articlesDescription: "来自成员的文章、专题研究与音乐文化分享。",
    music: "音乐作品",
    musicDescription: "翻调、原创歌曲、编曲与其他声音创作。",
    activities: "活动安排",
    activitiesDescription: "工作坊、分享会、展示与社团特别企划。",
    readArticle: "阅读文章",
    listen: "试听作品",
    original: "原作者",
    producer: "制作成员",
    author: "作者",
    noArticles: "暂时还没有已发布的文章。",
    noMusic: "暂时还没有已发布的音乐作品。",
    noActivities: "暂时还没有已发布的活动。",
    untitled: "未命名作品",
    learnMore: "了解更多",
    join: "加入我们",
    comingSoon: "更多社团资料即将更新。",
    eventLocation: "地点",
    eventTime: "时间",
    datePending: "日期待定",
  },
  en: {
    eyebrow: "GCGS VOCALOID CLUB",
    title: "Where sound becomes the beginning of creation.",
    description:
      "The home of GCGS Vocaloid Club's activities, member writing, and musical creations inspired by Vocaloid.",
    about: "About the Club",
    schedule: "Regular Meeting",
    scheduleValue: "Every Wednesday · 16:30–17:10",
    location: "Meeting Location",
    locationValue: "M507, Senior High School Building",
    articles: "Club Articles",
    articlesDescription:
      "Member writing, research, and perspectives on music culture.",
    music: "Music Works",
    musicDescription:
      "Covers, tuning, original songs, arrangements, and more.",
    activities: "Activities",
    activitiesDescription:
      "Workshops, sharing sessions, showcases, and club events.",
    readArticle: "Read article",
    listen: "Listen",
    original: "Original artist",
    producer: "Producer",
    author: "Author",
    noArticles: "No published articles yet.",
    noMusic: "No published music works yet.",
    noActivities: "No published activities yet.",
    untitled: "Untitled work",
    learnMore: "Learn more",
    join: "Join us",
    comingSoon: "More club information will be added soon.",
    eventLocation: "Location",
    eventTime: "Time",
    datePending: "Date to be announced",
  },
  ja: {
    eyebrow: "GCGS VOCALOID CLUB",
    title: "音から、創作のはじまりへ。",
    description:
      "GCGS Vocaloid Club の活動、メンバーの記事、そして Vocaloid に関する音楽作品を紹介するページです。",
    about: "クラブについて",
    schedule: "定例活動",
    scheduleValue: "毎週水曜日 · 16:30–17:10",
    location: "活動場所",
    locationValue: "高校棟 M507",
    articles: "クラブの記事",
    articlesDescription:
      "メンバーによる記事、研究、音楽文化についての紹介。",
    music: "音楽作品",
    musicDescription:
      "カバー、調声、オリジナル曲、アレンジなど。",
    activities: "活動予定",
    activitiesDescription:
      "ワークショップ、交流会、発表会、特別企画。",
    readArticle: "記事を読む",
    listen: "試聴する",
    original: "原曲作者",
    producer: "制作メンバー",
    author: "作者",
    noArticles: "公開済みの記事はまだありません。",
    noMusic: "公開済みの音楽作品はまだありません。",
    noActivities: "公開済みの活動はまだありません。",
    untitled: "無題の作品",
    learnMore: "詳しく見る",
    join: "参加する",
    comingSoon: "クラブの情報は順次更新します。",
    eventLocation: "場所",
    eventTime: "時間",
    datePending: "日程未定",
  },
} as const;

function getBlockText(block: NotionBlock): string {
  const content = block[block.type];

  if (
    typeof content !== "object" ||
    content === null ||
    Array.isArray(content)
  ) {
    return "";
  }

  const record = content as Record<string, unknown>;
  const richText = record.rich_text ?? record.title;

  if (!Array.isArray(richText)) return "";

  return richText
    .map((item: unknown) => {
      if (
        typeof item !== "object" ||
        item === null ||
        Array.isArray(item)
      ) {
        return "";
      }

      const plainText = (item as Record<string, unknown>).plain_text;

      return typeof plainText === "string" ? plainText : "";
    })
    .join("");
}

function getClubIntroduction(blocks: NotionBlock[]): string {
  const paragraphs = blocks
    .filter((block) => block.type === "paragraph")
    .map(getBlockText)
    .filter(Boolean);

  return (
    paragraphs.find(
      (text) =>
        !text.includes("固定活动日期") &&
        !text.includes("活动教室") &&
        !text.includes("指导老师") &&
        !text.includes("联系方式") &&
        !text.includes("招新说明"),
    ) ?? ""
  );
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

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8 border-b border-outline-variant pb-5">
      <h2 className="md3-headline font-semibold text-on-surface">{title}</h2>
      <p className="md3-body mt-2 text-on-surface-variant">{description}</p>
    </div>
  );
}

export default function ClubPage({
  locale,
  clubBlocks,
  articles,
  musicWorks,
  activities,
}: ClubPageProps) {
  const t = copy[locale];
  const introduction = getClubIntroduction(clubBlocks);

  return (
    <main className="min-h-screen bg-surface text-on-surface">
      <div className="mx-auto w-full max-w-6xl px-5 pb-24 pt-12 sm:px-8 lg:px-12">
        {/* Open Hero */}
        <header className="max-w-4xl pb-16 pt-8 sm:pb-20">
          <p className="mb-6 text-xs font-semibold tracking-[0.22em] text-primary">
            {t.eyebrow}
          </p>

          <h1 className="md3-display max-w-4xl font-semibold text-on-surface">
            {t.title}
          </h1>

          <p className="md3-body mt-7 text-on-surface-variant sm:text-lg">
            {t.description}
          </p>
        </header>

        {/* Club Quick Info (Open Grid) */}
        <section className="border-y border-outline-variant py-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-2 text-on-surface-variant">
                <CalendarDays size={16} aria-hidden="true" />
                <p className="md3-label">{t.schedule}</p>
              </div>
              <p className="md3-title mt-2 text-on-surface">
                {t.scheduleValue}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-on-surface-variant">
                <MapPin size={16} aria-hidden="true" />
                <p className="md3-label">{t.location}</p>
              </div>
              <p className="md3-title mt-2 text-on-surface">
                {t.locationValue}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-on-surface-variant">
                <Sparkles size={16} aria-hidden="true" />
                <p className="md3-label">{t.about}</p>
              </div>
              <p className="mt-2 text-sm leading-7 text-on-surface-variant">
                {introduction || t.comingSoon}
              </p>
            </div>
          </div>
        </section>

        {/* Articles */}
        <section className="pt-16">
          <SectionHeading
            title={t.articles}
            description={t.articlesDescription}
          />

          {articles.length > 0 ? (
            <div className="divide-y divide-outline-variant">
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                >
                  {article.cover && (
                    <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-2xl bg-surface-container sm:w-48">
                      <Image
                        src={article.cover}
                        alt={article.title || "Article cover"}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, 192px"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {article.category && (
                        <span className="md3-label rounded-full bg-secondary-container px-3 py-1 text-on-secondary-container">
                          {article.category}
                        </span>
                      )}

                      {article.publishDate && (
                        <span className="text-xs text-on-surface-variant">
                          {formatDate(article.publishDate, locale)}
                        </span>
                      )}
                    </div>

                    <h3 className="md3-title mt-3 text-on-surface">
                      {article.title || t.untitled}
                    </h3>

                    {article.excerpt && (
                      <p className="mt-2 max-w-2xl text-sm leading-7 text-on-surface-variant">
                        {article.excerpt}
                      </p>
                    )}

                    {article.author && (
                      <p className="mt-3 text-xs text-on-surface-variant">
                        {t.author}: {article.author}
                      </p>
                    )}
                  </div>

                  <Link
                    href={`/${locale}/club/articles/${article.id}`}
                    className="md3-state-layer md3-button inline-flex min-h-10 shrink-0 items-center justify-center gap-2 bg-secondary-container px-5 text-sm font-semibold text-on-secondary-container"
                  >
                    {t.readArticle}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="py-8 text-sm text-on-surface-variant">
              {t.noArticles}
            </p>
          )}
        </section>

        {/* Music Works */}
        <section className="pt-16">
          <SectionHeading
            title={t.music}
            description={t.musicDescription}
          />

          {musicWorks.length > 0 ? (
            <div className="divide-y divide-outline-variant">
              {musicWorks.map((work) => (
                <article key={work.id} className="py-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {work.workType && (
                          <span className="md3-label rounded-full bg-tertiary-container px-3 py-1 text-on-tertiary-container">
                            {work.workType}
                          </span>
                        )}
                        {work.releaseDate && (
                          <span className="text-xs text-on-surface-variant">
                            {formatDate(work.releaseDate, locale)}
                          </span>
                        )}
                      </div>

                      <h3 className="md3-title mt-2.5 text-on-surface">
                        {work.title || t.untitled}
                      </h3>

                      {work.vocal && (
                        <p className="mt-1.5 text-sm font-medium text-primary">
                          {work.vocal}
                        </p>
                      )}
                    </div>

                    {work.listenUrl && (
                      <a
                        href={work.listenUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="md3-state-layer md3-button inline-flex min-h-10 shrink-0 items-center justify-center gap-2 bg-secondary-container px-5 text-sm font-semibold text-on-secondary-container"
                      >
                        <Headphones size={16} aria-hidden="true" />
                        {t.listen}
                      </a>
                    )}
                  </div>

                  {work.description && (
                    <p className="mt-4 text-sm leading-7 text-on-surface-variant">
                      {work.description}
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-on-surface-variant">
                    {work.originalArtist && (
                      <span>
                        {t.original}: {work.originalArtist}
                      </span>
                    )}

                    {work.producers && (
                      <span>
                        {t.producer}: {work.producers}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="py-8 text-sm text-on-surface-variant">
              {t.noMusic}
            </p>
          )}
        </section>

        {/* Activities */}
        <section className="pt-16">
          <SectionHeading
            title={t.activities}
            description={t.activitiesDescription}
          />

          {activities.length > 0 ? (
            <div className="divide-y divide-outline-variant">
              {activities.map((activity) => (
                <article
                  key={activity.id}
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <span className="md3-label inline-flex rounded-full bg-surface-container-high px-3 py-1 text-on-surface-variant">
                      {activity.date
                        ? formatDate(activity.date, locale)
                        : t.datePending}
                    </span>

                    <h3 className="md3-title mt-2.5 text-on-surface">
                      {activity.title}
                    </h3>

                    {activity.summary && (
                      <p className="mt-2 max-w-2xl text-sm leading-7 text-on-surface-variant">
                        {activity.summary}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-on-surface-variant">
                      {activity.time && (
                        <span>
                          {t.eventTime}: {activity.time}
                        </span>
                      )}

                      {activity.location && (
                        <span>
                          {t.eventLocation}: {activity.location}
                        </span>
                      )}
                    </div>
                  </div>

                  {activity.registrationUrl && (
                    <a
                      href={activity.registrationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="md3-state-layer md3-button inline-flex min-h-10 shrink-0 items-center justify-center gap-2 bg-primary px-5 text-sm font-semibold text-on-primary"
                    >
                      {t.join}
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <p className="py-8 text-sm text-on-surface-variant">
              {t.noActivities}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
