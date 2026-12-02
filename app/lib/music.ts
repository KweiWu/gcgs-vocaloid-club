
import type { Locale } from "./i18n";

export type MusicEngine =
  | "VOCALOID"
  | "Synthesizer V"
  | "ACE Studio"
  | "UTAU"
  | "CeVIO"
  | "Other";

export type MusicLanguage = "ja" | "zh" | "en" | "other";

export type MusicSource = {
  label: string;
  url: string;
};

export type MusicSong = {
  id: string;
  title: string;
  aliases: string[];
  creators: string[];
  vocals: string[];
  engines: MusicEngine[];
  language: MusicLanguage;
  releaseDate: string;
  cover?: string;
  description: Record<Locale, string>;
  tags: string[];
  moegirl?: MusicSource;
  bilibili?: MusicSource;
  official: MusicSource;
};

const moegirlGiga: MusicSource = {
  label: "萌娘百科 · Giga",
  url: "https://zh.moegirl.org.cn/Giga",
};

/**
 * 根据原始投稿地址尝试获取歌曲封面。
 * 如果投稿平台不支持自动提取，可以在歌曲数据中手动填写 cover。
 */
function getSongCover(url: string): string | undefined {
  const youtube = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
  );

  if (youtube) {
    return `https://i.ytimg.com/vi/${youtube[1]}/hqdefault.jpg`;
  }

  const niconico = url.match(/(?:watch\/)?(sm\d+)/);

  if (niconico) {
    const id = niconico[1].replace("sm", "");
    return `https://nicovideo.cdn.nimg.jp/thumbnails/${id}/${id}.L`;
  }

  return undefined;
}

function createSong(
  data: Omit<MusicSong, "description"> & {
    description?: Record<Locale, string>;
  },
): MusicSong {
  return {
    ...data,
    cover: data.cover ?? getSongCover(data.official.url),
    description: data.description ?? {
      "zh-CN": `${data.creators.join("、")} 创作的${data.engines.join(" / ")}原创歌曲，由 ${data.vocals.join("、")} 演唱。`,
      en: `An original ${data.engines.join(" / ")} song by ${data.creators.join(", ")}, featuring ${data.vocals.join(", ")}.`,
      ja: `${data.creators.join("、")}による${data.engines.join(" / ")}オリジナル楽曲です。${data.vocals.join("、")}が歌唱を担当しています。`,
    },
  };
}

function createGigaSong(
  id: string,
  title: string,
  aliases: string[],
  creators: string[],
  vocals: string[],
  releaseDate: string,
  officialUrl: string,
): MusicSong {
  return createSong({
    id,
    title,
    aliases,
    creators,
    vocals,
    engines: ["VOCALOID"],
    language: "ja",
    releaseDate,
    tags: ["Giga", "VOCALOID", "日语歌曲"],
    moegirl: moegirlGiga,
    official: {
      label: "Niconico 原始投稿",
      url: officialUrl,
    },
  });
}

