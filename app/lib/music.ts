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

const vocalNameMap: Record<string, Record<Locale, string>> = {
  初音未来: { "zh-CN": "初音未来", en: "Hatsune Miku", ja: "初音ミク" },
  镜音铃: { "zh-CN": "镜音铃", en: "Kagamine Rin", ja: "鏡音リン" },
  镜音连: { "zh-CN": "镜音连", en: "Kagamine Len", ja: "鏡音レン" },
  巡音流歌: { "zh-CN": "巡音流歌", en: "Megurine Luka", ja: "巡音ルカ" },
  GUMI: { "zh-CN": "GUMI", en: "GUMI", ja: "GUMI" },
  IA: { "zh-CN": "IA", en: "IA", ja: "IA" },
  奕夕: { "zh-CN": "奕夕", en: "Yi Xi", ja: "奕夕" },
  重音Teto: { "zh-CN": "重音Teto", en: "Kasane Teto", ja: "重音テト" },
  洛天依: { "zh-CN": "洛天依", en: "Luo Tianyi", ja: "洛天依" },
  言和: { "zh-CN": "言和", en: "Yan He", ja: "言和" },
  乐正龙牙: { "zh-CN": "乐正龙牙", en: "Yuezheng Longya", ja: "楽正龍牙" },
};

const vocalExtraSearchAliases: Record<string, string[]> = {
  GUMI: ["Megpoid"],
};

export function getLocalizedVocalName(vocal: string, locale: Locale): string {
  return vocalNameMap[vocal]?.[locale] ?? vocal;
}

export function getLocalizedVocals(vocals: string[], locale: Locale): string[] {
  return vocals.map((vocal) => getLocalizedVocalName(vocal, locale));
}

export function getVocalSearchTerms(vocal: string): string[] {
  const localized = vocalNameMap[vocal];
  const extras = vocalExtraSearchAliases[vocal] ?? [];

  if (!localized) {
    return [vocal, ...extras];
  }

  return [localized["zh-CN"], localized.en, localized.ja, ...extras];
}

const moegirlGiga: MusicSource = {
  label: "萌娘百科 · Giga",
  url: "https://zh.moegirl.org.cn/Giga",
};

const moegirlDeco27: MusicSource = {
  label: "萌娘百科 · DECO*27",
  url: "https://zh.moegirl.org.cn/DECO*27",
};

const moegirlNeru: MusicSource = {
  label: "萌娘百科 · Neru",
  url: "https://zh.moegirl.org.cn/Neru",
};

const moegirlPinocchioP: MusicSource = {
  label: "萌娘百科 · PinocchioP",
  url: "https://zh.moegirl.org.cn/PinocchioP",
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

function getOfficialSourceLabel(url: string): string {
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    return "YouTube 官方投稿";
  }

  return "Niconico 原始投稿";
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
      "zh-CN": `${data.creators.join("、")} 创作的${data.engines.join(" / ")}原创歌曲，由 ${getLocalizedVocals(data.vocals, "zh-CN").join("、")} 演唱。`,
      en: `An original ${data.engines.join(" / ")} song by ${data.creators.join(", ")}, featuring ${getLocalizedVocals(data.vocals, "en").join(", ")}.`,
      ja: `${data.creators.join("、")}による${data.engines.join(" / ")}オリジナル楽曲です。${getLocalizedVocals(data.vocals, "ja").join("、")}が歌唱を担当しています。`,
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
  description: Record<Locale, string>,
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
    description,
    tags: ["Giga", "VOCALOID", "日语歌曲"],
    moegirl: moegirlGiga,
    official: {
      label: getOfficialSourceLabel(officialUrl),
      url: officialUrl,
    },
  });
}

function createDeco27Song(
  id: string,
  title: string,
  aliases: string[],
  vocals: string[],
  releaseDate: string,
  officialUrl: string,
  description: Record<Locale, string>,
  creators: string[] = ["DECO*27"],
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
    description,
    tags: ["DECO*27", "VOCALOID", "日语歌曲"],
    moegirl: moegirlDeco27,
    official: {
      label: getOfficialSourceLabel(officialUrl),
      url: officialUrl,
    },
  });
}

function createNeruSong(
  id: string,
  title: string,
  aliases: string[],
  vocals: string[],
  releaseDate: string,
  officialUrl: string,
  description: Record<Locale, string>,
  creators: string[] = ["Neru"],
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
    description,
    tags: ["Neru", "VOCALOID", "日语歌曲", "摇滚"],
    moegirl: moegirlNeru,
    official: {
      label: getOfficialSourceLabel(officialUrl),
      url: officialUrl,
    },
  });
}

