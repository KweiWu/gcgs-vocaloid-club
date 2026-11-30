import type { Locale } from "../i18n";
import type { CourseLesson, CourseStage, LessonNavigation } from "./types";

type Triple<T> = readonly [zh: T, en: T, ja: T];

function localized<T>(values: Triple<T>): Record<Locale, T> {
  return {
    "zh-CN": values[0],
    en: values[1],
    ja: values[2],
  };
}

function lesson(
  id: string,
  title: Triple<string>,
  description: Triple<string>,
  objectives: Triple<string[]>,
  difficulty: CourseLesson["difficulty"],
  estimatedMinutes: number,
  prerequisites: string[] = [],
): CourseLesson {
  return {
    id,
    title: localized(title),
    description: localized(description),
    objectives: localized(objectives),
    difficulty,
    estimatedMinutes,
    prerequisites,
  };
}

function stage(
  id: string,
  order: number,
  icon: string,
  title: Triple<string>,
  description: Triple<string>,
  learningOutcomes: Triple<string[]>,
  lessons: CourseLesson[],
): CourseStage {
  return {
    id,
    order,
    icon,
    title: localized(title),
    description: localized(description),
    learningOutcomes: localized(learningOutcomes),
    lessons,
  };
}

export const courseStages: CourseStage[] = [
  stage(
    "fundamentals",
    1,
    "music",
    ["音乐基础", "Music Fundamentals", "音楽の基礎"],
    [
      "从声音的物理属性开始，逐步认识音高、音符、节奏、乐谱与调性，为后续作曲和制作打下基础。",
      "Start with the physical properties of sound and build an understanding of pitch, notes, rhythm, notation, and keys.",
      "音の物理的な性質から始め、音高・音符・リズム・楽譜・調性を学び、作曲と制作の土台を築きます。",
    ],
    [
      ["理解声音、频率、音高与音色的关系", "认识音符、八度、节奏和拍号", "能够阅读基础五线谱", "理解音程、音阶、调号与调性"],
      ["Explain the relationship between sound, frequency, pitch, and timbre", "Recognize notes, octaves, rhythm, and time signatures", "Read basic staff notation", "Understand intervals, scales, key signatures, and keys"],
      ["音・周波数・音高・音色の関係を説明できる", "音符・オクターブ・リズム・拍子を理解する", "基本的な五線譜を読める", "音程・音階・調号・調性を理解する"],
    ],
    [
      lesson(
        "sound-and-pitch",
        ["声音、频率与音高", "Sound, Frequency, and Pitch", "音・周波数・音高"],
        [
          "认识声音如何产生，了解频率如何影响音高，以及音色和响度分别代表什么。",
          "Learn how sound is produced and how frequency relates to pitch, while distinguishing timbre from loudness.",
          "音がどのように生まれるかを学び、周波数と音高の関係、音色と音量の違いを理解します。",
        ],
        [
          ["解释振动如何产生声音", "区分频率、音高、音色与响度", "理解赫兹（Hz）的基本含义"],
          ["Explain how vibration produces sound", "Distinguish frequency, pitch, timbre, and loudness", "Understand the basic meaning of hertz (Hz)"],
          ["振動によって音が生まれる仕組みを説明する", "周波数・音高・音色・音量を区別する", "ヘルツ（Hz）の基本的な意味を理解する"],
        ],
        "beginner",
        20,
      ),
      lesson(
        "musical-notes",
        ["音符名称与八度", "Musical Notes and Octaves", "音名とオクターブ"],
        [
          "认识 C、D、E、F、G、A、B 七个基本音名，理解中央 C、半音、全音和八度。",
          "Identify the seven note names and understand middle C, semitones, whole tones, and octaves.",
          "7つの基本音名を覚え、中央ハ・半音・全音・オクターブを理解します。",
        ],
        [
          ["熟悉 C、D、E、F、G、A、B 音名", "找到键盘上的中央 C", "理解半音、全音与八度关系"],
          ["Identify C, D, E, F, G, A, and B", "Locate middle C on a keyboard", "Understand semitone, whole-tone, and octave relationships"],
          ["C・D・E・F・G・A・Bの音名を覚える", "鍵盤上の中央ハを見つける", "半音・全音・オクターブの関係を理解する"],
        ],
        "beginner",
        25,
        ["fundamentals:sound-and-pitch"],
      ),
      lesson(
        "note-values-and-rests",
        ["音符时值与休止符", "Note Values and Rests", "音符の長さと休符"],
        [
          "学习全音符、二分音符、四分音符、八分音符等时值，以及对应的休止符。",
          "Learn whole, half, quarter, and eighth notes, along with their corresponding rests.",
          "全音符・二分音符・四分音符・八分音符と、それぞれに対応する休符を学びます。",
        ],
        [
          ["识别常见音符和休止符", "理解附点与延音线的作用", "计算基本音符组合的时值"],
          ["Recognize common notes and rests", "Understand dots and ties", "Calculate the duration of basic rhythmic combinations"],
          ["よく使われる音符と休符を見分ける", "付点とタイの役割を理解する", "基本的なリズムの長さを計算する"],
        ],
        "beginner",
        25,
        ["fundamentals:musical-notes"],
      ),
      lesson(
        "tempo-and-time-signatures",
        ["速度、BPM 与拍号", "Tempo, BPM, and Time Signatures", "テンポ・BPM・拍子"],
        [
          "理解音乐速度、每分钟拍数（BPM）、小节、拍号和强弱拍的组织方式。",
          "Understand tempo, beats per minute, measures, time signatures, and beat accents.",
          "テンポ・BPM・小節・拍子・強拍と弱拍の仕組みを学びます。",
        ],
        [
          ["解释 BPM 如何表示速度", "读懂 4/4、3/4 和 6/8 等常见拍号", "数出小节中的强拍与弱拍"],
          ["Explain how BPM measures tempo", "Read common meters such as 4/4, 3/4, and 6/8", "Count strong and weak beats within a measure"],
          ["BPMによるテンポの表し方を説明する", "4/4・3/4・6/8などの拍子を読む", "小節内の強拍と弱拍を数える"],
        ],
        "beginner",
        30,
        ["fundamentals:note-values-and-rests"],
      ),
      lesson(
        "staff-notation",
        ["五线谱与谱号", "Staff Notation and Clefs", "五線譜と音部記号"],
        [
          "认识五线谱的线与间、高音谱号、低音谱号，以及音符在谱面上的位置。",
          "Learn staff lines and spaces, treble and bass clefs, and how notes are placed on the staff.",
          "五線譜の線と間、高音部記号・低音部記号、音符の位置を学びます。",
        ],
        [
          ["识别五线谱的线与间", "区分高音谱号和低音谱号", "读写基础音符位置"],
          ["Identify staff lines and spaces", "Distinguish treble and bass clefs", "Read and write basic note positions"],
          ["五線譜の線と間を見分ける", "ト音記号とヘ音記号を区別する", "基本的な音符の位置を読み書きする"],
        ],
        "beginner",
        35,
        ["fundamentals:musical-notes"],
      ),
      lesson(
        "musical-intervals",
        ["音程与音程名称", "Musical Intervals", "音程とその名称"],
        [
          "学习两个音之间的距离，认识纯音程、大音程、小音程及其听觉特点。",
          "Explore the distance between two notes and recognize perfect, major, and minor intervals.",
          "2つの音の距離を学び、完全音程・長音程・短音程とその響きを理解します。",
        ],
        [
          ["计算两个音之间的音程级数", "区分半音数量与音程名称", "通过听觉比较常见音程"],
          ["Count interval numbers between two notes", "Distinguish semitone counts from interval names", "Compare common intervals by ear"],
          ["2つの音の音程の度数を数える", "半音の数と音程名を区別する", "よく使われる音程を聴き比べる"],
        ],
        "elementary",
        35,
        ["fundamentals:musical-notes", "fundamentals:staff-notation"],
      ),
      lesson(
        "major-and-minor-scales",
        ["大调与小调音阶", "Major and Minor Scales", "長音階と短音階"],
        [
          "理解大调与自然小调的音级结构，学习音阶如何形成音乐的调式色彩。",
          "Understand the scale-degree patterns of major and natural minor scales and how they shape musical character.",
          "長音階と自然短音階の音階構造を理解し、調性の響きの違いを学びます。",
        ],
        [
          ["构建 C 大调音阶", "构建自然小调音阶", "比较大调与小调的音程排列和听感"],
          ["Build a C major scale", "Build a natural minor scale", "Compare the interval patterns and sounds of major and minor"],
          ["ハ長調の音階を作る", "自然短音階を作る", "長調と短調の音程配列と響きを比べる"],
        ],
        "elementary",
        35,
        ["fundamentals:musical-intervals"],
      ),
      lesson(
        "keys-and-key-signatures",
        ["调号与调性", "Keys and Key Signatures", "調号と調性"],
        [
          "认识升号、降号、调号与主音，学习判断简单乐曲所处的调性。",
          "Learn sharps, flats, key signatures, and tonics, then identify the keys of simple musical passages.",
          "シャープ・フラット・調号・主音を学び、簡単な楽曲の調性を判別します。",
        ],
        [
          ["识别升号与降号", "理解调号和主音的关系", "判断常见大调与小调调性"],
          ["Recognize sharps and flats", "Understand the relationship between key signatures and tonics", "Identify common major and minor keys"],
          ["シャープとフラットを見分ける", "調号と主音の関係を理解する", "よく使われる長調と短調を判別する"],
        ],
        "elementary",
        40,
        ["fundamentals:major-and-minor-scales"],
      ),
    ],
  ),

  stage(
    "harmony-composition",
    2,
    "piano",
    ["和声与作曲", "Harmony and Composition", "和声と作曲"],
    [
      "从三和弦与调内和弦出发，学习和弦进行、旋律动机、乐句、和声连接与歌曲结构。",
      "Build chords and progressions, then develop melodies, phrases, harmonic movement, and song structures.",
      "三和音とダイアトニックコードから始め、コード進行・旋律モチーフ・フレーズ・曲の構成を学びます。",
    ],
    [
      ["构建并识别常见三和弦与七和弦", "理解调内和弦及流行和弦进行", "创作具有动机和乐句结构的旋律", "设计完整歌曲结构"],
      ["Build and identify triads and seventh chords", "Understand diatonic harmony and pop progressions", "Write melodies with motifs and phrases", "Design a complete song structure"],
      ["三和音と七の和音を作り、聞き分ける", "ダイアトニックコードとポップスの進行を理解する", "モチーフとフレーズを使って旋律を書く", "楽曲全体の構成を設計する"],
    ],
    [
      lesson(
        "triads-and-chord-tones",
        ["三和弦与和弦构成音", "Triads and Chord Tones", "三和音と構成音"],
        [
          "认识根音、三音、五音，学习将音阶中的音叠置成三和弦。",
          "Learn roots, thirds, and fifths, and build triads by stacking notes from a scale.",
          "ルート・3度・5度を学び、音階の音を重ねて三和音を作ります。",
        ],
        [
          ["解释根音、三音和五音", "构建基本三和弦", "识别和弦的构成音"],
          ["Explain roots, thirds, and fifths", "Build basic triads", "Identify the notes that make up a chord"],
          ["ルート・3度・5度を説明する", "基本的な三和音を作る", "コードを構成する音を特定する"],
        ],
        "elementary",
        30,
        ["fundamentals:keys-and-key-signatures"],
      ),
      lesson(
        "major-and-minor-chords",
        ["大三和弦与小三和弦", "Major and Minor Chords", "メジャーコードとマイナーコード"],
        [
          "比较大三和弦与小三和弦的内部音程，理解它们常见的听觉色彩。",
          "Compare the interval structures of major and minor triads and explore their characteristic sounds.",
          "メジャーとマイナーの三和音の音程構造を比べ、それぞれの響きを理解します。",
        ],
        [
          ["构建大三和弦和小三和弦", "通过三音判断和弦性质", "听辨常见大、小三和弦"],
          ["Build major and minor triads", "Determine chord quality from the third", "Recognize common major and minor chords by ear"],
          ["メジャーとマイナーの三和音を作る", "3度の音でコードの種類を判断する", "基本的なメジャー・マイナーコードを聴き分ける"],
        ],
        "elementary",
        30,
        ["harmony-composition:triads-and-chord-tones"],
      ),
      lesson(
        "seventh-chords",
        ["七和弦", "Seventh Chords", "セブンスコード"],
        [
          "在三和弦上加入七音，认识 maj7、m7、7 和 m7♭5 等常见七和弦。",
          "Add a seventh to triads and explore common chord types such as maj7, m7, 7, and m7b5.",
          "三和音に7度を加え、maj7・m7・7・m7♭5などのコードを学びます。",
        ],
        [
          ["理解七和弦的构成方式", "构建常见七和弦", "比较不同七和弦的听觉色彩"],
          ["Understand how seventh chords are built", "Construct common seventh chords", "Compare the sound of different seventh chords"],
          ["セブンスコードの作り方を理解する", "代表的なセブンスコードを作る", "種類ごとの響きを比べる"],
        ],
        "intermediate",
        40,
        ["harmony-composition:major-and-minor-chords"],
      ),
      lesson(
        "diatonic-chords",
        ["调内和弦与级数", "Diatonic Chords and Roman Numerals", "ダイアトニックコードと度数表記"],
        [
          "学习从调式音阶中构建和弦，使用罗马数字理解和弦在调性中的功能。",
          "Build chords from a scale and use Roman numerals to understand their roles within a key.",
          "音階からコードを作り、ローマ数字で調性の中の役割を理解します。",
        ],
        [
          ["构建大调音阶中的七个三和弦", "理解 I、ii、iii、IV、V、vi、vii°", "判断和弦所属的调性"],
          ["Build the seven triads in a major key", "Understand I, ii, iii, IV, V, vi, and vii°", "Identify the key context of a chord"],
          ["長調の7つの三和音を作る", "I・ii・iii・IV・V・vi・vii°を理解する", "コードが属する調性を判断する"],
        ],
        "intermediate",
        40,
        ["harmony-composition:seventh-chords"],
      ),
      lesson(
        "pop-chord-progressions",
        ["流行音乐和弦进行", "Pop Chord Progressions", "ポップスのコード進行"],
        [
          "分析 I–V–vi–IV、vi–IV–I–V 等常见进行，理解和弦顺序如何影响情绪与走向。",
          "Analyze progressions such as I–V–vi–IV and vi–IV–I–V, and explore how chord order shapes musical direction.",
          "I–V–vi–IVやvi–IV–I–Vなどを分析し、コードの順番が曲の印象に与える影響を学びます。",
        ],
        [
          ["读懂常见流行和弦进行", "用级数移调和弦进行", "为简单旋律选择和弦"],
          ["Recognize common pop progressions", "Transpose progressions using scale degrees", "Choose chords for a simple melody"],
          ["よく使われるポップスの進行を理解する", "度数を使ってコード進行を移調する", "簡単な旋律にコードを付ける"],
        ],
        "intermediate",
        40,
        ["harmony-composition:diatonic-chords"],
      ),
      lesson(
        "melodic-motifs-and-phrases",
        ["旋律动机与乐句", "Melodic Motifs and Phrases", "旋律モチーフとフレーズ"],
        [
          "学习用短小动机发展旋律，理解重复、变化、呼吸和乐句之间的关系。",
          "Develop melodies from short motifs and understand repetition, variation, phrasing, and musical breathing.",
          "短いモチーフから旋律を発展させ、反復・変化・フレージングを学びます。",
        ],
        [
          ["识别旋律中的动机", "使用重复、模进和变化发展动机", "组织有呼吸感的乐句"],
          ["Identify motifs in melodies", "Develop motifs through repetition, sequence, and variation", "Shape phrases with a natural sense of breathing"],
          ["旋律の中のモチーフを見つける", "反復・ゼクエンツ・変化でモチーフを発展させる", "自然な呼吸感のあるフレーズを作る"],
        ],
        "intermediate",
        45,
        ["harmony-composition:pop-chord-progressions"],
      ),
      lesson(
        "voice-leading-and-cadences",
        ["和声连接、转位与终止式", "Voice Leading, Inversions, and Cadences", "声部連結・転回形・終止形"],
        [
          "学习让和弦之间平滑移动，认识和弦转位、共同音、导向音和常见终止式。",
          "Learn smooth chord movement through inversions, common tones, leading tones, and common cadences.",
          "転回形・共通音・導音・代表的な終止形を使い、自然なコードのつながりを学びます。",
        ],
        [
          ["理解和弦转位及其标记", "减少和弦连接中的不必要跳进", "识别正格与变格终止"],
          ["Understand chord inversions and their notation", "Reduce unnecessary leaps between chords", "Recognize authentic and plagal cadences"],
          ["コードの転回形と表記を理解する", "コード間の不要な跳躍を減らす", "完全終止と変格終止を見分ける"],
        ],
        "intermediate",
        45,
        ["harmony-composition:melodic-motifs-and-phrases"],
      ),
      lesson(
        "song-forms-and-structure",
        ["歌曲结构与段落设计", "Song Forms and Structure", "楽曲形式と構成"],
        [
          "认识 Intro、Verse、Pre-Chorus、Chorus、Bridge 和 Outro，规划一首歌的整体发展。",
          "Explore intros, verses, pre-choruses, choruses, bridges, and outros to plan a song's overall arc.",
          "イントロ・Aメロ・Bメロ・サビ・ブリッジ・アウトロを理解し、曲全体の展開を設計します。",
        ],
        [
          ["识别常见歌曲段落", "理解段落之间的对比与衔接", "绘制原创歌曲结构草图"],
          ["Identify common song sections", "Understand contrast and transitions between sections", "Create a structural outline for an original song"],
          ["一般的な楽曲セクションを見分ける", "セクション間の対比とつながりを理解する", "オリジナル曲の構成案を作る"],
        ],
        "intermediate",
        40,
        ["harmony-composition:voice-leading-and-cadences"],
      ),
    ],
  ),

  stage(
    "arrangement",
    3,
    "sliders-horizontal",
    ["编曲", "Arrangement", "アレンジ"],
    [
      "学习如何把旋律与和弦扩展成完整伴奏，安排鼓、Bass、键盘、吉他、合成器与人声的层次。",
      "Turn melodies and chords into full arrangements using drums, bass, keys, guitars, synthesizers, and vocal layers.",
      "メロディーとコードを、ドラム・ベース・鍵盤・ギター・シンセ・ボーカルを含む伴奏へ発展させます。",
    ],
    [
      ["编写基础鼓组与节奏型", "理解 Bass 与和弦的配合", "选择音色并安排乐器分工", "完成具有层次和动态的编曲"],
      ["Write basic drum grooves", "Coordinate bass lines with harmony", "Choose sounds and assign instrumental roles", "Create an arrangement with depth and dynamics"],
      ["基本的なドラムパターンを書く", "ベースラインと和声を組み合わせる", "音色を選び、楽器の役割を決める", "奥行きとダイナミクスのある編曲を作る"],
    ],
    [
      lesson(
        "drum-kit-and-grooves",
        ["鼓组与基础律动", "Drum Kits and Basic Grooves", "ドラムセットと基本的なグルーヴ"],
        [
          "认识 Kick、Snare、Hi-hat 等鼓组元素，学习构建常见流行与电子音乐节奏。",
          "Explore kick, snare, and hi-hat sounds and build common pop and electronic grooves.",
          "キック・スネア・ハイハットを理解し、ポップスや電子音楽の基本リズムを作ります。",
        ],
        [
          ["识别常见鼓组音色及其功能", "编写 4/4 基础鼓点", "尝试改变节奏密度和律动"],
          ["Identify common drum sounds and their roles", "Program a basic 4/4 groove", "Experiment with rhythmic density and feel"],
          ["代表的なドラム音色と役割を理解する", "4/4拍子の基本パターンを打ち込む", "リズムの密度とノリを変えてみる"],
        ],
        "elementary",
        35,
        ["harmony-composition:song-forms-and-structure"],
      ),
      lesson(
        "bass-lines-and-low-end",
        ["Bass 线与低频基础", "Bass Lines and the Low End", "ベースラインと低音域"],
        [
          "学习 Bass 如何连接鼓组与和声，认识根音型、经过音和节奏型 Bass。",
          "Learn how bass connects drums and harmony through root-note patterns, passing notes, and rhythmic bass lines.",
          "ベースがドラムと和声をつなぐ役割を学び、ルート音・経過音・リズムパターンを扱います。",
        ],
        [
          ["理解 Bass 与底鼓的配合", "根据和弦根音编写 Bass", "使用经过音连接和弦"],
          ["Understand how bass works with the kick drum", "Write bass lines from chord roots", "Connect chords using passing notes"],
          ["ベースとキックの関係を理解する", "コードのルート音からベースラインを書く", "経過音でコードをつなぐ"],
        ],
        "elementary",
        35,
        ["arrangement:drum-kit-and-grooves"],
      ),
      lesson(
        "keys-guitars-and-strings",
        ["键盘、吉他与弦乐编写", "Writing for Keys, Guitars, and Strings", "鍵盤・ギター・ストリングスのアレンジ"],
        [
          "探索钢琴、合成键盘、吉他和弦乐的常见演奏方式与编曲用途。",
          "Explore common playing techniques and arrangement roles for piano, keyboards, guitars, and strings.",
          "ピアノ・キーボード・ギター・ストリングスの奏法とアレンジ上の役割を学びます。",
        ],
        [
          ["比较不同乐器的音域与表现特点", "为和弦选择合适的演奏织体", "编写简单的弦乐或键盘声部"],
          ["Compare instrument ranges and expressive qualities", "Choose suitable chord voicings", "Write a simple string or keyboard part"],
          ["楽器ごとの音域と表現の特徴を比べる", "コードに合う伴奏の形を選ぶ", "簡単なストリングスまたは鍵盤パートを書く"],
        ],
        "elementary",
        40,
        ["arrangement:bass-lines-and-low-end"],
      ),
      lesson(
        "synthesizer-sound-design",
        ["合成器与音色设计", "Synthesizers and Sound Design", "シンセサイザーと音作り"],
        [
          "认识振荡器、滤波器、包络和低频振荡器，了解常见合成器音色的形成方式。",
          "Learn oscillators, filters, envelopes, and LFOs, and explore how common synthesizer sounds are created.",
          "オシレーター・フィルター・エンベロープ・LFOを学び、シンセサイザーの音作りを理解します。",
        ],
        [
          ["理解振荡器与基础波形", "了解滤波器和包络的作用", "制作简单的 Pad、Lead 或 Bass 音色"],
          ["Understand oscillators and basic waveforms", "Explain the roles of filters and envelopes", "Create a simple pad, lead, or bass sound"],
          ["オシレーターと基本波形を理解する", "フィルターとエンベロープの役割を説明する", "簡単なパッド・リード・ベース音色を作る"],
        ],
        "intermediate",
        45,
        ["arrangement:keys-guitars-and-strings"],
      ),
      lesson(
        "instrumentation-and-roles",
        ["配器与乐器分工", "Instrumentation and Instrument Roles", "楽器編成とパートの役割"],
        [
          "学习如何根据歌曲风格与段落，为不同乐器分配旋律、和声、节奏和装饰任务。",
          "Assign melodic, harmonic, rhythmic, and decorative roles to instruments based on style and song section.",
          "曲調やセクションに合わせて、旋律・和声・リズム・装飾の役割を楽器に割り当てます。",
        ],
        [
          ["区分主旋律、伴奏和装饰声部", "避免不同乐器频繁争抢同一空间", "为歌曲段落设计乐器进出"],
          ["Distinguish lead, accompaniment, and decorative parts", "Avoid unnecessary competition between instruments", "Plan when instruments enter and leave"],
          ["主旋律・伴奏・装飾パートを区別する", "楽器同士が同じ音域で競合するのを避ける", "セクションごとの楽器の出入りを設計する"],
        ],
        "intermediate",
        40,
        ["arrangement:synthesizer-sound-design"],
      ),
      lesson(
        "layers-and-dynamics",
        ["音乐层次、空间与动态", "Musical Layers, Space, and Dynamics", "音の重なり・空間・ダイナミクス"],
        [
          "理解频段、音域、声部密度和动态变化，学习让编曲既丰富又清晰。",
          "Understand frequency ranges, register, arrangement density, and dynamics to create rich yet clear arrangements.",
          "周波数帯域・音域・パートの密度・強弱の変化を理解し、豊かで明瞭な編曲を目指します。",
        ],
        [
          ["识别编曲中拥挤或空缺的区域", "通过音域和节奏安排声部", "使用动态变化建立段落层次"],
          ["Identify crowded or empty areas in an arrangement", "Organize parts by register and rhythm", "Use dynamic changes to shape sections"],
          ["編曲の混雑している部分や空いている部分を見つける", "音域とリズムでパートを整理する", "強弱の変化でセクションにメリハリを付ける"],
        ],
        "intermediate",
        40,
        ["arrangement:instrumentation-and-roles"],
      ),
      lesson(
        "electronic-music-styles",
        ["电子音乐风格与编曲语言", "Electronic Music Styles and Arrangement", "電子音楽のジャンルとアレンジ"],
        [
          "比较 J-Pop、Synth-pop、EDM、Future Bass、Rock 等风格的节奏、音色与编曲习惯。",
          "Compare rhythmic, sonic, and arrangement conventions in J-pop, synth-pop, EDM, future bass, and rock.",
          "J-POP・シンセポップ・EDM・フューチャーベース・ロックなどのリズムや音色を比較します。",
        ],
        [
          ["识别不同风格的典型节奏和音色", "分析风格与速度、音色选择的关系", "为同一段旋律尝试不同风格"],
          ["Identify characteristic grooves and sounds across styles", "Relate genre to tempo and sound choices", "Arrange the same melody in different styles"],
          ["ジャンルごとの典型的なリズムと音色を見分ける", "ジャンルとテンポ・音色選択の関係を分析する", "同じメロディーを異なるスタイルで編曲する"],
        ],
        "intermediate",
        45,
        ["arrangement:layers-and-dynamics"],
      ),
      lesson(
        "vocaloid-song-arrangement",
        ["Vocaloid 歌曲编曲案例", "Arranging a Vocaloid Song", "ボカロ曲のアレンジ実践"],
        [
          "结合 Vocaloid 歌曲案例，分析主唱、伴奏、过门、间奏和高潮段落的安排。",
          "Analyze vocal leads, backing tracks, fills, interludes, and climaxes in a Vocaloid-style arrangement.",
          "ボカロ曲の事例を通して、ボーカル・伴奏・フィル・間奏・サビの構成を分析します。",
        ],
        [
          ["拆解一首 Vocaloid 风格歌曲的声部", "分析主唱与伴奏之间的空间", "完成一段原创 Vocaloid 风格编曲草案"],
          ["Break down the parts of a Vocaloid-style song", "Analyze the space between lead vocals and accompaniment", "Create a draft of an original Vocaloid-style arrangement"],
          ["ボカロ曲の各パートを分析する", "ボーカルと伴奏の空間的な関係を分析する", "オリジナルのボカロ風アレンジ案を作る"],
        ],
        "intermediate",
        50,
        ["arrangement:electronic-music-styles"],
      ),
    ],
  ),

  stage(
    "vocal-tuning",
    4,
    "mic-2",
    ["Vocaloid 调声", "Vocaloid Tuning", "VOCALOIDの調声"],
    [
      "从歌声合成原理开始，学习音符输入、音素、发音、音高曲线、表情参数与多语言调声。",
      "Learn vocal synthesis, note editing, phonemes, pronunciation, pitch curves, expression controls, and multilingual tuning.",
      "歌声合成の仕組みから始め、ノート入力・音素・発音・ピッチ・表情パラメーター・多言語調声を学びます。",
    ],
    [
      ["理解歌声合成软件的基本工作流程", "编辑音符、音素与发音", "设计自然的音高和表情变化", "掌握多语言调声的基础方法"],
      ["Understand the workflow of vocal synthesis software", "Edit notes, phonemes, and pronunciation", "Shape natural pitch and expression", "Learn the fundamentals of multilingual tuning"],
      ["歌声合成ソフトの基本的な操作手順を理解する", "ノート・音素・発音を編集する", "自然なピッチと表情を作る", "多言語調声の基礎を身につける"],
    ],
    [
      lesson(
        "vocal-synthesis-workflow",
        ["歌声合成原理与软件工作流", "Vocal Synthesis and Software Workflow", "歌声合成の仕組みとソフトの流れ"],
        [
          "了解歌声合成的基本概念，认识 VOCALOID、Synthesizer V 与 ACE Studio 的共同点和差异。",
          "Understand the basics of vocal synthesis and compare the workflows of VOCALOID, Synthesizer V, and ACE Studio.",
          "歌声合成の基本を学び、VOCALOID・Synthesizer V・ACE Studioの共通点と違いを理解します。",
        ],
        [
          ["解释歌声合成的基本流程", "认识音源、声库与编辑器", "比较三类软件的工作流程差异"],
          ["Explain the basic vocal synthesis workflow", "Identify voicebanks, voice databases, and editors", "Compare the workflows of three major software families"],
          ["歌声合成の基本的な流れを説明する", "音源・ボイスバンク・エディターを理解する", "主要な3種類のソフトの操作の違いを比べる"],
        ],
        "beginner",
        35,
        ["arrangement:vocaloid-song-arrangement"],
      ),
      lesson(
        "note-entry-and-pitch-editing",
        ["音符输入与音高编辑", "Note Entry and Pitch Editing", "ノート入力とピッチ編集"],
        [
          "学习在歌声合成编辑器中输入音符、设置时值、调整音高并组织旋律。",
          "Enter notes in a vocal editor, set durations, adjust pitches, and organize a melody.",
          "歌声合成エディターでノートを入力し、長さと音高を調整して旋律を組み立てます。",
        ],
        [
          ["输入并移动音符", "调整音符长度和量化", "检查旋律与节拍的对应关系"],
          ["Enter and move notes", "Adjust note lengths and quantization", "Check how notes align with the beat"],
          ["ノートを入力して移動する", "ノートの長さとクオンタイズを調整する", "ノートと拍の位置関係を確認する"],
        ],
        "beginner",
        35,
        ["vocal-tuning:vocal-synthesis-workflow"],
      ),
      lesson(
        "phonemes-and-pronunciation",
        ["音素与发音编辑", "Phonemes and Pronunciation", "音素と発音の編集"],
        [
          "理解音素如何组成歌词发音，学习检查和修正歌声合成中的发音问题。",
          "Understand how phonemes form sung words and learn to inspect and correct pronunciation issues.",
          "音素が歌詞の発音をどのように構成するかを理解し、発音の問題を修正します。",
        ],
        [
          ["区分文字、音节与音素", "检查音素拆分是否合理", "修正常见的发音错误"],
          ["Distinguish text, syllables, and phonemes", "Check whether phoneme segmentation is appropriate", "Correct common pronunciation problems"],
          ["文字・音節・音素を区別する", "音素の分割が適切か確認する", "よくある発音の問題を修正する"],
        ],
        "elementary",
        40,
        ["vocal-tuning:note-entry-and-pitch-editing"],
      ),
      lesson(
        "consonants-and-vowels",
        ["辅音、元音与连读", "Consonants, Vowels, and Transitions", "子音・母音・音のつながり"],
        [
          "分析辅音起音、元音延续和音节连接，改善歌词清晰度与演唱连贯性。",
          "Shape consonant attacks, sustained vowels, and syllable transitions for clearer and smoother vocals.",
          "子音の立ち上がり・母音の伸ばし方・音節間のつながりを調整し、歌声を自然にします。",
        ],
        [
          ["识别辅音与元音在歌声中的作用", "调整辅音起音和元音长度", "改善连续音节的衔接"],
          ["Identify the roles of consonants and vowels in singing", "Adjust consonant attacks and vowel lengths", "Improve transitions between syllables"],
          ["歌声における子音と母音の役割を理解する", "子音の立ち上がりと母音の長さを調整する", "音節間のつながりを改善する"],
        ],
        "elementary",
        40,
        ["vocal-tuning:phonemes-and-pronunciation"],
      ),
      lesson(
        "pitch-curves-and-portamento",
        ["音高曲线、滑音与音准", "Pitch Curves, Portamento, and Intonation", "ピッチカーブ・ポルタメント・音程"],
        [
          "学习编辑音高曲线、滑音和音符过渡，让旋律更自然或呈现鲜明的风格化表达。",
          "Edit pitch curves, portamento, and note transitions for natural or deliberately stylized vocal performances.",
          "ピッチカーブ・ポルタメント・ノート間の移行を編集し、自然な歌唱や個性的な表現を作ります。",
        ],
        [
          ["理解音高曲线与音符音高的区别", "绘制基础滑音和音高过渡", "避免不必要的音准波动"],
          ["Distinguish pitch curves from note pitches", "Draw basic slides and pitch transitions", "Avoid unintended pitch instability"],
          ["ノートの音高とピッチカーブの違いを理解する", "基本的なスライドと音高変化を描く", "意図しない音程の揺れを避ける"],
        ],
        "intermediate",
        45,
        ["vocal-tuning:consonants-and-vowels"],
      ),
      lesson(
        "expression-and-voice-parameters",
        ["力度、气声、颤音与表情参数", "Dynamics, Breathiness, Vibrato, and Expression", "強弱・ブレス・ビブラート・表情"],
        [
          "认识不同软件中的力度、气声、明亮度、颤音等参数，学习控制演唱表现。",
          "Explore dynamics, breathiness, brightness, vibrato, and other expression controls across vocal synthesis tools.",
          "各ソフトの強弱・ブレス・明るさ・ビブラートなどのパラメーターを使い、歌唱表現を調整します。",
        ],
        [
          ["理解常见表情参数的作用", "控制力度与气声变化", "为长音设计自然颤音"],
          ["Understand common vocal expression parameters", "Control dynamics and breathiness", "Create natural vibrato on sustained notes"],
          ["代表的な歌唱表現パラメーターの役割を理解する", "強弱とブレスを調整する", "伸ばす音に自然なビブラートを加える"],
        ],
        "intermediate",
        45,
        ["vocal-tuning:pitch-curves-and-portamento"],
      ),
      lesson(
        "emotional-vocal-performance",
        ["情感表达与演唱细节", "Emotional Expression and Vocal Performance", "感情表現と歌唱の細部"],
        [
          "结合歌词语义、旋律走向和歌曲段落，设计重音、停顿、呼吸和细微的演唱变化。",
          "Use lyric meaning, melodic direction, and song sections to shape accents, pauses, breaths, and expressive details.",
          "歌詞の意味・旋律の流れ・曲の構成に合わせ、アクセント・休止・ブレス・細かな表現を設計します。",
        ],
        [
          ["分析歌词的情绪重点", "为乐句安排重音与呼吸", "让主歌和副歌呈现不同演唱状态"],
          ["Analyze emotional emphasis in lyrics", "Plan accents and breaths across phrases", "Create contrasting vocal performances for verses and choruses"],
          ["歌詞の感情的なポイントを分析する", "フレーズごとにアクセントとブレスを配置する", "Aメロとサビで異なる歌唱表現を作る"],
        ],
        "advanced",
        45,
        ["vocal-tuning:expression-and-voice-parameters"],
      ),
      lesson(
        "multilingual-vocal-tuning",
        ["多语言调声与跨软件差异", "Multilingual Tuning and Software Differences", "多言語調声とソフトごとの違い"],
        [
          "了解中文、日文和英文歌词的发音特点，并比较不同歌声合成软件的音素系统与编辑方式。",
          "Explore pronunciation in Chinese, Japanese, and English, while comparing phoneme systems and editing methods across tools.",
          "中国語・日本語・英語の発音の特徴を学び、歌声合成ソフトごとの音素体系と編集方法を比較します。",
        ],
        [
          ["识别中、日、英歌词的发音差异", "检查不同语言的音素映射", "理解 VOCALOID、Synthesizer V 与 ACE Studio 的操作差异"],
          ["Identify pronunciation differences in Chinese, Japanese, and English", "Check phoneme mapping across languages", "Explain workflow differences among VOCALOID, Synthesizer V, and ACE Studio"],
          ["中国語・日本語・英語の発音の違いを見分ける", "言語ごとの音素対応を確認する", "VOCALOID・Synthesizer V・ACE Studioの操作の違いを説明する"],
        ],
        "advanced",
        50,
        ["vocal-tuning:emotional-vocal-performance"],
      ),
    ],
  ),

  stage(
    "music-production",
    5,
    "audio-waveform",
    ["音乐制作", "Music Production", "音楽制作"],
    [
      "从 DAW 工作流程开始，学习 MIDI、音频、录音基础、效果器、混音、母带与最终导出。",
      "Build a production workflow in a DAW, covering MIDI, audio, recording, effects, mixing, mastering, and export.",
      "DAWの基本操作から、MIDI・オーディオ・録音・エフェクト・ミックス・マスタリング・書き出しまで学びます。",
    ],
    [
      ["熟悉 DAW 的基本工作区与工程管理", "理解 MIDI、音频和数字音频参数", "使用 EQ、压缩、混响和延迟", "完成基础混音、母带和成品导出"],
      ["Navigate a DAW and manage projects", "Understand MIDI, audio, and digital audio settings", "Use EQ, compression, reverb, and delay", "Complete basic mixing, mastering, and final export"],
      ["DAWの画面とプロジェクト管理に慣れる", "MIDI・オーディオ・デジタル音声の設定を理解する", "EQ・コンプレッサー・リバーブ・ディレイを使う", "基本的なミックス・マスタリング・書き出しを行う"],
    ],
    [
      lesson(
        "daw-basics-and-workflow",
        ["DAW 基础与工程工作流", "DAW Basics and Project Workflow", "DAWの基礎とプロジェクト管理"],
        [
          "认识数字音频工作站的轨道、钢琴卷帘、混音器、时间线和工程文件。",
          "Explore tracks, piano rolls, mixers, timelines, and project files in a digital audio workstation.",
          "DAWのトラック・ピアノロール・ミキサー・タイムライン・プロジェクトファイルを学びます。",
        ],
        [
          ["认识 DAW 的主要界面区域", "创建轨道并组织工程", "保存、备份和整理项目文件"],
          ["Identify the main areas of a DAW", "Create tracks and organize a project", "Save, back up, and organize project files"],
          ["DAWの主な画面構成を理解する", "トラックを作成してプロジェクトを整理する", "プロジェクトを保存・バックアップする"],
        ],
        "beginner",
        35,
        ["vocal-tuning:multilingual-vocal-tuning"],
      ),
      lesson(
        "midi-and-audio",
        ["MIDI 与音频基础", "MIDI and Audio Fundamentals", "MIDIとオーディオの基礎"],
        [
          "理解 MIDI 记录的是演奏控制信息，而音频记录的是实际声音波形。",
          "Understand that MIDI stores performance instructions while audio stores recorded sound waves.",
          "MIDIは演奏情報を、オーディオは実際の音の波形を記録することを理解します。",
        ],
        [
          ["解释 MIDI 与音频的区别", "创建并编辑 MIDI 片段", "导入和整理音频素材"],
          ["Explain the difference between MIDI and audio", "Create and edit MIDI clips", "Import and organize audio assets"],
          ["MIDIとオーディオの違いを説明する", "MIDIクリップを作成・編集する", "オーディオ素材を読み込んで整理する"],
        ],
        "beginner",
        35,
        ["music-production:daw-basics-and-workflow"],
      ),
      lesson(
        "digital-audio-formats",
        ["采样率、位深与音频格式", "Sample Rate, Bit Depth, and Audio Formats", "サンプルレート・ビット深度・音声形式"],
        [
          "了解数字音频的采样率、位深、比特率与常见文件格式，以及它们对文件大小和质量的影响。",
          "Learn how sample rate, bit depth, bitrate, and common formats affect audio quality and file size.",
          "サンプルレート・ビット深度・ビットレート・音声形式が音質とファイルサイズに与える影響を学びます。",
        ],
        [
          ["区分采样率与位深", "理解 WAV、MP3、FLAC 等格式的特点", "为不同用途选择合适的导出格式"],
          ["Distinguish sample rate from bit depth", "Understand WAV, MP3, FLAC, and other formats", "Choose export formats for different purposes"],
          ["サンプルレートとビット深度を区別する", "WAV・MP3・FLACなどの特徴を理解する", "用途に合った書き出し形式を選ぶ"],
        ],
        "elementary",
        35,
        ["music-production:midi-and-audio"],
      ),
      lesson(
        "equalization",
        ["均衡器 EQ", "Equalization (EQ)", "イコライザー（EQ）"],
        [
          "学习频率、滤波器、削减与提升，使用 EQ 为不同声部腾出空间。",
          "Explore frequency ranges, filters, cuts, and boosts to make room for different parts in a mix.",
          "周波数帯域・フィルター・カット・ブーストを学び、ミックス内の各パートに居場所を作ります。",
        ],
        [
          ["识别低频、中频和高频", "使用高通与低通滤波器", "通过削减频率改善声部清晰度"],
          ["Identify low, mid, and high frequency ranges", "Use high-pass and low-pass filters", "Improve clarity through targeted frequency cuts"],
          ["低域・中域・高域を見分ける", "ハイパス・ローパスフィルターを使う", "必要な帯域を整理して各パートを明瞭にする"],
        ],
        "elementary",
        40,
        ["music-production:digital-audio-formats"],
      ),
      lesson(
        "compression-and-dynamics",
        ["压缩器与动态控制", "Compression and Dynamic Control", "コンプレッサーとダイナミクス"],
        [
          "认识阈值、压缩比、起音、释放和增益补偿，理解压缩器如何控制动态。",
          "Learn threshold, ratio, attack, release, and makeup gain to understand dynamic compression.",
          "スレッショルド・レシオ・アタック・リリース・メイクアップゲインを学び、ダイナミクスを制御します。",
        ],
        [
          ["解释压缩器的主要参数", "判断何时需要动态控制", "进行基础压缩并比较处理前后"],
          ["Explain the main compressor controls", "Recognize when dynamic control is needed", "Apply basic compression and compare before and after"],
          ["コンプレッサーの主なパラメーターを説明する", "ダイナミクス制御が必要な場面を判断する", "基本的な圧縮を行い、処理前後を比べる"],
        ],
        "intermediate",
        45,
        ["music-production:equalization"],
      ),
      lesson(
        "reverb-and-delay",
        ["混响与延迟效果", "Reverb and Delay", "リバーブとディレイ"],
        [
          "理解空间反射、混响时间、预延迟与回声反馈，学习为人声和乐器添加空间感。",
          "Understand reflections, reverb time, pre-delay, and delay feedback to add space to vocals and instruments.",
          "反射音・残響時間・プリディレイ・フィードバックを理解し、ボーカルや楽器に空間を加えます。",
        ],
        [
          ["区分混响与延迟", "调整湿干比例和时间参数", "为不同声部设计合适的空间感"],
          ["Distinguish reverb from delay", "Adjust wet/dry balance and timing", "Choose suitable spatial effects for different parts"],
          ["リバーブとディレイを区別する", "ウェット／ドライ比率と時間を調整する", "パートに合った空間系エフェクトを選ぶ"],
        ],
        "intermediate",
        40,
        ["music-production:compression-and-dynamics"],
      ),
      lesson(
        "mixing-and-stereo-image",
        ["混音、声像与音量平衡", "Mixing, Stereo Image, and Balance", "ミックス・定位・音量バランス"],
        [
          "学习轨道增益、推子平衡、声像定位和总线处理，让整首歌曲清晰、稳定且有层次。",
          "Use track gain, fader balance, panning, and buses to create a clear and cohesive mix.",
          "トラックゲイン・フェーダー・パンニング・バス処理を使い、明瞭でまとまりのあるミックスを作ります。",
        ],
        [
          ["建立基础音量平衡", "使用声像安排左右空间", "检查频段遮蔽与动态问题", "进行整体混音检查"],
          ["Establish a basic volume balance", "Use panning to organize stereo space", "Check frequency masking and dynamic issues", "Review the mix as a whole"],
          ["基本的な音量バランスを整える", "パンニングで左右の空間を配置する", "周波数のマスキングとダイナミクスの問題を確認する", "ミックス全体をチェックする"],
        ],
        "intermediate",
        50,
        ["music-production:reverb-and-delay"],
      ),
      lesson(
        "mastering-export-and-release",
        ["母带处理、导出与发布", "Mastering, Export, and Release", "マスタリング・書き出し・公開"],
        [
          "了解母带处理的目标、响度与峰值，学习检查最终文件并准备发布所需素材。",
          "Understand mastering goals, loudness, and peaks, then check final files and prepare release assets.",
          "マスタリングの目的・ラウドネス・ピークを理解し、最終ファイルと公開用素材を準備します。",
        ],
        [
          ["区分混音与母带处理", "检查峰值、响度和削波", "按目标平台导出音频", "整理歌曲标题、封面和发布信息"],
          ["Distinguish mixing from mastering", "Check peaks, loudness, and clipping", "Export audio for the intended platform", "Prepare titles, artwork, and release information"],
          ["ミックスとマスタリングの違いを理解する", "ピーク・ラウドネス・クリッピングを確認する", "公開先に合わせて音声を書き出す", "曲名・アートワーク・公開情報を準備する"],
        ],
        "advanced",
        45,
        ["music-production:mixing-and-stereo-image"],
      ),
    ],
  ),

  stage(
    "practical-projects",
    6,
    "folder-kanban",
    ["实战创作", "Practical Projects", "実践プロジェクト"],
    [
      "把前五个阶段的知识整合起来，完成从创意、旋律、和声、编曲、调声到混音导出的原创歌曲。",
      "Combine everything learned to create an original song, from concept and melody to arrangement, vocal tuning, mixing, and export.",
      "これまでの学習を統合し、アイデア・旋律・和声・編曲・調声・ミックスまでオリジナル曲を完成させます。",
    ],
    [
      ["形成可执行的原创歌曲企划", "完成旋律和和声草稿", "制作完整伴奏与歌声", "导出并整理最终作品"],
      ["Create a practical concept for an original song", "Complete melody and harmony drafts", "Produce a full arrangement and vocal performance", "Export and organize the finished work"],
      ["実行可能なオリジナル曲の企画を立てる", "旋律と和声の草案を完成させる", "伴奏と歌声を制作する", "完成作品を書き出して整理する"],
    ],
    [
      lesson(
        "project-concept-and-planning",
        ["创作构思与项目规划", "Concept Development and Project Planning", "コンセプト作りと制作計画"],
        [
          "确定歌曲主题、情绪、风格、速度、调性和目标听众，并制定可执行的制作计划。",
          "Define a song's theme, mood, genre, tempo, key, and audience, then create a practical production plan.",
          "曲のテーマ・感情・ジャンル・テンポ・調性・想定リスナーを決め、実行可能な制作計画を立てます。",
        ],
        [
          ["写出歌曲核心概念", "选择风格、速度和调性", "规划段落结构与制作里程碑"],
          ["Write a clear central concept for the song", "Choose a genre, tempo, and key", "Plan the song structure and production milestones"],
          ["曲の中心となるコンセプトを書く", "ジャンル・テンポ・調性を決める", "曲の構成と制作の節目を計画する"],
        ],
        "intermediate",
        40,
        ["music-production:mastering-export-and-release"],
      ),
      lesson(
        "original-melody-writing",
        ["原创旋律创作", "Writing an Original Melody", "オリジナルメロディーの作曲"],
        [
          "根据歌曲概念创作主旋律，使用动机、乐句、节奏变化和音域对比建立记忆点。",
          "Write a lead melody from the song concept using motifs, phrases, rhythmic variation, and register contrast.",
          "曲のコンセプトに合わせ、モチーフ・フレーズ・リズムの変化・音域の対比で印象的な旋律を作ります。",
        ],
        [
          ["创作并记录核心旋律动机", "完成主歌与副歌旋律", "检查旋律与歌词的节奏和音域"],
          ["Create and record a central melodic motif", "Write verse and chorus melodies", "Check the rhythm and range of melody against the lyrics"],
          ["中心となる旋律モチーフを作って記録する", "Aメロとサビの旋律を完成させる", "歌詞と旋律のリズム・音域を確認する"],
        ],
        "intermediate",
        60,
        ["practical-projects:project-concept-and-planning"],
      ),
      lesson(
        "harmony-and-chord-design",
        ["和声设计与和弦配置", "Harmony and Chord Design", "和声設計とコード配置"],
        [
          "为原创旋律选择和弦进行，安排和弦转位、节奏与段落变化，形成完整和声框架。",
          "Choose progressions for the original melody and shape inversions, rhythm, and section changes into a coherent harmonic framework.",
          "オリジナルの旋律にコード進行を付け、転回形・リズム・セクションの変化を設計します。",
        ],
        [
          ["为旋律配置合适的和弦", "设计主歌与副歌的和声对比", "检查和弦与旋律的冲突"],
          ["Choose suitable chords for the melody", "Create harmonic contrast between verse and chorus", "Check for conflicts between melody and harmony"],
          ["旋律に合うコードを選ぶ", "Aメロとサビの和声に対比を作る", "旋律と和声の不自然な衝突を確認する"],
        ],
        "intermediate",
        55,
        ["practical-projects:original-melody-writing"],
      ),
      lesson(
        "full-instrumental-arrangement",
        ["完整伴奏编曲", "Full Instrumental Arrangement", "伴奏全体のアレンジ"],
        [
          "将和声草稿扩展成完整伴奏，完成鼓组、Bass、和弦乐器、主音音色和过门。",
          "Expand the harmonic draft into a full backing track with drums, bass, chordal instruments, lead sounds, and fills.",
          "和声の草案を発展させ、ドラム・ベース・コード楽器・リード音色・フィルを含む伴奏を完成させます。",
        ],
        [
          ["完成鼓组与 Bass 声部", "安排和弦与旋律性乐器", "设计段落过渡和动态变化", "检查编曲层次与空间"],
          ["Complete drum and bass parts", "Arrange chordal and melodic instruments", "Design transitions and dynamic changes", "Review arrangement layers and space"],
          ["ドラムとベースのパートを完成させる", "コード楽器と旋律楽器を配置する", "セクションのつなぎと強弱を設計する", "音の重なりと空間を確認する"],
        ],
        "advanced",
        75,
        ["practical-projects:harmony-and-chord-design"],
      ),
      lesson(
        "vocal-production-and-tuning",
        ["歌声制作与调声", "Vocal Production and Tuning", "歌声制作と調声"],
        [
          "导入原创旋律与歌词，完成音符、音素、音高曲线和表情参数编辑，并将歌声融入伴奏。",
          "Enter the original melody and lyrics, edit notes, phonemes, pitch, and expression, then integrate the vocal into the backing track.",
          "オリジナルの旋律と歌詞を入力し、ノート・音素・ピッチ・表情を編集して伴奏に歌声をなじませます。",
        ],
        [
          ["完成歌词与音符输入", "修正发音、音高和节奏问题", "设计符合歌曲情绪的演唱表现", "将歌声导入 DAW 并整理"],
          ["Enter lyrics and notes", "Correct pronunciation, pitch, and timing issues", "Shape a performance that fits the song's emotion", "Import and organize the vocal in the DAW"],
          ["歌詞とノートを入力する", "発音・音高・タイミングの問題を修正する", "曲の感情に合った歌唱表現を作る", "歌声をDAWに読み込んで整理する"],
        ],
        "advanced",
        75,
        ["practical-projects:full-instrumental-arrangement"],
      ),
      lesson(
        "final-mix-export-and-review",
        ["最终混音、导出与作品复盘", "Final Mix, Export, and Review", "最終ミックス・書き出し・振り返り"],
        [
          "完成原创歌曲的音量平衡、EQ、动态与空间处理，导出最终作品并进行完整复盘。",
          "Finish the song's balance, EQ, dynamics, and spatial processing, export the final version, and review the production process.",
          "音量バランス・EQ・ダイナミクス・空間処理を仕上げ、最終版を書き出して制作過程を振り返ります。",
        ],
        [
          ["完成整体混音并检查问题", "按目标格式导出最终音频", "整理工程、素材与作品信息", "总结创作过程和下一步改进方向"],
          ["Complete the mix and check for issues", "Export the final audio in the intended format", "Organize the project, assets, and release information", "Review the process and identify future improvements"],
          ["ミックスを完成させ、問題がないか確認する", "目的に合った形式で最終音声を書き出す", "プロジェクト・素材・作品情報を整理する", "制作を振り返り、次の改善点を見つける"],
        ],
        "advanced",
        60,
        ["practical-projects:vocal-production-and-tuning"],
      ),
    ],
  ),
];

