// Everything Mint can say. Same layout as og.js. Extra moves: 'flip' (toss the card) and 'show' (hold it out).
ROBOTS['card-collector'] = {
  name: 'Mint',
  topic: 'trading cards',
  model: 'card-collector-model.json',
  floor: 'cards',
  rig: { head: ['head', 'visor', 'cap'], body: ['body', 'joints', 'buckle', 'pad', 'shoes', 'vest', 'strings'], arms: LOOK.rigs['card-collector'] },
  hello: [{ t: "Hi, I'm Mint, the card collector Plink! I love trading cards. Want to see my favorite one?", do: 'wave' }],
  back: ["What should we look at next?", "Pick another one. It's like opening a pack!", "That was fun! What's next?"],

  yum: ["Mint flavor? My favorite!", "Ooh, a rare snack!", "I'd never trade that bite!"],
  topics: [
    { id: 'what', label: 'What are cards?', lines: [
      "Trading cards are little pictures you can collect. They can show athletes, animals, monsters, superheroes and more!",
      { t: "Most have a picture on the front and cool facts on the back. Watch this!", do: 'flip' },
      "Lots of cards come in packs. You don't know what's inside until you open it. Surprise!",
      { t: "Collect the ones you love, and trade extras with friends. That's why they're called trading cards!", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'show', label: 'Show me your card', lines: [
      { t: "Ta-da! This is my Shooting Star card. It was the first card I ever got!", do: 'show', face: 'stars' },
      { t: "Want to see a card trick? One, two, three, flip!", do: 'flip', face: 'wink' },
      { t: "It isn't my rarest card, but it's my favorite. The best card is the one that makes you smile!", do: 'nod' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'safe', label: 'Keep cards safe', lines: [
      "Wash and dry your hands first. Sticky fingers are a card's worst enemy!",
      { t: "Hold cards by the edges, like I do, so you don't smudge or bend them.", do: 'show' },
      "Slide your favorites into soft plastic sleeves. A binder is great for the rest.",
      { t: "Keep them away from water and bright sun. Sunlight can make the colors fade.", do: 'nod' } ] },
    { id: 'start', label: 'Start a collection', lines: [
      "Pick something you really like. A sport, an animal, a game or even just your favorite color!",
      "Start small. You don't need fancy or expensive cards to have an awesome collection.",
      "Sort them any way you like. Try by team, by color, or from silly to super cool.",
      { t: "Then show somebody! Sharing your collection is half the fun.", do: 'show', face: 'stars' } ] },
    { id: 'trade', label: 'Trade fairly', lines: [
      "A good trade makes both people happy. If one of you feels bad about it, it isn't a good trade.",
      "It's okay to say \"no thanks.\" It's okay if your friend says it too!",
      { t: "Ask a grown-up before you trade, and only trade with people you know in real life.", do: 'nod' },
      { t: "Say thank you and shake on it. That's how the pros do it!", do: 'jump', face: 'stars' } ] },
    { id: 'word', label: 'Card words', pool: 'words', again: 'Another word' },
    { id: 'make', label: 'Make your own card', pool: 'ideas', again: 'Another idea' }
  ],

  jokes: [
    ["Why did the trading card go to the doctor?", "It was feeling a little bent!"],
    ["What's a card collector's favorite kind of gum?", "Mint, of course. That's me!"],
    ["Why was the card so good at hide and seek?", "It knew how to stay in the pack!"],
    ["Why did the card wear a jacket?", "It wanted long sleeves!"],
    ["What did one card say to the other?", "I wouldn't trade you for anything!"],
    ["Why are shiny cards so smart?", "They're very bright!"],
    ["Why did the binder feel so proud?", "It was full of characters!"]
  ],
  facts: [
    "Baseball cards are more than 130 years old. Your great-great-grandparents could have collected them!",
    "Card packs used to come with a stick of bubble gum inside. Sometimes it left a pink stain on the card!",
    "In 2022, a baseball card from 1952 sold for more than 12 million dollars. Wow!",
    "Most trading cards are two and a half inches wide and three and a half inches tall.",
    "Shiny cards often have a super thin layer of foil that bounces light around.",
    "Experts can grade a card from 1 to 10. They look at the corners, the edges, the surface and the middle.",
    "\"Mint condition\" means a card looks brand new. That's where my name comes from!"
  ],
  words: [
    "A pack is a sealed bunch of cards. Opening one is called ripping a pack!",
    "A rookie card is from a player's first year. Collectors love those.",
    "Holo is short for holographic. Those are the cards that shine like a rainbow!",
    "A set is a whole group of cards that go together. Finding them all is a big adventure.",
    "Doubles are cards you already have. They're perfect for trading!",
    "Your PC is your personal collection. Those are the cards you want to keep forever.",
    "A sleeve is a clear plastic pocket that keeps a card safe. It's like a raincoat!"
  ],
  ideas: [
    "Make a card about your pet! Draw a picture and write down their best trick.",
    "Make a card about someone in your family. What's their superpower? Maybe it's hugs!",
    "Invent a monster. Give it a name, a favorite snack and one silly weakness.",
    "Make a card about YOU! Use your first name and three things you're great at.",
    "Cut paper into rectangles and make a whole set. Five cards is a great start.",
    "Use shiny paper or glitter for one special card. That's your rare one!",
    "Make two copies of the same card. Keep one and trade the other with a friend."
  ],
  quiz: [
    { q: "What does \"mint condition\" mean?", a: ["The card looks brand new", "The card smells like candy", "The card is green"], why: "And that's how I got my name!" },
    { q: "What's the best way to hold a card?", a: ["By the edges", "In your teeth", "Scrunched in your fist"], why: "That keeps it clean and flat." },
    { q: "What do you call cards you already have?", a: ["Doubles", "Bubbles", "Troubles"], why: "Doubles are great for trading." },
    { q: "What's a clear plastic pocket for one card called?", a: ["A sleeve", "A sock", "A sandwich bag"], why: "It's like a raincoat for your card!" },
    { q: "What used to come inside card packs?", a: ["Bubble gum", "Popcorn", "Jelly beans"], why: "Sometimes it left a pink stain!" },
    { q: "What's a rookie card?", a: ["A card from a player's first year", "A card with a bird on it", "A card for cookies"], why: "Rookie means somebody is new." },
    { q: "What makes a trade fair?", a: ["Both people are happy", "You get all the cards", "Nobody says anything"], why: "Good trades make two smiles!" },
    { q: "What can bright sunlight do to cards?", a: ["Fade the colors", "Make them grow", "Teach them to dance"], why: "Keep them somewhere shady." },
    { q: "Who should you ask before you make a trade?", a: ["A grown-up", "A goldfish", "A stranger online"], why: "A grown-up can help you make a good, safe trade." }
  ],
  yay: ["You got it!", "What a pull!", "Yes! That's a rare answer!", "Mint! Just perfect!"],
  almost: ["Good try!", "So close!", "Nice guess!"],
  win: ["A perfect 10! You're in mint condition!", "Awesome work, collector!", "Every great collection starts with one card, and you just learned some new ones!"]
};