function createPinocchioPSong(
  id: string,
  title: string,
  aliases: string[],
  vocals: string[],
  releaseDate: string,
  officialUrl: string,
  description: Record<Locale, string>,
): MusicSong {
  return createSong({
    id,
    title,
    aliases,
    creators: ["ピノキオピー", "PinocchioP"],
    vocals,
    engines: ["VOCALOID"],
    language: "ja",
    releaseDate,
    description,
    tags: ["ピノキオピー", "PinocchioP", "匹诺曹P", "VOCALOID", "日语歌曲"],
    moegirl: moegirlPinocchioP,
    official: {
      label: getOfficialSourceLabel(officialUrl),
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
    vocals: ["初音未来"],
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
    vocals: ["奕夕"],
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
    ["镜音连"],
    "2012-12-08",
    "https://www.nicovideo.jp/watch/sm19532707",
    {
      "zh-CN":
        "Giga 与 Reol 合作打造的镜音连高能电音舞曲，以极具冲击力的合成器音色、疾走节拍与魔性副歌闻名，成为翻唱与音游圈的热门名曲。",
      en: "A high-energy electro dance track by Giga and Reol featuring Kagamine Len, celebrated for its punchy synth production, rapid-fire rhythm, and infectious hook.",
      ja: "GigaとReolによる鏡音レンのハイテンションなエレクトロダンス楽曲。強烈なシンセサウンドと中毒性の高いサビで人気を集めました。",
    },
  ),

  createGigaSong(
    "ochama-senso",
    "おこちゃま戦争",
    ["孩子气的战争", "Okochama Sensou", "Kiddie War"],
    ["Giga", "Reol"],
    ["镜音铃", "镜音连"],
    "2013-11-29",
    "https://www.nicovideo.jp/watch/sm22349544",
    {
      "zh-CN":
        "以“任性姐弟斗嘴”为主题的镜音双子对唱曲，将华丽的管弦电子编曲与俏皮犀利的对话歌词巧妙结合，充满舞台剧般的趣味感。",
      en: "A playful Kagamine Rin and Len duet about a dramatic sibling rivalry, pairing ornate electro-orchestral production with witty, theatrical banter.",
      ja: "鏡音リン・レンの掛け合いが楽しいデュエット曲。華やかなエレクトロサウンドに乗せて、ユーモラスな姉弟喧嘩を劇場的に描きます。",
    },
  ),

  createGigaSong(
    "luvatorrrrry",
    "LUVORATORRRRRY!",
    ["LUVORATORRRRRY"],
    ["Giga", "Reol"],
    ["GUMI", "镜音铃"],
    "2014-02-22",
    "https://www.nicovideo.jp/watch/sm22942867",
    {
      "zh-CN":
        "GUMI 与镜音铃联手献唱的俱乐部风电子舞曲，拥有极具律动感的低音线与中毒性副歌，在舞蹈翻跳与翻唱领域人气极高。",
      en: "A club-ready EDM banger sung by GUMI and Kagamine Rin, powered by driving basslines and an unforgettable chorus that sparked countless dance covers.",
      ja: "GUMIと鏡音リンが歌うクラブ系EDMナンバー。躍動感あふれるビートと中毒的なサビで、踊ってみた・歌ってみた双方で広く愛されています。",
    },
  ),

  createGigaSong(
    "plus-danshi",
    "＋♂",
    ["Plus Danshi", "Plus Boy", "雄性魅力"],
    ["Giga", "Reol"],
    ["镜音连"],
    "2014-03-20",
    "https://www.nicovideo.jp/watch/sm23134050",
    {
      "zh-CN":
        "延续 Giga × Reol 高能量风格的镜音连人气曲，节奏明快夸张、编曲层次丰富，以幽默直白的青春视角带来极强的听觉爽感。",
      en: "An exuberant Kagamine Len track by Giga and Reol packed with hyperactive electro beats, rapid vocal delivery, and tongue-in-cheek teenage humor.",
      ja: "Giga×Reolらしいハイテンションな鏡音レン楽曲。目まぐるしい展開とコミカルな歌詞、キャッチーなビートが魅力です。",
    },
  ),

  createGigaSong(
    "drop-pop-candy",
    "drop pop candy",
    [],
    ["Giga", "Reol"],
    ["镜音铃", "巡音流歌"],
    "2014-07-18",
    "https://www.nicovideo.jp/watch/sm24029703",
    {
      "zh-CN":
        "镜音铃与巡音流歌合唱的甜美电子流行曲，融合了 8-bit 芯片音色与轻快舞曲节拍，呈现出如糖果般绚丽闪耀的流行质感。",
      en: "A sparkling electro-pop duet featuring Kagamine Rin and Megurine Luka that blends chiptune accents with breezy dance beats and sugary melodies.",
      ja: "鏡音リンと巡音ルカによるポップでキュートなエレクトロチューン。チップチューン風の音色と軽快なリズムが弾けるような一曲です。",
    },
  ),

  createGigaSong(
    "hibikase",
    "ヒビカセ",
    ["让其响彻", "Hibikase"],
    ["Giga", "Reol"],
    ["初音未来"],
    "2014-09-24",
    "https://www.nicovideo.jp/watch/sm24536934",
    {
      "zh-CN":
        "Giga 与 Reol 为初音未来打造的经典 EDM 名曲，将厚重的电子鼓点、细腻的电音切分与充满透明感的歌声融为一体，常被誉为代表性的电子术曲。",
      en: "A landmark Hatsune Miku EDM anthem by Giga and Reol, combining heavy electronic drops and crisp synth textures with crystalline vocal tuning.",
      ja: "GigaとReolによる初音ミクの代表的名曲。重厚なEDMサウンドと透明感のあるボーカルが融合し、ボカロエレクトロの金字塔として親しまれています。",
    },
  ),

  createGigaSong(
    "rettou-joutou",
    "劣等上等",
    ["BRING IT ON", "劣等上等 feat. 镜音铃・连"],
    ["Giga", "Reol"],
    ["镜音铃", "镜音连"],
    "2018-07-13",
    "https://www.nicovideo.jp/watch/sm33510542",
    {
      "zh-CN":
        "为镜音铃・连十周年纪念企划创作的爆裂电音神曲，融合 Trap、EDM 与凌厉说唱段落，以桀骜张扬的态度席卷全球术曲榜单。",
      en: "Created for Kagamine Rin and Len's 10th anniversary, this explosive trap-EDM anthem pairs fierce rap verses with massive drops and defiant attitude.",
      ja: "鏡音リン・レン10周年を記念して制作された代表曲。トラップやEDMに鋭いラップを掛け合わせた圧倒的なエネルギーで世界的ヒットを記録しました。",
    },
  ),

  createGigaSong(
    "gimme-gimme",
    "Gimme×Gimme",
    ["Gimme Gimme"],
    ["Giga", "q*Left"],
    ["初音未来", "镜音铃"],
    "2019-10-26",
    "https://www.youtube.com/watch?v=ERo-sPa1a5g",
    {
      "zh-CN":
        "Giga 与八王子P 联手打造、q*Left 作词的都市夜色电音舞曲，由初音未来与镜音铃演绎，微醺迷离的律动极具现代舞池魅力。",
      en: "A sleek late-night dance track co-produced by Giga and Hachioji-P with lyrics by q*Left, pairing Hatsune Miku and Kagamine Rin over hypnotic grooves.",
      ja: "Gigaと八王子Pのタッグ、q*Left作詞による都会的なダンスナンバー。初音ミクと鏡音リンが艶やかなエレクトロビートを歌い上げます。",
    },
  ),

  createGigaSong(
    "wah-wah-world",
    "ワーワーワールド",
    ["哇哇世界", "Wah Wah World"],
    ["Giga", "Mitchie M"],
    ["初音未来", "镜音铃"],
    "2020-08-05",
    "https://www.youtube.com/watch?v=okJ9Vk6owG8",
    {
      "zh-CN":
        "Giga 与 Mitchie M 强强联合创作的《世界计划》主题曲，将华丽舞曲音色与自然灵动的调校相结合，洋溢着热闹欢快的舞台气氛。",
      en: "A vibrant theme song co-created by Giga and Mitchie M for Project SEKAI, merging dazzling electronic production with lively, expressive vocal tuning.",
      ja: "GigaとMitchie Mの豪華タッグによる楽曲。華やかなダンスサウンドと生き生きとした調声が合わさり、賑やかで明るい世界観を描きます。",
    },
  ),

  createGigaSong(
    "getcha",
    "GETCHA!",
    [],
    ["Giga", "KIRA"],
    ["初音未来", "GUMI"],
    "2020-09-04",
    "https://www.youtube.com/watch?v=KRVFPPYcJUc",
    {
      "zh-CN":
        "Giga 与海外知名 P 主 KIRA 合作的英日双语潮流电子舞曲，初音未来与 GUMI 默契对唱，充满复古未来感与强劲律动。",
      en: "A slick bilingual electro-pop collaboration between Giga and KIRA, uniting Hatsune Miku and GUMI over stylish bass grooves and crisp modern beats.",
      ja: "GigaとKIRAのコラボレーションによるスタイリッシュなダンスチューン。初音ミクとGUMIの掛け合いと洗練されたサウンドが際立ちます。",
    },
  ),

  createGigaSong(
    "ready-steady",
    "Ready Steady",
    [],
    ["Giga", "q*Left"],
    ["初音未来", "镜音铃", "镜音连"],
    "2020-09-30",
    "https://www.youtube.com/watch?v=XAg1jDDG49Y",
    {
      "zh-CN":
        "为《世界计划》Vivid BAD SQUAD 创作的街头潮流电音曲，由初音未来与镜音双子共同演绎，节奏利落酷炫，充满起跑蓄力的街头张力。",
      en: "A street-style electro-hip-hop track written for Vivid BAD SQUAD, featuring Hatsune Miku, Kagamine Rin, and Kagamine Len with sharp grooves and swagger.",
      ja: "ストリート感あふれるクールなエレクトロナンバー。初音ミク・鏡音リン・鏡音レンの3人がキレのあるビートに乗せて力強く歌います。",
    },
  ),

  createGigaSong(
    "got-you",
    "ガッチュー！",
    ["Gotchu!", "Got You!"],
    ["Giga", "q*Left"],
    ["初音未来", "镜音铃", "镜音连"],
    "2023-12-15",
    "https://www.youtube.com/watch?v=Dq2HJl5vKbY",
    {
      "zh-CN":
        "“宝可梦 feat. 初音未来 Project VOLTAGE”联动企划曲，融合经典游戏音效彩蛋与 Giga 标志性的炸裂电音，充满冒险与对战的畅快感。",
      en: "Part of the Pokémon feat. Hatsune Miku Project VOLTAGE collaboration, weaving nostalgic game sound motifs into Giga's signature explosive electro style.",
      ja: "「ポケモン feat. 初音ミク Project VOLTAGE」参加楽曲。ゲームの印象的なサウンド要素とGigaならではの迫力あるエレクトロが融合しています。",
    },
  ),

  createGigaSong(
    "beyond-the-way",
    "Beyond the way",
    [],
    ["Giga", "q*Left"],
    ["初音未来", "镜音铃", "镜音连"],
    "2024-01-06",
    "https://www.youtube.com/watch?v=SJcgOWsDwi4",
    {
      "zh-CN":
        "气势恢宏的现代电子舞曲，以充满突破感的副歌编排和紧密的三人声部交织，唱出跨越极限、不断向前的坚定信念。",
      en: "A soaring, high-impact electronic anthem driven by tight three-voice interplay and euphoric drops about pushing past limits and forging ahead.",
      ja: "限界を超えて前へ進む強い意志を描いた疾走感あるエレクトロ楽曲。初音ミク・鏡音リン・レンの立体的なボーカルワークが圧巻です。",
    },
  ),

  createGigaSong(
    "ultra-c",
    "ULTRA C",
    [],
    ["Giga", "TeddyLoid", "Reol"],
    ["镜音铃", "镜音连"],
    "2024-08-08",
    "https://www.youtube.com/watch?v=KF9Mu2gXNdI",
    {
      "zh-CN":
        "Giga、TeddyLoid 与 Reol 再度集结打造的超规格电音炸曲，将密集碎拍、重低音冲击与镜音双子的凌厉爆发力推向极致。",
      en: "A powerhouse team-up of Giga, TeddyLoid, and Reol that unleashes Kagamine Rin and Len over relentless bass drops, razor-sharp breaks, and peak energy.",
      ja: "Giga・TeddyLoid・Reolが集結した超攻撃的なエレクトロトラック。重厚なドロップと鏡音リン・レンの鋭いボーカルが圧倒的な迫力を放ちます。",
    },
  ),

  createGigaSong(
    "dear",
    "ディア",
    ["DEAR"],
    ["Giga", "Reol"],
    ["初音未来"],
    "2024-08-18",
    "https://www.youtube.com/watch?v=Jki8Jxwt_k4",
    {
      "zh-CN":
        "Giga 与 Reol 为初音未来创作的流行电子单曲，在精致通透的现代编曲中融入灵动节奏与细腻情感，展现出别具一格的清爽魅力。",
      en: "A polished electronic pop single by Giga and Reol for Hatsune Miku, pairing crisp modern production with nimble rhythms and heartfelt melodies.",
      ja: "GigaとReolが初音ミクに贈る洗練されたエレクトロポップ。緻密なサウンドデザインと軽やかなリズムの中に繊細な感情が光ります。",
    },
  ),

  createGigaSong(
    "play",
    "プレイ",
    ["PLAY"],
    ["Giga", "ケンモチヒデフミ"],
    ["初音未来"],
    "2025-05-15",
    "https://www.youtube.com/watch?v=6JEdJWwcIyk",
    {
      "zh-CN":
        "Giga 与水曜日のカンパネラ制作人ケンモチヒデフミ共同打造的跨界电音作品，将奇趣跳跃的节拍与玩味十足的电子音色融为一炉。",
      en: "A playful electronic crossover by Giga and Kenmochi Hidefumi, blending quirky house-inspired rhythms with bouncy synths and inventive vocal chops.",
      ja: "Gigaとケンモチヒデフミの共作による独創的なダンスチューン。遊び心あふれるビートと個性的なサウンドメイクが心地よく響きます。",
    },
  ),

  // DECO*27 作品

  createDeco27Song(
    "nisoku-hokou",
    "二息歩行",
    ["Two Breaths Walking"],
    ["初音未来"],
    "2009-08-28",
    "https://www.nicovideo.jp/watch/sm8061508",
    {
      "zh-CN":
        "DECO*27 早期最具代表性的吉他摇滚名曲之一，以凌厉的乐队编曲和充满隐喻的歌词讲述爱与语言之间的矛盾，奠定了他在术曲圈的地位。",
      en: "One of DECO*27's defining early rock classics, pairing sharp guitar-driven band arrangements with poetic, metaphor-rich lyrics about love and words.",
      ja: "DECO*27初期の代表作として知られるギターロック。疾走感あるバンドサウンドと比喩に富んだ歌詞で、愛と言葉の葛藤を描いています。",
    },
  ),

  createDeco27Song(
    "yowamushi-montblanc",
    "弱虫モンブラン",
    ["胆小鬼蒙布朗", "Coward Montblanc"],
    ["GUMI"],
    "2010-04-15",
    "https://www.nicovideo.jp/watch/sm10393864",
    {
      "zh-CN":
        "DECO*27 为 GUMI 创作的经典摇滚曲，以酸甜苦涩的恋爱情绪为主题，搭配令人难忘的吉他前奏与极具记忆点的副歌，成为初代 GUMI 代表作。",
      en: "A beloved GUMI rock staple by DECO*27 capturing bittersweet heartbreak, famed for its iconic guitar riff and emotionally charged, catchy chorus.",
      ja: "GUMI歌唱によるDECO*27の定番ロックナンバー。切ない恋愛感情を甘くほろ苦く描き、印象的なギターリフとともに広く親しまれています。",
    },
  ),

  createDeco27Song(
    "mozaik-role",
    "モザイクロール",
    ["马赛克卷", "Mozaik Role"],
    ["GUMI"],
    "2010-07-15",
    "https://www.nicovideo.jp/watch/sm11398357",
    {
      "zh-CN":
        "轰动 Niconico 时代的殿堂级摇滚神曲，凭借极具爆发力的失真吉他与直击灵魂的副歌旋律达成神话级播放量，是 VOCALOID 摇滚的里程碑。",
      en: "A monumental VOCALOID rock classic that achieved legendary view counts on Niconico, propelled by explosive distorted guitars and a gripping melody.",
      ja: "ニコニコ動画で神話入りを果たした歴史的ロック名曲。激しいディストーションギターと感情を揺さぶるメロディでボカロ史に名を刻みました。",
    },
  ),

  createDeco27Song(
    "ghost-rule",
    "ゴーストルール",
    ["幽灵法则", "Ghost Rule"],
    ["初音未来"],
    "2016-01-08",
    "https://www.youtube.com/watch?v=KushW6zvazM",
    {
      "zh-CN":
        "DECO*27 中期最具标志性的初音未来摇滚代表作，在疾走吉他与电子元素的交织中呐喊着谎言与自我救赎，副歌高音极具爆发力。",
      en: "A signature mid-career Hatsune Miku rock anthem by DECO*27, blending racing guitars and electronic flourishes in a cathartic cry about lies and truth.",
      ja: "DECO*27の初音ミク代表曲の一つ。疾走感あふれるロックサウンドと電子音が絡み合い、嘘と本音の狭間で叫ぶようなサビが強烈な印象を残します。",
    },
  ),

  createDeco27Song(
    "mousou-kanshou-daishou-renmei",
    "妄想感傷代償連盟",
    ["妄想感伤代偿联盟", "MKDR"],
    ["初音未来"],
    "2016-11-18",
    "https://www.youtube.com/watch?v=8pGRdRhjX3o",
    {
      "zh-CN":
        "将轻快时尚的电子流行节奏与细腻纠结的恋爱心理相结合的人气曲，朗朗上口的旋律与清爽编曲使其成为传唱度极高的经典之作。",
      en: "A stylish electro-pop fan favorite contrasting upbeat, shimmering grooves with tender, tangled romantic feelings and an instantly memorable hook.",
      ja: "軽快でおしゃれなエレクトロポップに乗せて、繊細で切ない恋愛心理を綴った人気曲。心地よいリズムと親しみやすいメロディで愛されています。",
    },
  ),

  createDeco27Song(
    "hibana",
    "ヒバナ",
    ["火花", "HIBANA"],
    ["初音未来"],
    "2017-08-04",
    "https://www.youtube.com/watch?v=hxSg2Ioz3LM",
    {
      "zh-CN":
        "收录于初音未来十周年纪念专辑的高燃摇滚神曲，融合凌厉的吉他连复段、英日穿插歌词与层层递进的情绪张力，燃点十足。",
      en: "Written for Hatsune Miku's 10th anniversary, this fiery rock track fuses razor-sharp riffs, bilingual lyric hooks, and escalating emotional intensity.",
      ja: "初音ミク10周年記念アルバム収録の熱いロックナンバー。鋭いギターリフと英語を交えたキャッチーな歌詞が火花のように弾けます。",
    },
  ),

  createDeco27Song(
    "otome-kaibou",
    "乙女解剖",
    ["少女解剖", "Otome Dissection"],
    ["初音未来"],
    "2019-01-18",
    "https://www.youtube.com/watch?v=7zwCIz-Ohn4",
    {
      "zh-CN":
        "以独特贝斯律动与微暗流行曲风著称的大热作品，借“解剖”隐喻青春期隐秘而敏感的内心世界，辨识度极高的旋律迅速风靡全网。",
      en: "A massive hit driven by a sleek bassline and dark-pop flair, exploring hidden adolescent vulnerability with an irresistibly catchy chorus.",
      ja: "印象的なベースラインと少しダークなポップサウンドが光るヒット曲。思春期の揺れ動く本音を鋭くキャッチーに描き出しています。",
    },
  ),

  createDeco27Song(
    "the-vampire",
    "ヴァンパイア",
    ["吸血鬼", "The Vampire"],
    ["初音未来"],
    "2021-03-09",
    "https://www.youtube.com/watch?v=e1xCOsgWG0M",
    {
      "zh-CN":
        "DECO*27 在“Miku Day”发布的现象级流行热单，将俏皮魅惑的吸血鬼意象融入洗脑的快节奏吉他流行乐中，掀起海量翻唱与二创热潮。",
      en: "Released on Miku Day, this viral pop-rock sensation pairs playful vampire imagery with an irresistibly bouncy guitar groove that took the internet by storm.",
      ja: "ミクの日に公開された大ヒットポップロック。小悪魔的なヴァンパイアのモチーフと中毒性の高いリズムで、数多くの二次創作を生み出しました。",
    },
  ),

  createDeco27Song(
    "animal",
    "アニマル",
    ["动物", "Animal"],
    ["初音未来"],
    "2021-12-16",
    "https://www.youtube.com/watch?v=HtBqK6xsQ9k",
    {
      "zh-CN":
        "充满可爱野性与直球爱意的快节奏电子摇滚，将俏皮拟声词与高密度节奏完美融合，展现出活泼元气又带点傲娇的初音未来形象。",
      en: "A playful, fast-paced electro-rock tune brimming with affectionate energy, blending cute vocal motifs with punchy, danceable guitar riffs.",
      ja: "可愛らしさと勢いあふれるロックチューン。直球の愛情表現とリズミカルな言葉遊びが弾け、中毒性の高い仕上がりになっています。",
    },
  ),

  createDeco27Song(
    "salamander",
    "サラマンダー",
    ["蝾螈", "Salamander"],
    ["初音未来"],
    "2022-01-07",
    "https://www.youtube.com/watch?v=-H2PCK7DJsQ",
    {
      "zh-CN":
        "以“辛辣与炙热”为灵感的电子摇滚热曲，强劲的鼓点搭配极具煽动性的副歌旋律，犹如火焰般持续升温，节奏爽快利落。",
      en: "A fiery electro-rock banger inspired by spice and heat, pairing pounding drums with a sizzling chorus that steadily cranks up the energy.",
      ja: "「辛さ」や「熱さ」をテーマにしたエネルギッシュな一曲。力強いビートと燃え上がるようなサビが爽快な高揚感をもたらします。",
    },
  ),

  createDeco27Song(
    "rabbit-hole",
    "ラビットホール",
    ["兔子洞", "Rabbit Hole"],
    ["初音未来"],
    "2023-05-19",
    "https://www.youtube.com/watch?v=eSW2LVbPThw",
    {
      "zh-CN":
        "风靡全球的现象级流行电音摇滚，以高速鼓点、糖果般艳丽的流行合成器与大胆直白的情感表达打造出令人欲罢不能的听觉冲击。",
      en: "A global viral electro-pop-rock hit driven by breakneck drums, vivid neon synths, and bold, high-octane hooks that captivated listeners worldwide.",
      ja: "世界的なバズを巻き起こしたハイテンポなポップロック。鮮やかなシンセと疾走するビート、大胆な歌詞表現が強烈な中毒性を生み出しています。",
    },
  ),

  createDeco27Song(
    "monitoring",
    "モニタリング",
    ["监控", "Monitoring"],
    ["初音未来"],
    "2024-11-22",
    "https://www.youtube.com/watch?v=kbNdx0yqbZE",
    {
      "zh-CN":
        "以猫眼门镜视角切入的创意悬疑流行曲，将微带惊悚的反差设定与轻快抓耳的电子流行编曲融为一体，在剧情反转中留下深刻余韵。",
      en: "An inventive pop track framed through a door peephole, contrasting eerie, suspenseful imagery with infectious electronic grooves and a clever narrative twist.",
      ja: "ドアスコープ越しの視点から描かれる独創的なポップナンバー。少し不気味な世界観とキャッチーなサウンド、意外性のある展開が話題を呼びました。",
    },
  ),

  // Neru 作品

  createNeruSong(
    "tokyo-teddy-bear",
    "東京テディベア",
    ["东京泰迪熊", "Tokyo Teddy Bear"],
    ["镜音铃"],
    "2011-08-14",
    "https://www.nicovideo.jp/watch/sm15308214",
    {
      "zh-CN":
        "Neru 早期一举成名的镜音铃摇滚经典，以锋利躁动的失真吉他与歇斯底里般的情感倾泻，刻画了青春期的孤独、迷茫与自我割裂。",
      en: "Neru's breakout Kagamine Rin rock classic, channeling raw distortion guitars and cathartic angst to portray adolescent isolation and identity struggle.",
      ja: "Neruの出世作となった鏡音リンのロック名曲。鋭いギターサウンドと切迫感のある叫びで、思春期の孤独や葛藤を鮮烈に描き出しています。",
    },
  ),

  createNeruSong(
    "saikyouiku",
    "再教育",
    ["Re-education"],
    ["镜音铃", "镜音连"],
    "2012-09-02",
    "https://www.nicovideo.jp/watch/sm18783366",
    {
      "zh-CN":
        "镜音铃与镜音连默契交锋的疾走吉他摇滚，以充满压迫感的节奏与犀利歌词质问规训与成长，双声部交织出强烈的戏剧张力。",
      en: "A driving guitar-rock duet for Kagamine Rin and Len that questions conformity and growing up through urgent rhythms and intense dual-vocal interplay.",
      ja: "鏡音リン・レンの掛け合いが熱い疾走ロック。画一的な価値観への違和感を鋭い歌詞と力強いバンドサウンドで突きつけます。",
    },
  ),

  createNeruSong(
    "enmei-chiryou",
    "延命治療",
    ["延命治疗", "Life-Prolonging Treatment"],
    ["IA"],
    "2012-12-28",
    "https://www.nicovideo.jp/watch/sm19697286",
    {
      "zh-CN":
        "Neru 罕见启用 IA 演唱的高速另类摇滚曲，冷冽清透的声线与厚重急促的鼓点、贝斯形成强烈反差，营造出令人窒息的紧张氛围。",
      en: "A rare IA-sung alternative rock cut from Neru, contrasting IA's cool, clear timbre against frantic drums and heavy bass for relentless dramatic tension.",
      ja: "IAをボーカルに迎えたNeruの高速ロックナンバー。透明感のある歌声と重厚で切迫したバンドサウンドの対比が印象的です。",
    },
  ),

  createNeruSong(
    "lost-ones-weeping",
    "ロストワンの号哭",
    ["迷失者的号哭", "Lost One's Weeping"],
    ["镜音铃"],
    "2013-03-04",
    "https://www.nicovideo.jp/watch/sm20244918",
    {
      "zh-CN":
        "Neru 最具代表性的殿堂级神曲之一，以极具辨识度的吉他前奏与直刺人心的歌词叩问教育与自我价值，引发无数年轻听众的强烈共鸣。",
      en: "One of Neru's most iconic anthems, pairing an instantly recognizable guitar riff with searing lyrics about academic pressure and losing oneself.",
      ja: "Neruを代表する大ヒットロック曲。印象的なギターリフとともに、学校や社会の中で自分を見失う苦しみを痛切に叫び、絶大な支持を得ました。",
    },
  ),

  createNeruSong(
    "how-to-sekai-seifuku",
    "ハウトゥー世界征服",
    ["世界征服指南", "How-To World Domination"],
    ["镜音铃", "镜音连"],
    "2013-03-10",
    "https://www.nicovideo.jp/watch/sm20296308",
    {
      "zh-CN":
        "在《迷失者的号哭》之后紧接发布的镜音双子名曲，以明快摇滚旋律包裹对冷漠现实的讽刺与温柔期盼，成为 Neru 极具温度的代表作。",
      en: "Released right after Lost One's Weeping, this Kagamine duet wraps sharp social commentary and quiet warmth inside a soaring, anthemic rock melody.",
      ja: "鏡音リン・レンが歌う人気ロック曲。冷めた現実への皮肉を込めつつも、どこかに優しさと希望を滲ませるキャッチーな名曲です。",
    },
  ),

  createNeruSong(
    "kanashimi-no-nami-ni-oboreru",
    "かなしみのなみにおぼれる",
    ["溺于悲伤之浪", "Drowning in a Wave of Sadness"],
    ["镜音连"],
    "2013-04-19",
    "https://www.nicovideo.jp/watch/sm20645796",
    {
      "zh-CN":
        "由镜音连独唱的深沉摇滚名作，在不断涌动的吉他音墙与哀切旋律中描绘无力挣脱的悲伤情绪，尾声的爆发极具感染力。",
      en: "A deeply emotional Kagamine Len solo rock piece swept along by surging walls of guitar and aching melodies that build to an overwhelming climax.",
      ja: "鏡音レンが歌い上げる切ないギターロック。押し寄せる波のような轟音サウンドと胸を締め付けるメロディが深い余韻を残します。",
    },
  ),

  createNeruSong(
    "terror",
    "テロル",
    ["Terror"],
    ["镜音连"],
    "2014-06-07",
    "https://www.nicovideo.jp/watch/sm23739773",
    {
      "zh-CN":
        "兼具悲壮感与疾走感的镜音连人气摇滚曲，以细腻铺陈的副歌旋律和层层推进的吉他编曲，唱出少年少女在绝望中仍渴望活下去的呐喊。",
      en: "A stirring, bittersweet rock ballad-turned-anthem sung by Kagamine Len, balancing tender reflection with explosive guitars in a desperate plea to keep living.",
      ja: "切なさと激しさが交錯する鏡音レンの名曲。絶望の中でも生きたいと願う叫びを、ドラマチックなバンドアレンジで描き切っています。",
    },
  ),

  createNeruSong(
    "datsugoku",
    "脱獄",
    ["越狱", "Jailbreak"],
    ["镜音铃"],
    "2016-05-02",
    "https://www.nicovideo.jp/watch/sm28751658",
    {
      "zh-CN":
        "以“逃离牢笼、奔向自由天空”为意象的史诗感摇滚名曲，宏大开阔的副歌旋律配合镜音铃极具穿透力的演绎，充满青春的悲壮与浪漫。",
      en: "A sweeping, cinematic rock anthem sung by Kagamine Rin about breaking free toward open skies, uniting soaring choruses with bittersweet youthful resolve.",
      ja: "閉ざされた世界からの逃避行と自由への憧れを描いた壮大なロック曲。鏡音リンの力強い歌声と広がりのあるサビが胸を打ちます。",
    },
  ),

  createNeruSong(
    "dappou-rock",
    "脱法ロック",
    ["脱法摇滚", "Law-Evading Rock"],
    ["镜音连"],
    "2016-06-19",
    "https://www.nicovideo.jp/watch/sm29081909",
    {
      "zh-CN":
        "Neru 风格转型期极具代表性的鬼畜风高速摇滚，用荒诞幽默的歌词、魔性洗脑的节拍与天马行空的编曲讽刺现实压力，令人听一次就停不下来。",
      en: "A wildly energetic, satirical rock whirlwind featuring Kagamine Len, famous for its eccentric humor, hyperactive rhythm, and irresistibly chaotic charm.",
      ja: "ユーモアと風刺が炸裂するハイテンポなロックチューン。中毒性の高いリズムと破天荒な展開で、Neruの新境地を切り開いた代表作です。",
    },
  ),

  createNeruSong(
    "byoumei-wa-ai-datta",
    "病名は愛だった",
    ["病名为爱", "The Disease Called Love"],
    ["镜音铃", "镜音连"],
    "2017-09-17",
    "https://www.nicovideo.jp/watch/sm31942799",
    {
      "zh-CN":
        "Neru & z'5 名义下的暗黑时尚电子摇滚代表作，将干练切分吉他、电子律动与病态纠缠的爱恋描写融为一体，氛围冷艳而迷人。",
      en: "A sleek, dark electro-rock standout by Neru & z'5, fusing crisp guitar grooves with unsettling, poetic imagery of obsessive love.",
      ja: "Neru & z'5名義で発表されたダークでおしゃれなエレクトロロック。鋭いカッティングギターと退廃的な愛の描写が絶妙に噛み合っています。",
    },
    ["Neru", "z'5"],
  ),

  createNeruSong(
    "iiya-iiya-iiya",
    "い～やい～やい～や",
    ["讨厌讨厌讨厌", "Whatever Whatever Whatever"],
    ["镜音铃", "镜音连"],
    "2017-11-10",
    "https://www.nicovideo.jp/watch/sm32246515",
    {
      "zh-CN":
        "Neru & z'5 打造的轻快摆烂风电子摇滚，在跳跃复古的合成器与俏皮合唱中吐槽繁琐日常，用轻松戏谑的语气释放现代人的倦怠感。",
      en: "A bouncy, tongue-in-cheek electro-rock track by Neru & z'5 where Kagamine Rin and Len shrug off everyday exhaustion over infectious synth grooves.",
      ja: "軽快なシンセとノリの良いビートで日常の面倒くささを笑い飛ばすNeru & z'5の人気曲。コミカルで中毒性のあるサビがクセになります。",
    },
    ["Neru", "z'5"],
  ),

  // ピノキオピー (PinocchioP) 作品

  createPinocchioPSong(
    "slow-motion",
    "すろぉもぉしょん",
    ["慢动作", "Slow Motion"],
    ["初音未来"],
    "2014-05-27",
    "https://www.youtube.com/watch?v=ARt2fVT33Lw",
    {
      "zh-CN":
        "匹诺曹P 最具人文温度的经典名曲之一，借生病卧床的平凡日常回望人生的流逝与微小幸福，以轻快旋律包裹温柔而通透的生命感悟。",
      en: "One of PinocchioP's most heartfelt classics, reflecting on growing older and finding quiet warmth in ordinary life through a bright, bittersweet melody.",
      ja: "ピノキオピーの温かな人間観が光る代表作。風邪で寝込む日常から人生の移ろいを見つめ、軽やかなメロディの中に優しい余韻を残します。",
    },
  ),

  createPinocchioPSong(
    "loveit",
    "ラヴィット",
    ["Loveit"],
    ["初音未来"],
    "2020-10-16",
    "https://www.youtube.com/watch?v=FDBy2sdKY1I",
    {
      "zh-CN":
        "将可爱灵动的电子流行乐与互联网时代的情感表达结合起来，欢快洗脑的副歌背后藏着匹诺曹P 标志性的细腻观察与微微苦涩的幽默。",
      en: "An upbeat electro-pop track pairing bouncy, adorable hooks with PinocchioP's trademark bittersweet humor about affection in the internet age.",
      ja: "キュートで弾むエレクトロポップに乗せて、現代の「好き」という感情の揺らぎをユーモラスかつ繊細に描いた人気曲です。",
    },
  ),

  createPinocchioPSong(
    "non-breath-oblige",
    "ノンブレス・オブリージュ",
    ["无呼吸义务", "Non-breath Oblige"],
    ["初音未来"],
    "2021-06-02",
    "https://www.youtube.com/watch?v=lw7pcm1W5tw",
    {
      "zh-CN":
        "以“几乎不换气”的高密度连珠唱段著称的社会派名曲，在急促压迫的节奏中剖析信息过载与舆论同调压力，令人震撼且发人深省。",
      en: "A gripping, breathless social commentary track famed for its relentless rapid-fire vocal passages examining social conformity and modern suffocation.",
      ja: "息継ぎの暇もない高速ボーカルが強烈なインパクトを放つ話題作。同調圧力や現代社会の息苦しさを鋭い言葉と緻密なビートで描き出します。",
    },
  ),

  createPinocchioPSong(
    "nee-nee-nee",
    "ねぇねぇねぇ。",
    ["呐呐呐。", "Nee Nee Nee."],
    ["镜音铃", "初音未来"],
    "2021-08-06",
    "https://www.youtube.com/watch?v=w8yweCungCE",
    {
      "zh-CN":
        "镜音铃与初音未来合唱的轻快流行电音曲，以看似甜蜜撒娇的对话描绘人与人之间难以言明的距离感，旋律极为抓耳且耐人寻味。",
      en: "A catchy duet for Kagamine Rin and Hatsune Miku whose sweet, playful back-and-forth subtly uncovers the quiet distance between two people.",
      ja: "鏡音リンと初音ミクの掛け合いが愛らしいポップナンバー。甘く軽快な響きの奥に、人と人とのすれ違いや切なさが巧みに織り込まれています。",
    },
  ),

  createPinocchioPSong(
    "god-ish",
    "神っぽいな",
    ["像神一样呐", "God-ish"],
    ["初音未来"],
    "2021-09-17",
    "https://www.youtube.com/watch?v=EHBFKhLUVig",
    {
      "zh-CN":
        "匹诺曹P 播放量最高的现象级代表作，以辛辣俏皮的讽刺视角调侃流量时代的“造神”与盲从，洗脑的电子节拍与高难真假音转换广受推崇。",
      en: "PinocchioP's biggest viral hit, skewering internet hype and trend-chasing with razor-sharp satire, addictive electro drops, and dazzling vocal shifts.",
      ja: "ピノキオピー最大のヒット曲。流行やネット上の「神」を皮肉たっぷりに風刺しつつ、中毒性抜群のサウンドと変幻自在な展開で圧倒的人気を誇ります。",
    },
  ),

  createPinocchioPSong(
    "magical-girl-and-chocolate",
    "魔法少女とチョコレゐト",
    ["魔法少女与巧克力", "Magical Girl and Chocolate"],
    ["初音未来"],
    "2022-02-25",
    "https://www.youtube.com/watch?v=T2kS1gAbxhc",
    {
      "zh-CN":
        "用绚丽甜美的魔法少女童话外壳包裹现代人的疲惫与舆论审视，在糖衣般的流行电音与苦涩现实之间制造出极具反差感的艺术张力。",
      en: "Beneath its candy-coated magical girl pop veneer lies a sharp, poignant look at burnout and public scrutiny, balancing sweetness with bitter realism.",
      ja: "可愛らしい魔法少女の世界観とビターな現実の対比が際立つ人気曲。甘く弾けるポップサウンドの裏に現代的な疲労感と皮肉が潜みます。",
    },
  ),

  createPinocchioPSong(
    "reincarnation-apple",
    "転生林檎",
    ["转生苹果", "Reincarnation Apple"],
    ["初音未来"],
    "2022-06-03",
    "https://www.youtube.com/watch?v=LYWP8HtgeLQ",
    {
      "zh-CN":
        "以“如果能不断转生重来”为题材的奇幻电子流行曲，借一次次充满反讽的转生体验，温柔道出接纳平凡真实的自己这一核心主题。",
      en: "A whimsical electro-pop fable about endless reincarnation, using witty, ironic alternate lives to arrive at a warm message of accepting one's ordinary self.",
      ja: "何度でも転生できたらという発想から広がるポップナンバー。ユーモラスな転生劇の果てに、ありのままの自分を受け入れる優しさを描きます。",
    },
  ),

  createPinocchioPSong(
    "anonymous-m",
    "匿名M",
    ["Anonymous M"],
    ["初音未来"],
    "2023-02-17",
    "https://www.youtube.com/watch?v=yiqEEL7ac6M",
    {
      "zh-CN":
        "别出心裁地采用“匿名采访”形式创作的元叙事作品，由初音未来以“匿名 M”的身份与采访者对话，幽默又深情地探讨虚拟歌手存在的意义。",
      en: "A clever meta-narrative track structured as an anonymous interview with Hatsune Miku herself, blending dry humor with heartfelt reflection on virtual singers.",
      ja: "「匿名M」へのインタビュー形式で構成された独創的なメタ楽曲。ユーモアを交えながら、初音ミクという存在の本質を温かく問いかけます。",
    },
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
