// questions.js
const questions = [

{
  id: 1,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q1.png",
  options: ["のります", "おります", "のびます"],
  answer: 1,
  marks: 4
},
{
  id: 2,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q2.png",
  options: ["はな", "め", "くち"],
  answer: 1,
  marks: 3
},
{
  id: 3,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q3.png",
  options: ["しょっぱい", "からい", "すっぱい"],
  answer: 2,
  marks: 3
},
{
  id: 4,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q4.png",
  options: ["しょうかいします", "あんないします", "おねがいします"],
  answer: 1,
  marks: 3
},
{
  id: 5,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q5.png",
  options: ["つま", "おっと", "こども"],
  answer: 0,
  marks: 3
},
{
  id: 6,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q6.png",
  options: ["のります", "いれます", "のせます"],
  answer: 2,
  marks: 3
},
{
  id: 7,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q7.png",
  options: ["こえん", "こうえん", "こおえん"],
  answer: 1,
  marks: 3
},
{
  id: 8,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "うちに（　　　）が３ぴき　います。",
  options: ["ペット", "ベッド", "へや"],
  answer:0,
  marks: 3
},
{
  id: 9,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "この　かばんは　大きいけど、（　　　）ですよ。",
  options: ["おもい", "かるい", "ちいさい"],
  answer: 1,
  marks: 4
},
{
  id:10,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "にちようびに、ともだちを こうえんでの ピクニックに (                       )。",
  options: ["さんかします", "いきます", "さそいます"],
  answer: 2,
  marks: 4
},
{
  id: 11,
   section: "Grammar",
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "この たてものの<span style='text-decoration:underline;'> 出口</span>は、エレベーターの となりに あります。",
  options: ["てぐち", "でくち", "でぐち"],
  answer: 2,
  marks: 4
},
{
  id: 12,
  section: "Grammar",
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "じゅぎょうが はじまる まえに、<span style='text-decoration:underline;'>教室</span>に はいって ください。",
  options: ["きょしつ", "きょうしつ", "きゃくしつ"],
  answer: 1,
  marks: 4
},
{
  id: 13,
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "２，３かい　つかったら、<span style='text-decoration:underline;'>動かなく</span>なってしまいました。",
  options: ["うごくかなく", "うこかなく", "うごかなく"],
  answer: 2,
  marks: 4
},
{
  id: 14,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "いろが　変わるので、しろい　ふくと　いっしょに（　　　　）ください",
  options: ["持たないで", "買わないで", "洗わないで"],
  answer: 2,
  marks: 4
},
{
  id: 15,
section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  subtitle: "Choose the correct one.",
  question: "５時３０（　　）に　かいしゃを　でます。",
    options: ["時", "分", "半"],
  answer: 1,
  marks:4
},
{
  id: 16,
section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  subtitle: "Choose the correct one.",
  question: "きょう、（　　　）くるので、はやく　かえって　ください。 ",
  options: ["台風", "理地", "治療"],
  answer: 0,
  marks:4
},
{
  id: 17,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",

  dialog: `A: どこにすんでいますか？<br>
B：ひかりまちにすんでいます。<br>
　　いえの　ちかくに<br>
　　きれいな公園が...........<br>
A：そうですか。いいですね。`,

 sideImage: "1.png",
  options: [
    "です",
    "でした",
    "あります",
    "います"
  ],
  answer: 2,
  marks: 5
},
{
  id: 18,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",

  dialog: `A: それ、...........とけいですね。<br>
           B：ありがとうございます。<br>
　　          きょねん　ちちに　もらいました。<br>
           A：そうですか。`,

sideImage: "2.png",

  options: [
    "かっこいい",
    "きれい", 
    "たかい",
    "あたらしい"
  ],

  answer: 0,
  marks: 5
},
{
  id: 19,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `A: しゅみは　なんですか?<br>
B：本を...........です。<br>
A：読書ですか。<br>
B：それから、えいがも　みます。`,

sideImage: "3.png",
  options: [
    "すること",
    "みること",
    "かうこと",
    "よむこと"
  ],
  answer: 3,
  marks: 5
},
{
  id: 20,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: すみません、コピー機を...........。<br>
B：どうぞ。<br>
A：ありがとう。`,
sideImage: "4.png",

  options: [
    "してもいいですか",
    "かりてもいいですか",
    "みてもいいですか",
    "つかってもいいですか"
  ],
  answer: 3,
  marks: 5
},
{
  id: 21,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: ナットさんあしたの会場のじゅんびは　おわりましたか？<br>
B：すみません、まだ...........。<br>
　　今、いすを並べています。<br>
A：そうですか。おねがいします。`,
sideImage: "5.png",

  options: [
    "おわってました",
    "おわりました",
    "おわっていません",
    "おわっています"
  ],
  answer: 2,
  marks: 5
},
{
  id: 22,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: 夏休みにどこかいきましたか?<br>
B：どこにも出かけませんでした。でかけるのはちょっと...。<br>
でも、...........、よかったです。<br>
A：それは一番ですね。<br>
　　わたしもでかけるのはあまり好きじゃありません。`,

sideImage: "6.png",
  options: [
    "ゆっくりできて",
    "ゆっくりして",
    "やすんで",
    "やすみて"
  ],
  answer: 0,
  marks: 5
},
{
  id: 23,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: お茶をのみますか？<br>
B：...........<br>`,
sideImage: "7.png",

  options: [
    "ごちそうさま",
    "いただきます",
    "のみます"
  ],
  answer: 1,
  marks: 5
},
{
  id: 24,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: だいじょうぶですか？<br>
B：...........。<br>`,
sideImage: "8.png",
  options: [
    "ようこそ",
    "おねがいします",
    "ありがとうございます"
  ],
  answer: 2,
  marks: 5
},
{
  id: 25,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: おおさか　しゅっちょうはどうでしたか？<br>
B：よかったです。たべものもおいしくて、てんきもよくてきもちよかったです。<br>
A：そうですか。よかったですね。<br>
B：スーさんも、ぜひ...........。`,

  options: [
    "いきたいですね。",
    "いってみましょう",
    "いってみてください"
  ],
  answer: 2,
  marks: 5
},
{
  id: 26,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A:   ...............<br>
B：あさから　こしが痛くて...<br>
A：だいじょうぶですか。`,
sideImage: "10.png",
  options: [
    "どうしてですか",
    "どうしますか",
    "どうしたんですか"
  ],
  answer: 2,
  marks: 5
},
{
  id: 24,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A:  どうやってにほんごを勉強していますか。<br>
B：日本のアニメをたくさんみています。<br>
A：そうなんですか。だから、はつおんが いいんですね。<br>
B：いいえ、...........まだまだです。`,
  options: [
    "ありがとうございます",
    "そんなことないです",
    "じょうずじゃありません"
  ],
  answer: 1,
  marks: 5
},
{
  id: 24,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `A: もうすぐたんじょうびですね。なにがほしいですか?<br>
B: えーと、わたしはぼうしが...........です。<br>
A: ぼうしですね。プレゼントします。`,
sideImage: "12.png",

  options: [
    "ほしい",
    "ほしくない", 
    "ほしかった",
    "ほしいだ"

  ],
  answer: 0,
  marks: 5
},
{
  id: 25,
  nepaliPrompt: "पेय पदार्थबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>महिलाले के पिउँछिन्?",
section: "Listening",
question: `You will hear two people talking about a drink.<br>
What does the woman drink?`,
  audio: "Q1.mp3",
  options: [
    { image: "L11.png" },
    { image: "L12.png" },
    { image: "L13.png" }
  ],
  answer: 1,
  marks: 5
},
{
  id: 26,
  nepaliPrompt: "मौसमबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>आजको मौसम कस्तो छ?",
section: "Listening",
question: `You will hear two people talking about the weather.<br>
What is the weather like today?`,
  audio: "Q2.mp3",
  options: [
    { image: "L21.png" },
    { image: "L22.png" },
    { image: "L23.png" }
  ],
  answer: 0,
  marks: 5
},
{
  id: 27,
  nepaliPrompt: "पसलमा ग्राहक र कर्मचारीबीचको कुराकानी सुन्नुहोस्।<br>अहिले यो पसलमा कुन टी-सर्ट उपलब्ध छ?",
section: "Listening",
question: `You will hear a conversation between a customer and a shop assistant.<br>
Which T-shirt is available in the shop now?`,
  audio: "Q3.mp3",
  options: [
    { image: "L31.png" },
    { image: "L32.png" },
    { image: "L33.png" }
  ],
  answer: 0,
  marks: 5
},
{
  id: 28,
  nepaliPrompt: "स्वास्थ्यबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>पुरुषले आजकल स्वास्थ्यका लागि के गरिरहेका छन्?",
section: "Listening",
question: `You will hear two people talking about their health.<br>
What does the man do for his health these days?`,
  audio: "Q4.mp3",
  options: [
    { image: "L41.png" },
    { image: "L42.png" },
    { image: "L43.png" }
  ],
  answer: 2,
  marks: 5
},
{
  id: 29,
  nepaliPrompt: "रेस्टुरेन्टमा ग्राहक र कर्मचारीबीचको कुराकानी सुन्नुहोस्।<br>पुरुषले के अर्डर गरे?",
section: "Listening",
question: `You will hear a conversation between a customer and a waiter at a restaurant.<br>
What did the man order?`,
  audio: "Q5.mp3",
  options:  [
    { image: "L51.png" },
    { image: "L52.png" },
    { image: "L53.png" }
  ],

  answer: 1,
  marks: 5
},
{
  id: 30,
  nepaliPrompt: "चलचित्र र कार्यक्रमबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>महिलाले अब के गर्छिन्?",
section: "Listening",
question: `You will hear two people talking about a movie and some activities.<br>
What will the woman do next?`,
  audio: "Q6.mp3",
  options: [
    { image: "L61.png" },
    { image: "L62.png" },
    { image: "L63.png" }
  ],
  answer: 2,
  marks: 5
},
{
  type: "double",
  id: "31",
  nepaliPrompt: "किनमेलबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>(a) तानाका सानले के लिएर आउँछन्?<br>(b) कन्भिनियन्स स्टोर कहाँ छ?",
section: "Listening",
question: `You will hear two people talking about shopping.<br>
(a) What will Tanaka bring?<br>
(b) Where is the convenience store located?`,
  audio: "Q7.mp3",
image: "Q31.png",
  parts: [
    {
      title: "(a)",
      options: [
    { image: "L71.png" },
    { image: "L72.png" },
    { image: "L73.png" }
  ],
      answer: 1,
      marks: 6
    },
    {
      title: "(b)",
      options: [
    { image: "L74.png" },
    { image: "L75.png" },
    { image: "L76.png" }
  ],
     answer: 2,
      marks: 5
    }
  ]
},
{
  type: "double",
  id: "32-33",
 nepaliPrompt: "पार्क जाने बाटोबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>(a) पार्क कहाँ छ?<br>(b) पार्कसम्म पुग्न कति समय लाग्छ?",
section: "Listening",
question: `You will hear two people talking about directions to a park.<br>
(a) Where is the park?<br>
(b) How long does it take to get to the park?`,
  audio: "Q8.mp3",
  parts: [
    {
      title: "(a)",
      options: [
        { image: "L81.png" },
        { image: "L82.png" },
        { image: "L83.png" }
      ],
      answer: 0,
      marks: 6
    },
    {
      title: "(b)",
      options: ["10分", "20分", "30分"],
      answer: 1,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "34-35",
  nepaliPrompt: "टेनिस खेल्ने सुविधा र बुकिङ गर्ने तरिकाबारे दुई जनाको कुराकानी सुन्नुहोस्।<br>(a) कुन सेवा प्रयोग गर्छन्?<br>(b) कुन तरिकाबाट बुकिङ गर्न सकिँदैन?",
section: "Listening",
question: `You will hear two people talking about tennis facilities and how to make a reservation.<br>
(a) What kind of service will the person use?<br>
(b) Which method cannot be used to make a reservation?`,
  audio: "Q9.mp3",
  parts: [
    {
      title: "(a)",
      options: [
        { image: "L91.png" },
        { image: "L92.png" },
        { image: "L93.png" }
      ],
      answer: 2,
      marks: 6
    },
    {
      title: "(b)",
      options: [
        { image: "L911.png" },
        { image: "L921.png" },
        { image: "L931.png" }
      ],
      answer: 1,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "36-37",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ1.png",
  parts: [
    {
      title: "(a) どこへ行きますか？",
      options:[
        { image: "R21.png" },
        { image: "R22.png" },
        { image: "R23.png" }
      ], 
      answer: 0,
      marks: 6
    },
    {
      title: "(b) なんじにもどりますか？",
      options: [
        "９：３０",
        "１０：３０",
        "１１：００"
      ],
      answer: 2,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "38-39",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ2.png",
  parts: [
    {
      title: "(a)　だれときょうとへ行きましたか？",
      options: [
　　　　 "ともだち",
        "家族",
        "キムさん"　
       ],
      answer: 1,
      marks: 7
    },
    {
      title: "(b)アンさんはきむさんに何をあげますか？",
      options: [
     　 { image: "R1.png" },
        { image: "R2.png" },
        { image: "R3.png" }
      ],
      answer: 1,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "40-41",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ3.png",
  parts: [
    {
      title: "(a)  このせんたく機を選んだ理由は？",
      options: [
        "ちいさくて、ふべん",
        "つかいやすいこと",
        "ひとりで生活しているから"
      ],
      answer: 1,
      marks: 7
    },
    {
      title: "(ｂ)このせんたく機のよくないことはなんですか？",
      options: [
        "ちいさくて、ふべん",
        "たかくて、ふべん",
        "おとがすこしうるさい"
      ],
      answer: 2,
      marks: 7
    }
  ]
},
{
  type: "double",
  id: "42-43",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ4.png",
  parts: [
    {
      title: "(a) 休みはいつですか？",
      options: [
        "かようび と にちようび",
        "すいようび と にちようび",
        "にちようび と しゅくじつ"
      ],
      answer: 1,
      marks: 7
    },
    {
      title: "(b) どようびは何時までですか。",
      options: [
        "15:00",
        "16:00",
        "17:00"
      ],
      answer: 2,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "44-45",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ5.png",
  parts: [
    {
      title: "(a) 音楽のばんぐみはどこですか？",
      options: [
        "ホール",
        "ワールドマケット",
        "ふれあいコーナー"
      ],
      answer: 0,
      marks: 6
    },
    {
      title: "(b) 何時までごはんを食べることができますか？",
      options: [
        "14:00",
        "15:00",
        "16:00"
      ],
      answer: 1,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "46-47",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ6.png",
  parts: [
    {
      title: "(a)けんこうしんだんを受けられる人はだれですか？",
      options: [
        "35さい以上の人はだれでも",
        "大山市に住んでいる35さい以上のひと",
        "大山市に住んでいる35さい以下のひと"
      ],
      answer: 1,
      marks: 6
    },
    {
      title: "(b)よやくする人はどうやってすればいいですか？",
      options: [
        "電話",
        "メール",
        "受付で"
      ],
      answer: 0,
      marks: 6
    }
  ]
}
]
