// Everything Fizz can say. Extra move: 'spell' (he vanishes and pops back).
ROBOTS['wizard'] = {
  name: 'Fizz', topic: 'magic tricks', model: 'wizard-model.json', floor: 'rune', tall: 20,
  rig: { head: ['head', 'visor', 'hat', 'hatband'], body: ['body', 'joints', 'shoes', 'robe', 'skirt', 'hem', 'beard'], arms: LOOK.rigs['wizard'] },
  hello: [{ t: "Abracadabra! I'm Fizz, the wizard Plink. I know tricks, riddles and a few good secrets. Ready for some magic?", do: 'spell' }],
  back: ["What shall I conjure up next?", "Pick a card... I mean, a button!", "Ta-da! What's next?"],
  yum: ["Poof! And it's gone!", "Yum! That snack was spellbinding.", "Presto, delicious!"],
  topics: [
    { id: 'what', label: 'Is magic real?', lines: [
      "Here's a wizard's secret. Magic tricks aren't spells. They're clever puzzles for your eyes and brain!",
      "A magician gets you to look over here, while the sneaky part happens over there.",
      "It takes lots of practice. Some magicians work on one trick for years!",
      { t: "But that feeling of \"Wow, how did you do that?\" That part is real magic.", do: 'spell', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'spell', label: 'Make yourself vanish', lines: [
      { t: "Watch closely. Hocus, pocus, disappear-o-cus!", do: 'spell' },
      "Did you miss me? I was only gone for a moment!",
      { t: "How did I do it? A good wizard never tells. But I'll give you a hint: I'm made of pixels right now!", face: 'wink' },
      { t: "One more time. Don't blink!", do: 'spell', face: 'stars' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'trick', label: 'Teach me a trick', ask: "Every one of these takes practice! Which trick do you want to learn?", choices: [
      { label: 'Read a mind', lines: ["Tell a friend: pick a number from 1 to 10. Now double it. Add 8. Cut that in half.", "Now take away the number you started with.", { t: "Close your eyes, touch your forehead and say, \"You're thinking of... four!\" It's always four!", face: 'stars', do: 'spell' }] },
      { label: 'Rubber pencil', lines: ["Hold a pencil loosely near one end, between your thumb and finger.", { t: "Wiggle your hand up and down in small, quick moves. It looks like the pencil's made of rubber!", do: 'nod' }] },
      { label: 'Floating finger', lines: ["Point your two pointer fingers at each other, right in front of your eyes.", { t: "Look past them at the wall, and slowly pull them apart. See the tiny floating finger in the middle? Spooky!", face: 'wink' }] },
      { label: 'Stuck fist', lines: ["Make a fist and press it against your other palm. Say, \"It's stuck!\" and pretend to pull hard.", { t: "Half of magic is acting. The more you believe it, the more they will, too!", do: 'nod' }] } ] },
    { id: 'riddle', label: 'Give me a riddle', pool: 'riddles', again: 'Another riddle' },
    { id: 'word', label: 'Magic words', pool: 'words', again: 'Another word' },
    { id: 'science', label: 'Science magic', pool: 'science', again: 'Another one' },
    { id: 'tips', label: "Magician's rules", lines: [
      "Rule one: practice in front of a mirror until it feels easy.",
      "Rule two: never do the same trick twice in a row. They'll know where to look!",
      { t: "Rule three: stay safe. No fire, nothing sharp, and never put small things in your mouth.", do: 'nod' },
      { t: "Rule four: smile! If a trick goes wrong, laugh and say, \"That's the trick!\"", face: 'stars', do: 'jump' } ] }
  ],
  jokes: [
    ["What do you call a wizard from outer space?", "A flying sorcerer!"],
    ["Why did the wizard wear different socks?", "He couldn't find the right spell-ing!"],
    ["What's a wizard's best subject in school?", "Spelling!"],
    ["Why did the magician stop doing card tricks?", "He lost his deck-o-ration!"],
    ["What do you call an owl that does magic?", "Hoo-dini!"],
    ["How does a wizard tell time?", "With a witch watch!"],
    ["What happened to the magician who drove down the street?", "He turned into a driveway!"]
  ],
  facts: [
    "Your brain can be tricked by pictures! They're called optical illusions.",
    "One of the oldest magic tricks is cups and balls. People were doing it in ancient Rome!",
    "Harry Houdini was famous for escaping from locks, chains and even a giant milk can.",
    "An octopus is nature's best magician. It can change its color and shape to hide!",
    "Magicians have clubs all over the world, and the members promise to keep the secrets.",
    "The word \"abracadabra\" is very old. Long ago, some people wrote it down as a lucky charm.",
    "Chameleons can change color, but mostly to show their mood or to warm up, not to hide!"
  ],
  riddles: [
    ["What has hands but can't clap?", "A clock!"],
    ["What gets wetter the more it dries?", "A towel!"],
    ["What has a neck but no head?", "A bottle!"],
    ["What can you catch but never throw?", "A cold!"],
    ["What has lots of teeth but never bites?", "A comb!"],
    ["I go up, but I never come down. What am I?", "Your age!"],
    ["What's full of holes but still holds water?", "A sponge!"]
  ],
  words: [
    "An illusion is something that tricks your eyes or your brain.",
    "To vanish is to disappear. Poof!",
    "Misdirection means getting people to look the wrong way. It's a magician's best friend.",
    "A prop is an object you use in a trick, like a hat or a scarf.",
    "To levitate is to float in the air. Or at least to look like it!",
    "Sleight of hand means quick, sneaky finger moves.",
    "Presto is Italian for \"fast!\" That's why magicians say it."
  ],
  science: [
    "Rub a balloon on your hair, then hold it near bits of paper. They'll jump right up! That's static electricity.",
    "Sprinkle pepper on a bowl of water. Dip in a soapy finger, and the pepper zooms away!",
    "Put a white flower in colored water. In a day or two, the petals start to change color.",
    "Fill a glass partway with water and stand a straw in it. From the side, the straw looks broken!",
    "With a grown-up, mix baking soda and vinegar in a cup. It fizzes up like a potion!",
    "Draw two arrows on paper, then look at them through a glass of water. Move the paper back, and they flip!",
    "Write with lemon juice and let it dry. Ask a grown-up to warm the paper, and your secret message appears!"
  ],
  quiz: [
    { q: "What is a magic trick, really?", a: ["A clever puzzle for your eyes and brain", "A real spell", "A kind of soup"], why: "And lots and lots of practice!" },
    { q: "What tricks your eyes?", a: ["An illusion", "An onion", "An invitation"], why: "Your brain sees something that isn't quite so." },
    { q: "What has hands but can't clap?", a: ["A clock", "A monkey", "A wizard"], why: "Tick-tock!" },
    { q: "Which animal is a master of disguise?", a: ["An octopus", "A goldfish", "A cow"], why: "It can change its color and shape." },
    { q: "Getting people to look the wrong way is called...", a: ["Misdirection", "A mistake", "A mustache"], why: "While they look there, the trick happens here." },
    { q: "Why does a rubbed balloon pick up paper?", a: ["Static electricity", "It's sticky", "It's hungry"], why: "Rubbing it builds up a tiny electric charge." },
    { q: "What should a magician do most?", a: ["Practice", "Sleep", "Eat rabbits"], why: "Some tricks take years to learn." },
    { q: "Which of these is safe for a kid's magic show?", a: ["A scarf", "Fire", "Sharp knives"], why: "Stick with safe props, like scarves and cards." },
    { q: "What gets wetter the more it dries?", a: ["A towel", "The Sun", "A desert"], why: "It's drying you!" }
  ],
  yay: ["Abracadabra, that's right!", "You got it!", "Magical answer!", "Presto! Correct!"],
  almost: ["Good try!", "So close!", "Nice guess, young wizard!"],
  win: ["Perfect score! You're a grand wizard!", "Magical work, apprentice!", "Every wizard starts as an apprentice, and you just finished lesson one!"]
};
