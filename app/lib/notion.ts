import "server-only";

const NOTION_API_BASE = "https://api.notion.com/v1";
const NOTION_VERSION = "2025-09-03";

const NOTION_API_KEY = process.env.NOTION_API_KEY;

const ARTICLES_DATA_SOURCE_ID =
  process.env.NOTION_ARTICLES_DATA_SOURCE_ID;

const MUSIC_DATA_SOURCE_ID =
  process.env.NOTION_MUSIC_DATA_SOURCE_ID;

const ACTIVITIES_DATA_SOURCE_ID =
  process.env.NOTION_ACTIVITIES_DATA_SOURCE_ID;

const CLUB_PAGE_ID = process.env.NOTION_CLUB_PAGE_ID;

type NotionPage = {
  id: string;
  url?: string;
  properties: Record<string, any>;
};

export type NotionBlock = {
  id: string;
  type: string;
  has_children?: boolean;
  [key: string]: any;
};

type NotionQueryResponse = {
  results: NotionPage[];
  has_more: boolean;
  next_cursor: string | null;
};

type NotionBlocksResponse = {
  results: NotionBlock[];
  has_more: boolean;
  next_cursor: string | null;
};

export type ClubArticle = {
  id: string;
  title: string;
  author: string;
  category: string;
  publishDate: string;
  excerpt: string;
  languages: string[];
  featured: boolean;
  url: string;
};

export type ClubMusicWork = {
  id: string;
  title: string;
  workType: string;
  vocal: string;
  originalArtist: string;
  producers: string;
  releaseDate: string;
  description: string;
  listenUrl: string;
  originalWorkUrl: string;
  featured: boolean;
  url: string;
};

export type ClubActivity = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  summary: string;
  registrationUrl: string;
  featured: boolean;
  url: string;
};

