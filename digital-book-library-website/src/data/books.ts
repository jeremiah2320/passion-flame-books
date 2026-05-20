export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  shortDescription: string;
  description: string;
  pages: number;
  publishedYear: number;
  cover: {
    bg: string; // tailwind gradient classes
    accent: string;
    icon: string;
  };
  chapters: string[];
  sampleExcerpt: string;
}

export const AUTHOR = "Apostle Tobiloba Olagbiyi";
export const MINISTRY = "Passionflame Global Ministries";

// The 4 pillars that center every book in the library
export const CATEGORIES = [
  "All",
  "Intimacy",
  "Faith",
  "Purpose",
  "Leadership",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const BOOKS: Book[] = [
  // ======================================================
  // INTIMACY (5 books)
  // ======================================================
  {
    id: "the-secret-place",
    title: "The Secret Place",
    author: AUTHOR,
    category: "Intimacy",
    shortDescription:
      "Learning to dwell—not visit—in the presence of God.",
    description:
      "The secret place is not a location—it is a posture of the heart. This book calls the believer deeper into the intimacy of God, exploring what it means to abide, to dwell, and to carry His presence into every area of life. It is an invitation to move beyond surface-level Christianity into a life of deep communion with the Father.",
    pages: 136,
    publishedYear: 2024,
    cover: {
      bg: "from-[#2d1b4e] via-[#1e1b4b] to-[#0B1E3F]",
      accent: "#E6B84A",
      icon: "☽",
    },
    chapters: [
      "The Invitation to Dwell",
      "Dwelling vs. Visiting",
      "The Language of Love",
      "Abiding in the Vine",
      "Carrying His Presence",
    ],
    sampleExcerpt:
      "Intimacy with God is not a spiritual luxury—it is the oxygen of the believer. Without it, ministry dries up, purpose dims, and faith becomes religion.",
  },
  {
    id: "the-prayer-life",
    title: "The Prayer Life",
    author: AUTHOR,
    category: "Intimacy",
    shortDescription:
      "Cultivating a consistent and powerful prayer life in a distracted world.",
    description:
      "Prayer is the breath of intimacy with God. In this transformative read, you will discover the disciplines, patterns, and postures that sustain a vibrant prayer life—even amidst the demands of modern life. This book is a doorway into deeper communion with the Father.",
    pages: 112,
    publishedYear: 2024,
    cover: {
      bg: "from-[#0B1E3F] to-[#1e40af]",
      accent: "#E6B84A",
      icon: "❂",
    },
    chapters: [
      "Why Prayer Matters",
      "Postures of the Heart",
      "Praying the Word",
      "Silence and Listening",
      "Praying Through Seasons",
    ],
    sampleExcerpt:
      "A prayerless life is a powerless life. But a life anchored in prayer becomes a river—flowing, refreshing, and unstoppable.",
  },
  {
    id: "abiding-in-christ",
    title: "Abiding in Christ",
    author: AUTHOR,
    category: "Intimacy",
    shortDescription:
      "The life-giving power of remaining in the vine of Jesus.",
    description:
      "Jesus said, 'Apart from me you can do nothing.' This book unpacks the life-transforming reality of abiding in Christ—what it means, why it matters, and how to practice it daily. Readers will learn to draw their life, strength, and fruitfulness from a single, unbroken connection with Jesus.",
    pages: 128,
    publishedYear: 2023,
    cover: {
      bg: "from-[#4c1d95] via-[#3730a3] to-[#1e1b4b]",
      accent: "#E6B84A",
      icon: "❦",
    },
    chapters: [
      "The Vine and the Branches",
      "The Discipline of Remaining",
      "Fruit That Lasts",
      "When the Pruner Comes",
      "A Life Rooted in Love",
    ],
    sampleExcerpt:
      "To abide is not to strive—it is to stay. And in staying, we find the strength we never had on our own.",
  },
  {
    id: "the-heart-of-worship",
    title: "The Heart of Worship",
    author: AUTHOR,
    category: "Intimacy",
    shortDescription:
      "Rediscovering worship as a lifestyle of surrendered love.",
    description:
      "Worship is far more than a song. It is the posture of a heart that has been captured by God. This book calls readers back to the heart of worship—an undivided devotion to God that shapes every thought, word, and action.",
    pages: 104,
    publishedYear: 2022,
    cover: {
      bg: "from-[#581c87] via-[#3b0764] to-[#0f172a]",
      accent: "#D4A437",
      icon: "♱",
    },
    chapters: [
      "Beyond the Song",
      "The Posture of Surrender",
      "Worship in the Wilderness",
      "A Lifestyle of Adoration",
      "When Heaven Meets Earth",
    ],
    sampleExcerpt:
      "True worship is not performed—it is poured out. It is the overflow of a heart that has been loved much.",
  },
  {
    id: "hearing-his-voice",
    title: "Hearing His Voice",
    author: AUTHOR,
    category: "Intimacy",
    shortDescription:
      "Learning to recognize and respond to the voice of God.",
    description:
      "God is always speaking—but are we listening? This practical book trains the ear of the believer to discern the voice of God through Scripture, the Holy Spirit, circumstances, and the counsel of others. It is a guide for anyone longing to hear God clearly and respond obediently.",
    pages: 144,
    publishedYear: 2025,
    cover: {
      bg: "from-[#312e81] via-[#1e1b4b] to-[#0B1E3F]",
      accent: "#E6B84A",
      icon: "☊",
    },
    chapters: [
      "A God Who Speaks",
      "The Still Small Voice",
      "Testing the Spirits",
      "The Voice and the Word",
      "Responding in Obedience",
    ],
    sampleExcerpt:
      "God's voice is rarely loud—but it is always clear to the heart that has learned to listen.",
  },

  // ======================================================
  // FAITH (6 books)
  // ======================================================
  {
    id: "strength-in-the-storm",
    title: "Strength in the Storm",
    author: AUTHOR,
    category: "Faith",
    shortDescription:
      "Finding hope, strength, and peace when life feels overwhelming.",
    description:
      "Storms are inevitable—but defeat is optional. This encouraging book offers hope for anyone walking through difficult seasons, with stories, scriptures, and strategies for standing firm in faith when the winds of life blow hard.",
    pages: 120,
    publishedYear: 2024,
    cover: {
      bg: "from-[#0B1E3F] via-[#1a365d] to-[#2c5282]",
      accent: "#D4A437",
      icon: "❖",
    },
    chapters: [
      "When the Storm Comes",
      "Anchored in Hope",
      "Strength for Today",
      "Peace in the Midst",
      "After the Storm",
    ],
    sampleExcerpt:
      "The storm may shake your house, but it cannot shake your foundation—when that foundation is built on faith.",
  },
  {
    id: "faith-and-finance",
    title: "Faith & Finance",
    author: AUTHOR,
    category: "Faith",
    shortDescription:
      "Biblical wisdom for building wealth with wisdom and generosity.",
    description:
      "Money is a tool, a test, and a testimony. This book offers a balanced, faith-rooted perspective on personal finance, entrepreneurship, stewardship, and giving—equipping readers to prosper without compromising their values.",
    pages: 184,
    publishedYear: 2023,
    cover: {
      bg: "from-[#0B1E3F] via-[#1e3a5f] to-[#2d5a87]",
      accent: "#D4A437",
      icon: "◆",
    },
    chapters: [
      "The Theology of Wealth",
      "Stewardship Over Ownership",
      "Wisdom in Work",
      "The Power of Generosity",
      "Building Generational Wealth",
    ],
    sampleExcerpt:
      "Wealth without wisdom is a trap. But wealth stewarded with faith becomes a blessing that outlives you.",
  },
  {
    id: "unshakeable-faith",
    title: "Unshakeable Faith",
    author: AUTHOR,
    category: "Faith",
    shortDescription:
      "Building a faith that stands firm when everything else shakes.",
    description:
      "In a world of shifting values and uncertain outcomes, one thing remains unshakable—a faith anchored in the unchanging Word of God. This book equips readers to build a faith that cannot be moved by circumstance, culture, or crisis.",
    pages: 152,
    publishedYear: 2024,
    cover: {
      bg: "from-[#7c2d12] via-[#9a3412] to-[#0B1E3F]",
      accent: "#E6B84A",
      icon: "⚓",
    },
    chapters: [
      "The Foundation of Faith",
      "Faith Under Fire",
      "When God Seems Silent",
      "The Courage to Believe",
      "Standing When Others Fall",
    ],
    sampleExcerpt:
      "Faith is not the absence of fear—it is the decision to trust God even when the ground beneath you trembles.",
  },
  {
    id: "the-word-that-works",
    title: "The Word That Works",
    author: AUTHOR,
    category: "Faith",
    shortDescription:
      "Moving from reading the Bible to living it out in daily life.",
    description:
      "The Word of God is not merely to be read—it is to be worked. This book helps readers bridge the gap between knowing Scripture and living it, showing how the Word becomes active, powerful, and transformative when applied with faith.",
    pages: 132,
    publishedYear: 2023,
    cover: {
      bg: "from-[#0B1E3F] via-[#1e3a8a] to-[#3730a3]",
      accent: "#D4A437",
      icon: "📖",
    },
    chapters: [
      "The Living Word",
      "Hearers vs. Doers",
      "Meditation as Method",
      "Speaking the Word",
      "A Life Shaped by Scripture",
    ],
    sampleExcerpt:
      "The Word of God only changes what it touches. To read without applying is to hold fire without feeling warmth.",
  },
  {
    id: "faith-for-the-impossible",
    title: "Faith for the Impossible",
    author: AUTHOR,
    category: "Faith",
    shortDescription:
      "Daring to believe God for the things that seem beyond reach.",
    description:
      "What would you attempt if you truly believed God could do the impossible? This bold book challenges readers to expand their faith beyond safe, reasonable expectations and step into the realm where God's power is most clearly displayed.",
    pages: 140,
    publishedYear: 2025,
    cover: {
      bg: "from-[#c2410c] via-[#9a3412] to-[#0B1E3F]",
      accent: "#E6B84A",
      icon: "✺",
    },
    chapters: [
      "Beyond the Possible",
      "When Faith Defies Logic",
      "The Giants in the Land",
      "Speaking to Mountains",
      "The God of the Impossible",
    ],
    sampleExcerpt:
      "Impossible is not a fact—it is an opinion. And faith has a louder voice than circumstance.",
  },
  {
    id: "anchored-in-hope",
    title: "Anchored in Hope",
    author: AUTHOR,
    category: "Faith",
    shortDescription:
      "Finding firm footing in the hope that never disappoints.",
    description:
      "Hope is the anchor of the soul. In a world filled with disappointment, this book points readers to the unshakable hope found in Christ—a hope that holds firm through every storm, delay, and dark night.",
    pages: 118,
    publishedYear: 2022,
    cover: {
      bg: "from-[#0f3460] via-[#16213e] to-[#0B1E3F]",
      accent: "#D4A437",
      icon: "⚓",
    },
    chapters: [
      "The Anchor of the Soul",
      "Hope When Hope is Hard",
      "The Promise-Keeping God",
      "Waiting with Expectation",
      "Hope That Outlives You",
    ],
    sampleExcerpt:
      "Hope is not wishful thinking—it is a confident expectation rooted in the character of God.",
  },

  // ======================================================
  // PURPOSE (5 books)
  // ======================================================
  {
    id: "walking-in-purpose",
    title: "Walking in Purpose",
    author: AUTHOR,
    category: "Purpose",
    shortDescription:
      "A practical guide to discovering and fulfilling your God-given assignment.",
    description:
      "This book takes you on a journey of self-discovery and divine alignment. Learn how to identify the unique gifts placed within you and walk boldly into the destiny designed for your life. Through biblical insight and practical steps, you'll unlock the purpose God created you to fulfill.",
    pages: 128,
    publishedYear: 2024,
    cover: {
      bg: "from-[#0B1E3F] via-[#0F2A5C] to-[#1e3a8a]",
      accent: "#D4A437",
      icon: "✦",
    },
    chapters: [
      "The Blueprint of Purpose",
      "Signs You're Off-Course",
      "Hearing the Voice of Direction",
      "Removing the Weights",
      "Walking It Out",
    ],
    sampleExcerpt:
      "Purpose is not a destination you find—it is a Person you follow. Every step taken in alignment with divine design becomes a step toward the life you were born to live.",
  },
  {
    id: "renewing-the-mind",
    title: "Renewing the Mind",
    author: AUTHOR,
    category: "Purpose",
    shortDescription:
      "A practical roadmap to transforming your thoughts and your life.",
    description:
      "Your life moves in the direction of your strongest thoughts. This book provides a clear, actionable framework for renewing your mind, breaking negative thought patterns, and aligning your inner world with the life you were created to live.",
    pages: 140,
    publishedYear: 2025,
    cover: {
      bg: "from-[#0f172a] via-[#1e293b] to-[#334155]",
      accent: "#E6B84A",
      icon: "✧",
    },
    chapters: [
      "The Battlefield of the Mind",
      "Identifying Lies You've Believed",
      "The Power of the Spoken Word",
      "Habits That Shape Thoughts",
      "Living Transformed",
    ],
    sampleExcerpt:
      "You cannot live a transformed life with an unrenewed mind. The outer world always reflects the inner.",
  },
  {
    id: "called-and-chosen",
    title: "Called & Chosen",
    author: AUTHOR,
    category: "Purpose",
    shortDescription:
      "Understanding and embracing your divine calling with confidence.",
    description:
      "Before you were born, you were chosen. This book walks readers through the biblical reality of divine calling—how to recognize it, steward it, and walk in it with boldness. It silences the lies of unworthiness and awakens the believer to the weight of their heavenly invitation.",
    pages: 134,
    publishedYear: 2023,
    cover: {
      bg: "from-[#1e3a8a] via-[#1e40af] to-[#0B1E3F]",
      accent: "#E6B84A",
      icon: "✵",
    },
    chapters: [
      "Chosen Before the Foundation",
      "Recognizing the Call",
      "The Cost of Saying Yes",
      "Stewarding the Assignment",
      "Walking Worthy of the Call",
    ],
    sampleExcerpt:
      "You were not chosen because you were qualified—you were chosen so that God could qualify you.",
  },
  {
    id: "the-assignment",
    title: "The Assignment",
    author: AUTHOR,
    category: "Purpose",
    shortDescription:
      "Discovering, preparing for, and fulfilling your life's assignment.",
    description:
      "Every believer carries an assignment—a specific work God has prepared in advance for them to walk in. This book equips readers to uncover that assignment, prepare for it with discipline, and fulfill it with excellence, no matter the cost.",
    pages: 156,
    publishedYear: 2024,
    cover: {
      bg: "from-[#0B1E3F] via-[#1e3a5f] to-[#0f172a]",
      accent: "#D4A437",
      icon: "❂",
    },
    chapters: [
      "The Assignment Awaits",
      "The Season of Preparation",
      "Tools for the Task",
      "Enduring the Middle",
      "Finishing Well",
    ],
    sampleExcerpt:
      "An assignment is not optional—it is the reason you were born in this generation. To ignore it is to live beneath your destiny.",
  },
  {
    id: "seasons-of-purpose",
    title: "Seasons of Purpose",
    author: AUTHOR,
    category: "Purpose",
    shortDescription:
      "Trusting God's timing in every season of life.",
    description:
      "To everything there is a season. This book helps readers discern what season they are in—waiting, planting, pruning, or harvesting—and respond with wisdom. It is a guide to trusting God's timing while remaining faithful in the present.",
    pages: 124,
    publishedYear: 2025,
    cover: {
      bg: "from-[#1e293b] via-[#334155] to-[#0B1E3F]",
      accent: "#E6B84A",
      icon: "❋",
    },
    chapters: [
      "A Time for Everything",
      "The Waiting Season",
      "The Planting Season",
      "The Pruning Season",
      "The Harvest",
    ],
    sampleExcerpt:
      "A seed does not become a tree by force—it becomes a tree by faithfulness in its season.",
  },

  // ======================================================
  // LEADERSHIP (5 books)
  // ======================================================
  {
    id: "kingdom-leadership",
    title: "Kingdom Leadership",
    author: AUTHOR,
    category: "Leadership",
    shortDescription:
      "Principles of servant leadership rooted in timeless kingdom values.",
    description:
      "True leadership is not about titles or authority—it is about influence, character, and service. This book unpacks the principles that have shaped generations of impactful leaders and provides a framework for leading with integrity in every sphere of life.",
    pages: 156,
    publishedYear: 2023,
    cover: {
      bg: "from-[#1a1a2e] via-[#16213e] to-[#0f3460]",
      accent: "#D4A437",
      icon: "♛",
    },
    chapters: [
      "The Heart of a Leader",
      "Vision Before Venture",
      "Building Trusted Teams",
      "The Cost of Character",
      "Legacy Leadership",
    ],
    sampleExcerpt:
      "The measure of a leader is not in how many follow, but in how many are raised up to lead. Influence without integrity is merely noise.",
  },
  {
    id: "the-shepherds-mantle",
    title: "The Shepherd's Mantle",
    author: AUTHOR,
    category: "Leadership",
    shortDescription:
      "Leading God's people with the heart of a servant and the courage of a shepherd.",
    description:
      "Every leader is, first, a shepherd. This book explores the heart, discipline, and sacrifices required to care for God's people. Whether you lead a family, a team, a ministry, or a marketplace, the shepherd's mantle calls you to lead with tenderness, courage, and an undivided heart.",
    pages: 148,
    publishedYear: 2025,
    cover: {
      bg: "from-[#0B1E3F] via-[#1e293b] to-[#0f172a]",
      accent: "#D4A437",
      icon: "⚜",
    },
    chapters: [
      "Called to Shepherd",
      "The Heart of a Servant",
      "Feeding the Flock",
      "Guarding the Gates",
      "Passing the Mantle",
    ],
    sampleExcerpt:
      "Leadership is not about being out front—it is about walking with those you lead. A true shepherd knows the sheep by name.",
  },
  {
    id: "leading-from-the-secret-place",
    title: "Leading from the Secret Place",
    author: AUTHOR,
    category: "Leadership",
    shortDescription:
      "Why the most powerful leaders are first, hidden worshippers.",
    description:
      "Public impact is birthed in private intimacy. This book reveals why the most enduring leaders are those who have learned to lead from the secret place—where communion with God shapes character before it shapes crowds.",
    pages: 138,
    publishedYear: 2024,
    cover: {
      bg: "from-[#16213e] via-[#0f3460] to-[#1a1a2e]",
      accent: "#E6B84A",
      icon: "♕",
    },
    chapters: [
      "The Hidden Life",
      "Private Communion, Public Power",
      "When the Secret Place is Silent",
      "Carrying God into the Room",
      "Leadership That Lasts",
    ],
    sampleExcerpt:
      "A leader who does not kneel before God will eventually fall before men. The secret place is the throne room of true leadership.",
  },
  {
    id: "the-weight-of-glory",
    title: "The Weight of Glory",
    author: AUTHOR,
    category: "Leadership",
    shortDescription:
      "Handling the responsibility that comes with spiritual influence.",
    description:
      "Glory is not light—it is weight. This sobering book explores the responsibility that comes with spiritual influence and leadership. It calls leaders to steward their platform with humility, integrity, and a deep awareness of the lives they touch.",
    pages: 146,
    publishedYear: 2023,
    cover: {
      bg: "from-[#0f172a] via-[#1e293b] to-[#0B1E3F]",
      accent: "#D4A437",
      icon: "⚖",
    },
    chapters: [
      "The Weight of Influence",
      "The Pitfalls of Platform",
      "Humility as the Mark",
      "Stewarding Your Voice",
      "Finishing with Honor",
    ],
    sampleExcerpt:
      "Every platform is a stewardship. Every voice is a trust. The question is not how many are listening—but how well you are leading them.",
  },
  {
    id: "raising-leaders",
    title: "Raising Leaders",
    author: AUTHOR,
    category: "Leadership",
    shortDescription:
      "The art of multiplying yourself in the lives of others.",
    description:
      "The greatest legacy of a leader is not a building or a brand—it is the leaders they raise. This book is a practical manual for anyone called to mentor, disciple, and multiply their leadership into the next generation.",
    pages: 150,
    publishedYear: 2025,
    cover: {
      bg: "from-[#1a1a2e] via-[#16213e] to-[#1e3a8a]",
      accent: "#E6B84A",
      icon: "✦",
    },
    chapters: [
      "The Call to Multiply",
      "Identifying Potential",
      "The Discipling Relationship",
      "Releasing What You've Built",
      "A Legacy of Leaders",
    ],
    sampleExcerpt:
      "A leader who cannot reproduce themselves has built a monument—not a movement. True leadership is multiplication.",
  },
];
