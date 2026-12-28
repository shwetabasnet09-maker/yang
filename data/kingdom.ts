export const settings = {
  author: "Shweta",
  house: "House of the Unwritten",
  title: "A Kingdom Between Us",
  motto: "Not bound by fate, but brought together by choice.",
  lead: "I wish I could kiss you at midnight. So I built you a kingdom instead.",
  subtitle: "New Year’s Eve · From Shweta, with all my heart",
  places: [
    { name: "My corner", zone: "Asia/Kathmandu" },
    { name: "Your corner", zone: "" },
  ], // empty zone uses viewer’s device
  distance: "",
  newYear: "Happy New Year 2027,",
  greeting: "My King in the North.",
  closing: "Until I can say it with my cheek against yours.",
  credit: "Made with care, a little overthinking, and a lot of code.",
  reflectionHint:
    "You don't need perfect words. Whatever comes naturally is enough.",
  voice: "",
  song: "",
  music: "",
  fire: "",
  scenes: [
    "/winter.webp",
    "/forest.webp",
    "/sea.webp",
    "/dragon.webp",
    "/garden.webp",
    "/refuge.webp",
    "/gold.webp",
    "/map.webp",
  ],
};
// Editable placeholders. Add options and a zero-based correct index. Empty options invite a free guess.
export const quiz: {
  question: string;
  options: string[];
  correct: number | null;
}[] = [
  {
    question: "Which royal decree am I most likely to issue?",
    options: ["Polish your crown", "Use your moisturizer", "Train a dragon"],
    correct: 1,
  },
  {
    question: "How long have we been getting to know each other romantically?",
    options: [
      "About two and a half months",
      "Seven winters",
      "Since the dawn of time",
    ],
    correct: 0,
  },
  { question: "What do I do for work?", options: [], correct: null },
  {
    question: "Am I more comfortable behind the camera or in front of it?",
    options: ["Behind the camera", "In front of it"],
    correct: null,
  },
  { question: "What is my favourite food?", options: [], correct: null },
  {
    question: "What do I usually do when I miss you?",
    options: [],
    correct: null,
  },
  { question: "What is my biggest pet peeve?", options: [], correct: null },
  {
    question: "What is most likely to make me smile?",
    options: [],
    correct: null,
  },
  {
    question: "What is something I tend to overthink?",
    options: [],
    correct: null,
  },
  {
    question: "What is my ideal way of spending time with you?",
    options: [],
    correct: null,
  },
];
export const choices = [
  ["A spontaneous midnight call", "a planned date"],
  ["Watching a movie together", "talking until sunrise"],
  ["A surprise gift", "a handwritten letter"],
  ["A long hug", "a thousand little kisses"],
  ["Cooking together", "ordering food and being lazy"],
  ["A snowy mountain adventure", "a cozy evening beside a fireplace"],
  ["Matching outfits", "matching playlists"],
  ["Teasing each other all day", "being romantic all day"],
];
export const reflections = [
  "What's one little thing about us that makes you smile?",
  "What's something you'd like us to experience together?",
  "What's one thing you wish I understood about you?",
  "If distance disappeared for one day, what would we do?",
];
export const dares = [
  "Send me a voice note saying something sweet.",
  "Tell me three things you like about me.",
  "Pick a song that reminds you of us.",
  "Tell me something you've wanted to say but haven't.",
  "Give me a funny medieval nickname.",
  "Send me a picture of something that reminded you of me today.",
  "Describe our imaginary first date in three words.",
];
export const spring = [
  "Not every story needs to have its ending figured out before it begins.",
  "What would you like our story to become, if we both keep choosing to be part of it?",
];
export const levels = [
  ["The North", "How Well Do You Know Me?"],
  ["The Crossroads", "What Would You Choose?"],
  ["Across the Narrow Sea", "Somewhere Between Us"],
  ["The Dragon’s Challenge", "A Little Dare"],
  ["A Dream of Spring", "No Pressure, Just Honesty"],
];
export const reactions = [
  [
    "Okay, someone has been paying attention.",
    "The King in the North knows his girl.",
    "Impressive. You survived this round.",
  ],
  [
    "Oops! A little something new about me.",
    "The ravens will forgive you this time.",
    "Now you know me a little better.",
  ],
  [
    "Interesting. I'll keep that in mind for someday.",
    "I had a feeling you'd pick that one.",
    "Can we keep the other one for another day?",
    "I can picture that a little too well.",
    "Deal. I call dibs on the blanket.",
    "That sounds like a very good evening.",
    "I’m trying to imagine us doing that and smiling.",
    "A whole day? I’m intrigued.",
  ],
];
export const reward =
  "You found my favourite secret. Every time I picture meeting you, I rehearse something terribly charming to say. Then I picture your smile and forget every word.";
export const connection =
  "When you look up tonight, imagine me reaching for your hand under the same moon.";
