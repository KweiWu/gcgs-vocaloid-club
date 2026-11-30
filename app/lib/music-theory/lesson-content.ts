import type { Locale } from "../i18n";
import type { LocalizedList, LocalizedText } from "./types";

export type LessonSection = {
  id: string;
  title: LocalizedText;
  paragraphs: LocalizedList;
  bullets?: LocalizedList;
  example?: {
    title: LocalizedText;
    lines: LocalizedList;
  };
};

export type LessonQuizQuestion = {
  question: LocalizedText;
  options: LocalizedList;
  answerIndex: number;
  explanation: LocalizedText;
};

export type LessonContent = {
  id: string;
  introduction: LocalizedText;
  sections: LessonSection[];
  keyTakeaways: LocalizedList;
  activity: {
    title: LocalizedText;
    instructions: LocalizedList;
    reflection: LocalizedText;
  };
  quiz: LessonQuizQuestion[];
};


// Helpers for concise, consistently localized lesson content.
type LessonTriple = [string, string, string];
type LessonTripleList = [string[], string[], string[]];
type LessonRows = LessonTriple[];

const lessonText = (values: LessonTriple): LocalizedText => ({
  "zh-CN": values[0],
  en: values[1],
  ja: values[2],
});

const lessonList = (
  values: LessonTripleList | LessonTriple[],
): LocalizedList => {
  if (values.length === 3) {
    const localizedValues = values as LessonTripleList;

    return {
      "zh-CN": localizedValues[0],
      en: localizedValues[1],
      ja: localizedValues[2],
    };
  }

  const triples = values as LessonTriple[];

  return {
    "zh-CN": triples.map((item) => item[0]),
    en: triples.map((item) => item[1]),
    ja: triples.map((item) => item[2]),
  };
};

const lessonSection = (
  id: string,
  title: LessonTriple,
  paragraphs: LessonTriple[],
  example?: {
    title: LessonTriple;
    lines: LessonRows;
  },
): LessonSection => ({
  id,
  title: lessonText(title),
  paragraphs: lessonList([
    paragraphs.map((item) => item[0]),
    paragraphs.map((item) => item[1]),
    paragraphs.map((item) => item[2]),
  ]),
  ...(example
    ? {
        example: {
          title: lessonText(example.title),
          lines: lessonList([
            example.lines.map((line) => line[0]),
            example.lines.map((line) => line[1]),
            example.lines.map((line) => line[2]),
          ]),
        },
      }
    : {}),
});

const lessonQuestion = (
  question: LessonTriple,
  options: LessonTripleList | LessonTriple[],
  answerIndex: number,
  explanation: LessonTriple,
): LessonQuizQuestion => ({
  question: lessonText(question),
  options: lessonList(options),
  answerIndex,
  explanation: lessonText(explanation),
});

export const lessonContents: LessonContent[] = [
  {
    id: "sound-and-pitch",

    introduction: {
      "zh-CN":
        "音乐从声音开始。无论是一段钢琴旋律、一首 Vocaloid 歌曲，还是合成器制作出的电子音色，它们都建立在声音的物理特性之上。本课将从声音的产生开始，逐步认识频率、音高、音色与响度，为后续学习音符、音阶和音乐制作打下基础。",
      en:
        "Music begins with sound. Whether it is a piano melody, a Vocaloid song, or an electronic synthesizer tone, every musical sound is built upon physical properties. In this lesson, we will explore how sound is produced and gradually understand frequency, pitch, timbre, and loudness.",
      ja:
        "音楽は音から始まります。ピアノの旋律、ボカロ曲、シンセサイザーで作られた電子音色など、あらゆる音楽は音の物理的な性質に基づいています。このレッスンでは、音の発生から始め、周波数・音高・音色・音量を順番に学びます。",
    },

    sections: [
      {
        id: "how-sound-is-produced",
        title: {
          "zh-CN": "1. 声音是如何产生的？",
          en: "1. How Is Sound Produced?",
          ja: "1. 音はどのように生まれる？",
        },
        paragraphs: {
          "zh-CN": [
            "声音来自物体的振动。当一个物体振动时，它会推动周围的空气，使空气中的粒子产生连续的压力变化。这些变化向外传播，形成声波。",
            "当声波到达我们的耳朵时，耳膜会随之振动。听觉系统将这些振动转换成神经信号，最终让我们感知到声音。",
            "声音需要介质传播，例如空气、水或固体。在真空中没有足够的介质传递普通声波，因此声音无法像在空气中那样传播。",
          ],
          en: [
            "Sound begins with vibration. When an object vibrates, it pushes and pulls on the surrounding air, creating changes in air pressure. These changes travel outward as sound waves.",
            "When sound waves reach our ears, they cause the eardrums to vibrate. Our hearing system converts these vibrations into nerve signals that the brain interprets as sound.",
            "Sound needs a medium to travel through, such as air, water, or a solid material. In a vacuum, ordinary sound waves cannot travel because there is no suitable medium to carry them.",
          ],
          ja: [
            "音は物体の振動から生まれます。物体が振動すると、周囲の空気を押したり引いたりして、空気の圧力に変化が生じます。この変化が音波として周囲に伝わります。",
            "音波が耳に届くと、鼓膜が振動します。聴覚の仕組みがその振動を神経信号に変換し、脳が音として認識します。",
            "音が伝わるには、空気・水・固体などの媒質が必要です。真空には通常の音波を伝える媒質がないため、音は空気中のようには伝わりません。",
          ],
        },
        example: {
          title: {
            "zh-CN": "试着观察身边的声音",
            en: "Observe Sounds Around You",
            ja: "身近な音を観察してみよう",
          },
          lines: {
            "zh-CN": [
              "拨动吉他的琴弦：琴弦振动并带动周围空气。",
              "敲击钢琴琴键：琴槌敲击琴弦，使琴弦振动。",
              "敲击音叉：金属叉臂振动，产生较稳定的声音。",
            ],
            en: [
              "Pluck a guitar string: the string vibrates and moves the surrounding air.",
              "Play a piano key: a hammer strikes a string and makes it vibrate.",
              "Strike a tuning fork: its metal prongs vibrate and produce a relatively steady tone.",
            ],
            ja: [
              "ギターの弦をはじく：弦が振動し、周囲の空気を動かします。",
              "ピアノの鍵盤を弾く：ハンマーが弦を叩き、弦を振動させます。",
              "音叉を叩く：金属部分が振動し、比較的安定した音を出します。",
            ],
          },
        },
      },

      {
        id: "frequency",
        title: {
          "zh-CN": "2. 频率：每秒振动多少次？",
          en: "2. Frequency: How Many Vibrations per Second?",
          ja: "2. 周波数：1秒間に何回振動する？",
        },
        paragraphs: {
          "zh-CN": [
            "频率（Frequency）描述一个周期性振动在一秒钟内重复多少次。频率的单位是赫兹，英文缩写为 Hz。",
            "例如，100 Hz 表示每秒完成 100 次振动；440 Hz 表示每秒完成 440 次振动。频率越高，通常听起来音高越高；频率越低，通常听起来音高越低。",
            "音乐中常用 A4 作为调音参考音，其标准频率通常设为 440 Hz。它是现代音乐调音中非常重要的参考点。",
          ],
          en: [
            "Frequency describes how many times a repeating vibration completes one cycle in one second. Its unit is the hertz, abbreviated as Hz.",
            "For example, 100 Hz means 100 cycles per second, while 440 Hz means 440 cycles per second. A higher frequency is generally perceived as a higher pitch, while a lower frequency is generally perceived as a lower pitch.",
            "A4 is commonly used as a tuning reference in music. Its standard frequency is usually set to 440 Hz, making it an important reference point for modern musical tuning.",
          ],
          ja: [
            "周波数（Frequency）は、周期的な振動が1秒間に何回繰り返されるかを表します。単位はヘルツ（Hz）です。",
            "例えば、100 Hzは1秒間に100回、440 Hzは1秒間に440回振動することを意味します。一般に、周波数が高いほど高い音、低いほど低い音として聞こえます。",
            "音楽では、A4をチューニングの基準音としてよく使用します。標準的な設定では440 Hzで、現代の音楽における重要な基準です。",
          ],
        },
        example: {
          title: {
            "zh-CN": "频率与音高的简单对照",
            en: "A Simple Frequency and Pitch Comparison",
            ja: "周波数と音高の簡単な比較",
          },
          lines: {
            "zh-CN": [
              "110 Hz：较低的声音。",
              "220 Hz：比 110 Hz 高一个八度。",
              "440 Hz：比 220 Hz 再高一个八度。",
              "880 Hz：比 440 Hz 再高一个八度。",
            ],
            en: [
              "110 Hz: a relatively low tone.",
              "220 Hz: one octave above 110 Hz.",
              "440 Hz: one octave above 220 Hz.",
              "880 Hz: one octave above 440 Hz.",
            ],
            ja: [
              "110 Hz：比較的低い音。",
              "220 Hz：110 Hzより1オクターブ高い音。",
              "440 Hz：220 Hzよりさらに1オクターブ高い音。",
              "880 Hz：440 Hzよりさらに1オクターブ高い音。",
            ],
          },
        },
      },

      {
        id: "pitch",
        title: {
          "zh-CN": "3. 音高：我们听到的高音与低音",
          en: "3. Pitch: High and Low Sounds",
          ja: "3. 音高：高い音と低い音",
        },
        paragraphs: {
          "zh-CN": [
            "音高（Pitch）是我们对声音高低的主观听觉感受。频率是可以测量的物理量，而音高是人耳对声音的感知。两者密切相关，但并不完全相同。",
            "当两个声音的频率相差一倍时，它们之间形成一个八度（Octave）。例如，220 Hz 与 440 Hz 相差一个八度。虽然它们听起来一个高、一个低，但通常会让人感觉具有相似的音乐关系。",
            "在实际音乐中，音高不仅与频率有关，也会受到声音强度、音色、听觉环境以及人的听觉特性影响。",
          ],
          en: [
            "Pitch is our subjective perception of how high or low a sound is. Frequency is a measurable physical quantity, while pitch is how our ears and brain perceive a sound. They are closely related, but they are not exactly the same thing.",
            "When one sound has twice the frequency of another, the two sounds are one octave apart. For example, 220 Hz and 440 Hz are separated by one octave. They sound different in height but share a strong musical relationship.",
            "In real musical situations, pitch perception can also be influenced by sound intensity, timbre, listening conditions, and individual hearing characteristics.",
          ],
          ja: [
            "音高（Pitch）は、音が高いか低いかについての主観的な聴覚の感覚です。周波数は測定できる物理量ですが、音高は耳と脳が音をどのように感じるかを表します。両者は密接に関係していますが、完全に同じものではありません。",
            "ある音の周波数が別の音の2倍になると、2つの音の間隔は1オクターブになります。例えば、220 Hzと440 Hzは1オクターブ離れています。高さは異なりますが、音楽的には強い関係があります。",
            "実際の音楽では、音の強さ・音色・聴く環境・個人の聴覚特性なども音高の感じ方に影響することがあります。",
          ],
        },
      },

      {
        id: "timbre",
        title: {
          "zh-CN": "4. 音色：为什么不同乐器听起来不一样？",
          en: "4. Timbre: Why Do Instruments Sound Different?",
          ja: "4. 音色：楽器によって音が違うのはなぜ？",
        },
        paragraphs: {
          "zh-CN": [
            "音色（Timbre）描述声音的特征，使我们能够区分不同的发声来源。即使两个乐器演奏相同音高、相近响度，我们仍然可能听出它们并不相同。",
            "一个声音通常不只包含单一频率。除了基音（Fundamental Frequency），它还可能包含多个泛音（Overtones）或部分音。这些成分的分布、强弱关系和随时间变化的方式，共同影响声音的音色。",
            "声音开始、持续和结束时的变化也很重要。例如，钢琴的声音在敲击后逐渐衰减，而管乐器可以通过持续吹奏维持声音。",
            "在合成器和 Vocaloid 风格音乐中，音色设计是重要的创作手段。振荡器波形、滤波器、包络和效果器都能改变声音的听感。",
          ],
          en: [
            "Timbre describes the character or quality of a sound. It allows us to distinguish different sound sources, even when they play the same pitch at a similar loudness.",
            "A musical sound usually contains more than one frequency. In addition to the fundamental frequency, it may contain overtones or partials. Their distribution, relative strength, and changes over time all contribute to timbre.",
            "The way a sound begins, continues, and ends also matters. For example, a piano note naturally decays after the hammer strikes, while a wind instrument can sustain a tone through continuous airflow.",
            "In synthesizer-based and Vocaloid-style music, sound design is an important creative tool. Oscillator waveforms, filters, envelopes, and effects can all change the character of a sound.",
          ],
          ja: [
            "音色（Timbre）は、音の特徴や質感を表します。同じ高さ、同じくらいの音量で演奏していても、音色によって異なる楽器や音源を聞き分けることができます。",
            "音楽の音には通常、単一の周波数だけでなく、基音（Fundamental Frequency）に加えて倍音（Overtones）や部分音が含まれます。それぞれの分布や強さ、時間による変化が音色に影響します。",
            "音の始まり・持続・終わり方も重要です。例えば、ピアノの音は打鍵後に自然に減衰しますが、管楽器は息を吹き続けることで音を持続できます。",
            "シンセサイザーやボカロ系の音楽では、音作りが重要な表現手段です。オシレーターの波形、フィルター、エンベロープ、エフェクトによって音色を変えることができます。",
          ],
        },
        example: {
          title: {
            "zh-CN": "同一个音，不同的音色",
            en: "The Same Note, Different Timbres",
            ja: "同じ音でも音色は違う",
          },
          lines: {
            "zh-CN": [
              "钢琴演奏 A4。",
              "小提琴演奏 A4。",
              "合成器使用锯齿波演奏 A4。",
              "它们的基频可以相同，但音色仍然不同。",
            ],
            en: [
              "A piano plays A4.",
              "A violin plays A4.",
              "A synthesizer plays A4 using a sawtooth wave.",
              "Their fundamental frequencies can be the same, yet their timbres remain different.",
            ],
            ja: [
              "ピアノでA4を演奏する。",
              "バイオリンでA4を演奏する。",
              "シンセサイザーのノコギリ波でA4を演奏する。",
              "基音が同じでも、音色は異なります。",
            ],
          },
        },
      },

      {
        id: "loudness",
        title: {
          "zh-CN": "5. 响度：声音有多大？",
          en: "5. Loudness: How Loud Is a Sound?",
          ja: "5. 音量：音はどれくらい大きい？",
        },
        paragraphs: {
          "zh-CN": [
            "响度（Loudness）描述我们感受到的声音大小。它与声波的振幅和声压有关，但响度并不只是振幅的简单复制。",
            "分贝（dB）常用于描述声压级或其他音频电平。分贝采用对数尺度，因此数值增加并不意味着声音按照相同倍数增加。",
            "在数字音频制作中，dBFS 用来表示数字信号相对于最大可表示电平的位置。0 dBFS 是数字系统的上限，超过它可能产生削波失真（Clipping）。",
            "制作音乐时，不应只追求更大的音量。合理的音量平衡、动态范围和清晰度同样重要。长时间聆听过大的声音也可能损害听力。",
          ],
          en: [
            "Loudness describes how strong or loud a sound seems to us. It is related to sound-wave amplitude and sound pressure, but perceived loudness is not simply an exact copy of amplitude.",
            "Decibels (dB) are commonly used to describe sound pressure levels and many audio signal levels. The decibel scale is logarithmic, so an increase in the number does not represent an equal linear increase in sound.",
            "In digital audio, dBFS describes a signal level relative to the maximum representable digital level. 0 dBFS is the digital ceiling; exceeding it can cause clipping distortion.",
            "Music production is not simply about making everything louder. Good balance, dynamic range, and clarity are also important. Listening to excessively loud sound for long periods can damage hearing.",
          ],
          ja: [
            "音量（Loudness）は、音がどれくらい大きく聞こえるかを表します。音波の振幅や音圧と関係していますが、感じられる音量は振幅をそのまま反映するわけではありません。",
            "デシベル（dB）は、音圧レベルや音声信号のレベルを表すためによく使われます。デシベルは対数尺度なので、数値の増加は単純な比例関係ではありません。",
            "デジタル音声では、dBFSを使って最大デジタルレベルに対する信号の大きさを表します。0 dBFSが上限であり、それを超えるとクリッピング歪みが発生することがあります。",
            "音楽制作は、すべての音を大きくすることではありません。適切なバランス、ダイナミックレンジ、明瞭さも重要です。また、大きすぎる音を長時間聴くと聴覚に悪影響を与える可能性があります。",
          ],
        },
      },

      {
        id: "putting-it-together",
        title: {
          "zh-CN": "6. 把这些概念联系起来",
          en: "6. Connecting the Concepts",
          ja: "6. それぞれの概念をつなげる",
        },
        paragraphs: {
          "zh-CN": [
            "现在，我们可以用几个不同的概念描述一个声音：频率告诉我们振动有多快；音高描述我们听起来觉得它有多高或多低；音色帮助我们辨认声音的特征；响度描述它听起来有多大。",
            "这些概念彼此相关，却不能互相替代。例如，把钢琴音量调大，不会自动改变它演奏的音符；把合成器音色改成方波，也不一定会改变它的基频。",
            "在接下来的课程中，我们会把这些基础概念应用到具体的音符、八度、节奏和音阶之中。",
          ],
          en: [
            "We can now describe a sound using several different concepts. Frequency tells us how fast the vibration repeats. Pitch describes how high or low it seems. Timbre helps identify its character. Loudness describes how strong it sounds.",
            "These concepts are related, but they are not interchangeable. Turning up a piano does not automatically change the note it plays. Changing a synthesizer to a square-wave sound does not necessarily change its fundamental frequency.",
            "In the following lessons, we will apply these foundations to musical notes, octaves, rhythm, and scales.",
          ],
          ja: [
            "音は複数の概念を使って説明できます。周波数は振動の速さ、音高は高いか低いかという感覚、音色は音の特徴、音量は音の大きさを表します。",
            "これらの概念は関係していますが、互いに置き換えることはできません。ピアノの音量を上げても、演奏する音名が自動的に変わるわけではありません。シンセサイザーの波形を矩形波に変えても、基音が必ず変わるわけではありません。",
            "次のレッスンでは、これらの基礎を音名・オクターブ・リズム・音階に応用します。",
          ],
        },
      },
    ],

    keyTakeaways: {
      "zh-CN": [
        "声音由物体振动产生，并通过介质传播。",
        "频率表示每秒振动的次数，单位是 Hz。",
        "音高是人耳对声音高低的感知，通常与频率密切相关。",
        "音色使我们能够区分不同的乐器和声音来源。",
        "响度描述声音听起来有多大，常见电平单位包括 dB 和 dBFS。",
        "频率、音高、音色和响度是不同的概念，不应混为一谈。",
      ],
      en: [
        "Sound is produced by vibration and travels through a medium.",
        "Frequency measures the number of vibration cycles per second in Hz.",
        "Pitch is the perceived highness or lowness of a sound and is closely related to frequency.",
        "Timbre helps us distinguish instruments and sound sources.",
        "Loudness describes how strong a sound seems; common level units include dB and dBFS.",
        "Frequency, pitch, timbre, and loudness are different concepts and should not be confused.",
      ],
      ja: [
        "音は物体の振動によって生まれ、媒質を通して伝わります。",
        "周波数は1秒間の振動回数を表し、単位はHzです。",
        "音高は音の高低についての知覚であり、周波数と密接に関係しています。",
        "音色によって楽器や音源を聞き分けることができます。",
        "音量は音の大きさを表し、dBやdBFSなどの単位が使われます。",
        "周波数・音高・音色・音量はそれぞれ異なる概念です。",
      ],
    },

    activity: {
      title: {
        "zh-CN": "动手练习：观察不同声音",
        en: "Practical Activity: Observe Different Sounds",
        ja: "実践：さまざまな音を観察する",
      },
      instructions: {
        "zh-CN": [
          "找一段钢琴音频和一段小提琴音频，尽量选择演奏相同音符的片段。",
          "比较两段音频：它们的音高是否相近？音色是否相同？",
          "找一段低音和一段高音，观察它们在听觉上的区别。",
          "如果使用 DAW 或频谱分析工具，观察声音的频谱。尝试找到基频及其上方的泛音。",
          "调整播放音量，再思考：音量变化是否必然意味着音高发生变化？",
        ],
        en: [
          "Find one piano recording and one violin recording. If possible, choose examples playing the same note.",
          "Compare them: are their pitches similar? Do they have the same timbre?",
          "Find one low-pitched sound and one high-pitched sound and compare how they feel.",
          "If you have a DAW or spectrum analyzer, inspect the frequency spectrum and try to identify the fundamental and its overtones.",
          "Change the playback volume and consider whether changing loudness necessarily changes pitch.",
        ],
        ja: [
          "ピアノとバイオリンの音源を1つずつ探します。できれば同じ音名を演奏しているものを選びましょう。",
          "2つの音を比べます。音高は近いでしょうか。音色は同じでしょうか。",
          "低い音と高い音を1つずつ探し、聞こえ方を比べます。",
          "DAWやスペクトラムアナライザーがあれば、周波数スペクトルを観察し、基音と倍音を探してみましょう。",
          "再生音量を変えてみます。音量の変化は必ず音高の変化を意味するでしょうか。",
        ],
      },
      reflection: {
        "zh-CN": "请用自己的话解释：为什么钢琴和小提琴演奏同一个音符时，我们仍然能够听出它们的区别？",
        en:
          "In your own words, explain why we can still distinguish a piano from a violin when they play the same note.",
        ja:
          "同じ音名を演奏していても、ピアノとバイオリンを聞き分けられるのはなぜでしょうか。自分の言葉で説明してみましょう。",
      },
    },

    quiz: [
      {
        question: {
          "zh-CN": "频率 440 Hz 表示什么？",
          en: "What does a frequency of 440 Hz mean?",
          ja: "440 Hzの周波数は何を意味しますか？",
        },
        options: {
          "zh-CN": [
            "声音每秒振动 440 次",
            "声音持续 440 秒",
            "声音的响度为 440 dB",
            "声音包含 440 个乐器",
          ],
          en: [
            "The sound completes 440 vibration cycles per second",
            "The sound lasts 440 seconds",
            "The sound has a loudness of 440 dB",
            "The sound contains 440 instruments",
          ],
          ja: [
            "音が1秒間に440回振動する",
            "音が440秒間続く",
            "音量が440 dBである",
            "440種類の楽器が含まれている",
          ],
        },
        answerIndex: 0,
        explanation: {
          "zh-CN": "正确。赫兹（Hz）表示每秒的周期数，因此 440 Hz 就是每秒 440 次振动。",
          en:
            "Correct. Hertz measures cycles per second, so 440 Hz means 440 vibration cycles every second.",
          ja:
            "正解です。ヘルツ（Hz）は1秒間の周期数を表すため、440 Hzは1秒間に440回振動することを意味します。",
        },
      },
      {
        question: {
          "zh-CN": "哪一个概念主要帮助我们区分钢琴和小提琴的声音？",
          en: "Which concept mainly helps us distinguish a piano from a violin?",
          ja: "ピアノとバイオリンの音を聞き分けるために、最も重要な概念はどれですか？",
        },
        options: {
          "zh-CN": ["频率", "音色", "拍号", "速度"],
          en: ["Frequency", "Timbre", "Time signature", "Tempo"],
          ja: ["周波数", "音色", "拍子", "テンポ"],
        },
        answerIndex: 1,
        explanation: {
          "zh-CN": "正确。音色由声音的频谱特征及其随时间的变化等因素决定，是区分不同声音来源的重要依据。",
          en:
            "Correct. Timbre depends on spectral characteristics and how a sound changes over time. It is a major factor in distinguishing sound sources.",
          ja:
            "正解です。音色は周波数成分や時間による変化などに左右され、異なる音源を聞き分ける重要な要素です。",
        },
      },
      {
        question: {
          "zh-CN": "当声音的频率提高一倍时，通常对应什么音乐关系？",
          en: "What musical relationship usually occurs when a sound's frequency doubles?",
          ja: "音の周波数が2倍になると、通常どのような音楽的関係になりますか？",
        },
        options: {
          "zh-CN": ["一个八度", "一个小节", "一个四分音符", "一个半音"],
          en: ["One octave", "One measure", "One quarter note", "One semitone"],
          ja: ["1オクターブ", "1小節", "4分音符1つ", "半音1つ"],
        },
        answerIndex: 0,
        explanation: {
          "zh-CN": "正确。在通常的音乐调律体系中，频率加倍对应高一个八度。例如 220 Hz 与 440 Hz 相差一个八度。",
          en:
            "Correct. In standard musical tuning systems, doubling frequency corresponds to one octave. For example, 220 Hz and 440 Hz are one octave apart.",
          ja:
            "正解です。一般的な音律では、周波数が2倍になると1オクターブ高くなります。例えば220 Hzと440 Hzは1オクターブ離れています。",
        },
      },
      {
        question: {
          "zh-CN": "在数字音频中，0 dBFS 通常代表什么？",
          en: "What does 0 dBFS usually represent in digital audio?",
          ja: "デジタル音声における0 dBFSは、通常何を表しますか？",
        },
        options: {
          "zh-CN": [
            "数字系统允许的最大电平",
            "绝对静音",
            "标准音高 A4",
            "每秒零次振动",
          ],
          en: [
            "The maximum representable digital level",
            "Absolute silence",
            "The standard pitch A4",
            "Zero vibrations per second",
          ],
          ja: [
            "デジタルシステムで表現できる最大レベル",
            "完全な無音",
            "基準音A4",
            "1秒間に0回の振動",
          ],
        },
        answerIndex: 0,
        explanation: {
          "zh-CN": "正确。0 dBFS 是数字系统的电平上限，超过这个上限可能产生削波失真。",
          en:
            "Correct. 0 dBFS is the digital ceiling. Exceeding this level can cause clipping distortion.",
          ja:
            "正解です。0 dBFSはデジタル音声の上限であり、これを超えるとクリッピング歪みが発生することがあります。",
        },
      },
    ],
  },

  {
    id: "musical-notes",
    introduction: lessonText([
      "音乐音符是记录音高的基本符号。理解 C、D、E 等音名、半音关系和八度，能够帮助我们读谱、弹奏乐器，并准确编辑 MIDI 与 Vocaloid 音符。",
      "Musical notes are the basic symbols used to identify pitches. Understanding note names, semitones, and octaves helps you read notation, play instruments, and edit MIDI or Vocaloid parts accurately.",
      "音符は音高を表す基本的な記号です。音名、半音、オクターブを理解すると、楽譜を読み、楽器を演奏し、MIDIやボカロのノートを正確に編集できるようになります。",
    ]),
    sections: [
      lessonSection("note-names", [
        "1. 十二个基本音名",
        "1. The Twelve Note Names",
        "1. 12の音名",
      ], [
        [
          "现代常见的十二平均律键盘体系使用七个基本字母音名：C、D、E、F、G、A、B。它们对应钢琴上的白键。",
          "The common twelve-tone equal-tempered keyboard system uses seven basic letter names: C, D, E, F, G, A, and B. These correspond to the white keys on a piano.",
          "一般的な12平均律の鍵盤では、C、D、E、F、G、A、Bという7つの基本音名を使います。これらはピアノの白鍵に対応します。",
        ],
        [
          "在相邻基本音名之间，有些距离是全音，有些是半音。E 到 F、B 到 C 是自然的半音，其余相邻白键之间通常相隔全音。",
          "Some adjacent natural notes are a whole tone apart, while others are a semitone apart. E–F and B–C are natural semitone pairs; the other adjacent white-key pairs are whole tones.",
          "隣り合う自然音の間隔には、全音と半音があります。E–FとB–Cは半音で、それ以外の隣接する白鍵の組み合わせは全音です。",
        ],
      ], {
        title: ["钢琴白键顺序", "The White-Key Sequence", "白鍵の並び"],
        lines: [
          ["C → D → E → F → G → A → B → C", "C → D → E → F → G → A → B → C", "C → D → E → F → G → A → B → C"],
          ["E–F 与 B–C 之间只有一个半音。", "E–F and B–C are each one semitone apart.", "E–FとB–Cの間隔はそれぞれ半音です。"],
        ],
      }),
      lessonSection("accidentals", [
        "2. 升号、降号与还原号",
        "2. Sharps, Flats, and Naturals",
        "2. シャープ・フラット・ナチュラル",
      ], [
        [
          "升号 ♯ 将音高提高一个半音，降号 ♭ 将音高降低一个半音，还原号 ♮ 取消当前小节中先前对该音生效的临时升降记号。",
          "A sharp (♯) raises a pitch by one semitone. A flat (♭) lowers it by one semitone. A natural (♮) cancels an applicable accidental earlier in the measure.",
          "シャープ（♯）は音高を半音上げ、フラット（♭）は半音下げます。ナチュラル（♮）は同じ小節内で先に適用された臨時記号を取り消します。",
        ],
        [
          "例如 C♯ 比 C 高半音，B♭ 比 B 低半音。在十二平均律中，C♯ 与 D♭ 通常听起来相同，但它们在乐谱中的拼写和调性功能可能不同。",
          "For example, C♯ is one semitone above C, while B♭ is one semitone below B. In twelve-tone equal temperament, C♯ and D♭ usually sound the same, although their notation and harmonic roles can differ.",
          "例えばC♯はCより半音高く、B♭はBより半音低い音です。12平均律ではC♯とD♭は通常同じ高さですが、楽譜上の表記や調性上の役割は異なる場合があります。",
        ],
      ]),
      lessonSection("octaves", [
        "3. 八度与音高重复",
        "3. Octaves and Pitch Repetition",
        "3. オクターブと音高の反復",
      ], [
        [
          "当一个音的频率变为两倍时，我们听到的音通常被认为高一个八度。例如 A3 为 220 Hz，A4 为 440 Hz，A5 为 880 Hz。",
          "When a frequency doubles, we generally hear the pitch as one octave higher. For example, A3 is 220 Hz, A4 is 440 Hz, and A5 is 880 Hz.",
          "周波数が2倍になると、通常は1オクターブ高い音として聞こえます。例えばA3は220 Hz、A4は440 Hz、A5は880 Hzです。",
        ],
        [
          "八度关系中的音具有相似的音高类别，但处于不同的高低音域。不同软件对中央 C 的编号方式可能不同，因此编辑 MIDI 时应核对软件的八度命名约定。",
          "Octave-related notes share a pitch class but occupy different registers. Software may label middle C differently, so check the octave-numbering convention when editing MIDI.",
          "オクターブ関係にある音は同じ音名の性質を持ちながら、異なる音域にあります。中央Cの番号はソフトによって異なるため、MIDI編集時には表記方式を確認しましょう。",
        ],
      ]),
      lessonSection("enharmonic-spelling", [
        "4. 等音异名与实际应用",
        "4. Enharmonic Equivalents in Practice",
        "4. 異名同音と実際の使い方",
      ], [
        [
          "等音异名是指在特定调律系统中实际音高相同、记谱名称不同的音，例如 F♯ 与 G♭。选择哪种拼写，通常取决于调号、和弦结构和旋律方向。",
          "Enharmonic equivalents are differently named notes that share the same sounding pitch in a given tuning system, such as F♯ and G♭. The preferred spelling depends on the key, chord structure, and melodic context.",
          "異名同音とは、調律上の音高が同じで名前が異なる音のことです。例えばF♯とG♭があります。どちらを使うかは調号、コード、旋律の流れによって決まります。",
        ],
        [
          "在钢琴卷帘窗中，等音异名可能占据同一个键位；在五线谱中，它们却可能位于不同的线或间。正确拼写能让演奏者更容易理解音乐功能。",
          "In a piano roll, enharmonic spellings may occupy the same key position. In staff notation, however, they can appear on different lines or spaces. Clear spelling helps performers understand musical function.",
          "ピアノロールでは異名同音が同じ鍵盤位置に表示されることがありますが、五線譜では異なる線や間に書かれる場合があります。適切な表記は音楽的な役割を理解しやすくします。",
        ],
      ]),
    ],
    keyTakeaways: lessonList([
      ["七个基本音名是 C、D、E、F、G、A、B。", "升号升高半音，降号降低半音，还原号取消适用的临时变化。", "频率加倍对应高一个八度。", "等音异名可能同音，但记谱功能不同。"],
      ["The seven natural note names are C, D, E, F, G, and A, and B.", "Sharps raise, flats lower, and naturals cancel applicable accidentals.", "Doubling frequency produces an octave relationship.", "Enharmonic equivalents can sound alike but serve different notation functions."],
      ["基本音名はC、D、E、F、G、A、Bの7つです。", "シャープは半音上げ、フラットは半音下げ、ナチュラルは適用中の臨時記号を取り消します。", "周波数が2倍になると1オクターブ上になります。", "異名同音は同じ音高でも記譜上の役割が異なる場合があります。"],
    ]),
    activity: {
      title: lessonText(["钢琴音名探索", "Explore Piano Note Names", "ピアノの音名を探そう"]),
      instructions: lessonList([
        ["找到任意一个 C 键，并观察每组两个黑键左侧的白键。", "Find a C key and look for the white key immediately to the left of each group of two black keys.", "Cの鍵盤を見つけ、黒鍵2つのグループのすぐ左にある白鍵を確認しましょう。"],
        ["从 C 开始依次说出 C、D、E、F、G、A、B，再重复到下一个 C。", "Starting from C, name C, D, E, F, G, A, and B, then continue to the next C.", "Cから始めてC、D、E、F、G、A、Bと順に読み、次のCまで続けましょう。"],
        ["记录 C♯、D♭、F♯、G♭ 的位置，并聆听它们与相邻音的关系。", "Locate C♯, D♭, F♯, and G♭, then listen to their relationships with neighboring notes.", "C♯、D♭、F♯、G♭の位置を探し、隣の音との関係を聴き比べましょう。"],
      ]),
      reflection: lessonText(["为什么同一个钢琴键可能有两种不同的音名？", "Why can the same piano key have two different note names?", "なぜ同じ鍵盤に2つの異なる音名が付くことがあるのでしょうか？"]),
    },
    quiz: [
      lessonQuestion(
        ["哪一组自然音之间相隔半音？", "Which pair of natural notes is one semitone apart?", "自然音で半音の間隔になる組み合わせはどれですか？"],
        [["C–D", "E–F", "F–G", "A–B"], ["C–D", "E–F", "F–G", "A–B"], ["C–D", "E–F", "F–G", "A–B"]],
        1,
        ["E 和 F 是相邻自然半音，B 和 C 也是。", "E and F form a natural semitone, as do B and C.", "EとFは自然半音で、BとCも同じです。"],
      ),
      lessonQuestion(
        ["升号 ♯ 的作用是什么？", "What does a sharp (♯) do?", "シャープ（♯）の働きは何ですか？"],
        [["降低半音", "提高半音", "提高八度", "取消拍号"], ["Lower by a semitone", "Raise by a semitone", "Raise by an octave", "Cancel the time signature"], ["半音下げる", "半音上げる", "1オクターブ上げる", "拍子記号を取り消す"]],
        1,
        ["升号将所标记的音提高一个半音。", "A sharp raises the marked note by one semitone.", "シャープは指定された音を半音上げます。"],
      ),
      lessonQuestion(
        ["A4 的频率为 440 Hz，那么 A5 在十二平均律中的频率是多少？", "If A4 is 440 Hz, what is the frequency of A5 in equal temperament?", "A4が440 Hzの場合、12平均律におけるA5の周波数はどれですか？"],
        [["220 Hz", "330 Hz", "440 Hz", "880 Hz"], ["220 Hz", "330 Hz", "440 Hz", "880 Hz"], ["220 Hz", "330 Hz", "440 Hz", "880 Hz"]],
        3,
        ["A5 比 A4 高一个八度，频率加倍为 880 Hz。", "A5 is one octave above A4, so its frequency doubles to 880 Hz.", "A5はA4より1オクターブ高いため、周波数は2倍の880 Hzになります。"],
      ),
      lessonQuestion(
        ["C♯ 与 D♭ 在十二平均律中通常属于什么关系？", "What is the usual relationship between C♯ and D♭ in twelve-tone equal temperament?", "12平均律におけるC♯とD♭の関係は何ですか？"],
        [["相差一个全音", "相差一个八度", "等音异名", "完全不同的音高"], ["A whole tone apart", "An octave apart", "Enharmonic equivalents", "Completely different pitches"], ["全音離れている", "1オクターブ離れている", "異名同音", "まったく異なる音高"]],
        2,
        ["C♯ 与 D♭ 在十二平均律中通常使用同一键位，但拼写功能不同。", "C♯ and D♭ usually share a key in twelve-tone equal temperament, but their spellings have different functions.", "C♯とD♭は12平均律では通常同じ鍵盤位置ですが、表記上の役割は異なります。"],
      ),
    ],
  },

  {
    id: "note-values-and-rests",
    introduction: lessonText([
      "旋律不仅由音高组成，还需要明确每个音持续多久，以及音乐何时保持安静。本课学习常见音符时值、附点、连音线、休止符和节奏细分。",
      "Melody is not only about pitch. Music also depends on how long each note lasts and when silence occurs. This lesson covers note values, dots, ties, rests, and rhythmic subdivisions.",
      "旋律は音高だけでなく、音の長さや音を出さない時間によっても形作られます。このレッスンでは音符の長さ、付点、タイ、休符、リズムの分割を学びます。",
    ]),
    sections: [
      lessonSection("basic-durations", [
        "1. 基本音符时值",
        "1. Basic Note Values",
        "1. 基本的な音符の長さ",
      ], [
        ["在四四拍中，以全音符为四拍的基础参照：二分音符通常占两拍，四分音符占一拍，八分音符占半拍，十六分音符占四分之一拍。实际拍数仍取决于拍号与速度单位。", "In 4/4, a whole note commonly spans four quarter-note beats, a half note two, a quarter note one, an eighth note half a beat, and a sixteenth note a quarter of a beat. Their metric meaning depends on the time signature and beat unit.", "4/4拍子では、全音符は一般に4拍、2分音符は2拍、4分音符は1拍、8分音符は半拍、16分音符は4分の1拍です。実際の拍の意味は拍子記号と拍の単位によって決まります。"],
        ["音符的符尾和符杠帮助表示时值：八分音符有一条符尾或符杠，十六分音符有两条。多个音符可以用符杠连接，便于阅读节奏分组。", "Flags and beams indicate duration: an eighth note has one flag or beam, while a sixteenth note has two. Beaming groups notes to make rhythmic patterns easier to read.", "符尾や連桁は音の長さを示します。8分音符は旗または連桁が1本、16分音符は2本です。複数の音符を連桁でまとめるとリズムを読みやすくなります。"],
      ], {
        title: ["四四拍中的常见时值", "Common Values in 4/4", "4/4拍子での一般的な長さ"],
        lines: [
          ["全音符 = 4 个四分音符", "Whole note = 4 quarter notes", "全音符 = 4分音符4つ分"],
          ["二分音符 = 2 个四分音符", "Half note = 2 quarter notes", "2分音符 = 4分音符2つ分"],
          ["八分音符 = 2 个八分音符组成一拍", "Two eighth notes make one quarter-note beat", "8分音符2つで4分音符1拍分"],
          ["十六分音符 = 4 个十六分音符组成一拍", "Four sixteenth notes make one quarter-note beat", "16分音符4つで4分音符1拍分"],
        ],
      }),
      lessonSection("dots-and-ties", [
        "2. 附点与连音线",
        "2. Dots and Ties",
        "2. 付点とタイ",
      ], [
        ["附点写在音符右侧，使原时值增加一半。例如附点四分音符等于四分音符加八分音符，也就是一拍半（以四分音符为一拍时）。", "A dot to the right of a note adds half of its original value. A dotted quarter note therefore lasts one and a half quarter-note beats.", "音符の右側に付く付点は、元の長さの半分を追加します。付点4分音符は、4分音符1つ半の長さになります。"],
        ["连音线连接相同音高的相邻音符，将它们的时值相加。它常用于跨越小节线延长声音，而不是重新演奏第二个音符。", "A tie connects adjacent notes of the same pitch and combines their durations. It is useful for sustaining a note across a bar line without re-attacking it.", "タイは同じ高さの隣り合う音符を結び、長さを合計します。小節線を越えて音を伸ばすときにも使われ、2つ目の音を弾き直しません。"],
      ]),
      lessonSection("rests-and-silence", [
        "3. 休止符与音乐中的留白",
        "3. Rests and Musical Silence",
        "3. 休符と音楽の余白",
      ], [
        ["休止符表示指定时值内不发出该声部的音。全休止符、二分休止符、四分休止符和更短的休止符分别对应不同长度。", "A rest indicates that a part should remain silent for a specified duration. Whole, half, quarter, and shorter rests represent different lengths of silence.", "休符は、指定された長さの間そのパートが音を出さないことを示します。全休符、2分休符、4分休符などが異なる長さの沈黙を表します。"],
        ["休止不是空白或错误。它能形成切分、呼吸空间、节奏对比，并让不同乐器交替出现。编曲时，适当减少音符有时比持续填满空间更有效。", "A rest is not an error or an empty placeholder. It creates syncopation, breathing room, rhythmic contrast, and opportunities for instruments to take turns. Leaving space can be more effective than filling every moment.", "休符は空欄や間違いではありません。シンコペーション、呼吸する余白、リズムの対比を作り、楽器同士の受け渡しにも役立ちます。常に音を詰め込むより、余白を作る方が効果的な場合があります。"],
      ]),
      lessonSection("subdivision-and-groove", [
        "4. 节奏细分与律动",
        "4. Subdivision and Groove",
        "4. リズムの分割とグルーヴ",
      ], [
        ["节奏细分是把一拍进一步划分为更小单位。常见二分细分产生两个八分音符，四分细分产生四个十六分音符；三连音则把一拍平均分成三份。", "Subdivision divides a beat into smaller units. Duple subdivision creates two eighth notes, four-way subdivision creates four sixteenth notes, and a triplet divides the beat into three equal parts.", "リズムの分割とは、1拍をさらに小さな単位に分けることです。2分割では8分音符2つ、4分割では16分音符4つ、3連符では1拍を均等に3つに分けます。"],
        ["律动来自音符位置、时值、重音和演奏细节之间的关系。相同的节奏型可以因重音、力度和微小时间偏移而产生不同感觉。", "Groove emerges from the relationship between note placement, duration, accents, and performance details. The same rhythmic pattern can feel different through changes in emphasis, dynamics, and timing.", "グルーヴは音符の配置、長さ、アクセント、演奏の細部の関係から生まれます。同じリズムでも強弱やタイミングのわずかな違いで印象が変わります。"],
      ]),
    ],
    keyTakeaways: lessonList([
      ["时值表示音符持续时间，必须结合拍号理解。", "附点增加原时值的一半。", "连音线连接相同音高并合并时值。", "休止符是有意义的节奏组成部分。"],
      ["Note values describe duration and must be interpreted with the meter.", "A dot adds half of the note's original duration.", "A tie combines the durations of notes with the same pitch.", "Rests are meaningful parts of rhythm."],
      ["音符の長さは拍子記号と合わせて理解します。", "付点は元の長さの半分を追加します。", "タイは同じ音高の音符の長さを合計します。", "休符もリズムを構成する重要な要素です。"],
    ]),
    activity: {
      title: lessonText(["制作一小节节奏", "Build a One-Bar Rhythm", "1小節のリズムを作ろう"]),
      instructions: lessonList([
        ["选择四四拍，写出一小节中总计四拍的音符和休止符。", "Choose 4/4 and write one bar containing a total of four beats of notes and rests.", "4/4拍子を選び、音符と休符を合わせて4拍になる1小節を書きましょう。"],
        ["尝试使用附点四分音符、八分音符和四分休止符。", "Try using a dotted quarter note, an eighth note, and a quarter rest.", "付点4分音符、8分音符、4分休符を使ってみましょう。"],
        ["用拍手或节拍器演奏，检查每小节是否准确结束。", "Perform it with claps or a metronome and check that the bar ends at the correct time.", "手拍子やメトロノームで演奏し、小節が正しいタイミングで終わるか確認しましょう。"],
      ]),
      reflection: lessonText(["休止符如何改变你对一段节奏的感受？", "How does a rest change the way you experience a rhythm?", "休符はリズムの感じ方をどのように変えるでしょうか？"]),
    },
    quiz: [
      lessonQuestion(["在四四拍中，一个四分音符通常占几拍？", "In 4/4, how many beats does a quarter note usually receive?", "4/4拍子で4分音符は通常何拍ですか？"], [["半拍", "一拍", "两拍", "四拍"], ["Half a beat", "One beat", "Two beats", "Four beats"], ["半拍", "1拍", "2拍", "4拍"]], 1, ["以四分音符为一拍时，四分音符占一拍。", "When the quarter note is the beat unit, it receives one beat.", "4分音符を拍の単位とする場合、4分音符は1拍です。"]),
      lessonQuestion(["附点四分音符在四分音符为一拍时持续多久？", "How long does a dotted quarter note last when a quarter note is one beat?", "4分音符を1拍としたとき、付点4分音符の長さはどれですか？"], [["一拍", "一拍半", "两拍", "三拍"], ["One beat", "One and a half beats", "Two beats", "Three beats"], ["1拍", "1拍半", "2拍", "3拍"]], 1, ["附点增加原时值的一半，因此是一拍加半拍。", "The dot adds half of one beat, giving one and a half beats.", "付点は元の長さの半分を加えるため、1拍半になります。"]),
      lessonQuestion(["连音线连接哪一种音符？", "Which notes can be connected by a tie?", "タイで結ぶ音符はどれですか？"], [["任意不同音高", "相同音高的相邻音符", "只能连接休止符", "只能连接不同小节的鼓点"], ["Any different pitches", "Adjacent notes of the same pitch", "Only rests", "Only drum hits in different bars"], ["異なる音高の音符", "同じ音高の隣り合う音符", "休符だけ", "異なる小節のドラム音だけ"]], 1, ["连音线连接相同音高的音符，并将时值相加。", "A tie connects notes of the same pitch and adds their durations.", "タイは同じ音高の音符を結び、長さを合計します。"]),
      lessonQuestion(["休止符在音乐中的主要作用是什么？", "What is a primary role of rests in music?", "音楽における休符の主な役割は何ですか？"], [["表示指定时值的静默", "表示音量必须最大", "改变音高", "自动加快速度"], ["Indicate silence for a specified duration", "Require maximum volume", "Change pitch", "Automatically increase tempo"], ["指定された長さの沈黙を示す", "最大音量を指定する", "音高を変える", "自動的にテンポを上げる"]], 0, ["休止符规定某个声部在指定时间内不发声。", "A rest specifies that a part does not sound for a given duration.", "休符は指定された時間、そのパートが音を出さないことを示します。"]),
    ],
  },

  {
    id: "tempo-and-time-signatures",
    introduction: lessonText([
      "速度和拍号决定音乐如何随时间组织。BPM 描述脉冲速度，拍号描述每小节的拍数和拍的单位。理解它们可以帮助你建立稳定节拍、制作鼓组和安排歌曲结构。",
      "Tempo and time signatures organize music in time. BPM describes the pulse rate, while the time signature describes the number and type of beats in each bar. These concepts help you build steady rhythms, program drums, and structure songs.",
      "テンポと拍子記号は音楽を時間の中で整理します。BPMは拍の速さを表し、拍子記号は1小節の拍数と拍の単位を示します。安定したリズムやドラムパターン、楽曲構成を作るために重要です。",
    ]),
    sections: [
      lessonSection("bpm", ["1. BPM 与速度", "1. BPM and Tempo", "1. BPMとテンポ"], [
        ["BPM 是 beats per minute，即每分钟拍数。若四分音符为拍，120 BPM 表示每分钟有 120 个四分音符脉冲，每拍约 0.5 秒。", "BPM means beats per minute. If the quarter note is the beat unit, 120 BPM means 120 quarter-note pulses per minute, or about 0.5 seconds per beat.", "BPMは1分間あたりの拍数です。4分音符を拍の単位とする場合、120 BPMは1分間に120回の4分音符の拍があり、1拍は約0.5秒です。"],
        ["速度不仅影响快慢，也会影响音乐能量和表达。同一首歌可以使用稳定速度，也可以在段落之间改变速度，或通过 ritardando 渐慢、accelerando 渐快。", "Tempo affects not only speed but also energy and expression. A song may keep a steady tempo, change tempo between sections, slow down with ritardando, or speed up with accelerando.", "テンポは速さだけでなく、音楽のエネルギーや表現にも影響します。一定のテンポを保つほか、セクション間で変化させたり、リタルダンドで遅く、アッチェレランドで速くしたりできます。"],
      ], { title: ["速度示例", "Tempo Examples", "テンポの例"], lines: [["60 BPM：每拍约一秒。", "60 BPM: about one second per beat.", "60 BPM：1拍は約1秒。"], ["120 BPM：每拍约半秒。", "120 BPM: about half a second per beat.", "120 BPM：1拍は約0.5秒。"], ["180 BPM：每拍约三分之一秒。", "180 BPM: about one-third of a second per beat.", "180 BPM：1拍は約3分の1秒。"]] }),
      lessonSection("time-signature", ["2. 如何读取拍号", "2. Reading a Time Signature", "2. 拍子記号の読み方"], [
        ["拍号通常写成上下两个数字。上方数字表示每小节包含多少个拍单位，下方数字表示哪一种音符作为记谱单位：4 代表四分音符，8 代表八分音符。", "A time signature is commonly written as two stacked numbers. The top number indicates how many beat units are in a bar; the bottom number identifies the notated unit: 4 means a quarter note and 8 an eighth note.", "拍子記号は通常、上下2つの数字で書きます。上の数字は1小節の拍の数、下の数字は拍の単位となる音符を示します。4は4分音符、8は8分音符です。"],
        ["例如 4/4 表示每小节四个四分音符单位，3/4 表示三个四分音符单位，6/8 表示六个八分音符单位。6/8 常按两个附点四分音符脉冲来感受。", "For example, 4/4 contains four quarter-note units per bar, 3/4 contains three, and 6/8 contains six eighth-note units. 6/8 is often felt as two dotted-quarter pulses.", "例えば4/4は4分音符4つ分、3/4は4分音符3つ分、6/8は8分音符6つ分です。6/8は付点4分音符2拍として感じることもよくあります。"],
      ]),
      lessonSection("common-meters", ["3. 常见拍号与重音", "3. Common Meters and Accents", "3. よく使われる拍子とアクセント"], [
        ["四四拍常见于流行、摇滚和电子音乐，通常强调第一拍，第三拍也可能有次级重音。三四拍常带有圆舞曲感，第一拍较强。", "4/4 is common in pop, rock, and electronic music, often emphasizing beat one, with a possible secondary accent on beat three. 3/4 often has a waltz-like feel with a strong first beat.", "4/4拍子はポップス、ロック、電子音楽でよく使われ、1拍目を強く感じ、3拍目に副次的なアクセントを置くこともあります。3/4はワルツのような感覚で、1拍目が強くなります。"],
        ["六八拍常呈现复合拍子的摆动感。不要只数数字，还要聆听强弱分组；同样的 BPM 数字在不同拍号和脉冲解释下，体感可能不同。", "6/8 often has a compound-meter rocking feel. Listen to the grouping of strong and weak pulses rather than only counting the numbers; the same BPM figure can feel different under different meters and pulse interpretations.", "6/8は複合拍子特有の揺れる感覚を持つことがあります。数字だけでなく強拍と弱拍のまとまりを聴きましょう。同じBPMでも拍子や拍の捉え方によって感じ方が変わります。"],
      ]),
      lessonSection("metronome-and-grid", ["4. 节拍器与 DAW 网格", "4. Metronomes and DAW Grids", "4. メトロノームとDAWのグリッド"], [
        ["节拍器提供规律脉冲，帮助练习速度稳定性。练习时可以先跟随每拍点击，再加入八分音符、十六分音符和切分节奏。", "A metronome provides regular pulses for practicing steady timing. Start by following each beat, then add eighth notes, sixteenth notes, and syncopated rhythms.", "メトロノームは一定の拍を示し、テンポを安定させる練習に役立ちます。まず各拍に合わせ、その後8分音符、16分音符、シンコペーションを加えましょう。"],
        ["DAW 的节拍网格根据 BPM 和拍号显示小节、拍与细分位置。量化可以把 MIDI 音符吸附到网格，但过度量化可能削弱自然律动。", "A DAW grid displays bars, beats, and subdivisions based on tempo and meter. Quantization can align MIDI notes to the grid, but excessive quantization may remove natural groove.", "DAWのグリッドはBPMと拍子に基づいて小節、拍、細分位置を表示します。クオンタイズはMIDIノートをグリッドに揃えますが、強くかけすぎると自然なグルーヴが失われることがあります。"],
      ]),
    ],
    keyTakeaways: lessonList([
      ["BPM 表示每分钟的拍数。", "拍号上方数字表示每小节的拍数，下方数字表示音符单位。", "4/4、3/4、6/8 有不同的重音与分组感。", "量化应服务于音乐，而不是机械地消除所有时间差。"],
      ["BPM indicates beats per minute.", "The top time-signature number counts beats per bar; the bottom identifies the note unit.", "4/4, 3/4, and 6/8 have different accent patterns and groupings.", "Quantization should serve the music rather than erase every timing variation."],
      ["BPMは1分間あたりの拍数です。", "拍子記号の上の数字は拍数、下の数字は音符の単位を示します。", "4/4、3/4、6/8ではアクセントとまとまり方が異なります。", "クオンタイズは音楽のために使い、すべての揺れを機械的に消すものではありません。"],
    ]),
    activity: {
      title: lessonText(["用三种拍号练习", "Practice Three Meters", "3種類の拍子を練習しよう"]),
      instructions: lessonList([
        ["将节拍器设为 80 BPM，先练习四四拍。", "Set a metronome to 80 BPM and practice 4/4 first.", "メトロノームを80 BPMに設定し、まず4/4拍子を練習しましょう。"],
        ["保持速度不变，分别数三四拍和六八拍，注意重音分组。", "Keep the tempo setting and count 3/4 and 6/8, paying attention to accent grouping.", "テンポ設定を保ったまま3/4と6/8を数え、アクセントのまとまりを意識しましょう。"],
        ["在 DAW 中创建三个小节循环，比较它们的律动差异。", "Create three loop patterns in a DAW and compare their grooves.", "DAWで3種類のループを作り、グルーヴの違いを比べましょう。"],
      ]),
      reflection: lessonText(["为什么只改变拍号，就可能让同一旋律产生不同感觉？", "Why can changing only the meter make the same melody feel different?", "拍子だけを変えても、同じ旋律の印象が変わるのはなぜでしょうか？"]),
    },
    quiz: [
      lessonQuestion(["BPM 代表什么？", "What does BPM stand for?", "BPMは何の略ですか？"], [["每小节音符数", "每分钟拍数", "每秒音高数", "每首歌的段落数"], ["Bars per measure", "Beats per minute", "Pitches per second", "Sections per song"], ["1小節あたりの音符数", "1分間あたりの拍数", "1秒あたりの音高数", "曲のセクション数"]], 1, ["BPM 是 beats per minute，即每分钟拍数。", "BPM means beats per minute.", "BPMはbeats per minute、つまり1分間あたりの拍数です。"]),
      lessonQuestion(["4/4 拍号中的 4/4 通常表示什么？", "What does 4/4 usually indicate?", "4/4拍子は通常何を示しますか？"], [["每小节四个四分音符单位", "每分钟四拍", "每小节四个八分音符", "四个调号"], ["Four quarter-note units per bar", "Four beats per minute", "Four eighth notes per bar", "Four key signatures"], ["1小節に4分音符4つ分", "1分間に4拍", "1小節に8分音符4つ", "4つの調号"]], 0, ["上方的 4 表示四个拍单位，下方的 4 表示四分音符单位。", "The top 4 counts four beat units; the bottom 4 identifies quarter-note units.", "上の4は拍の数、下の4は4分音符を単位とすることを示します。"]),
      lessonQuestion(["哪一种拍号通常与圆舞曲的三拍感觉相关？", "Which meter is commonly associated with a waltz-like triple feel?", "ワルツのような3拍子の感覚と関連する拍子はどれですか？"], [["2/4", "3/4", "4/4", "5/4"], ["2/4", "3/4", "4/4", "5/4"], ["2/4", "3/4", "4/4", "5/4"]], 1, ["3/4 每小节有三个四分音符单位，常见于圆舞曲。", "3/4 has three quarter-note units per bar and is common in waltzes.", "3/4は1小節に4分音符3つ分があり、ワルツでよく使われます。"]),
      lessonQuestion(["DAW 中的量化主要用于什么？", "What is quantization mainly used for in a DAW?", "DAWのクオンタイズは主に何に使いますか？"], [["自动改变音色", "把音符对齐到节奏网格", "提高采样率", "改变调号"], ["Automatically change timbre", "Align notes to a rhythmic grid", "Increase sample rate", "Change the key signature"], ["音色を自動変更する", "音符をリズムのグリッドに揃える", "サンプルレートを上げる", "調号を変える"]], 1, ["量化调整 MIDI 音符的时间位置，使其接近指定网格。", "Quantization adjusts MIDI note timing toward a selected grid.", "クオンタイズはMIDIノートのタイミングを指定したグリッドに近づけます。"]),
    ],
  },

  {
    id: "staff-notation",
    introduction: lessonText([
      "五线谱把音高和节奏转化为可阅读的视觉符号。掌握谱号、线与间、加线和调号，可以让你理解乐谱，也能把音乐想法转换成规范的记谱。",
      "Staff notation turns pitch and rhythm into readable visual symbols. Learning clefs, lines and spaces, ledger lines, and key signatures helps you read scores and notate musical ideas clearly.",
      "五線譜は音高とリズムを読みやすい視覚記号に変換します。音部記号、線と間、加線、調号を理解すると、楽譜を読み、音楽のアイデアを正確に記譜できます。",
    ]),
    sections: [
      lessonSection("staff-lines", ["1. 五线谱的线与间", "1. Staff Lines and Spaces", "1. 五線譜の線と間"], [
        ["标准五线谱由五条平行线和四个线间组成。音符写在线上或线间，位置越高通常表示音高越高；具体音名由谱号决定。", "A standard staff has five parallel lines and four spaces. Notes are placed on lines or spaces; higher positions generally indicate higher pitches, while the clef determines their note names.", "標準的な五線譜は5本の線と4つの間で構成されます。音符の位置が高いほど通常は音高も高くなりますが、音名は音部記号によって決まります。"],
        ["音域超出五线谱范围时，可以使用加线。加线是短小的辅助线，用来表示五线谱上方或下方的额外音符位置。", "Ledger lines are used when notes extend beyond the staff. These short auxiliary lines show additional note positions above or below the five-line staff.", "五線譜の範囲を超える音には加線を使います。加線は五線譜の上下にある音符の位置を示す短い補助線です。"],
      ]),
      lessonSection("clefs", ["2. 高音谱号与低音谱号", "2. Treble and Bass Clefs", "2. ト音記号とヘ音記号"], [
        ["高音谱号也称 G 谱号，它的卷曲中心围绕第二线，第二线因此表示 G。低音谱号也称 F 谱号，两个点夹住的第四线表示 F。", "The treble clef is also called the G clef; its curl centers on the second line, which represents G. The bass clef is the F clef; its two dots surround the fourth line, which represents F.", "ト音記号はG音を示す記号で、渦巻きの中心が第2線のGを示します。ヘ音記号はF音を示し、2つの点に挟まれた第4線がFです。"],
        ["钢琴常同时使用高音谱表和低音谱表组成大谱表。中音谱号和次中音谱号也会用于中提琴、大提琴等乐器的特定音域。", "Piano music commonly combines treble and bass staves into a grand staff. Alto and tenor clefs are also used for particular registers of instruments such as viola and cello.", "ピアノ譜ではト音譜表とヘ音譜表を組み合わせた大譜表をよく使います。アルト記号やテノール記号は、ヴィオラやチェロなどの特定の音域にも使われます。"],
      ], { title: ["高音谱号与低音谱号", "Treble and Bass Clefs", "ト音記号とヘ音記号"], lines: [["高音谱号第二线 = G。", "Treble clef second line = G.", "ト音記号の第2線 = G。"], ["低音谱号第四线 = F。", "Bass clef fourth line = F.", "ヘ音記号の第4線 = F。"]] }),
      lessonSection("reading-notes", ["3. 识谱与固定参照音", "3. Reading Notes and Reference Pitches", "3. 音符の読み方と基準音"], [
        ["识谱时先确认谱号，再从已知线或间逐级数出其他音名。高音谱号从下到上的线为 E、G、B、D、F；低音谱号从下到上为 G、B、D、F、A。", "To read a note, identify the clef first, then count from a known line or space. The treble-clef lines from bottom to top are E, G, B, D, F; bass-clef lines are G, B, D, F, A.", "音符を読むときは、まず音部記号を確認し、基準となる線や間から数えます。ト音記号の線は下からE、G、B、D、F、ヘ音記号は下からG、B、D、F、Aです。"],
        ["中央 C 位于高音谱表下方第一条加线，也位于低音谱表上方第一条加线。它是连接两个谱表的重要参照点。", "Middle C is on the first ledger line below the treble staff and the first ledger line above the bass staff. It is a useful reference connecting the two staves.", "中央Cはト音譜表の下にある最初の加線、またヘ音譜表の上にある最初の加線に位置します。2つの譜表をつなぐ重要な基準音です。"],
      ]),
      lessonSection("key-signature-placement", ["4. 谱号、调号与临时记号", "4. Clefs, Key Signatures, and Accidentals", "4. 音部記号・調号・臨時記号"], [
        ["调号位于谱号之后、小节拍号之前，表示整首乐曲或其后续部分中哪些音默认升高或降低。阅读时应先识别调号，再处理小节内的临时记号。", "The key signature appears after the clef and before the time signature. It indicates which notes are normally sharpened or flattened in the relevant passage. Read it before interpreting local accidentals.", "調号は音部記号の後、拍子記号の前に置かれ、曲やその後の部分で通常どの音を上げ下げするかを示します。小節内の臨時記号を読む前に調号を確認しましょう。"],
        ["乐谱阅读不仅是识别音名，还包括节奏、力度、连奏、断奏和表情术语。把音高和节奏一起阅读，才能还原音乐的基本结构。", "Reading a score involves more than note names: rhythm, dynamics, articulation, and expression markings also matter. Pitch and rhythm must be read together to understand the musical structure.", "楽譜を読むには音名だけでなく、リズム、強弱、アーティキュレーション、表情記号も必要です。音高とリズムを合わせて読むことで音楽の構造を理解できます。"],
      ]),
    ],
    keyTakeaways: lessonList([
      ["五线谱有五条线和四个间。", "谱号决定线与间对应的音名。", "高音谱号第二线是 G，低音谱号第四线是 F。", "加线用于记录超出五线谱范围的音。"],
      ["A staff contains five lines and four spaces.", "The clef determines the note names assigned to positions.", "The treble clef marks G on line two; the bass clef marks F on line four.", "Ledger lines extend notation beyond the staff."],
      ["五線譜は5本の線と4つの間で構成されます。", "音部記号によって線と間の音名が決まります。", "ト音記号の第2線はG、ヘ音記号の第4線はFです。", "加線は五線譜の範囲外の音を表します。"],
    ]),
    activity: {
      title: lessonText(["制作一张识谱练习卡", "Create a Note-Reading Card", "音符読み取りカードを作ろう"]),
      instructions: lessonList([
        ["画出一组高音谱表，标记五条线的 E、G、B、D、F。", "Draw a treble staff and label its lines E, G, B, D, and F.", "ト音譜表を描き、線にE、G、B、D、Fを書き込みましょう。"],
        ["再画一组低音谱表，标记 G、B、D、F、A。", "Draw a bass staff and label its lines G, B, D, F, and A.", "ヘ音譜表も描き、線にG、B、D、F、Aを書き込みましょう。"],
        ["在两组谱表中找到中央 C，并尝试写出 C、D、E、F、G。", "Find middle C on both staves and write C, D, E, F, and G.", "両方の譜表で中央Cを探し、C、D、E、F、Gを書いてみましょう。"],
      ]),
      reflection: lessonText(["为什么同一个五线谱位置在不同谱号下代表不同音名？", "Why can the same staff position represent different note names under different clefs?", "なぜ同じ五線譜の位置でも、音部記号によって音名が変わるのでしょうか？"]),
    },
    quiz: [
      lessonQuestion(["标准五线谱有多少条线？", "How many lines are in a standard staff?", "標準的な五線譜には何本の線がありますか？"], [["四条", "五条", "六条", "七条"], ["Four", "Five", "Six", "Seven"], ["4本", "5本", "6本", "7本"]], 1, ["标准五线谱由五条线和四个间组成。", "A standard staff has five lines and four spaces.", "標準的な五線譜は5本の線と4つの間で構成されます。"]),
      lessonQuestion(["高音谱号第二线代表什么音？", "Which note is on the second line of the treble clef?", "ト音記号の第2線は何の音ですか？"], [["C", "E", "G", "B"], ["C", "E", "G", "B"], ["C", "E", "G", "B"]], 2, ["高音谱号是 G 谱号，第二线为 G。", "The treble clef is the G clef, with G on its second line.", "ト音記号はG音を示し、第2線がGです。"]),
      lessonQuestion(["低音谱号的两个点夹住哪条线？", "Which line is enclosed by the two dots of the bass clef?", "ヘ音記号の2つの点はどの線を挟んでいますか？"], [["第二线", "第三线", "第四线", "第五线"], ["Line two", "Line three", "Line four", "Line five"], ["第2線", "第3線", "第4線", "第5線"]], 2, ["低音谱号的两个点夹住第四线，该线代表 F。", "The bass clef dots surround line four, which represents F.", "ヘ音記号の点は第4線を挟み、その線はFを示します。"]),
      lessonQuestion(["加线的作用是什么？", "What are ledger lines used for?", "加線は何のために使いますか？"], [["改变速度", "记录五线谱范围外的音", "表示休止", "表示音量"], ["Change tempo", "Notate notes beyond the staff", "Indicate rests", "Indicate volume"], ["テンポを変える", "五線譜の範囲外の音を書く", "休符を示す", "音量を示す"]], 1, ["加线扩展五线谱的书写范围。", "Ledger lines extend the staff for notes outside its normal range.", "加線は五線譜の通常の範囲外にある音を記すためのものです。"]),
    ],
  },

  {
    id: "musical-intervals",
    introduction: lessonText([
      "音程描述两个音之间的距离，是旋律、和弦与和声分析的基础。学习音程的度数、半音数量和听觉特征，可以帮助你写出更有方向感的旋律和更丰富的和弦。",
      "An interval describes the distance between two pitches. It is fundamental to melody, chords, and harmonic analysis. Learning interval numbers, semitone counts, and their sound helps you write more purposeful melodies and richer chords.",
      "音程は2つの音の距離を表し、旋律、コード、和声分析の基礎になります。度数、半音数、響きの特徴を学ぶと、方向性のある旋律や豊かなコードを作りやすくなります。",
    ]),
    sections: [
      lessonSection("interval-number", ["1. 音程度数", "1. Interval Numbers", "1. 音程の度数"], [
        ["音程度数根据两个音名之间包含的字母数量计算，起点和终点都要计入。例如 C 到 E 是三度：C、D、E；C 到 G 是五度。", "An interval number is counted by the number of letter names from the first note to the second, including both endpoints. C to E is a third: C, D, E. C to G is a fifth.", "音程の度数は、始点と終点を含めた音名の文字数で数えます。CからEはC・D・Eの3つで3度、CからGは5度です。"],
        ["度数本身还不能确定精确距离。例如 C 到 E♭ 和 C 到 E 都是三度，但前者是小三度，后者是大三度。", "The interval number alone does not define the exact size. C–E♭ and C–E are both thirds, but the first is a minor third and the second is a major third.", "度数だけでは正確な広さは決まりません。C–E♭もC–Eも3度ですが、前者は短3度、後者は長3度です。"],
      ]),
      lessonSection("quality-and-semitones", ["2. 音程性质与半音数", "2. Interval Qualities and Semitones", "2. 音程の種類と半音数"], [
        ["在常见十二平均律中，纯一度为 0 个半音，纯四度为 5 个半音，纯五度为 7 个半音，纯八度为 12 个半音。大二度为 2 个半音，小二度为 1 个半音。", "In common twelve-tone equal temperament, a perfect unison is 0 semitones, a perfect fourth is 5, a perfect fifth is 7, and a perfect octave is 12. A major second is 2 semitones; a minor second is 1.", "一般的な12平均律では、完全1度は0半音、完全4度は5半音、完全5度は7半音、完全8度は12半音です。長2度は2半音、短2度は1半音です。"],
        ["大三度有 4 个半音，小三度有 3 个半音。大六度有 9 个半音，小六度有 8 个半音。增、减音程则根据音名拼写和音程结构进一步命名。", "A major third has 4 semitones and a minor third has 3. A major sixth has 9 semitones and a minor sixth has 8. Augmented and diminished intervals are named according to their spelling and structure.", "長3度は4半音、短3度は3半音です。長6度は9半音、短6度は8半音です。増音程と減音程は音名の綴りと構造に基づいて区別します。"],
      ]),
      lessonSection("consonance-dissonance", ["3. 协和与不协和", "3. Consonance and Dissonance", "3. 協和音程と不協和音程"], [
        ["传统理论常把纯一度、纯五度、纯八度以及大三度、小三度视为较稳定的协和音程；二度、七度和增减音程通常具有更明显的紧张感。", "Traditional theory often treats perfect unisons, fifths, octaves, major thirds, and minor thirds as relatively stable consonances. Seconds, sevenths, and augmented or diminished intervals often create more tension.", "伝統的な理論では、完全1度・5度・8度、長3度・短3度は比較的安定した協和音程とされます。2度・7度・増減音程はより強い緊張感を生むことが多いです。"],
        ["协和与不协和不是简单的好听和难听。作曲家会利用不协和制造期待，再通过解决音程或和弦释放张力。音乐风格和历史时期也会影响听众的感受。", "Consonance and dissonance do not simply mean pleasant and unpleasant. Composers use dissonance to create expectation and then release tension through resolution. Style and historical context also shape perception.", "協和と不協和は、単に美しい音と不快な音という意味ではありません。作曲家は不協和で期待を作り、解決によって緊張を解放します。音楽様式や時代も感じ方に影響します。"],
      ]),
      lessonSection("melodic-and-harmonic-intervals", ["4. 旋律音程与和声音程", "4. Melodic and Harmonic Intervals", "4. 旋律音程と和声音程"], [
        ["两个音先后出现时，称为旋律音程；两个音同时出现时，称为和声音程。旋律音程更容易被听成上行、下行或跳进。", "When two notes sound successively, they form a melodic interval. When they sound simultaneously, they form a harmonic interval. Melodic intervals are often heard as ascending, descending, or leaps.", "2つの音が順番に鳴る場合は旋律音程、同時に鳴る場合は和声音程です。旋律音程は上行、下行、跳躍として聴き取れます。"],
        ["音程训练可以结合键盘、视唱和听辨。先唱出起点音，再尝试唱出目标音，最后检查半音数量和谱面拼写。", "Interval training can combine keyboard work, singing, and ear training. Sing the starting pitch, attempt the target pitch, then verify the semitone count and notation.", "音程の練習には鍵盤、歌唱、聴音を組み合わせられます。最初の音を歌い、目標の音を試し、最後に半音数と楽譜上の表記を確認しましょう。"],
      ]),
    ],
    keyTakeaways: lessonList([
      ["音程度数按两个音名之间包含的字母数量计算。", "音程性质需要结合半音数量与拼写判断。", "大三度为四个半音，小三度为三个半音。", "旋律音程先后出现，和声音程同时出现。"],
      ["Interval numbers count letter names, including both endpoints.", "Interval quality depends on semitone size and spelling.", "A major third has four semitones; a minor third has three.", "Melodic intervals occur successively; harmonic intervals occur simultaneously."],
      ["音程の度数は両端を含む音名の数で数えます。", "音程の種類は半音数と音名の綴りで判断します。", "長3度は4半音、短3度は3半音です。", "旋律音程は順番に、和声音程は同時に鳴ります。"],
    ]),
    activity: {
      title: lessonText(["听辨与演唱音程", "Sing and Identify Intervals", "音程を歌って聴き分けよう"]),
      instructions: lessonList([
        ["在键盘上弹奏 C，然后弹奏 E，聆听大三度。", "Play C and then E on a keyboard, listening for the major third.", "鍵盤でCを弾き、次にEを弾いて長3度を聴きましょう。"],
        ["比较 C–E 与 C–E♭，感受大三度和小三度的区别。", "Compare C–E with C–E♭ and notice the difference between major and minor thirds.", "C–EとC–E♭を比べ、長3度と短3度の違いを感じましょう。"],
        ["尝试唱出纯五度 C–G，再检查它包含七个半音。", "Try singing the perfect fifth C–G, then verify that it contains seven semitones.", "完全5度のC–Gを歌い、7半音であることを確認しましょう。"],
      ]),
      reflection: lessonText(["为什么 C–E 与 C–E♭ 虽然度数相同，却有不同的听觉色彩？", "Why do C–E and C–E♭ have different colors even though both are thirds?", "C–EとC–E♭はどちらも3度なのに、なぜ響きが異なるのでしょうか？"]),
    },
    quiz: [
      lessonQuestion(["C 到 E 的音程度数是什么？", "What is the interval number from C to E?", "CからEまでの音程の度数は何ですか？"], [["二度", "三度", "四度", "五度"], ["Second", "Third", "Fourth", "Fifth"], ["2度", "3度", "4度", "5度"]], 1, ["C、D、E 共包含三个音名，因此是三度。", "C, D, and E include three letter names, so the interval is a third.", "C、D、Eの3つの音名を含むため、3度です。"]),
      lessonQuestion(["大三度通常包含多少个半音？", "How many semitones are in a major third?", "長3度は通常何半音ですか？"], [["2", "3", "4", "5"], ["2", "3", "4", "5"], ["2", "3", "4", "5"]], 2, ["大三度为四个半音，小三度为三个半音。", "A major third has four semitones; a minor third has three.", "長3度は4半音、短3度は3半音です。"]),
      lessonQuestion(["两个音同时发声形成什么音程？", "What kind of interval is formed when two notes sound at the same time?", "2つの音が同時に鳴ると何音程になりますか？"], [["旋律音程", "和声音程", "节奏音程", "休止音程"], ["Melodic interval", "Harmonic interval", "Rhythmic interval", "Rest interval"], ["旋律音程", "和声音程", "リズム音程", "休符音程"]], 1, ["同时发声的是和声音程，先后发声的是旋律音程。", "Simultaneous notes form a harmonic interval; successive notes form a melodic interval.", "同時に鳴る音は和声音程、順番に鳴る音は旋律音程です。"]),
      lessonQuestion(["纯五度在十二平均律中通常包含多少个半音？", "How many semitones are in a perfect fifth in twelve-tone equal temperament?", "12平均律で完全5度は何半音ですか？"], [["5", "6", "7", "8"], ["5", "6", "7", "8"], ["5", "6", "7", "8"]], 2, ["纯五度通常包含七个半音。", "A perfect fifth normally contains seven semitones.", "完全5度は通常7半音です。"]),
    ],
  },

  {
    id: "major-and-minor-scales",
    introduction: lessonText([
      "音阶是按照一定音程规则排列的一组音。大调和小调是西方调性音乐中最常见的音阶体系之一，它们的音程结构会影响旋律和和声的色彩。",
      "A scale is a collection of pitches arranged according to a pattern of intervals. Major and minor scales are among the most common systems in tonal music, and their interval structures shape melodic and harmonic color.",
      "音階は一定の音程パターンに従って並べた音の集まりです。長音階と短音階は調性音楽でよく使われ、その音程構造が旋律や和声の色彩を形作ります。",
    ]),
    sections: [
      lessonSection("major-scale-pattern", ["1. 大调音阶结构", "1. The Major Scale Pattern", "1. 長音階の構造"], [
        ["大调音阶由七个不同音级组成，第八个音是主音的高八度。它的音程模式为：全音、全音、半音、全音、全音、全音、半音。", "A major scale contains seven distinct scale degrees, followed by the tonic at the octave. Its interval pattern is: whole, whole, half, whole, whole, whole, half.", "長音階は7つの異なる音階音で構成され、8番目は主音の1オクターブ上です。音程パターンは全音・全音・半音・全音・全音・全音・半音です。"],
        ["以 C 大调为例，音符为 C、D、E、F、G、A、B、C。因为它的半音位于 E–F 和 B–C，所以不需要升降号。", "C major uses C, D, E, F, G, A, B, and C. Its semitones occur at E–F and B–C, so it requires no sharps or flats.", "ハ長調はC、D、E、F、G、A、B、Cを使います。半音はE–FとB–Cにあるため、シャープやフラットは必要ありません。"],
      ], { title: ["C 大调音阶", "C Major Scale", "ハ長調の音階"], lines: [["C – D – E – F – G – A – B – C", "C – D – E – F – G – A – B – C", "C – D – E – F – G – A – B – C"], ["全 – 全 – 半 – 全 – 全 – 全 – 半", "W – W – H – W – W – W – H", "全 – 全 – 半 – 全 – 全 – 全 – 半"]] }),
      lessonSection("natural-minor", ["2. 自然小调音阶", "2. The Natural Minor Scale", "2. 自然短音階"], [
        ["自然小调的音程模式为：全音、半音、全音、全音、半音、全音、全音。以 A 自然小调为例，音符是 A、B、C、D、E、F、G、A。", "The natural minor pattern is whole, half, whole, whole, half, whole, whole. A natural minor uses A, B, C, D, E, F, G, and A.", "自然短音階のパターンは全音・半音・全音・全音・半音・全音・全音です。イ短調はA、B、C、D、E、F、G、Aを使います。"],
        ["自然小调与其关系大调共享调号。例如 A 自然小调与 C 大调使用相同的自然音，但主音和和声重心不同。", "A natural minor shares its key signature with its relative major, C major. They use the same natural notes, but have different tonics and harmonic centers.", "自然短調は関係長調と同じ調号を共有します。例えばイ短調とハ長調は同じ自然音を使いますが、主音と和声の中心が異なります。"],
      ]),
      lessonSection("minor-forms", ["3. 自然、和声与旋律小调", "3. Natural, Harmonic, and Melodic Minor", "3. 自然短音階・和声短音階・旋律短音階"], [
        ["自然小调保留原始音阶结构。和声小调将第七级升高半音，形成更强的导音，并使主音与属和弦之间的吸引力增强。", "Natural minor keeps its original pattern. Harmonic minor raises the seventh degree by a semitone, creating a stronger leading tone and stronger pull toward the tonic.", "自然短音階は基本の形を保ちます。和声短音階は第7音を半音上げ、導音を作り、主音へ向かう力を強めます。"],
        ["传统旋律小调上行时通常升高第六级和第七级，下行时常恢复自然小调形式。现代音乐也可能根据旋律与和声需要灵活混用这些变化。", "In traditional melodic minor, the sixth and seventh degrees are raised ascending, while the descending form often returns to natural minor. Modern music may use these forms flexibly according to melodic and harmonic needs.", "伝統的な旋律短音階では上行時に第6音と第7音を上げ、下行時には自然短音階に戻すことがよくあります。現代音楽では旋律や和声に応じて柔軟に使われます。"],
      ]),
      lessonSection("scale-degrees", ["4. 音级与主音", "4. Scale Degrees and the Tonic", "4. 音階の度数と主音"], [
        ["音阶中的音按从主音开始的位置称为第一级至第七级。第一级是主音，第四级是下属音，第五级是属音，第七级在大调中通常是导音。", "Scale notes are numbered from the tonic as degrees one through seven. Degree one is the tonic, four is the subdominant, five is the dominant, and degree seven in major is usually the leading tone.", "音階の音は主音から第1音から第7音まで番号で呼びます。第1音は主音、第4音は下属音、第5音は属音、長調の第7音は通常導音です。"],
        ["音阶不只是上下行练习素材。它为旋律提供可选音，也为和弦提供构成音。写作时可以先确定调性，再使用音阶中的音建立旋律与和声。", "A scale is more than an up-and-down exercise. It supplies melodic choices and chord tones. In composition, you can establish a key and use its scale to build melodies and harmony.", "音階は上下に弾く練習だけではありません。旋律に使う音やコードの構成音を提供します。作曲では調性を決め、その音階を使って旋律と和声を作れます。"],
      ]),
    ],
    keyTakeaways: lessonList([
      ["大调音阶模式为全全半全全全半。", "自然小调模式为全半全全半全全。", "和声小调升高第七级，旋律小调传统上上行升高第六与第七级。", "主音决定音阶的中心与调性感。"],
      ["The major scale pattern is W-W-H-W-W-W-H.", "The natural minor pattern is W-H-W-W-H-W-W.", "Harmonic minor raises degree seven; traditional ascending melodic minor raises degrees six and seven.", "The tonic establishes the scale's tonal center."],
      ["長音階のパターンは全・全・半・全・全・全・半です。", "自然短音階は全・半・全・全・半・全・全です。", "和声短音階は第7音を上げ、伝統的な上行旋律短音階は第6音と第7音を上げます。", "主音が音階の中心と調性感を決めます。"],
    ]),
    activity: {
      title: lessonText(["构建大小调音阶", "Build Major and Minor Scales", "長音階と短音階を作ろう"]),
      instructions: lessonList([
        ["在键盘或钢琴卷帘窗中写出 C 大调的七个音。", "Write the seven notes of C major on a keyboard or piano roll.", "鍵盤またはピアノロールでハ長調の7つの音を書きましょう。"],
        ["再写出 A 自然小调，比较它与 C 大调使用的音。", "Write A natural minor and compare its notes with C major.", "イ自然短調を書き、ハ長調と使う音を比べましょう。"],
        ["将 A 自然小调的 G 升高为 G♯，聆听和声小调的导音效果。", "Raise G to G♯ in A minor and listen to the leading-tone effect of harmonic minor.", "イ短調のGをG♯に上げ、和声短音階の導音の効果を聴きましょう。"],
      ]),
      reflection: lessonText(["为什么 C 大调与 A 自然小调使用相同的音，却有不同的调性感？", "Why do C major and A natural minor feel different despite using the same notes?", "ハ長調とイ自然短調は同じ音を使うのに、なぜ調性感が異なるのでしょうか？"]),
    },
    quiz: [
      lessonQuestion(["大调音阶的半音通常位于哪两个位置？", "Where are the semitones in a major scale?", "長音階の半音は通常どこにありますか？"], [["第1–2级与第2–3级", "第3–4级与第7–8级", "第4–5级与第5–6级", "第6–7级与第7–8级"], ["Degrees 1–2 and 2–3", "Degrees 3–4 and 7–8", "Degrees 4–5 and 5–6", "Degrees 6–7 and 7–8"], ["第1–2音と第2–3音", "第3–4音と第7–8音", "第4–5音と第5–6音", "第6–7音と第7–8音"]], 1, ["大调的半音位于第三级到第四级，以及第七级到八度主音。", "Major-scale semitones occur between degrees 3–4 and 7–8.", "長音階の半音は第3–4音と第7音からオクターブ上の主音の間にあります。"]),
      lessonQuestion(["A 自然小调包含哪些音？", "Which notes belong to A natural minor?", "イ自然短調に含まれる音はどれですか？"], [["A B C D E F G", "A B C♯ D E F♯ G♯", "A B♭ C D E♭ F G", "A C D E F G♯"], ["A B C D E F G", "A B C♯ D E F♯ G♯", "A B♭ C D E♭ F G", "A C D E F G♯"], ["A B C D E F G", "A B C♯ D E F♯ G♯", "A B♭ C D E♭ F G", "A C D E F G♯"]], 0, ["A 自然小调使用七个自然音 A、B、C、D、E、F、G。", "A natural minor uses the natural notes A, B, C, D, E, F, and G.", "イ自然短調はA、B、C、D、E、F、Gの自然音を使います。"]),
      lessonQuestion(["和声小调最典型的变化是什么？", "What is the defining alteration of harmonic minor?", "和声短音階の代表的な変化は何ですか？"], [["降低第三级", "升高第七级", "降低第五级", "升高第二级"], ["Lower degree three", "Raise degree seven", "Lower degree five", "Raise degree two"], ["第3音を下げる", "第7音を上げる", "第5音を下げる", "第2音を上げる"]], 1, ["和声小调升高第七级，形成导音。", "Harmonic minor raises the seventh degree to create a leading tone.", "和声短音階は第7音を上げて導音を作ります。"]),
      lessonQuestion(["音阶中的第一级通常叫什么？", "What is the first scale degree called?", "音階の第1音は通常何と呼ばれますか？"], [["属音", "下属音", "主音", "导音"], ["Dominant", "Subdominant", "Tonic", "Leading tone"], ["属音", "下属音", "主音", "導音"]], 2, ["第一级是主音，也是调性中心。", "The first degree is the tonic and tonal center.", "第1音は主音であり、調性の中心です。"]),
    ],
  },

  {
    id: "keys-and-key-signatures",
    introduction: lessonText([
      "调性让音阶、旋律与和弦围绕一个中心组织起来。调号则把常用的升降音集中写在谱号之后，帮助演奏者快速识别乐曲所属的调。",
      "A key organizes scales, melodies, and chords around a tonal center. A key signature groups the usual sharps or flats after the clef, helping performers identify the key efficiently.",
      "調性は音階、旋律、コードを中心となる音の周りに整理します。調号は通常使われるシャープやフラットを音部記号の後にまとめ、曲の調を読み取りやすくします。",
    ]),
    sections: [
      lessonSection("tonic-and-key", ["1. 什么是调性与主音", "1. Tonality and the Tonic", "1. 調性と主音とは"], [
        ["调性是音乐围绕某个主音组织音高与和声的体系。主音通常具有稳定、归属和终结感，其他音与和弦会形成不同程度的指向关系。", "Tonality is a system in which pitches and harmony are organized around a tonic. The tonic often feels stable and final, while other notes and chords have different degrees of pull toward it.", "調性とは、音高と和声を主音を中心に整理する仕組みです。主音は安定感や終止感を持ち、他の音やコードは主音へ向かうさまざまな方向性を持ちます。"],
        ["调名通常由主音音名和大小调性质组成，例如 C 大调、G 大调、A 小调。仅知道调号还不一定能确定音乐实际的调性中心，还要聆听旋律与和声。", "A key name combines a tonic note and a mode, such as C major, G major, or A minor. A key signature alone does not always reveal the actual tonal center; melody and harmony also matter.", "調名は主音と長調・短調などの性質を組み合わせます。例えばハ長調、ト長調、イ短調です。調号だけでは実際の調の中心が決まらない場合があり、旋律や和声も確認する必要があります。"],
      ]),
      lessonSection("key-signature-order", ["2. 升号与降号的排列", "2. The Order of Sharps and Flats", "2. シャープとフラットの順序"], [
        ["调号中的升号按固定顺序排列：F、C、G、D、A、E、B。降号按相反顺序排列：B、E、A、D、G、C、F。", "Sharps in key signatures follow a fixed order: F, C, G, D, A, E, B. Flats follow the reverse order: B, E, A, D, G, C, F.", "調号のシャープにはF、C、G、D、A、E、Bという固定順序があります。フラットは逆順のB、E、A、D、G、C、Fです。"],
        ["调号中的升降号会作用于相应音名的所有八度，除非出现适用的临时记号。调号应与谱号一起阅读，不能把它误认为某一个音符的局部变化。", "A key signature applies to the relevant note names across octaves unless an applicable accidental changes them. Read it as part of the clef and staff context, not as a local alteration to one note.", "調号の変化は、適用される臨時記号がない限り、該当する音名のすべてのオクターブに適用されます。特定の音符だけの変化と混同しないようにしましょう。"],
      ], { title: ["调号顺序", "Key Signature Order", "調号の順序"], lines: [["升号：F C G D A E B", "Sharps: F C G D A E B", "シャープ：F C G D A E B"], ["降号：B E A D G C F", "Flats: B E A D G C F", "フラット：B E A D G C F"]] }),
      lessonSection("relative-keys", ["3. 关系大小调", "3. Relative Major and Minor", "3. 平行ではなく関係長調・短調"], [
        ["关系大小调共享相同的调号和音集合，但主音不同。自然小调的主音位于其关系大调主音下方小三度，例如 C 大调与 A 小调。", "Relative major and minor keys share the same key signature and pitch collection but have different tonics. The natural minor tonic is a minor third below its relative major, as in C major and A minor.", "関係長調と関係短調は同じ調号と音の集合を共有しますが、主音が異なります。自然短調の主音は関係長調の主音より短3度下にあります。例えばハ長調とイ短調です。"],
        ["不要把关系大小调与同主音大小调混淆。同主音大小调拥有相同主音但音阶结构不同，例如 C 大调与 C 小调；关系大小调则共享调号。", "Do not confuse relative keys with parallel keys. Parallel major and minor share the same tonic but use different scale patterns, such as C major and C minor. Relative keys share a key signature.", "関係調と同主調を混同しないでください。同主調は同じ主音を持ちますが音階構造が異なります。例えばハ長調とハ短調です。関係調は同じ調号を共有します。"],
      ]),
      lessonSection("identify-a-key", ["4. 如何判断一首歌的调", "4. How to Identify a Song's Key", "4. 曲の調を見つける方法"], [
        ["先查看谱面调号或 DAW 项目设置，再观察旋律经常停留的音、乐句结束音和低音根音。它们可能提示主音，但单一线索不足以作出可靠判断。", "Start by checking the score's key signature or the DAW project settings. Then examine recurring melodic notes, phrase endings, and bass roots. These may suggest the tonic, but no single clue is conclusive.", "まず楽譜の調号やDAWの設定を確認し、旋律で繰り返される音、フレーズの終わり、ベースのルート音を観察します。これらは主音の手掛かりになりますが、1つだけでは確定できません。"],
        ["聆听属和弦到主和弦的解决、旋律最终落点，以及段落之间的和声重心。现代流行音乐可能使用借用和弦、转调或调式混合，因此分析应结合上下文。", "Listen for dominant-to-tonic resolution, the melody's final resting point, and the harmonic center across sections. Modern pop may use borrowed chords, modulation, or modal mixture, so analyze the full context.", "属和音から主和音への解決、旋律の終着点、セクション全体の和声の中心を聴きましょう。現代のポップスでは借用和音、転調、旋法の混合もあるため、全体の文脈が重要です。"],
      ]),
    ],
    keyTakeaways: lessonList([
      ["调性围绕主音组织音高与和声。", "升号顺序为 F C G D A E B。", "降号顺序为 B E A D G C F。", "关系大小调共享调号，但主音不同。"],
      ["Tonality organizes pitches and harmony around a tonic.", "The sharp order is F C G D A E B.", "The flat order is B E A D G C F.", "Relative major and minor share a key signature but have different tonics."],
      ["調性は主音を中心に音高と和声を整理します。", "シャープの順序はF C G D A E Bです。", "フラットの順序はB E A D G C Fです。", "関係長調と短調は同じ調号を持ちますが、主音が異なります。"],
    ]),
    activity: {
      title: lessonText(["分析一首歌的调性", "Analyze a Song's Key", "曲の調性を分析しよう"]),
      instructions: lessonList([
        ["选择一首调性明确、和声相对简单的歌曲，记录其调号或主要和弦。", "Choose a song with a reasonably clear tonal center and record its key signature or main chords.", "調性が比較的明確で和声がシンプルな曲を選び、調号または主なコードを記録しましょう。"],
        ["找出旋律或低音中反复出现的稳定音，并尝试判断主音。", "Find stable notes that recur in the melody or bass and try to identify the tonic.", "旋律やベースで繰り返される安定した音を探し、主音を推測しましょう。"],
        ["比较该调的关系大小调，解释它们为什么共享相同调号。", "Compare its relative major or minor and explain why they share the same key signature.", "関係長調または短調と比べ、なぜ同じ調号を共有するのか説明しましょう。"],
      ]),
      reflection: lessonText(["仅凭调号能否百分之百确定一首歌的主音？还需要哪些证据？", "Can a key signature alone identify a song's tonic with certainty? What other evidence is useful?", "調号だけで曲の主音を完全に特定できますか？ほかにどのような根拠が必要でしょうか？"]),
    },
    quiz: [
      lessonQuestion(["调性最主要围绕什么组织？", "What is tonality primarily organized around?", "調性は主に何を中心に組織されますか？"], [["主音", "节拍器", "音量", "音色"], ["The tonic", "The metronome", "Volume", "Timbre"], ["主音", "メトロノーム", "音量", "音色"]], 0, ["调性围绕主音建立稳定与方向关系。", "Tonality establishes stability and direction around the tonic.", "調性は主音を中心に安定感と方向性を作ります。"]),
      lessonQuestion(["升号在调号中的正确顺序是什么？", "What is the correct order of sharps in a key signature?", "調号のシャープの正しい順序はどれですか？"], [["B E A D G C F", "F C G D A E B", "C D E F G A B", "F G A B C D E"], ["B E A D G C F", "F C G D A E B", "C D E F G A B", "F G A B C D E"], ["B E A D G C F", "F C G D A E B", "C D E F G A B", "F G A B C D E"]], 1, ["升号顺序为 F、C、G、D、A、E、B。", "The sharp order is F, C, G, D, A, E, B.", "シャープの順序はF、C、G、D、A、E、Bです。"]),
      lessonQuestion(["C 大调的关系小调是什么？", "What is the relative minor of C major?", "ハ長調の関係短調は何ですか？"], [["C 小调", "D 小调", "A 小调", "G 小调"], ["C minor", "D minor", "A minor", "G minor"], ["ハ短調", "ニ短調", "イ短調", "ト短調"]], 2, ["C 大调与 A 自然小调共享相同调号。", "C major and A natural minor share the same key signature.", "ハ長調とイ自然短調は同じ調号を共有します。"]),
      lessonQuestion(["判断歌曲调性时，哪一种做法更可靠？", "Which approach is more reliable when identifying a song's key?", "曲の調を判断するとき、より信頼できる方法はどれですか？"], [["只看歌曲速度", "只看第一个音", "结合调号、旋律落点和和声中心", "只看音量最大的位置"], ["Look only at tempo", "Look only at the first note", "Combine key signature, melodic resting points, and harmonic center", "Look only at the loudest moment"], ["テンポだけを見る", "最初の音だけを見る", "調号・旋律の終着点・和声の中心を合わせて判断する", "最も音量が大きい場所だけを見る"]], 2, ["调号是线索之一，还需要结合旋律与和声判断主音。", "The key signature is one clue; melody and harmony are also needed to identify the tonic.", "調号は手掛かりの1つであり、旋律と和声も合わせて主音を判断します。"]),
    ],
  },


  {
    id: "triads-and-chord-tones",
    introduction: lessonText([
      "三和弦是西方调性音乐中最基础的和弦结构之一。它通常由三个不同音级按照三度关系叠置而成。理解根音、三音和五音，可以帮助你读懂和弦名称、分析歌曲和创作伴奏。",
      "A triad is one of the most fundamental chord structures in tonal music. It is commonly built from three different scale tones stacked in thirds. Understanding the root, third, and fifth helps you read chord symbols, analyze songs, and write accompaniment.",
      "三和音は調性音楽の基本的なコード構造の一つです。一般に異なる3つの音を3度ずつ積み重ねて作ります。ルート・3度・5度を理解すると、コードネームの読解や楽曲分析、伴奏作りに役立ちます。"
    ]),
    sections: [
      lessonSection("triad-definition",
        ["1. 三和弦是什么", "1. What Is a Triad?", "1. 三和音とは"],
        [
          ["三和弦由三个不同音高的和弦构成音组成。最常见的排列方式是从根音开始，向上依次叠加三度，得到三音和五音。", "A triad contains three different chord tones. Its common structure starts on the root and stacks thirds above it to produce the third and fifth.", "三和音は異なる3つの構成音から成ります。一般的にはルートから上に3度ずつ積み重ね、3度と5度を作ります。"],
          ["和弦名称通常以根音命名。例如 C 和弦的根音是 C；无论音符如何排列，只要构成音仍是 C、E、G，它仍然是 C 大三和弦。", "A chord is usually named after its root. A C chord has C as its root; if its chord tones remain C, E, and G, it is still a C major triad regardless of their order.", "コードは通常ルートの音名で呼ばれます。CコードのルートはCです。構成音がC・E・Gであれば、並び順が変わってもCメジャーの三和音です。"]
        ],
        { title: ["C 大三和弦的构成", "The C Major Triad", "ハ長調のメジャー三和音"], lines: [
          ["根音：C", "Root: C", "ルート：C"],
          ["三音：E", "Third: E", "3度：E"],
          ["五音：G", "Fifth: G", "5度：G"]
        ]}
      ),
      lessonSection("root-third-fifth",
        ["2. 根音、三音与五音", "2. Root, Third, and Fifth", "2. ルート・3度・5度"],
        [
          ["根音决定和弦的基本名称。三音决定大三和弦或小三和弦的主要性质；五音通常提供结构上的支撑，也可能在某些和弦变化中被省略。", "The root determines the chord's basic name. The third largely determines whether the triad is major or minor, while the fifth provides structural support and may sometimes be omitted in altered voicings.", "ルートはコードの基本名を決めます。3度は主にメジャーかマイナーかを決め、5度は構造を支えます。特定のボイシングでは5度が省略されることもあります。"],
          ["分析和弦时，先找到最低音并不一定能确定根音，因为最低音可能是转位后的三音或五音。应结合和弦名称、上下文和实际构成音判断。", "The lowest note does not always identify the root, because an inverted chord may place its third or fifth in the bass. Use the chord symbol, musical context, and chord tones together.", "最低音が必ずしもルートとは限りません。転回形では3度や5度がベースに来ることがあります。コードネーム・文脈・構成音を合わせて判断しましょう。"]
        ]
      ),
      lessonSection("stacking-thirds",
        ["3. 三度叠置的原理", "3. The Principle of Stacking Thirds", "3. 3度を積み重ねる仕組み"],
        [
          ["从 C 开始，在 C 大调音阶中隔一个音取音：C、E、G。这种隔音取音的方式形成三度叠置。不同音阶和临时记号会产生不同的音程质量。", "Starting on C in the C major scale, take every other scale tone: C, E, G. This creates a stack of thirds. Different scales and accidentals produce different interval qualities.", "ハ長調でCから始め、1音おきに取るとC・E・Gになります。これが3度の積み重ねです。音階や臨時記号によって音程の種類は変わります。"],
          ["不要只依赖钢琴键盘上相隔几个键来判断三度。音乐中的音程名称由音名字母距离和半音数量共同决定。", "Do not identify thirds only by counting piano keys. Interval names depend on both letter-name distance and the number of semitones.", "鍵盤上のキーの数だけで3度を判断しないでください。音程名は音名の文字上の距離と半音数の両方で決まります。"]
        ],
        { title: ["从 C 开始叠置三度", "Stacking Thirds from C", "Cから3度を積み重ねる"], lines: [
          ["C → E：三度", "C → E: a third", "C → E：3度"],
          ["E → G：三度", "E → G: a third", "E → G：3度"],
          ["最终得到 C–E–G", "The result is C–E–G", "結果はC–E–G"]
        ]}
      ),
      lessonSection("triad-inversions-intro",
        ["4. 原位与转位", "4. Root Position and Inversions", "4. 基本形と転回形"],
        [
          ["根音位三和弦把根音放在最低声部。第一转位把三音放在最低声部，第二转位把五音放在最低声部。构成音没有改变，只是排列改变。", "A root-position triad places the root in the bass. First inversion places the third in the bass; second inversion places the fifth there. The chord tones remain the same, but their arrangement changes.", "基本形ではルートが最低音になります。第1転回形では3度、第2転回形では5度が最低音になります。構成音は変わらず、配置だけが変わります。"],
          ["转位可以让低音线条更平滑，也能改变和弦的重心与听感。识别转位时，应先确认和弦的根音，再检查最低音。", "Inversions can create smoother bass lines and change the chord's weight and sound. To identify an inversion, determine the root first, then inspect the bass note.", "転回形はベースラインを滑らかにし、コードの重心や響きを変えます。転回形を判別するときは、まずルートを確認し、その後ベース音を調べます。"]
        ]
      )
    ],
    keyTakeaways: lessonList([
      ["三和弦通常由根音、三音和五音组成。", "三度叠置是常见的三和弦构造方法。", "三音决定大、小和弦的主要性质。", "转位改变最低音，不改变和弦构成音。"],
      ["A triad commonly contains a root, third, and fifth.", "Stacking thirds is a common way to build triads.", "The third largely determines major or minor quality.", "Inversion changes the bass note, not the chord tones."],
      ["三和音は一般にルート・3度・5度で構成されます。", "3度を積み重ねる方法がよく使われます。", "3度はメジャーかマイナーかを大きく左右します。", "転回形は最低音を変えますが、構成音は変えません。"]
    ]),
    activity: {
      title: lessonText(["构建并聆听三和弦", "Build and Listen to Triads", "三和音を作って聴こう"]),
      instructions: lessonList([
        ["使用键盘或钢琴软件弹奏 C、E、G，并分别指出根音、三音和五音。", "Play C, E, and G on a keyboard or piano app, and identify the root, third, and fifth.", "鍵盤やピアノアプリでC・E・Gを弾き、ルート・3度・5度を確認しましょう。"],
        ["将三个音重新排列为 E、G、C，再排列为 G、C、E，比较最低音的变化。", "Rearrange the notes as E–G–C and then G–C–E. Compare how the bass note changes.", "音をE・G・C、次にG・C・Eと並べ替え、最低音の変化を比べましょう。"],
        ["尝试在 DAW 中录制根音位和两个转位，比较它们连接到下一个和弦时的流畅程度。", "Record root position and both inversions in a DAW, then compare how smoothly each connects to the next chord.", "DAWで基本形と2種類の転回形を録音し、次のコードへのつながりを比べましょう。"]
      ]),
      reflection: lessonText(["当和弦的最低音改变时，为什么它仍可能是同一个和弦？", "Why can a chord remain the same chord when its lowest note changes?", "最低音が変わっても、同じコードであり続けるのはなぜでしょうか？"])
    },
    quiz: [
      lessonQuestion(["C 大三和弦的三个构成音是什么？", "What are the three notes of a C major triad?", "Cメジャー三和音の3つの構成音は何ですか？"], [["C、E、G", "C、D、G", "C、F、A", "C、E♭、G"], ["C, E, G", "C, D, G", "C, F, A", "C, E♭, G"], ["C・E・G", "C・D・G", "C・F・A", "C・E♭・G"]], 0, ["C 大三和弦由 C、E、G 构成。", "A C major triad contains C, E, and G.", "Cメジャー三和音はC・E・Gで構成されます。"]),
      lessonQuestion(["三和弦中主要决定大小性质的是哪一个音？", "Which chord tone primarily determines major or minor quality?", "メジャーかマイナーかを主に決める構成音はどれですか？"], [["根音", "三音", "五音", "最低音"], ["Root", "Third", "Fifth", "Bass note"], ["ルート", "3度", "5度", "ベース音"]], 1, ["三音与根音之间的大三度或小三度决定主要性质。", "The major or minor third above the root determines the triad's basic quality.", "ルートからの長3度または短3度が、三和音の基本的な性質を決めます。"]),
      lessonQuestion(["第一转位的最低音通常是什么？", "What is in the bass in first inversion?", "第1転回形の最低音は何ですか？"], [["根音", "三音", "五音", "七音"], ["Root", "Third", "Fifth", "Seventh"], ["ルート", "3度", "5度", "7度"]], 1, ["第一转位把三音放在最低声部。", "First inversion places the third in the bass.", "第1転回形では3度が最低音になります。"]),
      lessonQuestion(["转位会改变什么？", "What does an inversion change?", "転回形によって変わるものは何ですか？"], [["和弦构成音", "和弦根音名称", "最低音与排列", "音阶调号"], ["The chord tones", "The chord's root name", "The bass note and arrangement", "The key signature"], ["コードの構成音", "コードのルート名", "最低音と配置", "調号"]], 2, ["转位改变和弦音的排列及最低音，但不改变构成音集合。", "An inversion changes the arrangement and bass note, not the set of chord tones.", "転回形は配置と最低音を変えますが、構成音の集合は変えません。"])
    ]
  },

  {
    id: "major-and-minor-chords",
    introduction: lessonText([
      "大三和弦与小三和弦是流行音乐、游戏配乐和 Vocaloid 歌曲中最常见的和弦类型之一。它们的区别主要来自根音与三音之间的音程。理解这种差异，能帮助你控制音乐的明暗感与情绪色彩。",
      "Major and minor triads are among the most common chord types in pop music, game soundtracks, and Vocaloid songs. Their main difference is the interval between the root and third. Understanding this distinction helps shape harmonic color and emotional character.",
      "メジャー三和音とマイナー三和音は、ポップスやゲーム音楽、ボカロ曲でよく使われます。主な違いはルートと3度の音程です。この違いを理解すると、和声の明るさや感情的な色合いをコントロールできます。"
    ]),
    sections: [
      lessonSection("major-triad",
        ["1. 大三和弦的结构", "1. Major Triad Structure", "1. メジャー三和音の構造"],
        [
          ["大三和弦由根音、上方大三度和上方纯五度组成。以 C 大三和弦为例，C 到 E 是大三度，C 到 G 是纯五度。", "A major triad contains a root, a major third above it, and a perfect fifth. In C major, C–E is a major third and C–G is a perfect fifth.", "メジャー三和音はルート・長3度・完全5度で構成されます。CメジャーではC–Eが長3度、C–Gが完全5度です。"],
          ["从根音到三音为四个半音，三音到五音为三个半音。这个结构可以作为辨认大三和弦的实用方法。", "There are four semitones from root to third and three from third to fifth. This pattern is a useful way to recognize a major triad.", "ルートから3度までは半音4つ、3度から5度までは半音3つです。この配置はメジャー三和音を見分ける目安になります。"]
        ],
        { title: ["C 大三和弦", "C Major Triad", "Cメジャー三和音"], lines: [
          ["C → E：4 个半音", "C → E: 4 semitones", "C → E：半音4つ"],
          ["E → G：3 个半音", "E → G: 3 semitones", "E → G：半音3つ"],
          ["C → G：纯五度", "C → G: perfect fifth", "C → G：完全5度"]
        ]}
      ),
      lessonSection("minor-triad",
        ["2. 小三和弦的结构", "2. Minor Triad Structure", "2. マイナー三和音の構造"],
        [
          ["小三和弦由根音、上方小三度和上方纯五度组成。以 A 小三和弦为例，A 到 C 是小三度，A 到 E 是纯五度。", "A minor triad contains a root, a minor third, and a perfect fifth. In A minor, A–C is a minor third and A–E is a perfect fifth.", "マイナー三和音はルート・短3度・完全5度で構成されます。イ短調ではA–Cが短3度、A–Eが完全5度です。"],
          ["根音到三音为三个半音，三音到五音为四个半音。与大三和弦相比，三音降低了一个半音，而根音和五音保持不变。", "There are three semitones from root to third and four from third to fifth. Compared with a major triad, the third is lowered by one semitone while the root and fifth stay the same.", "ルートから3度までは半音3つ、3度から5度までは半音4つです。メジャー三和音と比べると、ルートと5度は同じで3度が半音低くなります。"]
        ],
        { title: ["A 小三和弦", "A Minor Triad", "Aマイナー三和音"], lines: [
          ["A → C：3 个半音", "A → C: 3 semitones", "A → C：半音3つ"],
          ["C → E：4 个半音", "C → E: 4 semitones", "C → E：半音4つ"],
          ["A → E：纯五度", "A → E: perfect fifth", "A → E：完全5度"]
        ]}
      ),
      lessonSection("compare-major-minor",
        ["3. 比较大小三和弦", "3. Comparing Major and Minor", "3. メジャーとマイナーの比較"],
        [
          ["大小三和弦通常使用相同的根音和五音，只改变三音。例如 C 大三和弦 C–E–G 与 C 小三和弦 C–E♭–G 只相差一个音。", "Major and minor triads often share the same root and fifth, changing only the third. C–E–G and C–E♭–G differ by just one note.", "メジャーとマイナーは同じルートと5度を使い、3度だけを変えることがよくあります。C–E–GとC–E♭–Gは1音だけが異なります。"],
          ["大三和弦常被描述为明亮，小三和弦常被描述为较暗，但情绪并非绝对。速度、音色、节奏、旋律和上下文都会影响听感。", "Major chords are often described as bright and minor chords as darker, but these associations are not absolute. Tempo, timbre, rhythm, melody, and context all shape perception.", "メジャーは明るく、マイナーは暗いと表現されることがありますが、感情は絶対ではありません。テンポ・音色・リズム・旋律・文脈も聴感に影響します。"]
        ]
      ),
      lessonSection("identify-chord-quality",
        ["4. 听辨与实际应用", "4. Listening and Practical Use", "4. 聴き分けと実践"],
        [
          ["听辨时可以先比较根音与三音的距离，再确认五音是否形成纯五度。使用同一根音演奏大小三和弦，差异会更容易听出来。", "When identifying chord quality by ear, compare the distance from root to third, then check whether the fifth is perfect. Playing major and minor triads on the same root makes the difference easier to hear.", "聴き分けでは、まずルートと3度の距離を比べ、5度が完全5度か確認します。同じルートでメジャーとマイナーを弾くと違いが分かりやすくなります。"],
          ["创作时不要只根据和弦的大小性质判断情绪。可以通过旋律音、节奏密度、配器和音区，让同一个和弦产生不同表达。", "Do not rely on chord quality alone to create emotion. Melody notes, rhythmic density, instrumentation, and register can give the same chord very different expressive roles.", "作曲ではコードの種類だけで感情を決めないようにしましょう。旋律・リズムの密度・楽器編成・音域によって、同じコードでも表現は変わります。"]
        ]
      )
    ],
    keyTakeaways: lessonList([
      ["大三和弦的音程结构是大三度加小三度。", "小三和弦的音程结构是小三度加大三度。", "大小三和弦通常都包含纯五度。", "情绪表达还受到旋律、节奏、音色和上下文影响。"],
      ["A major triad stacks a major third and a minor third.", "A minor triad stacks a minor third and a major third.", "Both commonly contain a perfect fifth.", "Emotion also depends on melody, rhythm, timbre, and context."],
      ["メジャー三和音は長3度と短3度を積み重ねます。", "マイナー三和音は短3度と長3度を積み重ねます。", "どちらも一般に完全5度を含みます。", "感情は旋律・リズム・音色・文脈にも左右されます。"]
    ]),
    activity: {
      title: lessonText(["大小三和弦听辨练习", "Major and Minor Listening Exercise", "メジャーとマイナーの聴き分け"]),
      instructions: lessonList([
        ["在键盘上演奏 C–E–G，再演奏 C–E♭–G，保持根音和五音不变。", "Play C–E–G, then C–E♭–G, keeping the root and fifth unchanged.", "鍵盤でC–E–Gを弾き、次にC–E♭–Gを弾きます。ルートと5度は変えません。"],
        ["分别录下两种和弦，闭上眼睛随机播放并判断大小性质。", "Record both chords, play them in random order with your eyes closed, and identify their quality.", "2種類のコードを録音し、目を閉じてランダムに再生し、種類を判断しましょう。"],
        ["为同一段旋律分别配上大三和弦和小三和弦，记录情绪和方向感的变化。", "Harmonize the same melody with major and minor triads, and note changes in mood and direction.", "同じ旋律にメジャーとマイナーの三和音を付け、感情や方向性の変化を記録しましょう。"]
      ]),
      reflection: lessonText(["如果只把三音降低半音，为什么和弦的性质会明显改变？", "Why can lowering only the third by one semitone noticeably change a chord's quality?", "3度だけを半音下げると、なぜコードの性質が大きく変わるのでしょうか？"])
    },
    quiz: [
      lessonQuestion(["大三和弦根音到三音的音程是什么？", "What is the interval from root to third in a major triad?", "メジャー三和音のルートから3度までの音程は何ですか？"], [["小三度", "大三度", "纯四度", "纯五度"], ["Minor third", "Major third", "Perfect fourth", "Perfect fifth"], ["短3度", "長3度", "完全4度", "完全5度"]], 1, ["大三和弦的根音到三音是大三度。", "A major triad has a major third from root to third.", "メジャー三和音ではルートから3度までが長3度です。"]),
      lessonQuestion(["小三和弦根音到三音相隔多少半音？", "How many semitones separate the root and third of a minor triad?", "マイナー三和音のルートと3度の間は半音いくつですか？"], [["2", "3", "4", "5"], ["2", "3", "4", "5"], ["2", "3", "4", "5"]], 1, ["小三度相隔三个半音。", "A minor third spans three semitones.", "短3度は半音3つです。"]),
      lessonQuestion(["C 大三和弦与 C 小三和弦通常相差哪个音？", "Which note usually differs between C major and C minor triads?", "CメジャーとCマイナーの三和音で通常異なる音はどれですか？"], [["C", "E 与 E♭", "G", "所有音"], ["C", "E and E♭", "G", "Every note"], ["C", "EとE♭", "G", "すべての音"]], 1, ["两者通常只改变三音。", "They usually differ only in the third.", "通常、異なるのは3度だけです。"]),
      lessonQuestion(["判断和弦情绪时，哪种观点更准确？", "Which statement about chord emotion is more accurate?", "コードの感情を判断する考え方として正確なのはどれですか？"], [["大和弦永远快乐", "小和弦永远悲伤", "还要考虑旋律、节奏和音色", "只看音量"], ["Major chords are always happy", "Minor chords are always sad", "Melody, rhythm, and timbre also matter", "Only volume matters"], ["メジャーは常に楽しい", "マイナーは常に悲しい", "旋律・リズム・音色も重要", "音量だけで決まる"]], 2, ["和弦性质只是表达的一部分，音乐上下文同样重要。", "Chord quality is only one part of expression; musical context also matters.", "コードの種類は表現の一部であり、音楽的な文脈も重要です。"])
    ]
  },

  {
    id: "seventh-chords",
    introduction: lessonText([
      "七和弦是在三和弦上继续叠加一个三度，形成四个不同的和弦构成音。它们能带来更丰富的色彩、张力和风格特征，在爵士、R&B、流行音乐与电子音乐中都很常见。",
      "A seventh chord adds another third above a triad, creating four distinct chord tones. Seventh chords offer richer color, tension, and stylistic character, and are common in jazz, R&B, pop, and electronic music.",
      "7thコードは三和音の上にさらに3度を重ね、4つの異なる構成音を作ります。より豊かな響きや緊張感、スタイル上の特徴を生み、ジャズ・R&B・ポップス・電子音楽でよく使われます。"
    ]),
    sections: [
      lessonSection("seventh-chord-structure",
        ["1. 七和弦的构成", "1. Seventh Chord Structure", "1. 7thコードの構造"],
        [
          ["七和弦通常由根音、三音、五音和七音组成。它可以理解为三和弦继续向上叠加三度，因此名称中的七表示根音到最高构成音的七度关系。", "A seventh chord commonly contains a root, third, fifth, and seventh. It can be understood as a triad with another third stacked above it; the seventh refers to the interval from the root to the upper chord tone.", "7thコードは一般にルート・3度・5度・7度で構成されます。三和音の上にさらに3度を重ねたもので、名称の7はルートから最上部の構成音までの音程を表します。"],
          ["七和弦不是简单地在三和弦旁边添加任意第七个音。必须根据根音和调式判断七音的音程质量。", "A seventh chord is not formed by adding any arbitrary seventh note. The quality of the seventh must be determined relative to the root and the chord's structure.", "7thコードは任意の7番目の音を追加するだけではありません。ルートに対する7度の種類とコード構造を確認する必要があります。"]
        ],
        { title: ["Cmaj7 的构成音", "Notes in Cmaj7", "Cmaj7の構成音"], lines: [
          ["C：根音", "C: root", "C：ルート"],
          ["E：三音", "E: third", "E：3度"],
          ["G：五音", "G: fifth", "G：5度"],
          ["B：大七音", "B: major seventh", "B：長7度"]
        ]}
      ),
      lessonSection("common-seventh-types",
        ["2. 常见七和弦类型", "2. Common Seventh Chord Types", "2. よく使われる7thコード"],
        [
          ["常见类型包括大七和弦（maj7）、属七和弦（7）、小七和弦（m7）和半减七和弦（m7♭5）。它们的三和弦基础与七音质量各不相同。", "Common types include major seventh (maj7), dominant seventh (7), minor seventh (m7), and half-diminished seventh (m7♭5). They differ in their underlying triad and seventh.", "代表的な種類にはメジャー7（maj7）、ドミナント7（7）、マイナー7（m7）、ハーフディミニッシュ（m7♭5）があります。三和音の種類と7度の構造が異なります。"],
          ["属七和弦常具有较强的解决倾向；大七和弦常带有细腻、开放的色彩；小七和弦常见于柔和或律动型伴奏。这些只是常见倾向，并非固定规则。", "Dominant sevenths often have a strong tendency to resolve; major sevenths can sound smooth and open; minor sevenths are common in mellow or groove-based accompaniment. These are tendencies, not fixed rules.", "ドミナント7は強い解決感を持つことが多く、メジャー7は滑らかで開放的な響き、マイナー7は穏やかな伴奏でよく使われます。ただし絶対的な規則ではありません。"]
        ]
      ),
      lessonSection("dominant-function",
        ["3. 属七和弦与解决", "3. Dominant Sevenths and Resolution", "3. ドミナント7と解決"],
        [
          ["在 C 大调中，G7 的构成音是 G、B、D、F。B 是导音，F 与 B 之间形成三全音，这种不稳定关系常推动和弦解决到 C。", "In C major, G7 contains G, B, D, and F. B is the leading tone, and B–F forms a tritone. This unstable relationship often drives the chord toward C.", "ハ長調のG7はG・B・D・Fで構成されます。Bは導音で、B–Fはトライトーンを形成します。この不安定さがCへの解決を促すことがあります。"],
          ["属七到主和弦是常见的 V7–I 进行，但音乐也可以延迟解决、转向其他和弦，或使用非传统的和声路径。", "V7–I is a common dominant-to-tonic progression, but music can delay the resolution, move to another chord, or use less conventional harmonic paths.", "V7–Iは一般的なドミナントからトニックへの進行ですが、解決を遅らせたり、別のコードへ進んだり、伝統的でない和声を使うこともできます。"]
        ],
        { title: ["G7 到 C", "G7 Resolving to C", "G7からCへの解決"], lines: [
          ["G7：G – B – D – F", "G7: G – B – D – F", "G7：G – B – D – F"],
          ["C：C – E – G", "C: C – E – G", "C：C – E – G"],
          ["B 常向上行解决到 C", "B often resolves upward to C", "BはCへ上行して解決することが多い"]
        ]}
      ),
      lessonSection("seventh-chord-voicing",
        ["4. 七和弦的排列与应用", "4. Voicing and Using Seventh Chords", "4. 7thコードの配置と使い方"],
        [
          ["七和弦可以改变音符排列、使用转位或省略某些构成音。实际编曲中，低音通常承担根音或其他和弦音，高音区负责色彩与旋律性。", "Seventh chords can be rearranged, inverted, or voiced with some chord tones omitted. In arrangements, the bass may carry the root or another chord tone while upper parts provide color and melodic detail.", "7thコードは音の順序を変えたり、転回形にしたり、一部の構成音を省略したりできます。編曲ではベースがルートなどを担当し、高音域が色彩や旋律性を加えることがあります。"],
          ["使用七和弦时要注意旋律与其他声部是否产生不必要的冲突。先听整体效果，再决定是否保留所有构成音。", "When using seventh chords, check whether the melody and other parts create unwanted clashes. Listen to the whole arrangement before deciding whether every chord tone is needed.", "7thコードを使うときは、旋律や他のパートと不要な衝突がないか確認しましょう。すべての構成音を残すかどうかは、全体を聴いて判断します。"]
        ]
      )
    ],
    keyTakeaways: lessonList([
      ["七和弦通常包含根音、三音、五音和七音。", "maj7、7、m7 和 m7♭5 是常见类型。", "属七和弦常通过导音与三全音产生解决倾向。", "排列、转位和省略音可以改变实际编曲效果。"],
      ["A seventh chord commonly contains root, third, fifth, and seventh.", "maj7, 7, m7, and m7♭5 are common types.", "Dominant sevenths often create resolution through the leading tone and tritone.", "Voicing, inversion, and omitted tones affect the arrangement."],
      ["7thコードは一般にルート・3度・5度・7度を含みます。", "maj7・7・m7・m7♭5は代表的な種類です。", "ドミナント7は導音とトライトーンによって解決感を生みます。", "配置・転回形・省略音は編曲の響きを変えます。"]
    ]),
    activity: {
      title: lessonText(["制作四种七和弦", "Build Four Seventh Chords", "4種類の7thコードを作ろう"]),
      instructions: lessonList([
        ["在键盘或钢琴卷帘中构建 Cmaj7、C7、Cm7 和 Cm7♭5。", "Build Cmaj7, C7, Cm7, and Cm7♭5 on a keyboard or piano roll.", "鍵盤またはピアノロールでCmaj7・C7・Cm7・Cm7♭5を作りましょう。"],
        ["逐个记录每个和弦的根音、三音、五音和七音。", "Write down the root, third, fifth, and seventh of each chord.", "それぞれのコードのルート・3度・5度・7度を記録しましょう。"],
        ["演奏 G7 后接 C，观察 B 和 F 的声部如何移动。", "Play G7 followed by C, and observe how B and F move between the chords.", "G7の後にCを演奏し、BとFの声部がどう動くか観察しましょう。"]
      ]),
      reflection: lessonText(["为什么 G7 到 C 的进行通常具有明显的解决感？", "Why does G7 moving to C often create a strong sense of resolution?", "G7からCへの進行は、なぜ強い解決感を生みやすいのでしょうか？"])
    },
    quiz: [
      lessonQuestion(["七和弦通常比三和弦多出哪个构成音？", "Which chord tone is added to a triad to form a seventh chord?", "三和音に追加して7thコードを作る構成音はどれですか？"], [["二音", "四音", "七音", "九音"], ["Second", "Fourth", "Seventh", "Ninth"], ["2度", "4度", "7度", "9度"]], 2, ["七和弦在三和弦上叠加七音。", "A seventh chord adds a seventh above the triad.", "7thコードは三和音の上に7度を加えます。"]),
      lessonQuestion(["Cmaj7 的构成音是哪一组？", "Which set of notes forms Cmaj7?", "Cmaj7を構成する音はどれですか？"], [["C E G B", "C E♭ G B♭", "C E G B♭", "C F A C"], ["C E G B", "C E♭ G B♭", "C E G B♭", "C F A C"], ["C・E・G・B", "C・E♭・G・B♭", "C・E・G・B♭", "C・F・A・C"]], 0, ["Cmaj7 包含大三和弦 C–E–G 和大七音 B。", "Cmaj7 contains C–E–G and the major seventh B.", "Cmaj7はC・E・Gと長7度のBを含みます。"]),
      lessonQuestion(["C 大调中的 G7 属于哪个级数功能？", "What is the harmonic role of G7 in C major?", "ハ長調におけるG7の和声機能は何ですか？"], [["主和弦", "属七和弦", "下属和弦", "中音和弦"], ["Tonic", "Dominant seventh", "Subdominant", "Mediant"], ["トニック", "ドミナント7", "サブドミナント", "メディアント"]], 1, ["G 是 C 大调的第五级，G7 是属七和弦。", "G is the fifth scale degree in C major, so G7 is the dominant seventh.", "Gはハ長調の第5音なので、G7はドミナント7です。"]),
      lessonQuestion(["G7 中最典型的不稳定音程是哪一个？", "Which characteristic unstable interval appears in G7?", "G7に含まれる代表的な不安定音程はどれですか？"], [["纯八度", "大六度", "三全音", "纯四度"], ["Perfect octave", "Major sixth", "Tritone", "Perfect fourth"], ["完全8度", "長6度", "トライトーン", "完全4度"]], 2, ["G7 的 B 与 F 构成三全音。", "B and F in G7 form a tritone.", "G7のBとFはトライトーンを形成します。"])
    ]
  },

  {
    id: "diatonic-chords",
    introduction: lessonText([
      "调内和弦是从某个音阶的音符出发构建的和弦。掌握调内和弦与罗马数字级数，可以帮助你分析和弦进行、在不同调之间移调，并理解流行歌曲常见的和声逻辑。",
      "Diatonic chords are built from the notes of a particular scale. Learning diatonic chords and Roman numeral analysis helps you analyze progressions, transpose between keys, and understand common harmonic patterns in popular music.",
      "ダイアトニックコードは、特定の音階に含まれる音だけで作るコードです。ダイアトニックコードとローマ数字による度数表記を学ぶと、コード進行の分析や移調、ポップスの和声の理解に役立ちます。"
    ]),
    sections: [
      lessonSection("build-diatonic-chords",
        ["1. 从音阶构建调内和弦", "1. Building Diatonic Chords", "1. ダイアトニックコードの作り方"],
        [
          ["在一个自然大调音阶中，从每个音级开始，隔一个音取一个音，可以构建七个三和弦。每个和弦都只使用该音阶中的音。", "In a natural major scale, start on each scale degree and take every other note to build seven triads. Each chord uses only notes from that scale.", "自然長音階の各音から1音おきに音を取ると、7つの三和音を作れます。それぞれのコードはその音階の音だけを使います。"],
          ["以 C 大调为例，七个调内三和弦依次是 C、Dm、Em、F、G、Am、Bdim。不同调的音名不同，但级数性质保持相同。", "In C major, the seven diatonic triads are C, Dm, Em, F, G, Am, and Bdim. Note names change in other keys, but their scale-degree qualities follow the same pattern.", "ハ長調ではC・Dm・Em・F・G・Am・Bdimの7つです。他の調では音名が変わりますが、度数ごとの性質は同じパターンになります。"]
        ],
        { title: ["C 大调调内三和弦", "Diatonic Triads in C Major", "ハ長調のダイアトニック三和音"], lines: [
          ["I：C 大三和弦", "I: C major", "I：Cメジャー"],
          ["ii：D 小三和弦", "ii: D minor", "ii：Dマイナー"],
          ["iii：E 小三和弦", "iii: E minor", "iii：Eマイナー"],
          ["IV：F 大三和弦；V：G 大三和弦；vi：A 小三和弦；vii°：B 减三和弦", "IV: F major; V: G major; vi: A minor; vii°: B diminished", "IV：Fメジャー、V：Gメジャー、vi：Aマイナー、vii°：Bディミニッシュ"]
        ]}
      ),
      lessonSection("roman-numerals",
        ["2. 罗马数字级数", "2. Roman Numeral Analysis", "2. ローマ数字による度数表記"],
        [
          ["罗马数字表示和弦根音在音阶中的级数。大写通常代表大三和弦，小写通常代表小三和弦，带有 ° 的小写数字常用于表示减三和弦。", "Roman numerals show the scale degree of a chord's root. Uppercase usually indicates a major triad, lowercase a minor triad, and a lowercase numeral with ° commonly indicates a diminished triad.", "ローマ数字はコードのルートが音階の何番目かを示します。大文字は通常メジャー、小文字はマイナー、小文字に°を付ける表記はディミニッシュ三和音を示します。"],
          ["分析时要先确定调性中心，再判断每个和弦根音的级数。不要把和弦名称与级数符号混为一谈，因为同一个级数可以移调到不同音高。", "To analyze a progression, identify the tonal center first, then determine each chord root's scale degree. Do not confuse chord names with Roman numerals: the same degree can be transposed to different pitches.", "分析ではまず調の中心を特定し、各コードのルートが何度か判断します。コード名とローマ数字を混同しないでください。同じ度数は異なる音高へ移調できます。"]
        ]
      ),
      lessonSection("major-key-pattern",
        ["3. 大调中的和弦性质规律", "3. Chord Qualities in Major Keys", "3. 長調におけるコードの性質"],
        [
          ["自然大调的三和弦性质规律为：I 大、ii 小、iii 小、IV 大、V 大、vi 小、vii° 减。这个规律来自音阶中各音之间的实际音程。", "The major-key triad pattern is I major, ii minor, iii minor, IV major, V major, vi minor, and vii° diminished. This pattern comes from the intervals within the scale.", "自然長調の三和音はIメジャー、iiマイナー、iiiマイナー、IVメジャー、Vメジャー、viマイナー、vii°ディミニッシュという順になります。これは音階内の音程から生まれます。"],
          ["调内七和弦也可以继续构建，例如 C 大调中的 Imaj7、ii7、iii7、IVmaj7、V7、vi7 和 viiø7。实际使用时仍要结合旋律与风格。", "Diatonic seventh chords can also be built, such as Imaj7, ii7, iii7, IVmaj7, V7, vi7, and viiø7 in C major. Their use still depends on melody and style.", "ダイアトニックな7thコードも作れます。ハ長調ではImaj7・ii7・iii7・IVmaj7・V7・vi7・viiø7です。実際の使用では旋律やスタイルも考慮します。"]
        ]
      ),
      lessonSection("transpose-with-degrees",
        ["4. 用级数进行移调", "4. Transposing with Scale Degrees", "4. 度数を使った移調"],
        [
          ["当和弦进行用罗马数字表示时，可以保留它的结构并移动到其他调。例如 I–V–vi–IV 在 C 大调中是 C–G–Am–F，在 G 大调中则是 G–D–Em–C。", "When a progression is written in Roman numerals, its structure can be moved to another key. I–V–vi–IV is C–G–Am–F in C major and G–D–Em–C in G major.", "コード進行をローマ数字で表すと、構造を保ったまま別の調へ移せます。I–V–vi–IVはハ長調ではC–G–Am–F、ト長調ではG–D–Em–Cです。"],
          ["移调时要保持级数与和弦性质，而不是机械地把所有和弦移动相同的半音数。先确定目标调的音阶，再重新构建各级和弦。", "When transposing, preserve the scale degrees and chord qualities rather than shifting every chord by an arbitrary number of semitones. Build the chords from the target scale.", "移調では、すべてのコードを機械的に同じ半音数だけ動かすのではなく、度数とコードの性質を保ちます。目標の音階からコードを作り直しましょう。"]
        ]
      )
    ],
    keyTakeaways: lessonList([
      ["调内和弦只使用指定音阶中的音。", "大调三和弦性质规律为 I、ii、iii、IV、V、vi、vii°。", "罗马数字表示和弦根音的音阶级数。", "级数表示法能帮助你把和弦进行移调到其他调。"],
      ["Diatonic chords use notes from a chosen scale.", "The major-key triad pattern is I, ii, iii, IV, V, vi, vii°.", "Roman numerals indicate the scale degree of a chord root.", "Degree notation makes it easier to transpose progressions."],
      ["ダイアトニックコードは指定した音階の音だけを使います。", "長調の三和音はI・ii・iii・IV・V・vi・vii°の順です。", "ローマ数字はコードのルートの度数を示します。", "度数表記を使うとコード進行を移調しやすくなります。"]
    ]),
    activity: {
      title: lessonText(["分析并移调一组和弦", "Analyze and Transpose a Progression", "コード進行を分析して移調しよう"]),
      instructions: lessonList([
        ["在 C 大调中写出七个调内三和弦，并标注罗马数字。", "Write the seven diatonic triads in C major and label them with Roman numerals.", "ハ長調の7つのダイアトニック三和音を書き、ローマ数字を付けましょう。"],
        ["选择 I–V–vi–IV 进行，先写出 C 大调中的和弦名称。", "Choose I–V–vi–IV and write its chord names in C major.", "I–V–vi–IVを選び、ハ長調でのコード名を書きましょう。"],
        ["将同一进行移调到 G 大调，检查每个和弦的大小性质是否正确。", "Transpose the progression to G major and check that every chord quality remains correct.", "同じ進行をト長調に移調し、各コードの性質が正しいか確認しましょう。"]
      ]),
      reflection: lessonText(["为什么使用罗马数字比只记住固定和弦名称更有助于理解和移调？", "Why is Roman numeral analysis more useful for understanding and transposing than memorizing chord names alone?", "コード名だけを暗記するより、ローマ数字で分析する方が理解や移調に役立つのはなぜでしょうか？"])
    },
    quiz: [
      lessonQuestion(["C 大调中的 ii 级三和弦是什么？", "What is the ii triad in C major?", "ハ長調のiiの三和音は何ですか？"], [["C", "Dm", "Em", "F"], ["C", "Dm", "Em", "F"], ["C", "Dm", "Em", "F"]], 1, ["C 大调的第二级根音是 D，调内三和弦为 Dm。", "The second degree in C major is D, and its diatonic triad is D minor.", "ハ長調の第2音はDで、ダイアトニック三和音はDmです。"]),
      lessonQuestion(["大调中的 vii° 通常表示什么和弦？", "What chord quality does vii° usually represent in a major key?", "長調のvii°は通常どの種類のコードですか？"], [["大三和弦", "小三和弦", "减三和弦", "增三和弦"], ["Major triad", "Minor triad", "Diminished triad", "Augmented triad"], ["メジャー三和音", "マイナー三和音", "ディミニッシュ三和音", "オーギュメント三和音"]], 2, ["vii° 是以第七级为根音的减三和弦。", "vii° is a diminished triad built on the seventh scale degree.", "vii°は第7音をルートとするディミニッシュ三和音です。"]),
      lessonQuestion(["C 大调的 V 级和弦是什么？", "What is the V chord in C major?", "ハ長調のVコードは何ですか？"], [["F", "Am", "G", "Bdim"], ["F", "Am", "G", "Bdim"], ["F", "Am", "G", "Bdim"]], 2, ["C 大调第五级是 G，因此 V 是 G 大三和弦。", "The fifth degree is G, so V is G major.", "第5音はGなので、VはGメジャーです。"]),
      lessonQuestion(["I–V–vi–IV 在 G 大调中是哪一组？", "Which chords form I–V–vi–IV in G major?", "ト長調のI–V–vi–IVはどの組み合わせですか？"], [["G–D–Em–C", "C–G–Am–F", "G–C–D–Em", "G–Dm–Em–C"], ["G–D–Em–C", "C–G–Am–F", "G–C–D–Em", "G–Dm–Em–C"], ["G–D–Em–C", "C–G–Am–F", "G–C–D–Em", "G–Dm–Em–C"]], 0, ["G 大调的 I、V、vi、IV 分别是 G、D、Em、C。", "In G major, I, V, vi, and IV are G, D, Em, and C.", "ト長調ではI・V・vi・IVはG・D・Em・Cです。"])
    ]
  },

  {
    id: "pop-chord-progressions",
    introduction: lessonText([
      "和弦进行是歌曲和声运动的骨架。流行音乐常通过少量和弦的重复、变化与重新排列建立段落辨识度。理解级数、低音走向和节奏安排，比死记某一组和弦名称更有创作价值。",
      "A chord progression is the harmonic framework of a song. Pop music often creates recognizable sections through repetition, variation, and rearrangement of a small set of chords. Understanding degrees, bass movement, and rhythm is more useful than memorizing one fixed set of chord names.",
      "コード進行は楽曲の和声的な骨格です。ポップスでは少数のコードを繰り返したり、変化させたり、順番を変えたりしてセクションの個性を作ります。特定のコード名を暗記するより、度数・ベースの動き・リズムを理解することが大切です。"
    ]),
    sections: [
      lessonSection("progression-function",
        ["1. 和弦进行与和声功能", "1. Progressions and Harmonic Function", "1. コード進行と和声機能"],
        [
          ["和弦进行是和弦按时间顺序连接形成的模式。常见功能可概括为主功能、下属功能和属功能，它们分别提供稳定、离开稳定中心和产生回归期待等作用。", "A progression is a sequence of chords connected over time. Broad harmonic functions include tonic, predominant, and dominant, which provide stability, movement away from the center, and expectation of return.", "コード進行は時間の中でコードを順につなげたものです。和声機能は大きくトニック・サブドミナント系・ドミナントに分けられ、安定・展開・回帰への期待を作ります。"],
          ["功能并非只由一个和弦名称决定。调性、旋律、节拍位置、低音和上下文都会影响和弦在音乐中的作用。", "Function is not determined by a chord name alone. Key, melody, metrical position, bass, and context all affect a chord's role.", "機能はコード名だけでは決まりません。調・旋律・拍の位置・ベース・文脈が役割に影響します。"]
        ]
      ),
      lessonSection("common-pop-patterns",
        ["2. 常见流行和弦进行", "2. Common Pop Progressions", "2. よく使われるポップスの進行"],
        [
          ["I–V–vi–IV、vi–IV–I–V、I–vi–IV–V 等进行经常出现在流行音乐中。它们的熟悉感来自调性功能、旋律写法和重复结构，而不是某种不可改变的公式。", "Progressions such as I–V–vi–IV, vi–IV–I–V, and I–vi–IV–V appear frequently in pop music. Their familiarity comes from tonal function, melodic writing, and repetition, not from an unchangeable formula.", "I–V–vi–IV、vi–IV–I–V、I–vi–IV–Vなどはポップスでよく使われます。親しみやすさは調性機能・旋律・反復構造から生まれ、絶対的な公式ではありません。"],
          ["同一进行可以通过改变速度、节奏型、转位、配器和旋律重音，产生完全不同的作品风格。", "The same progression can support very different styles by changing tempo, rhythmic pattern, inversion, instrumentation, and melodic accents.", "同じ進行でも、テンポ・リズム・転回形・楽器編成・旋律のアクセントを変えることで、まったく異なるスタイルになります。"]
        ],
        { title: ["I–V–vi–IV 在 C 大调", "I–V–vi–IV in C Major", "ハ長調のI–V–vi–IV"], lines: [
          ["I：C", "I: C", "I：C"],
          ["V：G", "V: G", "V：G"],
          ["vi：Am", "vi: Am", "vi：Am"],
          ["IV：F", "IV: F", "IV：F"]
        ]}
      ),
      lessonSection("bass-and-rhythm",
        ["3. 低音与节奏如何塑造进行", "3. How Bass and Rhythm Shape a Progression", "3. ベースとリズムが進行を形作る方法"],
        [
          ["低音常常强调和弦根音，但也可以使用转位、经过音或持续音。低音线条会影响和声的方向感，即使上方和弦保持不变，也可能改变听感。", "The bass often emphasizes chord roots but can also use inversions, passing notes, or pedal tones. Bass movement shapes harmonic direction, and can change the feel even when upper chords remain the same.", "ベースはルートを強調することが多いですが、転回形・経過音・ペダルポイントも使えます。上声部のコードが同じでも、ベースの動きで和声の方向性は変わります。"],
          ["节奏型决定和弦何时出现、持续多久以及如何与鼓组互动。切分、弱拍进入和延迟换和弦都能制造律动与期待。", "Rhythm determines when chords appear, how long they last, and how they interact with drums. Syncopation, offbeat entries, and delayed chord changes can create groove and anticipation.", "リズムはコードが現れるタイミングや長さ、ドラムとの関係を決めます。シンコペーション・裏拍からの開始・コードチェンジの遅れはグルーヴや期待感を作ります。"]
        ]
      ),
      lessonSection("variation-and-originality",
        ["4. 如何避免和弦进行听起来单调", "4. Avoiding Monotony", "4. 単調な進行を避ける方法"],
        [
          ["可以改变段落中的和弦节奏、延长某个和弦、替换转位，或在适当位置加入经过和弦。变化应服务于旋律和段落表达，而不是为了复杂而复杂。", "You can change chord rhythm, extend a chord, alter inversions, or add passing chords where appropriate. Variation should serve the melody and section's expression rather than complexity for its own sake.", "コードのリズムを変えたり、特定のコードを長くしたり、転回形を変えたり、適切な場所に経過コードを加えたりできます。変化は複雑さのためではなく、旋律やセクションの表現に役立つべきです。"],
          ["也可以保持和弦不变，只改变旋律、贝斯、鼓组或音色层次。重复能建立记忆点，变化则帮助听众感受到发展。", "You can also keep the chords unchanged while varying melody, bass, drums, or timbral layers. Repetition creates familiarity, while variation helps listeners perceive development.", "コードを変えずに、旋律・ベース・ドラム・音色レイヤーを変える方法もあります。反復は記憶に残り、変化は展開を感じさせます。"]
        ]
      )
    ],
    keyTakeaways: lessonList([
      ["和弦进行是和弦随时间连接形成的模式。", "主、下属和属功能提供不同的稳定与运动关系。", "低音线条和节奏型会改变和弦进行的听感。", "重复与变化需要共同服务于歌曲结构。"],
      ["A progression connects chords over time.", "Tonic, predominant, and dominant functions create different kinds of stability and movement.", "Bass lines and rhythmic patterns shape how progressions feel.", "Repetition and variation should work together to support song structure."],
      ["コード進行は時間の中でコードをつなげたパターンです。", "トニック・サブドミナント・ドミナントは異なる安定感と動きを作ります。", "ベースラインとリズムは進行の聴感を変えます。", "反復と変化を組み合わせて楽曲構成を支えましょう。"]
    ]),
    activity: {
      title: lessonText(["创作一段流行和弦进行", "Write a Pop Chord Progression", "ポップスのコード進行を作ろう"]),
      instructions: lessonList([
        ["选择一个大调，使用 I–V–vi–IV 创作四小节和弦进行。", "Choose a major key and write a four-bar I–V–vi–IV progression.", "長調を1つ選び、I–V–vi–IVの4小節の進行を作りましょう。"],
        ["分别尝试每小节一个和弦，以及每小节两个和弦的节奏安排。", "Try one chord per bar, then two chords per bar.", "1小節に1コードの場合と、2コードの場合を試しましょう。"],
        ["保持和弦不变，改变低音节奏或鼓组律动，比较作品的感觉。", "Keep the chords unchanged while changing the bass rhythm or drum groove, and compare the result.", "コードを変えずにベースのリズムやドラムのグルーヴを変え、結果を比べましょう。"]
      ]),
      reflection: lessonText(["一组常见和弦进行如何通过旋律、节奏和配器变得具有个人特色？", "How can a familiar chord progression become personal through melody, rhythm, and instrumentation?", "よくあるコード進行を、旋律・リズム・楽器編成によって自分らしいものにするにはどうすればよいでしょうか？"])
    },
    quiz: [
      lessonQuestion(["和弦进行指的是什么？", "What is a chord progression?", "コード進行とは何ですか？"], [["一组音色预设", "按时间顺序连接的和弦", "一条鼓组轨道", "单个音符"], ["A set of presets", "Chords connected over time", "A drum track", "A single note"], ["音色プリセットの集合", "時間の中でつながるコード", "ドラムトラック", "1つの音符"]], 1, ["和弦进行是和弦随时间依次连接形成的结构。", "A progression is a sequence of chords connected over time.", "コード進行は時間の中で順につながるコードの構造です。"]),
      lessonQuestion(["I–V–vi–IV 在 C 大调中是哪一组？", "Which set is I–V–vi–IV in C major?", "ハ長調のI–V–vi–IVはどれですか？"], [["C–G–Am–F", "C–F–G–Am", "Am–F–C–G", "C–Dm–Em–F"], ["C–G–Am–F", "C–F–G–Am", "Am–F–C–G", "C–Dm–Em–F"], ["C–G–Am–F", "C–F–G–Am", "Am–F–C–G", "C–Dm–Em–F"]], 0, ["I、V、vi、IV 分别对应 C、G、Am、F。", "I, V, vi, and IV correspond to C, G, Am, and F.", "I・V・vi・IVはC・G・Am・Fに対応します。"]),
      lessonQuestion(["哪一种方法可以改变相同和弦进行的律动？", "Which technique can change the groove of the same progression?", "同じコード進行のグルーヴを変える方法はどれですか？"], [["改变节奏型", "只改文件名", "只改变调号文字", "删除所有低音"], ["Change the rhythmic pattern", "Rename the file", "Change only the key label", "Remove all bass"], ["リズムパターンを変える", "ファイル名だけ変える", "調名の文字だけ変える", "ベースをすべて削除する"]], 0, ["节奏型会改变和弦进入和持续的方式，从而改变律动。", "Rhythm changes when chords enter and how long they last, shaping the groove.", "リズムはコードの開始や長さを変え、グルーヴを形作ります。"]),
      lessonQuestion(["关于常见流行和弦进行，哪项正确？", "Which statement about common pop progressions is correct?", "よく使われるポップスの進行について正しい説明はどれですか？"], [["只能用于一种风格", "必须完全照搬", "可以通过旋律和编曲产生变化", "不能移调"], ["They work in only one style", "They must be copied exactly", "Melody and arrangement can create variation", "They cannot be transposed"], ["1つのジャンルでしか使えない", "完全にそのまま使う必要がある", "旋律や編曲で変化を付けられる", "移調できない"]], 2, ["常见进行只是创作材料，旋律、节奏和编曲能赋予其不同个性。", "Common progressions are starting materials; melody, rhythm, and arrangement give them different identities.", "よくある進行は素材であり、旋律・リズム・編曲によって個性を与えられます。"])
    ]
  },

  {
    id: "melodic-motifs-and-phrases",
    introduction: lessonText([
      "旋律不只是连续排列的音符。一个有辨识度的短小音乐想法可以发展成动机，再通过重复、模进、节奏变化和音高变化形成完整乐句。理解动机与乐句，是写出有记忆点旋律的重要基础。",
      "A melody is more than a sequence of notes. A recognizable short musical idea can become a motif, then develop into phrases through repetition, sequence, and rhythmic or pitch variation. Understanding motifs and phrases is essential to writing memorable melodies.",
      "旋律は単なる音符の連続ではありません。印象的な短い音楽的アイデアをモチーフとして、反復・ゼクエンス・リズムや音高の変化によってフレーズへ発展させられます。モチーフとフレーズの理解は、記憶に残る旋律作りの基礎です。"
    ]),
    sections: [
      lessonSection("motif-definition",
        ["1. 什么是旋律动机", "1. What Is a Melodic Motif?", "1. 旋律モチーフとは"],
        [
          ["动机是具有辨识度的短小音乐单位，通常包含明确的节奏、音程或轮廓特征。它可以只有几个音，也可以是一段简短节奏。", "A motif is a short, recognizable musical unit, often defined by a distinctive rhythm, interval, or contour. It may contain only a few notes or a brief rhythmic figure.", "モチーフは特徴的なリズム・音程・音の輪郭を持つ短い音楽単位です。数音だけの場合も、短いリズムパターンの場合もあります。"],
          ["动机不一定要复杂。一个简单的三音上行、重复音型或切分节奏，只要具有辨识度，就可以成为后续发展的素材。", "A motif does not need to be complex. A simple three-note ascent, repeated-note figure, or syncopated rhythm can become material for further development if it is recognizable.", "モチーフは複雑である必要はありません。3音の上行・反復音型・シンコペーションなども、特徴があれば発展の素材になります。"]
        ]
      ),
      lessonSection("phrase-and-breath",
        ["2. 乐句与音乐呼吸", "2. Phrases and Musical Breathing", "2. フレーズと音楽的な呼吸"],
        [
          ["乐句是能够被听成一个相对完整音乐想法的旋律片段。它常通过起始、发展和结束形成方向感，类似语言中的一句话。", "A phrase is a melodic segment heard as a relatively complete musical thought. It often has a beginning, development, and ending, much like a sentence in speech.", "フレーズは、比較的まとまった音楽的な考えとして聴こえる旋律のまとまりです。話し言葉の文のように、始まり・展開・終わりを持つことがあります。"],
          ["乐句长度不必固定为四小节或八小节。节拍、速度、歌词、呼吸位置和作品风格都会影响乐句长度。", "Phrases do not have to be exactly four or eight bars. Meter, tempo, lyrics, breathing points, and style all influence phrase length.", "フレーズは必ず4小節や8小節である必要はありません。拍子・テンポ・歌詞・呼吸位置・スタイルによって長さは変わります。"]
        ]
      ),
      lessonSection("motif-development",
        ["3. 动机的发展方法", "3. Ways to Develop a Motif", "3. モチーフを発展させる方法"],
        [
          ["重复可以让听众记住动机；模进则把同一形状移动到不同音高。你也可以改变节奏、反转音程方向、扩展音程或缩短音符时值。", "Repetition helps listeners remember a motif; sequence moves a similar shape to another pitch level. You can also change its rhythm, invert its interval direction, expand intervals, or shorten note values.", "反復はモチーフを覚えやすくし、ゼクエンスは似た形を別の音高へ移します。リズム変更・音程方向の反転・音程の拡大・音価の短縮もできます。"],
          ["发展时要保留足够的相似性，让听众仍能认出原始想法；同时加入足够变化，避免机械重复。", "Development should preserve enough similarity for listeners to recognize the original idea while introducing enough change to avoid mechanical repetition.", "発展では元のアイデアを認識できる程度の類似性を保ちつつ、機械的な反復にならないよう変化を加えます。"]
        ],
        { title: ["一个动机的变化", "One Motif, Several Variations", "1つのモチーフの変化"], lines: [
          ["原型：C – D – E", "Original: C – D – E", "原型：C – D – E"],
          ["模进：D – E – F", "Sequence: D – E – F", "ゼクエンス：D – E – F"],
          ["节奏变化：C（短）D（短）E（长）", "Rhythmic variation: C short, D short, E long", "リズム変化：C（短）D（短）E（長）"]
        ]}
      ),
      lessonSection("melodic-contour",
        ["4. 旋律轮廓与高潮", "4. Melodic Contour and Climax", "4. 旋律の輪郭とクライマックス"],
        [
          ["旋律轮廓描述音高整体上行、下行、重复或起伏的形状。轮廓可以帮助建立段落辨识度，即使具体音符发生变化，整体走向仍可能保持相似。", "Melodic contour describes the overall shape of rising, falling, repeated, or undulating pitches. It helps create section identity even when exact notes change.", "旋律の輪郭は音高が上がる・下がる・反復する・波打つといった全体の形を表します。音符が変わっても輪郭が似ていれば、セクションの個性を保てます。"],
          ["高潮可以通过更高音区、更长音符、更强动态或更密集的节奏建立，但不必所有因素同时增强。留白也能让高潮更突出。", "A climax can be created through a higher register, longer notes, stronger dynamics, or denser rhythm, but not every factor must increase at once. Space can also make a climax stand out.", "クライマックスは高い音域・長い音符・強いダイナミクス・密度の高いリズムで作れますが、すべてを同時に強める必要はありません。余白も効果的です。"]
        ]
      )
    ],
    keyTakeaways: lessonList([
      ["动机是具有辨识度的短小音乐想法。", "乐句是相对完整的旋律表达单位。", "重复、模进和节奏变化能发展动机。", "旋律轮廓与高潮安排影响歌曲的记忆点。"],
      ["A motif is a short, recognizable musical idea.", "A phrase is a relatively complete melodic thought.", "Repetition, sequence, and rhythmic variation develop motifs.", "Contour and climax shape a melody's identity."],
      ["モチーフは特徴のある短い音楽的アイデアです。", "フレーズは比較的まとまった旋律表現です。", "反復・ゼクエンス・リズム変化でモチーフを発展できます。", "旋律の輪郭とクライマックスが印象を形作ります。"]
    ]),
    activity: {
      title: lessonText(["写作并发展一个旋律动机", "Write and Develop a Melodic Motif", "旋律モチーフを作って発展させよう"]),
      instructions: lessonList([
        ["创作一个由三到五个音组成的短动机，并为它设计清晰的节奏。", "Create a short motif of three to five notes with a clear rhythm.", "3〜5音の短いモチーフを作り、はっきりしたリズムを付けましょう。"],
        ["制作一个原样重复版本和一个模进版本。", "Create one exact repetition and one sequenced variation.", "そのまま反復する形と、ゼクエンスによる変化形を作りましょう。"],
        ["把三个版本组织成一个乐句，并设计一个自然的结束音。", "Arrange the three versions into a phrase and give it a natural ending note.", "3つの形を1つのフレーズにまとめ、自然な終止音を設計しましょう。"]
      ]),
      reflection: lessonText(["怎样在改变动机的同时，仍然让听众认出它来自同一个音乐想法？", "How can you change a motif while allowing listeners to recognize the original musical idea?", "モチーフを変化させながら、同じ音楽的アイデアだと聴き手に感じてもらうにはどうすればよいでしょうか？"])
    },
    quiz: [
      lessonQuestion(["动机通常是什么？", "What is a motif?", "モチーフとは通常何ですか？"], [["一段很长的混音", "短小且可辨识的音乐想法", "一个音频文件格式", "固定速度"], ["A long mix", "A short, recognizable musical idea", "An audio file format", "A fixed tempo"], ["長いミックス", "短く特徴のある音楽的アイデア", "音声ファイル形式", "固定テンポ"]], 1, ["动机是短小、具有辨识度并可继续发展的音乐材料。", "A motif is a short, recognizable idea that can be developed.", "モチーフは短く特徴があり、発展させられる音楽素材です。"]),
      lessonQuestion(["把相似的旋律形状移动到另一个音高位置，通常称为什么？", "What is it called when a similar melodic shape moves to another pitch level?", "似た旋律の形を別の音高へ移す技法は何ですか？"], [["模进", "混响", "压缩", "声像定位"], ["Sequence", "Reverb", "Compression", "Panning"], ["ゼクエンス", "リバーブ", "コンプレッション", "パンニング"]], 0, ["模进是把相似的音乐形状移动到不同音高位置。", "Sequence moves a similar musical shape to another pitch level.", "ゼクエンスは似た音楽的な形を別の音高へ移します。"]),
      lessonQuestion(["乐句最接近哪一种概念？", "Which concept is closest to a musical phrase?", "音楽のフレーズに最も近い概念はどれですか？"], [["完整的音乐表达片段", "一个采样率", "一个调号", "一个效果器"], ["A relatively complete musical thought", "A sample rate", "A key signature", "An audio effect"], ["まとまった音楽的表現", "サンプルレート", "調号", "エフェクト"]], 0, ["乐句是具有相对完整表达方向的旋律片段。", "A phrase is a melodic segment with a relatively complete expressive direction.", "フレーズは比較的まとまった表現の方向性を持つ旋律のまとまりです。"]),
      lessonQuestion(["发展动机时，哪种做法最合适？", "Which approach is most suitable when developing a motif?", "モチーフを発展させるとき、最も適切な方法はどれですか？"], [["完全删除原始特征", "只增加音量", "保留辨识度并加入变化", "始终重复同一个音"], ["Remove every original feature", "Only increase volume", "Preserve identity while adding variation", "Repeat only one note forever"], ["元の特徴をすべて消す", "音量だけを上げる", "特徴を保ちながら変化を加える", "同じ音だけを繰り返す"]], 2, ["好的发展既保留原始动机的辨识度，也带来新的变化。", "Good development preserves the motif's identity while introducing variation.", "良い発展はモチーフの特徴を保ちながら新しい変化を加えます。"])
    ]
  },

  {
    id: "voice-leading-and-cadences",
    introduction: lessonText([
      "和弦连接不只是把一个和弦换成另一个和弦。声部进行关注每条旋律线如何从当前和弦移动到下一个和弦；终止式则通过特定的和声关系，为乐句或段落建立结束感。",
      "Chord changes are more than switching one chord for another. Voice leading focuses on how each melodic line moves between chords, while cadences use harmonic relationships to create a sense of ending for phrases or sections.",
      "コードの接続は、単にコードを切り替えるだけではありません。声部連結は各旋律線が次のコードへどう動くかを扱い、終止形は特定の和声関係によってフレーズやセクションの終わりを作ります。"
    ]),
    sections: [
      lessonSection("voice-leading-basics",
        ["1. 什么是声部进行", "1. What Is Voice Leading?", "1. 声部連結とは"],
        [
          ["声部进行描述多个独立声部在和弦变化时的音高移动。常见目标是让各声部自然连接，减少不必要的大跳，同时保留和弦所需的构成音。", "Voice leading describes how independent parts move in pitch as chords change. A common goal is to connect parts smoothly, avoid unnecessary large leaps, and retain the chord tones needed.", "声部連結は、コードが変わるときに独立した各パートがどう音高移動するかを表します。不要な大きな跳躍を避け、必要な構成音を保ちながら滑らかにつなぐことがよく目標になります。"],
          ["声部进行不代表所有声部都必须只移动一两个音。为了旋律表达、音域或风格，有时大跳也完全合理。", "Voice leading does not mean every part must move by only one or two notes. Larger leaps can be appropriate for melodic expression, register, or style.", "声部連結では、すべてのパートが隣接音だけで動く必要はありません。旋律表現・音域・スタイルによって大きな跳躍も適切です。"]
        ]
      ),
      lessonSection("common-tone-and-stepwise",
        ["2. 共同音与级进连接", "2. Common Tones and Stepwise Motion", "2. 共通音と順次進行"],
        [
          ["两个相邻和弦若包含相同音，可以让某个声部保持该音不动，形成共同音连接。其他声部则可以移动到距离较近的目标音。", "If two adjacent chords share a note, one part can hold that common tone while other parts move to nearby target notes.", "隣り合うコードに共通音がある場合、その音を同じ声部で保ち、他の声部を近い音へ動かすことができます。"],
          ["级进连接让声部以相邻音移动，通常能减少突兀感。转位和不同音区的安排也能帮助贝斯与上方声部形成更平滑的线条。", "Stepwise motion moves a part to an adjacent note and often reduces abruptness. Inversions and register choices can also create smoother bass and upper lines.", "順次進行は隣り合う音へ動くため、唐突さを減らすことがあります。転回形や音域の選択も、ベースや上声部を滑らかにします。"]
        ],
        { title: ["C 到 Am 的共同音", "Common Tone Between C and Am", "CとAmの共通音"], lines: [
          ["C：C – E – G", "C: C – E – G", "C：C – E – G"],
          ["Am：A – C – E", "Am: A – C – E", "Am：A – C – E"],
          ["C 与 E 可以保持为共同音", "C and E can remain as common tones", "CとEは共通音として保てます"]
        ]}
      ),
      lessonSection("cadence-types",
        ["3. 常见终止式", "3. Common Cadence Types", "3. よく使われる終止形"],
        [
          ["正格终止常见形式为 V–I，具有较强的结束感；半终止常停在 V，产生继续发展的期待；变格终止常见 IV–I，具有不同于 V–I 的收束色彩。", "An authentic cadence commonly uses V–I and creates a strong sense of ending. A half cadence ends on V and suggests continuation. A plagal cadence often uses IV–I and has a different closing character.", "正格終止は一般にV–Iで強い終結感を作ります。半終止はVで終わり、続きへの期待を生みます。変格終止はIV–Iがよく使われ、V–Iとは異なる終わり方になります。"],
          ["不同教材对正格终止的细分可能不同，例如是否要求根音位置、最高声部主音等条件。分析时应说明所采用的定义。", "Textbooks may distinguish types of authentic cadences using additional conditions, such as root position or the tonic in the highest voice. State which definition you are using when analyzing.", "教材によっては、基本形かどうか、最高声部が主音かどうかなどで正格終止を細分します。分析では採用する定義を明確にしましょう。"]
        ],
        { title: ["三种常见终止进行", "Three Common Cadences", "3種類の代表的な終止"], lines: [
          ["正格终止：V – I", "Authentic cadence: V – I", "正格終止：V – I"],
          ["半终止：…… – V", "Half cadence: … – V", "半終止：…… – V"],
          ["变格终止：IV – I", "Plagal cadence: IV – I", "変格終止：IV – I"]
        ]}
      ),
      lessonSection("cadence-in-songwriting",
        ["4. 在歌曲中设计结束感", "4. Designing Endings in Songs", "4. 楽曲の終わり方を設計する"],
        [
          ["终止式可以出现在乐句、主歌、副歌或整首歌曲的结尾。较弱的结束感适合引向下一段，较强的结束感适合强调一个完整的音乐句子。", "Cadences can appear at the end of phrases, verses, choruses, or entire songs. A weaker ending can lead into the next section, while a stronger cadence emphasizes a completed musical thought.", "終止形はフレーズ・Aメロ・サビ・楽曲全体の終わりに使えます。弱い終わり方は次のセクションへつなぎ、強い終止はまとまった音楽的な考えを強調します。"],
          ["终止感还受到旋律落点、节奏停顿、音量变化和编曲密度影响。即使使用相同的 V–I，也能通过这些因素改变结尾的力度。", "The sense of closure is also affected by melodic landing notes, rhythmic pauses, dynamics, and arrangement density. Even the same V–I can feel different through these choices.", "終結感は旋律の着地点・リズムの休止・ダイナミクス・編曲の密度にも左右されます。同じV–Iでも、これらの選択で印象を変えられます。"]
        ]
      )
    ],
    keyTakeaways: lessonList([
      ["声部进行关注各条旋律线如何连接和弦。", "共同音与级进可以让连接更平滑。", "V–I 常形成正格终止，停在 V 常形成半终止。", "终止感还受到旋律、节奏和编曲影响。"],
      ["Voice leading concerns how individual parts connect chords.", "Common tones and stepwise motion can smooth transitions.", "V–I commonly forms an authentic cadence; ending on V often forms a half cadence.", "Melody, rhythm, and arrangement also shape closure."],
      ["声部連結は各パートがコードをどうつなぐかを扱います。", "共通音と順次進行は滑らかな接続に役立ちます。", "V–Iは正格終止、Vで止まる形は半終止になることが多いです。", "終結感は旋律・リズム・編曲にも左右されます。"]
    ]),
    activity: {
      title: lessonText(["设计一段有终止感的和弦连接", "Create a Cadential Progression", "終止感のあるコード進行を作ろう"]),
      instructions: lessonList([
        ["在 C 大调中写出 C–F–G–C，并标注 I–IV–V–I。", "Write C–F–G–C in C major and label it I–IV–V–I.", "ハ長調でC–F–G–Cを書き、I–IV–V–Iと記しましょう。"],
        ["尝试让共同音保持不动，并让其他声部以较小距离移动。", "Keep common tones where possible and move other parts by small intervals.", "可能な限り共通音を保ち、他の声部を小さな音程で動かしましょう。"],
        ["分别以 V 和 I 结束两个版本，比较半终止与正格终止的感觉。", "Create two versions ending on V and I, then compare the half and authentic cadence effects.", "Vで終わる版とIで終わる版を作り、半終止と正格終止の効果を比べましょう。"]
      ]),
      reflection: lessonText(["为什么和弦名称相同的进行，仍然可能因为声部移动方式不同而产生不同听感？", "Why can the same chord progression sound different when its voice-leading choices change?", "同じコード進行でも、声部の動かし方によって聴感が変わるのはなぜでしょうか？"])
    },
    quiz: [
      lessonQuestion(["声部进行主要研究什么？", "What does voice leading primarily study?", "声部連結が主に扱うものは何ですか？"], [["各声部在和弦间的移动", "音频文件大小", "采样率", "母带响度"], ["How individual parts move between chords", "Audio file size", "Sample rate", "Mastering loudness"], ["各パートがコード間でどう動くか", "音声ファイルのサイズ", "サンプルレート", "マスタリング音量"]], 0, ["声部进行关注独立声部在和弦变化时的移动。", "Voice leading studies how individual parts move as chords change.", "声部連結はコードが変わるときの各パートの動きを扱います。"]),
      lessonQuestion(["C 和弦与 Am 和弦的共同音是什么？", "Which notes are common to C and Am triads?", "CとAmの三和音に共通する音はどれですか？"], [["C 和 E", "D 和 F", "G 和 B", "A 和 D"], ["C and E", "D and F", "G and B", "A and D"], ["CとE", "DとF", "GとB", "AとD"]], 0, ["C 是 C–E–G，Am 是 A–C–E，共同音为 C 和 E。", "C contains C–E–G and Am contains A–C–E, so C and E are common.", "CはC・E・G、AmはA・C・Eなので、共通音はCとEです。"]),
      lessonQuestion(["V–I 通常属于哪种终止？", "What type of cadence commonly uses V–I?", "V–Iは通常どの終止形ですか？"], [["半终止", "正格终止", "变格终止", "阻碍终止"], ["Half cadence", "Authentic cadence", "Plagal cadence", "Deceptive cadence"], ["半終止", "正格終止", "変格終止", "偽終止"]], 1, ["V–I 是常见的正格终止进行。", "V–I is a common authentic cadence.", "V–Iは代表的な正格終止です。"]),
      lessonQuestion(["半终止通常停在哪个级数？", "Which scale degree does a half cadence commonly end on?", "半終止は通常どの度数で終わりますか？"], [["I", "ii", "V", "vi"], ["I", "ii", "V", "vi"], ["I", "ii", "V", "vi"]], 2, ["半终止通常停在属和弦 V，留下继续发展的期待。", "A half cadence commonly ends on V, creating an expectation of continuation.", "半終止は一般にVで終わり、続きへの期待を残します。"])
    ]
  },

  {
    id: "song-forms-and-structure",
    introduction: lessonText([
      "歌曲结构决定音乐材料如何组织成完整作品。主歌、副歌、前副歌、桥段和前奏等段落承担不同功能。理解段落结构，可以帮助你安排旋律发展、动态变化和听众注意力。",
      "Song form determines how musical material is organized into a complete work. Verses, choruses, pre-choruses, bridges, and intros serve different purposes. Understanding form helps you plan melodic development, dynamic contrast, and listener attention.",
      "楽曲形式は音楽素材をどのように一つの作品へまとめるかを決めます。Aメロ・サビ・プレコーラス・ブリッジ・イントロなどのセクションには異なる役割があります。形式を理解すると、旋律の展開・ダイナミクス・聴き手の注意を設計できます。"
    ]),
    sections: [
      lessonSection("song-sections",
        ["1. 常见歌曲段落", "1. Common Song Sections", "1. よくある楽曲セクション"],
        [
          ["前奏通常建立速度、调性、氛围或主要动机；主歌负责推进叙事和提供信息；副歌通常呈现最核心、最容易记住的主题。", "An intro often establishes tempo, key, atmosphere, or a main motif. A verse develops the narrative or information, while a chorus usually presents the central and most memorable theme.", "イントロはテンポ・調・雰囲気・主要モチーフを提示します。Aメロは物語や情報を進め、サビは中心となる覚えやすいテーマを示すことが多いです。"],
          ["前副歌常用于积累期待并引向副歌；桥段则提供对比、转向或新的音乐材料。并非每首歌都必须包含所有段落。", "A pre-chorus often builds anticipation toward the chorus; a bridge provides contrast, a new direction, or fresh musical material. Not every song needs every section.", "プレコーラスはサビへの期待を高め、ブリッジは対比や新しい方向性を与えます。すべての曲に全セクションが必要なわけではありません。"]
        ]
      ),
      lessonSection("common-song-forms",
        ["2. 常见歌曲结构", "2. Common Song Forms", "2. よくある楽曲構成"],
        [
          ["常见流行歌曲结构包括 Verse–Chorus、Verse–Pre-Chorus–Chorus、以及带有桥段的 Verse–Chorus–Bridge。结构可以重复，也可以根据作品需要删减或扩展。", "Common pop forms include Verse–Chorus, Verse–Pre-Chorus–Chorus, and Verse–Chorus–Bridge structures. Sections can repeat, be shortened, or be expanded to suit the song.", "よくあるポップスの構成にはVerse–Chorus、Verse–Pre-Chorus–Chorus、Bridgeを含む形式などがあります。曲に合わせて反復・短縮・拡張できます。"],
          ["AABA 等形式会让主题材料在不同段落之间回归或对比。电子音乐也常使用 build-up、drop、breakdown 等功能性段落名称，但其结构并不完全等同于传统流行歌曲。", "Forms such as AABA return to or contrast thematic material across sections. Electronic music also uses functional sections such as build-ups, drops, and breakdowns, which are not exactly equivalent to traditional pop sections.", "AABA形式では、異なるセクションの間で主題が戻ったり対比されたりします。電子音楽ではビルドアップ・ドロップ・ブレイクダウンなども使われますが、伝統的なポップスのセクションと完全に同じではありません。"]
        ],
        { title: ["一种常见流行结构", "A Common Pop Structure", "よくあるポップスの構成"], lines: [
          ["Intro → Verse 1", "Intro → Verse 1", "Intro → Verse 1"],
          ["Pre-Chorus → Chorus", "Pre-Chorus → Chorus", "Pre-Chorus → Chorus"],
          ["Verse 2 → Pre-Chorus → Chorus", "Verse 2 → Pre-Chorus → Chorus", "Verse 2 → Pre-Chorus → Chorus"],
          ["Bridge → Final Chorus → Outro", "Bridge → Final Chorus → Outro", "Bridge → Final Chorus → Outro"]
        ]}
      ),
      lessonSection("contrast-and-repetition",
        ["3. 重复与对比", "3. Repetition and Contrast", "3. 反復と対比"],
        [
          ["重复能帮助听众记住旋律、歌词和节奏。副歌常通过重复核心旋律或标题句建立辨识度，但可以在第二次出现时增加配器或改变结尾。", "Repetition helps listeners remember melodies, lyrics, and rhythms. Choruses often repeat a central melody or hook, while later repetitions can add instrumentation or change the ending.", "反復は旋律・歌詞・リズムを覚えやすくします。サビでは中心となる旋律やフックを繰り返し、後半では楽器を追加したり終わり方を変えたりできます。"],
          ["对比可以来自音区、动态、节奏密度、和弦、音色或织体变化。主歌较克制、副歌较开放是一种常见做法，但不是硬性规则。", "Contrast can come from register, dynamics, rhythmic density, harmony, timbre, or texture. A restrained verse followed by a more open chorus is common, but not mandatory.", "対比は音域・ダイナミクス・リズム密度・和声・音色・テクスチャーから作れます。控えめなAメロから開放的なサビへ進む方法は一般的ですが、必須ではありません。"]
        ]
      ),
      lessonSection("plan-song-structure",
        ["4. 为自己的歌曲设计结构", "4. Planning Your Own Song Form", "4. 自分の曲の構成を設計する"],
        [
          ["先确定歌曲的核心主题和最重要的旋律，再决定它应该在哪个段落出现。不要为了套用模板而强行加入不必要的桥段或重复。", "Start with the song's central idea and most important melody, then decide which section should present it. Do not force an unnecessary bridge or repetition just to fit a template.", "まず曲の中心となるアイデアと重要な旋律を決め、それをどのセクションで提示するか考えます。形式に合わせるためだけに不要なブリッジや反復を入れないでください。"],
          ["制作结构草图时，可以先用 4 或 8 小节作为规划单位，再根据旋律呼吸、歌词长度和实际听感调整。段落长度不需要全部相同。", "When sketching a form, you can begin with four- or eight-bar planning units, then adjust for melodic breathing, lyric length, and listening experience. Sections do not all need equal lengths.", "構成の下書きでは4小節や8小節を単位にできますが、旋律の呼吸・歌詞の長さ・実際の聴感に合わせて調整します。すべてのセクションを同じ長さにする必要はありません。"]
        ]
      )
    ],
    keyTakeaways: lessonList([
      ["歌曲段落具有不同功能，但不是每首歌都需要全部段落。", "主歌通常推进内容，副歌通常呈现核心主题。", "重复建立记忆，对比推动音乐发展。", "结构应服务于歌曲主题，而不是机械套用模板。"],
      ["Song sections have different roles, but not every song needs all of them.", "Verses often develop content; choruses often present the central theme.", "Repetition creates familiarity, while contrast drives development.", "Form should serve the song's idea rather than follow a template mechanically."],
      ["各セクションには役割がありますが、すべての曲に全部が必要ではありません。", "Aメロは内容を進め、サビは中心テーマを示すことが多いです。", "反復は親しみやすさを作り、対比は展開を生みます。", "形式はテンプレートではなく、曲のアイデアに役立つべきです。"]
    ]),
    activity: {
      title: lessonText(["设计一首原创歌曲的结构", "Design an Original Song Form", "オリジナル曲の構成を設計しよう"]),
      instructions: lessonList([
        ["为一首约两到三分钟的原创歌曲选择一种结构，例如 Verse–Pre-Chorus–Chorus。", "Choose a form for an original two- to three-minute song, such as Verse–Pre-Chorus–Chorus.", "2〜3分程度のオリジナル曲に、Verse–Pre-Chorus–Chorusなどの形式を選びましょう。"],
        ["为每个段落写下一句话，说明它在歌词、旋律和情绪上的作用。", "Write one sentence describing each section's lyrical, melodic, and emotional role.", "各セクションの歌詞・旋律・感情面での役割を1文ずつ書きましょう。"],
        ["画出段落顺序，并标注哪里重复主题、哪里需要对比或过渡。", "Draw the section order and mark where themes repeat and where contrast or transitions are needed.", "セクションの順番を図にし、テーマを反復する場所や対比・つなぎが必要な場所を記しましょう。"]
      ]),
      reflection: lessonText(["如果副歌是整首歌最重要的部分，前面的段落应该怎样帮助听众期待它？", "If the chorus is the most important part of a song, how should earlier sections prepare listeners for it?", "サビが曲の最も重要な部分なら、前のセクションはどのように聴き手の期待を高めるべきでしょうか？"])
    },
    quiz: [
      lessonQuestion(["主歌通常承担什么作用？", "What is a common role of a verse?", "Aメロの一般的な役割は何ですか？"], [["推进叙事或内容", "只负责母带处理", "调整采样率", "替代所有副歌"], ["Develop the narrative or content", "Master the song", "Change the sample rate", "Replace every chorus"], ["物語や内容を進める", "マスタリングだけを行う", "サンプルレートを変える", "すべてのサビを置き換える"]], 0, ["主歌常用于展开歌词内容和歌曲叙事。", "A verse often develops lyrical content and the song's narrative.", "Aメロは歌詞の内容や物語を展開することが多いです。"]),
      lessonQuestion(["副歌通常最强调什么？", "What does a chorus commonly emphasize?", "サビが一般的に強調するものは何ですか？"], [["核心主题与记忆点", "文件格式", "音频位深", "效果器参数"], ["The central theme and hook", "File format", "Audio bit depth", "Effect parameters"], ["中心テーマとフック", "ファイル形式", "音声のビット深度", "エフェクトのパラメーター"]], 0, ["副歌通常呈现歌曲核心主题和最容易记住的旋律。", "A chorus often presents the song's central theme and most memorable melody.", "サビは曲の中心テーマや最も印象的な旋律を示すことが多いです。"]),
      lessonQuestion(["桥段常见的结构作用是什么？", "What is a common structural role of a bridge?", "ブリッジの一般的な構成上の役割は何ですか？"], [["提供对比或新的方向", "永远重复主歌", "只负责调音", "必须删除副歌"], ["Provide contrast or a new direction", "Repeat the verse forever", "Tune the vocal only", "Remove the chorus"], ["対比や新しい方向性を与える", "Aメロを永遠に繰り返す", "調声だけを行う", "サビを削除する"]], 0, ["桥段常通过新材料或不同情绪打破前面段落的重复。", "A bridge often introduces new material or a different mood to contrast with earlier sections.", "ブリッジは新しい素材や異なる雰囲気を導入し、前のセクションと対比させます。"]),
      lessonQuestion(["设计歌曲结构时，哪项原则最合理？", "Which principle is most reasonable when planning song form?", "楽曲構成を設計するとき、最も適切な考え方はどれですか？"], [["每首歌必须完全相同", "段落必须等长", "结构应服务于主题和表达", "必须包含所有段落"], ["Every song must be identical", "Every section must have equal length", "Form should serve the theme and expression", "Every possible section is mandatory"], ["すべての曲を同じにする", "すべてのセクションを同じ長さにする", "構成はテーマと表現に役立つべき", "すべてのセクションが必須"]], 2, ["结构是表达工具，应根据作品主题和实际需要调整。", "Form is a tool for expression and should be adapted to the song's idea and needs.", "構成は表現のための道具であり、曲のテーマや必要性に合わせて調整します。"])
    ]
  },

  {
    id: "drum-kit-and-grooves",
    introduction: lessonText([
      "鼓组不仅负责维持拍点，也决定音乐的律动、能量和风格。学习底鼓、军鼓、踩镲与其他打击乐器的分工，可以帮助你建立稳定而有表现力的节奏基础。",
      "A drum kit does more than keep time: it shapes groove, energy, and style. Understanding the roles of kick, snare, hi-hat, and other percussion helps you build a stable and expressive rhythmic foundation.",
      "ドラムセットは拍を刻むだけでなく、グルーヴ、エネルギー、ジャンル感を作ります。キック、スネア、ハイハットなどの役割を理解すると、安定感と表現力のあるリズムを作れます。"
    ]),
    sections: [
      lessonSection("drum-kit-roles", [
        "1. 鼓组中的主要角色",
        "1. Main Roles in a Drum Kit",
        "1. ドラムセットの主な役割"
      ], [
        [
          "底鼓（Kick）通常提供低频重心，常在强拍或特定切分位置出现；军鼓（Snare）或拍手声常用于强调反拍；踩镲（Hi-hat）则帮助维持细分拍和连续运动感。",
          "The kick usually provides the low-frequency foundation and often marks strong beats or syncopations. The snare or clap commonly emphasizes backbeats, while the hi-hat maintains subdivisions and continuous motion.",
          "キックは低音域の土台となり、強拍やシンコペーションを示します。スネアやクラップはバックビートを強調し、ハイハットは拍の細分と継続的な動きを支えます。"
        ],
        [
          "通鼓、落地鼓、镲片和其他打击乐器可以用于过门、段落转换或增加细节。它们不需要每一拍都出现，留白也是节奏编写的一部分。",
          "Toms, cymbals, and auxiliary percussion can add fills, transitions, and detail. They do not need to play on every beat; leaving space is part of rhythmic writing.",
          "タム、シンバル、補助パーカッションはフィルや展開、細部を加えます。毎拍鳴らす必要はなく、休符や余白もリズム作りの一部です。"
        ]
      ], {
        title: ["常见 4/4 基础律动", "A Common 4/4 Basic Groove", "よく使われる4/4の基本グルーヴ"],
        lines: [
          ["拍数：1  2  3  4", "Counts: 1  2  3  4", "拍：1  2  3  4"],
          ["底鼓：1、3；军鼓：2、4", "Kick: 1 and 3; snare: 2 and 4", "キック：1・3拍目、スネア：2・4拍目"],
          ["踩镲：连续八分音符", "Hi-hat: steady eighth notes", "ハイハット：8分音符を一定に刻む"]
        ]
      }),
      lessonSection("subdivision-and-groove", [
        "2. 拍子细分、重音与律动",
        "2. Subdivision, Accents, and Groove",
        "2. 拍の細分・アクセント・グルーヴ"
      ], [
        [
          "四分音符可以细分为两个八分音符，或四个十六分音符。不同细分方式会改变节奏的密度和推动感。切分音则把重音放在非预期位置，形成向前或向后的张力。",
          "A quarter note can be divided into two eighth notes or four sixteenth notes. Different subdivisions change rhythmic density and momentum. Syncopation places accents in unexpected positions, creating tension and movement.",
          "4分音符は2つの8分音符、または4つの16分音符に分けられます。細分の違いはリズムの密度と推進力を変えます。シンコペーションは予想外の位置を強調し、緊張感を生みます。"
        ],
        [
          "Swing 并不是简单地把所有第二个音符延迟固定比例；实际摆动程度会随速度、风格和演奏者而变化。制作时应聆听参考曲，而不是只依赖网格设置。",
          "Swing is not simply delaying every second note by one fixed amount. Its degree varies with tempo, style, and performer. Listen to references rather than relying only on grid settings.",
          "スウィングは単に2つ目の音符を一定量遅らせることではありません。揺れ方はテンポ、ジャンル、演奏者によって変わります。グリッド設定だけでなく参考曲を聴きましょう。"
        ]
      ]),
      lessonSection("drum-programming", [
        "3. 鼓点编写与段落变化",
        "3. Programming Drums and Section Changes",
        "3. ドラムパターンとセクションの変化"
      ], [
        [
          "编写鼓点时，先建立稳定的底鼓和军鼓骨架，再加入踩镲细分，最后添加过门和装饰音。这样可以避免一开始就堆叠过多音符。",
          "When programming drums, establish a stable kick and snare pattern first, add hi-hat subdivisions, and then introduce fills and ornaments. This prevents the arrangement from becoming crowded too early.",
          "ドラムを打ち込むときは、まずキックとスネアの骨格を作り、次にハイハットの細分を加え、最後にフィルや装飾音を追加します。最初から音符を詰め込みすぎないためです。"
        ],
        [
          "主歌可以使用较少的鼓点，副歌再增加镲片、踩镲密度或底鼓活动。过门应服务于段落衔接，不必每两小节都填满。",
          "A verse may use a sparse drum pattern, while a chorus can add cymbals, denser hi-hats, or more active kick patterns. Fills should support transitions rather than fill every two bars.",
          "Aメロではシンプルなパターンにし、サビではシンバルやハイハット、キックを増やす方法があります。フィルは展開をつなぐために使い、2小節ごとに必ず入れる必要はありません。"
        ]
      ], {
        title: ["四小节编曲思路", "A Four-Bar Arrangement Idea", "4小節のアレンジ例"],
        lines: [
          ["第 1–2 小节：稳定基础鼓点", "Bars 1–2: establish the basic groove", "1〜2小節：基本グルーヴを提示"],
          ["第 3 小节：增加踩镲或开镲", "Bar 3: add hi-hat variation or an open hat", "3小節：ハイハットやオープンハットを追加"],
          ["第 4 小节：使用短过门引向下一段", "Bar 4: use a short fill to lead into the next section", "4小節：短いフィルで次のセクションへつなぐ"]
        ]
      })
    ],
    keyTakeaways: lessonList([
      ["底鼓提供低频和节奏重心。", "军鼓常强调反拍，踩镲负责细分与连续感。", "切分、重音和 swing 会改变律动。", "先建立骨架，再添加过门与装饰。"],
      ["The kick provides low-end weight and rhythmic foundation.", "The snare often marks backbeats; the hi-hat maintains subdivisions.", "Syncopation, accents, and swing shape groove.", "Build the core pattern before adding fills and ornaments."],
      ["キックは低音域とリズムの土台を作ります。", "スネアはバックビート、ハイハットは拍の細分を支えます。", "シンコペーション、アクセント、スウィングがグルーヴを形作ります。", "基本パターンを作ってからフィルや装飾を加えましょう。"]
    ]),
    activity: {
      title: lessonText(["制作两种鼓组律动", "Create Two Drum Grooves", "2種類のドラムグルーヴを作る"]),
      instructions: lessonList([
        ["在 DAW 中建立 4/4、100 BPM 的四小节工程。", "Create a four-bar project at 100 BPM in 4/4.", "DAWで4/4拍子、100 BPMの4小節プロジェクトを作ります。"],
        ["制作一组底鼓落在第 1、3 拍，军鼓落在第 2、4 拍的基础律动。", "Program a basic groove with kick on beats 1 and 3 and snare on beats 2 and 4.", "1・3拍目にキック、2・4拍目にスネアを置いた基本パターンを作ります。"],
        ["复制工程并加入切分、踩镲变化或短过门，比较两版的能量。", "Duplicate it and add syncopation, hi-hat variation, or a short fill; compare the energy.", "複製してシンコペーション、ハイハットの変化、短いフィルを加え、エネルギーを比較します。"]
      ]),
      reflection: lessonText(["哪一种节奏更适合你的歌曲？你改变了哪些位置来塑造律动？", "Which groove fits your song better, and which placements did you change to shape it?", "どちらのグルーヴが曲に合いますか？グルーヴを作るためにどの位置を変えましたか？"])
    },
    quiz: [
      lessonQuestion(
        ["在常见流行音乐 4/4 鼓点中，军鼓常强调哪两拍？", "In a common 4/4 pop groove, which beats does the snare often emphasize?", "一般的な4/4拍子のポップスで、スネアはどの拍を強調することが多いですか？"],
        [["第 1、3 拍", "第 2、4 拍", "每一拍", "只在第 1 拍"], ["Beats 1 and 3", "Beats 2 and 4", "Every beat", "Only beat 1"], ["1・3拍目", "2・4拍目", "すべての拍", "1拍目だけ"]],
        1,
        ["常见 backbeat 将军鼓放在第 2、4 拍，但具体编排会因风格而变化。", "A common backbeat places the snare on beats 2 and 4, though styles vary.", "一般的なバックビートでは2・4拍目にスネアを置きますが、ジャンルによって異なります。"]
      ),
      lessonQuestion(
        ["切分音的主要特点是什么？", "What is the main characteristic of syncopation?", "シンコペーションの主な特徴は何ですか？"],
        [["只演奏强拍", "完全取消节拍", "强调非预期位置或弱拍", "只能使用三连音"], ["Playing only strong beats", "Removing the meter entirely", "Accenting unexpected positions or weak beats", "Using only triplets"], ["強拍だけを演奏する", "拍子を完全になくす", "予想外の位置や弱拍を強調する", "3連符だけを使う"]],
        2,
        ["切分通过改变重音位置，让节奏产生意外感和推动力。", "Syncopation shifts accents to create surprise and momentum.", "シンコペーションはアクセントの位置をずらし、意外性と推進力を生みます。"]
      ),
      lessonQuestion(
        ["编写鼓组时，较合理的起步顺序是什么？", "What is a sensible starting order for programming drums?", "ドラムを打ち込む際の適切な開始順序はどれですか？"],
        [["先填满所有镲片", "先做底鼓和军鼓骨架，再补细节", "先制作复杂过门", "先加入所有音效"], ["Fill every cymbal first", "Build the kick and snare foundation, then add details", "Create complex fills first", "Add every sound effect first"], ["最初にすべてのシンバルを埋める", "キックとスネアの土台を作り、細部を加える", "最初に複雑なフィルを作る", "最初にすべての効果音を加える"]],
        1,
        ["先建立核心律动，再增加细节，能让节奏更清晰且易于调整。", "Establishing the core groove first keeps the rhythm clear and easier to refine.", "基本グルーヴを先に作ると、リズムが明確になり調整もしやすくなります。"]
      ),
      lessonQuestion(
        ["Swing 的实际感觉通常受到什么影响？", "What commonly influences the feel of swing?", "スウィングの感じ方に影響するものは何ですか？"],
        [["只有音量", "只有调号", "速度、风格和演奏方式", "只有歌曲长度"], ["Volume only", "Key signature only", "Tempo, style, and performance", "Song length only"], ["音量だけ", "調号だけ", "テンポ、ジャンル、演奏方法", "曲の長さだけ"]],
        2,
        ["Swing 的摆动程度会随速度、风格与演奏方式变化。", "The degree of swing varies with tempo, style, and performance.", "スウィングの揺れ方はテンポ、ジャンル、演奏方法によって変わります。"]
      )
    ]
  },

  {
    id: "bass-lines-and-low-end",
    introduction: lessonText([
      "Bass 线连接节奏与和声，是音乐低频部分的重要支柱。它既能强化和弦根音，也能通过经过音、节奏变化和旋律性移动创造独立的音乐线条。",
      "The bass line connects rhythm and harmony and anchors the low-frequency range. It can reinforce chord roots while also creating an independent musical line through passing tones, rhythmic variation, and melodic movement.",
      "ベースラインはリズムと和声をつなぎ、低音域を支える重要な要素です。コードのルートを補強するだけでなく、経過音やリズムの変化、旋律的な動きによって独立したラインを作れます。"
    ]),
    sections: [
      lessonSection("bass-role", [
        "1. Bass 的音乐职责",
        "1. The Role of the Bass",
        "1. ベースの役割"
      ], [
        [
          "Bass 通常位于较低音域，帮助听众感受到和声根基与节奏脉冲。它经常与底鼓配合，但不必始终和底鼓同时演奏。",
          "Bass usually occupies a low register and helps listeners perceive harmonic foundations and rhythmic pulses. It often works with the kick, but does not need to play at exactly the same moments.",
          "ベースは通常低い音域を担当し、和声の土台とリズムの脈動を伝えます。キックと連携しますが、常に同じタイミングで演奏する必要はありません。"
        ],
        [
          "当和弦改变时，Bass 可以在和弦根音处落点，也可以通过邻音或经过音连接两个根音。选择应考虑旋律、节奏和整体低频空间。",
          "When a chord changes, the bass can land on its root or connect roots through neighboring and passing tones. The choice should consider melody, rhythm, and the overall low-frequency space.",
          "コードが変わるとき、ベースはルートに着地したり、隣接音や経過音でルート同士をつないだりできます。旋律、リズム、低音域全体の空間を考えて選びます。"
        ]
      ], {
        title: ["C–Am–F–G 的根音路线", "Root Movement in C–Am–F–G", "C–Am–F–Gのルート進行"],
        lines: [
          ["C 和弦：C", "C chord: C", "Cコード：C"],
          ["Am 和弦：A", "Am chord: A", "Amコード：A"],
          ["F 和弦：F；G 和弦：G", "F chord: F; G chord: G", "Fコード：F、Gコード：G"]
        ]
      }),
      lessonSection("bass-patterns", [
        "2. 常见 Bass 线型",
        "2. Common Bass-Line Patterns",
        "2. 代表的なベースライン"
      ], [
        [
          "根音型以每个和弦的根音为核心，适合建立清晰稳定的基础。八度跳进可以增加力量感；五度、经过音或分解和弦音则可以让线路更活跃。",
          "A root-based pattern centers on each chord's root and creates a clear foundation. Octave jumps add energy, while fifths, passing tones, and arpeggiated chord tones create movement.",
          "ルート中心のパターンは各コードの根音を軸にし、明確で安定した土台を作ります。オクターブ跳躍は力強さを加え、5度や経過音、分散和音は動きを生みます。"
        ],
        [
          "Bass 线也可以使用持续音、反复音型或旋律性走向。复杂程度应与鼓组和主旋律协调，避免低音过度活动而遮挡歌曲重点。",
          "A bass line may also use pedal tones, repeating ostinatos, or melodic runs. Its complexity should work with the drums and lead melody rather than distracting from the song's focus.",
          "ベースラインにはペダルポイント、反復音型、旋律的な動きも使えます。複雑さはドラムや主旋律と調和させ、曲の中心を邪魔しないようにします。"
        ]
      ], {
        title: ["四种常见低音思路", "Four Common Bass Approaches", "4つのベースの考え方"],
        lines: [
          ["根音：C → A → F → G", "Roots: C → A → F → G", "ルート：C → A → F → G"],
          ["八度：C–C' → A–A' → F–F' → G–G'", "Octaves: C–C' → A–A' → F–F' → G–G'", "オクターブ：C–C' → A–A' → F–F' → G–G'"],
          ["经过音：C–B–A → A–G–F", "Passing tones: C–B–A → A–G–F", "経過音：C–B–A → A–G–F"]
        ]
      }),
      lessonSection("low-end-arrangement", [
        "3. 低频空间与混合",
        "3. Low-End Arrangement and Mixing",
        "3. 低音域の配置とミックス"
      ], [
        [
          "底鼓和 Bass 常在低频区域竞争。可以通过音符时值、节奏错位、音色包络和适度均衡来分工，而不是一味把其中一个音轨音量调得很低。",
          "Kick and bass often compete in the low end. Separate their roles through note length, rhythmic placement, sound envelopes, and careful EQ rather than simply turning one track down.",
          "キックとベースは低音域で競合しやすい要素です。音の長さ、リズムの配置、音色のエンベロープ、適切なEQで役割を分け、単に片方の音量を下げるだけにしないようにします。"
        ],
        [
          "低频并不等于越多越好。过长的 Bass 音符可能让和弦变化不清晰；过强的低频也会占用余量并影响整体清晰度。应在不同播放设备上检查。",
          "More low end is not always better. Overly long bass notes can blur chord changes, while excessive low frequencies consume headroom and reduce clarity. Check the mix on different playback systems.",
          "低音は多ければよいわけではありません。ベース音が長すぎるとコードの変化が曖昧になり、低域が強すぎるとヘッドルームや明瞭さに影響します。複数の再生環境で確認しましょう。"
        ]
      ])
    ],
    keyTakeaways: lessonList([
      ["Bass 连接节奏与和声。", "根音、八度、五度、经过音都可用于 Bass 线。", "Bass 不必始终与底鼓同时演奏。", "低频编排需要兼顾清晰度、音符时值和余量。"],
      ["Bass connects rhythm and harmony.", "Roots, octaves, fifths, and passing tones can shape a bass line.", "Bass does not always need to coincide with the kick.", "Low-end arrangement must consider clarity, note length, and headroom."],
      ["ベースはリズムと和声をつなぎます。", "ルート、オクターブ、5度、経過音を使ってラインを作れます。", "ベースは常にキックと同時に鳴らす必要はありません。", "低音域では明瞭さ、音の長さ、ヘッドルームを考えます。"]
    ]),
    activity: {
      title: lessonText(["为和弦进行创作 Bass 线", "Write a Bass Line for a Chord Progression", "コード進行にベースラインを付ける"]),
      instructions: lessonList([
        ["使用 C–Am–F–G 四小节和弦进行，先为每小节写一个根音。", "Use C–Am–F–G over four bars and write one root note per bar first.", "C–Am–F–Gの4小節進行を使い、まず各小節にルートを1音ずつ置きます。"],
        ["复制一版，加入八度跳进或经过音，保持和弦变化清晰。", "Duplicate it and add octave jumps or passing tones while keeping chord changes clear.", "複製してオクターブ跳躍や経過音を加え、コードの変化が分かるようにします。"],
        ["与底鼓一起聆听，调整音符长度和节奏位置。", "Listen with the kick and adjust note lengths and rhythmic placement.", "キックと一緒に聴き、音の長さとリズムの位置を調整します。"]
      ]),
      reflection: lessonText(["你的 Bass 线是在支撑和弦，还是已经形成了独立旋律？它与底鼓如何分工？", "Does your bass line support the chords or form an independent melody? How does it interact with the kick?", "ベースラインはコードを支えていますか、それとも独立した旋律になっていますか？キックとどう役割分担していますか？"])
    },
    quiz: [
      lessonQuestion(
        ["Bass 线在编曲中的核心作用是什么？", "What is a core role of the bass line in an arrangement?", "編曲におけるベースラインの中心的な役割は何ですか？"],
        [["只负责旋律最高音", "连接节奏与和声并支撑低频", "代替所有鼓组", "决定歌曲语言"], ["Play only the highest melody note", "Connect rhythm and harmony and support the low end", "Replace the entire drum kit", "Determine the song's language"], ["旋律の最高音だけを担当する", "リズムと和声をつなぎ低音域を支える", "ドラムセット全体を置き換える", "曲の言語を決める"]],
        1,
        ["Bass 同时承担低频基础、节奏推动和和声根基等职责。", "Bass supports low-frequency foundation, rhythmic motion, and harmonic grounding.", "ベースは低音域の土台、リズムの推進、和声の基盤を支えます。"]
      ),
      lessonQuestion(
        ["在 C–Am–F–G 进行中，依次使用根音的 Bass 线是什么？", "Which bass line uses the roots of C–Am–F–G in order?", "C–Am–F–Gのルートを順番に使ったベースラインはどれですか？"],
        [["C–A–F–G", "C–E–F–B", "G–F–A–C", "C–D–E–F"], ["C–A–F–G", "C–E–F–B", "G–F–A–C", "C–D–E–F"], ["C–A–F–G", "C–E–F–B", "G–F–A–C", "C–D–E–F"]],
        0,
        ["四个和弦的根音分别是 C、A、F、G。", "The chord roots are C, A, F, and G.", "4つのコードのルートはC、A、F、Gです。"]
      ),
      lessonQuestion(
        ["Bass 与底鼓发生低频竞争时，合理的处理方式是什么？", "What is a sensible way to address kick-bass competition?", "キックとベースが低音域で競合するとき、適切な方法はどれですか？"],
        [["不加分析地把 Bass 静音", "只提高总线音量", "调整节奏、音符长度、音色包络和 EQ", "让所有音符无限延长"], ["Mute the bass without analysis", "Only raise the master volume", "Adjust rhythm, note length, envelopes, and EQ", "Make every note sustain indefinitely"], ["理由なくベースをミュートする", "マスター音量だけを上げる", "リズム、音の長さ、エンベロープ、EQを調整する", "すべての音を無期限に伸ばす"]],
        2,
        ["通过编排与音色处理分配空间，通常比单纯降低音量更有效。", "Arranging and sound-shaping their roles is often more effective than simply lowering one fader.", "アレンジと音作りで役割を分ける方が、単に音量を下げるより効果的なことがあります。"]
      ),
      lessonQuestion(
        ["经过音在 Bass 线中可以发挥什么作用？", "What can passing tones do in a bass line?", "ベースラインにおける経過音の役割は何ですか？"],
        [["连接和弦根音，使线路更流畅", "自动改变拍号", "替代调号", "让所有和弦变成减和弦"], ["Connect chord roots and create smoother movement", "Automatically change the time signature", "Replace the key signature", "Turn every chord into diminished chords"], ["コードのルートをつなぎ、動きを滑らかにする", "拍子を自動的に変える", "調号の代わりになる", "すべてのコードをディミニッシュにする"]],
        0,
        ["经过音能在和弦根音之间建立旋律性的连接。", "Passing tones create melodic connections between chord roots.", "経過音はコードのルート同士を旋律的につなぎます。"]
      )
    ]
  },

  {
    id: "keys-guitars-and-strings",
    introduction: lessonText([
      "键盘、吉他与弦乐可以承担和弦、节奏、旋律、铺底和装饰等不同职责。编曲的重点不是让每种乐器都演奏所有内容，而是根据音色特性和音乐空间分配任务。",
      "Keys, guitars, and strings can provide harmony, rhythm, melody, pads, and ornamentation. Good arranging is not about making every instrument play everything; it is about assigning roles according to timbre and musical space.",
      "鍵盤、ギター、ストリングスは、和声、リズム、旋律、パッド、装飾などさまざまな役割を担えます。すべての楽器に同じことを演奏させるのではなく、音色と音楽的な空間に応じて役割を分けることが大切です。"
    ]),
    sections: [
      lessonSection("keyboard-arrangement", [
        "1. 键盘与和弦排列",
        "1. Keyboard Parts and Chord Voicings",
        "1. 鍵盤パートとコード配置"
      ], [
        [
          "键盘可以演奏完整和弦、分解和弦、节奏性短音或持续铺底。低音区的和弦过于密集容易浑浊，因此常将根音交给 Bass，把中高音区留给键盘。",
          "Keys can play block chords, arpeggios, rhythmic stabs, or sustained pads. Dense chords in the low register can sound muddy, so the bass may handle the root while the keyboard occupies the middle and upper registers.",
          "鍵盤はブロックコード、アルペジオ、短いリズム音、持続パッドを演奏できます。低音域で密集したコードは濁りやすいため、ルートをベースに任せ、中高音域を鍵盤に使う方法があります。"
        ],
        [
          "转位和开放排列能改变和弦的音域与密度。分解和弦则把和弦音按顺序或节奏型展开，适合营造流动感。",
          "Inversions and open voicings change a chord's register and density. Arpeggios unfold chord tones in an order or rhythmic pattern and can create a sense of motion.",
          "転回形や開離配置はコードの音域と密度を変えます。アルペジオは構成音を順番やリズムパターンに沿って展開し、流れを生みます。"
        ]
      ], {
        title: ["同一和弦的两种键盘写法", "Two Keyboard Treatments of One Chord", "同じコードの2つの鍵盤アレンジ"],
        lines: [
          ["柱式：C–E–G 同时演奏", "Block chord: play C–E–G together", "ブロックコード：C–E–Gを同時に演奏"],
          ["分解：C–G–E–G 依次演奏", "Arpeggiated: play C–G–E–G in sequence", "アルペジオ：C–G–E–Gを順番に演奏"]
        ]
      }),
      lessonSection("guitar-arrangement", [
        "2. 吉他的节奏与音色角色",
        "2. Guitar Rhythm and Timbre Roles",
        "2. ギターのリズムと音色の役割"
      ], [
        [
          "吉他可以使用扫弦、分解和弦、闷音、单音旋律或和弦切分。电吉他的失真、延迟和合唱效果会改变音色，但效果器不应掩盖节奏与和声本身。",
          "Guitars can use strumming, arpeggios, palm muting, single-note melodies, or syncopated chords. Distortion, delay, and chorus change an electric guitar's tone, but effects should not obscure the rhythm and harmony.",
          "ギターはストローク、アルペジオ、ブリッジミュート、単音メロディー、シンコペーションしたコードなどを演奏できます。歪み、ディレイ、コーラスは音色を変えますが、リズムや和声を曖昧にしないようにします。"
        ],
        [
          "左右声道可以安排不同的吉他演奏层，但应避免无意义地复制完全相同的轨道。真正的双轨录音会有细微演奏差异；复制同一音频并不等于真实双轨。",
          "Different guitar performances can be placed across the stereo field, but avoid meaningless duplication. Genuine double-tracking contains small performance differences; copying the same audio is not the same as recording a second take.",
          "異なるギター演奏を左右に配置できますが、同じトラックを無意味に複製しないようにします。本当のダブルトラッキングには演奏の微妙な違いがあり、同じ音声のコピーとは異なります。"
        ]
      ]),
      lessonSection("string-arrangement", [
        "3. 弦乐的层次与表达",
        "3. String Layers and Expression",
        "3. ストリングスのレイヤーと表現"
      ], [
        [
          "弦乐可以承担长音和声、节奏性短弓、对位旋律、渐强铺垫或高潮装饰。不同声部可以分配不同音区，避免所有音符集中在同一范围。",
          "Strings can provide sustained harmony, short rhythmic strokes, counter-melodies, crescendos, or climactic ornaments. Different parts can occupy separate registers rather than crowding the same range.",
          "ストリングスは持続和声、短いリズム音、対旋律、クレッシェンド、クライマックスの装飾を担当できます。各パートの音域を分け、同じ範囲に集中しすぎないようにします。"
        ],
        [
          "真实弦乐演奏具有弓法、力度、连奏和换弓等细节。使用音源时，可以通过力度层、音符重叠、演奏法切换和表情控制让声部更自然；具体功能取决于音源。",
          "Real string performances include bowing, dynamics, legato, and bow changes. With sample libraries, expression can be improved through velocity layers, note overlap, articulation switching, and controller shaping; exact features depend on the library.",
          "実際の弦楽器には弓使い、強弱、レガート、弓の返しなどがあります。音源ではベロシティレイヤー、ノートの重なり、奏法切り替え、コントローラーなどで自然さを高められますが、機能は音源によって異なります。"
        ]
      ], {
        title: ["弦乐分层示例", "Example of String Layering", "ストリングスのレイヤー例"],
        lines: [
          ["低音：大提琴或低音提琴支撑根音", "Low register: cello or double bass supports roots", "低音域：チェロやコントラバスがルートを支える"],
          ["中音：中提琴填充和声", "Middle register: viola fills the harmony", "中音域：ヴィオラが和声を補う"],
          ["高音：小提琴演奏长音或对旋律", "High register: violins play sustained notes or counter-melodies", "高音域：ヴァイオリンが持続音や対旋律を演奏"]
        ]
      })
    ],
    keyTakeaways: lessonList([
      ["键盘适合和弦、分解和弦与铺底。", "吉他可以提供扫弦、闷音、单音和节奏切分。", "弦乐适合长音、短弓、对位与渐强。", "乐器分工要考虑音域、密度和音色。"],
      ["Keys work well for chords, arpeggios, and pads.", "Guitars can provide strumming, palm-muted parts, single notes, and rhythmic syncopation.", "Strings suit sustained notes, short articulations, counterpoint, and crescendos.", "Instrument roles should consider register, density, and timbre."],
      ["鍵盤はコード、アルペジオ、パッドに適しています。", "ギターはストローク、ミュート、単音、リズムのシンコペーションを担当できます。", "ストリングスは持続音、短い奏法、対位旋律、クレッシェンドに向いています。", "楽器の役割は音域、密度、音色を考えて決めます。"]
    ]),
    activity: {
      title: lessonText(["为同一段和弦设计三种乐器层", "Arrange Three Instrument Layers for One Progression", "同じコード進行に3つの楽器パートを作る"]),
      instructions: lessonList([
        ["选择一个四小节和弦进行，用键盘演奏柱式或分解和弦。", "Choose a four-bar progression and play block chords or arpeggios on keys.", "4小節のコード進行を選び、鍵盤でブロックコードまたはアルペジオを演奏します。"],
        ["加入吉他节奏层，尝试扫弦或闷音，并与键盘错开音区。", "Add a guitar rhythm part using strumming or palm muting, leaving register space for the keys.", "ストロークまたはミュートを使ったギターパートを加え、鍵盤と音域を分けます。"],
        ["加入弦乐长音或对旋律，比较加入前后的层次变化。", "Add sustained strings or a counter-melody and compare the arrangement before and after.", "ストリングスの持続音または対旋律を加え、前後のレイヤーを比較します。"]
      ]),
      reflection: lessonText(["三种乐器是否各自承担了清晰的职责？有没有某个音域或节奏位置过于拥挤？", "Does each instrument have a clear role? Is any register or rhythmic space overcrowded?", "各楽器の役割は明確ですか？音域やリズムの位置が混み合っていませんか？"])
    },
    quiz: [
      lessonQuestion(
        ["键盘编配中，为什么有时会把根音交给 Bass？", "Why might the root be assigned to the bass instead of the keyboard?", "鍵盤ではなくベースにルートを任せることがあるのはなぜですか？"],
        [["为了让低音区避免过度密集", "为了取消和弦", "为了改变拍号", "为了让旋律消失"], ["To avoid overcrowding the low register", "To remove the chord", "To change the time signature", "To remove the melody"], ["低音域が密集しすぎるのを避けるため", "コードをなくすため", "拍子を変えるため", "旋律を消すため"]],
        0,
        ["Bass 负责根音后，键盘可以在中高音区提供更清晰的和弦排列。", "Giving the root to the bass can leave the keyboard more room for clear mid- and high-register voicings.", "ルートをベースに任せると、鍵盤は中高音域で明瞭な配置を作りやすくなります。"]
      ),
      lessonQuestion(
        ["真正的吉他双轨录音通常意味着什么？", "What does genuine guitar double-tracking usually mean?", "本当のギターのダブルトラッキングとは通常何を意味しますか？"],
        [["复制同一个音频文件", "录制两次有细微差异的演奏", "把音量提高两倍", "只使用单声道效果"], ["Duplicating the same audio file", "Recording two performances with small differences", "Doubling the volume", "Using only mono effects"], ["同じ音声ファイルを複製する", "微妙な違いのある演奏を2回録音する", "音量を2倍にする", "モノラルエフェクトだけを使う"]],
        1,
        ["双轨的宽度和自然差异来自两次独立演奏，而不只是复制音频。", "The width and natural variation of double-tracking come from separate performances, not merely duplicated audio.", "ダブルトラッキングの広がりと自然な違いは、音声の複製ではなく別々の演奏から生まれます。"]
      ),
      lessonQuestion(
        ["弦乐编曲中，哪种做法有助于建立层次？", "Which approach helps create layers in a string arrangement?", "ストリングスの編曲でレイヤーを作る方法はどれですか？"],
        [["所有声部始终同音区齐奏", "只使用最高音", "让不同声部承担低音、和声与对旋律", "取消所有力度变化"], ["Keep every part in the same register and play in unison", "Use only the highest notes", "Assign different parts to bass, harmony, and counter-melody roles", "Remove all dynamic variation"], ["すべてのパートを同じ音域でユニゾンにする", "最高音だけを使う", "低音、和声、対旋律を各パートに分担する", "強弱の変化をすべてなくす"]],
        2,
        ["按音域与功能分配声部，能形成更清楚的弦乐层次。", "Assigning registers and functions creates clearer string layers.", "音域と役割を分担すると、ストリングスのレイヤーが明確になります。"]
      ),
      lessonQuestion(
        ["编曲时最重要的乐器分工原则是什么？", "What is a key principle when assigning instrument roles?", "楽器の役割を決める際の重要な原則は何ですか？"],
        [["每种乐器演奏完全相同的内容", "只考虑乐器名称", "让所有声部尽可能密集", "根据音域、音色和音乐功能分配任务"], ["Make every instrument play exactly the same thing", "Consider only instrument names", "Make every part as dense as possible", "Assign roles based on register, timbre, and musical function"], ["すべての楽器に同じ内容を演奏させる", "楽器名だけを考える", "すべてのパートをできるだけ密集させる", "音域、音色、音楽的機能に応じて役割を分ける"]],
        3,
        ["清晰的编曲来自互补的职责，而不是无差别堆叠声部。", "A clear arrangement comes from complementary roles rather than indiscriminate layering.", "明確な編曲は、無差別な重ね合わせではなく、互いに補い合う役割から生まれます。"]
      )
    ]
  },

  {
    id: "synthesizer-sound-design",
    introduction: lessonText([
      "合成器通过振荡器、滤波器、放大器、调制和效果等模块塑造声音。理解这些模块如何影响音色，可以帮助你为旋律、Bass、铺底和音效设计合适的声音，而不只是依赖预设。",
      "A synthesizer shapes sound through oscillators, filters, amplifiers, modulation, and effects. Understanding these modules helps you design suitable sounds for leads, basses, pads, and effects instead of relying only on presets.",
      "シンセサイザーはオシレーター、フィルター、アンプ、モジュレーション、エフェクトなどで音を作ります。各機能が音色にどう影響するかを理解すると、プリセットだけに頼らずリード、ベース、パッド、効果音を設計できます。"
    ]),
    sections: [
      lessonSection("oscillators-and-waveforms", [
        "1. 振荡器与基础波形",
        "1. Oscillators and Basic Waveforms",
        "1. オシレーターと基本波形"
      ], [
        [
          "振荡器（Oscillator）产生周期性波形，是许多减法合成器的声音起点。正弦波较纯净，三角波包含较少高次谐波，锯齿波和方波则具有更丰富的谐波结构。",
          "An oscillator generates periodic waveforms and is the starting point for many subtractive synthesizers. Sine waves are relatively pure, triangle waves contain fewer upper harmonics, while sawtooth and square waves have richer harmonic structures.",
          "オシレーターは周期的な波形を生成し、多くの減算方式シンセの出発点になります。サイン波は比較的純粋で、三角波は高次倍音が少なく、ノコギリ波や矩形波はより豊かな倍音構造を持ちます。"
        ],
        [
          "多个振荡器可以叠加或进行音高微调，形成更厚的声音。失谐过度可能产生不稳定或浑浊的效果，因此应根据用途控制数量与音程关系。",
          "Multiple oscillators can be layered or slightly detuned to create a thicker sound. Excessive detuning may become unstable or muddy, so control the number of layers and their pitch relationships.",
          "複数のオシレーターを重ねたり、わずかにデチューンしたりすると厚みが出ます。デチューンしすぎると不安定または濁った音になるため、数や音程関係を調整しましょう。"
        ]
      ], {
        title: ["常见基础波形", "Common Basic Waveforms", "代表的な基本波形"],
        lines: [
          ["正弦波：基音为主，音色纯净", "Sine: dominated by the fundamental, relatively pure", "サイン波：基音が中心で比較的純粋"],
          ["锯齿波：包含丰富谐波，常用于 Lead 和 Bass", "Saw: rich in harmonics, often used for leads and basses", "ノコギリ波：倍音が豊富でリードやベースに使われる"],
          ["方波：具有明显的奇次谐波特征", "Square: characterized by prominent odd harmonics", "矩形波：奇数次倍音が特徴的"]
        ]
      }),
      lessonSection("filters-and-envelopes", [
        "2. 滤波器与包络",
        "2. Filters and Envelopes",
        "2. フィルターとエンベロープ"
      ], [
        [
          "滤波器改变频谱分布。低通滤波器削弱截止频率以上的高频成分；高通滤波器削弱低频成分。截止频率（Cutoff）和共振（Resonance）会共同影响声音的明暗与尖锐程度。",
          "A filter changes the spectral balance. A low-pass filter attenuates frequencies above its cutoff, while a high-pass filter attenuates lower frequencies. Cutoff and resonance together shape brightness and emphasis.",
          "フィルターは周波数成分のバランスを変えます。ローパスはカットオフより上の成分を弱め、ハイパスは低い成分を弱めます。カットオフとレゾナンスが音の明るさや強調感を形作ります。"
        ],
        [
          "ADSR 包络通常指 Attack、Decay、Sustain、Release。它可以控制音量或滤波器等参数随时间的变化。短 Attack 会快速到达峰值，较长 Release 则让声音在触发结束后延续更久。",
          "An ADSR envelope usually means Attack, Decay, Sustain, and Release. It can control volume or parameters such as filter cutoff over time. A short attack reaches its peak quickly, while a longer release lets the sound continue after the trigger ends.",
          "ADSRエンベロープは通常Attack、Decay、Sustain、Releaseを指します。音量やフィルターなどの時間変化を制御できます。短いアタックは素早くピークに達し、長いリリースはトリガー終了後も音を残します。"
        ]
      ], {
        title: ["两种典型包络", "Two Typical Envelopes", "2種類の代表的なエンベロープ"],
        lines: [
          ["Pluck：短 Attack、短 Decay、低 Sustain、短 Release", "Pluck: short attack, short decay, low sustain, short release", "プラック：短いアタック、短いディケイ、低いサステイン、短いリリース"],
          ["Pad：较长 Attack、较长 Release", "Pad: longer attack and release", "パッド：比較的長いアタックとリリース"]
        ]
      }),
      lessonSection("modulation-and-effects", [
        "3. 调制与效果设计",
        "3. Modulation and Effects Design",
        "3. モジュレーションとエフェクト"
      ], [
        [
          "LFO（低频振荡器）可以周期性调制音高、音量或滤波器，产生 Vibrato、Tremolo 或滤波摆动。调制深度和速度决定变化幅度与频率。",
          "An LFO can periodically modulate pitch, volume, or filter cutoff to create vibrato, tremolo, or filter movement. Modulation depth and rate determine the amount and speed of change.",
          "LFOはピッチ、音量、フィルターを周期的に変化させ、ビブラート、トレモロ、フィルターの揺れを作ります。深さと速度が変化量と周期を決めます。"
        ],
        [
          "Unison、Chorus、Delay 和 Reverb 可以增加厚度、宽度与空间感，但过多效果可能削弱音头、清晰度或单声道兼容性。先确定声音在编曲中的职责，再决定效果量。",
          "Unison, chorus, delay, and reverb can add thickness, width, and space, but excessive processing may weaken transients, clarity, or mono compatibility. Decide the sound's role in the arrangement before choosing effect amounts.",
          "ユニゾン、コーラス、ディレイ、リバーブは厚み、広がり、空間を加えますが、過剰な処理はアタック、明瞭さ、モノ互換性を損なうことがあります。編曲での役割を決めてから効果量を調整しましょう。"
        ]
      ])
    ],
    keyTakeaways: lessonList([
      ["振荡器和波形决定声音的基础谐波结构。", "滤波器控制频谱，ADSR 控制参数随时间的变化。", "LFO 可以周期性调制音高、音量或滤波器。", "效果器应服务于声音在编曲中的角色。"],
      ["Oscillators and waveforms establish the basic harmonic structure.", "Filters shape the spectrum; ADSR controls parameter changes over time.", "An LFO can periodically modulate pitch, volume, or filters.", "Effects should serve the sound's role in the arrangement."],
      ["オシレーターと波形が基本的な倍音構造を作ります。", "フィルターはスペクトルを整え、ADSRは時間変化を制御します。", "LFOはピッチ、音量、フィルターを周期的に変調できます。", "エフェクトは編曲における音の役割に合わせて使います。"]
    ]),
    activity: {
      title: lessonText(["从零设计三种合成器音色", "Design Three Synth Sounds from Scratch", "3種類のシンセ音色をゼロから作る"]),
      instructions: lessonList([
        ["使用锯齿波或方波建立一个短促 Pluck，调整 ADSR。", "Start with a saw or square wave and create a short pluck by shaping its ADSR.", "ノコギリ波または矩形波から始め、ADSRを調整して短いプラックを作ります。"],
        ["使用较长 Attack 和 Release 制作 Pad，并调整低通滤波器。", "Create a pad with longer attack and release, then adjust a low-pass filter.", "長めのアタックとリリースでパッドを作り、ローパスフィルターを調整します。"],
        ["建立一个 Bass 音色，尝试少量失谐或 LFO，再比较干声与效果声。", "Create a bass patch, try subtle detuning or LFO, and compare the dry and processed versions.", "ベース音色を作り、控えめなデチューンやLFOを試し、ドライ音と処理後の音を比較します。"]
      ]),
      reflection: lessonText(["哪一个合成器参数对音色变化影响最大？你如何判断效果是否过量？", "Which synthesizer parameter changed the sound most, and how did you decide whether an effect was excessive?", "どのシンセパラメーターが音色を最も変えましたか？エフェクトが過剰かどうかをどう判断しましたか？"])
    },
    quiz: [
      lessonQuestion(
        ["在减法合成中，振荡器的主要作用是什么？", "What is the main role of an oscillator in subtractive synthesis?", "減算合成におけるオシレーターの主な役割は何ですか？"],
        [["生成基础波形", "自动完成母带处理", "决定歌曲拍号", "替代 MIDI"], ["Generate the initial waveform", "Automatically master the track", "Determine the time signature", "Replace MIDI"], ["基本波形を生成する", "自動でマスタリングする", "曲の拍子を決める", "MIDIを置き換える"]],
        0,
        ["振荡器生成波形，之后可以由滤波器等模块进一步塑造。", "The oscillator generates a waveform that can then be shaped by filters and other modules.", "オシレーターが波形を生成し、その後フィルターなどで音を加工します。"]
      ),
      lessonQuestion(
        ["低通滤波器通常会削弱哪些频率成分？", "Which frequencies does a low-pass filter typically attenuate?", "ローパスフィルターは通常どの周波数成分を弱めますか？"],
        [["截止频率以上的高频", "所有低频", "只有基音", "所有频率完全相同地削弱"], ["High frequencies above the cutoff", "All low frequencies", "Only the fundamental", "All frequencies equally"], ["カットオフより上の高音域", "すべての低音域", "基音だけ", "すべての周波数を同じ量だけ"]],
        0,
        ["低通滤波器允许较低频率通过，并衰减截止频率以上的成分。", "A low-pass filter allows lower frequencies through and attenuates content above the cutoff.", "ローパスフィルターは低い周波数を通し、カットオフより上を減衰させます。"]
      ),
      lessonQuestion(
        ["ADSR 中的 Release 指什么？", "What does Release mean in an ADSR envelope?", "ADSRエンベロープのReleaseは何を意味しますか？"],
        [["声音开始到达峰值的时间", "衰减到 Sustain 的时间", "触发结束后声音衰减的阶段", "波形的基本频率"], ["Time to reach the peak", "Time to decay to sustain", "The stage in which the sound fades after the trigger ends", "The fundamental frequency of a waveform"], ["音がピークに達するまでの時間", "サステインまで減衰する時間", "トリガー終了後に音が減衰する段階", "波形の基本周波数"]],
        2,
        ["Release 描述 Note Off 或触发结束后，声音如何逐渐衰减。", "Release describes how the sound fades after note-off or the end of a trigger.", "Releaseはノートオフやトリガー終了後に音がどのように減衰するかを表します。"]
      ),
      lessonQuestion(
        ["LFO 最常见的用途是什么？", "What is a common use of an LFO?", "LFOの一般的な用途は何ですか？"],
        [["周期性调制其他参数", "直接替代音频输出", "自动修正所有音准", "删除谐波"], ["Periodically modulate other parameters", "Directly replace audio output", "Automatically correct all tuning", "Remove all harmonics"], ["他のパラメーターを周期的に変調する", "音声出力を直接置き換える", "すべての音程を自動修正する", "倍音をすべて削除する"]],
        0,
        ["LFO 可周期性改变音高、音量或滤波器等参数。", "An LFO can periodically change parameters such as pitch, volume, or filter cutoff.", "LFOはピッチ、音量、フィルターなどのパラメーターを周期的に変化させます。"]
      )
    ]
  },

  {
    id: "instrumentation-and-roles",
    introduction: lessonText([
      "配器是为不同乐器分配音乐任务的过程。优秀的配器不只是选择音色，更要考虑音域、音色特征、演奏能力、节奏职责和整体层次，让各声部共同服务于歌曲。",
      "Instrumentation is the process of assigning musical roles to instruments. Good instrumentation is not merely choosing sounds; it considers register, timbre, playability, rhythmic function, and overall layering so that every part serves the song.",
      "オーケストレーションや楽器編成とは、各楽器に音楽的な役割を割り当てることです。単に音色を選ぶだけでなく、音域、音色の特徴、演奏可能性、リズム上の役割、全体のレイヤーを考えます。"
    ]),
    sections: [
      lessonSection("instrument-families", [
        "1. 乐器类别与音色特征",
        "1. Instrument Families and Timbre",
        "1. 楽器の種類と音色の特徴"
      ], [
        [
          "常见乐器可以按发声方式分为弦乐器、管乐器、键盘乐器、打击乐器和电子乐器等。不同类别在起音、延音、衰减、噪声成分和音域方面具有不同特点。",
          "Instruments can be grouped by sound production, such as strings, winds, keyboards, percussion, and electronic instruments. Their attacks, sustains, decays, noise components, and registers differ.",
          "楽器は弦楽器、管楽器、鍵盤楽器、打楽器、電子楽器などに分類できます。立ち上がり、持続、減衰、ノイズ成分、音域にはそれぞれ特徴があります。"
        ],
        [
          "选择音色时，除了判断它是否好听，还要判断它是否适合当前角色。例如，短促的 Pluck 适合节奏型，持续 Pad 适合铺底，而明亮的 Lead 适合突出旋律。",
          "When choosing a sound, consider not only whether it sounds appealing but also whether it fits the role. A short pluck may suit rhythmic patterns, a sustained pad may support harmony, and a bright lead may highlight the melody.",
          "音色を選ぶときは、好みだけでなく役割に合うかを考えます。短いプラックはリズム、持続するパッドは和声の背景、明るいリードは旋律の強調に向いています。"
        ]
      ], {
        title: ["按功能选择音色", "Choosing Sounds by Function", "役割に応じた音色選び"],
        lines: [
          ["主旋律：清晰、容易辨认的 Lead", "Lead: a clear, recognizable sound", "主旋律：明瞭で認識しやすいリード"],
          ["和声背景：Pad 或持续弦乐", "Harmonic bed: pad or sustained strings", "和声の背景：パッドや持続するストリングス"],
          ["节奏装饰：Pluck、短音钢琴或打击乐", "Rhythmic detail: pluck, short piano notes, or percussion", "リズムの装飾：プラック、短いピアノ音、パーカッション"]
        ]
      }),
      lessonSection("register-and-playability", [
        "2. 音域、演奏法与可演奏性",
        "2. Register, Articulation, and Playability",
        "2. 音域・奏法・演奏可能性"
      ], [
        [
          "每种乐器都有适合的音域和表现方式。即使音符在 MIDI 编辑器中可以输入，也不代表真实乐器一定能够自然演奏。写作时应考虑乐器的音域、换气、指法、弓法和演奏难度。",
          "Every instrument has a practical register and characteristic articulations. A note that can be entered in a MIDI editor is not necessarily natural or playable on a real instrument. Consider range, breathing, fingering, bowing, and difficulty.",
          "楽器には実用的な音域と特徴的な奏法があります。MIDIエディターに入力できる音でも、実際の楽器で自然に演奏できるとは限りません。音域、息継ぎ、運指、弓使い、難易度を考えましょう。"
        ],
        [
          "同一乐器的不同音区也可能呈现不同音色。低音区可能更厚重，高音区可能更明亮或紧张。编曲时应利用这些变化，而不是把所有乐器放在同一音区。",
          "Different registers of the same instrument can have different timbres. Lower registers may sound fuller, while higher registers may sound brighter or more tense. Use these differences instead of placing every instrument in the same range.",
          "同じ楽器でも音域によって音色が変わります。低音域は厚く、高音域は明るく、または緊張感のある響きになることがあります。すべての楽器を同じ音域に置かず、この違いを活用しましょう。"
        ]
      ]),
      lessonSection("arrangement-roles", [
        "3. 声部职责与编曲平衡",
        "3. Part Roles and Arrangement Balance",
        "3. パートの役割とアレンジのバランス"
      ], [
        [
          "可以把编曲中的职责分为节奏、低音、和声、主旋律、对旋律、氛围和过渡效果。一个声部可以承担多个职责，但如果所有声部都争夺主旋律位置，整体就会失去重点。",
          "Arrangement roles can include rhythm, bass, harmony, lead melody, counter-melody, atmosphere, and transitions. A part may serve multiple roles, but if every part competes for the lead, the arrangement loses focus.",
          "編曲の役割には、リズム、ベース、和声、主旋律、対旋律、雰囲気、つなぎの効果音などがあります。一つのパートが複数の役割を持つことはありますが、すべてが主旋律を争うと焦点がぼやけます。"
        ],
        [
          "检查配器时，可以逐轨静音或单独聆听，确认每个声部是否有明确贡献。如果移除某轨后音乐没有明显变化，它可能不必要，或需要重新设计。",
          "When reviewing instrumentation, mute or solo tracks to check each part's contribution. If removing a track makes no meaningful difference, it may be unnecessary or need redesigning.",
          "配器を確認するときは、各トラックをミュートしたりソロにしたりして役割を確かめます。トラックを外してもほとんど変化がない場合は、不要か、再設計が必要かもしれません。"
        ]
      ], {
        title: ["常见流行歌曲的声部职责", "Typical Roles in a Pop Arrangement", "ポップスでよくあるパートの役割"],
        lines: [
          ["鼓组：时间与律动", "Drums: time and groove", "ドラム：拍とグルーヴ"],
          ["Bass：低频与和声根基", "Bass: low end and harmonic foundation", "ベース：低音域と和声の土台"],
          ["键盘或吉他：和声与节奏型", "Keys or guitar: harmony and rhythmic patterns", "鍵盤・ギター：和声とリズムパターン"],
          ["主唱或 Lead：旋律焦点", "Lead vocal or instrument: melodic focus", "リードボーカルや楽器：旋律の中心"]
        ]
      })
    ],
    keyTakeaways: lessonList([
      ["配器要根据乐器特性与音乐职责选择音色。", "真实乐器的音域和演奏能力会限制编写方式。", "不同音区可能呈现不同音色。", "每个声部都应为整体编曲提供明确贡献。"],
      ["Choose sounds according to instrument characteristics and musical roles.", "Real instruments have practical range and playability constraints.", "Different registers can have different timbres.", "Every part should make a clear contribution to the arrangement."],
      ["楽器の特徴と役割に応じて音色を選びます。", "実際の楽器には音域や演奏可能性の制約があります。", "音域によって音色が変わることがあります。", "各パートは編曲全体に明確な役割を持つべきです。"]
    ]),
    activity: {
      title: lessonText(["制作一份配器职责表", "Create an Instrumentation Role Sheet", "楽器編成の役割表を作る"]),
      instructions: lessonList([
        ["选择一段已有的四至八小节音乐，列出所有声部。", "Choose an existing four- to eight-bar passage and list its parts.", "既存の4〜8小節の音楽を選び、すべてのパートを書き出します。"],
        ["为每个声部标记节奏、低音、和声、旋律、氛围或过渡等职责。", "Assign each part a role such as rhythm, bass, harmony, melody, atmosphere, or transition.", "各パートにリズム、ベース、和声、旋律、雰囲気、つなぎなどの役割を割り当てます。"],
        ["逐轨静音，判断是否存在重复、冲突或缺少的职责。", "Mute tracks one by one and identify duplicated, conflicting, or missing roles.", "各トラックを順にミュートし、役割の重複、衝突、不足を確認します。"]
      ]),
      reflection: lessonText(["哪一个声部最能体现歌曲特色？哪些声部可以删减或重新分工？", "Which part best expresses the song's identity, and which parts could be removed or reassigned?", "どのパートが曲の個性を最も表していますか？削除または役割を変更できるパートはありますか？"])
    },
    quiz: [
      lessonQuestion(
        ["配器的核心任务是什么？", "What is the central task of instrumentation?", "楽器編成の中心的な役割は何ですか？"],
        [["让所有乐器演奏相同内容", "根据乐器特点分配音乐职责", "只选择最响的音色", "让每个声部都演奏主旋律"], ["Make every instrument play the same material", "Assign musical roles according to instrument characteristics", "Choose only the loudest sounds", "Make every part play the lead melody"], ["すべての楽器に同じ内容を演奏させる", "楽器の特徴に応じて音楽的な役割を分ける", "最も大きな音色だけを選ぶ", "すべてのパートに主旋律を演奏させる"]],
        1,
        ["配器的重点是结合音域、音色和演奏能力分配互补的职责。", "Instrumentation assigns complementary roles based on register, timbre, and playability.", "配器では音域、音色、演奏可能性を考慮して互いに補い合う役割を分けます。"]
      ),
      lessonQuestion(
        ["为什么 MIDI 中可输入的音符不一定适合真实乐器？", "Why might a MIDI note not be suitable for a real instrument?", "MIDIに入力できる音が実際の楽器に適しているとは限らないのはなぜですか？"],
        [["真实乐器有音域与演奏法限制", "MIDI 不能记录音高", "真实乐器不能演奏和弦", "所有乐器只有一个音区"], ["Real instruments have range and articulation constraints", "MIDI cannot store pitch", "Real instruments cannot play chords", "All instruments have only one register"], ["実際の楽器には音域や奏法の制約がある", "MIDIは音高を記録できない", "実際の楽器は和音を演奏できない", "すべての楽器は1つの音域しか持たない"]],
        0,
        ["编写真实乐器声部时，需要考虑实际音域、呼吸、指法和演奏难度。", "Writing for real instruments requires considering range, breathing, fingering, and playability.", "実際の楽器向けのパートでは音域、息継ぎ、運指、演奏難易度を考える必要があります。"]
      ),
      lessonQuestion(
        ["如果所有声部都争夺主旋律位置，可能出现什么问题？", "What may happen if every part competes for the lead role?", "すべてのパートが主旋律の役割を争うと、どのような問題が起こりますか？"],
        [["整体重点变得模糊", "低频自动增强", "拍号自动改变", "和弦自动转位"], ["The overall focus becomes unclear", "The low end automatically increases", "The meter automatically changes", "Chords automatically invert"], ["全体の焦点がぼやける", "低音域が自動的に強くなる", "拍子が自動的に変わる", "コードが自動的に転回する"]],
        0,
        ["声部需要互补分工，否则音乐重点容易被过多信息掩盖。", "Parts need complementary roles; otherwise too much information can obscure the musical focus.", "パートには互いに補い合う役割が必要です。情報が多すぎると音楽の焦点が隠れてしまいます。"]
      ),
      lessonQuestion(
        ["检查声部是否有实际贡献的有效方法是什么？", "What is an effective way to check whether a part contributes meaningfully?", "各パートが実際に貢献しているかを確認する効果的な方法は何ですか？"],
        [["把所有轨道音量调到最大", "逐轨静音或单独聆听", "删除所有效果器", "只看轨道名称"], ["Turn every track to maximum volume", "Mute or solo tracks one by one", "Remove all effects", "Look only at track names"], ["すべてのトラック音量を最大にする", "各トラックを順にミュートまたはソロにする", "すべてのエフェクトを削除する", "トラック名だけを見る"]],
        1,
        ["逐轨聆听能帮助判断某个声部是否重复、冲突或缺少明确作用。", "Listening to parts individually helps reveal duplication, conflict, or unclear purpose.", "各パートを個別に聴くことで、重複、衝突、役割の曖昧さを確認できます。"]
      )
    ]
  },

  {
    id: "layers-and-dynamics",
    introduction: lessonText([
      "音乐层次不仅来自乐器数量，也来自音域、音量、音色、节奏密度、声像和空间效果的安排。动态设计则控制音乐随时间积累或释放能量，让歌曲具有清楚的起伏与方向。",
      "Musical layering comes not only from the number of instruments but also from register, level, timbre, rhythmic density, stereo placement, and spatial effects. Dynamics shape how energy builds and releases over time.",
      "音楽のレイヤーは楽器の数だけでなく、音域、音量、音色、リズム密度、定位、空間効果によって作られます。ダイナミクスは時間とともにエネルギーを蓄積・解放し、曲に明確な起伏を与えます。"
    ]),
    sections: [
      lessonSection("musical-layers", [
        "1. 音乐层次与频率空间",
        "1. Musical Layers and Frequency Space",
        "1. 音のレイヤーと周波数の空間"
      ], [
        [
          "编曲可以从低、中、高音域分层，也可以按节奏职责和音色质感分层。每个声部不必占据整个频谱；明确的音域分配有助于减少遮蔽。",
          "An arrangement can be layered by low, mid, and high registers, or by rhythmic function and timbral texture. Each part does not need to occupy the entire spectrum; clear register assignments help reduce masking.",
          "編曲は低・中・高音域、またはリズム上の役割や音色の質感でレイヤー化できます。各パートが全周波数帯域を占める必要はありません。音域を分けるとマスキングを減らせます。"
        ],
        [
          "遮蔽（Masking）发生在不同声音的频率和时间内容相互覆盖，使某些细节难以听清。可以通过改写音符、改变音区、调整音量或 EQ 来改善，而不是一味增加响度。",
          "Masking occurs when sounds overlap in frequency and time, making details harder to hear. It can be improved through note arrangement, register changes, level adjustments, or EQ rather than simply increasing loudness.",
          "マスキングは周波数や時間が重なり、音の細部が聴き取りにくくなる現象です。音符の配置、音域、音量、EQを調整して改善し、単純に音量を上げるだけにしないようにします。"
        ]
      ], {
        title: ["简单的分层思路", "A Simple Layering Plan", "シンプルなレイヤー設計"],
        lines: [
          ["低频：底鼓与 Bass", "Low: kick and bass", "低音域：キックとベース"],
          ["中频：主唱、键盘和吉他主体", "Mid: lead vocal, keys, and main guitar parts", "中音域：リードボーカル、鍵盤、主要なギターパート"],
          ["高频：镲片、空气感 Pad 与装饰", "High: cymbals, airy pads, and ornaments", "高音域：シンバル、空気感のあるパッド、装飾音"]
        ]
      }),
      lessonSection("dynamics-and-energy", [
        "2. 动态、力度与能量曲线",
        "2. Dynamics, Velocity, and Energy Curves",
        "2. ダイナミクス・ベロシティ・エネルギー曲線"
      ], [
        [
          "动态既包括单个音符的力度，也包括整个段落的整体响度与密度。逐渐增加音符数量、音区高度、打击乐层或持续音，可以让副歌显得更有能量。",
          "Dynamics include both the strength of individual notes and the overall level and density of a section. Increasing note activity, register, percussion layers, or sustained textures can make a chorus feel more energetic.",
          "ダイナミクスには個々の音の強さだけでなく、セクション全体の音量や密度も含まれます。音符の動き、音域、パーカッション、持続音を増やすとサビのエネルギーを高められます。"
        ],
        [
          "渐强（Crescendo）和渐弱（Diminuendo）是随时间变化的动态过程。自动化可以控制音量、滤波器、发送效果或其他参数，但不应把所有动态变化都交给主音量推子。",
          "Crescendo and diminuendo are gradual changes in dynamics over time. Automation can control volume, filters, effect sends, and other parameters; not every dynamic change should be handled by the master fader.",
          "クレッシェンドとデクレッシェンドは時間とともに強弱を変化させる表現です。オートメーションで音量、フィルター、エフェクトセンドなどを制御できます。すべての変化をマスターフェーダーだけで処理する必要はありません。"
        ]
      ]),
      lessonSection("space-and-depth", [
        "3. 声像、深度与空间感",
        "3. Stereo Placement, Depth, and Space",
        "3. ステレオ定位・奥行き・空間"
      ], [
        [
          "声像（Panning）决定声音在左右声道中的位置。混音时可以让主要人声和核心低频保持稳定的中心位置，再将部分伴奏元素分布在左右两侧。",
          "Panning places sounds across the stereo field. A mix may keep the lead vocal and core low end centered while distributing selected accompaniment elements to the left and right.",
          "パンニングは音を左右のステレオ空間に配置します。リードボーカルや主要な低音域を中央に保ち、一部の伴奏を左右に配置する方法があります。"
        ],
        [
          "深度感可以通过直达声与混响比例、音量、瞬态清晰度和高频衰减来塑造。较多混响通常会让声音显得更远，但效果取决于混响类型、预延迟和混音环境。",
          "Depth can be shaped through the balance of direct sound and reverb, level, transient clarity, and high-frequency attenuation. More reverb often makes a sound feel farther away, but the result depends on reverb type, pre-delay, and mix context.",
          "奥行きは直接音とリバーブの比率、音量、アタックの明瞭さ、高域の減衰などで作れます。リバーブを増やすと遠く感じることが多いですが、種類、プリディレイ、ミックス全体によって結果は変わります。"
        ]
      ], {
        title: ["空间设计对比", "Comparing Spatial Treatments", "空間処理の比較"],
        lines: [
          ["干声：直接、靠前、细节清楚", "Dry: direct, forward, and detailed", "ドライ：直接的で前にあり、細部が明瞭"],
          ["湿声：空间更明显，可能显得更远", "Wet: more spatial, potentially farther away", "ウェット：空間感が強く、遠く感じることがある"],
          ["声像：决定左右位置，不等同于混响", "Panning: controls left-right position, not reverb", "パンニング：左右の位置を決め、リバーブとは別の役割"]
        ]
      })
    ],
    keyTakeaways: lessonList([
      ["层次可以按音域、节奏职责和音色质感安排。", "遮蔽可以通过编排、音区、音量与 EQ 改善。", "动态设计决定音乐能量如何积累与释放。", "声像和混响分别影响左右位置与空间深度。"],
      ["Layers can be arranged by register, rhythmic role, and timbre.", "Masking can be improved through arrangement, register, level, and EQ.", "Dynamic design shapes how energy builds and releases.", "Panning and reverb affect stereo position and spatial depth respectively."],
      ["レイヤーは音域、リズム上の役割、音色で整理できます。", "マスキングはアレンジ、音域、音量、EQで改善できます。", "ダイナミクスはエネルギーの蓄積と解放を形作ります。", "パンニングとリバーブはそれぞれ左右の位置と空間の奥行きに影響します。"]
    ]),
    activity: {
      title: lessonText(["制作一段有动态变化的编曲", "Create an Arrangement with Dynamic Changes", "ダイナミクスが変化するアレンジを作る"]),
      instructions: lessonList([
        ["制作八小节音乐，先只使用鼓组、Bass 和和弦层。", "Create an eight-bar passage using only drums, bass, and a chord layer.", "ドラム、ベース、コードのレイヤーだけで8小節の音楽を作ります。"],
        ["在后四小节加入高音装饰、持续 Pad 或额外打击乐，形成能量提升。", "Add high-register ornaments, a sustained pad, or extra percussion in the last four bars to raise the energy.", "後半4小節に高音の装飾、持続パッド、追加パーカッションを加え、エネルギーを高めます。"],
        ["调整左右声像和混响发送，并检查各声部是否仍然清晰。", "Adjust panning and reverb sends, then check whether each part remains clear.", "パンニングとリバーブセンドを調整し、各パートが明瞭に聴こえるか確認します。"]
      ]),
      reflection: lessonText(["你的段落能量是通过音量、密度、音域还是音色变化建立的？", "Did your section build energy through level, density, register, or timbral changes?", "セクションのエネルギーは音量、密度、音域、音色のどの変化によって高まりましたか？"])
    },
    quiz: [
      lessonQuestion(
        ["什么是音频遮蔽（Masking）？", "What is audio masking?", "音のマスキングとは何ですか？"],
        [["两个声音重叠导致某些细节难以听清", "所有声音自动变成单声道", "音频文件无法播放", "只有高频被删除"], ["Overlapping sounds make some details harder to hear", "All sounds automatically become mono", "An audio file cannot play", "Only high frequencies are removed"], ["音が重なり、一部の細部が聴き取りにくくなること", "すべての音が自動的にモノラルになること", "音声ファイルが再生できなくなること", "高音域だけが削除されること"]],
        0,
        ["遮蔽通常与频率和时间上的重叠有关，可通过编排和混音改善。", "Masking often involves frequency and temporal overlap and can be improved through arrangement and mixing.", "マスキングは周波数や時間の重なりに関係し、アレンジやミックスで改善できます。"]
      ),
      lessonQuestion(
        ["渐强（Crescendo）表示什么？", "What does crescendo mean?", "クレッシェンドは何を意味しますか？"],
        [["逐渐变弱", "逐渐增强", "突然静音", "改变调号"], ["Gradually getting softer", "Gradually getting louder", "Suddenly muting", "Changing the key signature"], ["徐々に弱くなる", "徐々に強くなる", "突然ミュートする", "調号を変える"]],
        1,
        ["Crescendo 是随时间逐渐增强的动态变化。", "Crescendo is a gradual increase in dynamics over time.", "クレッシェンドは時間とともに徐々に強くなる表現です。"]
      ),
      lessonQuestion(
        ["Panning 主要控制什么？", "What does panning primarily control?", "パンニングは主に何を制御しますか？"],
        [["声音的左右位置", "声音的调号", "音符的时值", "采样率"], ["The left-right position of a sound", "The key signature", "Note duration", "Sample rate"], ["音の左右の位置", "調号", "音符の長さ", "サンプルレート"]],
        0,
        ["Panning 决定声音在立体声场中的左右位置。", "Panning determines a sound's left-right position in the stereo field.", "パンニングはステレオ空間における音の左右位置を決めます。"]
      ),
      lessonQuestion(
        ["为什么不能只靠提高音量来解决层次不清？", "Why is simply increasing volume not enough to solve unclear layering?", "レイヤーが不明瞭なとき、音量を上げるだけでは不十分なのはなぜですか？"],
        [["音量永远不能改变", "音量会自动改变音高", "频率和时间上的冲突可能仍然存在", "音量只能用于人声"], ["Volume can never change", "Volume automatically changes pitch", "Frequency and timing conflicts may remain", "Volume can only be used for vocals"], ["音量は絶対に変えられない", "音量が自動的に音高を変える", "周波数やタイミングの衝突が残ることがある", "音量はボーカルにしか使えない"]],
        2,
        ["层次问题往往需要重新分配音域、节奏、音色或 EQ，而非单纯增加响度。", "Layering problems often require changes to register, rhythm, timbre, or EQ rather than more loudness.", "レイヤーの問題は音量を上げるだけでなく、音域、リズム、音色、EQの調整が必要なことがあります。"]
      )
    ]
  },

  {
    id: "electronic-music-styles",
    introduction: lessonText([
      "电子音乐涵盖多种节奏、音色和制作传统。不同风格通常具有典型的速度范围、鼓组语言、Bass 设计、音色选择和段落结构，但这些只是参考特征，不是不可改变的规则。",
      "Electronic music includes many rhythmic, timbral, and production traditions. Styles often have characteristic tempo ranges, drum language, bass design, sound choices, and structures, but these are reference traits rather than unbreakable rules.",
      "電子音楽には多様なリズム、音色、制作の伝統があります。ジャンルごとに典型的なテンポ、ドラム、ベース、音色、構成がありますが、それらは参考となる特徴であり、絶対的な規則ではありません。"
    ]),
    sections: [
      lessonSection("electronic-style-elements", [
        "1. 电子音乐风格的构成元素",
        "1. Elements of Electronic Music Styles",
        "1. 電子音楽ジャンルを形作る要素"
      ], [
        [
          "判断一种风格时，可以观察速度、拍点、鼓组音色、Bass 节奏、合成器音色、和声语言、旋律密度和段落结构。单一特征通常不足以准确判断整个风格。",
          "To identify a style, examine tempo, pulse, drum timbres, bass rhythm, synth sounds, harmonic language, melodic density, and section structure. One feature alone is rarely enough to define a style.",
          "ジャンルを考えるときは、テンポ、拍の感じ、ドラム音色、ベースのリズム、シンセ音色、和声、旋律の密度、構成を観察します。一つの特徴だけでジャンル全体を決めることはできません。"
        ],
        [
          "制作时可以借鉴风格的节奏和音色语言，但不必机械复制模板。将不同风格元素结合，可以形成具有个人特色的混合风格。",
          "A producer can borrow rhythmic and timbral language from a style without mechanically copying a template. Combining elements from different traditions can create a personal hybrid sound.",
          "制作ではジャンルのリズムや音色を参考にできますが、テンプレートを機械的にコピーする必要はありません。異なるジャンルの要素を組み合わせることで独自のサウンドを作れます。"
        ]
      ], {
        title: ["分析一首电子音乐时可记录的项目", "What to Record When Analyzing Electronic Music", "電子音楽を分析するときの観察項目"],
        lines: [
          ["速度与拍点：BPM、四拍感或半拍感", "Tempo and pulse: BPM, four-on-the-floor, or half-time feel", "テンポと拍感：BPM、4つ打ち、ハーフタイム感"],
          ["节奏与低频：底鼓、军鼓、Bass 的关系", "Rhythm and low end: relationship between kick, snare, and bass", "リズムと低音：キック、スネア、ベースの関係"],
          ["音色与结构：Lead、Pad、Build、Drop 等", "Timbre and structure: lead, pad, build, drop, and more", "音色と構成：リード、パッド、ビルド、ドロップなど"]
        ]
      }),
      lessonSection("style-comparison", [
        "2. 常见电子音乐风格的编曲特点",
        "2. Arrangement Traits of Common Electronic Styles",
        "2. 代表的な電子音楽ジャンルのアレンジ"
      ], [
        [
          "House 常见稳定的四拍底鼓和重复律动；Techno 常通过重复结构、音色变化和渐进层次建立推动力；Trance 常使用持续和弦、宽广铺底与逐步累积的段落。",
          "House often uses a steady four-on-the-floor kick and repeating groove. Techno frequently builds momentum through repetition and gradual timbral change. Trance often features sustained harmonies, wide pads, and gradual builds.",
          "ハウスは安定した4つ打ちと反復グルーヴをよく使います。テクノは反復と音色の変化で推進力を作ることが多く、トランスは持続する和声、広がりのあるパッド、段階的なビルドを特徴とすることがあります。"
        ],
        [
          "Drum and Bass 常见较快的 Breakbeat 与活跃 Bass；Dubstep 可以使用半拍感、强烈低频和空间变化；Synthwave 则常借鉴复古合成器音色与鼓机质感。不同作品会有大量例外与交叉影响。",
          "Drum and bass often features fast breakbeats and active bass lines. Dubstep may use a half-time feel, strong low end, and dramatic sound design. Synthwave often draws on retro synth tones and drum-machine textures. Individual tracks may blend or depart from these traits.",
          "ドラムンベースは速いブレイクビーツと動きのあるベースをよく使います。ダブステップはハーフタイム感、強い低音、印象的な音作りを使うことがあります。シンセウェーブはレトロなシンセ音色やドラムマシンの質感を取り入れます。実際の曲には混合や例外もあります。"
        ]
      ], {
        title: ["风格特征速览", "A Quick Style Overview", "ジャンルの特徴の概要"],
        lines: [
          ["House：稳定四拍与循环律动", "House: steady four-on-the-floor and looping groove", "ハウス：安定した4つ打ちとループグルーヴ"],
          ["Drum and Bass：快速 Breakbeat 与 Bass 活动", "Drum and bass: fast breakbeats and active bass", "ドラムンベース：速いブレイクビーツと動きのあるベース"],
          ["Synthwave：复古合成器与鼓机色彩", "Synthwave: retro synth and drum-machine colors", "シンセウェーブ：レトロなシンセとドラムマシンの色彩"]
        ]
      }),
      lessonSection("style-reference-and-originality", [
        "3. 参考曲分析与个人风格",
        "3. Reference Analysis and Originality",
        "3. 参考曲の分析とオリジナリティ"
      ], [
        [
          "分析参考曲时，不要只记录 BPM 或音色名称。还要观察每个段落何时加入或移除元素、鼓组如何变化、Bass 与底鼓如何配合，以及主旋律如何占据空间。",
          "When analyzing a reference track, do not record only BPM or sound names. Observe when layers enter or leave, how the drums change, how bass interacts with the kick, and how the lead occupies space.",
          "参考曲を分析するときはBPMや音色名だけを記録しないようにします。各レイヤーの出入り、ドラムの変化、ベースとキックの関係、リードが空間をどう使うかも観察しましょう。"
        ],
        [
          "参考曲是学习工具，不是复制许可。可以借鉴一般风格特征和制作方法，但原创作品应建立自己的旋律、和声、节奏组合和声音设计。",
          "Reference tracks are learning tools, not permission to copy. You can study general stylistic traits and production methods while developing original melodies, harmonies, rhythms, and sound design.",
          "参考曲は学習のための資料であり、コピーする許可ではありません。一般的なジャンルの特徴や制作方法を学びながら、独自の旋律、和声、リズム、音作りを作りましょう。"
        ]
      ])
    ],
    keyTakeaways: lessonList([
      ["风格由节奏、音色、和声、速度和结构共同形成。", "House、Techno、Trance、DnB、Dubstep、Synthwave 各有常见特征。", "风格特征不是不可改变的硬性规则。", "分析参考曲时要研究段落变化与声部关系，并发展原创内容。"],
      ["Style is shaped by rhythm, timbre, harmony, tempo, and structure.", "House, techno, trance, DnB, dubstep, and synthwave have common traits.", "Style traits are not unbreakable rules.", "Analyze section changes and part relationships while developing original material."],
      ["ジャンルはリズム、音色、和声、テンポ、構成によって形作られます。", "ハウス、テクノ、トランス、DnB、ダブステップ、シンセウェーブにはそれぞれの特徴があります。", "ジャンルの特徴は絶対に変えられない規則ではありません。", "参考曲の展開やパートの関係を分析しながら、独自の素材を作りましょう。"]
    ]),
    activity: {
      title: lessonText(["分析并制作一种电子音乐风格", "Analyze and Create an Electronic Style", "電子音楽のジャンルを分析して制作する"]),
      instructions: lessonList([
        ["选择一首你熟悉的电子音乐，记录速度、鼓组、Bass、主要音色和段落结构。", "Choose an electronic track you know and record its tempo, drums, bass, main sounds, and section structure.", "よく知っている電子音楽を選び、テンポ、ドラム、ベース、主要な音色、構成を記録します。"],
        ["制作八小节练习，借鉴其中两到三个风格特征。", "Create an eight-bar study using two or three stylistic traits from the reference.", "参考曲から2〜3個の特徴を取り入れた8小節の練習曲を作ります。"],
        ["加入自己的旋律或和声设计，避免直接复制参考曲的标志性素材。", "Add your own melody or harmony and avoid directly copying distinctive material from the reference.", "自分の旋律や和声を加え、参考曲の特徴的な素材をそのままコピーしないようにします。"]
      ]),
      reflection: lessonText(["你借鉴了哪些风格特征？哪些部分体现了自己的创作选择？", "Which stylistic traits did you borrow, and which parts reflect your own creative decisions?", "どのジャンルの特徴を参考にしましたか？どの部分に自分自身の創作上の選択が表れていますか？"])
    },
    quiz: [
      lessonQuestion(
        ["分析电子音乐风格时，哪种做法最全面？", "Which approach is most comprehensive when analyzing an electronic style?", "電子音楽のジャンルを分析する際、最も包括的な方法はどれですか？"],
        [["只看 BPM", "只听主旋律", "同时观察节奏、音色、和声与结构", "只看歌曲封面"], ["Look only at BPM", "Listen only to the lead melody", "Examine rhythm, timbre, harmony, and structure together", "Look only at the cover art"], ["BPMだけを見る", "主旋律だけを聴く", "リズム、音色、和声、構成を合わせて観察する", "ジャケットだけを見る"]],
        2,
        ["风格通常由多个音乐和制作元素共同形成，单一指标不足以判断。", "A style is usually shaped by multiple musical and production elements; one metric is insufficient.", "ジャンルは複数の音楽的・制作的要素で形作られるため、一つの指標だけでは不十分です。"]
      ),
      lessonQuestion(
        ["哪种描述较符合 House 的常见节奏特征？", "Which description matches a common rhythmic trait of house?", "ハウスによく見られるリズムの特徴はどれですか？"],
        [["稳定的四拍底鼓", "完全没有底鼓", "只使用自由节奏", "所有小节都必须改变拍号"], ["A steady four-on-the-floor kick", "No kick drum at all", "Only free rhythm", "A different time signature in every bar"], ["安定した4つ打ちのキック", "キックをまったく使わない", "自由なリズムだけを使う", "毎小節必ず拍子を変える"]],
        0,
        ["四拍底鼓是许多 House 作品的典型特征，但并非每首作品都完全相同。", "A four-on-the-floor kick is common in house, though not every track follows the same pattern.", "4つ打ちのキックはハウスによく見られますが、すべての曲が同じパターンとは限りません。"]
      ),
      lessonQuestion(
        ["Drum and Bass 常见的节奏特点是什么？", "What is a common rhythmic trait of drum and bass?", "ドラムンベースによく見られるリズムの特徴はどれですか？"],
        [["快速 Breakbeat", "只有慢速华尔兹", "完全没有打击乐", "只能使用四分音符"], ["Fast breakbeats", "Only slow waltz", "No percussion at all", "Quarter notes only"], ["速いブレイクビーツ", "遅いワルツだけ", "パーカッションをまったく使わない", "4分音符だけ"]],
        0,
        ["Drum and Bass 常以快速 Breakbeat 和活跃低音为重要特征。", "Drum and bass commonly features fast breakbeats and active low-end parts.", "ドラムンベースは速いブレイクビーツと動きのある低音が特徴です。"]
      ),
      lessonQuestion(
        ["使用参考曲学习风格时，哪种做法更合适？", "What is a better approach when using a reference track to study style?", "参考曲でジャンルを学ぶとき、適切な方法はどれですか？"],
        [["复制整段旋律和编曲", "只复制预设名称", "分析一般风格特征，并创作自己的音乐材料", "完全忽略参考曲的结构"], ["Copy the entire melody and arrangement", "Copy only preset names", "Analyze general stylistic traits and create original musical material", "Ignore the reference structure entirely"], ["旋律と編曲をすべてコピーする", "プリセット名だけをコピーする", "一般的なジャンルの特徴を分析し、独自の音楽素材を作る", "参考曲の構成を完全に無視する"]],
        2,
        ["参考曲适合用于分析与学习，原创作品仍应有自己的旋律、和声和节奏设计。", "References are useful for analysis and learning, while original work should develop its own melodic, harmonic, and rhythmic ideas.", "参考曲は分析と学習に役立ちますが、オリジナル作品には独自の旋律、和声、リズムが必要です。"]
      )
    ]
  },

// ============================================================
// Stage 4 — Vocal Tuning (Lessons 25–28)
// ============================================================

  {
    id: "vocaloid-song-arrangement",
    introduction: lessonText([
      "本课将音乐理论、配器和歌声合成结合起来，学习如何把一首 Vocaloid 歌曲从旋律草稿发展成完整编曲。重点不是堆叠大量音轨，而是让节奏、和声、音色与合成歌声共同服务于歌曲表达。",
      "This lesson brings music theory, instrumentation, and vocal synthesis together. You will learn how to develop a Vocaloid song from a melodic sketch into a complete arrangement. The goal is not to stack as many tracks as possible, but to make rhythm, harmony, timbre, and synthesized vocals serve the song.",
      "このレッスンでは、音楽理論、楽器編成、歌声合成を組み合わせ、メロディーのスケッチから完成したボカロ曲のアレンジへ発展させる方法を学びます。大切なのはトラック数を増やすことではなく、リズム、和声、音色、合成歌声を曲の表現に結びつけることです。"
    ]),
    sections: [
      lessonSection(
        "arrangement-foundation",
        [
          "先分析歌曲，再决定编曲",
          "Analyze the Song Before Arranging",
          "アレンジの前に楽曲を分析する"
        ],
        [
          [
            "开始编曲前，先确定歌曲的速度、拍号、调性、段落结构和情绪方向。标出主歌、副歌、间奏和结尾，观察旋律在哪些位置需要留白、强调或变化。这样的分析可以帮助你建立清晰的编曲计划。",
            "Before arranging, identify the tempo, meter, key, section structure, and emotional direction. Mark the verse, chorus, instrumental passages, and ending. Notice where the melody needs space, emphasis, or variation. This analysis gives the arrangement a clear plan.",
            "アレンジを始める前に、テンポ、拍子、調性、セクション構成、感情の方向性を確認します。Aメロ、サビ、間奏、エンディングを整理し、メロディーに余白や強調、変化が必要な場所を見つけましょう。分析によって明確なアレンジ計画を立てられます。"
          ],
          [
            "可以先用钢琴或简单和弦伴奏检查歌曲本身是否成立，再逐步加入鼓、贝斯、和弦乐器、装饰旋律和音效。每增加一个声部，都应能说明它承担什么功能，而不是只因为音色好听就加入。",
            "Start with piano or a simple chord accompaniment to check whether the song works on its own. Then gradually add drums, bass, harmonic instruments, melodic decorations, and effects. Every new part should have a clear role rather than being added only because its sound is attractive.",
            "まずピアノやシンプルなコード伴奏で、曲そのものが成立しているか確認します。その後、ドラム、ベース、和声楽器、装飾的なメロディー、効果音を少しずつ加えます。音色が気に入ったという理由だけでなく、それぞれのパートに役割を持たせましょう。"
          ]
        ],
        {
          title: [
            "从草稿建立编曲地图",
            "Build an Arrangement Map from a Sketch",
            "スケッチからアレンジマップを作る"
          ],
          lines: [
            ["主歌：减少层次，让主旋律清晰", "Verse: use fewer layers and keep the lead clear", "Aメロ：音数を抑え、主旋律を明確にする"],
            ["副歌：增加节奏能量和和声厚度", "Chorus: increase rhythmic energy and harmonic weight", "サビ：リズムの勢いと和声の厚みを増やす"],
            ["间奏：使用器乐动机回应主旋律", "Instrumental: use an instrumental motif to answer the lead", "間奏：楽器のモチーフで主旋律に応答する"],
            ["结尾：通过减层或延长和弦形成收束", "Ending: create closure by removing layers or extending a chord", "エンディング：音数を減らす、またはコードを伸ばして終結させる"]
          ]
        }
      ),
      lessonSection(
        "instrument-roles",
        [
          "节奏、低音与和声的分工",
          "Roles of Rhythm, Bass, and Harmony",
          "リズム・ベース・和声の役割"
        ],
        [
          [
            "鼓组通常负责建立律动和段落能量；贝斯连接节奏与和声，并帮助听众感受到根音运动；键盘、吉他或合成器和弦则提供和声背景。它们不必始终演奏相同的节奏，可以通过疏密变化形成层次。",
            "The drum kit establishes groove and sectional energy. Bass connects rhythm and harmony while reinforcing root movement. Keyboards, guitars, or synthesizer chords provide the harmonic background. These parts do not need to use identical rhythms; differences in density create layers.",
            "ドラムはグルーヴとセクションのエネルギーを作り、ベースはリズムと和声をつなぎながらルートの動きを支えます。キーボード、ギター、シンセサイザーのコードは和声の背景を作ります。各パートのリズムを変えることで、音の密度に段階を作れます。"
          ],
          [
            "编曲时要留意音域和频率重叠。例如，低音贝斯与低音合成器可能互相遮蔽；多个中频和弦声部也可能让人声变得不清楚。可以调整音区、节奏、音色和声部数量，而不必一开始就依赖复杂的效果器。",
            "Pay attention to register and frequency overlap. A bass guitar and a low synthesizer may mask each other, while several midrange chord parts can obscure the vocal. Adjust register, rhythm, timbre, and the number of parts before relying on complex effects.",
            "音域と周波数の重なりに注意しましょう。ベースと低音シンセが互いを覆い隠したり、中音域のコードパートが多すぎて歌声が聴き取りにくくなったりすることがあります。複雑なエフェクトに頼る前に、音域、リズム、音色、パート数を調整しましょう。"
          ]
        ],
        {
          title: [
            "基础声部安排示例",
            "Example of Basic Part Roles",
            "基本的なパート配置の例"
          ],
          lines: [
            ["鼓：稳定的底鼓与军鼓节奏", "Drums: a steady kick and snare pattern", "ドラム：安定したキックとスネアのパターン"],
            ["贝斯：围绕和弦根音设计节奏线", "Bass: build a rhythmic line around chord roots", "ベース：コードのルートを中心にリズムを作る"],
            ["和弦：用较长音符支撑和声", "Chords: support the harmony with longer notes", "コード：長めの音で和声を支える"],
            ["装饰：在主旋律空隙加入短句", "Decoration: add short phrases in gaps between vocal lines", "装飾：歌の隙間に短いフレーズを加える"]
          ]
        }
      ),
      lessonSection(
        "vocal-space-and-development",
        [
          "为合成歌声设计空间与变化",
          "Create Space and Development for the Synthesized Vocal",
          "合成歌声のための空間と展開"
        ],
        [
          [
            "Vocaloid 歌声通常是歌曲的注意力中心之一。编曲时应避免所有乐器持续占据相同的音域和节奏位置。可以在歌词密集处减少装饰，在句尾加入回应旋律，并在副歌通过和声或八度层次增强表现。",
            "A Vocaloid vocal is often one of the main focal points of a song. Avoid letting every instrument occupy the same register and rhythmic space continuously. Reduce decorations during dense lyrics, add answering phrases at line endings, and use harmonies or octave layers to strengthen the chorus.",
            "ボカロの歌声は、楽曲の中心となる要素の一つです。すべての楽器が同じ音域やリズムの位置を占め続けないようにしましょう。歌詞が密集する部分では装飾を減らし、フレーズの終わりに応答する旋律を入れ、サビではハモリやオクターブの重ね方で表現を強めます。"
          ],
          [
            "段落变化不一定意味着增加音轨。也可以通过鼓组开合、贝斯节奏变化、和弦转位、音色切换、静音间隙和自动化来制造发展。完成初版后，分别试听纯伴奏和人声加伴奏，检查每个声部是否清楚且互相支持。",
            "Section development does not always require more tracks. You can create movement through drum variations, bass rhythm changes, chord inversions, timbre changes, brief gaps, and automation. After the first arrangement, listen to the instrumental alone and then with the vocal to check whether every part is clear and supportive.",
            "セクションの展開には、必ずしもトラックを増やす必要はありません。ドラムの変化、ベースのリズム、コードの転回形、音色の切り替え、短い無音、オートメーションでも展開を作れます。初版ができたら、伴奏のみと歌声を加えた状態の両方を聴き、各パートが明確で互いを支えているか確認しましょう。"
          ]
        ],
        {
          title: [
            "副歌进入前的编曲变化",
            "Arrangement Changes Before a Chorus",
            "サビに入る前のアレンジ変化"
          ],
          lines: [
            ["主歌后半逐渐增加打击乐", "Gradually add percussion in the second half of the verse", "Aメロ後半でパーカッションを徐々に加える"],
            ["副歌前短暂减少伴奏", "Briefly reduce the accompaniment before the chorus", "サビ直前に伴奏を一時的に減らす"],
            ["副歌加入更完整的和弦与贝斯", "Introduce fuller chords and bass in the chorus", "サビでより厚いコードとベースを加える"],
            ["歌声停顿处加入简短器乐回应", "Add short instrumental responses during vocal pauses", "歌声が休む部分に短い楽器の応答を入れる"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      [
        "先分析歌曲结构和情绪，再决定每个声部的功能。",
        "Analyze the song's structure and emotion before assigning roles to parts.",
        "曲の構成と感情を分析してから各パートの役割を決める。"
      ],
      [
        "鼓、贝斯、和弦与装饰旋律应互相配合，而不是互相竞争。",
        "Drums, bass, chords, and decorative melodies should cooperate rather than compete.",
        "ドラム、ベース、コード、装飾的な旋律は競い合うのではなく協力させる。"
      ],
      [
        "注意音域、频率和节奏密度，为合成歌声保留空间。",
        "Manage register, frequency, and rhythmic density to leave room for the synthesized vocal.",
        "音域、周波数、リズムの密度を調整し、合成歌声のための空間を残す。"
      ],
      [
        "段落变化可以通过增减声部、节奏和音色实现，不必不断增加音轨。",
        "Section changes can come from part density, rhythm, and timbre without constantly adding tracks.",
        "パート数、リズム、音色の変化で展開を作れば、トラックを増やし続ける必要はない。"
      ]
    ]),
    activity: {
      title: lessonText([
        "为一段 Vocaloid 旋律制作编曲草案",
        "Create an Arrangement Sketch for a Vocaloid Melody",
        "ボカロのメロディーを使ってアレンジ案を作る"
      ]),
      instructions: lessonList([
        [
          "选择一段 8 至 16 小节的原创旋律，确定速度、拍号和基本和弦。",
          "Choose an original melody of 8 to 16 bars and decide its tempo, meter, and basic chords.",
          "8〜16小節のオリジナルメロディーを選び、テンポ、拍子、基本コードを決める。"
        ],
        [
          "规划主歌或第一段的鼓、贝斯与和弦声部，先保持简洁。",
          "Plan drums, bass, and chord parts for the verse or opening section, keeping them simple.",
          "Aメロまたは冒頭部分のドラム、ベース、コードを計画し、まずはシンプルにする。"
        ],
        [
          "设计副歌的层次变化，并为歌声密集的部分留出空间。",
          "Design a change in layers for the chorus and leave room where the vocal is dense.",
          "サビの音の重なり方を変え、歌声が密集する部分に空間を残す。"
        ],
        [
          "试听纯伴奏和加入合成歌声后的版本，记录需要调整的声部。",
          "Listen to the instrumental alone and with the synthesized vocal, then note which parts need adjustment.",
          "伴奏のみと合成歌声を加えた状態を聴き、調整が必要なパートを記録する。"
        ]
      ]),
      reflection: lessonText([
        "哪些声部真正帮助歌曲表达？如果移除某个声部，歌曲会失去什么？",
        "Which parts genuinely support the song's expression? What would the song lose if one part were removed?",
        "どのパートが曲の表現に本当に役立っていますか。あるパートを取り除くと、曲から何が失われますか。"
      ])
    },
    quiz: [
      lessonQuestion(
        [
          "开始编曲前，最值得先做什么？",
          "What is most useful to do before arranging?",
          "アレンジを始める前に、まず何をするのが最も有効ですか？"
        ],
        [
          ["立即加入所有喜欢的音色", "Immediately add every favorite sound", "好きな音色をすべてすぐに加える"],
          ["分析歌曲结构、速度、调性和情绪", "Analyze the song's structure, tempo, key, and emotion", "曲の構成、テンポ、調性、感情を分析する"],
          ["先完成母带处理", "Master the track first", "最初にマスタリングを完成させる"],
          ["把所有声部设置为相同音量", "Set every part to the same volume", "すべてのパートを同じ音量にする"]
        ],
        1,
        [
          "先理解歌曲的结构和表达目标，才能合理安排声部和段落变化。",
          "Understanding the song's structure and expressive goal helps you assign parts and develop sections effectively.",
          "曲の構成と表現の目的を理解することで、各パートとセクションの展開を適切に計画できます。"
        ]
      ),
      lessonQuestion(
        [
          "贝斯在常见流行编曲中的重要作用是什么？",
          "What is an important role of bass in a typical pop arrangement?",
          "一般的なポップスのアレンジにおけるベースの重要な役割は何ですか？"
        ],
        [
          ["取代所有和弦", "Replace every chord", "すべてのコードを置き換える"],
          ["只负责播放高频旋律", "Play only high-frequency melodies", "高音域のメロディーだけを演奏する"],
          ["连接节奏与和声，并支撑低音运动", "Connect rhythm and harmony while supporting the low end", "リズムと和声をつなぎ、低音の動きを支える"],
          ["决定歌曲的采样率", "Determine the song's sample rate", "曲のサンプルレートを決める"]
        ],
        2,
        [
          "贝斯既与鼓组形成节奏配合，也通过根音和经过音支撑和声。",
          "Bass works rhythmically with the drums and supports harmony through roots and passing tones.",
          "ベースはドラムとリズム面で連携し、ルート音や経過音によって和声を支えます。"
        ]
      ),
      lessonQuestion(
        [
          "为什么编曲时要为合成歌声保留空间？",
          "Why should an arrangement leave space for a synthesized vocal?",
          "なぜアレンジでは合成歌声のための空間を残す必要がありますか？"
        ],
        [
          ["避免乐器遮蔽歌词和旋律的重要信息", "To prevent instruments from masking important lyrics and melodic information", "楽器が歌詞やメロディーの重要な情報を覆い隠さないようにするため"],
          ["让所有乐器只能演奏低音", "So every instrument can only play low notes", "すべての楽器を低音だけにするため"],
          ["让歌曲不再需要和弦", "So the song no longer needs chords", "曲にコードが不要になるため"],
          ["自动提高音频位深", "To automatically increase audio bit depth", "音声のビット深度を自動的に上げるため"]
        ],
        0,
        [
          "人声的清晰度依赖音域、频率和节奏空间，适当留白能让歌词与旋律更容易被听见。",
          "Vocal clarity depends on register, frequency, and rhythmic space. Appropriate gaps help listeners hear the lyrics and melody.",
          "歌声の明瞭さは音域、周波数、リズムの空間に左右されます。適切な余白があると歌詞とメロディーを聴き取りやすくなります。"
        ]
      ),
      lessonQuestion(
        [
          "怎样更有效地制造副歌与主歌之间的对比？",
          "How can you create a more effective contrast between a verse and a chorus?",
          "Aメロとサビの対比を効果的に作るには、どうすればよいですか？"
        ],
        [
          ["让两个段落的所有声部完全相同", "Make every part exactly the same in both sections", "両方のセクションですべてのパートを完全に同じにする"],
          ["只提高整个工程的采样率", "Only increase the project's sample rate", "プロジェクトのサンプルレートだけを上げる"],
          ["让副歌删除全部节奏声部", "Remove every rhythmic part from the chorus", "サビからリズムパートをすべて削除する"],
          ["改变层次、节奏密度、音色或和声厚度", "Change layering, rhythmic density, timbre, or harmonic weight", "音の重なり、リズムの密度、音色、和声の厚みを変える"]
        ],
        3,
        [
          "段落对比可以来自多个编曲维度的变化，不需要只依靠增加音量。",
          "Section contrast can come from changes in several arrangement dimensions; it does not rely only on louder volume.",
          "セクションの対比は複数のアレンジ要素の変化から生まれ、単に音量を上げるだけではありません。"
        ]
      )
    ]
  },
  {
    id: "vocal-synthesis-workflow",
    introduction: lessonText([
      "歌声合成通过音符、歌词、发音信息和声音参数生成演唱。理解从输入旋律到渲染音频的流程，能帮助你更有条理地制作 Vocaloid 或其他虚拟歌手作品。",
      "Vocal synthesis turns notes, lyrics, pronunciation data, and expressive parameters into a sung performance. Understanding the workflow helps you work systematically in VOCALOID and other singing-synthesis tools.",
      "歌声合成は、音符・歌詞・発音情報・表現パラメータから歌声を生成します。入力から音声の書き出しまでの流れを理解すると、VOCALOID などの制作を整理して進められます。"
    ]),
    sections: [
      lessonSection(
        "synthesis-overview",
        ["歌声合成的基本原理", "How Singing Synthesis Works", "歌声合成の基本"],
        [
          [
            "歌声合成系统通常需要音高、音符时长、歌词或音素、速度以及表达参数。引擎根据歌声库和这些控制信息生成声音。不同软件的内部技术不同，但核心目标都是把符号化的演唱指令转换成可听见的歌声。",
            "A singing synthesizer uses pitch, note duration, lyrics or phonemes, tempo, and expressive controls. The engine combines these instructions with a voice database to generate audio. Implementations differ, but the goal is to turn symbolic performance data into an audible voice.",
            "歌声合成ソフトは、音高・ノートの長さ・歌詞または音素・テンポ・表現パラメータを使います。エンジンは歌声データベースと制御情報を組み合わせて音声を生成します。実装は異なっても、演奏情報を歌声に変換する点は共通です。"
          ],
          [
            "歌声库并不是一个可以随意替换的普通音色。它可能包含录制或训练得到的发音素材、语言信息和音色特征。相同的 MIDI 音符在不同歌声库、语言和引擎中，听起来可能有明显差异。",
            "A voice database is more than an interchangeable instrument preset. It may contain recorded or trained vocal material, pronunciation information, and timbral characteristics. The same MIDI notes can sound very different across voice databases, languages, and engines.",
            "歌声データベースは、単純に交換できる楽器プリセットではありません。録音・学習された発声素材、発音情報、声質の特徴などを含む場合があります。同じ MIDI ノートでも、歌声データベース・言語・エンジンによって結果は大きく変わります。"
          ]
        ],
        {
          title: ["输入到输出的流程", "From Input to Output", "入力から出力まで"],
          lines: [
            ["旋律与歌词 → 发音处理 → 表情编辑 → 合成渲染 → 音频检查", "Melody and lyrics → pronunciation processing → expression editing → synthesis rendering → audio review", "メロディーと歌詞 → 発音処理 → 表情編集 → 音声合成 → 音声確認"],
            ["先确认歌声库支持的语言，再检查歌词和音符是否对应。", "First check the voice database's supported language, then verify that lyrics align with notes.", "まず歌声データベースの対応言語を確認し、歌詞とノートの対応を確かめます。"]
          ]
        }
      ),
      lessonSection(
        "software-workflow",
        ["软件工作流与工程管理", "Software Workflow and Project Management", "ソフトの作業手順とプロジェクト管理"],
        [
          [
            "开始制作前，先设定工程速度、拍号、调性参考和歌曲结构。导入伴奏或参考音频时，确认采样起点与速度一致。工程设置错误会让后续对齐、编辑和导出变得困难。",
            "Before editing, set the project tempo, time signature, tonal reference, and song structure. When importing an instrumental or reference track, verify its start position and tempo. Incorrect project settings make later alignment and export harder.",
            "編集前にテンポ・拍子・調性の目安・曲構成を設定します。伴奏や参考音源を読み込む場合は、開始位置とテンポを確認します。設定が間違っていると、その後の位置合わせや書き出しが難しくなります。"
          ],
          [
            "建议按段落或声部组织轨道，并为工程建立清晰的版本名称。重要修改前保存新版本，导出试听文件后记录问题。不要只依赖软件的自动保存或单一工程文件。",
            "Organize tracks by song section or vocal part, and use clear version names. Save a new version before major edits, then note issues after exporting a review file. Do not rely only on autosave or a single project file.",
            "曲のセクションや声部ごとにトラックを整理し、分かりやすい名前でバージョン管理します。大きな編集の前に別名保存し、試聴用ファイルを書き出したら問題点を記録します。自動保存や一つのプロジェクトファイルだけに頼らないようにしましょう。"
          ]
        ],
        {
          title: ["一个简单的工程结构", "A Simple Project Layout", "シンプルなプロジェクト構成"],
          lines: [
            ["主唱轨道：主旋律与歌词；和声轨道：副旋律；伴奏轨道：节奏与和弦；参考轨道：原曲或节拍参考。", "Lead vocal: main melody and lyrics; harmony: backing lines; instrumental: rhythm and chords; reference: guide audio or click.", "リードボーカル：主旋律と歌詞、ハーモニー：副旋律、伴奏：リズムとコード、参照：ガイド音源やクリック。"],
            ["文件名示例：song-demo-v03；导出名示例：song-vocal-review-01.wav。", "Example project name: song-demo-v03; export name: song-vocal-review-01.wav.", "プロジェクト名の例：song-demo-v03、書き出し名の例：song-vocal-review-01.wav。"]
          ]
        }
      ),
      lessonSection(
        "rendering-and-review",
        ["合成、试听与迭代", "Rendering, Listening, and Iteration", "合成・試聴・修正"],
        [
          [
            "渲染是把工程中的演唱数据转换为音频。实时播放与离线渲染可能采用不同的处理方式，因此最终判断应以实际导出的音频为准。",
            "Rendering converts the performance data in a project into audio. Real-time playback and offline rendering may use different processing, so judge the result using the exported audio.",
            "レンダリングは、プロジェクト内の歌唱データを音声に変換する処理です。リアルタイム再生とオフライン書き出しでは処理が異なる場合があるため、最終確認は書き出した音声で行います。"
          ],
          [
            "试听时分开检查节奏、音准、发音、音量和情感。一次只处理一类主要问题，避免同时改变太多参数而无法判断改动效果。",
            "Review timing, pitch, pronunciation, level, and expression separately. Focus on one main type of issue at a time so you can identify the effect of each change.",
            "試聴では、リズム・音程・発音・音量・表現を分けて確認します。一度に多くのパラメータを変更せず、主な問題を一種類ずつ修正すると効果を判断しやすくなります。"
          ]
        ],
        {
          title: ["迭代检查清单", "Iteration Checklist", "修正チェックリスト"],
          lines: [
            ["第一遍：确认旋律和歌词；第二遍：检查发音与节奏；第三遍：调整音高和表现；最后：检查导出音频。", "Pass 1: verify melody and lyrics; pass 2: check pronunciation and timing; pass 3: refine pitch and expression; final pass: review the export.", "1回目：メロディーと歌詞、2回目：発音とリズム、3回目：ピッチと表現、最後：書き出し音声を確認します。"],
            ["如果试听发现某个音节不自然，先定位音节和时间位置，再决定修改歌词、音素还是参数。", "If a syllable sounds unnatural, locate the syllable and its timing before deciding whether to edit the lyric, phonemes, or parameters.", "不自然な音節を見つけたら、まず音節と時間位置を特定し、歌詞・音素・パラメータのどれを修正するか判断します。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["歌声合成由音符、歌词或音素、歌声库和表达控制共同决定。", "先确认歌声库的语言支持与工程设置。", "实时播放不一定等同于最终渲染结果。", "分阶段试听并保存版本，能让修改更可控。"],
      ["Singing synthesis combines notes, lyrics or phonemes, a voice database, and expressive controls.", "Check language support and project settings first.", "Real-time playback may differ from the final render.", "Review in stages and save versions to keep edits manageable."],
      ["歌声合成は、ノート・歌詞または音素・歌声データベース・表現制御によって決まります。", "最初に対応言語とプロジェクト設定を確認します。", "リアルタイム再生と最終レンダリングは異なる場合があります。", "段階的に試聴し、バージョンを保存すると修正を管理しやすくなります。"]
    ]),
    activity: {
      title: lessonText(["建立一个歌声合成练习工程", "Create a Singing-Synthesis Practice Project", "歌声合成の練習プロジェクトを作る"]),
      instructions: lessonList([
        ["建立一个新工程，设置速度和拍号。", "导入或录入一段 4 小节的简单旋律。", "为旋律输入歌词，选择合适的歌声库并渲染试听。"],
        ["Create a new project and set its tempo and time signature.", "Import or enter a simple four-bar melody.", "Add lyrics, select a suitable voice database, and render a preview."],
        ["新しいプロジェクトを作り、テンポと拍子を設定します。", "4 小節の簡単なメロディーを入力または読み込みます。", "歌詞を入力し、適切な歌声データベースを選んで試聴用にレンダリングします。"]
      ]),
      reflection: lessonText([
        "哪些问题来自旋律输入，哪些问题来自发音或歌声库？你会如何安排下一轮修改？",
        "Which issues came from note entry, and which came from pronunciation or the voice database? How would you plan the next revision?",
        "どの問題がノート入力に由来し、どの問題が発音や歌声データベースに由来しましたか。次の修正をどのように進めますか。"
      ])
    },
    quiz: [
      lessonQuestion(
        ["歌声合成系统通常需要哪些信息？", "Which information does a singing synthesizer typically use?", "歌声合成ソフトが通常使用する情報はどれですか？"],
        [
          ["只有音量", "音符、歌词或音素及表达信息", "只有音频文件名", "只有乐器名称"],
          ["Volume only", "Notes, lyrics or phonemes, and expressive information", "Audio filename only", "Instrument name only"],
          ["音量のみ", "ノート・歌詞または音素・表現情報", "音声ファイル名のみ", "楽器名のみ"]
        ],
        1,
        ["这些信息共同描述演唱内容和表现方式。", "These inputs jointly describe the vocal performance and its expression.", "これらの情報を組み合わせて、歌唱内容と表現を指定します。"]
      ),
      lessonQuestion(
        ["为什么要检查歌声库的语言支持？", "Why should you check a voice database's language support?", "歌声データベースの対応言語を確認する理由は何ですか？"],
        [
          ["语言会影响发音生成和可用素材", "语言只影响工程颜色", "语言决定 BPM", "语言会自动修正所有音准"],
          ["Language affects pronunciation generation and available material", "Language only changes project colors", "Language determines BPM", "Language automatically fixes all pitch"],
          ["言語は発音生成や利用できる素材に影響する", "言語はプロジェクトの色だけを変える", "言語が BPM を決める", "言語がすべての音程を自動修正する"]
        ],
        0,
        ["不同歌声库的语言能力和发音素材可能不同。", "Voice databases can differ in language support and pronunciation material.", "歌声データベースによって対応言語や発音素材が異なるためです。"]
      ),
      lessonQuestion(
        ["最终音质和表现应以什么为准？", "What should be used for the final quality check?", "最終的な音質と表現は何を基準に確認しますか？"],
        [
          ["工程文件名", "软件启动画面", "实际导出的音频", "轨道数量"],
          ["Project filename", "Software splash screen", "The actual exported audio", "Number of tracks"],
          ["プロジェクトのファイル名", "ソフトの起動画面", "実際に書き出した音声", "トラック数"]
        ],
        2,
        ["导出音频才是实际交付或进入混音流程的声音。", "The export is the audio that will actually be delivered or mixed.", "実際に納品したりミックスしたりする音声が書き出し結果だからです。"]
      ),
      lessonQuestion(
        ["为什么建议分阶段试听？", "Why is staged listening recommended?", "段階的な試聴を勧める理由は何ですか？"],
        [
          ["可以避免保存工程", "能定位问题并判断每次修改的效果", "可以让所有音符变成相同音高", "能自动增加音量"],
          ["It avoids saving projects", "It helps locate issues and evaluate each change", "It makes every note the same pitch", "It automatically increases volume"],
          ["プロジェクトを保存しなくてよくなる", "問題を特定し、修正ごとの効果を判断できる", "すべてのノートが同じ音高になる", "音量が自動的に上がる"]
        ],
        1,
        ["一次集中检查一类问题，更容易理解修改带来的变化。", "Focusing on one issue at a time makes the effect of each edit easier to understand.", "一度に一種類の問題に集中すると、修正の効果を把握しやすくなります。"]
      )
    ]
  },

  {
    id: "note-entry-and-pitch-editing",
    introduction: lessonText([
      "音符输入决定歌声何时开始、持续多久以及唱什么音高。准确的音符编辑是调声的基础，但钢琴卷帘中的音符位置并不能独自决定自然的演唱效果。",
      "Note entry determines when a singer starts, how long a note lasts, and which pitch is sung. Accurate note editing is the foundation of tuning, although piano-roll positions alone cannot guarantee a natural performance.",
      "ノート入力によって、歌い始める時刻・長さ・音高が決まります。正確なノート編集は調声の基礎ですが、ピアノロール上の位置だけで自然な歌唱になるわけではありません。"
    ]),
    sections: [
      lessonSection(
        "piano-roll-notes",
        ["钢琴卷帘与音符输入", "Piano Roll and Note Entry", "ピアノロールとノート入力"],
        [
          [
            "钢琴卷帘通常以横轴表示时间、纵轴表示音高。音符块的左边缘决定起音位置，右边缘决定时长，上下位置决定音高。网格吸附能帮助对齐节拍，但过度依赖吸附可能让演唱显得机械。",
            "A piano roll usually shows time horizontally and pitch vertically. The left edge sets the onset, the right edge sets duration, and vertical position sets pitch. Grid snapping helps align notes, but excessive snapping can make a performance sound mechanical.",
            "ピアノロールでは通常、横軸が時間、縦軸が音高です。ノートの左端が開始位置、右端が長さ、上下の位置が音高を示します。グリッド吸着は拍に合わせるのに便利ですが、使いすぎると機械的に聞こえることがあります。"
          ],
          [
            "输入旋律时，先确认拍号和速度，再按节奏放置音符。连音、切分音和弱起可能跨越常规拍点，因此需要结合节奏听感检查，而不是只看网格。",
            "When entering a melody, confirm the meter and tempo before placing notes. Ties, syncopation, and pickups may cross regular beat positions, so check the musical feel rather than relying only on the grid.",
            "メロディーを入力するときは、拍子とテンポを確認してからノートを配置します。タイ・シンコペーション・弱起は通常の拍位置をまたぐことがあるため、グリッドだけでなく音楽的な流れも確認します。"
          ]
        ],
        {
          title: ["四分音符与八分音符", "Quarter Notes and Eighth Notes", "四分音符と八分音符"],
          lines: [
            ["在 4/4 拍中，四分音符通常占一拍；两个八分音符通常合计一拍。", "In 4/4, a quarter note normally takes one beat; two eighth notes normally share one beat.", "4/4 拍子では、四分音符は通常 1 拍、八分音符 2 つで通常 1 拍です。"],
            ["先录入节奏骨架，再补充装饰音和细节。", "Enter the rhythmic outline first, then add ornaments and details.", "まずリズムの骨格を入力し、その後に装飾音や細部を加えます。"]
          ]
        }
      ),
      lessonSection(
        "pitch-and-register",
        ["音高、音域与移调", "Pitch, Register, and Transposition", "音高・音域・移調"],
        [
          [
            "音高以音名和八度表示，例如 C4、A4。不同软件对中央 C 的编号方式可能不同，导入 MIDI 后应通过实际音高或软件说明确认，不要只凭数字标签判断。",
            "Pitch is described using note names and octaves, such as C4 or A4. Software may use different octave-numbering conventions for middle C, so verify the actual pitch or documentation when importing MIDI.",
            "音高は C4 や A4 のように音名とオクターブで表します。中央 C の番号付けはソフトによって異なる場合があるため、MIDI 読み込み時は数字だけで判断せず、実際の音高や説明を確認します。"
          ],
          [
            "移调会把一组音符整体升高或降低相同的音程，但不改变它们之间的旋律关系。移调后仍需检查歌声库的舒适音域，以及高低音区的音色变化。",
            "Transposition moves a group of notes up or down by the same interval while preserving their melodic relationships. After transposing, check the voice database's comfortable range and how its timbre changes across registers.",
            "移調は音符全体を同じ音程だけ上下させ、音符同士の関係を保ちます。移調後は、歌声データベースの適切な音域と、高音域・低音域での声質の変化を確認します。"
          ]
        ],
        {
          title: ["简单的移调示例", "A Simple Transposition Example", "移調の簡単な例"],
          lines: [
            ["C–D–E–G 整体上移一个全音，变成 D–E–F♯–A。", "Moving C–D–E–G up by a whole tone gives D–E–F♯–A.", "C–D–E–G を全音上げると D–E–F♯–A になります。"],
            ["旋律音程关系保持不变，但实际音域发生变化。", "The interval relationships remain the same, but the register changes.", "音程関係は保たれますが、実際の音域は変わります。"]
          ]
        }
      ),
      lessonSection(
        "note-transitions",
        ["音符衔接与演唱连贯性", "Note Transitions and Vocal Continuity", "ノートのつながりと歌唱の連続性"],
        [
          [
            "两个相邻音符之间的间隔会影响听感。音符之间留出空隙，可能形成清晰的断音；音符紧密相接，则可能产生连贯的演唱。但具体发音还受到辅音、元音和引擎处理方式影响。",
            "The gap between adjacent notes affects articulation. A gap can create a clear separation, while closely connected notes may sound more continuous. Actual pronunciation also depends on consonants, vowels, and the synthesis engine.",
            "隣接するノートの間隔は発音に影響します。間隔を空けると明確に区切られ、近づけると連続して聞こえる場合があります。ただし実際の発音は、子音・母音・合成エンジンの処理にも左右されます。"
          ],
          [
            "长音、连音和跨小节延续需要特别检查。不要为了让音符块看起来整齐，就把歌词音节切分得不符合自然语言的发音。",
            "Sustained notes, ties, and notes extending across bars need special attention. Do not split lyric syllables unnaturally just to make the note blocks look tidy.",
            "長音・タイ・小節をまたぐ音符は特に確認が必要です。ノートを整然と並べるためだけに、自然な言語の音節を不適切に分割しないようにします。"
          ]
        ],
        {
          title: ["编辑前后检查", "Before-and-After Review", "編集前後の確認"],
          lines: [
            ["检查音符起点、时长、音高，再听音符之间的连接是否自然。", "Check onset, duration, and pitch, then listen for natural transitions between notes.", "開始位置・長さ・音高を確認し、ノート間のつながりが自然か試聴します。"],
            ["如果节奏正确但听起来不自然，问题可能在歌词切分或发音衔接。", "If the timing is correct but the result sounds unnatural, the issue may be lyric segmentation or pronunciation transitions.", "リズムが正しくても不自然なら、歌詞の分割や発音のつながりに問題があるかもしれません。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["钢琴卷帘的横轴是时间，纵轴是音高。", "先确认速度、拍号和音域，再输入旋律。", "移调保留音程关系，但会改变实际音域。", "音符间隔与歌词发音共同影响演唱连贯性。"],
      ["The piano roll usually places time horizontally and pitch vertically.", "Confirm tempo, meter, and vocal range before entering notes.", "Transposition preserves intervals but changes the actual register.", "Note spacing and lyric pronunciation jointly affect continuity."],
      ["ピアノロールでは通常、横軸が時間、縦軸が音高です。", "テンポ・拍子・音域を確認してから入力します。", "移調は音程関係を保ちますが、実際の音域を変えます。", "ノート間隔と歌詞の発音が歌唱の連続性に影響します。"]
    ]),
    activity: {
      title: lessonText(["输入并移调一段旋律", "Enter and Transpose a Melody", "メロディーを入力して移調する"]),
      instructions: lessonList([
        ["在钢琴卷帘中输入 C–D–E–G 四个音。", "把整段旋律上移一个全音。", "试听两个版本，比较音域和歌声质感。"],
        ["Enter four notes: C–D–E–G in the piano roll.", "Transpose the entire phrase up by a whole tone.", "Listen to both versions and compare register and vocal timbre."],
        ["ピアノロールに C–D–E–G の 4 音を入力します。", "フレーズ全体を全音上に移調します。", "2 つのバージョンを聴き、音域と声質を比較します。"]
      ]),
      reflection: lessonText([
        "移调后是否更适合歌声库的音域？哪些音符衔接需要进一步调整？",
        "Does the transposed phrase better fit the voice database's range? Which note transitions need further adjustment?",
        "移調後のフレーズは歌声データベースの音域に合っていますか。さらに調整が必要なノートのつながりはどこですか。"
      ])
    },
    quiz: [
      lessonQuestion(
        ["钢琴卷帘中，音符块的纵向位置通常表示什么？", "What does the vertical position of a piano-roll note usually represent?", "ピアノロールのノートの縦位置は通常何を表しますか？"],
        [
          ["音高", "音量", "声像", "音频格式"],
          ["Pitch", "Volume", "Stereo position", "Audio format"],
          ["音高", "音量", "定位", "音声形式"]
        ],
        0,
        ["纵向位置对应音高，横向位置对应时间。", "Vertical position represents pitch, while horizontal position represents time.", "縦位置は音高、横位置は時間を表します。"]
      ),
      lessonQuestion(
        ["移调一个旋律通常会怎样？", "What does transposing a melody normally do?", "メロディーを移調すると通常どうなりますか？"],
        [
          ["改变所有音符之间的音程关系", "整体移动音高并保留音程关系", "自动改变拍号", "删除歌词"],
          ["Change every interval relationship", "Shift pitches while preserving interval relationships", "Automatically change the meter", "Delete the lyrics"],
          ["すべての音程関係を変える", "音程関係を保ったまま音高全体を移動する", "拍子を自動変更する", "歌詞を削除する"]
        ],
        1,
        ["整体移调会改变绝对音高，但保留旋律内部的音程结构。", "Transposition changes absolute pitches while preserving the melody's internal intervals.", "移調では絶対音高が変わりますが、メロディー内部の音程構造は保たれます。"]
      ),
      lessonQuestion(
        ["导入 MIDI 后，为什么不能只依赖八度数字标签？", "Why should you not rely only on octave-number labels after importing MIDI?", "MIDI 読み込み後、オクターブ番号だけに頼れないのはなぜですか？"],
        [
          ["不同软件的八度编号约定可能不同", "MIDI 不包含音高", "八度数字表示音量", "所有软件都会自动移调"],
          ["Octave-numbering conventions can differ between software", "MIDI contains no pitch", "Octave numbers represent volume", "All software automatically transposes"],
          ["ソフトによってオクターブ番号の規則が異なる場合がある", "MIDI には音高情報がない", "オクターブ番号は音量を表す", "すべてのソフトが自動で移調する"]
        ],
        0,
        ["中央 C 的编号在不同软件中可能存在差异，应核对实际音高。", "Middle C may be numbered differently across applications, so verify the actual pitch.", "中央 C の番号はソフトによって異なる場合があるため、実際の音高を確認します。"]
      ),
      lessonQuestion(
        ["为什么不能只把音符块排列整齐作为编辑目标？", "Why is arranging note blocks neatly not enough as an editing goal?", "ノートを整然と並べるだけでは不十分なのはなぜですか？"],
        [
          ["音符不需要节奏", "自然发音还取决于歌词切分和音素衔接", "音高不重要", "所有音符必须等长"],
          ["Notes do not need rhythm", "Natural pronunciation also depends on lyric segmentation and phoneme transitions", "Pitch is irrelevant", "All notes must have equal duration"],
          ["ノートにリズムは必要ない", "自然な発音には歌詞の分割や音素のつながりも関係する", "音高は重要ではない", "すべてのノートを同じ長さにする必要がある"]
        ],
        1,
        ["视觉上整齐不代表发音自然，必须结合语言和听感检查。", "Visual neatness does not guarantee natural pronunciation; check language and listening results.", "見た目が整っていても自然な発音とは限らず、言語と聴感の両方を確認する必要があります。"]
      )
    ]
  },

  {
    id: "phonemes-and-pronunciation",
    introduction: lessonText([
      "歌词文字并不总是直接对应合成器实际处理的发音单位。音素是区分语音的最小声音单位，理解音素和发音时序，能帮助你修复吞字、错读和不自然的音节连接。",
      "Written lyrics do not always map directly to the pronunciation units processed by a synthesizer. Phonemes are the smallest sound units that distinguish speech, and understanding them helps you fix dropped syllables, mispronunciations, and awkward transitions.",
      "歌詞の文字が、合成ソフトで処理される発音単位と常に一対一で対応するとは限りません。音素は言語音を区別する最小の音の単位であり、理解すると発音抜け・誤読・不自然な音節のつながりを修正しやすくなります。"
    ]),
    sections: [
      lessonSection(
        "phoneme-and-grapheme",
        ["音素与文字字符", "Phonemes and Graphemes", "音素と書記素"],
        [
          [
            "文字字符（grapheme）属于书写系统，音素（phoneme）属于语音系统。一个字母可能对应多个音素，一个音素也可能由多个字母表示。不同语言的拼写和发音关系差异很大。",
            "A grapheme belongs to a writing system, while a phoneme belongs to a sound system. One letter may correspond to multiple phonemes, and one phoneme may be represented by multiple letters. Spelling-to-sound relationships vary widely across languages.",
            "書記素（grapheme）は文字体系の単位、音素（phoneme）は音声体系の単位です。1 文字が複数の音素に関係することも、複数の文字で 1 つの音素を表すこともあります。綴りと発音の関係は言語によって大きく異なります。"
          ],
          [
            "例如，英语的字母组合 sh 通常表示一个音素 /ʃ/；日语假名通常以拍为基础表示音節结构；中文拼音则把声母、韵母和声调等信息结合起来。实际合成时，软件可能使用自己的音素符号或输入规则。",
            "For example, the English letter combination sh commonly represents the phoneme /ʃ/. Japanese kana generally represent mora-based syllabic units, while Mandarin Pinyin combines initials, finals, and tone information. A synthesizer may use its own phoneme symbols or input rules.",
            "例えば、英語の sh は通常 1 つの音素 /ʃ/ を表します。日本語の仮名はモーラを基礎とする音節構造を表し、中国語の拼音は声母・韻母・声調などを組み合わせます。合成ソフトは独自の音素記号や入力規則を使う場合があります。"
          ]
        ],
        {
          title: ["文字到发音的差异", "From Spelling to Pronunciation", "綴りから発音へ"],
          lines: [
            ["英语：ship 中的 sh 通常对应 /ʃ/，不是把 s 和 h 分别读出来。", "English: sh in ship usually represents /ʃ/, rather than separate s and h sounds.", "英語：ship の sh は通常 /ʃ/ を表し、s と h を別々に発音するわけではありません。"],
            ["同一拼写在不同语言或语境中可能对应不同发音。", "The same spelling can represent different pronunciations across languages or contexts.", "同じ綴りでも、言語や文脈によって発音が異なる場合があります。"]
          ]
        }
      ),
      lessonSection(
        "phoneme-timing",
        ["音素时序与音节边界", "Phoneme Timing and Syllable Boundaries", "音素のタイミングと音節境界"],
        [
          [
            "歌声合成不仅需要知道唱什么，还需要知道辅音何时开始、元音何时稳定，以及音素如何连接。辅音通常需要一定的起始时间，而元音往往承担音高和持续时值的主要部分。",
            "Singing synthesis needs to know not only what is sung, but also when consonants begin, when vowels stabilize, and how phonemes connect. Consonants often need an onset interval, while vowels commonly carry much of the sustained pitch and duration.",
            "歌声合成では何を歌うかだけでなく、子音がいつ始まり、母音がいつ安定し、音素がどうつながるかも重要です。子音には立ち上がりの時間が必要なことが多く、母音が音高と持続時間の大部分を担います。"
          ],
          [
            "如果辅音被放得太晚，听起来可能像吞字；如果辅音占用过长时间，元音可能被压缩，导致音节不清楚。调整时应结合波形、音素标记和实际试听，而不是使用固定的时间数值套用所有歌曲。",
            "If a consonant starts too late, it may sound as though the syllable is swallowed. If it occupies too much time, the vowel may become compressed. Use waveform views, phoneme labels, and listening together rather than applying one fixed timing value to every song.",
            "子音の開始が遅すぎると、音節が欠けたように聞こえることがあります。子音が長すぎると母音が圧縮され、音節が不明瞭になる場合があります。固定の時間値をすべての曲に適用せず、波形・音素表示・試聴を組み合わせて調整します。"
          ]
        ],
        {
          title: ["发音时序示意", "Pronunciation Timing Sketch", "発音タイミングの例"],
          lines: [
            ["一个简单的 CV 音节可以理解为：辅音起始 → 元音稳定与延长。", "A simple CV syllable can be understood as: consonant onset → stable and sustained vowel.", "単純な CV 音節は、子音の開始 → 母音の安定と持続、と考えられます。"],
            ["实际时序会受到语言、音素、速度和引擎影响。", "Actual timing depends on language, phonemes, tempo, and the synthesis engine.", "実際のタイミングは、言語・音素・テンポ・合成エンジンによって変わります。"]
          ]
        }
      ),
      lessonSection(
        "phoneme-editing",
        ["检查与修正发音", "Checking and Correcting Pronunciation", "発音の確認と修正"],
        [
          [
            "先听完整句子，找出不自然的音节，再单独循环播放附近片段。确认问题属于拼写、语言设置、音素识别、音素时长还是音符边界。定位原因后再修改，避免盲目替换音素。",
            "Listen to the full phrase first, identify the unnatural syllable, and loop the surrounding section. Determine whether the issue comes from spelling, language settings, phoneme recognition, phoneme duration, or note boundaries before editing.",
            "まずフレーズ全体を聴いて不自然な音節を見つけ、その周辺をループ再生します。問題が綴り・言語設定・音素認識・音素の長さ・ノート境界のどれに由来するか確認してから修正します。"
          ],
          [
            "音素符号并非所有软件通用。某个软件中的符号、别名或输入方式，不一定能直接复制到另一个引擎。修改前应查看当前歌声库和软件版本的发音说明。",
            "Phoneme symbols are not universal across all applications. A symbol, alias, or input method in one tool may not transfer directly to another engine. Check the pronunciation documentation for the current voice database and software version.",
            "音素記号はすべてのソフトで共通ではありません。あるソフトの記号・別名・入力方法を、別のエンジンにそのまま適用できるとは限りません。使用中の歌声データベースとソフトのバージョンに対応した発音説明を確認します。"
          ]
        ],
        {
          title: ["排查顺序", "Troubleshooting Order", "確認する順番"],
          lines: [
            ["先检查歌词和语言，再检查音素识别，最后调整时序和衔接。", "Check lyrics and language first, phoneme recognition next, and timing and transitions last.", "まず歌詞と言語を確認し、次に音素認識、最後にタイミングとつながりを調整します。"],
            ["不要把所有发音问题都归因于音高曲线。", "Do not attribute every pronunciation problem to pitch curves.", "発音の問題をすべてピッチカーブのせいにしないようにします。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["文字字符与音素属于不同层面的单位。", "不同语言的拼写和发音映射方式不同。", "辅音起始和元音持续时间都会影响清晰度。", "音素符号和输入规则可能因软件与歌声库而异。"],
      ["Graphemes and phonemes belong to different levels of representation.", "Spelling-to-sound mappings vary across languages.", "Consonant onset and vowel duration both affect clarity.", "Phoneme symbols and input rules can vary by software and voice database."],
      ["書記素と音素は異なるレベルの単位です。", "綴りと発音の対応は言語によって異なります。", "子音の開始と母音の長さは明瞭さに影響します。", "音素記号や入力規則はソフトや歌声データベースによって異なる場合があります。"]
    ]),
    activity: {
      title: lessonText(["分析一段歌词的发音", "Analyze the Pronunciation of a Lyric", "歌詞の発音を分析する"]),
      instructions: lessonList([
        ["选择一句包含多个音节的歌词。", "对照实际发音，标记其中的辅音和元音。", "在合成软件中试听，找出一个不自然的音节并尝试修正。"],
        ["Choose a lyric line containing several syllables.", "Compare it with the spoken pronunciation and mark its consonants and vowels.", "Listen in a synthesizer, identify one unnatural syllable, and try to correct it."],
        ["複数の音節を含む歌詞を一行選びます。", "実際の発音と比べ、子音と母音を記録します。", "合成ソフトで試聴し、不自然な音節を一つ見つけて修正します。"]
      ]),
      reflection: lessonText([
        "问题来自文字输入、音素识别还是时序？修改后清晰度有什么变化？",
        "Did the issue come from text entry, phoneme recognition, or timing? How did clarity change after editing?",
        "問題は文字入力・音素認識・タイミングのどれにありましたか。修正後、明瞭さはどう変化しましたか。"
      ])
    },
    quiz: [
      lessonQuestion(
        ["音素（phoneme）是什么？", "What is a phoneme?", "音素（phoneme）とは何ですか？"],
        [
          ["最小的书写字体", "能够区分语音意义的最小声音单位", "一整句歌词", "一个 MIDI 音轨"],
          ["The smallest written font", "The smallest sound unit that distinguishes speech", "A complete lyric sentence", "A MIDI track"],
          ["最小の書体", "言語音を区別する最小の音の単位", "歌詞の一文", "MIDI トラック"]
        ],
        1,
        ["音素属于语音系统，不等同于字母或文字字符。", "A phoneme belongs to the sound system and is not the same as a letter or grapheme.", "音素は音声体系の単位であり、文字や書記素とは異なります。"]
      ),
      lessonQuestion(
        ["英语中的 sh 通常表示什么？", "What does sh usually represent in English?", "英語の sh は通常何を表しますか？"],
        [
          ["两个完全独立的音素 /s/ 和 /h/", "音素 /ʃ/", "一个元音", "一个音高符号"],
          ["Two fully separate phonemes /s/ and /h/", "The phoneme /ʃ/", "A vowel", "A pitch symbol"],
          ["完全に独立した 2 つの音素 /s/ と /h/", "音素 /ʃ/", "母音", "音高記号"]
        ],
        1,
        ["sh 通常作为一个字母组合表示 /ʃ/。", "The letter combination sh commonly represents /ʃ/.", "sh は通常、文字の組み合わせとして /ʃ/ を表します。"]
      ),
      lessonQuestion(
        ["如果辅音开始得太晚，可能出现什么问题？", "What may happen if a consonant starts too late?", "子音の開始が遅すぎると、どのような問題が起こりますか？"],
        [
          ["音节听起来像被吞掉", "音高自动升高", "拍号改变", "音频采样率增加"],
          ["The syllable may sound swallowed or incomplete", "Pitch automatically rises", "The meter changes", "The audio sample rate increases"],
          ["音節が欠けたように聞こえる", "音高が自動的に上がる", "拍子が変わる", "サンプルレートが上がる"]
        ],
        0,
        ["辅音是音节起始的重要部分，时序不当会影响清晰度。", "Consonants are important syllable onsets, and poor timing can reduce clarity.", "子音は音節の開始に重要であり、タイミングが不適切だと明瞭さが低下します。"]
      ),
      lessonQuestion(
        ["为什么不能假设所有软件使用相同的音素符号？", "Why should you not assume all software uses the same phoneme symbols?", "すべてのソフトが同じ音素記号を使うと考えてはいけないのはなぜですか？"],
        [
          ["音素符号会因软件、引擎和歌声库而不同", "音素没有实际用途", "所有语言只有一种发音", "音素符号只表示音量"],
          ["Phoneme symbols can differ by software, engine, and voice database", "Phonemes have no practical use", "All languages have only one pronunciation", "Phoneme symbols represent only volume"],
          ["音素記号はソフト・エンジン・歌声データベースによって異なる場合がある", "音素に実用性はない", "すべての言語の発音は一種類だけである", "音素記号は音量だけを表す"]
        ],
        0,
        ["不同系统可能使用不同的符号集和发音输入规则。", "Different systems may use different symbol sets and pronunciation-entry rules.", "システムによって記号体系や発音入力の規則が異なる場合があります。"]
      )
    ]
  },

  {
    id: "consonants-and-vowels",
    introduction: lessonText([
      "辅音和元音在歌声中承担不同的发音功能。辅音帮助建立音节边界和语言辨识度，元音则通常承载较长的音高与旋律。理解两者的衔接，是让合成歌声听起来清晰自然的重要一步。",
      "Consonants and vowels play different roles in singing. Consonants help define syllable boundaries and intelligibility, while vowels usually carry sustained pitch and melody. Understanding their transitions is essential for clear, natural synthesized vocals.",
      "子音と母音は歌声の中で異なる役割を持ちます。子音は音節の境界や言葉の聞き取りやすさを支え、母音は通常、長く続く音高やメロディーを担います。両者のつながりを理解することが自然な合成歌声への重要な一歩です。"
    ]),
    sections: [
      lessonSection(
        "consonant-and-vowel-roles",
        ["辅音与元音的功能", "The Roles of Consonants and Vowels", "子音と母音の役割"],
        [
          [
            "元音通常具有较稳定的周期性声带振动，因此适合承载持续音高。辅音的发音方式更多样，包括闭塞、摩擦和鼻音等；有些辅音有声，有些清音辅音则不以持续声带振动为主。",
            "Vowels often have relatively stable periodic voicing, making them suitable for sustained pitch. Consonants use a wider range of articulations, including stops, fricatives, and nasals; some are voiced, while voiceless consonants do not rely on sustained vocal-fold vibration.",
            "母音は比較的安定した周期的な有声音を持つことが多く、持続する音高に適しています。子音には破裂音・摩擦音・鼻音など多様な調音方法があり、有声音もあれば、声帯の持続的な振動を主としない無声音もあります。"
          ],
          [
            "演唱时，元音通常比辅音持续更久。若把辅音拉得过长，歌词可能难以辨认；若元音太短，旋律可能失去支撑。调声需要在语言清晰度和音乐连贯性之间取得平衡。",
            "In singing, vowels often last longer than consonants. Excessively long consonants can obscure lyrics, while overly short vowels may weaken the melodic line. Tuning balances linguistic clarity with musical continuity.",
            "歌唱では、母音が子音より長く続くことがよくあります。子音が長すぎると言葉が聞き取りにくくなり、母音が短すぎるとメロディーの支えが弱くなります。調声では言葉の明瞭さと音楽的な連続性のバランスを取ります。"
          ]
        ],
        {
          title: ["CV 音节示例", "A CV Syllable Example", "CV 音節の例"],
          lines: [
            ["日语「か」可分析为辅音 /k/ 加元音 /a/，常用 CV 表示。", "Japanese か can be analyzed as consonant /k/ plus vowel /a/, commonly described as CV.", "日本語の「か」は子音 /k/ と母音 /a/ からなり、一般に CV と表せます。"],
            ["不同语言的音节结构并不都能简化为 CV。", "Not every language's syllable structure can be reduced to CV.", "すべての言語の音節構造を CV だけで表せるわけではありません。"]
          ]
        }
      ),
      lessonSection(
        "cv-vc-vcv",
        ["CV、VC 与 VCV 的概念", "Understanding CV, VC, and VCV", "CV・VC・VCV の考え方"],
        [
          [
            "CV 表示辅音加元音，VC 表示元音加辅音，VCV 表示元音、辅音、元音的连续结构。这些标签常用于描述某些歌声库的录音或音素连接方式，但具体实现会因语言、歌声库和引擎而不同。",
            "CV means consonant followed by vowel, VC means vowel followed by consonant, and VCV means a vowel–consonant–vowel sequence. These labels may describe recording or phoneme-transition structures in some voice databases, but implementations vary by language, database, and engine.",
            "CV は子音＋母音、VC は母音＋子音、VCV は母音・子音・母音の連続構造を表します。これらは一部の歌声データベースで録音や音素接続の方式を説明するために使われますが、実装は言語・データベース・エンジンによって異なります。"
          ],
          [
            "某些日语歌声库会利用 VCV 素材改善前后音节之间的连接；其他系统可能使用不同的音素序列、自动连接算法或语言模型。不要把某一种录音结构当作所有 Vocaloid 或歌声合成软件的统一标准。",
            "Some Japanese voice databases use VCV material to improve transitions between syllables. Other systems may use different phoneme sequences, automatic transition algorithms, or language models. Do not treat one recording structure as a universal standard for all VOCALOID or singing-synthesis software.",
            "一部の日本語歌声データベースでは、VCV 素材を使って音節間のつながりを改善します。他のシステムでは異なる音素列・自動接続アルゴリズム・言語モデルを使う場合があります。一つの録音方式を、すべての VOCALOID や歌声合成ソフトの共通規格と考えないでください。"
          ]
        ],
        {
          title: ["结构对比", "Comparing the Structures", "構造の比較"],
          lines: [
            ["CV：/k/ + /a/；VC：/a/ + /n/；VCV：/a/ + /k/ + /a/。", "CV: /k/ + /a/; VC: /a/ + /n/; VCV: /a/ + /k/ + /a/.", "CV：/k/ + /a/、VC：/a/ + /n/、VCV：/a/ + /k/ + /a/。"],
            ["这些是结构示意，实际音素符号和录音单元由具体系统决定。", "These are structural illustrations; actual phoneme symbols and recording units depend on the system.", "これは構造の説明例であり、実際の音素記号や録音単位はシステムによって決まります。"]
          ]
        }
      ),
      lessonSection(
        "coarticulation-and-transitions",
        ["协同发音与音节衔接", "Coarticulation and Syllable Transitions", "調音結合と音節のつながり"],
        [
          [
            "自然说话时，相邻音素的发音动作会互相影响，这种现象称为协同发音（coarticulation）。歌声合成也需要处理这种过渡，否则每个音节可能像彼此独立的拼接片段。",
            "In natural speech, neighboring phonemes influence one another's articulation. This is called coarticulation. Singing synthesis also needs to handle these transitions; otherwise, syllables may sound like disconnected pieces.",
            "自然な発話では、隣接する音素の調音動作が互いに影響します。これを調音結合（coarticulation）と呼びます。歌声合成でもこの移行を処理しないと、音節が別々に切り貼りされたように聞こえることがあります。"
          ],
          [
            "连读并不意味着所有音节都要黏在一起。清晰的辅音起始、适当的元音延续和合理的停顿，都有助于表现歌词节奏。应根据语言习惯和音乐风格调整，而不是一味追求无缝连接。",
            "Connected speech does not mean every syllable should be glued together. Clear consonant onsets, suitable vowel sustain, and intentional pauses all help communicate lyric rhythm. Adjust according to language and musical style rather than pursuing seamless connection everywhere.",
            "連続した発話は、すべての音節を無理につなげることではありません。明確な子音の開始・適切な母音の持続・意図的な休止は、歌詞のリズムを伝えるのに役立ちます。常に途切れない接続を目指すのではなく、言語と音楽スタイルに合わせて調整します。"
          ]
        ],
        {
          title: ["衔接检查", "Transition Review", "つながりの確認"],
          lines: [
            ["检查前一音节的尾音是否自然进入下一音节的辅音。", "Check whether the ending of one syllable leads naturally into the next syllable's consonant.", "前の音節の終わりが、次の音節の子音へ自然につながるか確認します。"],
            ["如果每个音节都很清楚但整句不连贯，可能需要改善音素过渡。", "If every syllable is clear but the phrase lacks continuity, phoneme transitions may need improvement.", "各音節は明瞭でもフレーズ全体が不連続なら、音素の移行を改善する必要があるかもしれません。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["元音通常承担较长的持续音高，辅音帮助建立发音边界。", "CV、VC、VCV 描述不同的音素组合结构。", "不同软件和歌声库对音素连接的实现并不相同。", "自然衔接需要兼顾清晰度、连贯性和语言习惯。"],
      ["Vowels often carry sustained pitch, while consonants help define articulation boundaries.", "CV, VC, and VCV describe different phoneme sequence structures.", "Phoneme-transition implementations vary across software and voice databases.", "Natural transitions balance clarity, continuity, and language conventions."],
      ["母音は長く続く音高を担い、子音は発音の境界を明確にします。", "CV・VC・VCV は異なる音素の組み合わせを表します。", "音素の接続方法はソフトや歌声データベースによって異なります。", "自然なつながりには明瞭さ・連続性・言語習慣のバランスが必要です。"]
    ]),
    activity: {
      title: lessonText(["比较不同的音节衔接", "Compare Different Syllable Transitions", "異なる音節のつながりを比較する"]),
      instructions: lessonList([
        ["选择一段包含连续音节的短歌词。", "标记每个音节中的辅音和元音。", "试听原始版本，再尝试调整一个辅音起始或音节间隔。"],
        ["Choose a short lyric containing several connected syllables.", "Mark the consonants and vowels in each syllable.", "Listen to the original, then adjust one consonant onset or syllable gap."],
        ["複数の音節が続く短い歌詞を選びます。", "各音節の子音と母音を記録します。", "元の音声を聴き、子音の開始位置または音節間隔を一か所調整します。"]
      ]),
      reflection: lessonText([
        "调整后歌词是否更清楚？是否仍然保持了旋律的连贯性？",
        "Did the lyrics become clearer after the adjustment? Did the melody remain continuous?",
        "調整後、歌詞は聞き取りやすくなりましたか。メロディーの連続性は保たれていますか。"
      ])
    },
    quiz: [
      lessonQuestion(
        ["在歌声中，哪一类声音通常更适合承载持续音高？", "Which type of sound is generally better suited to carrying sustained pitch in singing?", "歌声で持続する音高を担うのに一般的に適しているのはどちらですか？"],
        [
          ["元音", "所有清音辅音", "静音", "呼吸噪声"],
          ["Vowels", "All voiceless consonants", "Silence", "Breath noise"],
          ["母音", "すべての無声音の子音", "無音", "息のノイズ"]
        ],
        0,
        ["元音通常具有较稳定的周期性声带振动，适合延长。", "Vowels commonly have stable periodic voicing and can be sustained.", "母音は比較的安定した周期的な有声音を持ち、長く伸ばすのに適しています。"]
      ),
      lessonQuestion(
        ["VCV 通常表示什么结构？", "What structure does VCV usually represent?", "VCV は通常どのような構造を表しますか？"],
        [
          ["元音—辅音—元音", "辅音—元音", "元音—元音", "辅音—辅音—辅音"],
          ["Vowel–consonant–vowel", "Consonant–vowel", "Vowel–vowel", "Consonant–consonant–consonant"],
          ["母音—子音—母音", "子音—母音", "母音—母音", "子音—子音—子音"]
        ],
        0,
        ["VCV 描述元音、辅音、元音连续出现的结构。", "VCV describes a vowel–consonant–vowel sequence.", "VCV は母音・子音・母音が連続する構造を表します。"]
      ),
      lessonQuestion(
        ["什么是协同发音（coarticulation）？", "What is coarticulation?", "調音結合（coarticulation）とは何ですか？"],
        [
          ["相邻音素的发音动作互相影响", "所有音符同时开始", "把所有元音变成同一个音", "只改变音量"],
          ["Neighboring phonemes influence one another's articulation", "All notes start simultaneously", "Turning all vowels into the same sound", "Changing volume only"],
          ["隣接する音素の調音動作が互いに影響すること", "すべてのノートが同時に始まること", "すべての母音を同じ音にすること", "音量だけを変えること"]
        ],
        0,
        ["自然语音中的相邻音素并非完全独立，发音动作会互相影响。", "Neighboring phonemes in natural speech are not fully independent; their articulations influence one another.", "自然な音声では隣接する音素は完全に独立しておらず、調音動作が互いに影響します。"]
      ),
      lessonQuestion(
        ["为什么不能把某一种 VCV 录音结构视为所有软件的标准？", "Why should one VCV recording structure not be treated as a standard for all software?", "特定の VCV 録音構造をすべてのソフトの標準と考えてはいけないのはなぜですか？"],
        [
          ["不同语言、歌声库和引擎可能采用不同方法", "VCV 不涉及发音", "所有软件都只支持 MIDI", "辅音不需要衔接"],
          ["Different languages, voice databases, and engines may use different methods", "VCV has nothing to do with pronunciation", "All software supports only MIDI", "Consonants do not need transitions"],
          ["言語・歌声データベース・エンジンによって異なる方式が使われる場合がある", "VCV は発音に関係しない", "すべてのソフトは MIDI のみをサポートする", "子音につながりは必要ない"]
        ],
        0,
        ["CV、VC、VCV 是描述结构的概念，具体实现依赖系统。", "CV, VC, and VCV describe structures; their implementations depend on the system.", "CV・VC・VCV は構造を説明する概念であり、具体的な実装はシステムに依存します。"]
      )
    ]
  },
  {
    id: "pitch-curves-and-portamento",
    introduction: lessonText([
      "音符决定歌声的基本音高，但真实而有表现力的演唱并不总是在音符开始的一瞬间就准确停留在目标音高。音高曲线可以描述起音、滑音、过渡和细微的音准变化。调声时应先理解旋律本身，再决定哪些地方需要自然的音高运动。",
      "Notes define the basic pitches of a vocal melody, but expressive singing does not always jump instantly to a perfectly steady target pitch. Pitch curves describe attacks, slides, transitions, and subtle intonation changes. Understand the melody first, then decide where pitch movement is musically useful.",
      "ノートは歌声の基本的な音高を決めますが、表情豊かな歌唱では、音の開始直後から目標音高に固定されるとは限りません。ピッチカーブは、音の立ち上がり、滑らかな移行、音程の細かな変化を表します。まず旋律を理解し、必要な場所だけに音高の動きを加えましょう。"
    ]),
    sections: [
      lessonSection(
        "pitch-center-and-intonation",
        ["音高中心与音准", "Pitch Center and Intonation", "ピッチの中心と音程"],
        [
          [
            "每个音符都有一个目标音高，可以把它理解为音高中心。演唱中的音准并不意味着每一毫秒都完全静止，而是听觉上能够清楚感受到音符所指向的音高。短暂的起音偏移、自然的回归和句尾变化都可能成为表达的一部分。",
            "Each note has a target pitch, or pitch center. Good intonation does not require the pitch to remain motionless at every millisecond; the listener should clearly perceive the intended note. A brief attack deviation, a natural settling motion, or a phrase-ending change can contribute to expression.",
            "各ノートには目標となる音高、つまりピッチの中心があります。音程が正確であることは、すべての瞬間に音高が完全に静止することではありません。聴き手が意図された音を感じ取れることが重要です。短い立ち上がりの揺れや自然な落ち着き、フレーズ末尾の変化が表現になる場合もあります。"
          ],
          [
            "如果所有音符都被修正成完全平直的线条，演唱可能显得僵硬；如果偏移过大或持续太久，又可能听起来跑调。应结合音符时值、旋律方向、速度和风格判断偏移是否合理。",
            "If every note is forced into a perfectly flat line, the performance may sound stiff. If deviations are too large or last too long, it may sound out of tune. Evaluate them in context: note duration, melodic direction, tempo, and musical style all matter.",
            "すべてのノートを完全に平らな線にすると、歌声が硬く聞こえることがあります。一方、ずれが大きすぎたり長く続いたりすると、音程が外れて聞こえます。ノートの長さ、旋律の方向、テンポ、音楽スタイルを踏まえて判断しましょう。"
          ]
        ],
        {
          title: ["目标音高与自然变化", "Target Pitch and Natural Movement", "目標音高と自然な変化"],
          lines: [
            ["目标音高：A4；自然起音：略低于 A4 后平稳进入；稳定部分：围绕 A4；句尾：根据旋律决定是否轻微变化。", "Target: A4; natural onset: begin slightly below and settle; stable region: remain around A4; ending: shape it according to the melody.", "目標：A4。自然な立ち上がり：少し低い位置から入り、A4へ落ち着く。安定部分：A4付近を保つ。語尾：旋律に合わせて形を整える。"],
            ["检查重点不是曲线是否笔直，而是听起来是否仍然像同一个目标音符。", "The key question is not whether the curve is perfectly straight, but whether the note still sounds centered on its intended pitch.", "重要なのは線が完全にまっすぐかどうかではなく、意図した音高として聞こえるかどうかです。"]
          ]
        }
      ),
      lessonSection(
        "portamento-and-slides",
        ["滑音与 Portamento", "Slides and Portamento", "スライドとポルタメント"],
        [
          [
            "Portamento 指从一个音高连续移动到另一个音高的效果。它可以让两个音之间产生连贯的滑动，而不是完全分离的跳进。滑音的速度、方向和持续时间会影响情绪：快速滑动可能带来强烈的装饰感，缓慢滑动则可能显得柔和或忧郁。",
            "Portamento is a continuous movement from one pitch to another. It connects two notes with a glide rather than a completely separated jump. Its speed, direction, and duration affect the emotion: a fast slide may feel decorative and energetic, while a slow one may feel gentle or wistful.",
            "ポルタメントは、ある音高から別の音高へ連続的に移動する効果です。二つの音を完全に分離せず、滑らかにつなぎます。速度・方向・長さによって印象が変わり、速いスライドは装飾的で勢いがあり、遅いスライドは柔らかく物憂げに聞こえることがあります。"
          ],
          [
            "并非所有相邻音符都需要滑音。快速旋律、清晰的音节边界或需要准确节奏的段落，通常更适合明确的音高转换。滑音应服务于旋律和歌词，不应遮盖音符之间的结构。",
            "Not every pair of adjacent notes needs a glide. Fast passages, clear syllable boundaries, or rhythmically precise sections often benefit from distinct pitch changes. A slide should support the melody and lyrics rather than obscure the structure between notes.",
            "隣り合うすべてのノートにスライドが必要なわけではありません。速い旋律、明確な音節の境界、正確なリズムが必要な部分では、音高をはっきり切り替える方が適しています。スライドは旋律と歌詞を支えるものであり、ノートの構造を曖昧にしてはいけません。"
          ]
        ],
        {
          title: ["两种音高连接方式", "Two Ways to Connect Pitches", "二つの音高のつなぎ方"],
          lines: [
            ["分离式：C4 → G4，两个音分别起音；连续式：C4 滑向 G4，在两音之间形成连续变化。", "Separated: C4 → G4, with distinct attacks; continuous: glide from C4 toward G4, creating movement between the notes.", "分離型：C4 → G4、それぞれ独立して発音する。連続型：C4からG4へ滑らかに移動し、音の間に連続した変化を作る。"],
            ["选择哪一种，应根据旋律、歌词、速度和演唱风格，而不是一律添加滑音。", "Choose between them based on melody, lyrics, tempo, and vocal style rather than adding slides everywhere.", "どちらを使うかは、旋律・歌詞・テンポ・歌唱スタイルに基づいて決めます。すべての箇所にスライドを加える必要はありません。"]
          ]
        }
      ),
      lessonSection(
        "editing-pitch-curves",
        ["编辑音高曲线的工作方法", "A Practical Pitch-Curve Workflow", "ピッチカーブ編集の手順"],
        [
          [
            "先播放原始合成结果，找出听起来不自然的音符，再查看对应曲线。确认问题究竟来自目标音高、起音、滑音还是音符之间的连接。不要只因为曲线看起来不够复杂就添加控制点。",
            "Listen to the unedited synthesis first. Identify notes that sound unnatural, then inspect their curves. Determine whether the issue comes from the target pitch, attack, glide, or transition between notes. Do not add control points simply to make a curve look more elaborate.",
            "まず編集前の合成音声を聴き、不自然に聞こえるノートを見つけてからカーブを確認します。問題が目標音高、立ち上がり、スライド、ノート間の接続のどこにあるかを判断しましょう。カーブを複雑に見せるためだけに制御点を増やしてはいけません。"
          ],
          [
            "每次修改后都要重新试听，并在伴奏中检查。独奏时明显的细节，在完整混音中未必需要保留。不同软件和歌声引擎对音高参数的命名、范围和计算方式可能不同，应以当前版本的说明为准。",
            "After each edit, listen again and check the voice with the instrumental. A detail that sounds obvious in isolation may not be necessary in the full mix. Pitch controls, names, ranges, and processing differ across software and voice engines, so consult the documentation for the version in use.",
            "編集するたびに再試聴し、伴奏と一緒に確認します。ソロでは目立つ細部も、全体のミックスでは不要な場合があります。ピッチ関連のパラメータ名・範囲・処理方法はソフトや歌声エンジンによって異なるため、使用中のバージョンの説明を確認してください。"
          ]
        ],
        {
          title: ["从听觉问题到曲线修改", "From Listening Problem to Curve Edit", "聴感上の問題からカーブ編集へ"],
          lines: [
            ["听到音符进入太突然：检查起音；听到两个音黏在一起：检查过渡；听到音高不稳定：检查目标音高与不必要的波动。", "An abrupt entry: inspect the attack; two notes blending unintentionally: inspect the transition; unstable pitch: inspect the target and unnecessary movement.", "音の入りが急すぎる：立ち上がりを確認。二つの音が意図せず混ざる：移行部分を確認。音高が不安定：目標音高と不要な揺れを確認。"],
            ["先修复最影响听感的问题，再考虑细微的风格化处理。", "Fix the issue with the greatest audible impact first, then consider subtle stylistic shaping.", "聴感への影響が最も大きい問題から修正し、その後で細かなスタイル表現を検討します。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["每个音符都有目标音高中心，但自然演唱可以包含细微变化。", "Every note has a target pitch center, but natural singing can contain subtle movement.", "各ノートには目標となるピッチの中心がありますが、自然な歌唱には細かな変化が含まれます。"],
      ["Portamento 是连续音高移动，不应无差别地用于所有音符。", "Portamento is continuous pitch movement and should not be applied indiscriminately.", "ポルタメントは連続的な音高移動であり、すべてのノートに無条件で適用するものではありません。"],
      ["起音、稳定部分和句尾可以承担不同的表达作用。", "The attack, stable portion, and ending can each serve different expressive purposes.", "立ち上がり・安定部分・語尾には、それぞれ異なる表現上の役割があります。"],
      ["应先听后改，并在伴奏中复查修改结果。", "Listen before editing and review every change with the instrumental.", "編集前に聴き、変更後は必ず伴奏と一緒に確認します。"]
    ]),
    activity: {
      title: lessonText(["制作两种音高连接版本", "Create Two Pitch-Transition Versions", "二種類の音高接続を作る"]),
      instructions: lessonList([
        ["选择一段包含两个不同音高的短旋律，先制作清晰分离的版本。", "Choose a short melody with two different pitches and create a version with clearly separated notes.", "異なる二つの音高を含む短い旋律を選び、まずノートを明確に分離した版を作ります。"],
        ["复制工程，为第二个版本添加适度的滑音或自然起音变化。", "Duplicate the project and add a restrained glide or natural attack movement to the second version.", "プロジェクトを複製し、二つ目の版に控えめなスライドや自然な立ち上がりの変化を加えます。"],
        ["在相同音量和伴奏条件下比较两版，记录哪一种更符合旋律表达。", "Compare both versions at the same level and with the same instrumental, then record which better supports the melody.", "同じ音量・同じ伴奏条件で二つの版を比較し、どちらが旋律の表現に合うか記録します。"]
      ]),
      reflection: lessonText([
        "滑音改变了旋律的情绪还是只让音高变得模糊？你能否说明每一次曲线修改的听觉目的？",
        "Did the glide change the emotional character, or did it merely blur the pitches? Can you explain the listening purpose of every curve edit?",
        "スライドは旋律の感情を変えましたか。それとも音高を曖昧にしただけでしょうか。各カーブ編集の聴覚的な目的を説明できますか？"
      ])
    },
    quiz: [
      lessonQuestion(
        ["什么是音高中心？", "What is a pitch center?", "ピッチの中心とは何ですか？"],
        [
          ["音符所指向的目标音高", "The target pitch intended by a note", "ノートが示す目標音高"],
          ["音符的音量最大值", "The maximum volume of a note", "ノートの最大音量"],
          ["歌曲的速度", "The tempo of the song", "曲のテンポ"],
          ["混响的长度", "The length of the reverb", "リバーブの長さ"]
        ],
        0,
        ["音高中心是音符的目标音高。自然演唱可以有细微变化，但听觉上仍应感受到目标音符。", "A pitch center is the intended pitch of a note. Subtle movement is possible, but the intended note should remain perceptible.", "ピッチの中心はノートの目標音高です。細かな変化があっても、意図した音として聞こえる必要があります。"]
      ),
      lessonQuestion(
        ["Portamento 最准确的含义是什么？", "What does portamento most accurately describe?", "ポルタメントを最も正確に説明しているものはどれですか？"],
        [
          ["两个音之间连续的音高移动", "Continuous pitch movement between two notes", "二つの音の間の連続的な音高移動"],
          ["把音符全部缩短", "Shortening every note", "すべてのノートを短くすること"],
          ["增加音频采样率", "Increasing the audio sample rate", "音声のサンプルレートを上げること"],
          ["改变声像位置", "Changing the stereo position", "ステレオ定位を変えること"]
        ],
        0,
        ["Portamento 是从一个音高连续移动到另一个音高的效果，与音符长度、采样率或声像不是同一概念。", "Portamento is a continuous glide between pitches, not a note-length, sample-rate, or stereo-position operation.", "ポルタメントは音高間の連続的な移動であり、ノートの長さ・サンプルレート・定位の操作ではありません。"]
      ),
      lessonQuestion(
        ["为什么不应给每一对相邻音符都添加滑音？", "Why should slides not be added to every pair of adjacent notes?", "なぜ隣り合うすべてのノートにスライドを加えるべきではないのですか？"],
        [
          ["滑音可能模糊音符结构并影响节奏或歌词清晰度", "Slides can blur note boundaries and affect rhythm or lyric clarity", "スライドによってノートの境界が曖昧になり、リズムや歌詞の明瞭さが損なわれることがあるため"],
          ["滑音会自动改变歌曲调号", "Slides automatically change the key signature", "スライドが自動的に調号を変えるため"],
          ["滑音只能用于鼓声", "Slides can only be used on drums", "スライドはドラムにしか使えないため"],
          ["滑音一定会降低采样率", "Slides always reduce the sample rate", "スライドは必ずサンプルレートを下げるため"]
        ],
        0,
        ["滑音应服务于旋律和歌词。过度使用会模糊音符之间的界限，削弱节奏和发音的清晰度。", "Slides should support melody and lyrics. Excessive use can blur note boundaries and weaken rhythmic and pronunciation clarity.", "スライドは旋律と歌詞を支えるために使います。使いすぎるとノートの境界が曖昧になり、リズムや発音が不明瞭になります。"]
      ),
      lessonQuestion(
        ["修改音高曲线后，最可靠的检查方式是什么？", "What is the most reliable way to review a pitch-curve edit?", "ピッチカーブを編集した後、最も確実な確認方法は何ですか？"],
        [
          ["试听导出或渲染结果，并结合伴奏检查", "Listen to the rendered or exported result with the instrumental", "レンダリングまたは書き出し結果を伴奏と一緒に聴く"],
          ["只检查曲线是否复杂", "Only check whether the curve looks complex", "カーブが複雑に見えるかだけを確認する"],
          ["只看音符颜色", "Only inspect note colors", "ノートの色だけを見る"],
          ["不试听，直接应用到整首歌", "Skip listening and apply it to the entire song", "試聴せずに曲全体へ適用する"]
        ],
        0,
        ["音高曲线最终影响的是声音。必须试听实际渲染结果，并在伴奏环境中判断是否自然。", "Pitch curves ultimately affect sound. Review the actual rendered audio and judge it in the instrumental context.", "ピッチカーブが最終的に変えるのは音です。実際のレンダリング音声を聴き、伴奏の中で自然かどうか判断します。"]
      )
    ]
  },
  {
    id: "expression-and-voice-parameters",
    introduction: lessonText([
      "音高和节奏正确，只能说明歌声完成了基本演唱。力度、气声、颤音、音量和音色变化等表达手段，能够让同一句旋律呈现不同的性格。不同歌声合成引擎提供的参数名称和控制方式并不完全相同，因此本课重点学习听觉目标，而不是记忆某个软件的固定参数。",
      "Correct pitch and timing establish the basic performance, but expression comes from dynamics, breathiness, vibrato, level, and timbral changes. Vocal synthesis engines do not share one universal set of parameter names or controls, so this lesson focuses on audible goals rather than memorizing one application's interface.",
      "音程とリズムが正しいだけでは、基本的な歌唱ができた段階にすぎません。強弱・息の成分・ビブラート・音量・声質の変化によって、同じ旋律にも異なる個性を与えられます。歌声合成エンジンごとにパラメータ名や操作方法は異なるため、特定ソフトの固定的な設定ではなく、聴覚上の目的を学びます。"
    ]),
    sections: [
      lessonSection(
        "dynamics-and-breathiness",
        ["力度与气声", "Dynamics and Breathiness", "強弱とブレス感"],
        [
          [
            "力度描述演唱的强弱和能量感。它不一定等同于最终输出音量：某些引擎中的力度控制还可能影响音色、发声方式或频谱特征。气声则增加呼吸噪声或柔和的发声质感，适合某些轻声、亲密或脆弱的表达。",
            "Dynamics describe the strength and energy of a vocal performance. They are not necessarily identical to output volume: in some engines, a dynamics control may also affect timbre, phonation, or spectral characteristics. Breathiness adds an airy component and can suit soft, intimate, or fragile expressions.",
            "強弱は歌唱の力やエネルギーを表します。最終的な音量と必ずしも同じではなく、エンジンによっては声質・発声方法・スペクトルにも影響します。ブレス感は息の成分を加え、柔らかい表現や親密さ、繊細さを表す場合に役立ちます。"
          ],
          [
            "气声过多可能降低歌词清晰度，也可能让声音显得缺乏核心。力度变化应配合旋律重音和歌词语义，而不是让每个音符都同样强或同样弱。先确定哪些词需要突出，再设计变化。",
            "Too much breathiness can reduce lyric intelligibility and make the voice lose focus. Dynamics should follow melodic accents and lyric meaning rather than making every note equally strong or weak. Decide which words deserve emphasis before shaping the performance.",
            "息の成分を増やしすぎると、歌詞が聞き取りにくくなり、声の芯が弱くなることがあります。強弱は旋律のアクセントや歌詞の意味に合わせ、すべてのノートを同じ強さにしないようにします。まず強調したい言葉を決めてから変化を作りましょう。"
          ]
        ],
        {
          title: ["同一句歌词的两种表达", "Two Expressions of the Same Lyric", "同じ歌詞の二つの表現"],
          lines: [
            ["版本 A：清晰、集中、力度较强；版本 B：轻柔、气声较多、力度较弱。", "Version A: clear, focused, and stronger; version B: softer, breathier, and gentler.", "A版：明瞭で芯があり、強めの表現。B版：柔らかく、息の成分が多く、穏やかな表現。"],
            ["比较时保持音高和节奏不变，才能听出表达参数造成的差异。", "Keep pitch and timing unchanged during comparison so the expressive differences are easier to hear.", "比較するときは音高とリズムを変えず、表現パラメータによる違いを聴き取ります。"]
          ]
        }
      ),
      lessonSection(
        "vibrato-and-timbre",
        ["颤音与音色变化", "Vibrato and Timbre", "ビブラートと声質の変化"],
        [
          [
            "颤音是围绕目标音高进行的周期性变化，通常同时涉及音高和音量等细微波动。它可以增加持续音的生命力，但颤音的速度、深度和开始时间都需要考虑。短音符不一定有足够空间形成自然颤音。",
            "Vibrato is a periodic variation around a target pitch, often accompanied by subtle changes in other aspects of the sound. It can bring sustained notes to life, but its rate, depth, and onset all matter. Short notes may not have enough time for natural vibrato to develop.",
            "ビブラートは目標音高の周囲で周期的に変化する表現で、音高だけでなく音量などにも細かな揺れを伴う場合があります。伸ばす音に生命感を与えますが、速さ・深さ・始まるタイミングが重要です。短いノートでは自然なビブラートを作る時間が足りないこともあります。"
          ],
          [
            "音色变化可以让声音显得明亮、厚实、紧张或柔和。某些引擎会提供与张力、音色、发声类型相关的控制，但这些控制的含义和效果因歌声库而异。不要把某个软件中的参数名称直接当成所有软件的通用标准。",
            "Timbre changes can make a voice sound brighter, fuller, tenser, or softer. Some engines provide controls related to tension, tone, or phonation, but their meanings and effects depend on the voice database. Do not assume a parameter name in one application is a universal standard.",
            "声質の変化によって、声を明るく・厚く・緊張感のある・柔らかい印象にできます。エンジンによっては張力・音色・発声タイプに関する操作がありますが、その意味や効果は歌声データベースによって異なります。あるソフトのパラメータ名を、すべてのソフトに共通する標準だと考えてはいけません。"
          ]
        ],
        {
          title: ["颤音的时间安排", "Timing a Vibrato", "ビブラートを加えるタイミング"],
          lines: [
            ["长音：可以在音符稳定后逐渐加入颤音；短音：通常先保证音高和节奏清晰，不必强行添加。", "Long note: introduce vibrato after the pitch settles; short note: prioritize clear pitch and timing rather than forcing vibrato.", "長い音：音高が安定してから徐々にビブラートを加える。短い音：無理に加えず、音程とリズムの明瞭さを優先する。"],
            ["颤音不是越深越好，应该与歌曲风格和歌手形象相符。", "Deeper vibrato is not automatically better; it should match the song's style and vocal character.", "ビブラートは深いほど良いわけではなく、曲のスタイルや歌声のキャラクターに合わせます。"]
          ]
        }
      ),
      lessonSection(
        "parameter-editing-and-context",
        ["参数编辑与整体听感", "Parameter Editing and Musical Context", "パラメータ編集と全体の聴感"],
        [
          [
            "编辑表达参数前，先描述希望听到的结果，例如更有力量、更轻柔或更接近耳语。然后只改变与目标相关的控制，并通过 A/B 对比确认效果。不要同时大幅修改力度、音色和气声，否则很难判断哪项变化真正有效。",
            "Before editing expression controls, describe the intended result, such as more powerful, softer, or closer to a whisper. Change only the controls relevant to that goal, then compare versions. Avoid making large simultaneous changes to dynamics, timbre, and breathiness because it becomes difficult to identify what helped.",
            "表現パラメータを編集する前に、力強くしたい・柔らかくしたい・ささやきに近づけたいなど、目指す結果を言葉にします。その目的に関係する操作だけを変更し、A/B比較で効果を確認しましょう。強弱・声質・息の成分を同時に大きく変えると、何が有効だったのか分かりにくくなります。"
          ],
          [
            "最终判断应放在完整短语和伴奏中进行。单独听某个音符时很明显的效果，放回整句后可能过强或不协调。保存不同版本可以帮助比较，也方便在后续混音阶段回退。",
            "Make the final judgment in the context of a complete phrase and instrumental. An effect that sounds obvious on an isolated note may become excessive or inconsistent in the full line. Save alternate versions for comparison and to make later mixing revisions easier.",
            "最終的な判断は、フレーズ全体と伴奏の中で行います。単独のノートでは目立つ効果も、フレーズに戻すと強すぎたり不自然になったりすることがあります。比較用の別バージョンを保存すると、後のミックス作業でも戻しやすくなります。"
          ]
        ],
        {
          title: ["一次只改变一个主要目标", "Change One Main Goal at a Time", "一度に一つの主な目的を変える"],
          lines: [
            ["目标：让句尾更柔和；先尝试降低力度或改变音色，再试听；不要同时加入强烈颤音和大量气声。", "Goal: soften a phrase ending; first adjust dynamics or timbre and listen again; do not simultaneously add strong vibrato and heavy breathiness.", "目的：フレーズの終わりを柔らかくする。まず強弱または声質を調整して聴き直し、強いビブラートや大量の息の成分を同時に加えない。"],
            ["比较前后版本，确认变化是否支持歌词和旋律。", "Compare before and after, checking whether the change supports the lyrics and melody.", "変更前後を比較し、その変化が歌詞と旋律を支えているか確認します。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["力度与输出音量并不总是同一个概念，力度也可能影响音色或发声方式。", "Dynamics and output volume are not always identical; dynamics may also affect timbre or phonation.", "強弱と出力音量は必ずしも同じではなく、声質や発声方法にも影響する場合があります。"],
      ["气声能增加柔和感，但过多会损害歌词清晰度。", "Breathiness can soften a voice, but too much can reduce lyric clarity.", "息の成分は柔らかさを加えますが、多すぎると歌詞が不明瞭になります。"],
      ["颤音应考虑音符长度、开始时间、速度和深度。", "Vibrato should be shaped according to note length, onset, rate, and depth.", "ビブラートはノートの長さ・開始時点・速さ・深さを考慮して調整します。"],
      ["表达参数的名称和效果会因引擎与歌声库而异。", "Expression controls and their effects vary across engines and voice databases.", "表現パラメータの名称と効果はエンジンや歌声データベースによって異なります。"]
    ]),
    activity: {
      title: lessonText(["制作一段有动态变化的演唱", "Create a Vocal Phrase with Dynamic Expression", "強弱の変化がある歌唱を作る"]),
      instructions: lessonList([
        ["选择一段至少包含一个长音和一个短音的旋律，先制作自然、克制的基础版本。", "Choose a melody with at least one long note and one short note, then create a restrained baseline version.", "少なくとも一つの長い音と短い音を含む旋律を選び、まず自然で控えめな基準版を作ります。"],
        ["复制版本，尝试在长音上加入适度颤音，并为一个词语设计力度或气声变化。", "Duplicate the version, add restrained vibrato to the long note, and shape the dynamics or breathiness of one word.", "複製した版で長い音に控えめなビブラートを加え、一つの言葉に強弱または息の変化を付けます。"],
        ["在完整伴奏中比较两版，确认短音没有被过度装饰，歌词仍然清楚。", "Compare both versions with the full instrumental, checking that short notes are not over-decorated and the lyrics remain clear.", "伴奏全体と一緒に二つの版を比較し、短い音を飾りすぎていないこと、歌詞が明瞭であることを確認します。"]
      ]),
      reflection: lessonText([
        "哪些表达变化真正改变了演唱的情绪？哪些变化只是增加了效果，却没有让歌词或旋律更清楚？",
        "Which expressive changes genuinely altered the emotion of the performance? Which added effects without improving the lyrics or melody?",
        "どの表現の変化が歌唱の感情を本当に変えましたか。歌詞や旋律を良くせず、効果を増やしただけの変化はありましたか？"
      ])
    },
    quiz: [
      lessonQuestion(
        ["力度控制在某些歌声引擎中可能影响什么？", "What might a dynamics control affect in some vocal engines?", "一部の歌声エンジンで、強弱の操作が影響する可能性があるものは何ですか？"],
        [
          ["音色或发声特征", "Timbre or phonation characteristics", "声質や発声の特徴"],
          ["工程文件夹名称", "The project folder name", "プロジェクトフォルダー名"],
          ["歌曲的调号必然改变", "The song's key signature necessarily changes", "曲の調号が必ず変わる"],
          ["显示器刷新率", "The monitor refresh rate", "モニターのリフレッシュレート"]
        ],
        0,
        ["不同引擎的力度控制可能同时影响强弱感和音色、发声特征，但具体效果取决于引擎与歌声库。", "Depending on the engine and voice database, dynamics may affect both perceived strength and timbral or phonation characteristics.", "エンジンや歌声データベースによっては、強弱だけでなく声質や発声の特徴にも影響する場合があります。"]
      ),
      lessonQuestion(
        ["气声过多可能带来什么问题？", "What can excessive breathiness cause?", "息の成分が多すぎると、どのような問題が起こる可能性がありますか？"],
        [
          ["歌词清晰度下降", "Reduced lyric intelligibility", "歌詞の明瞭さが低下する"],
          ["BPM 自动翻倍", "The BPM automatically doubles", "BPMが自動的に倍になる"],
          ["音符全部变成休止符", "All notes become rests", "すべてのノートが休符になる"],
          ["声像自动居中", "The stereo image automatically centers", "定位が自動的に中央になる"]
        ],
        0,
        ["气声增加空气感，但过量可能削弱声音核心，使辅音和歌词更难辨认。", "Breathiness adds air, but too much can weaken the vocal core and make consonants and lyrics harder to understand.", "息の成分は空気感を加えますが、多すぎると声の芯が弱まり、子音や歌詞が聞き取りにくくなります。"]
      ),
      lessonQuestion(
        ["颤音最适合如何安排？", "How should vibrato generally be placed?", "ビブラートは一般にどのように配置するのが適切ですか？"],
        [
          ["根据音符长度和表达需要安排开始时间与深度", "Shape its onset and depth according to note length and expressive needs", "ノートの長さと表現上の必要性に応じて開始時点と深さを決める"],
          ["每个短音都使用最大深度", "Use maximum depth on every short note", "すべての短い音に最大の深さで使う"],
          ["整首歌从头到尾保持相同颤音", "Use identical vibrato throughout the entire song", "曲全体で同じビブラートを使う"],
          ["用颤音代替所有音高修正", "Use vibrato instead of all pitch correction", "すべての音程修正をビブラートで代用する"]
        ],
        0,
        ["颤音需要适应音符长度、速度和风格。长音通常更有空间逐渐加入，短音不应被强行装饰。", "Vibrato should suit note length, tempo, and style. Long notes provide more room for gradual vibrato, while short notes should not be forced into it.", "ビブラートはノートの長さ・テンポ・スタイルに合わせます。長い音には徐々に加える余地がありますが、短い音に無理に加える必要はありません。"]
      ),
      lessonQuestion(
        ["为什么建议一次只改变一个主要表达目标？", "Why is it useful to change one main expressive goal at a time?", "なぜ一度に一つの主な表現目的だけを変更するとよいのですか？"],
        [
          ["便于判断每项修改对听感的实际影响", "It makes each edit's audible effect easier to evaluate", "各編集が聴感に与える実際の影響を判断しやすくなる"],
          ["可以避免保存工程", "It avoids saving the project", "プロジェクトを保存しなくて済む"],
          ["能自动修复所有发音错误", "It automatically fixes all pronunciation errors", "すべての発音ミスを自動修正できる"],
          ["会让所有歌声库拥有相同音色", "It makes all voice databases sound identical", "すべての歌声データベースが同じ声質になる"]
        ],
        0,
        ["分步修改并进行 A/B 对比，可以清楚判断哪项调整有效，也能避免多个参数互相掩盖。", "Changing one goal at a time and using A/B comparisons reveals which adjustment helped and prevents controls from masking one another.", "目的を分けて変更し、A/B比較を行うことで、どの調整が有効だったか分かりやすくなり、複数の操作が互いに影響を隠すことも防げます。"]
      )
    ]
  },
  {
    id: "emotional-vocal-performance",
    introduction: lessonText([
      "调声不仅是修正音高和发音，更重要的是让合成歌声呈现有说服力的情绪与演唱意图。同一句歌词可以唱得温柔、坚定、兴奋或疲惫，差异来自旋律、节奏、力度、音色、呼吸和乐句组织的共同作用。本课将从音乐表达出发，学习如何设计短语、重音、句尾和动态变化。",
      "Vocal tuning is not merely about correcting pitch and pronunciation. Its larger purpose is to give a synthesized voice a convincing emotional intention. The same lyric can sound gentle, determined, excited, or tired depending on melody, rhythm, dynamics, timbre, breath, and phrase design. This lesson explores how to shape phrases, emphasis, endings, and dynamic changes.",
      "調声は音程や発音を修正するだけの作業ではありません。合成歌声に説得力のある感情や歌唱意図を与えることが重要です。同じ歌詞でも、旋律、リズム、強弱、声質、息づかい、フレーズの組み立てによって、優しくも力強くも表現できます。このレッスンでは、フレーズ、アクセント、語尾、ダイナミクスの作り方を学びます。"
    ]),
    sections: [
      lessonSection(
        "phrase-and-breath",
        [
          "短语、呼吸与音乐方向",
          "Phrases, Breath, and Musical Direction",
          "フレーズ・ブレス・音楽的な方向性"
        ],
        [
          [
            "演唱通常不是一串彼此独立的音符，而是由具有方向感的乐句组成。乐句可以逐渐走向高潮，也可以在较长的音符上放松。调声时，先判断一句歌词从哪里开始、在哪里形成重点、在哪里结束，再决定音符之间的力度和音色变化。",
            "Singing is usually organized into phrases rather than isolated notes. A phrase may build toward a climax or relax on a longer note. Before editing parameters, identify where the phrase begins, where its emphasis occurs, and where it resolves. Then shape dynamics and tone across the phrase.",
            "歌唱は独立したノートの連続ではなく、方向性を持つフレーズによって構成されます。フレーズはクライマックスへ向かって盛り上がることも、長い音で落ち着くこともあります。パラメーターを編集する前に、フレーズの始まり、中心となる部分、終わりを把握しましょう。"
          ],
          [
            "真实歌手需要换气，合成歌声也需要合理的呼吸空间。可以通过短暂的休止、音量变化、气声或音色变化暗示呼吸，但不应在每个句子之间机械地插入相同长度的停顿。呼吸安排应服从歌词语义、速度和旋律。",
            "Human singers need to breathe, and synthesized vocals also benefit from believable breathing space. Short rests, volume changes, breathiness, or timbral changes can suggest breathing. Avoid inserting identical pauses mechanically between every line; breathing should follow the lyric, tempo, and melody.",
            "人間の歌手には呼吸が必要であり、合成歌声にも自然な息継ぎの余地が必要です。短い休符、音量変化、ブレス感や声質の変化で呼吸を表現できます。ただし、すべての行に同じ長さの休止を機械的に入れるのではなく、歌詞やテンポ、旋律に合わせて考えましょう。"
          ]
        ],
        {
          title: [
            "乐句设计示例",
            "Phrase-shaping example",
            "フレーズ作りの例"
          ],
          lines: [
            [
              "第一小节：保持较轻的力度，建立叙述感。",
              "Bar 1: Keep the delivery light to establish a narrative tone.",
              "1小節目：軽めの強弱で語りかける雰囲気を作る。"
            ],
            [
              "第二小节：随着旋律上行，逐渐增强力度。",
              "Bar 2: Gradually increase intensity as the melody rises.",
              "2小節目：旋律の上昇に合わせて少しずつ力強くする。"
            ],
            [
              "第三小节：在最高音附近形成情绪重点。",
              "Bar 3: Place the emotional emphasis near the melodic peak.",
              "3小節目：旋律の最高音付近に感情の中心を置く。"
            ],
            [
              "第四小节：适当放松并自然结束，不要突然截断。",
              "Bar 4: Relax and resolve naturally instead of cutting off abruptly.",
              "4小節目：少し力を抜き、突然切らずに自然に終える。"
            ]
          ]
        }
      ),
      lessonSection(
        "stress-and-articulation",
        [
          "重音、语气与歌词重点",
          "Stress, Intention, and Lyric Emphasis",
          "アクセント・意図・歌詞の強調"
        ],
        [
          [
            "重音不等于单纯把音量调大。一个词或音节可以通过更明确的起音、更长的时值、更亮的音色或更明显的音高方向获得强调。应先理解歌词中真正重要的词，再决定使用哪一种表达方式。",
            "Emphasis does not simply mean making a note louder. A word or syllable can stand out through a clearer onset, longer duration, brighter timbre, or more directed pitch movement. First identify the meaningful words in the lyric, then choose an appropriate expressive technique.",
            "アクセントは単に音量を大きくすることではありません。明確な発音の開始、長めの音価、明るい声質、はっきりした音高の動きでも、言葉や音節を強調できます。まず歌詞の中で重要な言葉を見つけ、その後で表現方法を選びましょう。"
          ],
          [
            "语气还取决于上下文。同一个音符如果出现在疑问句、请求或坚定宣告中，表达方式可能完全不同。可以结合句子的语义、旋律走向和节奏重心，调整起音、时值与句尾，而不是给整段歌声统一套用一种情绪。",
            "Intention also depends on context. The same note may communicate very different things in a question, a request, or a firm declaration. Use the lyric's meaning, melodic contour, and rhythmic emphasis to shape the onset, duration, and ending instead of applying one emotion uniformly to an entire passage.",
            "語気は文脈にも左右されます。同じノートでも、疑問、依頼、強い宣言では表現が異なります。歌詞の意味、旋律の動き、リズム上の重心を考慮して、発音の開始や長さ、語尾を調整しましょう。曲全体に同じ感情を一律に適用するのは避けます。"
          ]
        ],
        {
          title: [
            "同一句歌词的不同语气",
            "Different intentions for the same lyric",
            "同じ歌詞で異なる意図を表す"
          ],
          lines: [
            [
              "温柔：较轻的起音、平稳的力度和柔和的音色。",
              "Gentle: A soft onset, steady dynamics, and a mellow tone.",
              "優しい表現：柔らかな語頭、安定した強弱、穏やかな声質。"
            ],
            [
              "坚定：清晰的起音、稳定的节奏和明确的重音。",
              "Determined: Clear articulation, steady rhythm, and deliberate emphasis.",
              "力強い表現：明確な発音、安定したリズム、意図的なアクセント。"
            ],
            [
              "犹豫：适当延迟、较弱的起音和不那么确定的语气。",
              "Hesitant: Slightly delayed timing, softer onsets, and less assertive delivery.",
              "ためらう表現：わずかなタイミングの遅れ、弱めの語頭、控えめな歌い方。"
            ]
          ]
        }
      ),
      lessonSection(
        "endings-and-dynamics",
        [
          "句尾处理与动态层次",
          "Phrase Endings and Dynamic Shape",
          "語尾の処理とダイナミクス"
        ],
        [
          [
            "句尾决定乐句如何收束。可以自然减弱、保持力度、轻微延长，或在音乐需要时干净地结束。处理时要考虑下一句是否紧接着开始、伴奏是否继续，以及歌词是否需要保持清晰。不要把所有长音都处理成相同的渐弱。",
            "Phrase endings determine how a musical thought resolves. A note may gently fade, maintain its intensity, extend slightly, or end cleanly when the music requires it. Consider whether the next phrase begins immediately, whether the accompaniment continues, and whether the lyric must remain intelligible. Do not make every sustained note fade in the same way.",
            "語尾はフレーズの収まり方を決めます。自然に弱める、強さを保つ、少し長く伸ばす、音楽に合わせて明確に終えるなどの方法があります。次のフレーズ、伴奏の動き、歌詞の聞き取りやすさを考慮し、すべてのロングトーンを同じように減衰させないようにしましょう。"
          ],
          [
            "动态是随时间变化的表现，而不是单一的音量数值。可以让一句话从轻到强，再在结尾放松；也可以在副歌保持较高能量，并通过音色、气声和重音制造层次。修改时应小范围试听，避免突然跳变、削波或破坏伴奏平衡。",
            "Dynamics describe how expression changes over time, not one fixed volume value. A phrase may grow from soft to strong and relax at its ending; a chorus may maintain high energy while timbre, breathiness, and emphasis create internal contrast. Make small edits and listen carefully to avoid abrupt jumps, clipping, or an imbalance with the accompaniment.",
            "ダイナミクスは一つの音量値ではなく、時間とともに変化する表現です。弱く始めて強くなり、語尾で落ち着くフレーズもあれば、サビ全体のエネルギーを保ちながら声質やブレス、アクセントで変化をつける方法もあります。急激な変化やクリッピング、伴奏とのバランス崩れに注意しましょう。"
          ]
        ],
        {
          title: [
            "长音的三种处理方式",
            "Three ways to shape a sustained note",
            "ロングトーンの三つの処理"
          ],
          lines: [
            [
              "渐弱：适合温柔收束或段落结束。",
              "Fade down: Useful for gentle resolution or the end of a section.",
              "減衰：穏やかな収束やセクションの終わりに適する。"
            ],
            [
              "保持：适合需要稳定能量的高潮音。",
              "Sustain: Useful for a climactic note that needs consistent energy.",
              "維持：安定したエネルギーが必要なクライマックスに適する。"
            ],
            [
              "先增强再放松：适合具有方向感的情绪表达。",
              "Build then release: Useful for an expressive note with a clear arc.",
              "強めてから緩める：方向性のある感情表現に適する。"
            ]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["先规划乐句方向，再调整参数。", "Plan the phrase direction before editing parameters.", "パラメーターを編集する前にフレーズの方向性を考える。"],
      ["重音可以来自时值、起音、音色和音高，不只是音量。", "Emphasis can come from duration, onset, timbre, and pitch, not only volume.", "アクセントは音量だけでなく、長さ・語頭・声質・音高でも作れる。"],
      ["呼吸与停顿应符合歌词和音乐结构。", "Breaths and pauses should follow the lyric and musical structure.", "ブレスや休止は歌詞と音楽構成に合わせる。"],
      ["句尾与动态需要有变化，避免机械地重复同一种处理。", "Vary phrase endings and dynamics instead of repeating one mechanical treatment.", "語尾とダイナミクスに変化をつけ、機械的な処理を繰り返さない。"]
    ]),
    activity: {
      title: lessonText([
        "为一段四小节旋律设计情绪",
        "Design an emotional arc for a four-bar melody",
        "4小節の旋律に感情の流れを作る"
      ]),
      instructions: lessonList([
        [
          "选择一段四小节旋律，并写下歌词想表达的情绪。",
          "Choose a four-bar melody and write down the emotion the lyric should convey.",
          "4小節の旋律を選び、歌詞で伝えたい感情を書き出す。"
        ],
        [
          "标记乐句起点、重点音、换气位置和句尾。",
          "Mark the phrase start, emphasized note, breathing point, and ending.",
          "フレーズの始まり、強調する音、ブレス位置、語尾を記す。"
        ],
        [
          "制作一个基础版本和一个情绪更明显的版本，比较两者。",
          "Create a neutral version and a more expressive version, then compare them.",
          "基本版と感情を強調した版を作り、二つを比較する。"
        ]
      ]),
      reflection: lessonText([
        "哪一种修改最明显地改变了情绪？它是否仍然保持歌词清晰、节奏自然并与伴奏协调？",
        "Which edit changed the emotion most clearly? Does the result still preserve lyric clarity, natural timing, and balance with the accompaniment?",
        "どの編集が感情を最も明確に変えましたか。歌詞の明瞭さ、自然なタイミング、伴奏とのバランスは保たれていますか。"
      ])
    },
    quiz: [
      lessonQuestion(
        ["设计歌声乐句时，最合理的第一步是什么？", "What is the most useful first step when shaping a vocal phrase?", "歌声のフレーズを作るとき、最初に行うとよいことは何ですか？"],
        [
          ["先把所有音符音量调到最大", "Set every note to maximum volume", "すべてのノートの音量を最大にする"],
          ["先理解乐句方向、重点和结束位置", "Identify the phrase direction, emphasis, and ending", "フレーズの方向性、重点、終わりを把握する"],
          ["删除所有休止符", "Delete every rest", "すべての休符を削除する"],
          ["给每个音符添加相同的颤音", "Add identical vibrato to every note", "すべてのノートに同じビブラートを加える"]
        ],
        1,
        ["先理解音乐结构，才能决定力度、呼吸和音色如何变化。", "Understanding the musical structure first helps determine dynamics, breathing, and timbral changes.", "音楽構成を先に理解することで、強弱やブレス、声質の変化を適切に決められます。"]
      ),
      lessonQuestion(
        ["以下哪一种做法最能体现重音不只是音量变化？", "Which choice best demonstrates that emphasis is more than a volume change?", "アクセントが音量変化だけではないことを最もよく示す方法はどれですか？"],
        [
          ["只把所有音符都调大", "Increase the volume of every note", "すべてのノートの音量を上げる"],
          ["只提高整首歌的母带响度", "Increase the mastering loudness of the whole song", "曲全体のマスタリング音量だけを上げる"],
          ["结合更清晰的起音、时值和音色突出关键词", "Emphasize key words through clearer onsets, duration, and timbre", "明確な語頭、音価、声質を組み合わせて重要な言葉を強調する"],
          ["把所有音符量化到同一个长度", "Quantize every note to the same duration", "すべてのノートを同じ長さに量子化する"]
        ],
        2,
        ["重音可以通过多种音乐参数共同形成，不必只依赖音量。", "Emphasis can be created through several musical parameters rather than volume alone.", "アクセントは音量だけでなく、複数の音楽的要素を組み合わせて作れます。"]
      ),
      lessonQuestion(
        ["为什么不应该在每句歌词后都机械地加入相同长度的停顿？", "Why should you avoid adding an identical pause after every lyric line?", "なぜすべての歌詞の後に同じ長さの休止を機械的に入れるべきではないのですか？"],
        [
          ["因为停顿会让音频文件变成 MIDI", "Because pauses turn an audio file into MIDI", "休止を入れるとオーディオファイルがMIDIになるから"],
          ["因为停顿只能出现在副歌", "Because pauses can only occur in choruses", "休止はサビにしか置けないから"],
          ["因为所有歌声引擎都不支持停顿", "Because no vocal engine supports pauses", "すべての歌声エンジンが休止に対応していないから"],
          ["因为呼吸和停顿应符合语义、节奏与乐句", "Because breathing and pauses should follow meaning, rhythm, and phrasing", "ブレスや休止は意味・リズム・フレーズに合わせる必要があるから"]
        ],
        3,
        ["自然的呼吸位置取决于歌词、旋律和音乐结构，而不是固定模板。", "Natural breathing points depend on lyrics, melody, and musical structure rather than a fixed template.", "自然なブレス位置は固定のテンプレートではなく、歌詞・旋律・音楽構成によって決まります。"]
      ),
      lessonQuestion(
        ["处理长音时，哪种原则最合理？", "Which principle is most appropriate when shaping a sustained note?", "ロングトーンを処理するとき、最も適切な考え方はどれですか？"],
        [
          ["所有长音都必须快速渐弱", "Every sustained note must fade quickly", "すべてのロングトーンを素早く減衰させる"],
          ["根据情绪、段落和伴奏决定保持、渐弱或增强", "Choose sustain, fade, or build according to emotion, section, and accompaniment", "感情・セクション・伴奏に応じて維持・減衰・増強を選ぶ"],
          ["所有长音都必须加入最大颤音", "Every sustained note must use maximum vibrato", "すべてのロングトーンに最大のビブラートを加える"],
          ["只根据音符颜色决定处理方式", "Choose the treatment only from the note color", "ノートの色だけで処理方法を決める"]
        ],
        1,
        ["长音的动态形状应服务于音乐表达，不存在适用于所有场景的单一规则。", "The dynamic shape of a sustained note should serve the musical expression; no single treatment fits every situation.", "ロングトーンの強弱変化は音楽表現に合わせて決めます。すべての場面に当てはまる一つの方法はありません。"]
      )
    ]
  },
  {
    id: "multilingual-vocal-tuning",
    introduction: lessonText([
      "不同语言的歌声合成不仅需要不同的歌词文本，还涉及音系、音节结构、重音、声调和歌声库支持。中文需要注意声调与连续语流，日语需要理解 mora 和拍节感，英语则需要处理重读、弱读、连读和复杂辅音组合。本课将学习如何根据语言特点调校歌声，并理解不同软件与歌声库之间的差异。",
      "Multilingual vocal synthesis involves more than entering lyrics in different scripts. It requires attention to phonology, syllable structure, stress, tone, and voicebank support. Mandarin requires attention to lexical tones and connected speech; Japanese relies on mora timing and rhythmic organization; English involves stress, reduction, linking, and complex consonant clusters. This lesson explains how to tune vocals for different languages and account for differences between software and voicebanks.",
      "多言語の歌声合成では、異なる文字の歌詞を入力するだけでなく、音韻、音節構造、アクセント、声調、歌声ライブラリの対応を考える必要があります。中国語では声調と連続した発話、日本語ではモーラと拍の感覚、英語では強勢・弱形・連結・複雑な子音群が重要です。このレッスンでは、言語ごとの調声とソフトウェアや歌声ライブラリの違いを学びます。"
    ]),
    sections: [
      lessonSection(
        "mandarin-tones",
        [
          "中文声调与旋律",
          "Mandarin Tones and Melody",
          "中国語の声調と旋律"
        ],
        [
          [
            "普通话的声调具有区别词义的作用。调声时，不能只把汉字转换成拼音或音素，还要考虑旋律是否支持词语原本的声调走向。旋律与声调发生冲突时，听者可能难以辨认歌词，因此应结合上下文、音高轮廓和语流进行试听。",
            "Mandarin tones can distinguish word meanings. Tuning requires more than converting characters into pinyin or phonemes: consider whether the melody supports the lexical tone contour. When melody and tone strongly conflict, lyrics may become harder to recognize, so evaluate the phrase in context and listen to its pitch movement in connected speech.",
            "普通話の声調は語の意味を区別する役割を持ちます。漢字をピンインや音素に変換するだけでなく、旋律が本来の声調の動きを支えているかを考えましょう。旋律と声調が大きく衝突すると歌詞が聞き取りにくくなるため、文脈と連続した発話の中で音高の動きを確認します。"
          ],
          [
            "实际歌曲中，旋律音高、语速、情绪和连读会共同影响声调的听感。不要机械地要求每个音符都复制字典中的声调曲线；应优先保证词语可辨识、语句自然，并在不破坏旋律的前提下减少明显冲突。",
            "In real songs, melodic pitch, tempo, emotion, and connected speech all affect how tones are perceived. Do not force every note to reproduce a dictionary tone contour mechanically. Prioritize word intelligibility and natural phrasing while reducing strong conflicts without damaging the melody.",
            "実際の楽曲では、旋律の音高、テンポ、感情、音の連結が声調の聞こえ方に影響します。すべてのノートに辞書的な声調曲線を機械的に当てはめる必要はありません。旋律を損なわず、語の識別と自然なフレーズを優先しましょう。"
          ]
        ],
        {
          title: [
            "中文调声检查示例",
            "Mandarin tuning checklist",
            "中国語の調声チェック例"
          ],
          lines: [
            [
              "先确认汉字、拼音和目标发音是否一致。",
              "Check that the characters, pinyin, and intended pronunciation match.",
              "漢字・ピンイン・意図した発音が一致しているか確認する。"
            ],
            [
              "检查旋律是否让关键字的声调变得难以辨认。",
              "Check whether the melody makes important lexical tones difficult to recognize.",
              "旋律によって重要な語の声調が分かりにくくなっていないか確認する。"
            ],
            [
              "结合整句试听，不只孤立检查单个音符。",
              "Listen to the complete phrase instead of checking isolated notes only.",
              "個々のノートだけでなく、文全体を通して試聴する。"
            ]
          ]
        }
      ),
      lessonSection(
        "japanese-mora-and-english-stress",
        [
          "日语 mora 与英语重音",
          "Japanese Mora and English Stress",
          "日本語のモーラと英語の強勢"
        ],
        [
          [
            "日语的 mora（拍）是组织发音节奏的重要单位。普通假名通常对应一拍，而促音「っ」、拨音「ん」和长音中的第二拍也会占据时间。输入歌词时，要注意这些单位的时长和边界，避免把促音或长音挤压得过短，导致节奏和发音不自然。",
            "The Japanese mora is an important unit of rhythmic organization. Ordinary kana generally represent one mora, while the small っ, the moraic ん, and the second part of a long vowel also occupy timing. When entering lyrics, preserve these durations and boundaries so that gemination and long vowels do not become unnaturally compressed.",
            "日本語のモーラは発音のリズムを組み立てる重要な単位です。通常の仮名はおおむね一モーラに対応し、小さい「っ」、撥音「ん」、長音の後半も時間を占めます。歌詞入力では、それらの長さと境界を保ち、促音や長音が不自然に短くならないようにしましょう。"
          ],
          [
            "英语通常具有词重音和句子重音。非重读音节可能弱化，元音也可能出现较短或较集中的发音。若把每个音节都唱得同样强、同样清晰，英语歌词可能显得生硬。应结合单词重音、辅音群、连读和语句重点调整音符时值与发音。",
            "English uses both lexical and sentence stress. Unstressed syllables may be reduced, and their vowels may be shorter or more centralized. If every syllable is sung with equal strength and clarity, English lyrics can sound stiff. Shape note duration and articulation around word stress, consonant clusters, linking, and sentence emphasis.",
            "英語には単語の強勢と文の強勢があります。強勢のない音節では母音が弱化し、短く中央寄りに発音されることがあります。すべての音節を同じ強さ、同じ明瞭さで歌うと不自然になりやすいため、単語の強勢、子音群、音の連結、文の重点に合わせて音価と発音を調整しましょう。"
          ]
        ],
        {
          title: [
            "日语与英语的节奏观察",
            "Comparing Japanese and English timing",
            "日本語と英語のタイミング比較"
          ],
          lines: [
            [
              "日语「がっこう」：注意「っ」所占据的促音时长。",
              "Japanese 'gakkou': Preserve the timing occupied by the small っ.",
              "日本語「がっこう」：「っ」が占める促音の時間を保つ。"
            ],
            [
              "日语「きょう」：注意长音相关的拍节长度。",
              "Japanese 'kyou': Preserve the timing associated with the long vowel.",
              "日本語「きょう」：長音に関係する拍の長さを保つ。"
            ],
            [
              "英语 'computer'：注意词重音，不要平均强调所有音节。",
              "English 'computer': Respect lexical stress instead of emphasizing every syllable equally.",
              "英語 'computer'：すべての音節を同じように強調せず、単語の強勢を意識する。"
            ]
          ]
        }
      ),
      lessonSection(
        "voicebank-and-engine-differences",
        [
          "歌声库、音素支持与软件差异",
          "Voicebanks, Phoneme Support, and Software Differences",
          "歌声ライブラリ・音素対応・ソフトウェアの違い"
        ],
        [
          [
            "不同歌声库可能使用不同的录音方式、音素集合、语言扩展和发音规则。即使两个歌声库都标注支持同一种语言，它们对辅音、元音、连读和外来语的表现也可能不同。应先查看歌声库实际支持的语言与发音范围，再决定歌词输入和音素编辑方法。",
            "Voicebanks may use different recording methods, phoneme inventories, language extensions, and pronunciation rules. Even two voicebanks advertised for the same language may handle consonants, vowels, linking, and loanwords differently. Check the actual language and pronunciation coverage of the voicebank before choosing lyric-entry and phoneme-editing methods.",
            "歌声ライブラリによって、収録方式、音素セット、言語拡張、発音規則は異なります。同じ言語に対応すると表示されていても、子音・母音・連結・外来語の表現が異なる場合があります。歌詞入力や音素編集の方法を決める前に、実際の対応言語と発音範囲を確認しましょう。"
          ],
          [
            "VOCALOID、Synthesizer V、ACE Studio 等の工具在界面、引擎、歌声库格式和表达参数方面各有差异。某个软件中的参数名称、菜单位置或自动发音行为，不一定能直接套用到其他软件。应以当前版本的官方说明和具体歌声库能力为准，并通过渲染试听验证结果。",
            "Tools such as VOCALOID, Synthesizer V, and ACE Studio differ in interfaces, engines, voicebank formats, and expression controls. A parameter name, menu location, or automatic pronunciation behavior in one application should not be assumed to work identically in another. Consult the current documentation and the specific voicebank's capabilities, then verify the rendered result by listening.",
            "VOCALOID、Synthesizer V、ACE Studio などのツールは、画面構成、エンジン、歌声ライブラリ形式、表現パラメーターがそれぞれ異なります。あるソフトのパラメーター名、メニュー位置、自動発音の動作を別のソフトにもそのまま当てはめられるとは限りません。現在の公式説明と歌声ライブラリの機能を確認し、レンダリング結果を試聴して判断しましょう。"
          ]
        ],
        {
          title: [
            "跨软件工作流示例",
            "Example of a cross-application workflow",
            "複数ソフトを使うワークフローの例"
          ],
          lines: [
            [
              "确认目标歌声库支持目标语言及所需音素。",
              "Confirm that the target voicebank supports the language and required phonemes.",
              "使用する歌声ライブラリが対象言語と必要な音素に対応しているか確認する。"
            ],
            [
              "检查歌词识别结果，并修正错误的音素分配。",
              "Check lyric recognition and correct incorrect phoneme assignments.",
              "歌詞の認識結果を確認し、誤った音素割り当てを修正する。"
            ],
            [
              "渲染后试听辅音、元音、节奏和整句可懂度。",
              "After rendering, listen for consonants, vowels, timing, and phrase intelligibility.",
              "レンダリング後、子音・母音・タイミング・文全体の聞き取りやすさを確認する。"
            ]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["中文调声要兼顾声调、旋律和连续语流。", "Mandarin tuning must balance lexical tones, melody, and connected speech.", "中国語の調声では声調・旋律・連続した発話を考慮する。"],
      ["日语 mora 会影响拍节时长，促音、拨音和长音都需要留出时间。", "Japanese mora timing matters; gemination, moraic nasals, and long vowels need appropriate duration.", "日本語のモーラの長さは重要で、促音・撥音・長音に適切な時間が必要。"],
      ["英语需要关注词重音、句子重音、弱读和辅音群。", "English tuning requires attention to lexical stress, sentence stress, reduction, and consonant clusters.", "英語の調声では単語・文の強勢、弱形、子音群に注意する。"],
      ["软件和歌声库的语言支持及参数行为并不完全相同。", "Language support and parameter behavior differ across software and voicebanks.", "ソフトウェアや歌声ライブラリによって言語対応とパラメーターの動作は異なる。"]
    ]),
    activity: {
      title: lessonText([
        "制作一段多语言歌声对比",
        "Create a multilingual vocal comparison",
        "多言語の歌声を比較する"
      ]),
      instructions: lessonList([
        [
          "选择一小段适合演唱的中文、日语或英语歌词，并确认歌声库支持该语言。",
          "Choose a short singable lyric in Mandarin, Japanese, or English and confirm that the voicebank supports it.",
          "歌いやすい短い中国語・日本語・英語の歌詞を選び、歌声ライブラリの対応を確認する。"
        ],
        [
          "检查音素、音节或 mora 的分配，并标记语言中的重音或声调重点。",
          "Check phoneme, syllable, or mora assignments and mark important stress or tone features.",
          "音素・音節・モーラの割り当てを確認し、強勢や声調の重要な部分を記す。"
        ],
        [
          "渲染并试听，记录发音、节奏和歌词可懂度方面的问题，再进行一次修订。",
          "Render and listen, note issues with pronunciation, timing, and intelligibility, then revise once.",
          "レンダリングして試聴し、発音・タイミング・歌詞の聞き取りやすさの問題を記録して修正する。"
        ]
      ]),
      reflection: lessonText([
        "哪一种语言特征最需要你手动调整？问题来自歌词输入、音素分配、歌声库支持，还是旋律本身？",
        "Which language feature required the most manual adjustment? Did the issue come from lyric entry, phoneme assignment, voicebank support, or the melody itself?",
        "どの言語的特徴に最も手動調整が必要でしたか。問題は歌詞入力、音素割り当て、歌声ライブラリの対応、それとも旋律自体にありましたか。"
      ])
    },
    quiz: [
      lessonQuestion(
        ["普通话歌声调校时，为什么需要关注声调？", "Why should lexical tones be considered when tuning Mandarin vocals?", "中国語の歌声を調声するとき、なぜ声調に注意する必要がありますか？"],
        [
          ["声调只决定伴奏速度", "Tones determine only the accompaniment tempo", "声調は伴奏のテンポだけを決めるから"],
          ["声调可以区别词义，旋律冲突可能降低歌词可辨识度", "Tones can distinguish word meanings, and melodic conflicts may reduce intelligibility", "声調は語の意味を区別し、旋律との衝突で歌詞が聞き取りにくくなることがあるから"],
          ["所有中文歌曲都必须使用同一条声调曲线", "All Mandarin songs must use the same tone curve", "すべての中国語曲に同じ声調カーブが必要だから"],
          ["声调只影响混响", "Tones affect only reverb", "声調はリバーブだけに影響するから"]
        ],
        1,
        ["普通话声调具有区别词义的作用，但实际演唱还要结合旋律与语流判断。", "Mandarin tones distinguish word meanings, but their realization must also be considered in the context of melody and connected speech.", "普通話の声調は語の意味を区別しますが、実際の歌唱では旋律や連続した発話も考慮する必要があります。"]
      ),
      lessonQuestion(
        ["日语中的 mora（拍）为什么对调声重要？", "Why is the Japanese mora important in vocal tuning?", "日本語のモーラが調声で重要なのはなぜですか？"],
        [
          ["它决定音频采样率", "It determines the audio sample rate", "オーディオのサンプルレートを決めるから"],
          ["它只表示歌词的书写颜色", "It only indicates the text color of lyrics", "歌詞の文字色だけを示すから"],
          ["它影响发音节奏，促音、拨音和长音需要占据相应时间", "It shapes pronunciation timing, and gemination, moraic nasals, and long vowels need appropriate duration", "発音のリズムを形作り、促音・撥音・長音に適切な時間が必要だから"],
          ["每个日语单词都必须只有两个 mora", "Every Japanese word must contain exactly two mora", "日本語の単語はすべて二モーラでなければならないから"]
        ],
        2,
        ["mora 是日语节奏组织的重要单位，时长安排会影响发音自然度。", "The mora is an important unit of Japanese rhythm, and its timing affects natural pronunciation.", "モーラは日本語のリズムを組み立てる重要な単位であり、その長さは自然な発音に影響します。"]
      ),
      lessonQuestion(
        ["如果英语歌声听起来每个音节都一样强，最应该检查什么？", "If English vocals make every syllable sound equally strong, what should you check first?", "英語の歌声ですべての音節が同じ強さに聞こえる場合、まず何を確認すべきですか？"],
        [
          ["词重音、句子重音与弱读", "Lexical stress, sentence stress, and reduction", "単語の強勢・文の強勢・弱形"],
          ["显示器亮度", "Monitor brightness", "モニターの明るさ"],
          ["音频文件的封面图片", "The audio file's cover image", "オーディオファイルのジャケット画像"],
          ["所有音符的颜色", "The color of every note", "すべてのノートの色"]
        ],
        0,
        ["英语的重读与弱读帮助组织语言节奏和语义重点，不能把所有音节平均处理。", "English stress and reduction organize linguistic rhythm and meaning; syllables should not all be treated identically.", "英語の強勢と弱形は言語のリズムや意味の重点を作るため、すべての音節を同じように処理すべきではありません。"]
      ),
      lessonQuestion(
        ["把一个合成歌声软件的参数名称和菜单位置直接套用到另一个软件，为什么不可靠？", "Why is it unreliable to copy parameter names and menu locations directly from one vocal synthesis application to another?", "ある歌声合成ソフトのパラメーター名やメニュー位置を別のソフトにそのまま当てはめるのが不確実なのはなぜですか？"],
        [
          ["所有软件的界面和引擎完全相同", "All applications have identical interfaces and engines", "すべてのソフトの画面とエンジンが完全に同じだから"],
          ["歌声库不会影响发音", "Voicebanks never affect pronunciation", "歌声ライブラリは発音に影響しないから"],
          ["不同软件和歌声库的引擎、参数和语言支持可能不同", "Engines, parameters, and language support may differ between applications and voicebanks", "ソフトウェアや歌声ライブラリによってエンジン・パラメーター・言語対応が異なる場合があるから"],
          ["所有软件都只能处理英语", "All applications can process only English", "すべてのソフトが英語しか処理できないから"]
        ],
        2,
        ["不同产品和版本的功能并不完全一致，应查看当前文档并试听实际渲染结果。", "Features are not identical across products and versions; consult current documentation and listen to the rendered result.", "製品やバージョンによって機能は異なるため、現在の説明を確認し、実際のレンダリング結果を試聴しましょう。"]
      )
    ]
  },

// STAGE 5 — MUSIC PRODUCTION

{
  id: "daw-basics-and-workflow",
  introduction: lessonText([
    "DAW（数字音频工作站）是录制、编辑、编排、混音和导出音乐的核心环境。本课将介绍工程结构、轨道管理与可靠的制作流程。",
    "A digital audio workstation (DAW) is the central environment for recording, editing, arranging, mixing, and exporting music. This lesson introduces project structure, track management, and a reliable workflow.",
    "DAW（デジタル・オーディオ・ワークステーション）は、録音・編集・編曲・ミックス・書き出しを行う中心的な環境です。プロジェクト構造と制作の基本的な流れを学びます。"
  ]),
  sections: [
    lessonSection(
      "project-structure",
      ["工程与素材管理", "Projects and Asset Management", "プロジェクトと素材の管理"],
      [
        ["DAW 工程通常保存轨道、音符或音频片段、插件设置、自动化和混音状态。工程文件可能引用外部音频，因此应使用统一的项目文件夹，并确认素材没有丢失。", "A DAW project usually stores tracks, MIDI or audio clips, plug-in settings, automation, and mix state. Because projects may reference external audio, use a consistent project folder and check that assets are not missing.", "DAWのプロジェクトには、トラック、MIDIやオーディオのクリップ、プラグイン設定、オートメーション、ミックス状態などが保存されます。外部素材への参照が切れないよう、統一したフォルダーで管理しましょう。"],
        ["为工程使用清晰的命名规则，例如歌曲名、版本和日期。重要阶段另存版本；不要把所有素材随意放在桌面或临时目录。", "Use clear names for projects, including song, version, and date. Save milestone versions, and avoid scattering assets across the desktop or temporary folders.", "曲名・バージョン・日付などを含む分かりやすい名前を付け、重要な段階で別バージョンを保存します。素材をデスクトップや一時フォルダーに散らばらせないことも大切です。"]
      ],
      {
        title: ["工程文件夹示例", "Example Project Folder", "プロジェクトフォルダーの例"],
        lines: [
          ["Song_Project / Audio / MIDI / Exports", "Song_Project / Audio / MIDI / Exports", "Song_Project / Audio / MIDI / Exports"],
          ["工程、录音、MIDI 与最终导出分开管理", "Keep the project, recordings, MIDI, and final exports organized separately", "プロジェクト・録音・MIDI・最終書き出しを分けて管理"]
        ]
      }
    ),
    lessonSection(
      "tracks-and-routing",
      ["轨道、总线与信号路径", "Tracks, Buses, and Signal Flow", "トラック・バス・信号の流れ"],
      [
        ["音频轨道承载录音或音频素材，MIDI 轨道通常发送演奏数据给虚拟乐器。总线可以汇集多个轨道，便于统一处理鼓组、和声或人声。", "Audio tracks hold recordings or audio clips, while MIDI tracks usually send performance data to virtual instruments. Buses combine tracks for shared processing, such as drums, backing vocals, or harmonies.", "オーディオトラックには録音や音声素材を置き、MIDIトラックは通常、演奏データをソフト音源へ送ります。バスを使うとドラムやコーラスなどをまとめて処理できます。"],
        ["检查轨道输出是否指向正确的总线或主输出。留意静音、独奏、监听和录音准备状态，避免因路由错误而听不到声音。", "Check that each track routes to the intended bus or master output. Pay attention to mute, solo, monitoring, and record-arm states so routing mistakes do not make tracks disappear.", "各トラックの出力先が正しいバスやマスターになっているか確認します。ミュート・ソロ・モニター・録音待機の状態にも注意しましょう。"]
      ],
      {
        title: ["简单信号路径", "A Simple Signal Path", "基本的な信号経路"],
        lines: [
          ["人声轨道 → 人声总线 → 主输出", "Vocal track → Vocal bus → Master output", "ボーカルトラック → ボーカルバス → マスター出力"],
          ["多个鼓轨道 → 鼓组总线 → 主输出", "Multiple drum tracks → Drum bus → Master output", "複数のドラムトラック → ドラムバス → マスター出力"]
        ]
      }
    ),
    lessonSection(
      "workflow-and-backups",
      ["制作流程与备份", "Workflow and Backups", "制作の流れとバックアップ"],
      [
        ["先整理素材和节拍，再完成主要编曲；随后录制或制作人声，进入编辑、混音和导出。每个阶段都应回听整体，而不是只关注单条轨道。", "Organize assets and tempo first, then complete the main arrangement. Record or produce vocals next, followed by editing, mixing, and export. Review the whole song at every stage instead of focusing only on isolated tracks.", "最初に素材とテンポを整理し、主要なアレンジを完成させます。その後ボーカルを制作し、編集・ミックス・書き出しへ進みます。各段階で個別トラックだけでなく曲全体を確認しましょう。"],
        ["定期保存并保留可回退版本。备份应包含工程文件和引用的音频素材；重要项目可再保存到另一块磁盘或可信的云端位置。", "Save regularly and keep versions that can be restored. Backups should include both the project file and referenced audio assets; important projects can also be copied to another drive or trusted cloud location.", "定期的に保存し、戻せるバージョンを残します。バックアップにはプロジェクトファイルだけでなく参照する音声素材も含め、重要な作品は別のドライブや信頼できるクラウドにも保存しましょう。"]
      ],
    )
  ],
  keyTakeaways: {
    "zh-CN": ["DAW 工程可能引用外部素材，必须管理完整项目文件夹。", "音频轨道与 MIDI 轨道承载的数据不同。", "总线能集中处理多个相关轨道。", "分阶段保存和备份可以降低工程损坏风险。"],
    en: ["A DAW project may reference external assets, so manage the complete project folder.", "Audio and MIDI tracks carry different kinds of data.", "Buses allow shared processing of related tracks.", "Milestone saves and backups reduce the risk of project loss."],
    ja: ["DAWプロジェクトは外部素材を参照する場合があるため、フォルダー全体を管理します。", "オーディオトラックとMIDIトラックでは扱うデータが異なります。", "バスを使うと関連トラックをまとめて処理できます。", "段階的な保存とバックアップでデータ消失のリスクを減らせます。"]
  },
  activity: {
    title: lessonText(["建立一个整洁的 DAW 工程", "Build an Organized DAW Project", "整理されたDAWプロジェクトを作る"]),
    instructions: {
      "zh-CN": ["创建一个新工程并设置合适的节拍与速度。", "建立鼓、贝斯、和弦、主旋律和人声轨道，并使用清晰名称。", "将相关轨道分配到总线，保存工程并复制一份备份。"],
      en: ["Create a project and set an appropriate meter and tempo.", "Create drum, bass, chord, lead, and vocal tracks with clear names.", "Route related tracks to buses, save the project, and make a backup copy."],
      ja: ["新しいプロジェクトを作り、拍子とテンポを設定します。", "ドラム・ベース・コード・メロディー・ボーカルのトラックを作り、分かりやすい名前を付けます。", "関連トラックをバスへ送り、保存してバックアップを作成します。"]
    },
    reflection: lessonText(["如果把工程交给另一位制作人，哪些素材或说明还需要补充？", "If another producer received your project, what assets or notes would they still need?", "別の制作者にプロジェクトを渡すとしたら、どの素材や説明を追加する必要がありますか？"])
  },
  quiz: [
    lessonQuestion(["DAW 工程最适合用来保存什么？", "What is a DAW project primarily used to store?", "DAWプロジェクトには主に何を保存しますか？"], [
      ["轨道、片段与制作设置", "Tracks, clips, and production settings", "トラック・クリップ・制作設定"],
      ["只有最终 MP3 文件", "Only the final MP3 file", "最終MP3ファイルだけ"],
      ["显示器亮度", "Monitor brightness", "モニターの明るさ"],
      ["电脑桌面壁纸", "Desktop wallpaper", "デスクトップの壁紙"]
    ], 0, ["工程保存制作结构与设置，可能还会引用外部素材。", "A project stores production structure and settings and may reference external assets.", "プロジェクトには制作構造や設定が保存され、外部素材を参照することもあります。"]),
    lessonQuestion(["MIDI 轨道通常发送什么？", "What does a MIDI track usually send?", "MIDIトラックは通常何を送りますか？"], [
      ["演奏与控制数据", "Performance and control data", "演奏・コントロールデータ"],
      ["扬声器中的空气", "Air from the speakers", "スピーカーから出る空気"],
      ["最终母带音频", "Final mastered audio", "最終マスタリング音声"],
      ["视频帧", "Video frames", "映像フレーム"]
    ], 0, ["MIDI 描述音符和演奏控制信息，本身不是录制好的声音。", "MIDI describes notes and performance controls; it is not recorded audio itself.", "MIDIは音符や演奏制御を記述するもので、録音済みの音声そのものではありません。"]),
    lessonQuestion(["总线最常见的用途是什么？", "What is a common use of a bus?", "バスの一般的な用途は何ですか？"], [
      ["集中处理多个相关轨道", "Process multiple related tracks together", "複数の関連トラックをまとめて処理する"],
      ["删除所有音频", "Delete all audio", "すべての音声を削除する"],
      ["改变屏幕分辨率", "Change screen resolution", "画面解像度を変える"],
      ["自动修复歌词", "Automatically repair lyrics", "歌詞を自動修正する"]
    ], 0, ["总线可以让相关轨道共享效果和音量控制。", "A bus lets related tracks share effects and level control.", "バスを使うと関連トラックでエフェクトや音量調整を共有できます。"]),
    lessonQuestion(["为什么要备份完整工程文件夹？", "Why back up the complete project folder?", "なぜプロジェクトフォルダー全体をバックアップするのですか？"], [
      ["避免外部素材丢失或链接失效", "To prevent missing or unlinked external assets", "外部素材の紛失やリンク切れを防ぐため"],
      ["让歌曲自动变快", "To make the song play faster automatically", "曲を自動的に速くするため"],
      ["提高显示器刷新率", "To increase monitor refresh rate", "モニターのリフレッシュレートを上げるため"],
      ["改变音阶", "To change the musical scale", "音階を変えるため"]
    ], 0, ["只备份工程文件可能遗漏工程引用的音频素材。", "Backing up only the project file may omit referenced audio assets.", "プロジェクトファイルだけでは、参照している音声素材が含まれない場合があります。"])
  ]
},
{
  id: "midi-and-audio",
  introduction: lessonText([
    "MIDI 与音频是音乐制作中两种不同的数据形式。理解它们的区别，有助于选择正确的录制、编辑和导出方式。",
    "MIDI and audio are two different forms of data in music production. Understanding the distinction helps you choose the right recording, editing, and export methods.",
    "MIDIとオーディオは、音楽制作における異なるデータ形式です。その違いを理解すると、録音・編集・書き出しの方法を適切に選べます。"
  ]),
  sections: [
    lessonSection("midi-data", ["MIDI 记录什么", "What MIDI Records", "MIDIが記録するもの"], [
      ["MIDI 通常记录音符编号、起止时间、力度、控制器和演奏事件。它描述演奏意图，而不是某个固定音色的波形。", "MIDI typically records note numbers, timing, velocity, controllers, and performance events. It describes performance instructions rather than the waveform of a fixed sound.", "MIDIには通常、ノート番号、開始・終了時刻、ベロシティ、コントローラーなどが記録されます。特定の音色の波形ではなく、演奏の指示を表します。"],
      ["同一段 MIDI 可以驱动不同虚拟乐器，因此听起来可能完全不同。音色由接收 MIDI 的乐器或音源决定。", "The same MIDI passage can drive different virtual instruments and sound completely different. The receiving instrument or sound source determines the timbre.", "同じMIDIデータでも、異なるソフト音源で再生すると音色は大きく変わります。音色はMIDIを受け取る楽器や音源によって決まります。"]
    ], { title: ["MIDI 事件示例", "Example MIDI Events", "MIDIイベントの例"], lines: [["音符：C4；力度：90；时长：1 拍", "Note: C4; velocity: 90; duration: 1 beat", "ノート：C4、ベロシティ：90、長さ：1拍"], ["这些信息本身不包含 C4 的录音波形", "These events do not contain a recording waveform of C4", "この情報自体にはC4の録音波形は含まれません"]] }),
    lessonSection("audio-waveform", ["数字音频记录什么", "What Digital Audio Records", "デジタルオーディオが記録するもの"], [
      ["数字音频由一系列采样值表示声音随时间的变化。麦克风录音、虚拟乐器渲染后的声音都可以成为音频。", "Digital audio represents changes in sound over time as a sequence of sample values. Microphone recordings and rendered virtual instruments can both become audio.", "デジタルオーディオは、時間に沿った音の変化をサンプル値の列で表します。マイク録音もソフト音源のレンダリング結果もオーディオになります。"],
      ["音频片段可以剪切、淡入淡出和处理，但通常不像 MIDI 那样直接修改其中每个音符的音高和力度。", "Audio clips can be cut, faded, and processed, but individual notes are not usually edited as directly as they are in MIDI.", "オーディオクリップはカットやフェード、エフェクト処理ができますが、MIDIのように個々のノートの音高やベロシティを直接編集することは通常できません。"]
    ], { title: ["同一旋律的两种形式", "Two Forms of the Same Melody", "同じメロディーの二つの形式"], lines: [["MIDI：可重新指定音色与音符力度", "MIDI: change the instrument and note velocities", "MIDI：音色やノートのベロシティを変更できる"], ["音频：保存已经渲染出的实际声音", "Audio: stores the sound that has already been rendered", "オーディオ：すでにレンダリングされた音を保存する"]] }),
    lessonSection("when-to-use", ["何时使用 MIDI，何时使用音频", "When to Use MIDI or Audio", "MIDIとオーディオの使い分け"], [
      ["需要频繁修改音符、速度和虚拟乐器时，保留 MIDI 更灵活。需要录制真实演奏、处理采样或交付最终声音时，音频更直接。", "Keep MIDI when you expect to change notes, timing, or virtual instruments. Audio is more direct for recording live performances, working with samples, or delivering finished sound.", "ノート・タイミング・ソフト音源を頻繁に変更する場合はMIDIを残すと柔軟です。生演奏の録音やサンプルの編集、完成音声の納品にはオーディオが適しています。"],
      ["制作中可以同时保留 MIDI 和音频：保存可编辑的源数据，再将重要轨道渲染为音频，以便兼容或减轻实时处理负担。", "You can keep both MIDI and audio: preserve editable source data, then render important tracks to audio for compatibility or reduced real-time processing.", "制作中はMIDIとオーディオの両方を残せます。編集可能な元データを保存し、必要なトラックをオーディオ化すると互換性や処理負荷の面で便利です。"]
    ])
  ],
  keyTakeaways: {
    "zh-CN": ["MIDI 是演奏与控制事件，不是音频波形。", "音频保存实际渲染的声音。", "MIDI 更适合修改音符与音源。", "音频与 MIDI 可以在同一工程中并存。"],
    en: ["MIDI contains performance and control events, not an audio waveform.", "Audio stores rendered sound.", "MIDI is useful for changing notes and instruments.", "Audio and MIDI can coexist in one project."],
    ja: ["MIDIは演奏・制御イベントであり、音声波形ではありません。", "オーディオはレンダリングされた音を保存します。", "MIDIはノートや音源の変更に便利です。", "一つのプロジェクトでオーディオとMIDIを併用できます。"]
  },
  activity: {
    title: lessonText(["比较 MIDI 与音频", "Compare MIDI and Audio", "MIDIとオーディオを比較する"]),
    instructions: {
      "zh-CN": ["用虚拟乐器录入一段四小节旋律。", "将旋律导出或渲染为音频。", "修改 MIDI 中一个音符，再比较两种形式的编辑方式。"],
      en: ["Enter a four-bar melody using a virtual instrument.", "Export or render the melody as audio.", "Change one MIDI note and compare the editing workflows."],
      ja: ["ソフト音源で4小節のメロディーを入力します。", "メロディーをオーディオとして書き出すかレンダリングします。", "MIDIのノートを一つ変更し、二つの編集方法を比較します。"]
    },
    reflection: lessonText(["哪些修改在 MIDI 中更容易完成？哪些操作必须针对音频进行？", "Which edits are easier in MIDI, and which operations require working with audio?", "MIDIの方が簡単な編集は何ですか？オーディオで行う必要がある操作は何ですか？"])
  },
  quiz: [
    lessonQuestion(["MIDI 文件通常包含什么？", "What does a MIDI file usually contain?", "MIDIファイルには通常何が含まれますか？"], [["音符和演奏控制事件", "Notes and performance control events", "ノートと演奏制御イベント"], ["麦克风录制的波形", "A microphone-recorded waveform", "マイクで録音した波形"], ["扬声器的实体结构", "The physical structure of speakers", "スピーカーの物理構造"], ["视频画面", "Video frames", "映像フレーム"]], 0, ["MIDI 描述演奏事件，不包含固定音色的音频波形。", "MIDI describes performance events, not a fixed audio waveform.", "MIDIは演奏イベントを記述し、固定音色の音声波形は含みません。"]),
    lessonQuestion(["决定 MIDI 播放音色的通常是什么？", "What usually determines the sound of MIDI playback?", "MIDI再生の音色を通常決めるものは何ですか？"], [["接收 MIDI 的乐器或音源", "The instrument or sound source receiving the MIDI", "MIDIを受け取る楽器や音源"], ["文件扩展名的大小写", "The capitalization of the file extension", "拡張子の大文字・小文字"], ["显示器尺寸", "Monitor size", "モニターの大きさ"], ["工程文件夹颜色", "Project folder color", "プロジェクトフォルダーの色"]], 0, ["音源根据 MIDI 事件生成实际声音。", "The sound source generates audio from MIDI events.", "音源がMIDIイベントから実際の音を生成します。"]),
    lessonQuestion(["哪种情况更适合保留 MIDI？", "When is it more useful to keep MIDI?", "どのような場合にMIDIを残すと便利ですか？"], [["还需要修改音符和虚拟乐器", "You still need to edit notes and virtual instruments", "ノートやソフト音源を変更する必要がある"], ["只需要播放最终音频", "You only need to play the final audio", "最終オーディオを再生するだけでよい"], ["要保存一张封面图片", "You need to save cover artwork", "ジャケット画像を保存したい"], ["要更改屏幕亮度", "You need to change screen brightness", "画面の明るさを変更したい"]], 0, ["MIDI 保留了可编辑的音符与控制数据。", "MIDI preserves editable note and control data.", "MIDIには編集可能なノートや制御データが残ります。"]),
    lessonQuestion(["把虚拟乐器渲染成音频后，得到的是什么？", "What do you get when a virtual instrument is rendered to audio?", "ソフト音源をオーディオにレンダリングすると何が得られますか？"], [["声音的数字音频数据", "Digital audio data representing the sound", "音を表すデジタルオーディオデータ"], ["自动生成的歌词", "Automatically generated lyrics", "自動生成された歌詞"], ["新的 MIDI 乐器", "A new MIDI instrument", "新しいMIDI楽器"], ["音符名称列表 בלבד", "Only a list of note names", "音名の一覧だけ"]], 0, ["渲染会将音源生成的声音转换为音频数据。", "Rendering converts the sound produced by the instrument into audio data.", "レンダリングによって音源の音がオーディオデータに変換されます。"])
  ]
},
{
  id: "digital-audio-formats",
  introduction: lessonText([
    "数字音频由采样率、位深、声道数和文件编码等因素共同描述。本课将解释这些参数如何影响录音、处理和交付。",
    "Digital audio is described by factors such as sample rate, bit depth, channel count, and file encoding. This lesson explains how these parameters affect recording, processing, and delivery.",
    "デジタルオーディオは、サンプルレート・ビット深度・チャンネル数・ファイル形式などで表されます。録音・処理・納品への影響を学びます。"
  ]),
  sections: [
    lessonSection("sample-rate", ["采样率", "Sample Rate", "サンプルレート"], [
      ["采样率表示每秒测量声音振幅的次数，单位是 Hz。44.1 kHz 表示每秒 44,100 次采样，48 kHz 常见于视频和影视制作。", "Sample rate is the number of times per second that a signal is measured, expressed in hertz. 44.1 kHz means 44,100 samples per second; 48 kHz is common in video and film workflows.", "サンプルレートは1秒間に音の振幅を測定する回数で、Hzで表します。44.1 kHzは毎秒44,100回、48 kHzは映像制作でよく使われます。"],
      ["更高采样率会增加数据量和处理需求，但并不意味着作品必然更好听。录制和导出时应遵循项目与交付规范。", "A higher sample rate increases data and processing requirements, but does not automatically make a production sound better. Follow the project's and delivery platform's specifications.", "サンプルレートを上げるとデータ量と処理負荷が増えますが、必ず音質が良くなるわけではありません。制作や納品の仕様に合わせましょう。"]
    ], { title: ["常见采样率", "Common Sample Rates", "一般的なサンプルレート"], lines: [["44.1 kHz：常见于音乐发行", "44.1 kHz: common in music distribution", "44.1 kHz：音楽配信で一般的"], ["48 kHz：常见于视频制作", "48 kHz: common in video production", "48 kHz：映像制作で一般的"]] }),
    lessonSection("bit-depth", ["位深与动态范围", "Bit Depth and Dynamic Range", "ビット深度とダイナミックレンジ"], [
      ["位深决定每个采样值可用的量化精度。录音时使用 24-bit 可以提供较大的数字余量，便于在不接近满刻度的情况下录制。", "Bit depth determines the quantization precision available for each sample. Recording at 24-bit provides substantial digital headroom, making it practical to record without approaching full scale.", "ビット深度は各サンプル値の量子化精度を決めます。24-bit録音では十分なデジタル余裕を確保しやすく、最大値ぎりぎりで録音する必要がありません。"],
      ["0 dBFS 是数字系统的满刻度上限。超过它可能产生削波失真；录音和混音时应留出余量，而不是追求每个峰值都达到 0 dBFS。", "0 dBFS is the full-scale limit in a digital system. Exceeding it can cause clipping; leave headroom during recording and mixing rather than forcing every peak to reach 0 dBFS.", "0 dBFSはデジタルシステムの最大値です。超えるとクリッピングが起こる可能性があります。録音やミックスでは余裕を残しましょう。"]
    ]),
    lessonSection("formats-and-delivery", ["文件格式与抖动", "File Formats and Dither", "ファイル形式とディザ"], [
      ["WAV 和 AIFF 常用于无损 PCM 音频；FLAC 可以无损压缩；MP3、AAC 等有损编码会通过数据压缩减小文件。选择格式时要考虑质量、兼容性和用途。", "WAV and AIFF commonly store lossless PCM audio; FLAC provides lossless compression; MP3 and AAC use lossy compression to reduce file size. Choose formats based on quality, compatibility, and purpose.", "WAVやAIFFは一般に非圧縮PCM、FLACは可逆圧縮、MP3やAACは非可逆圧縮です。音質・互換性・用途を考えて形式を選びます。"],
      ["当最终导出需要降低位深时，适当的 dither 可以帮助降低量化失真。通常在最终位深转换时使用一次，不应把它当作音量增强工具。", "When reducing bit depth for final delivery, appropriate dither can help reduce quantization distortion. It is generally applied once during final bit-depth conversion, not as a loudness tool.", "最終書き出しでビット深度を下げる際、適切なディザは量子化歪みを軽減する助けになります。通常は最終変換時に一度使い、音量を上げる道具とは考えません。"]
    ])
  ],
  keyTakeaways: {
    "zh-CN": ["采样率表示每秒采样次数。", "位深影响量化精度与噪声表现。", "0 dBFS 是数字满刻度上限。", "WAV、FLAC 与 MP3 的压缩方式不同，降低位深时可考虑 dither。"],
    en: ["Sample rate is the number of samples per second.", "Bit depth affects quantization precision and noise performance.", "0 dBFS is the digital full-scale limit.", "WAV, FLAC, and MP3 use different storage or compression methods; consider dither when reducing bit depth."],
    ja: ["サンプルレートは1秒あたりのサンプル数です。", "ビット深度は量子化精度やノイズ特性に関係します。", "0 dBFSはデジタルの最大値です。", "WAV・FLAC・MP3では保存方式が異なり、ビット深度を下げる際はディザを検討します。"]
  },
  activity: {
    title: lessonText(["比较音频导出设置", "Compare Audio Export Settings", "オーディオ書き出し設定を比較する"]),
    instructions: {
      "zh-CN": ["准备一段 44.1 kHz 或 48 kHz 的工程。", "分别导出 WAV 和 MP3，并比较文件大小。", "观察 16-bit 与 24-bit 设置的差异，并记录交付用途。"],
      en: ["Prepare a project at 44.1 or 48 kHz.", "Export WAV and MP3 versions and compare their file sizes.", "Compare 16-bit and 24-bit settings and note the intended delivery use."],
      ja: ["44.1 kHzまたは48 kHzのプロジェクトを用意します。", "WAVとMP3を書き出し、ファイルサイズを比較します。", "16-bitと24-bitの設定を比較し、用途を記録します。"]
    },
    reflection: lessonText(["为什么不能只看采样率或位深，就判断一个音频文件的整体质量？", "Why can't you judge an audio file's overall quality from sample rate or bit depth alone?", "なぜサンプルレートやビット深度だけで音声ファイル全体の品質を判断できないのでしょうか？"])
  },
  quiz: [
    lessonQuestion(["44.1 kHz 表示什么？", "What does 44.1 kHz mean?", "44.1 kHzは何を意味しますか？"], [["每秒 44,100 次采样", "44,100 samples per second", "毎秒44,100回のサンプリング"], ["每秒 44.1 个音符", "44.1 notes per second", "毎秒44.1個の音符"], ["44.1-bit 位深", "44.1-bit depth", "44.1-bitのビット深度"], ["44.1 个声道", "44.1 channels", "44.1チャンネル"],], 0, ["kHz 是采样率的单位，44.1 kHz 即每秒 44,100 次采样。", "kHz is a sample-rate unit; 44.1 kHz means 44,100 samples per second.", "kHzはサンプルレートの単位で、44.1 kHzは毎秒44,100回です。"]),
    lessonQuestion(["0 dBFS 通常代表什么？", "What does 0 dBFS represent?", "0 dBFSは通常何を表しますか？"], [["数字系统的满刻度上限", "The digital full-scale limit", "デジタルシステムの最大値"], ["绝对静音", "Absolute silence", "完全な無音"], ["最低可听频率", "The lowest audible frequency", "可聴周波数の下限"], ["立体声宽度", "Stereo width", "ステレオの広がり"],], 0, ["0 dBFS 是数字信号可达到的满刻度边界。", "0 dBFS is the full-scale boundary of a digital signal.", "0 dBFSはデジタル信号の最大値です。"]),
    lessonQuestion(["24-bit 录音的一个常见优势是什么？", "What is a common advantage of 24-bit recording?", "24-bit録音の一般的な利点は何ですか？"], [["提供更大的量化精度与录音余量", "Provides greater quantization precision and recording flexibility", "量子化精度が高く、録音時の余裕を確保しやすい"], ["自动修正所有音准", "Automatically corrects all pitch", "すべての音程を自動修正する"], ["一定让文件更小", "Always makes files smaller", "必ずファイルが小さくなる"], ["增加 MIDI 音符数量", "Increases the number of MIDI notes", "MIDIノート数を増やす"],], 0, ["较高位深提供更细的量化精度，但不会自动修复录音问题。", "Higher bit depth provides finer quantization, but does not automatically fix recording problems.", "高いビット深度は量子化精度を高めますが、録音上の問題を自動修正するものではありません。"]),
    lessonQuestion(["FLAC 的主要特点是什么？", "What is a key characteristic of FLAC?", "FLACの主な特徴は何ですか？"], [["无损压缩", "Lossless compression", "可逆圧縮"], ["必然比 WAV 音质差", "It is necessarily lower quality than WAV", "必ずWAVより音質が悪い"], ["只保存 MIDI", "It stores only MIDI", "MIDIだけを保存する"], ["只能单声道", "It supports mono only", "モノラルのみ対応"],], 0, ["FLAC 通过无损压缩减小文件，解码后可恢复原始音频数据。", "FLAC reduces file size with lossless compression and can restore the original audio data.", "FLACは可逆圧縮でファイルサイズを小さくし、元の音声データを復元できます。"])
  ]
},
{
  id: "equalization",
  introduction: lessonText([
    "均衡器（EQ）通过调整不同频率区域的电平来改变声音的音色与清晰度。本课将学习频段、滤波器和有目的的均衡方法。",
    "An equalizer (EQ) changes tone and clarity by adjusting the level of different frequency regions. This lesson covers frequency ranges, filters, and purposeful equalization.",
    "イコライザー（EQ）は、周波数帯域ごとのレベルを調整して音色や明瞭さを変えます。周波数帯域・フィルター・目的に応じたEQの使い方を学びます。"
  ]),
  sections: [
    lessonSection("frequency-ranges", ["频率区域与听感", "Frequency Ranges and Perception", "周波数帯域と聴感"], [
      ["低频影响重量感与基础，高中频区域常影响主体清晰度和存在感，高频则可能带来空气感、亮度，也可能增加刺耳感。频段的实际听感取决于音源。", "Low frequencies contribute weight and foundation; midrange areas often affect clarity and presence; high frequencies can add air and brightness but may also sound harsh. The result depends on the source.", "低域は重さや土台、中高域は明瞭さや存在感、高域は空気感や明るさに関係しますが、刺さる音になることもあります。実際の聴感は音源によって異なります。"],
      ["不要把频段划分当作绝对规则。先识别问题发生在哪里，再用耳朵判断调整是否真的改善了整体。", "Do not treat frequency ranges as absolute rules. Identify where the problem occurs, then use listening to decide whether the change improves the whole mix.", "周波数帯域の分類を絶対的な規則と考えないでください。問題の位置を見つけ、変更がミックス全体を本当に改善するか耳で判断します。"]
    ], { title: ["EQ 调整示例", "EQ Adjustment Example", "EQ調整の例"], lines: [["低频隆隆声：尝试高通滤波，但先确认是否影响主体", "Low-frequency rumble: try a high-pass filter, checking that it does not remove useful body", "低域の不要な振動：ハイパスを試し、必要な厚みまで削らないか確認"], ["刺耳共振：用较窄的频带定位后谨慎衰减", "Harsh resonance: locate it with a narrower band, then attenuate carefully", "耳障りな共振：狭い帯域で位置を探し、慎重に下げる"]] }),
    lessonSection("filters-and-bands", ["滤波器与参数", "Filters and Parameters", "フィルターとパラメーター"], [
      ["高通滤波器削弱截止频率以下的成分，低通滤波器削弱截止频率以上的成分。钟形滤波器可提升或衰减某个频率附近的区域。", "A high-pass filter attenuates content below its cutoff, while a low-pass filter attenuates content above it. A bell filter boosts or cuts a region around a selected frequency.", "ハイパスフィルターはカットオフ以下、ローパスフィルターはカットオフ以上を弱めます。ベル型フィルターは指定周波数付近をブーストまたはカットします。"],
      ["频率决定调整位置，增益决定提升或衰减量，Q 值影响带宽。较高 Q 通常代表较窄的调整范围，但具体行为取决于 EQ 类型。", "Frequency selects the target area, gain sets the boost or cut, and Q affects bandwidth. A higher Q usually means a narrower range, though behavior depends on the EQ design.", "周波数は調整位置、ゲインは増減量、Qは帯域幅に関係します。一般にQが高いほど狭い範囲になりますが、EQの設計によって挙動は異なります。"]
    ]),
    lessonSection("subtractive-and-context", ["减法均衡与整体判断", "Subtractive EQ and Context", "減算EQと全体での判断"], [
      ["减法 EQ 是通过适度衰减问题频率改善平衡，而不是把所有不喜欢的频率都挖掉。过度削减会让声音变薄或失去个性。", "Subtractive EQ uses controlled cuts to improve balance; it does not mean removing every frequency you dislike. Excessive cuts can make a sound thin or lifeless.", "減算EQは問題のある周波数を適度に下げてバランスを整える方法で、気に入らない帯域をすべて削ることではありません。削りすぎると音が薄くなります。"],
      ["在独奏状态下找到问题后，必须回到完整混音中确认。EQ 调整前后应尽量匹配响度，避免把更响误认为更好。", "After finding a problem in solo, return to the full mix to confirm the result. Match loudness before and after EQ so that louder is not mistaken for better.", "ソロで問題を探した後は、必ず全体のミックスで確認します。EQ前後の音量をできるだけ揃え、大きい音を良い音と誤認しないようにしましょう。"]
    ])
  ],
  keyTakeaways: {
    "zh-CN": ["EQ 调整频率区域的电平。", "频率、增益与 Q 值共同决定滤波效果。", "高通和低通分别削弱截止点一侧的频率。", "应在完整混音中以匹配响度的方式比较 EQ。"],
    en: ["EQ adjusts the level of frequency regions.", "Frequency, gain, and Q shape the filter response.", "High-pass and low-pass filters attenuate opposite sides of a cutoff.", "Compare EQ at matched loudness in the full mix."],
    ja: ["EQは周波数帯域ごとのレベルを調整します。", "周波数・ゲイン・Qによってフィルターの特性が決まります。", "ハイパスとローパスはカットオフの反対側を弱めます。", "音量を揃えて全体のミックスで比較しましょう。"]
  },
  activity: {
    title: lessonText(["为人声制作基础 EQ", "Create a Basic Vocal EQ", "ボーカルの基本EQを作る"]),
    instructions: {
      "zh-CN": ["选择一段人声录音并先听原始版本。", "尝试高通滤波，确认是否去除了无用低频。", "谨慎处理一个共振或浑浊区域，再与原声匹配音量比较。"],
      en: ["Choose a vocal recording and listen to the unprocessed version first.", "Try a high-pass filter and check whether it removes unwanted low frequencies.", "Carefully address one resonant or muddy area, then compare at matched loudness."],
      ja: ["ボーカル録音を選び、最初に未処理の音を聴きます。", "ハイパスを試し、不要な低域が除去できているか確認します。", "共振または濁りを一つ慎重に調整し、音量を揃えて比較します。"]
    },
    reflection: lessonText(["你的 EQ 是否改善了人声在伴奏中的位置？有没有因为削减过多而失去厚度？", "Did your EQ improve the vocal's place in the instrumental, or did excessive cuts remove useful body?", "EQによってボーカルの伴奏内での位置は改善しましたか？削りすぎて厚みを失っていませんか？"])
  },
  quiz: [
    lessonQuestion(["EQ 的主要作用是什么？", "What is the main function of EQ?", "EQの主な役割は何ですか？"], [["调整不同频率区域的电平", "Adjust levels in different frequency regions", "周波数帯域ごとのレベルを調整する"], ["改变 MIDI 音符编号", "Change MIDI note numbers", "MIDIノート番号を変更する"], ["自动添加歌词", "Automatically add lyrics", "歌詞を自動追加する"], ["调整视频帧率", "Adjust video frame rate", "映像のフレームレートを調整する"]], 0, ["EQ 通过频率相关的增益变化改变音色与平衡。", "EQ changes tone and balance through frequency-dependent gain.", "EQは周波数に応じたゲイン調整で音色とバランスを変えます。"]),
    lessonQuestion(["高通滤波器主要削弱什么？", "What does a high-pass filter mainly attenuate?", "ハイパスフィルターは主に何を弱めますか？"], [["截止频率以下的成分", "Content below its cutoff", "カットオフ周波数より低い成分"], ["截止频率以上的全部成分", "All content above its cutoff", "カットオフ周波数より高いすべての成分"], ["所有立体声信息", "All stereo information", "すべてのステレオ情報"], ["MIDI 控制事件", "MIDI control events", "MIDIコントロールイベント"]], 0, ["高通滤波器让高于截止点的内容通过，并削弱较低频率。", "A high-pass filter passes content above its cutoff and attenuates lower frequencies.", "ハイパスはカットオフより高い成分を通し、低い周波数を弱めます。"]),
    lessonQuestion(["Q 值通常影响什么？", "What does Q usually affect?", "Q値は通常何に影響しますか？"], [["滤波带宽", "Filter bandwidth", "フィルターの帯域幅"], ["歌曲 BPM", "Song BPM", "曲のBPM"], ["音频声道数量", "Audio channel count", "オーディオのチャンネル数"], ["歌词语言", "Lyric language", "歌詞の言語"]], 0, ["Q 值影响调整区域的宽窄。", "Q affects how narrow or wide the adjusted frequency region is.", "Q値は調整する周波数範囲の広さに関係します。"]),
    lessonQuestion(["为什么要在完整混音中确认 EQ？", "Why should EQ be checked in the full mix?", "なぜEQをミックス全体で確認する必要がありますか？"], [["独奏时听起来好的调整未必适合整体", "An adjustment that sounds good in solo may not fit the whole mix", "ソロで良く聞こえる調整が全体に合うとは限らない"], ["完整混音会自动删除 EQ", "The full mix automatically deletes EQ", "全体ミックスではEQが自動削除される"], ["EQ 只能用于鼓组", "EQ can only be used on drums", "EQはドラムにしか使えない"], ["独奏会改变采样率", "Solo changes the sample rate", "ソロにするとサンプルレートが変わる"]], 0, ["频率之间会互相遮蔽，必须在歌曲整体中判断调整结果。", "Frequency masking and arrangement context mean the result must be judged in the full song.", "周波数のマスキングやアレンジとの関係があるため、曲全体で判断する必要があります。"])
  ]
},
{
  id: "compression-and-dynamics",
  introduction: lessonText([
    "压缩器通过控制超过阈值的信号来改变动态范围，也可以塑造声音的冲击感、持续感和稳定程度。本课将解释关键参数及其音乐用途。",
    "A compressor controls signals above a threshold to change dynamic range. It can also shape punch, sustain, and consistency. This lesson explains its key parameters and musical uses.",
    "コンプレッサーは、しきい値を超える信号を制御してダイナミックレンジを変えます。音のアタック感・サステイン・安定感も調整できます。"
  ]),
  sections: [
    lessonSection("compression-purpose", ["动态范围与压缩", "Dynamic Range and Compression", "ダイナミックレンジとコンプレッション"], [
      ["动态范围描述较响与较轻部分之间的电平差异。压缩器在信号超过阈值后按设定比例减少增益变化，使电平更受控制。", "Dynamic range describes the level difference between louder and quieter parts. Once a signal exceeds the threshold, a compressor reduces gain according to its ratio.", "ダイナミックレンジは、大きな音と小さな音のレベル差を表します。信号がしきい値を超えると、コンプレッサーはレシオに応じてゲイン変化を抑えます。"],
      ["压缩并不等于自动变响。压缩后可以通过补偿增益调整输出电平，但应避免削波并保持自然动态。", "Compression does not automatically make audio louder. Makeup gain can raise the output afterward, but avoid clipping and preserve useful dynamics.", "コンプレッション自体が自動的に音量を上げるわけではありません。メイクアップゲインで出力を調整できますが、クリッピングを避け、必要なダイナミクスを残しましょう。"]
    ], { title: ["压缩的基本概念", "Basic Compression Concept", "コンプレッションの基本"], lines: [["输入超过阈值 → 按比例减少增益", "Input exceeds threshold → gain is reduced according to the ratio", "入力がしきい値を超える → レシオに応じてゲインを抑える"], ["压缩量会随输入电平与参数而变化", "The amount of compression depends on input level and settings", "圧縮量は入力レベルと設定によって変化する"]] }),
    lessonSection("compressor-controls", ["阈值、比例与时间参数", "Threshold, Ratio, and Timing", "しきい値・レシオ・時間設定"], [
      ["Threshold 决定压缩从何处开始；Ratio 决定超过阈值的信号被压缩的程度。较高比例通常产生更明显的动态控制。", "Threshold determines where compression begins; ratio determines how strongly signals above it are reduced. A higher ratio generally creates stronger dynamic control.", "Thresholdは圧縮が始まる位置、Ratioはしきい値を超えた信号をどれほど抑えるかを決めます。レシオが高いほど一般に制御が強くなります。"],
      ["Attack 决定压缩器响应的速度，Release 决定压缩器恢复的时间。过快的 Attack 可能削弱瞬态，过慢的 Release 可能让声音持续受到压缩。", "Attack controls how quickly compression responds, while release controls recovery time. An overly fast attack can soften transients; an overly slow release can keep the signal compressed too long.", "Attackは圧縮の反応速度、Releaseは回復時間を決めます。Attackが速すぎるとトランジェントが弱まり、Releaseが遅すぎると圧縮が長く続く場合があります。"]
    ], { title: ["参数的作用", "What the Controls Do", "各パラメーターの役割"], lines: [["Threshold：开始压缩的位置；Ratio：压缩比例", "Threshold: starting level; Ratio: compression amount", "Threshold：圧縮開始レベル、Ratio：圧縮比"], ["Attack / Release：响应与恢复时间", "Attack / Release: response and recovery time", "Attack / Release：反応と回復の時間"]] }),
    lessonSection("musical-compression", ["音乐性压缩与过度处理", "Musical Compression and Overprocessing", "音楽的なコンプレッションと過剰処理"], [
      ["鼓组可以使用压缩塑造瞬态和持续感，人声可以借助适度压缩控制句子间的音量差。不同音源不应套用同一组固定参数。", "Compression can shape transients and sustain in drums, or control level differences between vocal phrases. Different sources should not be forced into one fixed setting.", "ドラムではトランジェントやサステインを整え、ボーカルではフレーズ間の音量差を抑えるために使えます。音源ごとに適切な設定は異なります。"],
      ["过度压缩可能让声音失去冲击力、呼吸感和自然变化。应结合增益衰减表、听感和完整编曲判断，而不是只追求更大的压缩数值。", "Overcompression can remove punch, breathing room, and natural movement. Use gain-reduction meters, listening, and the full arrangement rather than chasing large compression numbers.", "圧縮しすぎると迫力・余裕・自然な変化が失われます。大きな圧縮量だけを追わず、ゲインリダクションメーターと聴感、アレンジ全体で判断しましょう。"]
    ])
  ],
  keyTakeaways: {
    "zh-CN": ["压缩器控制超过阈值的信号。", "Threshold 和 Ratio 决定压缩起点与程度。", "Attack 与 Release 影响压缩的时间行为。", "压缩应服务于音乐表达，避免过度处理。"],
    en: ["A compressor controls signals above its threshold.", "Threshold and ratio determine when and how strongly compression occurs.", "Attack and release shape its timing behavior.", "Compression should serve musical expression rather than be overused."],
    ja: ["コンプレッサーはしきい値を超えた信号を制御します。", "ThresholdとRatioが圧縮の開始点と強さを決めます。", "AttackとReleaseは時間的な挙動を決めます。", "過剰に使わず、音楽表現のために活用しましょう。"]
  },
  activity: {
    title: lessonText(["为鼓组或人声设置压缩", "Compress a Drum or Vocal Track", "ドラムまたはボーカルにコンプレッションをかける"]),
    instructions: {
      "zh-CN": ["选择鼓组或人声轨道，先听未压缩版本。", "逐步调整 Threshold 和 Ratio，观察增益衰减。", "调整 Attack 与 Release，再匹配输出音量进行对比。"],
      en: ["Choose a drum or vocal track and listen without compression first.", "Adjust threshold and ratio gradually while observing gain reduction.", "Shape attack and release, then compare at matched output loudness."],
      ja: ["ドラムまたはボーカルトラックを選び、最初に未処理の音を聴きます。", "ゲインリダクションを見ながらThresholdとRatioを少しずつ調整します。", "AttackとReleaseを整え、出力音量を揃えて比較します。"]
    },
    reflection: lessonText(["压缩是否改善了稳定性或冲击感？是否损失了瞬态和自然动态？", "Did compression improve consistency or punch? Did it sacrifice transients or natural dynamics?", "コンプレッションによって安定感や迫力は改善しましたか？トランジェントや自然なダイナミクスは失われていませんか？"])
  },
  quiz: [
    lessonQuestion(["压缩器通常在什么情况下开始产生压缩？", "When does a compressor usually begin compressing?", "コンプレッサーは通常どのようなときに圧縮を始めますか？"], [["信号超过阈值", "When the signal exceeds the threshold", "信号がしきい値を超えたとき"], ["工程保存时", "When the project is saved", "プロジェクトを保存したとき"], ["采样率改变时", "When sample rate changes", "サンプルレートが変わったとき"], ["MIDI 文件关闭时", "When a MIDI file closes", "MIDIファイルを閉じたとき"]], 0, ["Threshold 定义压缩开始作用的电平。", "Threshold defines the level at which compression begins.", "Thresholdは圧縮が始まるレベルを定義します。"]),
    lessonQuestion(["Ratio 主要决定什么？", "What does ratio mainly determine?", "Ratioは主に何を決めますか？"], [["超过阈值后的压缩程度", "The amount of compression above the threshold", "しきい値を超えた信号の圧縮量"], ["歌曲调号", "The song key signature", "曲の調号"], ["立体声声道数", "The number of stereo channels", "ステレオのチャンネル数"], ["音频文件名称", "The audio filename", "オーディオファイル名"]], 0, ["Ratio 决定输入超过阈值后输出变化的比例。", "Ratio determines how output changes relative to input above the threshold.", "Ratioはしきい値を超えた入力に対する出力の変化率を決めます。"]),
    lessonQuestion(["Attack 参数影响什么？", "What does the attack control affect?", "Attackは何に影響しますか？"], [["压缩器响应的速度", "How quickly the compressor responds", "コンプレッサーの反応速度"], ["音符名称", "Note names", "音名"], ["歌曲长度", "Song duration", "曲の長さ"], ["文件格式", "File format", "ファイル形式"]], 0, ["Attack 控制压缩器开始响应信号的时间行为。", "Attack controls the timing of the compressor's response.", "Attackはコンプレッサーが反応する時間を制御します。"]),
    lessonQuestion(["为什么应避免过度压缩？", "Why should overcompression be avoided?", "なぜ過剰なコンプレッションを避けるべきですか？"], [["可能损失瞬态与自然动态", "It can remove transients and natural dynamics", "トランジェントや自然なダイナミクスが失われる可能性がある"], ["一定会增加 MIDI 音符", "It always adds MIDI notes", "必ずMIDIノートが増える"], ["会改变歌曲语言", "It changes the song language", "曲の言語が変わる"], ["会提高屏幕亮度", "It increases screen brightness", "画面の明るさが上がる"]], 0, ["压缩过度会让声音失去冲击力和自然变化。", "Excessive compression can reduce punch and natural movement.", "過剰な圧縮は迫力や自然な変化を損なうことがあります。"])
  ]
},
{
  id: "reverb-and-delay",
  introduction: lessonText([
    "混响与延迟通过时间维度的反射和重复来塑造空间感与节奏感。本课将学习两种效果的差异、常用参数和编曲中的使用方法。",
    "Reverb and delay shape space and rhythmic feel through reflections and repetitions over time. This lesson explores their differences, common controls, and musical uses.",
    "リバーブとディレイは、時間的な反射や繰り返しによって空間感やリズム感を作ります。二つの効果の違いと基本設定を学びます。"
  ]),
  sections: [
    lessonSection("reverb", ["混响与空间", "Reverb and Space", "リバーブと空間"], [
      ["混响模拟声音在空间中经过墙壁和物体反射后形成的密集尾音。它可以让干声听起来位于房间、厅堂或其他空间中。", "Reverb simulates the dense tail created by reflections from surfaces in a space. It can make a dry sound seem to exist in a room, hall, or other environment.", "リバーブは、空間内の壁や物体からの反射が重なって生じる音の余韻を再現します。ドライな音に部屋やホールなどの空間感を与えます。"],
      ["Decay 或 Reverb Time 描述混响衰减的持续时间；Pre-delay 是原始声音与混响主体开始之间的时间。不同插件的参数名称和实现可能不同。", "Decay or reverb time describes how long the reverberation lasts; pre-delay is the time before the main reverberant response begins. Parameter names and implementations vary by plug-in.", "DecayやReverb Timeは残響の長さ、Pre-delayは原音から主な残響が始まるまでの時間です。パラメーター名や実装はプラグインによって異なります。"]
    ], { title: ["空间感的选择", "Choosing a Sense of Space", "空間感の選択"], lines: [["短混响：增加贴近感与轻微空间", "Short reverb: subtle space and cohesion", "短いリバーブ：控えめな空間感とまとまり"], ["长混响：形成更明显的尾音与远近感", "Long reverb: a more obvious tail and sense of distance", "長いリバーブ：明確な余韻と距離感"]] }),
    lessonSection("delay", ["延迟与节奏", "Delay and Rhythm", "ディレイとリズム"], [
      ["延迟会在原始声音之后重复信号。Time 决定重复间隔，Feedback 决定反馈循环的程度，Mix 或 Wet/Dry 控制效果声音与原声的比例。", "Delay repeats a signal after the original. Time sets the interval, feedback controls how much the repeats feed back, and mix or wet/dry controls the balance between effect and original.", "ディレイは原音の後に信号を繰り返します。Timeは間隔、Feedbackは繰り返しの量、MixやWet/Dryは原音とエフェクト音の比率を調整します。"],
      ["同步到歌曲节拍可以让重复与节奏自然结合。四分音符、八分音符或附点节奏都能形成不同的律动效果。", "Syncing delay to the song tempo helps repeats fit the rhythm. Quarter-note, eighth-note, and dotted patterns create different rhythmic effects.", "テンポに同期させると繰り返しがリズムに合いやすくなります。四分音符・八分音符・付点のパターンで異なる効果を作れます。"]
    ], { title: ["节拍同步延迟", "Tempo-Synced Delay", "テンポ同期ディレイ"], lines: [["八分音符延迟：每半拍重复一次", "Eighth-note delay: repeats every half beat", "8分音符ディレイ：半拍ごとに繰り返す"], ["Feedback 太高可能造成重复堆积", "Excessive feedback can cause repeats to build up", "Feedbackが高すぎると繰り返しが重なりすぎる"]] }),
    lessonSection("send-and-depth", ["发送效果与空间层次", "Send Effects and Depth", "センドエフェクトと奥行き"], [
      ["多个轨道可以发送到共享混响或延迟总线，让它们处于相似的空间中。发送量决定每条轨道进入效果器的信号多少。", "Multiple tracks can send to a shared reverb or delay bus, placing them in a related space. Send level determines how much of each track enters the effect.", "複数のトラックを共通のリバーブやディレイバスへ送ると、似た空間に配置できます。センド量によって各トラックから送る信号の量を決めます。"],
      ["效果太多会掩盖瞬态、歌词和节奏细节。可以过滤效果返回信号的低频或高频，并根据歌曲密度决定空间大小。", "Too much effect can obscure transients, lyrics, and rhythmic detail. Filtering the effect return's low or high frequencies can help; choose space according to arrangement density.", "エフェクトが多すぎるとトランジェントや歌詞、リズムの細部が埋もれます。リターン音の低域や高域を調整し、アレンジの密度に合わせて空間を選びましょう。"]
    ])
  ],
  keyTakeaways: {
    "zh-CN": ["混响模拟密集的空间反射。", "延迟产生可辨认的重复。", "时间、反馈与湿干比决定延迟表现。", "共享发送效果有助于建立统一空间，但过量会造成混浊。"],
    en: ["Reverb simulates dense spatial reflections.", "Delay creates identifiable repetitions.", "Time, feedback, and wet/dry balance shape delay.", "Shared sends create a cohesive space, but too much effect can cause muddiness."],
    ja: ["リバーブは密集した空間反射を再現します。", "ディレイは認識できる繰り返しを作ります。", "Time・Feedback・Wet/Dryがディレイの性質を決めます。", "共通センドは空間を統一しますが、かけすぎると音が濁ります。"]
  },
  activity: {
    title: lessonText(["为人声添加空间效果", "Add Space to a Vocal", "ボーカルに空間系エフェクトを加える"]),
    instructions: {
      "zh-CN": ["复制一条人声轨道或使用发送总线。", "尝试短混响和节拍同步延迟。", "调整发送量并在完整伴奏中检查歌词清晰度。"],
      en: ["Duplicate a vocal track or use an effects send bus.", "Try short reverb and tempo-synced delay.", "Adjust send levels and check lyric clarity with the full instrumental."],
      ja: ["ボーカルトラックを複製するか、エフェクトセンドバスを使います。", "短いリバーブとテンポ同期ディレイを試します。", "センド量を調整し、伴奏全体の中で歌詞の明瞭さを確認します。"]
    },
    reflection: lessonText(["哪一种效果让人声更有空间感？哪一种设置开始影响歌词清晰度？", "Which effect gave the vocal more space, and which setting began to reduce lyric clarity?", "どのエフェクトでボーカルに空間感が生まれましたか？どの設定から歌詞が聞き取りにくくなりましたか？"])
  },
  quiz: [
    lessonQuestion(["混响主要模拟什么？", "What does reverb mainly simulate?", "リバーブは主に何を再現しますか？"], [["空间中的反射与衰减尾音", "Reflections and decaying tails in a space", "空間内の反射と減衰する余韻"], ["MIDI 音符编号", "MIDI note numbers", "MIDIノート番号"], ["采样率变化", "Sample-rate changes", "サンプルレートの変化"], ["自动和声", "Automatic harmony", "自動ハーモニー"]], 0, ["混响通过密集反射营造空间感。", "Reverb creates a sense of space through dense reflections.", "リバーブは密集した反射によって空間感を作ります。"]),
    lessonQuestion(["延迟的 Feedback 控制什么？", "What does delay feedback control?", "ディレイのFeedbackは何を制御しますか？"], [["重复信号反馈的程度", "How much the repeats feed back", "繰り返し信号のフィードバック量"], ["歌曲拍号", "Song time signature", "曲の拍子"], ["音符力度", "Note velocity", "ノートのベロシティ"], ["音频位深", "Audio bit depth", "オーディオのビット深度"]], 0, ["Feedback 影响重复信号继续回送的程度。", "Feedback controls how much the repeated signal is fed back.", "Feedbackは繰り返し信号が再び入力へ戻る量を制御します。"]),
    lessonQuestion(["为什么常把延迟同步到歌曲节拍？", "Why sync delay to the song tempo?", "なぜディレイを曲のテンポに同期させるのですか？"], [["让重复与节奏自然配合", "To make repeats fit the rhythm", "繰り返しをリズムに合わせるため"], ["提高音频位深", "To increase audio bit depth", "オーディオのビット深度を上げるため"], ["改变歌词语言", "To change lyric language", "歌詞の言語を変えるため"], ["删除原始人声", "To delete the original vocal", "元のボーカルを削除するため"]], 0, ["节拍同步能让重复间隔与歌曲脉冲保持关系。", "Tempo sync relates repeat intervals to the song's pulse.", "テンポ同期によって繰り返しの間隔を曲の拍に合わせられます。"]),
    lessonQuestion(["共享效果发送总线的优势是什么？", "What is an advantage of a shared effects send?", "共通エフェクトセンドの利点は何ですか？"], [["多个轨道可以共享一致的空间效果", "Multiple tracks can share a consistent spatial effect", "複数トラックで統一された空間効果を共有できる"], ["自动提高所有轨道采样率", "It automatically increases every track's sample rate", "すべてのトラックのサンプルレートを自動で上げる"], ["自动修正音准", "It automatically corrects pitch", "音程を自動修正する"], ["让所有轨道变成 MIDI", "It converts every track to MIDI", "すべてのトラックをMIDIに変換する"]], 0, ["共享效果有助于把不同音源放进相似的声学空间。", "Shared effects help place different sources in a related acoustic space.", "共通エフェクトは異なる音源を似た音響空間に配置するのに役立ちます。"])
  ]
},
{
  id: "mixing-and-stereo-image",
  introduction: lessonText([
    "混音是将不同音源组织成清晰、平衡且具有表现力的整体。本课关注音量、声像、频率遮蔽、参考聆听与检查流程。",
    "Mixing organizes different sources into a clear, balanced, expressive whole. This lesson focuses on levels, panning, masking, reference listening, and checking workflows.",
    "ミックスは複数の音源を、明瞭でバランスの取れた表現豊かな全体へまとめる作業です。音量・定位・マスキング・リファレンス・確認手順を学びます。"
  ]),
  sections: [
    lessonSection("balance-and-hierarchy", ["音量平衡与层次", "Level Balance and Hierarchy", "音量バランスと階層"], [
      ["混音首先要建立主次关系。主唱或主旋律通常需要清楚呈现，节奏、和声与装饰层则应支持主体，而不是争夺注意力。", "Mixing begins by establishing hierarchy. The lead vocal or melody usually needs to remain clear, while rhythm, harmony, and decorative layers support rather than compete with it.", "ミックスではまず主役と脇役の関係を作ります。主旋律やリードボーカルを明瞭にし、リズム・ハーモニー・装飾音は主役を支えるようにします。"],
      ["先使用推子建立静态平衡，再决定是否需要 EQ、压缩和效果。不要依赖插件来弥补过于混乱的编曲或录音。", "Build a static balance with faders first, then decide whether EQ, compression, or effects are needed. Do not rely on plug-ins to repair an unnecessarily crowded arrangement or poor recording.", "まずフェーダーで基本バランスを作り、その後にEQ・コンプレッション・エフェクトが必要か判断します。混雑したアレンジや不適切な録音をプラグインだけで解決しようとしないでください。"]
    ], { title: ["混音优先级", "Mixing Priorities", "ミックスの優先順位"], lines: [["主体清晰 → 节奏支撑 → 和声填充 → 装饰细节", "Clear lead → rhythmic support → harmonic fill → decorative detail", "主役の明瞭さ → リズムの支え → ハーモニー → 装飾的な細部"], ["每个声音都很大，不代表混音更好", "Making every sound loud does not create a better mix", "すべての音を大きくしても良いミックスにはなりません"]] }),
    lessonSection("stereo-placement", ["声像与立体声", "Panning and Stereo Image", "パンニングとステレオイメージ"], [
      ["声像决定声音在左右声道中的位置。低频核心和重要主体通常需要稳定定位；辅助层可以适度左右分布，为主体留出空间。", "Panning positions sounds across the left and right channels. Low-frequency foundations and important leads often need stable placement, while supporting layers can be spread to create room.", "パンニングは音を左右のチャンネルに配置します。低域の土台や重要な主役は安定した定位にし、補助パートを左右へ広げると空間を作れます。"],
      ["立体声宽度不等于质量。过度依赖极端左右声像可能导致单声道兼容问题，因此应检查单声道折叠后的主体与相位关系。", "Stereo width is not the same as quality. Extreme panning can create mono-compatibility issues, so check the lead and phase relationships when folded to mono.", "ステレオの広さがそのまま品質を意味するわけではありません。極端な定位はモノ互換性の問題を起こすことがあるため、モノラルにまとめたときの主役や位相関係も確認します。"]
    ]),
    lessonSection("masking-and-reference", ["频率遮蔽与参考聆听", "Frequency Masking and Reference Listening", "周波数マスキングとリファレンス"], [
      ["当多个声音在相近频率和时间位置竞争时，某些细节可能变得难以听见。可以通过编曲、音量、声像和适度 EQ 为不同声部安排空间。", "When sounds compete in similar frequency and time regions, details can become difficult to hear. Arrangement, level, panning, and careful EQ can make room for different parts.", "複数の音が近い周波数や時間帯で競合すると、細部が聞こえにくくなることがあります。アレンジ・音量・定位・適切なEQで各パートの場所を作ります。"],
      ["参考曲可以帮助判断低频、声像和整体音色，但应使用相近风格和播放音量，并考虑不同母带响度造成的偏差。", "Reference tracks help evaluate low end, stereo image, and overall tone. Choose a comparable style and playback level, and account for loudness differences between masters.", "リファレンス曲は低域・定位・全体の音色を判断する助けになります。近いジャンルと再生音量を選び、マスター音量の違いにも注意しましょう。"]
    ])
  ],
  keyTakeaways: {
    "zh-CN": ["先建立推子音量平衡，再决定是否需要插件。", "声像用于组织左右空间，不是越宽越好。", "频率遮蔽可以通过编曲、音量、声像和 EQ 改善。", "参考曲比较时要注意风格与响度差异，并检查单声道兼容性。"],
    en: ["Build a fader balance before reaching for plug-ins.", "Panning organizes space; wider is not always better.", "Arrangement, level, panning, and EQ can help reduce masking.", "Compare references at appropriate styles and levels, and check mono compatibility."],
    ja: ["プラグインを使う前にフェーダーでバランスを作ります。", "パンニングは空間を整理するもので、広いほど良いわけではありません。", "アレンジ・音量・定位・EQでマスキングを改善できます。", "リファレンスはジャンルと音量を揃えて比較し、モノ互換性も確認します。"]
  },
  activity: {
    title: lessonText(["完成一个基础混音", "Build a Basic Mix", "基本的なミックスを作る"]),
    instructions: {
      "zh-CN": ["准备鼓、贝斯、和弦、主旋律和人声等轨道。", "只使用推子建立初步音量平衡。", "调整声像，处理一个明显的频率遮蔽问题，并检查单声道。"],
      en: ["Prepare tracks such as drums, bass, chords, lead, and vocals.", "Build an initial balance using faders only.", "Adjust panning, address one clear masking issue, and check mono playback."],
      ja: ["ドラム・ベース・コード・リード・ボーカルなどのトラックを用意します。", "まずフェーダーだけで音量バランスを作ります。", "定位を調整し、明確なマスキングを一つ改善して、モノラル再生も確認します。"]
    },
    reflection: lessonText(["主旋律是否容易听见？单声道播放时，哪些元素发生了明显变化？", "Is the lead easy to hear? Which elements changed noticeably in mono playback?", "主旋律は聞き取りやすいですか？モノラル再生で大きく変化した要素は何ですか？"])
  },
  quiz: [
    lessonQuestion(["混音开始时最合理的第一步是什么？", "What is a sensible first step in mixing?", "ミックスを始める際の適切な第一歩は何ですか？"], [["用推子建立基本音量平衡", "Build a basic level balance with faders", "フェーダーで基本的な音量バランスを作る"], ["给每条轨道加满所有效果", "Add every effect to every track", "すべてのトラックに全エフェクトをかける"], ["把所有声音调到最大", "Turn every sound up to maximum", "すべての音を最大にする"], ["立即进行母带处理", "Master immediately", "すぐにマスタリングする"]], 0, ["清晰的静态平衡是后续处理的基础。", "A clear static balance is the foundation for further processing.", "明確な静的バランスが、その後の処理の基礎になります。"]),
    lessonQuestion(["Panning 主要控制什么？", "What does panning mainly control?", "パンニングは主に何を制御しますか？"], [["左右声像位置", "Left-right stereo position", "左右の定位"], ["音频位深", "Audio bit depth", "オーディオのビット深度"], ["歌曲速度", "Song tempo", "曲のテンポ"], ["歌词音素", "Lyric phonemes", "歌詞の音素"]], 0, ["Panning 将声音安排在立体声场的左右位置。", "Panning places sounds across the left-right stereo field.", "パンニングはステレオ空間の左右に音を配置します。"]),
    lessonQuestion(["频率遮蔽通常发生在什么情况下？", "When does frequency masking commonly occur?", "周波数マスキングはどのようなときに起こりますか？"], [["多个声音在相近频率区域竞争", "Multiple sounds compete in similar frequency regions", "複数の音が近い周波数帯域で競合する"], ["歌曲只有一个轨道", "The song has only one track", "曲にトラックが一つしかない"], ["采样率为 48 kHz", "The sample rate is 48 kHz", "サンプルレートが48 kHzである"], ["工程使用英文命名", "The project uses English names", "プロジェクト名が英語である"]], 0, ["相近频率与时间位置的声音可能互相遮挡细节。", "Sounds in similar frequency and time regions can obscure one another.", "近い周波数や時間帯の音は互いの細部を隠すことがあります。"]),
    lessonQuestion(["为什么需要检查单声道兼容性？", "Why check mono compatibility?", "なぜモノラル互換性を確認する必要がありますか？"], [["确认折叠为单声道后主体仍然清晰", "To ensure important elements remain clear when folded to mono", "モノラルにまとめても重要な要素が明瞭か確認するため"], ["让歌曲自动变成立体声", "To automatically make the song stereo", "曲を自動的にステレオにするため"], ["增加音符数量", "To increase the number of notes", "音符数を増やすため"], ["改变调号", "To change the key signature", "調号を変えるため"]], 0, ["某些相位或宽度处理在单声道折叠时可能削弱声音。", "Some phase or width processing can weaken sounds when folded to mono.", "位相や幅の処理によっては、モノラル化したときに音が弱くなることがあります。"])
  ]
},
{
  id: "mastering-export-and-release",
  introduction: lessonText([
    "母带处理是最终交付前的整体检查与处理阶段，重点在于一致性、音量、峰值控制、格式和发行准备。它不能替代良好的编曲与混音。",
    "Mastering is the final stage of overall checking and processing before delivery. It focuses on consistency, loudness, peak control, formats, and release preparation. It cannot replace a good arrangement or mix.",
    "マスタリングは納品前の最終確認と処理の段階です。一貫性・音量・ピーク管理・形式・公開準備を扱いますが、良いアレンジやミックスの代わりにはなりません。"
  ]),
  sections: [
    lessonSection("mastering-purpose", ["母带处理的目标", "The Goal of Mastering", "マスタリングの目的"], [
      ["母带处理面向整首作品或发行中的多首作品，检查整体音色、动态、响度和曲目之间的一致性。处理应尽量保持混音本身的音乐意图。", "Mastering works on the complete song or a collection of tracks for release. It checks tonal balance, dynamics, loudness, and consistency while preserving the musical intent of the mix.", "マスタリングは曲全体、またはリリースする複数曲を対象に、音色・ダイナミクス・音量・曲間の一貫性を確認します。ミックスの音楽的意図を保つことが重要です。"],
      ["如果混音存在明显失衡、削波或编曲冲突，通常应先返回混音阶段修正，而不是依赖母带链强行解决。", "If a mix has major imbalance, clipping, or arrangement conflicts, return to the mix stage where possible instead of forcing a mastering chain to fix everything.", "ミックスに大きなバランスの問題・クリッピング・アレンジ上の衝突がある場合、マスタリングチェーンだけで解決しようとせず、可能ならミックスへ戻って修正します。"]
    ], { title: ["母带检查项目", "Mastering Checks", "マスタリングの確認項目"], lines: [["整体音色、动态、响度与峰值", "Overall tone, dynamics, loudness, and peaks", "全体の音色・ダイナミクス・音量・ピーク"], ["不同播放系统与曲目之间的一致性", "Consistency across playback systems and tracks", "再生環境や曲間の一貫性"]] }),
    lessonSection("loudness-and-true-peak", ["响度、峰值与 True Peak", "Loudness, Peaks, and True Peak", "ラウドネス・ピーク・トゥルーピーク"], [
      ["Peak 描述瞬时信号的峰值，LUFS 常用于描述感知响度。峰值相同的两首歌，平均响度可能不同；响度也不应成为唯一评价标准。", "Peak describes signal peaks, while LUFS is commonly used to describe perceived loudness. Two songs with similar peaks can have different average loudness; loudness should not be the only quality measure.", "Peakは瞬間的な信号の最大値、LUFSは知覚的な音量の指標として使われます。ピークが同じでも平均的な音量は異なる場合があり、音量だけで品質を判断してはいけません。"],
      ["True Peak 估计数字采样点之间可能出现的峰值，帮助预防数模转换或编码后产生的峰值超限。目标值应根据发行平台和交付要求决定。", "True Peak estimates peaks that may occur between digital samples, helping prevent overs during conversion or encoding. Target values should follow the platform and delivery requirements.", "True Peakはデジタルサンプル間に生じる可能性のあるピークを推定し、変換やエンコード後の超過を防ぐ助けになります。目標値は配信先や納品仕様に従います。"]
    ]),
    lessonSection("export-and-release", ["导出、元数据与发行", "Export, Metadata, and Release", "書き出し・メタデータ・公開"], [
      ["导出前确认采样率、位深、声道数、文件格式、起止位置和淡出。无损母带文件适合留档，再根据平台要求制作发行版本。", "Before export, check sample rate, bit depth, channel count, format, start and end points, and fades. Keep a lossless master archive, then create distribution versions according to platform requirements.", "書き出し前にサンプルレート・ビット深度・チャンネル数・形式・開始終了位置・フェードを確認します。非可逆圧縮前のマスターを保存し、配信先の仕様に合わせて配信用ファイルを作ります。"],
      ["检查文件是否完整播放、是否有意外静音或爆音，并准备曲名、作者、封面和必要的版权信息。发布前应确认素材授权与署名要求。", "Check that the file plays fully and contains no accidental silence or clicks. Prepare title, credits, artwork, and required rights information; verify permissions and attribution before release.", "ファイル全体を再生し、意図しない無音やクリックがないか確認します。曲名・クレジット・ジャケット・権利情報を準備し、公開前に素材の利用許諾と表記条件を確認しましょう。"]
    ])
  ],
  keyTakeaways: {
    "zh-CN": ["母带处理负责整体一致性与最终交付检查。", "LUFS、Peak 和 True Peak 描述不同的音量与峰值信息。", "导出参数应符合用途和平台要求。", "发布前检查播放完整性、元数据、授权与署名。"],
    en: ["Mastering checks overall consistency and final delivery.", "LUFS, peak, and true peak describe different loudness and peak information.", "Export settings should match the use case and platform requirements.", "Before release, check playback integrity, metadata, permissions, and credits."],
    ja: ["マスタリングは全体の一貫性と最終納品を確認します。", "LUFS・Peak・True Peakは異なる音量・ピーク情報を表します。", "書き出し設定は用途と配信先の仕様に合わせます。", "公開前に再生状態・メタデータ・許諾・クレジットを確認します。"]
  },
  activity: {
    title: lessonText(["完成一份发行用音频", "Prepare a Release-Ready Audio File", "公開用オーディオを書き出す"]),
    instructions: {
      "zh-CN": ["检查完整混音，修正明显问题并留出适当峰值余量。", "导出一份无损母带文件，检查格式、采样率和位深。", "完整试听导出文件，并整理曲名、作者、封面与授权信息。"],
      en: ["Review the full mix, fix obvious issues, and leave appropriate peak headroom.", "Export a lossless master and check its format, sample rate, and bit depth.", "Listen to the entire export and prepare the title, credits, artwork, and rights information."],
      ja: ["ミックス全体を確認し、明らかな問題を修正して適切なピーク余裕を残します。", "非可逆圧縮前のマスターファイルを書き出し、形式・サンプルレート・ビット深度を確認します。", "書き出しファイル全体を聴き、曲名・クレジット・ジャケット・権利情報を準備します。"]
    },
    reflection: lessonText(["你的导出文件是否符合目标平台要求？如果交给听众，是否还缺少任何重要信息？", "Does your export meet the target platform's requirements? Is any important information missing for listeners?", "書き出しファイルは配信先の仕様を満たしていますか？リスナーに届けるために不足している情報はありませんか？"])
  },
  quiz: [
    lessonQuestion(["母带处理最主要的目标是什么？", "What is the main goal of mastering?", "マスタリングの主な目的は何ですか？"], [["检查并优化最终整体交付", "Check and optimize the final overall delivery", "最終的な全体の仕上がりを確認・調整する"], ["替代所有编曲工作", "Replace all arrangement work", "すべてのアレンジ作業を代替する"], ["自动创作歌词", "Automatically write lyrics", "歌詞を自動作成する"], ["改变 MIDI 音符编号", "Change MIDI note numbers", "MIDIノート番号を変更する"]], 0, ["母带处理关注作品整体和最终交付，而不是替代前期制作。", "Mastering focuses on the whole production and final delivery, not replacing earlier production work.", "マスタリングは作品全体と最終納品を扱い、前段階の制作を代替するものではありません。"]),
    lessonQuestion(["LUFS 通常用于描述什么？", "What is LUFS commonly used to describe?", "LUFSは通常何を表すために使われますか？"], [["感知响度", "Perceived loudness", "知覚的な音量"], ["MIDI 音符长度", "MIDI note duration", "MIDIノートの長さ"], ["声像左右位置", "Left-right panning position", "左右の定位"], ["采样器数量", "Number of samplers", "サンプラーの数"]], 0, ["LUFS 是常用的综合感知响度指标。", "LUFS is a commonly used measure of integrated perceived loudness.", "LUFSは知覚的な統合ラウドネスを表す一般的な指標です。"]),
    lessonQuestion(["True Peak 测量的意义是什么？", "Why is true-peak measurement useful?", "True Peak測定が役立つ理由は何ですか？"], [["估计采样点之间可能出现的峰值", "Estimate peaks that may occur between samples", "サンプル間に生じる可能性のあるピークを推定する"], ["识别歌词语言", "Identify lyric language", "歌詞の言語を識別する"], ["决定歌曲调式", "Determine the song mode", "曲の旋法を決める"], ["自动调整音符力度", "Automatically adjust note velocity", "ノートのベロシティを自動調整する"]], 0, ["采样点之间的重建波形可能出现更高峰值，True Peak 有助于估计它们。", "The reconstructed waveform may peak between samples; true-peak measurement helps estimate this.", "再構成波形はサンプル間で高いピークになる場合があり、True Peakはその推定に役立ちます。"]),
    lessonQuestion(["发布前最应该检查哪一项？", "What should be checked before release?", "公開前に確認すべきことは何ですか？"], [["文件完整播放、元数据和授权信息", "Complete playback, metadata, and rights information", "ファイル全体の再生・メタデータ・権利情報"], ["只检查封面颜色", "Only check the cover color", "ジャケットの色だけ"], ["只检查工程文件名", "Only check the project filename", "プロジェクト名だけ"], ["只检查电脑桌面", "Only check the desktop", "デスクトップだけ"]], 0, ["发布需要确认音频完整性、作品信息和素材使用权限。", "Release preparation requires checking audio integrity, project information, and permissions.", "公開準備では音声の完全性・作品情報・素材の利用許諾を確認します。"])
  ]
},
  {
    id: "project-concept-and-planning",
    introduction: lessonText([
      "一首完整的原创歌曲，通常从一个清晰的创作概念开始。本课将带你把主题、听众、情绪、参考作品和制作限制转化为可执行的项目计划，让灵感能够真正进入制作流程。",
      "A complete original song often begins with a clear concept. This lesson turns a theme, audience, emotional direction, references, and production constraints into an actionable plan that can guide the entire creative process.",
      "オリジナル曲の制作は、明確なコンセプトから始まることが多くあります。このレッスンでは、テーマ、聴き手、感情、参考作品、制作上の制約を、実行可能な制作計画へと整理します。"
    ]),
    sections: [
      lessonSection(
        "define-the-concept",
        ["确定主题与核心表达", "Define the Theme and Core Message", "テーマと中心となるメッセージを決める"],
        [
          ["先用一两句话说明歌曲想表达什么。主题可以是一个故事、一段记忆、一种情绪，也可以是一个假设情境。主题不必复杂，但应当足够明确，使旋律、歌词和编曲能够围绕同一个方向展开。", "Describe what the song is about in one or two sentences. The concept may be a story, a memory, an emotion, or an imagined situation. It does not need to be complicated, but it should be clear enough to guide the melody, lyrics, and arrangement.", "曲で何を表現したいのかを、一、二文で説明してみましょう。テーマは物語、記憶、感情、想像上の場面などで構いません。複雑である必要はありませんが、メロディー、歌詞、アレンジの方向をそろえられる程度に明確にします。"],
          ["进一步确定听众和情绪方向。例如，同样是写离别，可以选择平静回忆、强烈不舍或重新出发。明确情绪有助于决定速度、调性、音色、演唱方式和歌曲结构。", "Then identify the intended listener and emotional direction. A song about farewell might feel like a quiet memory, an intense reluctance to let go, or a fresh beginning. A clear emotional direction helps determine tempo, key, timbre, vocal delivery, and form.", "次に、想定する聴き手と感情の方向を決めます。同じ別れでも、静かな回想、強い未練、新たな出発など、表現はさまざまです。感情を明確にすると、テンポ、調性、音色、歌い方、曲の構成を選びやすくなります。"]
        ],
        {
          title: ["概念简报示例", "Example Concept Brief", "コンセプトメモの例"],
          lines: [
            ["主题：深夜收到一条迟来的消息。", "Theme: Receiving a long-awaited message late at night.", "テーマ：深夜に、待ち続けていたメッセージを受け取る。"],
            ["情绪：孤独、惊讶，最后转向温暖。", "Mood: Loneliness and surprise, gradually becoming warm.", "感情：孤独と驚きから、最後には温かさへ変化する。"],
            ["核心表达：即使时间过去，连接仍然存在。", "Core message: A connection can remain even after time has passed.", "中心メッセージ：時間が過ぎても、つながりは残っている。"]
          ]
        }
      ),
      lessonSection(
        "references-and-constraints",
        ["参考作品与制作限制", "References and Production Constraints", "参考作品と制作上の制約"],
        [
          ["参考作品可以帮助你描述目标，但不应成为逐段复制的模板。分析参考曲的速度、段落能量、配器密度、音色和空间感，并记录哪些特征值得借鉴、哪些需要保持原创。", "References help communicate a target, but they should not become templates to copy section by section. Analyze tempo, section energy, arrangement density, timbre, and spatial character, then note what is useful to learn from and what should remain original.", "参考曲は目標を言葉にする助けになりますが、各セクションをそのまま模倣するための型ではありません。テンポ、各セクションのエネルギー、編成の密度、音色、空間表現を分析し、参考にする点と独自性を保つ点を記録します。"],
          ["制作限制包括可用时间、软件、音源、演奏能力、合作人员和发布格式。限制不是创作失败的标志；提前识别限制，可以避免在项目后期才发现无法完成的工作。", "Constraints include available time, software, instruments, performance skills, collaborators, and release formats. Constraints do not mean creative failure. Identifying them early prevents discovering unmanageable tasks near the end of the project.", "制作上の制約には、使える時間、ソフト、音源、演奏技術、協力者、公開形式などがあります。制約は創作の失敗を意味しません。早めに把握することで、制作の終盤に実行困難な作業が見つかる事態を防げます。"]
        ],
        {
          title: ["参考分析记录", "Reference Analysis Notes", "参考曲の分析メモ"],
          lines: [
            ["速度：约 120 BPM；副歌比主歌更有能量。", "Tempo: approximately 120 BPM; the chorus has more energy than the verse.", "テンポ：約120 BPM。サビはAメロよりエネルギーが高い。"],
            ["配器：主歌较稀疏，副歌加入宽广的合成器层。", "Arrangement: sparse verses, with wide synthesizer layers added in the chorus.", "編成：Aメロは控えめで、サビでは広がりのあるシンセの層を加える。"],
            ["原创方向：采用不同旋律轮廓和和弦节奏。", "Original direction: use a different melodic contour and chord rhythm.", "独自性：異なるメロディーの輪郭とコードのリズムを使う。"]
          ]
        }
      ),
      lessonSection(
        "build-a-production-plan",
        ["建立可执行的制作计划", "Build an Actionable Production Plan", "実行可能な制作計画を立てる"],
        [
          ["把歌曲拆分为构思、作曲、编曲、歌声制作、混音、母带和复盘等阶段。每个阶段都应有可检查的交付物，例如完成的段落草稿、可试听的伴奏版本或最终导出文件。", "Divide the project into concept development, composition, arrangement, vocal production, mixing, mastering, and review. Each stage should have a checkable deliverable, such as a section draft, a listenable instrumental version, or a final export.", "制作を、コンセプト作り、作曲、アレンジ、歌声制作、ミックス、マスタリング、振り返りなどの段階に分けます。各段階には、セクションの草案、試聴できる伴奏版、最終書き出しなど、確認可能な成果物を設定します。"],
          ["为任务安排合理顺序，并预留试听、修改和备份时间。使用版本号或日期区分重要里程碑；不要只依赖一个不断覆盖的工程文件。计划应当允许调整，但每次调整都要明确下一步要完成什么。", "Set a realistic order for tasks and reserve time for listening, revision, and backups. Use version numbers or dates to distinguish milestones instead of relying on one project file that is continually overwritten. A plan may change, but each revision should identify the next concrete task.", "作業の順序を現実的に決め、試聴、修正、バックアップの時間も確保します。上書きし続ける一つのプロジェクトファイルだけに頼らず、バージョン番号や日付で重要な段階を区別しましょう。計画を変更しても構いませんが、変更後の次の作業を明確にします。"]
        ],
        {
          title: ["简化版制作时间表", "Simplified Production Timeline", "簡単な制作スケジュール"],
          lines: [
            ["第 1 阶段：概念简报、参考分析和歌曲结构。", "Stage 1: concept brief, reference analysis, and song structure.", "第1段階：コンセプトメモ、参考曲分析、曲構成。"],
            ["第 2 阶段：旋律、和弦与完整伴奏草稿。", "Stage 2: melody, chords, and a complete instrumental draft.", "第2段階：メロディー、コード、伴奏全体の草案。"],
            ["第 3 阶段：歌声、混音、导出、检查和备份。", "Stage 3: vocals, mixing, export, review, and backup.", "第3段階：歌声、ミックス、書き出し、確認、バックアップ。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["用简洁语言定义主题、听众和情绪方向。", "Define the theme, audience, and emotional direction in concise language.", "テーマ、聴き手、感情の方向を簡潔に定義する。"],
      ["参考作品用于分析和学习，不是照搬的模板。", "Use references for analysis and learning, not as templates to copy.", "参考作品は分析と学習に使い、そのまま模倣しない。"],
      ["提前识别时间、工具和技能等制作限制。", "Identify constraints such as time, tools, and skills early.", "時間、道具、技術などの制約を早めに把握する。"],
      ["把大型项目拆成有明确成果物的小阶段。", "Break a large project into smaller stages with clear deliverables.", "大きな制作を、成果物が明確な小さな段階に分ける。"]
    ]),
    activity: {
      title: lessonText(["制作一份原创歌曲企划书", "Create an Original Song Project Brief", "オリジナル曲の企画書を作る"]),
      instructions: lessonList([
        ["用两句话写出歌曲主题和核心表达。", "Write two sentences describing the theme and core message.", "曲のテーマと中心メッセージを二文で書く。"],
        ["选择两首参考作品，分别记录速度、情绪和配器特点。", "Choose two reference tracks and note their tempo, mood, and arrangement characteristics.", "参考曲を二曲選び、それぞれのテンポ、感情、編成の特徴を記録する。"],
        ["列出你拥有的工具、可用时间和至少三项制作限制。", "List your available tools, time, and at least three production constraints.", "使える道具、時間、制作上の制約を三つ以上書き出す。"],
        ["安排从作曲到最终导出的阶段，并为每个阶段写一个可检查的成果物。", "Plan the stages from composition to final export and define one checkable deliverable for each.", "作曲から最終書き出しまでの段階を決め、各段階の確認可能な成果物を一つずつ設定する。"]
      ]),
      reflection: lessonText([
        "你的企划是否能让另一位创作者理解歌曲方向？如果不能，补充具体的情绪、声音或结构描述。",
        "Could another creator understand the direction of your song from your brief? If not, add more specific descriptions of mood, sound, or structure.",
        "企画書を読んだ別の制作者が、曲の方向性を理解できるでしょうか。難しい場合は、感情、音、構成について具体的に書き足しましょう。"
      ])
    },
    quiz: [
      lessonQuestion(
        ["创作简报最重要的作用是什么？", "What is the most important purpose of a creative brief?", "制作コンセプトメモの最も重要な役割は何ですか？"],
        [
          ["规定每个音符必须如何演奏", "Specify exactly how every note must be performed", "すべての音符の演奏方法を細かく指定する"],
          ["明确歌曲方向并帮助制作决策保持一致", "Clarify the song's direction and keep production decisions coherent", "曲の方向性を明確にし、制作上の判断に一貫性を持たせる"],
          ["替代所有试听和修改", "Replace all listening and revision", "すべての試聴と修正を置き換える"],
          ["保证歌曲一定流行", "Guarantee that the song becomes popular", "曲が必ず人気になることを保証する"]
        ],
        1,
        ["简报的价值在于建立共同方向，而不是提前规定每个细节或保证市场结果。", "A brief establishes a shared direction; it does not prescribe every detail or guarantee commercial success.", "企画メモは共通の方向性を作るもので、すべての細部を決めたり、商業的成功を保証したりするものではありません。"]
      ),
      lessonQuestion(
        ["分析参考作品时，哪种做法最合适？", "Which approach is most appropriate when analyzing references?", "参考曲を分析するとき、最も適切な方法はどれですか？"],
        [
          ["逐小节复制旋律和编曲", "Copy the melody and arrangement bar by bar", "メロディーとアレンジを小節ごとにコピーする"],
          ["只记录歌手或声库的名称", "Record only the singer or voicebank name", "歌手や音源の名前だけを記録する"],
          ["分析速度、结构、音色和能量变化，再形成自己的方案", "Analyze tempo, structure, timbre, and energy, then develop an original approach", "テンポ、構成、音色、エネルギーの変化を分析し、自分の案を作る"],
          ["认为参考作品越多越好，不需要筛选", "Assume more references are always better and never filter them", "参考曲は多いほどよく、選別する必要はないと考える"]
        ],
        2,
        ["有效的参考分析会提取可学习的音乐特征，同时保留原创表达。", "Effective reference analysis identifies useful musical characteristics while preserving original expression.", "有効な参考曲分析では、学べる音楽的特徴を見つけながら、独自の表現を保ちます。"]
      ),
      lessonQuestion(
        ["为什么应当提前记录制作限制？", "Why should production constraints be documented early?", "制作上の制約を早めに記録するのはなぜですか？"],
        [
          ["为了避免后期才发现任务无法完成", "To avoid discovering too late that tasks are unmanageable", "作業の終盤になって実行困難だと気づくのを防ぐため"],
          ["为了禁止尝试新想法", "To prohibit trying new ideas", "新しいアイデアを禁止するため"],
          ["为了让歌曲只能使用一种乐器", "To force the song to use only one instrument", "曲で一つの楽器しか使えないようにするため"],
          ["为了省略备份", "To eliminate backups", "バックアップを省略するため"]
        ],
        0,
        ["提前了解时间、工具和技能限制，可以调整范围和安排，降低项目中途停滞的风险。", "Knowing time, tool, and skill constraints early helps adjust scope and scheduling, reducing the risk of a stalled project.", "時間、道具、技術の制約を早めに把握すれば、範囲や予定を調整でき、制作が途中で止まるリスクを減らせます。"]
      ),
      lessonQuestion(
        ["一个好的阶段性成果物应该具有什么特点？", "What should a good milestone deliverable provide?", "良い段階的成果物には、どのような特徴が必要ですか？"],
        [
          ["无法试听，也无法检查", "It cannot be listened to or checked", "試聴も確認もできない"],
          ["只写一个模糊的完成日期", "It contains only a vague completion date", "曖昧な完成日だけが書かれている"],
          ["每次都覆盖之前的唯一文件", "It always overwrites the only previous file", "以前の唯一のファイルを毎回上書きする"],
          ["能够明确判断该阶段是否完成", "It makes it possible to determine clearly whether the stage is complete", "その段階が完了したかを明確に判断できる"]
        ],
        3,
        ["可检查的成果物让进度可见，也便于反馈、版本管理和后续协作。", "Checkable deliverables make progress visible and support feedback, version management, and collaboration.", "確認可能な成果物があれば、進捗が見えやすくなり、フィードバック、バージョン管理、共同制作にも役立ちます。"]
      )
    ]
  },
  {
    id: "original-melody-writing",
    introduction: lessonText([
      "旋律是歌曲中最容易被记住的音乐线索之一。创作旋律不只是连续选择音高，还要组织节奏、音域、轮廓、重复与变化。本课将带你从短小动机发展出具有方向感的完整乐句。",
      "Melody is one of the most memorable elements of a song. Writing one is not simply choosing a sequence of pitches; it involves rhythm, range, contour, repetition, and variation. This lesson develops a coherent phrase from a small motif.",
      "メロディーは、曲の中でも特に記憶に残りやすい要素の一つです。旋律作りは音高を並べるだけではなく、リズム、音域、輪郭、反復、変化を組み立てる作業です。このレッスンでは、小さなモチーフからまとまりのあるフレーズを作ります。"
    ]),
    sections: [
      lessonSection(
        "start-with-a-motif",
        ["从短小动机开始", "Start with a Short Motif", "短いモチーフから始める"],
        [
          ["动机是具有辨识度的短音乐想法，通常由几个音符和一个节奏特征组成。它可以很简单，例如三个音的上行轮廓，或一个带切分节奏的重复音。动机的价值在于可识别、可发展，而不是音符数量多。", "A motif is a short, recognizable musical idea, often built from a few notes and a rhythmic feature. It may be as simple as three ascending notes or a repeated pitch with syncopation. Its value lies in being recognizable and developable, not in having many notes.", "モチーフは、いくつかの音とリズムの特徴からなる、短く認識しやすい音楽的なアイデアです。三音の上行や、シンコペーションを伴う同音反復のように単純でも構いません。大切なのは音数ではなく、覚えやすく発展させられることです。"],
          ["先尝试哼唱或敲击节奏，再把想法记录为音符。保持一个核心特征，同时改变结尾音、节奏位置或音程方向，就能产生变化而不失去主题。", "Try humming or tapping the rhythm before notating it. Keep one defining feature while changing the ending pitch, rhythmic placement, or interval direction to create variation without losing the identity of the idea.", "まず口ずさんだり、リズムを叩いたりしてから音符に記録します。中心となる特徴を一つ残しつつ、終わりの音、リズムの位置、音程の方向を変えると、元のアイデアを保ちながら変化を作れます。"]
        ],
        {
          title: ["四音动机示例", "Four-Note Motif Example", "四音モチーフの例"],
          lines: [
            ["音高：C – D – E – G。", "Pitches: C – D – E – G.", "音高：C – D – E – G。"],
            ["节奏：短 – 短 – 长 – 长。", "Rhythm: short – short – long – long.", "リズム：短 – 短 – 長 – 長。"],
            ["变化：保留节奏，把最后一个音改为 A。", "Variation: keep the rhythm and change the final note to A.", "変化：リズムを保ち、最後の音をAに変える。"]
          ]
        }
      ),
      lessonSection(
        "shape-the-melodic-line",
        ["设计旋律轮廓与音域", "Shape the Melodic Line and Range", "旋律の輪郭と音域を設計する"],
        [
          ["旋律轮廓描述音高整体如何移动，例如上行、下行、波浪形或围绕中心音活动。轮廓会影响听众对紧张、期待和释放的感受。高点可以放在重要歌词或乐句高潮附近，但不必每一句都达到最高音。", "Melodic contour describes the overall movement of pitches: ascending, descending, arch-shaped, or centered around a focal note. Contour affects the listener's sense of tension, expectation, and release. A high point may support an important lyric or phrase climax, but every phrase does not need to reach the highest note.", "旋律の輪郭とは、音高が上行、下行、山形、中心音の周辺など、全体としてどのように動くかを表します。輪郭は緊張、期待、解放の感じ方に影響します。高音は重要な歌詞やフレーズの頂点に置けますが、すべてのフレーズで最高音を使う必要はありません。"],
          ["音域应考虑歌手或歌声库的舒适范围，以及歌曲需要的表现力。过宽的音域可能让旋律难以演唱，过窄则可能限制变化。先写出自然可唱的核心音域，再有目的地安排少量扩展音。", "Choose a range that considers the singer or voicebank's comfortable register and the expressive needs of the song. An excessively wide range may make a melody difficult to perform, while an overly narrow range may limit variation. Establish a natural core range first, then add extensions intentionally.", "音域は、歌手や歌声ライブラリの歌いやすい範囲と、曲に必要な表現力を考えて選びます。広すぎる音域は歌いにくく、狭すぎる音域は変化を制限することがあります。まず自然に歌える中心音域を決め、必要に応じて少しだけ広げます。"]
        ],
        {
          title: ["旋律轮廓草图", "Melodic Contour Sketch", "旋律の輪郭スケッチ"],
          lines: [
            ["主歌：中音区平稳移动，逐渐上行。", "Verse: move steadily in the middle register, gradually ascending.", "Aメロ：中音域で安定して動き、少しずつ上行する。"],
            ["预副歌：音域和节奏活动逐渐增加。", "Pre-chorus: gradually increase range and rhythmic activity.", "Bメロ：音域とリズムの動きを徐々に増やす。"],
            ["副歌：在核心歌词附近形成明确高点。", "Chorus: create a clear high point near the central lyric.", "サビ：中心となる歌詞の近くに明確な高音の頂点を作る。"]
          ]
        }
      ),
      lessonSection(
        "rhythm-repetition-and-variation",
        ["组织节奏、重复与变化", "Organize Rhythm, Repetition, and Variation", "リズム・反復・変化を組み立てる"],
        [
          ["节奏决定音符何时出现、持续多久，以及强弱如何分布。即使音高不变，改变切分、休止或音符时值，也能让旋律产生新的性格。创作时可以先用一个音测试节奏是否有吸引力。", "Rhythm determines when notes occur, how long they last, and how accents are distributed. Even with unchanged pitches, syncopation, rests, or note durations can give a melody a new character. You can test a rhythmic idea on a single pitch before choosing notes.", "リズムは、音符が現れるタイミング、長さ、アクセントの配置を決めます。音高を変えなくても、シンコペーション、休符、音価を変えるだけで旋律の性格は変わります。音高を決める前に、一つの音だけでリズムを試す方法もあります。"],
          ["重复能建立记忆点，变化能维持兴趣。可以重复动机，再通过移调、节奏扩展、缩短、改变结尾或调整音域发展它。变化应当让听众感到熟悉中有新意，而不是毫无关联地更换所有材料。", "Repetition creates recognition, while variation maintains interest. Develop a motif through transposition, rhythmic augmentation, shortening, a changed ending, or a different register. Variation should feel familiar yet fresh rather than replacing every element without connection.", "反復は覚えやすさを生み、変化は興味を保ちます。モチーフを移調したり、リズムを拡大・短縮したり、終わりや音域を変えたりして発展させます。すべてを無関係に変えるのではなく、親しみやすさの中に新しさを作りましょう。"]
        ],
        {
          title: ["动机发展示例", "Motif Development Example", "モチーフの発展例"],
          lines: [
            ["A：C – D – E – G，原始动机。", "A: C – D – E – G, the original motif.", "A：C – D – E – G、元のモチーフ。"],
            ["A'：C – D – E – A，保留节奏并改变结尾。", "A': C – D – E – A, keeping the rhythm but changing the ending.", "A'：C – D – E – A、リズムを保って終わりを変える。"],
            ["B：E – G – A – G，改变起点和轮廓形成对比。", "B: E – G – A – G, changing the starting point and contour for contrast.", "B：E – G – A – G、始点と輪郭を変えて対比を作る。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["先用短小、容易辨识的动机建立旋律核心。", "Build the melodic identity from a short, recognizable motif.", "短く認識しやすいモチーフから旋律の核を作る。"],
      ["旋律轮廓和音域会影响情绪与演唱难度。", "Contour and range affect emotion and performance difficulty.", "輪郭と音域は感情や歌いやすさに影響する。"],
      ["节奏本身也能构成鲜明的旋律特征。", "Rhythm itself can create a distinctive melodic identity.", "リズムそのものが、印象的な旋律の特徴になり得る。"],
      ["通过有联系的重复与变化发展音乐材料。", "Develop musical material through connected repetition and variation.", "つながりのある反復と変化で音楽素材を発展させる。"]
    ]),
    activity: {
      title: lessonText(["创作一段八小节旋律", "Write an Eight-Bar Melody", "八小節のメロディーを作る"]),
      instructions: lessonList([
        ["选择一个调性和适合演唱的音域。", "Choose a key and a comfortable vocal range.", "調性と歌いやすい音域を選ぶ。"],
        ["创作一个三至五个音的动机，并确定它的节奏。", "Create a three-to-five-note motif and define its rhythm.", "三〜五音のモチーフを作り、そのリズムを決める。"],
        ["将动机发展为四小节，再用重复和变化写出后四小节。", "Develop the motif into four bars, then write four more using repetition and variation.", "モチーフを四小節に発展させ、反復と変化を使って後半の四小節を書く。"],
        ["试听并检查旋律高点、呼吸位置和结尾是否自然。", "Listen back and check the melodic peak, breathing points, and ending.", "試聴し、旋律の頂点、ブレスの位置、終わり方が自然か確認する。"]
      ]),
      reflection: lessonText([
        "如果听众只听一次，能否记住其中一个节奏或音高特征？如果旋律难以记忆，尝试减少材料并强化动机。",
        "Could a listener remember one rhythmic or pitch feature after a single listen? If the melody is difficult to remember, simplify the material and strengthen the motif.",
        "一度聴いただけで、リズムや音高の特徴を一つ覚えられるでしょうか。覚えにくい場合は、素材を整理してモチーフを際立たせてみましょう。"
      ])
    },
    quiz: [
      lessonQuestion(
        ["音乐创作中的动机通常是什么？", "What is a motif in music composition?", "作曲におけるモチーフとは何ですか？"],
        [
          ["一段必须超过一分钟的音乐", "A musical passage that must exceed one minute", "必ず一分を超える音楽のまとまり"],
          ["短小且具有辨识度、可以继续发展的音乐想法", "A short, recognizable musical idea that can be developed", "短く認識しやすく、発展させられる音楽的なアイデア"],
          ["只用于混音的效果器设置", "An effect setting used only in mixing", "ミックスだけに使うエフェクト設定"],
          ["歌曲最终导出的音频格式", "The final audio format of a song", "曲の最終的な音声形式"]
        ],
        1,
        ["动机是可识别的短音乐材料，可以通过重复和变化发展成更长的旋律。", "A motif is recognizable short musical material that can grow into a longer melody through repetition and variation.", "モチーフは認識しやすい短い音楽素材で、反復と変化によって長い旋律へ発展させられます。"]
      ),
      lessonQuestion(
        ["旋律轮廓主要描述什么？", "What does melodic contour primarily describe?", "旋律の輪郭は主に何を表しますか？"],
        [
          ["音高整体移动的方向和形状", "The overall direction and shape of pitch movement", "音高の動き全体の方向と形"],
          ["音频文件的采样率", "The sample rate of an audio file", "音声ファイルのサンプルレート"],
          ["混响尾音的长度", "The length of a reverb tail", "リバーブの残響時間"],
          ["乐曲的文件大小", "The file size of a song", "楽曲ファイルのサイズ"]
        ],
        0,
        ["轮廓关注音高如何上行、下行或形成其他形状，并影响旋律的方向感。", "Contour concerns how pitches ascend, descend, or form other shapes, influencing a melody's sense of direction.", "輪郭は音高が上行、下行、または別の形で動く様子を表し、旋律の方向感に影響します。"]
      ),
      lessonQuestion(
        ["为什么创作旋律时需要考虑音域？", "Why should range be considered when writing a melody?", "メロディーを作るとき、なぜ音域を考える必要がありますか？"],
        [
          ["音域越宽就一定越好", "A wider range is always better", "音域は広いほど必ず良いから"],
          ["音域只决定混音声像", "Range determines only the stereo pan", "音域はステレオ定位だけを決めるから"],
          ["音域会影响演唱舒适度和表现空间", "Range affects vocal comfort and expressive possibilities", "音域は歌いやすさと表現の幅に影響するから"],
          ["音域可以替代节奏设计", "Range can replace rhythmic design", "音域がリズム設計の代わりになるから"]
        ],
        2,
        ["合理音域应兼顾演唱或歌声库能力，以及歌曲所需的情绪表现。", "A suitable range balances the singer's or voicebank's capabilities with the song's expressive needs.", "適切な音域は、歌手や歌声ライブラリの能力と、曲に必要な表現の両方を考慮します。"]
      ),
      lessonQuestion(
        ["哪种方法最适合发展一个已有动机？", "Which method is suitable for developing an existing motif?", "既存のモチーフを発展させる方法として適切なのはどれですか？"],
        [
          ["完全随机地更换所有音符和节奏", "Randomly replace every note and rhythm", "すべての音符とリズムを無作為に置き換える"],
          ["只重复原始动机，不允许任何变化", "Repeat the original motif without any variation", "変化を一切加えず元のモチーフだけを繰り返す"],
          ["删除所有休止和长音", "Remove all rests and long notes", "すべての休符と長い音を削除する"],
          ["保留一个核心特征，再改变结尾、节奏或音高方向", "Keep one defining feature while changing the ending, rhythm, or pitch direction", "中心的な特徴を残し、終わり、リズム、音高の方向を変える"]
        ],
        3,
        ["有联系的变化能够保持主题辨识度，同时为旋律带来新的发展。", "Connected variation preserves the identity of the idea while giving the melody room to develop.", "つながりのある変化は、アイデアの पहचान性を保ちながら旋律を発展させます。"]
      )
    ]
  },
  {
    id: "harmony-and-chord-design",
    introduction: lessonText([
      "和声为旋律提供背景、方向和情绪色彩。设计和弦时，需要同时考虑调性、和弦功能、旋律音、低音走向和声部连接。本课将这些元素整合起来，帮助你为原创歌曲建立有逻辑且有表现力的和声。",
      "Harmony gives a melody context, direction, and emotional color. Chord design involves key, harmonic function, melody notes, bass movement, and voice leading. This lesson combines these elements to create logical and expressive harmony for an original song.",
      "和声はメロディーに背景、方向性、感情的な色彩を与えます。コードを設計するときは、調性、和声機能、メロディー音、ベースの動き、声部連結を合わせて考えます。このレッスンでは、オリジナル曲に論理性と表現力のある和声を作る方法を学びます。"
    ]),
    sections: [
      lessonSection(
        "choose-a-harmonic-center",
        ["确定调性与和弦功能", "Establish the Key and Harmonic Function", "調性と和声機能を決める"],
        [
          ["先确定歌曲的调性中心，并选择适合情绪和旋律的和弦材料。大调和小调只是常见的起点，调式、借用和弦和临时变化音也可以扩展色彩，但应当服务于音乐表达。", "Begin by establishing the tonal center and choosing chord materials that support the melody and mood. Major and minor keys are common starting points; modes, borrowed chords, and chromatic notes can expand the color when they serve the musical expression.", "まず調性の中心を決め、メロディーと感情に合うコード素材を選びます。長調と短調は一般的な出発点ですが、モード、借用和音、臨時的な変化音も、音楽表現に役立つ場合は色彩を広げます。"],
          ["和弦级数可以帮助理解和弦在调内的位置与功能。主和弦通常提供稳定感，属功能常带来向主和弦解决的倾向，下属功能则常用于离开稳定中心并推动进行。实际听感会受到旋律、节奏和编曲影响。", "Roman numerals help describe a chord's place and function within a key. Tonic harmony often provides stability, dominant harmony tends to create a pull toward tonic, and predominant harmony often moves away from stability toward the dominant. The actual effect also depends on melody, rhythm, and arrangement.", "ローマ数字による度数表記は、調の中でのコードの位置と機能を理解する助けになります。主和音は安定感を、属機能は主和音へ向かう力を生みやすく、前属機能は安定した中心から属和音へ進むことが多くあります。実際の印象はメロディー、リズム、編成にも左右されます。"]
        ],
        {
          title: ["C 大调中的基础级数", "Basic Roman Numerals in C Major", "Cメジャーの基本的な度数"],
          lines: [
            ["I：C 大三和弦，主功能。", "I: C major triad, tonic function.", "I：Cメジャー三和音、主機能。"],
            ["IV：F 大三和弦，常见下属功能。", "IV: F major triad, commonly predominant or subdominant.", "IV：Fメジャー三和音、一般的な下属機能。"],
            ["V：G 大三和弦，常见属功能。", "V: G major triad, dominant function.", "V：Gメジャー三和音、属機能。"]
          ]
        }
      ),
      lessonSection(
        "match-chords-to-melody",
        ["让和弦支持旋律", "Make Chords Support the Melody", "コードでメロディーを支える"],
        [
          ["分析旋律在每个和弦变化点附近的音。旋律的强拍长音通常值得优先考虑，因为它们会显著影响和弦听感。旋律音可以是和弦构成音，也可以是经过音、辅助音或延留音；不必要求每个旋律音都属于当前和弦。", "Examine the melody near each chord change. Sustained notes on strong beats deserve special attention because they strongly influence how a chord is perceived. A melody note may be a chord tone, passing tone, neighbor tone, or suspension; not every note must belong to the current chord.", "コードが変わる位置の近くにあるメロディー音を確認します。強拍の長い音はコードの印象に大きく影響するため、特に注意します。メロディー音はコードトーンだけでなく、経過音、隣接音、掛留音でも構いません。すべての音が現在のコードに含まれる必要はありません。"],
          ["如果和弦与旋律发生冲突，先确认该音是否是有意的非和弦音，再试听调整和弦、转位或旋律落点。不要仅凭理论标签判断对错；最终应检查实际听感、风格和表达目的。", "If a chord seems to clash with the melody, first determine whether the note is an intentional non-chord tone. Then audition alternatives such as a different chord, inversion, or melodic landing note. Do not judge solely by theoretical labels; check the sound, style, and expressive purpose.", "コードとメロディーがぶつかるように感じたら、まずその音が意図的な非和声音か確認します。そのうえで、別のコード、転回形、メロディーの着地点を試聴します。理論上の名称だけで判断せず、実際の響き、スタイル、表現の目的を確かめましょう。"]
        ],
        {
          title: ["旋律音与和弦的关系", "Melody Notes and Chord Relationship", "メロディー音とコードの関係"],
          lines: [
            ["旋律长音 E 可以由 C 大三和弦（C–E–G）支持。", "A sustained melody note E can be supported by C major (C–E–G).", "長く伸ばすメロディー音Eは、Cメジャー（C–E–G）で支えられる。"],
            ["旋律经过音 D 可以在 C 和弦上短暂出现。", "A passing melody note D may briefly occur over a C chord.", "経過音Dは、Cコード上に短く現れてもよい。"],
            ["选择和弦时同时试听旋律和低音。", "Audition the melody and bass together when choosing the chord.", "コードを選ぶときは、メロディーとベースを一緒に試聴する。"]
          ]
        }
      ),
      lessonSection(
        "inversions-and-voice-leading",
        ["转位、低音与声部连接", "Inversions, Bass, and Voice Leading", "転回形・ベース・声部連結"],
        [
          ["同一个和弦可以使用不同转位，让不同和弦音出现在低音位置。转位不会改变和弦的基本名称，却会改变低音线条、稳定感和与前后和弦的连接方式。选择转位时，应同时试听低音和整体和声。", "The same chord can use different inversions, placing different chord tones in the bass. An inversion does not change the chord's basic identity, but it changes the bass line, sense of stability, and connection to neighboring chords. Audition both the bass and the overall harmony when choosing one.", "同じコードでも転回形を変えることで、異なるコードトーンをベースに置けます。転回形はコードの基本的な種類を変えませんが、ベースライン、安定感、前後のコードとのつながりを変えます。選ぶときはベースと和声全体の両方を試聴します。"],
          ["声部连接关注每个声部如何从一个和弦移动到下一个和弦。让共同音适当保留，并尽量减少不必要的大跳，通常能得到平滑的连接；但有目的的跳进也能形成鲜明风格。避免声部挤在同一音区或产生不必要的交叉。", "Voice leading examines how each part moves from one chord to the next. Retaining common tones and minimizing unnecessary large leaps often creates smooth connections, although intentional leaps can establish a distinctive style. Avoid crowding parts into the same register or creating unnecessary voice crossings.", "声部連結では、各声部がコードから次のコードへどう動くかを考えます。共通音を保ち、不必要な大きな跳躍を減らすと滑らかにつながりやすくなりますが、意図的な跳躍が個性的な表現になることもあります。同じ音域に声部を詰め込みすぎたり、不必要に交差させたりしないようにします。"]
        ],
        {
          title: ["平滑连接示意", "Smooth Voice-Leading Sketch", "滑らかな声部連結の例"],
          lines: [
            ["C：低音 C；上方声部包含 E 与 G。", "C: bass C; upper parts include E and G.", "C：ベースはC、上声部にEとGを含む。"],
            ["Am：低音 A；共同音 E 可保留，其他声部就近移动。", "Am: bass A; the common tone E may remain while other parts move nearby.", "Am：ベースはA、共通音Eを保ち、他の声部は近い音へ動かす。"],
            ["F：低音 F；选择靠近前一和弦的音作为上方声部。", "F: bass F; choose nearby notes for the upper parts.", "F：ベースはF、上声部には前のコードに近い音を選ぶ。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["先确定调性中心，再考虑和弦级数与功能。", "Establish the tonal center before choosing chord degrees and functions.", "まず調性の中心を決め、その後にコードの度数と機能を考える。"],
      ["强拍和长音通常是和弦与旋律匹配的重要线索。", "Strong-beat and sustained melody notes are important clues for chord matching.", "強拍や長く伸ばすメロディー音は、コード選びの重要な手がかりになる。"],
      ["转位可以改变低音线条，而不改变和弦的基本身份。", "Inversions can change the bass line without changing the chord's basic identity.", "転回形はコードの基本的な種類を変えずに、ベースラインを変えられる。"],
      ["声部连接既要考虑平滑度，也要服务于音乐表达。", "Voice leading should consider smoothness while serving musical expression.", "声部連結では滑らかさだけでなく、音楽表現も考慮する。"]
    ]),
    activity: {
      title: lessonText(["为八小节旋律设计和声", "Design Harmony for an Eight-Bar Melody", "八小節のメロディーに和声を付ける"]),
      instructions: lessonList([
        ["选择一个调性，写出该调的主和弦、下属和弦和属和弦。", "Choose a key and write its tonic, predominant or subdominant, and dominant chords.", "調性を選び、その主和音、下属和音、属和音を書き出す。"],
        ["为八小节旋律标记每小节的重要长音和强拍音。", "Mark the important sustained and strong-beat notes in each bar of the eight-bar melody.", "八小節のメロディーで、各小節の重要な長音と強拍音に印を付ける。"],
        ["尝试至少两种和弦进行，并比较旋律与低音的配合。", "Try at least two chord progressions and compare how they support the melody and bass.", "少なくとも二種類のコード進行を試し、メロディーとベースとの相性を比べる。"],
        ["为其中一个和弦尝试转位，并调整上方声部，使连接更自然。", "Try an inversion for one chord and adjust the upper parts to make the connection more natural.", "一つのコードで転回形を試し、上声部を調整してつながりを自然にする。"]
      ]),
      reflection: lessonText([
        "哪一种和弦进行最能支持旋律的情绪？如果只听低音与旋律，和声方向是否仍然清楚？",
        "Which progression best supports the emotion of the melody? If you listen only to the bass and melody, is the harmonic direction still clear?",
        "どのコード進行がメロディーの感情を最もよく支えていますか。ベースとメロディーだけを聴いても、和声の方向性は分かるでしょうか。"
      ])
    },
    quiz: [
      lessonQuestion(
        ["在调性和声中，主功能通常带来什么感觉？", "What does tonic function commonly provide in tonal harmony?", "調性和声において、主機能は一般にどのような感覚を与えますか？"],
        [
          ["稳定感和调性中心感", "A sense of stability and tonal center", "安定感と調性の中心感"],
          ["必然的速度加快", "An unavoidable increase in tempo", "必然的なテンポの上昇"],
          ["立体声宽度增加", "An increase in stereo width", "ステレオ幅の拡大"],
          ["音频采样率提高", "A higher audio sample rate", "音声のサンプルレート上昇"]
        ],
        0,
        ["主功能通常建立或恢复调性稳定感，但具体听感也受旋律、节奏和编曲影响。", "Tonic function commonly establishes or restores tonal stability, although melody, rhythm, and arrangement also affect the result.", "主機能は一般に調性的な安定感を作る、または回復させますが、実際の印象はメロディー、リズム、編成にも左右されます。"]
      ),
      lessonQuestion(
        ["选择和弦时，为什么要特别留意旋律的强拍长音？", "Why pay special attention to sustained melody notes on strong beats when choosing chords?", "コードを選ぶとき、なぜ強拍の長いメロディー音に特に注意するのですか？"],
        [
          ["它们通常不会被听见", "They are usually inaudible", "通常は聴こえないから"],
          ["它们对和弦的实际听感影响较明显", "They can strongly influence how the chord is perceived", "コードの実際の聴こえ方に大きく影響するから"],
          ["它们决定音频文件格式", "They determine the audio file format", "音声ファイル形式を決めるから"],
          ["它们只能使用根音", "They can only use the root", "必ずルート音でなければならないから"]
        ],
        1,
        ["强拍和长音更容易成为听众注意的焦点，因此常是检查和弦匹配的重要位置。", "Strong beats and sustained notes are more likely to attract attention, making them useful points for checking chord compatibility.", "強拍や長い音は聴き手の注意を集めやすいため、コードとの相性を確認する重要な位置になります。"]
      ),
      lessonQuestion(
        ["和弦转位会产生什么变化？", "What does a chord inversion change?", "コードの転回形によって何が変わりますか？"],
        [
          ["一定改变歌曲调性", "It always changes the key of the song", "必ず曲の調性が変わる"],
          ["自动改变拍号", "It automatically changes the time signature", "自動的に拍子が変わる"],
          ["改变低音中使用的和弦音及其排列", "It changes which chord tone is in the bass and the chord's arrangement", "ベースに置くコードトーンと音の配置が変わる"],
          ["把和弦变成混响效果", "It turns the chord into a reverb effect", "コードをリバーブ効果に変える"]
        ],
        2,
        ["转位改变和弦音在低音和上方声部中的排列，但通常不改变和弦的基本身份。", "An inversion changes the arrangement of chord tones in the bass and upper parts without usually changing the chord's basic identity.", "転回形はベースと上声部におけるコードトーンの配置を変えますが、通常コードの基本的な種類は変えません。"]
      ),
      lessonQuestion(
        ["声部连接中，哪种做法通常有助于形成平滑的和声移动？", "Which approach often helps create smooth harmonic movement in voice leading?", "声部連結で、滑らかな和声の動きに役立つ方法はどれですか？"],
        [
          ["保留合适的共同音，并减少不必要的大跳", "Retain suitable common tones and reduce unnecessary large leaps", "適切な共通音を保ち、不必要な大きな跳躍を減らす"],
          ["让所有声部始终演奏同一个音", "Make every part play the same note at all times", "すべての声部に常に同じ音を演奏させる"],
          ["每次和弦变化都随机移动所有声部", "Move every part randomly at each chord change", "コードが変わるたびに全声部を無作為に動かす"],
          ["完全忽略低音线条", "Ignore the bass line completely", "ベースラインを完全に無視する"]
        ],
        0,
        ["共同音和较小的声部移动通常能让和弦连接更连贯，但有目的的跳进也可以用于表达。", "Common tones and smaller part movements often make chord connections more coherent, although intentional leaps can also serve expression.", "共通音と小さな声部移動はコードのつながりを自然にしやすい一方、意図的な跳躍も表現に役立ちます。"]
      )
    ]
  },
  {
    id: "full-instrumental-arrangement",
    introduction: lessonText([
      "本课将旋律、和声、节奏与音色组织成完整伴奏。编曲不只是增加乐器，而是让每个声部承担清晰的音乐职责，并为主唱留下空间。",
      "This lesson combines melody, harmony, rhythm, and timbre into a complete instrumental arrangement. Arranging is not simply adding instruments: every part needs a clear musical role, and the lead vocal needs room.",
      "このレッスンでは、メロディー、ハーモニー、リズム、音色を組み合わせて伴奏全体を作ります。アレンジは楽器を増やすだけではなく、各パートに役割を与え、主旋律の歌声が入る余地を確保することです。"
    ]),
    sections: [
      lessonSection(
        "arrangement-architecture",
        ["编曲结构与段落", "Arrangement Architecture and Sections", "アレンジの構成とセクション"],
        [
          ["先确定歌曲段落的功能：主歌可以较克制地建立节奏与和声，预副歌可以逐步增加张力，副歌则通过音域、节奏密度、音色或层次形成更鲜明的能量。段落变化应服务于歌曲表达，而不是机械地增加轨道。", "Begin by defining the function of each section. A verse may establish rhythm and harmony with restraint; a pre-chorus can build tension; and a chorus can create greater energy through register, rhythmic density, timbre, or layers. Section changes should serve the song rather than mechanically adding tracks.", "まず各セクションの役割を決めます。Aメロではリズムと和声を控えめに提示し、Bメロでは緊張感を高め、サビでは音域、リズムの密度、音色、レイヤーによってエネルギーを強められます。変化はトラック数を増やすためではなく、曲の表現に役立つものであるべきです。"],
          ["可以先制作一个简化版本：鼓、贝斯、和弦与主旋律。确认歌曲的结构和情绪成立后，再安排过门、铺底、装饰音和转场效果。这样能避免复杂编曲掩盖尚未解决的结构问题。", "Start with a reduced arrangement: drums, bass, chords, and the lead melody. Once the structure and emotional direction work, add fills, pads, ornaments, and transitions. This prevents elaborate production from hiding unresolved structural problems.", "ドラム、ベース、コード、主旋律だけの簡潔なアレンジから始めます。構成と感情の流れが成立したら、フィル、パッド、装飾音、トランジションを加えます。これにより、複雑な制作で構成上の問題を覆い隠すことを防げます。"]
        ],
        {
          title: ["段落层次示例", "Example of Section Development", "セクション展開の例"],
          lines: [
            ["主歌：轻鼓组、简洁贝斯、少量和弦铺底。", "Verse: restrained drums, a simple bass line, and sparse chord support.", "Aメロ：控えめなドラム、シンプルなベース、少ないコード伴奏。"],
            ["副歌：更完整的鼓组、宽广和弦与回应旋律。", "Chorus: fuller drums, broader chords, and a melodic response.", "サビ：より充実したドラム、広がりのあるコード、応答するメロディー。"]
          ]
        }
      ),
      lessonSection(
        "instrument-register-and-frequency",
        ["乐器分工、音区与频段", "Instrument Roles, Register, and Frequency", "楽器の役割・音域・周波数"],
        [
          ["低音声部通常承担根音、节奏推动或旋律性低音；中音区的键盘、吉他和铺底音色可以提供和声；高音区的旋律、装饰音和打击乐则补充亮度与细节。实际音色频谱会重叠，不能只凭乐器名称判断它占据哪个频段。", "Low parts often provide roots, rhythmic drive, or melodic bass lines. Mid-register keys, guitars, and pads can support harmony, while high melodies, ornaments, and percussion add brightness and detail. Real instrument spectra overlap, so frequency roles cannot be determined by instrument names alone.", "低音パートはルート音、リズムの推進力、または旋律的なベースを担います。中音域の鍵盤、ギター、パッドは和声を支え、高音域のメロディーや装飾音、打楽器は明るさと細部を加えます。実際の周波数帯は重なるため、楽器名だけで担当帯域を決めることはできません。"],
          ["检查每个声部的音域和演奏密度。如果贝斯、左手键盘和低音合成器同时演奏复杂内容，低频可能变得拥挤；如果所有声部都在同一音区演奏密集节奏，主旋律就不容易突出。可以通过移调、删减音符、改变节奏或音色来分配空间。", "Check the register and activity of every part. If bass, left-hand keys, and a low synthesizer all play dense material, the low end may become crowded. If every part plays busy rhythms in the same register, the lead may lose focus. Reassign space by changing register, removing notes, altering rhythms, or choosing different timbres.", "各パートの音域と動きの密度を確認します。ベース、鍵盤の左手、低音シンセが同時に複雑な演奏をすると低域が混雑することがあります。すべてのパートが同じ音域で細かく動くと主旋律が埋もれます。音域、音数、リズム、音色を調整して空間を分けましょう。"]
        ],
        {
          title: ["声部职责示例", "Example of Part Responsibilities", "パートの役割の例"],
          lines: [
            ["贝斯：根音与节奏推动；键盘：和弦；主唱：核心旋律。", "Bass: roots and groove; keys: chords; lead vocal: the central melody.", "ベース：ルート音とグルーヴ、鍵盤：コード、リードボーカル：中心となるメロディー。"],
            ["吉他或合成器：在主唱停顿处提供短回应。", "Guitar or synth: short responses during vocal gaps.", "ギターやシンセ：歌の隙間に短い応答フレーズを入れる。"]
          ]
        }
      ),
      lessonSection(
        "space-dynamics-and-transitions",
        ["层次、动态与段落衔接", "Layers, Dynamics, and Transitions", "レイヤー・ダイナミクス・セクションの接続"],
        [
          ["层次来自不同声部在节奏、音区、音色和演奏方式上的互补。两个音色相似、节奏相同的声部不一定能增加清晰度；有时删去一个声部，反而能让整体更有力量。", "Layers come from complementary parts with different rhythms, registers, timbres, and articulations. Two similar sounds playing the same rhythm do not necessarily improve clarity; removing one part can sometimes make the arrangement stronger.", "レイヤーは、異なるリズム、音域、音色、奏法を持つパートの相互補完によって生まれます。似た音色で同じリズムを演奏する二つのパートが、必ずしも明瞭さを高めるとは限りません。一つを削ることで全体が強くなる場合もあります。"],
          ["动态不仅来自音量自动化，也来自音符数量、音域、节奏密度和配器变化。过门、反向音效、鼓组填充和短暂留白可以帮助连接段落，但应与节拍、调性和歌曲风格保持一致。", "Dynamics are shaped not only by volume automation but also by note count, register, rhythmic density, and instrumentation. Fills, risers, drum fills, and brief moments of silence can connect sections, but should fit the beat, key, and style.", "ダイナミクスは音量オートメーションだけでなく、音数、音域、リズムの密度、楽器編成によっても変化します。フィル、ライザー、ドラムフィル、短い無音はセクションをつなげますが、拍、調性、曲のスタイルに合わせる必要があります。"]
        ],
        {
          title: ["副歌进入前的设计", "Preparing a Chorus Entrance", "サビに入る前の演出"],
          lines: [
            ["预副歌逐渐增加节奏密度，并让高频装饰音向前推进。", "Gradually increase rhythmic density and build anticipation with high-register ornaments.", "Bメロでリズムの密度を徐々に高め、高音域の装飾音で期待感を作る。"],
            ["进入副歌时让完整鼓组和主和弦同时出现，形成明确对比。", "Bring in the full drums and main chord texture together to create a clear contrast.", "サビの頭でフルドラムと主要なコードレイヤーを同時に加え、明確な対比を作る。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["先明确段落功能，再决定配器。", "Define each section's purpose before choosing instrumentation.", "楽器を決める前に各セクションの役割を明確にする。"],
      ["每个声部都应有清楚且互补的职责。", "Every part should have a clear and complementary role.", "各パートに明確で補完的な役割を与える。"],
      ["音区、节奏密度和音色都能帮助分配空间。", "Register, rhythmic density, and timbre all help create separation.", "音域、リズムの密度、音色はいずれも空間の分担に役立つ。"],
      ["删减不必要的声部有时比继续叠加更有效。", "Removing unnecessary parts can be more effective than adding layers.", "不要なパートを削る方が、レイヤーを増やすより効果的な場合がある。"]
    ]),
    activity: {
      title: lessonText(["制作一段完整伴奏", "Build a Complete Instrumental Section", "伴奏の一部を完成させる"]),
      instructions: lessonList([
        ["选择一段 8 或 16 小节的原创旋律。", "Choose an original melody lasting 8 or 16 bars.", "8小節または16小節のオリジナルメロディーを選ぶ。"],
        ["先加入鼓组、贝斯和和弦，确认节奏与和声成立。", "Add drums, bass, and chords first, then check the groove and harmony.", "まずドラム、ベース、コードを加え、グルーヴと和声を確認する。"],
        ["为主唱安排空间，再加入一到两个补充声部。", "Leave room for the lead vocal, then add one or two supporting parts.", "リードボーカルのための空間を残し、補助パートを一つか二つ加える。"],
        ["制作主歌与副歌的层次对比，并检查每个声部是否必要。", "Create a verse-to-chorus contrast and check whether every part is necessary.", "Aメロとサビのレイヤーに差をつけ、すべてのパートが必要か確認する。"]
      ]),
      reflection: lessonText(["如果静音其中一个声部，作品会失去什么？它的职责是否可以由其他声部更自然地承担？", "What is lost when you mute one part? Could another part fulfill its role more naturally?", "一つのパートをミュートすると何が失われますか。その役割を別のパートがより自然に担えますか？"])
    },
    quiz: [
      lessonQuestion(
        ["编曲中，为什么要先明确每个段落的功能？", "Why define the function of each section before arranging?", "アレンジの前に各セクションの役割を決めるのはなぜですか？"],
        [["为了让所有段落使用相同配器", "So every section uses identical instrumentation", "すべてのセクションを同じ編成にするため"], ["为了让配器变化服务于歌曲发展", "So instrumentation supports the song's development", "楽器編成の変化を曲の展開に役立てるため"], ["为了避免使用贝斯", "To avoid using bass", "ベースを使わないため"], ["为了固定最终响度", "To fix final loudness", "最終ラウドネスを固定するため"]],
        1,
        ["段落功能决定能量、密度和配器如何变化。", "Section functions guide changes in energy, density, and instrumentation.", "セクションの役割がエネルギー、密度、編成の変化を決めます。"]
      ),
      lessonQuestion(
        ["当低频听起来过于拥挤时，哪种方法值得优先尝试？", "When the low end sounds crowded, what is a useful first step?", "低域が混雑して聴こえるとき、最初に試すとよい方法はどれですか？"],
        [["让所有低音声部加倍", "Double every low part", "すべての低音パートを重ねる"], ["增加更多低频混响", "Add more low-frequency reverb", "低域のリバーブを増やす"], ["检查各声部音域和音符密度并删减冲突内容", "Review register and note density, then remove conflicting material", "各パートの音域と音数を確認し、競合する内容を減らす"], ["把主旋律移到最低音区", "Move the lead melody to the lowest register", "主旋律を最低音域に移す"]],
        2,
        ["低频拥挤常与音区和编写密度重叠有关，应先检查声部安排。", "Low-end congestion often comes from overlapping registers and dense parts, so inspect the arrangement first.", "低域の混雑は音域やパートの密度の重なりが原因になりやすいため、まず編成を確認します。"]
      ),
      lessonQuestion(
        ["哪种做法有助于让主唱更清晰？", "Which approach can help the lead vocal remain clear?", "リードボーカルを聴き取りやすくする方法はどれですか？"],
        [["所有乐器持续演奏最密集的节奏", "Have every instrument play its densest rhythm continuously", "すべての楽器に最も密なリズムを演奏させ続ける"], ["让所有声部与主唱使用相同音区", "Put every part in the same register as the vocal", "すべてのパートを歌と同じ音域に置く"], ["在主唱停顿处增加更多主旋律", "Add more lead melody during every vocal pause", "歌の休みすべてに主旋律を追加する"], ["调整伴奏音区、密度与节奏，为主唱留出空间", "Adjust accompaniment register, density, and rhythm to leave room for the vocal", "伴奏の音域、密度、リズムを調整して歌のための空間を作る"]],
        3,
        ["通过音区、密度和节奏安排，可以减少伴奏对主唱的遮蔽。", "Register, density, and rhythmic choices can reduce masking of the lead vocal.", "音域、密度、リズムを調整すると、伴奏が歌を覆い隠すことを減らせます。"]
      ),
      lessonQuestion(
        ["动态变化可以通过什么方式实现？", "How can dynamic development be created?", "ダイナミクスの変化はどのように作れますか？"],
        [["只改变母带限制器阈值", "Only changing the mastering limiter threshold", "マスタリングリミッターのスレッショルドだけを変える"], ["改变音量、音符数量、音区和配器密度", "Changing volume, note count, register, and instrumentation density", "音量、音数、音域、楽器編成の密度を変える"], ["只改变工程文件名称", "Only changing the project filename", "プロジェクト名だけを変える"], ["只提高采样率", "Only increasing the sample rate", "サンプルレートだけを上げる"]],
        1,
        ["动态不仅是音量，也包括编曲密度、音区和声部数量的变化。", "Dynamics involve more than volume; arrangement density, register, and part count also contribute.", "ダイナミクスは音量だけでなく、編曲の密度、音域、パート数の変化にも関係します。"]
      )
    ]
  },
  {
    id: "vocal-production-and-tuning",
    introduction: lessonText([
      "本课整合歌声制作与调声流程。无论使用真人录音还是歌声合成引擎，都需要关注音符、歌词、发音、音高、表情和混音之间的关系。",
      "This lesson brings vocal production and tuning together. Whether using a human recording or a vocal synthesis engine, you need to consider the relationships among notes, lyrics, pronunciation, pitch, expression, and mixing.",
      "このレッスンでは、歌声制作と調声の流れをまとめます。人間の歌声を録音する場合も歌声合成エンジンを使う場合も、ノート、歌詞、発音、ピッチ、表現、ミックスの関係を考える必要があります。"
    ]),
    sections: [
      lessonSection(
        "vocal-source-and-session",
        ["歌声来源与制作流程", "Vocal Sources and Production Workflow", "歌声の種類と制作ワークフロー"],
        [
          ["歌声可以来自真人录音，也可以由 VOCALOID、Synthesizer V、ACE Studio 等不同歌声合成系统生成。不同产品、版本、引擎和歌声库的编辑方式与可用参数并不完全相同，因此应先了解当前工具的能力和限制。", "Vocals may come from human recordings or from different synthesis systems such as VOCALOID, Synthesizer V, and ACE Studio. Editing workflows and available parameters vary by product, version, engine, and voice database, so first understand the capabilities and limits of the tool in use.", "歌声は人間の録音、またはVOCALOID、Synthesizer V、ACE Studioなどの歌声合成システムから得られます。編集方法や利用できるパラメーターは製品、バージョン、エンジン、歌声データベースによって異なるため、まず使用するツールの機能と制限を確認しましょう。"],
          ["典型的流程包括准备歌词和旋律、选择歌声来源、输入或录制音符、处理发音与节奏、调整音高和表情、试听渲染结果、修正问题，最后导出并与伴奏整合。每一步都应保留可回退的工程版本。", "A typical workflow includes preparing lyrics and melody, choosing a vocal source, entering or recording notes, editing pronunciation and timing, shaping pitch and expression, auditioning renders, correcting problems, and exporting the result for integration with the backing track. Keep reversible project versions throughout.", "一般的な流れは、歌詞とメロディーの準備、歌声ソースの選択、ノート入力または録音、発音とタイミングの編集、ピッチと表現の調整、レンダーの試聴、問題の修正、書き出しと伴奏への統合です。各段階で戻れるプロジェクト版を保存しましょう。"]
        ],
        {
          title: ["合成歌声工作流程", "Synthetic Vocal Workflow", "歌声合成のワークフロー"],
          lines: [
            ["歌词与旋律 → 音符和音节 → 发音检查 → 表情调整。", "Lyrics and melody → notes and syllables → pronunciation check → expression shaping.", "歌詞とメロディー → ノートと音節 → 発音確認 → 表現の調整。"],
            ["试听渲染 → 修正问题 → 导出音频 → 与伴奏混合。", "Audition render → correct issues → export audio → mix with the instrumental.", "レンダーを試聴 → 問題を修正 → 音声を書き出す → 伴奏とミックスする。"]
          ]
        }
      ),
      lessonSection(
        "pronunciation-pitch-and-expression",
        ["发音、音高与表情", "Pronunciation, Pitch, and Expression", "発音・ピッチ・表現"],
        [
          ["歌词字符不一定与发音单位一一对应。grapheme 指书写单位，phoneme 指能够区分语音意义的音系单位；具体合成系统还可能使用音素序列、音节拆分或歌声库特定的发音标记。应检查音节边界、辅音时序和元音长度。", "Written characters do not always map one-to-one to pronunciation units. A grapheme is a writing unit, while a phoneme is a contrastive sound unit. Synthesis systems may also use phoneme sequences, syllable segmentation, or voicebank-specific pronunciation labels. Check syllable boundaries, consonant timing, and vowel length.", "書記素（grapheme）と音素（phoneme）は同じものではありません。合成システムによっては音素列、音節分割、歌声データベース固有の発音ラベルも使われます。音節の境界、子音のタイミング、母音の長さを確認しましょう。"],
          ["音高编辑应先保证旋律中心音高和音符时值正确，再考虑起音偏移、滑音、颤音和细微音准变化。表情可以来自力度、音量、气声、音色或张力等控制，但参数名称和实现随软件与引擎而变化，不应假设所有工具都有相同控制项。", "Pitch editing should first establish correct target notes and durations, then consider onset deviations, portamento, vibrato, and subtle intonation. Expression may involve dynamics, volume, breathiness, timbre, or tension controls, but names and implementations vary across software and engines.", "ピッチ編集では、まず目標音高とノートの長さを正しく設定し、その後で発音時のずれ、ポルタメント、ビブラート、細かな音程変化を調整します。表現には強弱、音量、息っぽさ、音色、張りなどが関係しますが、名称や実装はソフトやエンジンによって異なります。"]
        ],
        {
          title: ["调声检查示例", "Example of a Tuning Check", "調声チェックの例"],
          lines: [
            ["先检查歌词是否被正确分配到音符，以及辅音是否清楚。", "First check that lyrics are assigned to the correct notes and consonants are clear.", "歌詞が正しいノートに割り当てられているか、子音が明瞭かを先に確認する。"],
            ["再调整长音的音高表达、短语呼吸和句尾动态。", "Then shape sustained-note pitch expression, phrase breathing, and phrase endings.", "その後、長音のピッチ表現、フレーズの呼吸、語尾のダイナミクスを整える。"]
          ]
        }
      ),
      lessonSection(
        "vocal-mix-and-integration",
        ["歌声混音与伴奏融合", "Vocal Mixing and Integration", "歌声のミックスと伴奏への統合"],
        [
          ["歌声与伴奏整合时，先检查音量和增益结构，再处理频率遮蔽、动态、空间和立体声位置。不要为了让歌声突出而一味提高音量；适当调整伴奏编曲、均衡和自动化，往往更自然。", "When integrating vocals with an instrumental, check levels and gain staging first, then address frequency masking, dynamics, space, and stereo placement. Do not rely only on raising vocal volume; adjusting the arrangement, EQ, and automation can be more natural.", "歌声と伴奏を統合するときは、まず音量とゲイン構成を確認し、その後で周波数のマスキング、ダイナミクス、空間、定位を調整します。歌声の音量を上げるだけで解決しようとせず、伴奏のアレンジ、EQ、オートメーションも活用しましょう。"],
          ["比较干声与处理后的声音，并在整段歌曲中试听。混响和延迟可以提供空间感，但过多效果会降低歌词清晰度；压缩可以控制动态，却不能代替正确的录音电平、演唱或调声。", "Compare the dry vocal with the processed version and audition it across the whole song. Reverb and delay can create space, but excessive effects reduce lyric clarity. Compression can control dynamics, but cannot replace appropriate recording levels, performance, or tuning.", "ドライ音と処理後の歌声を比較し、曲全体で試聴します。リバーブやディレイは空間を作りますが、かけすぎると歌詞が不明瞭になります。コンプレッサーはダイナミクスを整えますが、適切な録音レベル、歌唱、調声の代わりにはなりません。"]
        ],
        {
          title: ["歌声融入伴奏", "Blending a Vocal into an Instrumental", "歌声を伴奏になじませる"],
          lines: [
            ["先用音量平衡让歌词清晰可辨，再检查中频是否被键盘或吉他遮蔽。", "Balance levels so the lyrics are intelligible, then check whether keys or guitars mask the vocal midrange.", "歌詞が聞き取れる音量に整え、鍵盤やギターが歌声の中域を覆っていないか確認する。"],
            ["少量空间效果与自动化可帮助歌声自然融入整首作品。", "Subtle spatial effects and automation can help the vocal sit naturally in the full production.", "控えめな空間系エフェクトとオートメーションで、歌声を作品全体になじませる。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["歌声制作流程应包含准备、输入或录制、编辑、试听、修正和导出。", "A vocal workflow includes preparation, entry or recording, editing, auditioning, correction, and export.", "歌声制作には準備、入力または録音、編集、試聴、修正、書き出しが含まれる。"],
      ["grapheme 是书写单位，phoneme 是语音对比单位。", "A grapheme is a writing unit; a phoneme is a contrastive sound unit.", "graphemeは書記単位、phonemeは音韻上の対立を担う音の単位。"],
      ["音高和表情控制因软件、引擎和歌声库而异。", "Pitch and expression controls vary by software, engine, and voice database.", "ピッチや表現の制御はソフト、エンジン、歌声データベースによって異なる。"],
      ["歌声混音要兼顾清晰度、动态、频率空间和整体平衡。", "Vocal mixing must balance intelligibility, dynamics, frequency space, and the full production.", "歌声のミックスでは明瞭さ、ダイナミクス、周波数の空間、全体のバランスを考える。"]
    ]),
    activity: {
      title: lessonText(["完成一段歌声制作", "Produce and Tune a Vocal Passage", "歌声の一節を制作・調声する"]),
      instructions: lessonList([
        ["选择 4 至 8 小节旋律，准备对应歌词和节奏。", "Choose a 4–8 bar melody and prepare matching lyrics and rhythm.", "4〜8小節のメロディーを選び、歌詞とリズムを準備する。"],
        ["使用真人录音或可用的歌声合成工具生成初版。", "Create a first version using a human recording or an available vocal synthesis tool.", "人間の録音、または利用できる歌声合成ツールで初版を作る。"],
        ["检查音符、歌词分配、辅音时序、元音长度和音高表达。", "Check notes, lyric assignment, consonant timing, vowel length, and pitch expression.", "ノート、歌詞の割り当て、子音のタイミング、母音の長さ、ピッチ表現を確認する。"],
        ["将歌声与伴奏混合，比较处理前后并保存工程版本。", "Mix the vocal with the instrumental, compare before and after processing, and save a project version.", "歌声を伴奏とミックスし、処理前後を比較してプロジェクト版を保存する。"]
      ]),
      reflection: lessonText(["哪些调整真正改善了歌词清晰度和情感表达？哪些效果只是让声音变得更复杂？", "Which edits genuinely improved lyric intelligibility and emotional expression? Which effects only made the sound more complicated?", "歌詞の明瞭さや感情表現を本当に改善した調整はどれですか。音を複雑にしただけの処理はありませんか？"])
    },
    quiz: [
      lessonQuestion(
        ["以下哪项最准确地区分 grapheme 与 phoneme？", "Which statement best distinguishes a grapheme from a phoneme?", "graphemeとphonemeの違いとして最も適切なのはどれですか？"],
        [["两者都只表示音量", "Both refer only to volume", "どちらも音量だけを表す"], ["grapheme 是书写单位，phoneme 是语音对比单位", "A grapheme is a writing unit; a phoneme is a contrastive sound unit", "graphemeは書記単位、phonemeは音韻上の対立を担う音の単位"], ["phoneme 一定等于一个汉字", "A phoneme always equals one Chinese character", "phonemeは必ず漢字一文字と同じ"], ["grapheme 是混响参数", "A grapheme is a reverb parameter", "graphemeはリバーブのパラメーター"]],
        1,
        ["文字和语音单位属于不同层面，不能简单地一一对应。", "Writing units and sound units belong to different levels and do not always map one-to-one.", "文字の単位と音声の単位は異なる階層にあり、必ずしも一対一には対応しません。"]
      ),
      lessonQuestion(
        ["为什么不能假设不同歌声合成软件拥有完全相同的参数？", "Why should you not assume different vocal synthesis tools share identical parameters?", "異なる歌声合成ソフトが同じパラメーターを持つと仮定してはいけないのはなぜですか？"],
        [["因为功能会随产品、版本、引擎和歌声库而变化", "Because features vary by product, version, engine, and voice database", "機能は製品、バージョン、エンジン、歌声データベースによって異なるから"], ["因为所有软件都只能输出 MIDI", "Because all tools can only export MIDI", "すべてのソフトがMIDIしか出力できないから"], ["因为音高不需要编辑", "Because pitch never needs editing", "ピッチ編集が不要だから"], ["因为歌词不影响发音", "Because lyrics do not affect pronunciation", "歌詞が発音に影響しないから"]],
        0,
        ["不同工具的控制方式和可用功能并不统一，应以实际软件和歌声库为准。", "Controls and features are not standardized across tools; consult the actual software and voice database.", "制御方法や機能はツール間で統一されていないため、実際のソフトと歌声データベースを確認します。"]
      ),
      lessonQuestion(
        ["调声时，哪种检查顺序更合理？", "Which tuning workflow is more sensible?", "調声ではどの確認順序がより適切ですか？"],
        [["先加大量混响，再检查歌词", "Add heavy reverb first, then check lyrics", "先に大量のリバーブを加えてから歌詞を確認する"], ["只调整音量，不检查音符", "Adjust only volume and ignore notes", "音量だけを調整しノートを確認しない"], ["先确认音符与歌词，再检查发音时序和音高，最后处理表情与混音", "Check notes and lyrics first, then pronunciation timing and pitch, followed by expression and mixing", "まずノートと歌詞を確認し、次に発音のタイミングとピッチ、最後に表現とミックスを調整する"], ["先导出母带，再修改旋律", "Master the export first, then change the melody", "先にマスタリングしてからメロディーを変更する"]],
        2,
        ["先解决基础信息和发音问题，再处理表情与混音，能减少重复工作。", "Fix fundamental note and pronunciation issues before expression and mixing to reduce rework.", "基本的なノートと発音の問題を先に解決してから表現とミックスを行うと、手戻りを減らせます。"]
      ),
      lessonQuestion(
        ["压缩器在歌声混音中的主要作用是什么？", "What is the primary role of compression in vocal mixing?", "歌声のミックスにおけるコンプレッサーの主な役割は何ですか？"],
        [["替代正确的发音和演唱", "Replace correct pronunciation and performance", "正しい発音と歌唱の代わりになる"], ["控制动态范围，但不能替代良好的录音和调声", "Control dynamic range without replacing good recording and tuning", "ダイナミックレンジを整えるが、良い録音や調声の代わりにはならない"], ["自动修复所有音高错误", "Automatically fix every pitch error", "すべてのピッチの誤りを自動修正する"], ["决定歌曲拍号", "Determine the song's time signature", "曲の拍子を決める"]],
        1,
        ["压缩器控制动态起伏，音准、发音和表演仍需在制作环节中正确处理。", "Compression controls level variation; pitch, pronunciation, and performance still need to be handled during production.", "コンプレッサーは音量変化を整えますが、音程、発音、表現は制作段階で適切に処理する必要があります。"]
      )
    ]
  },
  {
    id: "final-mix-export-and-review",
    introduction: lessonText([
      "本课完成最终混音、导出和作品复盘。目标不只是得到一个响亮的文件，而是确保作品在不同播放环境中保持清晰、平衡、完整，并且能够安全地交付和归档。",
      "This lesson covers final mixing, export, and project review. The goal is not merely to create a loud file, but to make sure the production remains clear, balanced, and complete across playback systems and can be delivered and archived safely.",
      "このレッスンでは、最終ミックス、書き出し、作品の振り返りを行います。単に音量の大きいファイルを作るのではなく、さまざまな再生環境で明瞭さとバランスを保ち、安全に納品・保存できる状態を目指します。"
    ]),
    sections: [
      lessonSection(
        "final-mix-quality-control",
        ["最终混音与质量检查", "Final Mix and Quality Control", "最終ミックスと品質チェック"],
        [
          ["最终混音前先检查轨道增益、总线电平和主输出余量，避免不必要的削波。逐段试听歌曲，检查剪辑、爆音、点击声、静音、突兀的自动化和效果器尾音。不要只依赖波形或电平表，也要实际聆听。", "Before the final mix, check track gain, bus levels, and master output headroom to avoid unnecessary clipping. Audition the entire song and look for edits, pops, clicks, silence, abrupt automation, and effect tails. Do not rely only on waveforms or meters; listen carefully.", "最終ミックスの前に、トラックゲイン、バスレベル、マスター出力のヘッドルームを確認し、不要なクリッピングを避けます。曲全体を聴き、編集点、ポップノイズ、クリック音、無音、急なオートメーション、エフェクトの余韻を確認します。波形やメーターだけでなく、実際に聴いて判断しましょう。"],
          ["使用熟悉的参考作品进行比较时，应尽量匹配试听音量，并比较频谱平衡、低频控制、人声位置、动态和整体空间。还要在耳机、扬声器和较小音量下检查作品，确认主要内容仍然清楚。", "When comparing familiar reference tracks, match listening levels as closely as possible and compare tonal balance, low-end control, vocal placement, dynamics, and space. Also check the mix on headphones, speakers, and at low volume to make sure essential elements remain clear.", "よく知っている参考曲と比較するときは、できるだけ再生音量を合わせ、音色バランス、低域の制御、ボーカルの位置、ダイナミクス、空間を比べます。ヘッドホン、スピーカー、小音量でも確認し、重要な要素が明瞭に聴こえるか確かめましょう。"]
        ],
        {
          title: ["最终检查清单示例", "Example Final Quality Checklist", "最終品質チェックの例"],
          lines: [
            ["检查人声、贝斯、鼓组和主旋律是否平衡。", "Check the balance of vocals, bass, drums, and lead elements.", "ボーカル、ベース、ドラム、主旋律のバランスを確認する。"],
            ["检查开头、结尾、转场、噪声和效果器尾音。", "Check the beginning, ending, transitions, noise, and effect tails.", "冒頭、末尾、トランジション、ノイズ、エフェクトの余韻を確認する。"]
          ]
        }
      ),
      lessonSection(
        "loudness-true-peak-and-export",
        ["响度、True Peak 与导出格式", "Loudness, True Peak, and Export Formats", "ラウドネス・True Peak・書き出し形式"],
        [
          ["dBFS 描述数字音频相对于满刻度的电平；True Peak 用于估计数字采样点之间重建波形可能达到的峰值。峰值电平、综合响度和响度动态是不同概念。应根据发布平台或交付要求设定目标，不要为了追求更高响度而牺牲清晰度和动态。", "dBFS describes digital audio level relative to full scale; true peak estimates the peak the reconstructed waveform may reach between digital samples. Peak level, integrated loudness, and loudness dynamics are different concepts. Set targets according to platform or delivery requirements rather than sacrificing clarity and dynamics for loudness.", "dBFSはデジタル音声のフルスケールに対するレベルを表し、True Peakはサンプル間で再構成される波形のピークを推定します。ピークレベル、統合ラウドネス、ラウドネスのダイナミクスは別の概念です。明瞭さやダイナミクスを犠牲にせず、公開先や納品要件に合わせて目標を決めましょう。"],
          ["导出时确认文件格式、采样率、位深、声道数和文件名称。无损 PCM WAV 常用于高质量交付；压缩格式适合某些发布或传输场景，但会引入编码损失。位深转换到较低精度时，可根据流程和目标格式考虑适当的抖动处理。", "When exporting, confirm file format, sample rate, bit depth, channel count, and filename. Lossless PCM WAV is common for high-quality delivery; compressed formats suit some distribution and transfer scenarios but introduce encoding losses. When reducing bit depth, consider appropriate dithering for the workflow and target format.", "書き出し時には、ファイル形式、サンプルレート、ビット深度、チャンネル数、ファイル名を確認します。高品質な納品には可逆PCM WAVがよく使われます。圧縮形式は配信や転送に便利ですが、符号化による損失が生じます。ビット深度を下げる場合は、制作手順と形式に応じて適切なディザリングを検討しましょう。"]
        ],
        {
          title: ["导出设置示例", "Example Export Settings", "書き出し設定の例"],
          lines: [
            ["制作母版：按项目要求选择 WAV、采样率和位深。", "Production master: choose WAV, sample rate, and bit depth according to the project requirements.", "制作マスター：プロジェクトの要件に合わせてWAV、サンプルレート、ビット深度を選ぶ。"],
            ["网络发布：按平台要求另行生成压缩版本，并试听编码结果。", "Online release: create a separate compressed version for the platform and audition the encoded result.", "ネット公開：プラットフォームの要件に合わせて圧縮版を別途作り、エンコード後の音を試聴する。"]
          ]
        }
      ),
      lessonSection(
        "delivery-archive-and-review",
        ["交付、归档与作品复盘", "Delivery, Archiving, and Project Review", "納品・アーカイブ・作品の振り返り"],
        [
          ["最终交付前确认文件能够正常打开、长度正确、左右声道完整，并且没有意外的静音或截断。根据需要准备主母带、伴奏版、纯人声版、工程文件或其他指定版本，并用清晰的文件名区分。", "Before delivery, confirm that files open correctly, have the expected duration, contain both channels, and have no accidental silence or truncation. Prepare the master, instrumental, vocal-only, project file, or other requested versions, using clear filenames to distinguish them.", "納品前にファイルが正常に開けること、長さが正しいこと、左右チャンネルがそろっていること、意図しない無音や途切れがないことを確認します。必要に応じてマスター、インスト版、ボーカルのみの版、プロジェクトファイルなどを用意し、明確なファイル名で区別しましょう。"],
          ["归档应包含工程文件、必要的音频素材、使用到的资源说明、导出版本和备份。记录使用的插件、歌声库或素材来源及其授权条件。复盘时记录做得好的地方、仍需改进的问题和下一次制作的具体行动。", "An archive should include the project, required audio assets, resource notes, export versions, and backups. Record plugins, voice databases, sample sources, and their licensing conditions. In the review, document strengths, unresolved issues, and concrete actions for the next project.", "アーカイブにはプロジェクト、必要な音声素材、素材の説明、書き出し版、バックアップを含めます。使用したプラグイン、歌声データベース、サンプルの出典とライセンス条件も記録します。振り返りでは良かった点、未解決の問題、次回制作で実行する具体的な改善策を残しましょう。"]
        ],
        {
          title: ["交付文件夹示例", "Example Delivery Folder", "納品フォルダーの例"],
          lines: [
            ["Final_Master.wav、Instrumental.wav、Preview.mp3。", "Final_Master.wav, Instrumental.wav, Preview.mp3.", "Final_Master.wav、Instrumental.wav、Preview.mp3。"],
            ["Project 文件、素材说明、版本记录和备份。", "Project files, asset notes, version history, and backups.", "プロジェクトファイル、素材の説明、バージョン履歴、バックアップ。"]
          ]
        }
      )
    ],
    keyTakeaways: lessonList([
      ["最终混音需要实际试听，并检查技术问题和音乐平衡。", "A final mix requires critical listening for both technical issues and musical balance.", "最終ミックスでは技術的な問題と音楽的なバランスの両方を試聴で確認する。"],
      ["峰值、True Peak 与综合响度是不同的测量概念。", "Peak level, true peak, and integrated loudness are different measurements.", "ピーク、True Peak、統合ラウドネスは異なる測定概念。"],
      ["导出格式、采样率和位深应符合交付目标。", "Export format, sample rate, and bit depth should match delivery requirements.", "書き出し形式、サンプルレート、ビット深度は納品要件に合わせる。"],
      ["保存工程、素材来源、授权信息和版本备份。", "Archive the project, asset sources, licensing information, and version backups.", "プロジェクト、素材の出典、ライセンス情報、各バージョンのバックアップを保存する。"]
    ]),
    activity: {
      title: lessonText(["完成最终导出与复盘", "Complete a Final Export and Review", "最終書き出しと振り返りを行う"]),
      instructions: lessonList([
        ["完整试听作品，检查剪辑、音量、频率平衡和段落衔接。", "Audition the full track and check edits, levels, tonal balance, and transitions.", "曲全体を試聴し、編集点、音量、音色バランス、セクションのつながりを確認する。"],
        ["使用响度和 True Peak 测量工具检查输出，并按交付要求调整。", "Measure loudness and true peak, then adjust according to delivery requirements.", "ラウドネスとTrue Peakを測定し、納品要件に合わせて調整する。"],
        ["导出无损母版和需要的发布版本，重新打开文件进行核验。", "Export a lossless master and required release versions, then reopen the files to verify them.", "可逆マスターと必要な公開版を書き出し、ファイルを再度開いて確認する。"],
        ["整理工程、素材、授权说明和备份，并写下三项复盘记录。", "Organize the project, assets, license notes, and backups, then write three review notes.", "プロジェクト、素材、ライセンス情報、バックアップを整理し、三つの振り返りを記録する。"]
      ]),
      reflection: lessonText(["如果听众只使用普通耳机或手机扬声器播放，作品最重要的内容是否仍然清楚？下一次制作最值得改进的一件事是什么？", "If listeners use ordinary headphones or phone speakers, are the most important elements still clear? What is the single most valuable improvement for your next project?", "一般的なヘッドホンやスマートフォンのスピーカーで聴いても、最も重要な要素は明瞭ですか。次の制作で最も改善したいことは何ですか？"])
    },
    quiz: [
      lessonQuestion(
        ["True Peak 与普通采样峰值有什么区别？", "How does true peak differ from a sample peak?", "True Peakは通常のサンプルピークとどう違いますか？"],
        [["True Peak 估计采样点之间重建波形可能达到的峰值", "True peak estimates peaks the reconstructed waveform may reach between samples", "True Peakはサンプル間で再構成される波形のピークを推定する"], ["True Peak 只表示歌曲速度", "True peak only indicates song tempo", "True Peakは曲のテンポだけを示す"], ["两者都表示 MIDI 音符数量", "Both indicate the number of MIDI notes", "どちらもMIDIノート数を示す"], ["True Peak 等于综合响度", "True peak is identical to integrated loudness", "True Peakは統合ラウドネスと同じ"]],
        0,
        ["True Peak 考虑采样点之间的重建峰值，不等同于普通采样峰值或综合响度。", "True peak considers reconstructed peaks between samples and is not the same as sample peak or integrated loudness.", "True Peakはサンプル間の再構成ピークを考慮し、サンプルピークや統合ラウドネスとは異なります。"]
      ),
      lessonQuestion(
        ["降低音频位深时，哪项处理可能需要考虑？", "What may need consideration when reducing audio bit depth?", "音声のビット深度を下げるとき、何を検討する必要がありますか？"],
        [["增加 MIDI 轨道", "Adding MIDI tracks", "MIDIトラックを増やす"], ["改变歌曲拍号", "Changing the time signature", "拍子を変更する"], ["根据转换流程和目标格式使用适当的抖动处理", "Using appropriate dithering for the conversion workflow and target format", "変換手順と目標形式に応じて適切なディザリングを使う"], ["把所有轨道改为单声道", "Converting every track to mono", "すべてのトラックをモノラルにする"]],
        2,
        ["抖动可用于降低位深时处理量化误差，但应结合具体转换流程决定。", "Dithering can help manage quantization error when reducing bit depth, depending on the conversion workflow.", "ディザリングはビット深度を下げる際の量子化誤差を扱うために使われますが、変換手順に応じて判断します。"]
      ),
      lessonQuestion(
        ["为什么要在不同播放设备上检查混音？", "Why check a mix on different playback systems?", "なぜ異なる再生機器でミックスを確認するのですか？"],
        [["为了改变项目采样率", "To change the project's sample rate", "プロジェクトのサンプルレートを変えるため"], ["为了确认作品在不同播放条件下仍然清晰且平衡", "To confirm the mix remains clear and balanced across playback conditions", "さまざまな再生環境でも明瞭さとバランスを保てるか確認するため"], ["为了让所有设备拥有相同音量", "To make every device have identical volume", "すべての機器の音量を同じにするため"], ["为了自动生成歌词", "To generate lyrics automatically", "歌詞を自動生成するため"]],
        1,
        ["不同设备的频率响应和播放条件不同，交叉检查有助于发现混音问题。", "Playback systems have different frequency responses and conditions; cross-checking helps reveal mix issues.", "再生機器によって周波数特性や条件が異なるため、複数環境での確認がミックスの問題発見に役立ちます。"]
      ),
      lessonQuestion(
        ["完整的项目归档通常应包含什么？", "What should a complete project archive usually contain?", "完全なプロジェクトアーカイブには通常何を含めますか？"],
        [["只有最终 MP3 文件", "Only the final MP3 file", "最終MP3ファイルだけ"], ["只有一张波形截图", "Only a waveform screenshot", "波形のスクリーンショットだけ"], ["只有插件安装程序", "Only plugin installers", "プラグインのインストーラーだけ"], ["工程文件、必要素材、授权说明、导出版本和备份", "Project files, required assets, license notes, export versions, and backups", "プロジェクト、必要な素材、ライセンス情報、書き出し版、バックアップ"]],
        3,
        ["归档应让未来能够检查、恢复和继续制作，并明确素材来源与授权条件。", "An archive should make future review, recovery, and continuation possible while documenting asset sources and licensing.", "アーカイブは将来の確認、復元、制作の継続を可能にし、素材の出典とライセンス条件も記録する必要があります。"]
      )
    ]
  },
];

export function getLessonContentById(
  lessonId: string,
): LessonContent | undefined {
  return lessonContents.find((lesson) => lesson.id === lessonId);
}

export function getLessonContentLocale(
  content: LocalizedText | LocalizedList,
  locale: Locale,
): string | string[] {
  return content[locale];
}
