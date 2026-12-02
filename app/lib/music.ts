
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
  description: Record<Locale, string>;
  tags: string[];
  moegirl?: MusicSource;
  bilibili?: MusicSource;
  official: MusicSource;
};

const gigaMoegirl: MusicSource = {
  label: "萌娘百科 · ギガP 投稿曲目",
  url: "https://moegirl.uk/GigaP",
};

function createGigaSong(
  id: string,
  title: string,
  aliases: string[],
  creators: string[],
  vocals: string[],
  releaseDate: string,
  language: MusicLanguage = "ja",
): MusicSong {
  const vocalText = vocals.join("、");
  const vocalTextEn = vocals.join(", ");
  const vocalTextJa = vocals.join("・");

  return {
    id,
    title,
    aliases,
    creators,
    vocals,
    engines: ["VOCALOID"],
    language,
    releaseDate,
    description: {
      "zh-CN": `由 ${creators.join("、")} 创作的 VOCALOID 原创歌曲，由 ${vocalText} 演唱。`,
      en: `A VOCALOID original by ${creators.join(" and ")}, featuring ${vocalTextEn}.`,
      ja: `${creators.join("・")}によるVOCALOIDオリジナル楽曲。${vocalTextJa}が歌唱しています。`,
    },
    tags: ["Giga", "VOCALOID", "日本语歌曲"],
    moegirl: gigaMoegirl,
    official: {
      label: "原始投稿 / Official Upload",
      url: "",
    },
  };
}

function withOfficial(
  song: MusicSong,
  url: string,
  label = "Official YouTube / Niconico",
): MusicSong {
  return {
    ...song,
    official: { label, url },
  };
}