export const gifts = [
  [
    "— For Difficult Days",
    "You don't always have to be strong. Rest when you need to. Eat something, drink some water, and remember that a difficult day doesn't define you.",
  ],
  [
    "Royal Self-Care",
    "Even the King in the North needs moisturizer. Please use your lotion, eat properly, drink water and get enough sleep. Consider this my very unofficial royal decree.",
  ],
  [
    "When You Miss Me",
    "Imagine me sitting beside you, probably talking too much and annoying you a little. I wish I could give you a real hug.",
  ],
  [
    "When You Need Space",
    "You are allowed to have quiet days. You don't have to pretend everything is okay or have everything figured out. I respect your space, and I'm learning to protect my own peace too.",
  ],
  [
    "A Little Warmth",
    "If I were there, I'd probably bring you something warm to eat, wrap you in a blanket and tell you to stop overthinking for five minutes.",
  ],
  [
    "A Royal Reminder",
    "Winter is coming. So is another reminder from me to take care of yourself. Unfortunately, there is no escaping this particular raven.",
  ],
];
export const little = [
  "How an ordinary conversation with you can become the nicest part of my day.",
  "The little moments when I get to see a softer side of you.",
  "How even with all this distance, you've become someone I look forward to talking to.",
  "The random things that make me think of you throughout my day.",
  "How getting to know you still feels like discovering something new.",
  "The fact that you've become someone I genuinely want to take care of.",
  "How sometimes your name appearing on my screen is enough to make me smile.",
];
export const refuge = [
  "If teleportation existed, I would be beside you right now. For now, consider yourself very tightly hugged.",
  "Official royal announcement: Someone in another part of the world thinks you're annoyingly cute. The accused has no right to appeal.",
  "You don't have to say anything. Imagine we're sitting beside this fireplace, enjoying the silence together.",
  "I wish I could make your day a little easier. For now, please be kind to yourself. You deserve rest, even when everything isn't going the way you planned.",
  "By unofficial royal decree, fetch a glass of water, have a proper meal, moisturize that handsome face and get some sleep. The realm can wait.",
];
export const jokes = [
  refuge[1],
  "A raven just asked for a raise. Apparently I send too many skincare reminders.",
  "I tried to play it cool. Then I built you an entire kingdom.",
];
export const slow = [
  "I like you enough to daydream about our first kiss.",
  "I also want the slow part. The honest conversations, the awkward pauses, the little ways we learn to trust each other again.",
  "We can take our time. I like getting to know you.",
];
export const wishes = [
  [
    "Having a lazy morning together.",
    "Imagine a cold morning, a warm blanket, two cups of coffee and absolutely nowhere we need to be.",
  ],
  [
    "Watching Game of Thrones beside each other.",
    "I’d keep asking who that is. You’d pause the episode for the fourth time.",
  ],
  [
    "Cooking something and probably messing it up.",
    "A little too much garlic, a smoke alarm and the best excuse to order in.",
  ],
  [
    "Going on an unplanned little adventure.",
    "What if we took the wrong turn and found a tiny café we loved?",
  ],
  [
    "Falling asleep without a screen between us.",
    "Your shoulder would make a very nice pillow. Sorry about your arm.",
  ],
  [
    "Watching the sunrise together.",
    "I can picture us half asleep, passing a cup of tea back and forth as the sky turns gold.",
  ],
  [
    "Hugging without a countdown to goodbye.",
    "Imagine staying right there for one more minute. And then another.",
  ],
  [
    "Celebrating a New Year in the same place.",
    "Imagine counting down together and hearing your laugh without a delay.",
  ],
];
export const secrets = [
  "Congratulations. You found the secret direwolf. Your reward is one imaginary forehead kiss and a reminder that I think you're ridiculously cute sometimes.",
  "Somewhere across the map, a girl is probably thinking about you when she should be doing something productive.",
  "You may be the King in the North, but you are still not exempt from drinking enough water.",
];
export const letter = `My King in the North,

If you were here tonight, I’d probably spend the whole countdown trying to work up the courage to hold your hand.

And knowing me, at midnight I’d blurt out, “Did you moisturize?”

So let me say it properly here. I’m falling for you.

Two and a half months ago, I had no idea how often I’d catch myself smiling at my phone. Now something funny happens in the middle of my day and I’m already wondering how to tell it so I get to hear you laugh.

I wish I could hear that laugh from the other end of the sofa. I’d like to steal a corner of your blanket, lean into your shoulder and make you pause the episode because I’ve forgotten who everyone is. Again.

I know we have some trust to rebuild. I want to take that slowly and give us both room to be honest. You don’t owe me an answer tonight.

I just wanted you to know who I’m wishing I could kiss when the clock strikes twelve.

Happy New Year, my favourite person across the map.

With all my heart,
Shweta ♥`;
export const ending =
  "My wish for 2027? One goodnight where I get to put my phone down, turn over and find you there.";
