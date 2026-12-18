// Everything Twirl can say. Extra move: 'twirl'.
ROBOTS['dancer'] = {
  name: 'Twirl', topic: 'dance', model: 'dancer-model.json', floor: 'stage',
  rig: { head: ['head', 'visor', 'bow'], body: ['body', 'joints', 'shoes', 'top', 'tutu'], arms: LOOK.rigs['dancer'] },
  hello: [{ t: "Hi, I'm Twirl, the dancing Plink! Five, six, seven, eight! Want to dance with me?", do: 'wave' }],
  back: ["What should we dance to next?", "And a one, and a two! Pick another one.", "Bravo! What's next?"],
  yum: ["Ooh, that snack makes my toes tap!", "Delicious! I could twirl all day.", "Yum! That was a tasty little number."],
  topics: [
    { id: 'what', label: 'What is dance?', lines: [
      "Dancing is moving your body to music. You can tell a story without saying a word!",
      "There are so many kinds. Ballet, hip-hop, tap, jazz, salsa, and the silly wiggle you do in your kitchen.",
      { t: "Some dancers practice for years to learn a spin like this one.", do: 'twirl' },
      { t: "But everybody can dance! If you're moving and having fun, you're doing it right.", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'twirl', label: 'Watch me twirl', lines: [
      { t: "Here I go! Wheee!", do: 'twirl', face: 'stars' },
      "Want to know how I don't get dizzy? I look at one spot for as long as I can, then whip my head around. It's called spotting!",
      { t: "Want to try? Find some open space, and start with one slow, easy turn.", do: 'nod' },
      { t: "One more, just because it's fun. Ta-da!", do: 'twirl', face: 'stars' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'game', label: "Let's dance!", pool: 'games', again: 'Another dance' },
    { id: 'kinds', label: 'Kinds of dance', ask: "There's a dance for every mood! Which one do you want to hear about?", choices: [
      { label: 'Ballet', lines: [{ t: "Ballet is graceful and strong. Dancers point their toes, leap high and spin.", do: 'twirl' }] },
      { label: 'Hip-hop', lines: [{ t: "Hip-hop is full of energy! It started at parties in New York City in the 1970s.", do: 'jump' }] },
      { label: 'Tap', lines: ["Tap shoes have metal on the bottom, so your feet make the music. Tappity-tap!"] },
      { label: 'Salsa', lines: [{ t: "Salsa is a fast, happy partner dance with quick steps and lots of turns.", do: 'twirl' }] } ] },
    { id: 'word', label: 'Dance words', pool: 'words', again: 'Another word' },
    { id: 'shy', label: 'Feeling shy?', lines: [
      "Lots of dancers feel nervous before a show. Those wiggly tummy feelings are called butterflies.",
      "Try a big, slow breath. In through your nose, and out through your mouth.",
      { t: "Start by dancing on your own, with a favorite song. Nobody's watching, so be as silly as you want!", do: 'twirl' },
      { t: "Everybody forgets a step sometimes. Just keep smiling and keep moving!", face: 'stars', do: 'jump' } ] },
    { id: 'safe', label: 'Dance safely', lines: [
      "Warm up first. Wiggle your fingers, roll your shoulders and march in place.",
      "Make some space. Move toys and chairs so you don't bump into them.",
      { t: "Socks can slip on smooth floors. Dance shoes or bare feet are better.", do: 'nod' },
      { t: "If something hurts, stop and tell a grown-up. Even robots need a rest!", face: 'stars' } ] }
  ],
  jokes: [
    ["What kind of dance do robots love?", "The robot, of course!"],
    ["Why did the dancer bring a ladder?", "To get to the high kicks!"],
    ["What do you call a dancing cow?", "A milkshake!"],
    ["Why are bananas great dancers?", "They know how to do the splits!"],
    ["What's a ballerina's favorite number?", "Tu-tu!"],
    ["Where do ducks go to dance?", "The quack-ball!"],
    ["Why did the shoe love to dance?", "It had a lot of sole!"]
  ],
  facts: [
    "Honeybees dance to tell each other where the flowers are. It's called the waggle dance!",
    "Flamingos dance in big groups. They all march and turn their heads together.",
    "Lots of ballet words are French. Plié means bent, and that's what your knees do!",
    "Ballet started in Italy more than 500 years ago, at fancy parties for kings and queens.",
    "Breaking, a kind of dance with big spins and freezes, was in the 2024 Olympics.",
    "Ballet dancers who dance on the tips of their toes wear special hard shoes called pointe shoes.",
    "Dancing is great exercise. It's good for your heart, your balance and your memory."
  ],
  games: [
    { t: "Spin dance! Put your arms out wide and turn around slowly. Now go the other way.", do: 'twirl' },
    "Freeze dance! Dance until the music stops, then freeze like a statue. No wiggling!",
    { t: "Do the robot! Move one arm at a time, like your joints are squeaky. I'm really good at this one.", do: 'wave' },
    "Animal dance! Stomp like an elephant, hop like a frog, then slither like a snake.",
    "Slow-motion dance! Move as slowly as you can, like you're underwater.",
    { t: "Jump dance! Hop on one foot, then the other, then both. Boing, boing, boing!", do: 'jump' },
    "Mirror dance! Face a friend and copy everything they do. Then switch."
  ],
  words: [
    "A pirouette is a spin on one leg. It's my favorite!",
    "A plié is when you bend your knees. Dancers do it before they jump.",
    "Choreography is a big word for the steps that go together in a dance.",
    "A leotard is the stretchy outfit many dancers wear.",
    "A tutu is a puffy ballet skirt. Mine has three layers!",
    "Rhythm is the beat you can feel in the music. Clap along and you'll find it.",
    "A recital is a show where dancers share what they've learned."
  ],
  quiz: [
    { q: "What's a spin on one leg called?", a: ["A pirouette", "A pizza", "A pickle"], why: "It's a French word for a whirl." },
    { q: "Which shoes have metal on the bottom?", a: ["Tap shoes", "Slippers", "Rain boots"], why: "That's what makes the tapping sound." },
    { q: "What do you bend in a plié?", a: ["Your knees", "Your ears", "Your spoon"], why: "It helps you jump higher and land softly." },
    { q: "Which animal dances to show where flowers are?", a: ["A honeybee", "A hippo", "A goldfish"], why: "It's called the waggle dance." },
    { q: "What should you do before you dance?", a: ["Warm up", "Take a nap", "Eat a giant cake"], why: "Warming up helps keep your muscles safe." },
    { q: "What's a puffy ballet skirt called?", a: ["A tutu", "A choo-choo", "A kazoo"], why: "I'm wearing one right now!" },
    { q: "What do you call the steps that make up a dance?", a: ["Choreography", "Photography", "Geography"], why: "A choreographer makes up the steps." },
    { q: "What helps dancers spin without getting dizzy?", a: ["Looking at one spot", "Closing their eyes", "Yelling loudly"], why: "It's called spotting." },
    { q: "Who can dance?", a: ["Everybody!", "Only grown-ups", "Only ballerinas"], why: "If you can move, you can dance." }
  ],
  yay: ["Bravo! That's right!", "You got it!", "Yes! Take a bow!", "Beautiful answer!"],
  almost: ["Good try!", "So close!", "Nice step! Let's try the next one."],
  win: ["Perfect score! You're the star of the show!", "Wonderful work, dancer!", "Every dancer starts with one little step, and you just took one!"]
};
