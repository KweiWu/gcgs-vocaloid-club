
import type { Locale } from "./i18n";

export type LocalizedText = Record<Locale, string>;

export type SingerPortrait = {
  /** 相对 public/ 的路径，例如 /portraits/hatsune-miku.png */
  src: string;
  /** 画师署名，例如 "Art by KEI" */
  credit: string;
};

export type SingerProfile = {
  id: string;
  themeId: string;
  names: LocalizedText;
  romanizedName: string;
  category: LocalizedText;
  introduction: LocalizedText;
  biography: LocalizedText;
  voiceSource: string;
  voiceSourceRomanized: string;
  voiceSourceType: LocalizedText;
  releaseDate: LocalizedText;
  age?: number;
  height?: number;
  weight?: number;
  softwareNote: LocalizedText;
  portrait?: SingerPortrait;
};

function text(
  zh: string,
  en: string,
  ja: string,
): LocalizedText {
  return {
    "zh-CN": zh,
    en,
    ja,
  };
}

export const singers: SingerProfile[] = [
  // Crypton Future Media

  {
    id: "hatsune-miku",
    themeId: "hatsune-miku",
    names: text("初音未来", "Hatsune Miku", "初音ミク"),
    romanizedName: "HATSUNE MIKU",
    category: text("虚拟歌手", "Virtual Singer", "バーチャルシンガー"),
    introduction: text(
      "从歌声合成软件走向世界舞台的虚拟歌手。",
      "A virtual singer who grew from singing synthesis software into a worldwide phenomenon.",
      "歌声合成ソフトウェアから世界的な存在へと広がったバーチャルシンガー。",
    ),
    biography: text(
      "初音未来是 Crypton Future Media 开发的歌声合成软件及其代表角色。用户输入歌词与旋律，便可以让她演唱。许多创作者以初音未来为基础创作并发布音乐，逐渐形成了独特的创作文化。她也活跃于演唱会、周边商品和各类跨媒体企划。",
      "Hatsune Miku is a singing synthesis software developed by Crypton Future Media and the character associated with it. Users can make her sing by entering lyrics and melodies. Creators around the world have used the software to compose and publish music, helping build a distinctive creative culture. Miku also appears in concerts, merchandise, and multimedia projects.",
      "初音ミクは、クリプトン・フューチャー・メディアが開発した歌声合成ソフトウェア、およびそのキャラクターです。歌詞とメロディーを入力することで歌わせることができます。多くのクリエイターが楽曲を制作・公開し、独自の創作文化が広がりました。コンサートやグッズ、さまざまなメディア企画にも登場しています。",
    ),
    voiceSource: "藤田咲",
    voiceSourceRomanized: "Fujita Saki",
    voiceSourceType: text("声优", "Voice actress", "声優"),
    releaseDate: text(
      "2007 年 8 月 31 日",
      "August 31, 2007",
      "2007年8月31日",
    ),
    age: 16,
    height: 158,
    weight: 42,
    softwareNote: text(
      "角色设定：16 岁，苍绿色为代表色。初代 VOCALOID 2 声库于 2007 年发布。",
      "Character profile: 16 years old, with turquoise as her representative color. Her first VOCALOID2 voicebank was released in 2007.",
      "キャラクター設定：16歳。イメージカラーは青緑色。初代VOCALOID2ライブラリは2007年に発売されました。",
    ),
    portrait: { src: "/portraits/hatsune-miku.png", credit: "Art by KEI" },
  },

  {
    id: "kagamine-rin",
    themeId: "kagamine-rin",
    names: text("镜音铃", "Kagamine Rin", "鏡音リン"),
    romanizedName: "KAGAMINE RIN",
    category: text(
      "虚拟歌手 · 镜音系列",
      "Virtual Singer · Kagamine",
      "バーチャルシンガー · 鏡音",
    ),
    introduction: text(
      "以金色短发和醒目蝴蝶结为特征的虚拟歌手。",
      "A virtual singer recognized by her blonde bob and distinctive ribbon.",
      "金髪のボブヘアと大きなリボンが特徴のバーチャルシンガー。",
    ),
    biography: text(
      "镜音铃是 Crypton Future Media 推出的镜音系列虚拟歌手，与镜音连共同收录于 2007 年发布的歌声合成软件中。她的形象以金色短发和大蝴蝶结为主要特征。镜音铃与镜音连既可以分别演唱，也经常以双人组合形式出现在歌曲中。",
      "Kagamine Rin is part of Crypton Future Media's Kagamine series. Her voice was released alongside Kagamine Len in 2007. She is recognized by her blonde bob and large ribbon, and the two Kagamine singers frequently appear together in songs.",
      "鏡音リンはクリプトン・フューチャー・メディアの鏡音シリーズに属するバーチャルシンガーです。2007年に鏡音レンとともに発売されました。金髪のボブヘアと大きなリボンが特徴で、鏡音レンと二人で楽曲に登場することも多くあります。",
    ),
    voiceSource: "下田麻美",
    voiceSourceRomanized: "Shimoda Asami",
    voiceSourceType: text("声优", "Voice actress", "声優"),
    releaseDate: text(
      "2007 年 12 月 27 日",
      "December 27, 2007",
      "2007年12月27日",
    ),
    age: 14,
    height: 152,
    weight: 43,
    softwareNote: text(
      "角色设定：14 岁，橙黄色为代表色。与镜音连共同收录于同一软件系列。",
      "Character profile: 14 years old, with orange as her representative color. Rin and Len are included in the same software series.",
      "キャラクター設定：14歳。イメージカラーはオレンジ。鏡音レンと同じソフトウェアシリーズに収録されています。",
    ),
    portrait: { src: "/portraits/kagamine-rin.png", credit: "Art by KEI" },
  },

  {
    id: "kagamine-len",
    themeId: "kagamine-len",
    names: text("镜音连", "Kagamine Len", "鏡音レン"),
    romanizedName: "KAGAMINE LEN",
    category: text(
      "虚拟歌手 · 镜音系列",
      "Virtual Singer · Kagamine",
      "バーチャルシンガー · 鏡音",
    ),
    introduction: text(
      "以金色短发和脑后束发为特征的虚拟歌手。",
      "A virtual singer with short blonde hair tied back.",
      "後ろで短く結んだ金髪が特徴のバーチャルシンガー。",
    ),
    biography: text(
      "镜音连是 Crypton Future Media 推出的镜音系列虚拟歌手，与镜音铃共同收录于 2007 年发布的歌声合成软件中。他以金色头发和脑后束起的短发为主要形象特征，经常与镜音铃共同演唱。",
      "Kagamine Len is part of Crypton Future Media's Kagamine series. His voice was released alongside Kagamine Rin in 2007. He is characterized by blonde hair tied back at the rear and frequently performs together with Rin.",
      "鏡音レンはクリプトン・フューチャー・メディアの鏡音シリーズに属するバーチャルシンガーです。2007年に鏡音リンとともに発売されました。金髪を後ろで短く結んだ姿が特徴で、リンと一緒に歌うことも多くあります。",
    ),
    voiceSource: "下田麻美",
    voiceSourceRomanized: "Shimoda Asami",
    voiceSourceType: text("声优", "Voice actress", "声優"),
    releaseDate: text(
      "2007 年 12 月 27 日",
      "December 27, 2007",
      "2007年12月27日",
    ),
    age: 14,
    height: 156,
    weight: 47,
    softwareNote: text(
      "角色设定：14 岁，黄色为代表色。与镜音铃共同收录于同一软件系列。",
      "Character profile: 14 years old, with yellow as his representative color. Len and Rin are included in the same software series.",
      "キャラクター設定：14歳。イメージカラーは黄色。鏡音リンと同じソフトウェアシリーズに収録されています。",
    ),
    portrait: { src: "/portraits/kagamine-len.png", credit: "Art by KEI" },
  },

  {
    id: "megurine-luka",
    themeId: "megurine-luka",
    names: text("巡音流歌", "Megurine Luka", "巡音ルカ"),
    romanizedName: "MEGURINE LUKA",
    category: text("虚拟歌手", "Virtual Singer", "バーチャルシンガー"),
    introduction: text(
      "以粉色长发为特征，支持日语与英语的虚拟歌手。",
      "A pink-haired virtual singer whose software supports Japanese and English.",
      "ピンクの長い髪が特徴で、日本語と英語に対応するバーチャルシンガー。",
    ),
    biography: text(
      "巡音流歌是 Crypton Future Media 推出的虚拟歌手，以粉色长发为主要形象特征。她的 VOCALOID2 歌声合成软件于 2009 年发布，支持日语和英语演唱。",
      "Megurine Luka is a virtual singer developed by Crypton Future Media, known for her long pink hair. Her VOCALOID2 software was released in 2009 and supports both Japanese and English vocals.",
      "巡音ルカはクリプトン・フューチャー・メディアが開発したバーチャルシンガーです。長いピンク色の髪が特徴で、2009年に発売されたVOCALOID2ソフトウェアは日本語と英語の歌唱に対応しています。",
    ),
    voiceSource: "浅川悠",
    voiceSourceRomanized: "Asakawa Yū",
    voiceSourceType: text("声优", "Voice actress", "声優"),
    releaseDate: text(
      "2009 年 1 月 30 日",
      "January 30, 2009",
      "2009年1月30日",
    ),
    age: 20,
    height: 162,
    weight: 45,
    softwareNote: text(
      "角色设定：20 岁，粉色为代表色。歌声合成软件支持日语与英语。",
      "Character profile: 20 years old, with pink as her representative color. The software supports Japanese and English vocals.",
      "キャラクター設定：20歳。イメージカラーはピンク。ソフトウェアは日本語と英語に対応しています。",
    ),
    portrait: { src: "/portraits/megurine-luka.png", credit: "Art by KEI" },
  },

  {
    id: "meiko",
    themeId: "meiko",
    names: text("MEIKO", "MEIKO", "MEIKO"),
    romanizedName: "MEIKO",
    category: text("虚拟歌手", "Virtual Singer", "バーチャルシンガー"),
    introduction: text(
      "以栗色短发和红色服装为标志的女性虚拟歌手。",
      "A female virtual singer known for her chestnut bob and red outfit.",
      "栗色のボブヘアと赤い衣装が印象的な女性バーチャルシンガー。",
    ),
    biography: text(
      "MEIKO 是 Crypton Future Media 推出的女性虚拟歌手，形象以栗色短发和红色服装为特征。她的歌声合成软件于 2004 年发布，是日本语歌声合成软件发展早期的重要作品之一。",
      "MEIKO is a female virtual singer developed by Crypton Future Media, characterized by her chestnut-colored bob and red outfit. Her singing synthesis software was released in 2004 and is an early landmark in Japanese singing synthesis.",
      "MEIKOはクリプトン・フューチャー・メディアが開発した女性バーチャルシンガーです。栗色のボブヘアと赤い衣装が特徴で、歌声合成ソフトウェアは2004年に発売されました。",
    ),
    voiceSource: "拝郷メイコ",
    voiceSourceRomanized: "Haigō Meiko",
    voiceSourceType: text("歌手", "Singer", "歌手"),
    releaseDate: text(
      "2004 年 11 月 5 日",
      "November 5, 2004",
      "2004年11月5日",
    ),
    softwareNote: text(
      "红色为代表色。原始资料未提供年龄、身高与体重设定。",
      "Red is her representative color. No age, height, or weight profile was provided.",
      "イメージカラーは赤。年齢・身長・体重の設定資料は公開されていません。",
    ),
    portrait: { src: "/portraits/meiko.png", credit: "Art by iXima" },
  },

  {
    id: "kaito",
    themeId: "kaito",
    names: text("KAITO", "KAITO", "KAITO"),
    romanizedName: "KAITO",
    category: text("虚拟歌手", "Virtual Singer", "バーチャルシンガー"),
    introduction: text(
      "以深蓝色头发和蓝色长围巾为标志的男性虚拟歌手。",
      "A male virtual singer recognized by his dark-blue hair and long blue scarf.",
      "濃い青色の髪と青いロングマフラーが特徴の男性バーチャルシンガー。",
    ),
    biography: text(
      "KAITO 是 Crypton Future Media 推出的男性虚拟歌手，形象特征是深蓝色头发与蓝色长围巾。他的 VOCALOID 歌声合成软件于 2006 年发布，是日本男性歌声合成软件发展早期的代表作品。",
      "KAITO is a male virtual singer developed by Crypton Future Media, known for his dark-blue hair and long blue scarf. His VOCALOID software was released in 2006 and is an early landmark in Japanese male singing synthesis.",
      "KAITOはクリプトン・フューチャー・メディアが開発した男性バーチャルシンガーです。濃い青色の髪と青いロングマフラーが特徴で、VOCALOIDソフトウェアは2006年に発売されました。",
    ),
    voiceSource: "風雅なおと",
    voiceSourceRomanized: "Fūga Naoto",
    voiceSourceType: text("歌手", "Singer", "歌手"),
    releaseDate: text(
      "2006 年 2 月 17 日",
      "February 17, 2006",
      "2006年2月17日",
    ),
    softwareNote: text(
      "蓝色为代表色。原始资料未提供年龄、身高与体重设定。",
      "Blue is his representative color. No age, height, or weight profile was provided.",
      "イメージカラーは青。年齢・身長・体重の設定資料は公開されていません。",
    ),
    portrait: { src: "/portraits/kaito.png", credit: "Art by iXima" },
  },

  // Vsinger

  {
    id: "luo-tianyi",
    themeId: "luo-tianyi",
    names: text("洛天依", "Luo Tianyi", "洛天依"),
    romanizedName: "LUO TIANYI",
    category: text("Vsinger · 虚拟歌手", "Vsinger · Virtual Singer", "Vsinger · バーチャルシンガー"),
    introduction: text(
      "以天依蓝为代表色，拥有温柔而坚定歌声的中文虚拟歌手。",
      "A Chinese virtual singer known for her gentle yet determined character and sky-blue theme.",
      "天依ブルーをイメージカラーとする、優しさと芯の強さを持つ中国語バーチャルシンガー。",
    ),
    biography: text(
      "洛天依是 Vsinger 旗下的虚拟歌手，也是首个正式推出的 VOCALOID 中文声库角色。她于 2012 年 7 月 12 日发布 VOCALOID3 中文声库，后续推出了 VOCALOID4、VOCALOID5 以及其他歌声合成版本。角色设定为 15 岁，代表色为天依蓝。",
      "Luo Tianyi is a virtual singer under Vsinger and the character associated with the first officially released Chinese VOCALOID voicebank. Her VOCALOID3 Chinese voicebank was released on July 12, 2012, followed by later VOCALOID and other singing synthesis versions. Her character profile lists her as 15 years old, with sky blue as her representative color.",
      "洛天依はVsinger所属のバーチャルシンガーで、初めて正式に発売された中国語VOCALOIDライブラリのキャラクターです。2012年7月12日にVOCALOID3中国語ライブラリが発売され、その後VOCALOID4、VOCALOID5などのバージョンも登場しました。キャラクター設定は15歳、イメージカラーは天依ブルーです。",
    ),
    voiceSource: "山新、鹿乃（日语声库）",
    voiceSourceRomanized: "Shan Xin / Kano",
    voiceSourceType: text("声优", "Voice actresses", "声優"),
    releaseDate: text(
      "2012 年 7 月 12 日（VOCALOID3）",
      "July 12, 2012 (VOCALOID3)",
      "2012年7月12日（VOCALOID3）",
    ),
    age: 15,
    height: 156,
    softwareNote: text(
      "角色设定：15 岁，代表色为天依蓝（#66CCFF）。中文声库声源为山新，日语声库另有鹿乃参与。",
      "Character profile: 15 years old, with sky blue (#66CCFF) as her representative color. The Chinese voice source is Shan Xin; Kano also contributed to the Japanese voicebank.",
      "キャラクター設定：15歳。イメージカラーは天依ブルー（#66CCFF）。中国語音源は山新、日本語音源には鹿乃も参加しています。",
    ),
  },

  {
    id: "yanhe",
    themeId: "yanhe",
    names: text("言和", "Yan He", "言和"),
    romanizedName: "YAN HE",
    category: text("Vsinger · 虚拟歌手", "Vsinger · Virtual Singer", "Vsinger · バーチャルシンガー"),
    introduction: text(
      "拥有清爽中性声线，以薄荷绿为代表色的中文虚拟歌手。",
      "A Chinese virtual singer with a clear, androgynous voice and a mint-green theme.",
      "爽やかで中性的な声が特徴で、ミントグリーンをイメージカラーとする中国語バーチャルシンガー。",
    ),
    biography: text(
      "言和是 Vsinger 旗下的中文虚拟歌手，VOCALOID3 声库于 2013 年 7 月 11 日发布。她拥有清爽帅气的外表与温柔的内心，略带中性的声线能够驾驭摇滚、电子音乐和古风歌曲。她的角色资料没有设定年龄。",
      "Yan He is a Chinese virtual singer under Vsinger. Her VOCALOID3 voicebank was released on July 11, 2013. She is characterized by a cool appearance, a gentle personality, and a slightly androgynous voice suited to rock, electronic music, and traditional-style songs. Her character profile does not specify an age.",
      "言和はVsinger所属の中国語バーチャルシンガーです。VOCALOID3ライブラリは2013年7月11日に発売されました。爽やかな外見と優しい内面、中性的な声が特徴で、ロックやエレクトロ、古風な楽曲にも適しています。キャラクター設定に年齢はありません。",
    ),
    voiceSource: "刘婧荦",
    voiceSourceRomanized: "Liu Jingluo",
    voiceSourceType: text("声优", "Voice actress", "声優"),
    releaseDate: text(
      "2013 年 7 月 11 日（VOCALOID3）",
      "July 11, 2013 (VOCALOID3)",
      "2013年7月11日（VOCALOID3）",
    ),
    height: 170,
    softwareNote: text(
      "年龄未设定，身高 170 cm，代表色为薄荷绿（#00FFCC）。后续推出 VOCALOID5 与 ACE AI 等版本。",
      "No age is specified. Height: 170 cm. Representative color: mint green (#00FFCC). Later versions include VOCALOID5 and ACE AI.",
      "年齢設定なし。身長170cm。イメージカラーはミントグリーン（#00FFCC）。VOCALOID5やACE AIなどのバージョンも展開されています。",
    ),
  },

  {
    id: "yuezheng-ling",
    themeId: "yuezheng-ling",
    names: text("乐正绫", "Yuezheng Ling", "楽正綾"),
    romanizedName: "YUEZHENG LING",
    category: text("Vsinger · 虚拟歌手", "Vsinger · Virtual Singer", "Vsinger · バーチャルシンガー"),
    introduction: text(
      "以红色为代表色，充满活力、擅长摇滚风格的中文虚拟歌手。",
      "A lively Chinese virtual singer with a red theme and a strong affinity for rock music.",
      "赤をイメージカラーとし、活発でロックな楽曲を得意とする中国語バーチャルシンガー。",
    ),
    biography: text(
      "乐正绫是 Vsinger 旗下的中文女性虚拟歌手，VOCALOID3 声库于 2015 年 7 月 17 日发布。她的形象以黑褐色头发和红色代表色为特征，设定为 16 岁。她在角色设定中擅长吉他，也是乐队设定中的主唱。",
      "Yuezheng Ling is a Chinese female virtual singer under Vsinger. Her VOCALOID3 voicebank was released on July 17, 2015. She is characterized by dark brown hair and a vivid red theme, and her character profile lists her as 16 years old. Guitar is her associated instrument, and she is the lead vocalist in the band's character setting.",
      "楽正綾はVsinger所属の中国語女性バーチャルシンガーです。VOCALOID3ライブラリは2015年7月17日に発売されました。黒褐色の髪と赤いイメージカラーが特徴で、キャラクター設定は16歳です。担当楽器はギターで、バンド設定ではボーカルを務めます。",
    ),
    voiceSource: "祈Inory",
    voiceSourceRomanized: "Qi Inory",
    voiceSourceType: text("歌手", "Singer", "歌手"),
    releaseDate: text(
      "2015 年 7 月 17 日（VOCALOID3）",
      "July 17, 2015 (VOCALOID3)",
      "2015年7月17日（VOCALOID3）",
    ),
    age: 16,
    height: 160,
    softwareNote: text(
      "角色设定：16 岁，身高 160 cm，代表色为阿绫红（#EE0000）。后续推出 VOCALOID5 与 ACE AI 等版本。",
      "Character profile: 16 years old, 160 cm tall, with Yuezheng red (#EE0000) as her representative color. Later versions include VOCALOID5 and ACE AI.",
      "キャラクター設定：16歳、身長160cm。イメージカラーは阿綾レッド（#EE0000）。VOCALOID5やACE AIなどのバージョンも展開されています。",
    ),
  },

  {
    id: "yuezheng-longya",
    themeId: "yuezheng-longya",
    names: text("乐正龙牙", "Yuezheng Longya", "楽正龍牙"),
    romanizedName: "YUEZHENG LONGYA",
    category: text("Vsinger · 虚拟歌手", "Vsinger · Virtual Singer", "Vsinger · バーチャルシンガー"),
    introduction: text(
      "以深绿色为代表色，拥有沉稳气质的中文男性虚拟歌手。",
      "A Chinese male virtual singer with a composed personality and a deep teal theme.",
      "深い青緑色をイメージカラーとする、落ち着いた雰囲気の中国語男性バーチャルシンガー。",
    ),
    biography: text(
      "乐正龙牙是 Vsinger 旗下的中文男性虚拟歌手，也是乐正绫的哥哥。VOCALOID4 声库于 2017 年 5 月 10 日发布。他的角色设定为 23 岁，身高 180 cm，代表色为龙牙绿。角色设定中，他是乐队的鼓手。",
      "Yuezheng Longya is a Chinese male virtual singer under Vsinger and the older brother of Yuezheng Ling. His VOCALOID4 voicebank was released on May 10, 2017. His character profile lists him as 23 years old and 180 cm tall, with deep teal as his representative color. He is the drummer in the band's character setting.",
      "楽正龍牙はVsinger所属の中国語男性バーチャルシンガーで、楽正綾の兄です。VOCALOID4ライブラリは2017年5月10日に発売されました。キャラクター設定は23歳、身長180cm。イメージカラーは龍牙グリーンで、バンド設定ではドラムを担当します。",
    ),
    voiceSource: "阿杰",
    voiceSourceRomanized: "A Jie",
    voiceSourceType: text("配音演员", "Voice actor", "声優"),
    releaseDate: text(
      "2017 年 5 月 10 日（VOCALOID4）",
      "May 10, 2017 (VOCALOID4)",
      "2017年5月10日（VOCALOID4）",
    ),
    age: 23,
    height: 180,
    softwareNote: text(
      "角色设定：23 岁，身高 180 cm，代表色为龙牙绿（#006666）。后续推出 ACE AI 版本。",
      "Character profile: 23 years old, 180 cm tall, with deep teal (#006666) as his representative color. An ACE AI version was also released.",
      "キャラクター設定：23歳、身長180cm。イメージカラーは龍牙グリーン（#006666）。ACE AI版も展開されています。",
    ),
  },

  {
    id: "zhengyu-moke",
    themeId: "zhengyu-moke",
    names: text("徵羽摩柯", "Zhiyu Moke", "徵羽摩柯"),
    romanizedName: "ZHIYU MOKE",
    category: text("Vsinger · 虚拟歌手", "Vsinger · Virtual Singer", "Vsinger · バーチャルシンガー"),
    introduction: text(
      "以蓝色为代表色，充满好奇心的中文男性虚拟歌手。",
      "A curious Chinese male virtual singer with a vivid blue theme.",
      "鮮やかな青をイメージカラーとする、好奇心旺盛な中国語男性バーチャルシンガー。",
    ),
    biography: text(
      "徵羽摩柯是 Vsinger 旗下的中文男性虚拟歌手，VOCALOID4 声库于 2018 年 5 月 30 日发布。角色设定为 14 岁，身高 150 cm，代表色为摩柯蓝。设定中，他是一位擅长计算机和键盘演奏的天才少年。",
      "Zhiyu Moke is a Chinese male virtual singer under Vsinger. His VOCALOID4 voicebank was released on May 30, 2018. His character profile lists him as 14 years old and 150 cm tall, with vivid blue as his representative color. He is portrayed as a gifted teenager interested in computers and keyboard performance.",
      "徵羽摩柯はVsinger所属の中国語男性バーチャルシンガーです。VOCALOID4ライブラリは2018年5月30日に発売されました。キャラクター設定は14歳、身長150cm。イメージカラーは摩柯ブルーで、コンピューターやキーボード演奏に長けた天才少年として描かれています。",
    ),
    voiceSource: "苏尚卿",
    voiceSourceRomanized: "Su Shangqing",
    voiceSourceType: text("配音演员", "Voice actor", "声優"),
    releaseDate: text(
      "2018 年 5 月 30 日（VOCALOID4）",
      "May 30, 2018 (VOCALOID4)",
      "2018年5月30日（VOCALOID4）",
    ),
    age: 14,
    height: 150,
    softwareNote: text(
      "角色设定：14 岁，身高 150 cm，代表色为摩柯蓝（#0080FF）。另有 ACE AI 相关版本。",
      "Character profile: 14 years old, 150 cm tall, with vivid blue (#0080FF) as his representative color. An ACE AI version is also available.",
      "キャラクター設定：14歳、身長150cm。イメージカラーは摩柯ブルー（#0080FF）。ACE AI版も展開されています。",
    ),
  },

  {
    id: "mo-qingxian",
    themeId: "mo-qingxian",
    names: text("墨清弦", "Mo Qingxian", "墨清弦"),
    romanizedName: "MO QINGXIAN",
    category: text("Vsinger · 虚拟歌手", "Vsinger · Virtual Singer", "Vsinger · バーチャルシンガー"),
    introduction: text(
      "以明黄色为代表色，拥有优雅气质的中文女性虚拟歌手。",
      "An elegant Chinese female virtual singer with a bright yellow theme.",
      "明るい黄色をイメージカラーとする、優雅な雰囲気の中国語女性バーチャルシンガー。",
    ),
    biography: text(
      "墨清弦是 Vsinger 旗下的中文女性虚拟歌手，VOCALOID4 声库于 2018 年 6 月 14 日发布。她的角色设定为 17 岁，身高 171 cm，代表色为清弦黄。角色设定中，她喜欢古书、诗歌和中国传统乐器。",
      "Mo Qingxian is a Chinese female virtual singer under Vsinger. Her VOCALOID4 voicebank was released on June 14, 2018. Her character profile lists her as 17 years old and 171 cm tall, with bright yellow as her representative color. She is portrayed as someone who enjoys classical books, poetry, and traditional Chinese instruments.",
      "墨清弦はVsinger所属の中国語女性バーチャルシンガーです。VOCALOID4ライブラリは2018年6月14日に発売されました。キャラクター設定は17歳、身長171cm。イメージカラーは清弦イエローで、古書や詩、中国の伝統楽器を好む人物として描かれています。",
    ),
    voiceSource: "冥月",
    voiceSourceRomanized: "Mingyue",
    voiceSourceType: text("歌手", "Singer", "歌手"),
    releaseDate: text(
      "2018 年 6 月 14 日（VOCALOID4）",
      "June 14, 2018 (VOCALOID4)",
      "2018年6月14日（VOCALOID4）",
    ),
    age: 17,
    height: 171,
    softwareNote: text(
      "角色设定：17 岁，身高 171 cm，代表色为清弦黄（#FFFF00）。后续推出 ACE AI 版本。",
      "Character profile: 17 years old, 171 cm tall, with bright yellow (#FFFF00) as her representative color. An ACE AI version was also released.",
      "キャラクター設定：17歳、身長171cm。イメージカラーは清弦イエロー（#FFFF00）。ACE AI版も展開されています。",
    ),
  },
];

export function getSingerById(id: string) {
  return singers.find((singer) => singer.id === id);
}

export function getSingerText<T extends LocalizedText>(
  value: T,
  locale: Locale,
) {
  return value[locale];
}