export const musicSongs: MusicSong[] = [
  createSong({
    id: "freely-tomorrow",
    title: "FREELY TOMORROW",
    aliases: ["自由明天"],
    creators: ["Mitchie M", "ЯIRE"],
    vocals: ["初音未来", "Hatsune Miku"],
    engines: ["VOCALOID"],
    language: "ja",
    releaseDate: "2011-07-31",
    description: {
      "zh-CN":
        "Mitchie M 创作的初音未来代表作之一。作品以细腻自然的歌声调校和充满活力的电子流行编曲受到关注。",
      en:
        "A Hatsune Miku song by Mitchie M, known for its detailed vocal tuning and energetic electronic pop arrangement.",
      ja:
        "Mitchie Mによる初音ミクの楽曲です。自然で繊細な歌声の調声と、エネルギッシュなエレクトロポップの編曲で知られています。",
    },
    tags: ["经典作品", "电子流行", "殿堂曲"],
    moegirl: {
      label: "萌娘百科 · FREELY TOMORROW",
      url: "https://zh.moegirl.org.cn/FREELY_TOMORROW",
    },
    official: {
      label: "Mitchie M 原始投稿",
      url: "https://www.nicovideo.jp/watch/sm15172108",
    },
  }),

  createSong({
    id: "butcher-vanity",
    title: "BUTCHER VANITY",
    aliases: ["屠宰虚荣"],
    creators: ["Vane Lily", "Jamie Paige", "ricedeity"],
    vocals: ["奕夕", "Yi Xi"],
    engines: ["Synthesizer V"],
    language: "en",
    releaseDate: "2024-03-28",
    description: {
      "zh-CN":
        "由 Vane Lily、Jamie Paige 与 ricedeity 参与创作的英语 Synthesizer V 原创歌曲，使用奕夕（Yi Xi）声库演唱。作品融合了戏剧化表达与强烈的音乐风格。",
      en:
        "An English Synthesizer V original created by Vane Lily, Jamie Paige, and ricedeity, featuring Yi Xi. The song combines theatrical storytelling with an intense musical style.",
      ja:
        "Vane Lily、Jamie Paige、ricedeityによる英語のSynthesizer Vオリジナル楽曲です。奕夕（Yi Xi）の歌声を使用しています。",
    },
    tags: ["英语歌曲", "Synthesizer V", "原创歌曲"],
    moegirl: {
      label: "萌娘百科 · BUTCHER VANITY",
      url: "https://zh.moegirl.org.cn/BUTCHER_VANITY",
    },
    official: {
      label: "Vane Lily Official YouTube",
      url: "https://www.youtube.com/watch?v=vjBFftpQxxM",
    },
  }),

  createSong({
    id: "san-shi-wu-ying-shen",
    title: "三是无应神",
    aliases: ["概念神系列第三作"],
    creators: ["JUSF周存"],
    vocals: ["重音Teto", "洛天依", "言和", "乐正龙牙"],
    engines: ["Synthesizer V", "ACE Studio"],
    language: "zh",
    releaseDate: "2026-11-13",
    description: {
      "zh-CN":
        "JUSF周存创作的中文原创歌曲，由重音Teto、洛天依、言和与乐正龙牙演唱，是概念神系列的第三部作品。",
      en:
        "A Chinese original song by JUSF Zhou Cun, featuring Kasane Teto, Luo Tianyi, Yan He, and Yuezheng Longya. It is the third work in the Concept Deity series.",
      ja:
        "JUSF周存による中国語のオリジナル楽曲です。重音テト、洛天依、言和、楽正龍牙が歌唱し、「概念神」シリーズの第3作にあたります。",
    },
    tags: ["中文歌曲", "多人合唱", "系列作品"],
    moegirl: {
      label: "萌娘百科 · 三是无应神",
      url: "https://zh.moegirl.org.cn/三是无应神",
    },
    official: {
      label: "Bilibili 原始投稿",
      url: "https://www.bilibili.com/video/BV1DUWo6uEii/",
    },
    bilibili: {
      label: "Bilibili",
      url: "https://www.bilibili.com/video/BV1DUWo6uEii/",
    },
  }),

  // Giga 作品

  createGigaSong(
    "gigantic-otn",
    "ギガンティックO.T.N",
    ["Gigantic O.T.N", "Gigantic OTN"],
    ["Giga", "Reol"],
    ["镜音连", "Kagamine Len"],
    "2012-12-08",
    "https://www.nicovideo.jp/watch/sm19532707",
  ),

  createGigaSong(
    "ochama-senso",
    "おこちゃま戦争",
    ["孩子气的战争", "Okochama Sensou", "Kiddie War"],
    ["Giga", "Reol"],
    ["镜音铃", "镜音连", "Kagamine Rin", "Kagamine Len"],
    "2013-11-29",
    "https://www.nicovideo.jp/watch/sm22349544",
  ),

  createGigaSong(
    "luvatorrrrry",
    "LUVORATORRRRRY!",
    ["LUVORATORRRRRY"],
    ["Giga", "Reol"],
    ["GUMI", "镜音铃", "Megpoid", "Kagamine Rin"],
    "2014-02-22",
    "https://www.nicovideo.jp/watch/sm22942867",
  ),

  createGigaSong(
    "plus-danshi",
    "＋♂",
    ["Plus Danshi", "Plus Boy", "雄性魅力"],
    ["Giga", "Reol"],
    ["镜音连", "Kagamine Len"],
    "2014-03-20",
    "https://www.nicovideo.jp/watch/sm23134050",
  ),

  createGigaSong(
    "drop-pop-candy",
    "drop pop candy",
    [],
    ["Giga", "Reol"],
    ["镜音铃", "巡音流歌", "Kagamine Rin", "Megurine Luka"],
    "2014-07-18",
    "https://www.nicovideo.jp/watch/sm24029703",
  ),

  createGigaSong(
    "hibikase",
    "ヒビカセ",
    ["让其响彻", "Hibikase"],
    ["Giga", "Reol"],
    ["初音未来", "Hatsune Miku"],
    "2014-09-24",
    "https://www.nicovideo.jp/watch/sm24536934",
  ),

  createGigaSong(
    "rettou-joutou",
    "劣等上等",
    ["BRING IT ON", "劣等上等 feat. 镜音铃・连"],
    ["Giga", "Reol"],
    ["镜音铃", "镜音连", "Kagamine Rin", "Kagamine Len"],
    "2018-07-13",
    "https://www.nicovideo.jp/watch/sm33510542",
  ),

  createGigaSong(
    "gimme-gimme",
    "Gimme×Gimme",
    ["Gimme Gimme"],
    ["Giga", "q*Left"],
    ["初音未来", "镜音铃", "Hatsune Miku", "Kagamine Rin"],
    "2019-10-26",
    "https://www.youtube.com/watch?v=ERo-sPa1a5g",
  ),

  createGigaSong(
    "wah-wah-world",
    "ワーワーワールド",
    ["哇哇世界", "Wah Wah World"],
    ["Giga", "Mitchie M"],
    ["初音未来", "镜音铃", "Hatsune Miku", "Kagamine Rin"],
    "2020-08-05",
    "https://www.youtube.com/watch?v=okJ9Vk6owG8",
  ),

  createGigaSong(
    "getcha",
    "GETCHA!",
    [],
    ["Giga", "KIRA"],
    ["初音未来", "GUMI", "Hatsune Miku", "Megpoid"],
    "2020-09-04",
    "https://www.youtube.com/watch?v=KRVFPPYcJUc",
  ),

  createGigaSong(
    "ready-steady",
    "Ready Steady",
    [],
    ["Giga", "q*Left"],
    ["初音未来", "镜音铃", "镜音连"],
    "2020-09-30",
    "https://www.youtube.com/watch?v=XAg1jDDG49Y",
  ),

  createGigaSong(
    "got-you",
    "ガッチュー！",
    ["Gotchu!", "Got You!"],
    ["Giga", "q*Left"],
    ["初音未来", "镜音铃", "镜音连"],
    "2023-12-15",
    "https://www.youtube.com/watch?v=Dq2HJl5vKbY",
  ),

  createGigaSong(
    "beyond-the-way",
    "Beyond the way",
    [],
    ["Giga", "q*Left"],
    ["初音未来", "镜音铃", "镜音连"],
    "2024-01-06",
    "https://www.youtube.com/watch?v=SJcgOWsDwi4",
  ),

  createGigaSong(
    "ultra-c",
    "ULTRA C",
    [],
    ["Giga", "TeddyLoid", "Reol"],
    ["镜音铃", "镜音连"],
    "2024-08-08",
    "https://www.youtube.com/watch?v=KF9Mu2gXNdI",
  ),

  createGigaSong(
    "dear",
    "ディア",
    ["DEAR"],
    ["Giga", "Reol"],
    ["初音未来", "Hatsune Miku"],
    "2024-08-18",
    "https://www.youtube.com/watch?v=Jki8Jxwt_k4",
  ),

  createGigaSong(
    "play",
    "プレイ",
    ["PLAY"],
    ["Giga", "ケンモチヒデフミ"],
    ["初音未来", "Hatsune Miku"],
    "2025-05-15",
    "https://www.youtube.com/watch?v=6JEdJWwcIyk",
  ),
];

export const musicEngineOptions: MusicEngine[] = [
  "VOCALOID",
  "Synthesizer V",
  "ACE Studio",
  "UTAU",
  "CeVIO",
  "Other",
];

export const musicLanguageOptions: {
  id: MusicLanguage;
  labels: Record<Locale, string>;
}[] = [
  {
    id: "ja",
    labels: {
      "zh-CN": "日语",
      en: "Japanese",
      ja: "日本語",
    },
  },
  {
    id: "zh",
    labels: {
      "zh-CN": "中文",
      en: "Chinese",
      ja: "中国語",
    },
  },
  {
    id: "en",
    labels: {
      "zh-CN": "英语",
      en: "English",
      ja: "英語",
    },
  },
  {
    id: "other",
    labels: {
      "zh-CN": "其他",
      en: "Other",
      ja: "その他",
    },
  },
];

export function getMusicSongById(id: string) {
  return musicSongs.find((song) => song.id === id);
}
