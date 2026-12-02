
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

type UnknownRecord = Record<string, unknown>;

export type NotionRichTextItem = {
  plain_text?: string;
  href?: string | null;
  annotations?: {
    code?: boolean;
    bold?: boolean;
    italic?: boolean;
    strikethrough?: boolean;
    underline?: boolean;
  };
};

type NotionPage = {
  id: string;
  url?: string;
  cover?: unknown;
  properties: Record<string, unknown>;
};

export type NotionBlock = {
  id: string;
  type: string;
  has_children?: boolean;
  [key: string]: unknown;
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
  cover: string;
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

function isRecord(value: unknown): value is UnknownRecord {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getString(
  record: UnknownRecord,
  key: string,
): string {
  const value = record[key];
  return typeof value === "string" ? value : "";
}

function getRichTextItems(value: unknown): NotionRichTextItem[] {
  if (!Array.isArray(value)) return [];

  return value.filter(
    (item): item is NotionRichTextItem =>
      isRecord(item) &&
      (typeof item.plain_text === "string" ||
        item.plain_text === undefined),
  );
}

/**
 * 获取 Notion 文件或外部图片地址。
 * 同时支持：
 * - Notion 托管文件：file
 * - 外部图片：external
 */
function getNotionFileUrl(value: unknown): string {
  if (!isRecord(value)) return "";

  for (const type of ["external", "file"]) {
    const source = value[type];

    if (isRecord(source)) {
      const url = getString(source, "url");

      if (url) return url;
    }
  }

  return "";
}

/**
 * 获取 Notion 页面封面地址。
 */
function getPageCoverUrl(cover: unknown): string {
  return getNotionFileUrl(cover);
}

/**
 * 获取 Notion 正文图片地址。
 */
export function getNotionBlockImageUrl(
  block: NotionBlock,
): string {
  if (block.type !== "image") return "";

  return getNotionFileUrl(block.image);
}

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

function getRichText(property: unknown): string {
  if (!isRecord(property)) return "";

  const items = getRichTextItems(
    property.rich_text ?? property.title,
  );

  return items
    .map((item) => item.plain_text ?? "")
    .join("");
}

function getTitle(
  properties: Record<string, unknown>,
  name = "Name",
): string {
  return getRichText(properties[name]);
}

function getText(
  properties: Record<string, unknown>,
  name: string,
): string {
  return getRichText(properties[name]);
}

function getSelect(
  properties: Record<string, unknown>,
  name: string,
): string {
  const property = properties[name];

  if (!isRecord(property) || !isRecord(property.select)) {
    return "";
  }

  return getString(property.select, "name");
}

function getDate(
  properties: Record<string, unknown>,
  name: string,
): string {
  const property = properties[name];

  if (!isRecord(property) || !isRecord(property.date)) {
    return "";
  }

  return getString(property.date, "start");
}

function getUrl(
  properties: Record<string, unknown>,
  name: string,
): string {
  const property = properties[name];

  return isRecord(property)
    ? getString(property, "url")
    : "";
}

function getCheckbox(
  properties: Record<string, unknown>,
  name: string,
): boolean {
  const property = properties[name];

  if (!isRecord(property)) return false;

  return property.checkbox === true;
}

function getMultiSelect(
  properties: Record<string, unknown>,
  name: string,
): string[] {
  const property = properties[name];

  if (!isRecord(property) || !Array.isArray(property.multi_select)) {
    return [];
  }

  return property.multi_select.flatMap((item: unknown) => {
    if (!isRecord(item)) return [];

    const itemName = getString(item, "name");
    return itemName ? [itemName] : [];
  });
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
    cover: getPageCoverUrl(page.cover),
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

  if (!isRecord(content)) return "";

  const richText = getRichTextItems(
    content.rich_text ?? content.title,
  );

  return richText
    .map((item) => item.plain_text ?? "")
    .join("");
}
