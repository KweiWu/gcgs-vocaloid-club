import type { Locale } from "../i18n";

export type GlossaryCategory =
  | "fundamentals"
  | "harmony"
  | "arrangement"
  | "vocal"
  | "production";

export type GlossaryTerm = {
  id: string;
  term: Record<Locale, string>;
  definition: Record<Locale, string>;
  category: GlossaryCategory;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: "frequency",
    term: { "zh-CN": "频率", en: "Frequency", ja: "周波数" },
    definition: {
      "zh-CN": "单位时间内振动或周期重复的次数，单位通常为赫兹（Hz）。",
      en: "The number of vibrations or cycles per second, usually measured in hertz (Hz).",
      ja: "1秒間に繰り返される振動や周期の回数で、通常はヘルツ（Hz）で表します。",
    },
    category: "fundamentals",
  },
  {
    id: "pitch",
    term: { "zh-CN": "音高", en: "Pitch", ja: "音高" },
    definition: {
      "zh-CN": "人耳感知声音高低的属性，与声音的频率密切相关。",
      en: "The perceived highness or lowness of a sound, closely related to its frequency.",
      ja: "音の高さを表す聴覚上の性質で、周波数と密接に関係しています。",
    },
    category: "fundamentals",
  },
  {
    id: "timbre",
    term: { "zh-CN": "音色", en: "Timbre", ja: "音色" },
    definition: {
      "zh-CN": "使不同乐器或声音即使演奏相同音高，也能被听出区别的声音特征。",
      en: "The quality that allows different instruments or voices to sound distinct even at the same pitch.",
      ja: "同じ音高でも楽器や声の違いを聞き分けられる、音の特徴です。",
    },
    category: "fundamentals",
  },
  {
    id: "octave",
    term: { "zh-CN": "八度", en: "Octave", ja: "オクターブ" },
    definition: {
      "zh-CN": "两个音之间频率比为 2:1 的音程。",
      en: "An interval between two notes whose frequencies have a 2:1 ratio.",
      ja: "周波数の比が2対1となる、2つの音の間隔です。",
    },
    category: "fundamentals",
  },
  {
    id: "semitone",
    term: { "zh-CN": "半音", en: "Semitone", ja: "半音" },
    definition: {
      "zh-CN": "十二平均律中相邻两个音之间的最小基本音高距离。",
      en: "The basic smallest pitch step between adjacent notes in twelve-tone equal temperament.",
      ja: "12平均律における、隣り合う音の基本的な最小音程です。",
    },
    category: "fundamentals",
  },
  {
    id: "scale",
    term: { "zh-CN": "音阶", en: "Scale", ja: "音階" },
    definition: {
      "zh-CN": "按照一定音程规律排列的一组音，是旋律和调性的重要基础。",
      en: "A set of notes arranged according to a particular interval pattern, forming a basis for melody and tonality.",
      ja: "特定の音程パターンに従って並べられた音の集まりで、旋律や調性の基礎となります。",
    },
    category: "fundamentals",
  },
  {
    id: "key-signature",
    term: { "zh-CN": "调号", en: "Key Signature", ja: "調号" },
    definition: {
      "zh-CN": "记在五线谱开头的一组升号或降号，用来表示乐曲所采用的调性。",
      en: "Sharps or flats written at the beginning of a staff to indicate the key.",
      ja: "楽譜の冒頭に記され、曲の調性を示すシャープやフラットの組み合わせです。",
    },
    category: "fundamentals",
  },
  {
    id: "tempo",
    term: { "zh-CN": "速度", en: "Tempo", ja: "テンポ" },
    definition: {
      "zh-CN": "音乐进行的快慢，通常使用 BPM 表示。",
      en: "The speed of a musical performance, commonly expressed in BPM.",
      ja: "音楽の進行する速さで、通常はBPMで表します。",
    },
    category: "fundamentals",
  },
  {
    id: "bpm",
    term: { "zh-CN": "BPM", en: "BPM", ja: "BPM" },
    definition: {
      "zh-CN": "Beats Per Minute 的缩写，表示每分钟的拍数。",
      en: "Short for beats per minute, indicating the number of beats in one minute.",
      ja: "Beats Per Minuteの略で、1分間の拍数を表します。",
    },
    category: "fundamentals",
  },
  {
    id: "time-signature",
    term: { "zh-CN": "拍号", en: "Time Signature", ja: "拍子記号" },
    definition: {
      "zh-CN": "用于说明每小节包含多少拍，以及以哪种音符作为基本拍单位的记号。",
      en: "A notation indicating how many beats are in each measure and which note value receives one beat.",
      ja: "1小節の拍数と、基本となる拍の音符の種類を示す記号です。",
    },
    category: "fundamentals",
  },
  {
    id: "interval",
    term: { "zh-CN": "音程", en: "Interval", ja: "音程" },
    definition: {
      "zh-CN": "两个音之间的音高距离。",
      en: "The distance in pitch between two notes.",
      ja: "2つの音の間の高さの隔たりです。",
    },
    category: "fundamentals",
  },
  {
    id: "triad",
    term: { "zh-CN": "三和弦", en: "Triad", ja: "三和音" },
    definition: {
      "zh-CN": "由根音、三音和五音构成的三音和弦。",
      en: "A three-note chord built from a root, third, and fifth.",
      ja: "ルート・3度・5度の3音で構成されるコードです。",
    },
    category: "harmony",
  },
  {
    id: "root",
    term: { "zh-CN": "根音", en: "Root", ja: "ルート音" },
    definition: {
      "zh-CN": "决定和弦基本名称和和声基础的音。",
      en: "The fundamental note that gives a chord its basic name and harmonic foundation.",
      ja: "コードの基本的な名前と和声の土台を決める音です。",
    },
    category: "harmony",
  },
  {
    id: "chord-progression",
    term: { "zh-CN": "和弦进行", en: "Chord Progression", ja: "コード進行" },
    definition: {
      "zh-CN": "按照一定顺序连续出现的一组和弦。",
      en: "A sequence of chords played in a particular order.",
      ja: "特定の順番で連続して演奏されるコードのまとまりです。",
    },
    category: "harmony",
  },
  {
    id: "diatonic-chord",
    term: { "zh-CN": "调内和弦", en: "Diatonic Chord", ja: "ダイアトニックコード" },
    definition: {
      "zh-CN": "仅由当前调式音阶中的音构成的和弦。",
      en: "A chord built exclusively from notes belonging to a particular diatonic scale.",
      ja: "特定のダイアトニックスケールに含まれる音だけで構成されるコードです。",
    },
    category: "harmony",
  },
  {
    id: "inversion",
    term: { "zh-CN": "转位", en: "Inversion", ja: "転回形" },
    definition: {
      "zh-CN": "改变和弦最低音，使和弦构成音以不同排列方式出现。",
      en: "A rearrangement of a chord in which a note other than the root may appear in the bass.",
      ja: "コードの最低音を変え、構成音の並び方を変えることです。",
    },
    category: "harmony",
  },
  {
    id: "melodic-motif",
    term: { "zh-CN": "旋律动机", en: "Melodic Motif", ja: "旋律モチーフ" },
    definition: {
      "zh-CN": "能够被识别和发展的短小旋律或节奏素材。",
      en: "A short, recognizable melodic or rhythmic idea that can be developed.",
      ja: "発展させることができる、短く特徴的な旋律やリズムのアイデアです。",
    },
    category: "harmony",
  },
  {
    id: "cadence",
    term: { "zh-CN": "终止式", en: "Cadence", ja: "終止形" },
    definition: {
      "zh-CN": "用于结束或暂时停顿乐句、乐段的和声进行。",
      en: "A harmonic progression that brings a phrase or section to a close or pause.",
      ja: "フレーズやセクションを終わらせたり、一時的に区切ったりする和声進行です。",
    },
    category: "harmony",
  },
  {
    id: "voice-leading",
    term: { "zh-CN": "声部连接", en: "Voice Leading", ja: "声部連結" },
    definition: {
      "zh-CN": "安排不同声部在和弦变化时平滑移动的方式。",
      en: "The practice of moving individual musical lines smoothly between chords.",
      ja: "コードが変化するとき、各声部を滑らかにつなぐ方法です。",
    },
    category: "harmony",
  },
  {
    id: "arrangement",
    term: { "zh-CN": "编曲", en: "Arrangement", ja: "アレンジ" },
    definition: {
      "zh-CN": "为音乐作品安排乐器、声部、节奏、织体和段落层次的过程。",
      en: "The process of organizing instruments, parts, rhythms, textures, and sections in a musical work.",
      ja: "楽器・パート・リズム・音の重なり・セクションを構成する作業です。",
    },
    category: "arrangement",
  },
  {
    id: "instrumentation",
    term: { "zh-CN": "配器", en: "Instrumentation", ja: "楽器編成" },
    definition: {
      "zh-CN": "为不同乐器分配音乐声部，并考虑其音域和表现特点。",
      en: "The selection and assignment of instruments based on their ranges and expressive qualities.",
      ja: "楽器の音域や表現の特徴を考慮して、パートを割り当てることです。",
    },
    category: "arrangement",
  },
  {
    id: "synthesizer",
    term: { "zh-CN": "合成器", en: "Synthesizer", ja: "シンセサイザー" },
    definition: {
      "zh-CN": "通过电子或数字方式生成、处理声音的乐器或设备。",
      en: "An instrument or device that generates and processes sound electronically or digitally.",
      ja: "電子的またはデジタルな方法で音を生成・加工する楽器や機器です。",
    },
    category: "arrangement",
  },
  {
    id: "oscillator",
    term: { "zh-CN": "振荡器", en: "Oscillator", ja: "オシレーター" },
    definition: {
      "zh-CN": "合成器中用于产生周期性波形的核心模块。",
      en: "A core synthesizer component that generates periodic waveforms.",
      ja: "周期的な波形を生成する、シンセサイザーの主要な構成要素です。",
    },
    category: "arrangement",
  },
  {
    id: "phoneme",
    term: { "zh-CN": "音素", en: "Phoneme", ja: "音素" },
    definition: {
      "zh-CN": "语言中能够区分词语意义的最小语音单位，也是歌声合成发音的重要基础。",
      en: "The smallest sound unit that distinguishes meaning in a language and a key component of synthesized pronunciation.",
      ja: "言語の意味を区別する最小の音声単位で、歌声合成の発音の基礎でもあります。",
    },
    category: "vocal",
  },
  {
    id: "voicebank",
    term: { "zh-CN": "声库", en: "Voicebank", ja: "ボイスバンク" },
    definition: {
      "zh-CN": "歌声合成软件使用的声音数据集合，用于生成特定声音角色的歌声。",
      en: "A collection of voice data used by vocal synthesis software to generate a particular voice.",
      ja: "歌声合成ソフトが特定の声を生成するために使用する音声データの集まりです。",
    },
    category: "vocal",
  },
  {
    id: "portamento",
    term: { "zh-CN": "滑音", en: "Portamento", ja: "ポルタメント" },
    definition: {
      "zh-CN": "从一个音高连续滑向另一个音高的过渡效果。",
      en: "A continuous glide in pitch from one note to another.",
      ja: "ある音高から別の音高へ連続的に移動する効果です。",
    },
    category: "vocal",
  },
  {
    id: "vibrato",
    term: { "zh-CN": "颤音", en: "Vibrato", ja: "ビブラート" },
    definition: {
      "zh-CN": "围绕目标音高进行有规律的细微周期性变化。",
      en: "A regular, subtle periodic variation around a target pitch.",
      ja: "目標の音高を中心に、規則的で細かな変化を加える表現です。",
    },
    category: "vocal",
  },
  {
    id: "daw",
    term: { "zh-CN": "数字音频工作站", en: "Digital Audio Workstation", ja: "DAW（デジタル・オーディオ・ワークステーション）" },
    definition: {
      "zh-CN": "用于录音、编辑、编曲、混音和制作音乐的软件环境。",
      en: "A software environment for recording, editing, arranging, mixing, and producing music.",
      ja: "録音・編集・編曲・ミックス・音楽制作を行うためのソフトウェア環境です。",
    },
    category: "production",
  },
  {
    id: "midi",
    term: { "zh-CN": "MIDI", en: "MIDI", ja: "MIDI" },
    definition: {
      "zh-CN": "用于传输演奏和控制信息的标准，不直接等同于音频波形。",
      en: "A standard for transmitting musical performance and control data, not an audio waveform itself.",
      ja: "演奏や制御の情報を送受信する規格で、音声波形そのものではありません。",
    },
    category: "production",
  },
  {
    id: "equalization",
    term: { "zh-CN": "均衡器", en: "Equalization (EQ)", ja: "イコライザー（EQ）" },
    definition: {
      "zh-CN": "通过调整不同频率成分的增益，改变声音的频谱平衡。",
      en: "The process of changing spectral balance by adjusting the gain of different frequencies.",
      ja: "周波数ごとの音量を調整して、音の周波数バランスを変える処理です。",
    },
    category: "production",
  },
  {
    id: "compression",
    term: { "zh-CN": "压缩", en: "Compression", ja: "コンプレッション" },
    definition: {
      "zh-CN": "通过控制超过阈值的信号电平来缩小动态范围的处理。",
      en: "Processing that reduces dynamic range by controlling signal levels above a threshold.",
      ja: "しきい値を超えた信号のレベルを制御し、ダイナミックレンジを狭める処理です。",
    },
    category: "production",
  },
  {
    id: "reverb",
    term: { "zh-CN": "混响", en: "Reverb", ja: "リバーブ" },
    definition: {
      "zh-CN": "模拟声音在空间中反射和衰减所形成的持续声场。",
      en: "An effect that simulates the reflections and decay of sound in an acoustic space.",
      ja: "空間内での音の反射と減衰を再現するエフェクトです。",
    },
    category: "production",
  },
  {
    id: "mastering",
    term: { "zh-CN": "母带处理", en: "Mastering", ja: "マスタリング" },
    definition: {
      "zh-CN": "在混音完成后，对最终音频进行整体优化并准备发布的过程。",
      en: "The final stage of optimizing a completed mix and preparing it for distribution.",
      ja: "完成したミックスを最終調整し、配信用に仕上げる工程です。",
    },
    category: "production",
  },
];

export function getGlossaryTermById(id: string): GlossaryTerm | undefined {
  return glossaryTerms.find((item) => item.id === id);
}

export function searchGlossary(
  query: string,
  locale: Locale,
): GlossaryTerm[] {
  const normalizedQuery = query.trim().toLocaleLowerCase(locale);

  if (!normalizedQuery) {
    return glossaryTerms;
  }

  return glossaryTerms.filter((item) => {
    const term = item.term[locale].toLocaleLowerCase(locale);
    const definition = item.definition[locale].toLocaleLowerCase(locale);

    return (
      term.includes(normalizedQuery) ||
      definition.includes(normalizedQuery) ||
      item.id.toLocaleLowerCase(locale).includes(normalizedQuery)
    );
  });
}

export function getGlossaryTermsByCategory(
  category: GlossaryCategory,
): GlossaryTerm[] {
  return glossaryTerms.filter((item) => item.category === category);
}