function requireEnvironment(
  value: string | undefined,
  name: string,
): string {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

async function notionFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = requireEnvironment(
    NOTION_API_KEY,
    "NOTION_API_KEY",
  );

  const response = await fetch(`${NOTION_API_BASE}${path}`, {
    ...options,
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();

    throw new Error(
      `Notion API error (${response.status}): ${errorText}`,
    );
  }

  return response.json() as Promise<T>;
}

async function queryPublishedDataSource(
  dataSourceId: string,
): Promise<NotionPage[]> {
  const pages: NotionPage[] = [];
  let nextCursor: string | null = null;

  while (true) {
    const body: Record<string, unknown> = {
      filter: {
        property: "Status",
        select: {
          equals: "Published",
        },
      },
      page_size: 100,
    };

    if (nextCursor) {
      body.start_cursor = nextCursor;
    }

    const result = await notionFetch<NotionQueryResponse>(
      `/data_sources/${dataSourceId}/query`,
      {
        method: "POST",
        body: JSON.stringify(body),
      },
    );

    pages.push(...result.results);

    if (!result.has_more || !result.next_cursor) {
      break;
    }

    nextCursor = result.next_cursor;
  }

  return pages;
}

async function getAllBlockChildren(
  blockId: string,
): Promise<NotionBlock[]> {
  const blocks: NotionBlock[] = [];
  let nextCursor: string | null = null;

  while (true) {
    const params = new URLSearchParams({
      page_size: "100",
    });

    if (nextCursor) {
      params.set("start_cursor", nextCursor);
    }

    const result = await notionFetch<NotionBlocksResponse>(
      `/blocks/${blockId}/children?${params.toString()}`,
    );

    blocks.push(...result.results);

    if (!result.has_more || !result.next_cursor) {
      break;
    }

    nextCursor = result.next_cursor;
  }

  return blocks;
}

function getRichText(
  property: any,
): string {
  if (!property) return "";

  const items = property.rich_text ?? property.title ?? [];

  if (!Array.isArray(items)) return "";

  return items
    .map((item: any) => item.plain_text ?? "")
    .join("");
}

function getTitle(
  properties: Record<string, any>,
  name = "Name",
): string {
  return getRichText(properties[name]);
}

function getText(
  properties: Record<string, any>,
  name: string,
): string {
  return getRichText(properties[name]);
}

function getSelect(
  properties: Record<string, any>,
  name: string,
): string {
  return properties[name]?.select?.name ?? "";
}

function getDate(
  properties: Record<string, any>,
  name: string,
): string {
  return properties[name]?.date?.start ?? "";
}

function getUrl(
  properties: Record<string, any>,
  name: string,
): string {
  return properties[name]?.url ?? "";
}

function getCheckbox(
  properties: Record<string, any>,
  name: string,
): boolean {
  return properties[name]?.checkbox ?? false;
}

function getMultiSelect(
  properties: Record<string, any>,
  name: string,
): string[] {
  const values = properties[name]?.multi_select;

  if (!Array.isArray(values)) return [];

  return values.map((item: any) => item.name);
}

function mapArticle(page: NotionPage): ClubArticle {
  const properties = page.properties;

  return {
    id: page.id,
    title: getTitle(properties),
    author: getText(properties, "Author"),
    category: getSelect(properties, "Category"),
    publishDate: getDate(properties, "Publish Date"),
    excerpt: getText(properties, "Excerpt"),
    languages: getMultiSelect(properties, "Language"),
    featured: getCheckbox(properties, "Featured"),
    url: page.url ?? "",
  };
}

function mapMusicWork(page: NotionPage): ClubMusicWork {
  const properties = page.properties;

  return {
    id: page.id,
    title: getTitle(properties),
    workType: getSelect(properties, "Work Type"),
    vocal: getText(properties, "Vocal / Voice"),
    originalArtist: getText(properties, "Original Artist"),
    producers: getText(properties, "Producer(s)"),
    releaseDate: getDate(properties, "Release Date"),
    description: getText(properties, "Description"),
    listenUrl: getUrl(properties, "Listen URL"),
    originalWorkUrl: getUrl(properties, "Original Work URL"),
    featured: getCheckbox(properties, "Featured"),
    url: page.url ?? "",
  };
}

function mapActivity(page: NotionPage): ClubActivity {
  const properties = page.properties;

  return {
    id: page.id,
    title: getTitle(properties),
    date: getDate(properties, "Date"),
    time: getText(properties, "Time"),
    location: getText(properties, "Location"),
    summary: getText(properties, "Summary"),
    registrationUrl: getUrl(properties, "Registration URL"),
    featured: getCheckbox(properties, "Featured"),
    url: page.url ?? "",
  };
}

export async function getPublishedArticles(): Promise<ClubArticle[]> {
  const dataSourceId = requireEnvironment(
    ARTICLES_DATA_SOURCE_ID,
    "NOTION_ARTICLES_DATA_SOURCE_ID",
  );

  const pages = await queryPublishedDataSource(dataSourceId);

  return pages
    .map(mapArticle)
    .sort((a, b) => b.publishDate.localeCompare(a.publishDate));
}

export async function getPublishedMusicWorks(): Promise<ClubMusicWork[]> {
  const dataSourceId = requireEnvironment(
    MUSIC_DATA_SOURCE_ID,
    "NOTION_MUSIC_DATA_SOURCE_ID",
  );

  const pages = await queryPublishedDataSource(dataSourceId);

  return pages
    .map(mapMusicWork)
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
}

export async function getPublishedActivities(): Promise<ClubActivity[]> {
  const dataSourceId = requireEnvironment(
    ACTIVITIES_DATA_SOURCE_ID,
    "NOTION_ACTIVITIES_DATA_SOURCE_ID",
  );

  const pages = await queryPublishedDataSource(dataSourceId);

  return pages
    .map(mapActivity)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function getClubPageBlocks(): Promise<NotionBlock[]> {
  const pageId = requireEnvironment(
    CLUB_PAGE_ID,
    "NOTION_CLUB_PAGE_ID",
  );

  return getAllBlockChildren(pageId);
}

export async function getPublishedArticleById(
  articleId: string,
): Promise<{
  article: ClubArticle;
  blocks: NotionBlock[];
} | null> {
  const page = await notionFetch<NotionPage>(
    `/pages/${articleId}`,
  );

  if (getSelect(page.properties, "Status") !== "Published") {
    return null;
  }

  return {
    article: mapArticle(page),
    blocks: await getAllBlockChildren(articleId),
  };
}

export function getNotionBlockText(block: NotionBlock): string {
  const content = block[block.type];

  if (!content) return "";

  const richText = content.rich_text ?? content.title;

  if (!Array.isArray(richText)) return "";

  return richText
    .map((item: any) => item.plain_text ?? "")
    .join("");
}