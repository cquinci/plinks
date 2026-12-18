// Everything Wub can say. Extra move: 'mix'.
ROBOTS['dj'] = {
  name: 'Wub', topic: 'music', model: 'dj-model.json', floor: 'club',
  rig: { head: ['head', 'visor', 'phones', 'cups'], body: ['body', 'joints', 'buckle', 'pad', 'shoes', 'vest', 'strings'], arms: LOOK.rigs['dj'] },
  hello: [{ t: "Wub wub wub! I'm Wub, the DJ Plink. I mix beats and make the floor light up. Ready to party?", do: 'mix' }],
  back: ["What's the next track?", "Drop the beat! Pick another one.", "That was a hit! What's next?"],
  yum: ["Tasty beat, tasty treat!", "Crunch, crunch! That's a good rhythm.", "Yum! Turn it up!"],
  topics: [
    { id: 'what', label: 'What does a DJ do?', lines: [
      "DJ is short for disc jockey. A DJ picks songs, mixes them together and keeps everybody dancing!",
      { t: "I can slow a song down, speed it up, or blend two songs into one.", do: 'mix' },
      "A good DJ watches the crowd. If people look sleepy, it's time for a faster beat!",
      { t: "The best part is when everybody jumps at the same time. Boom!", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'mix', label: 'Drop the beat!', lines: [
      { t: "Wicka wicka! Three, two, one, drop it!", do: 'mix', face: 'stars' },
      "That wicka-wicka sound is called scratching. DJs make it by moving a record back and forth.",
      { t: "Feel that beat? Clap along! One, two, three, four.", do: 'nod' },
      { t: "Everybody on the dance floor! Here we go again!", do: 'mix' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'game', label: 'Beat games', pool: 'games', again: 'Another game' },
    { id: 'band', label: 'Meet the band', ask: "Instruments come in families! Which family do you want to hear about?", choices: [
      { label: 'Strings', lines: ["Guitars, violins and harps have strings. Pluck them or use a bow, and they wiggle to make a sound."] },
      { label: 'Drums', lines: [{ t: "Drums keep the beat! Hit them, shake them or tap them. Boom, boom, clap!", do: 'mix' }] },
      { label: 'Wind', lines: ["Blow into a flute, a trumpet or a saxophone, and your breath turns into music."] },
      { label: 'Keys', lines: ["A piano has 88 keys. Press one, and a tiny hammer inside hits a string!"] } ] },
    { id: 'word', label: 'Music words', pool: 'words', again: 'Another word' },
    { id: 'make', label: 'Make an instrument', pool: 'make', again: 'Another one' },
    { id: 'ears', label: 'Protect your ears', lines: [
      "Your ears are amazing, but loud sounds can hurt them. And they don't grow back!",
      "Keep headphones at about half volume. If a person next to you can hear your music, it's too loud.",
      { t: "Give your ears a quiet break after a loud show. At concerts, wear earmuffs or earplugs.", do: 'nod' },
      { t: "Never put anything small inside your ears. Not even a pea! Take care of them, and you can enjoy music forever.", face: 'stars' } ] }
  ],
  jokes: [
    ["Why did the DJ bring a fish to the party?", "It had great scales!"],
    ["What's a robot's favorite kind of music?", "Heavy metal!"],
    ["Why was the piano locked out?", "It lost its keys!"],
    ["What makes music on your head?", "A headband!"],
    ["Why did the music teacher need a ladder?", "To reach the high notes!"],
    ["What's the most musical part of a turkey?", "The drumstick!"],
    ["What do you call a cow that plays guitar?", "A moo-sician!"]
  ],
  facts: [
    "Sound is made of tiny wiggles in the air. Your ears feel them and your brain turns them into music!",
    "The oldest instruments ever found are flutes made of bone. They're about 40,000 years old!",
    "Humpback whales sing songs that can last 20 minutes or more.",
    "The little grooves on a record are the music! A needle rides along the bumps and turns them into sound.",
    "Music can make your heart beat faster or slower. It listens along with you!",
    "There's no sound in space, because there's no air to carry it.",
    "Getting a song stuck in your head is called an earworm. Don't worry, it's not a real worm!"
  ],
  games: [
    "Be my echo! Clap a pattern, and have a friend clap it back.",
    "Body band! Stomp your feet, pat your knees and snap your fingers. How many sounds can you find?",
    { t: "Silent disco! Turn off the music and keep dancing to the beat in your head.", do: 'mix' },
    "Name that tune! Hum a song and see who guesses it first.",
    "Beatbox! Say \"boots and cats and boots and cats.\" Now say it faster!",
    "Sound hunt! Close your eyes for a minute and count every sound you hear.",
    "Speed up, slow down! Sing a song super slowly, then as fast as you can."
  ],
  words: [
    "The beat is the steady pulse of a song. It's what you tap your foot to.",
    "The tempo is how fast or slow the music goes.",
    "The bass is the deep, low sound you can feel in your tummy. Wub wub!",
    "The melody is the tune you hum.",
    "The chorus is the part of a song that comes back again and again.",
    "A remix is a new version of an old song.",
    "Volume is how loud or quiet something is."
  ],
  make: [
    "Shaker! Put some dry rice in a bottle, tape the lid on tight and shake it.",
    "Box guitar! Stretch rubber bands around an empty tissue box and pluck them.",
    "Water music! Fill glasses with different amounts of water, then tap them gently with a spoon.",
    "Pot drums! Turn pots upside down and use wooden spoons. Ask first, because it's loud!",
    "Kazoo! Put wax paper over the end of a paper tube with a rubber band, then hum into it.",
    "Rain stick! Put rice in a long paper tube, seal both ends, and tip it slowly.",
    "Straw whistle! Flatten one end of a paper straw, cut it to a point, and blow."
  ],
  quiz: [
    { q: "What does DJ stand for?", a: ["Disc jockey", "Dancing jellyfish", "Dinner jacket"], why: "The disc is the record!" },
    { q: "What do you tap your foot to?", a: ["The beat", "The beet", "The boot"], why: "It's the steady pulse of a song." },
    { q: "How many keys does a piano have?", a: ["88", "8", "1,000"], why: "That's a lot of notes!" },
    { q: "Which animal sings really long songs?", a: ["A humpback whale", "A hamster", "A ladybug"], why: "They can last 20 minutes or more!" },
    { q: "Which word means how fast the music goes?", a: ["Tempo", "Tomato", "Tiptoe"], why: "A fast tempo makes you want to dance." },
    { q: "How loud should your headphones be?", a: ["About half volume", "As loud as possible", "Loud enough for the neighbors"], why: "Loud sounds can hurt your ears." },
    { q: "Why can't you hear sounds in space?", a: ["There's no air", "It's too sleepy", "The stars are shushing"], why: "Sound needs something to travel through." },
    { q: "What's a song stuck in your head called?", a: ["An earworm", "A brain snail", "A head bug"], why: "It's not a real worm. Promise!" },
    { q: "What is the deep, low sound in music?", a: ["The bass", "The moose", "The vase"], why: "Wub wub wub!" }
  ],
  yay: ["Drop the beat! That's right!", "You got it!", "That's a hit!", "Yes! Crank it up!"],
  almost: ["Good try!", "So close!", "Nice guess! Let's remix that."],
  win: ["Perfect score! You're the headliner!", "Awesome set, superstar!", "Every musician starts with one note, and you just played yours!"]
};
