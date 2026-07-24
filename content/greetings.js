window.GERMAN_LESSONS = window.GERMAN_LESSONS || [];
window.GERMAN_LESSONS.push({
  id: "greetings",
  order: 1,
  emoji: "👋",
  title: "Greetings & Everyday Talk",
  titleDe: "Begrüßen & Alltag",
  level: "A1",
  blurb: "After this lesson, you can greet people, ask how someone is doing, introduce yourself, and say goodbye in German.",
  sections: [
    {
      heading: "Saying Hello",
      items: [
        { de: "Guten Morgen", en: "Good morning", say: "GOO-ten MOR-gen", note: "Used until about 10 or 11 in the morning" },
        { de: "Guten Tag", en: "Good day / Hello", say: "GOO-ten TAHK", note: "The all-purpose daytime greeting, formal or informal" },
        { de: "Guten Abend", en: "Good evening", say: "GOO-ten AH-bent", note: "Used from early evening onward" },
        { de: "Hallo", en: "Hello / Hi", say: "hah-LOH", note: "Friendly, works with anyone at any time" },
        { de: "Grüß dich", en: "Hi there", say: "GROOS dikh", note: "Informal (du) — used with friends and family" },
        { de: "Morgen!", en: "Morning!", say: "MOR-gen", note: "Casual short form of Guten Morgen, used with people you know" }
      ]
    },
    {
      heading: "Saying Goodbye",
      items: [
        { de: "Tschüss", en: "Bye", say: "CHOOS", note: "Informal, the most common way to say bye" },
        { de: "Auf Wiedersehen", en: "Goodbye", say: "owf VEE-der-zayn", note: "Formal — use with strangers, shopkeepers, or in business" },
        { de: "Bis bald", en: "See you soon", say: "bis BALT", note: "" },
        { de: "Bis später", en: "See you later", say: "bis SHPAY-ter", note: "" },
        { de: "Bis morgen", en: "See you tomorrow", say: "bis MOR-gen", note: "" },
        { de: "Schönen Tag noch", en: "Have a nice day", say: "SHUR-nen TAHK nokh", note: "Common when leaving a shop or ending a call" }
      ]
    },
    {
      heading: "Polite Words",
      items: [
        { de: "Bitte", en: "Please / You are welcome", say: "BIT-teh", note: "Also used as a reply after someone says danke" },
        { de: "Danke", en: "Thanks", say: "DAHN-keh", note: "" },
        { de: "Vielen Dank", en: "Thank you very much", say: "FEE-len DAHNK", note: "Stronger than a plain danke" },
        { de: "Entschuldigung", en: "Excuse me / Sorry", say: "ent-SHOOL-dee-goong", note: "Use to get someone's attention or for a small mistake" },
        { de: "Es tut mir leid", en: "I am sorry", say: "es TOOT meer LYT", note: "For a real apology, more heartfelt than Entschuldigung" },
        { de: "Gern geschehen", en: "You are welcome", say: "gairn geh-SHAY-en", note: "A reply to danke, like saying my pleasure" }
      ]
    },
    {
      heading: "How Are You?",
      items: [
        { de: "Wie geht es Ihnen?", en: "How are you?", say: "vee gayt es EE-nen", note: "Formal (Sie) — strangers, adults you do not know, or business" },
        { de: "Wie geht es dir?", en: "How are you?", say: "vee gayt es DEER", note: "Informal (du) — friends, family, people your age" },
        { de: "Mir geht es gut, danke. Und Ihnen?", en: "I am well, thanks. And you?", say: "meer gayt es GOOT DAHN-keh oont EE-nen", note: "Formal reply — swap Und Ihnen for Und dir with friends" },
        { de: "Es geht", en: "So-so / It is okay", say: "es GAYT", note: "A neutral answer, neither good nor bad" },
        { de: "Alles klar?", en: "All good?", say: "AH-les klar", note: "Casual and informal" },
        { de: "Gut, danke", en: "Good, thanks", say: "GOOT DAHN-keh", note: "Simple reply that works formally or informally" }
      ]
    },
    {
      heading: "Introducing Yourself",
      items: [
        { de: "Ich heiße …", en: "My name is …", say: "ikh HY-seh", note: "Followed by your name" },
        { de: "Mein Name ist …", en: "My name is …", say: "myn NAH-meh ist", note: "Slightly more formal than Ich heiße" },
        { de: "Wie heißen Sie?", en: "What is your name?", say: "vee HY-sen zee", note: "Formal (Sie)" },
        { de: "Wie heißt du?", en: "What is your name?", say: "vee hyst doo", note: "Informal (du)" },
        { de: "Freut mich", en: "Nice to meet you", say: "froyt mikh", note: "Said right after learning someone's name" },
        { de: "Woher kommen Sie?", en: "Where are you from?", say: "vo-HAIR KOM-en zee", note: "Formal (Sie)" },
        { de: "Ich komme aus …", en: "I come from …", say: "ikh KOM-eh ows", note: "Followed by a country or city" }
      ]
    },
    {
      heading: "When You Do Not Understand",
      items: [
        { de: "Ich verstehe nicht", en: "I do not understand", say: "ikh fer-SHTAY-eh nikht", note: "" },
        { de: "Sprechen Sie Englisch?", en: "Do you speak English?", say: "SHPREKH-en zee ENG-lish", note: "Formal (Sie)" },
        { de: "Können Sie mir helfen?", en: "Can you help me?", say: "KUR-nen zee meer HEL-fen", note: "Formal (Sie)" },
        { de: "Können Sie das bitte langsamer sagen?", en: "Can you say that more slowly, please?", say: "KUR-nen zee dahs BIT-teh LAHNG-zah-mer ZAH-gen", note: "Formal — useful when someone talks fast" },
        { de: "Wie bitte?", en: "Pardon? / Excuse me?", say: "vee BIT-teh", note: "Use when you did not hear or understand" },
        { de: "Können Sie das wiederholen?", en: "Can you repeat that?", say: "KUR-nen zee dahs vee-der-HOH-len", note: "Formal (Sie)" }
      ]
    }
  ],
  dialogue: {
    title: "Meeting someone (formal)",
    lines: [
      { who: "You", de: "Guten Tag! Wie heißen Sie?", en: "Good day! What is your name?" },
      { who: "Local", de: "Ich heiße Anna. Und wie heißen Sie?", en: "My name is Anna. And what is your name?" },
      { who: "You", de: "Ich heiße Tom. Freut mich!", en: "My name is Tom. Nice to meet you!" },
      { who: "Local", de: "Freut mich auch! Woher kommen Sie?", en: "Nice to meet you too! Where are you from?" },
      { who: "You", de: "Ich komme aus England. Und Sie?", en: "I come from England. And you?" },
      { who: "Local", de: "Ich komme aus Deutschland. Wie geht es Ihnen?", en: "I come from Germany. How are you?" },
      { who: "You", de: "Mir geht es gut, danke. Und Ihnen?", en: "I am well, thanks. And you?" },
      { who: "Local", de: "Auch gut, danke! Auf Wiedersehen!", en: "Also good, thanks! Goodbye!" }
    ]
  },
  tips: [
    "Germans use Sie (formal) with strangers, adults they do not know well, and in business, and du (informal) with friends, family, children, and fellow students — switching from Sie to du usually happens only when the older or higher-status person offers it.",
    "A handshake is still the standard German greeting, even in casual settings, so offer your hand when you meet someone new and expect to shake hands with everyone in a small group, not just the closest person.",
    "Time-of-day greetings are taken fairly seriously: Guten Morgen belongs to the morning, Guten Tag covers midday and afternoon, and Guten Abend starts once it gets dark, while Hallo is safe to use at any time."
  ]
});