export const musicSongs: MusicSong[] = [
  {
    id: "freely-tomorrow",
    title: "FREELY TOMORROW",
    aliases: ["自由明天"],
    creators: ["Mitchie M"],
    vocals: ["初音未来", "Hatsune Miku"],
    engines: ["VOCALOID"],
    language: "ja",
    releaseDate: "2011-07-31",
    description: {
      "zh-CN":
        "Mitchie M 创作的初音未来歌曲，以细腻的人声调校和富有活力的电子流行编曲而受到关注。",
      en:
        "A Hatsune Miku song by Mitchie M, known for its detailed vocal tuning and energetic electronic pop arrangement.",
      ja:
        "Mitchie Mによる初音ミク楽曲。繊細な調声と躍動感のあるエレクトロポップのアレンジで知られています。",
    },
    tags: ["经典作品", "电子流行", "殿堂曲"],
    moegirl: {
      label: "萌娘百科 · VOCALOID 传说曲资料",
      url: "https://zh.moegirl.org.cn/VOCALOID传说曲/最速达成排行榜",
    },
    official: {
      label: "Mitchie M Official YouTube",
      url: "https://www.youtube.com/watch?v=KmvydnVTriE",
    },
  },
  {
    id: "butcher-vanity",
    title: "BUTCHER VANITY",
    aliases: ["虚荣的屠夫", "虚栄の屠殺者"],
    creators: ["FLAVOR FOLEY"],
    vocals: ["奕夕", "Yi Xi"],
    engines: ["Synthesizer V"],
    language: "en",
    releaseDate: "2024-03-28",
    description: {
      "zh-CN":
        "FLAVOR FOLEY 创作的英语 Synthesizer V 原创歌曲，由奕夕演唱。作品融合了戏剧化表达与强烈的音乐风格。",
      en:
        "An English Synthesizer V original by FLAVOR FOLEY, featuring Yi Xi, with dramatic vocals and an intense musical style.",
      ja:
        "FLAVOR FOLEYによる英語のSynthesizer Vオリジナル楽曲。奕夕が歌唱し、ドラマチックな表現が特徴です。",
    },
    tags: ["英语歌曲", "Synthesizer V", "原创歌曲"],
    moegirl: {
      label: "萌娘百科 · BUTCHER VANITY",
      url: "https://zh.moegirl.org.cn/ja/BUTCHER_VANITY",
    },
    official: {
      label: "FLAVOR FOLEY Official YouTube",
      url: "https://www.youtube.com/watch?v=vjBFftpQxxM",
    },
  },
  {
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
        "JUSF周存创作的中文原创歌曲，由重音 Teto、洛天依、言和与乐正龙牙演唱，是概念神系列第三作。",
      en:
        "A Chinese original song by JUSF Zhou Cun, featuring Kasane Teto, Luo Tianyi, Yan He and Yuezheng Longya. It is the third work in the Concept Deity series.",
      ja:
        "JUSF周存による中国語オリジナル楽曲。重音テト、洛天依、言和、楽正龍牙が歌唱する「概念神」シリーズの第3作です。",
    },
    tags: ["中文歌曲", "多人合唱", "系列作品"],
    moegirl: {
      label: "萌娘百科 · 三是无应神",
      url: "https://zh.moegirl.org.cn/三是无应神",
    },
    official: {
      label: "Bilibili 原投稿",
      url: "https://www.bilibili.com/video/BV1DUWo6uEii/",
    },
  },

  // Giga · VOCALOID originals

  withOfficial(
    createGigaSong(
      "gigantic-otn",
      "ギガンティックO.T.N",
      ["Gigantic O.T.N", "ギガンティックOTN"],
      ["Giga", "れをる"],
      ["镜音连", "Kagamine Len"],
      "2012-12-08",
    ),
    "https://www.nicovideo.jp/watch/sm19532707",
  ),

  withOfficial(
    createGigaSong(
      "ochama-senso",
      "おこちゃま戦争",
      ["孩子气的战争", "Okochama Sensou", "Kiddie War"],
      ["Giga", "れをる"],
      ["镜音铃", "镜音连", "Kagamine Rin", "Kagamine Len"],
      "2013-11-29",
    ),
    "https://www.nicovideo.jp/watch/sm22349544",
  ),

  withOfficial(
    createGigaSong(
      "luvatorrrrry",
      "LUVORATORRRRRY!",
      ["LUVORATORRRRRY", "LUVORATORRRRRY!"],
      ["Giga", "れをる"],
      ["GUMI", "镜音铃", "GUMI", "Kagamine Rin"],
      "2014-02-22",
    ),
    "https://www.nicovideo.jp/watch/sm22942867",
  ),

  withOfficial(
    createGigaSong(
      "plus-danshi",
      "＋♂",
      ["Plus男子", "+♂", "绅士力上升"],
      ["Giga", "れをる"],
      ["镜音连", "Kagamine Len"],
      "2014-03-20",
    ),
    "https://www.nicovideo.jp/watch/sm23134050",
  ),

  withOfficial(
    createGigaSong(
      "drop-pop-candy",
      "drop pop candy",
      [],
      ["Giga", "れをる"],
      ["镜音铃", "巡音流歌", "Kagamine Rin", "Megurine Luka"],
      "2014-07-18",
    ),
    "https://www.nicovideo.jp/watch/sm24029703",
  ),

  withOfficial(
    createGigaSong(
      "hibikase",
      "ヒビカセ",
      ["让其响彻", "Hibikase"],
      ["Giga", "れをる"],
      ["初音未来", "Hatsune Miku"],
      "2014-09-24",
    ),
    "https://www.nicovideo.jp/watch/sm24536934",
  ),

  withOfficial(
    createGigaSong(
      "rettou-joutou",
      "劣等上等",
      ["BRING IT ON", "劣等上等 feat. 镜音铃·连"],
      ["Giga", "れをる"],
      ["镜音铃", "镜音连", "Kagamine Rin", "Kagamine Len"],
      "2018-07-13",
    ),
    "https://www.nicovideo.jp/watch/sm33510542",
  ),

  withOfficial(
    createGigaSong(
      "gimme-gimme",
      "Gimme×Gimme",
      [],
      ["Giga", "八王子P", "q*Left"],
      ["初音未来", "镜音铃", "Hatsune Miku", "Kagamine Rin"],
      "2019-10-26",
    ),
    "https://www.youtube.com/watch?v=ERo-sPa1a5g",
  ),

  withOfficial(
    createGigaSong(
      "wah-wah-world",
      "ワーワーワールド",
      ["哇哇世界", "Wah Wah World"],
      ["Giga", "Mitchie M"],
      ["初音未来", "镜音铃", "Hatsune Miku", "Kagamine Rin"],
      "2020-08-05",
    ),
    "https://www.youtube.com/watch?v=okJ9Vk6owG8",
  ),

  withOfficial(
    createGigaSong(
      "getcha",
      "GETCHA!",
      [],
      ["Giga", "KIRA"],
      ["初音未来", "GUMI", "Hatsune Miku"],
      "2020-09-04",
    ),
    "https://www.youtube.com/watch?v=KRVFPPYcJUc",
  ),

  withOfficial(
    createGigaSong(
      "ready-steady",
      "Ready Steady",
      [],
      ["Giga", "q*Left"],
      ["初音未来", "镜音铃", "镜音连", "Hatsune Miku"],
      "2020-09-30",
    ),
    "https://www.youtube.com/watch?v=XAg1jDDG49Y",
  ),

  withOfficial(
    createGigaSong(
      "got-you",
      "ガッチュー！",
      ["捉到你了！", "Got You!"],
      ["Giga", "q*Left", "Project VOLTAGE"],
      ["初音未来", "镜音铃", "镜音连"],
      "2023-12-15",
    ),
    "https://www.youtube.com/watch?v=Dq2HJl5vKbY",
  ),

  withOfficial(
    createGigaSong(
      "beyond-the-way",
      "Beyond the way",
      [],
      ["Giga", "q*Left"],
      ["初音未来", "镜音铃", "镜音连"],
      "2024-01-06",
    ),
    "https://www.youtube.com/watch?v=SJcgOWsDwi4",
  ),

  withOfficial(
    createGigaSong(
      "ultra-c",
      "ULTRA C",
      [],
      ["Giga", "TeddyLoid", "Reol"],
      ["镜音铃", "镜音连"],
      "2024-08-08",
    ),
    "https://www.youtube.com/watch?v=KF9Mu2gXNdI",
  ),

  withOfficial(
    createGigaSong(
      "dear",
      "ディア",
      ["DEAR"],
      ["Giga", "Reol"],
      ["初音未来", "Hatsune Miku"],
      "2024-08-17",
    ),
    "https://www.youtube.com/watch?v=Jki8Jxwt_k4",
  ),

  withOfficial(
    createGigaSong(
      "play",
      "プレイ",
      ["PLAY"],
      ["Giga", "ケンモチヒデフミ"],
      ["初音未来", "Hatsune Miku"],
      "2025-05-15",
    ),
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