export function getCourseStageById(stageId: string): CourseStage | undefined {
  return courseStages.find((courseStage) => courseStage.id === stageId);
}

export function getCourseStageByOrder(order: number): CourseStage | undefined {
  return courseStages.find((courseStage) => courseStage.order === order);
}

export function getCourseLessonById(
  stageId: string,
  lessonId: string,
): CourseLesson | undefined {
  return getCourseStageById(stageId)?.lessons.find(
    (courseLesson) => courseLesson.id === lessonId,
  );
}

export function getAllCourseLessons(): CourseLesson[] {
  return courseStages.flatMap((courseStage) => courseStage.lessons);
}

export function getLessonNavigation(
  stageId: string,
  lessonId: string,
): LessonNavigation | null {
  const currentStage = getCourseStageById(stageId);

  if (!currentStage) {
    return null;
  }

  const currentIndex = currentStage.lessons.findIndex(
    (courseLesson) => courseLesson.id === lessonId,
  );

  if (currentIndex === -1) {
    return null;
  }

  return {
    stage: currentStage,
    previous: currentIndex > 0 ? currentStage.lessons[currentIndex - 1] : null,
    next:
      currentIndex < currentStage.lessons.length - 1
        ? currentStage.lessons[currentIndex + 1]
        : null,
  };
}

export function getCourseLessonCount(): number {
  return getAllCourseLessons().length;
}

export function getCourseEstimatedMinutes(): number {
  return getAllCourseLessons().reduce(
    (total, courseLesson) => total + courseLesson.estimatedMinutes,
    0,
  );
}
