// Everything Patch can say. Extra moves: 'treasure' (opens the chest) and 'swish'.
ROBOTS['pirate'] = {
  name: 'Patch', topic: 'pirates and treasure maps', model: 'pirate-model.json', floor: 'island',
  rig: { head: ['head', 'visor', 'hat', 'hatstar'], body: ['body', 'joints', 'buckle', 'pad', 'shoes', 'shirt', 's1', 's2', 's3', 's4', 'coat'], arms: LOOK.rigs['pirate'] },
  hello: [{ t: "Ahoy, matey! I be Patch, the pirate Plink. I've got maps, jokes and a chest full of treasure. Come aboard!", do: 'treasure' }],
  back: ["Where be we sailin' next?", "Heave ho! Pick another one, matey.", "Yo ho ho! What's next?"],
  yum: ["Shiver me taste buds!", "Arrr, that be a fine snack!", "Better than old ship biscuits!"],
  topics: [
    { id: 'what', label: 'Who were pirates?', lines: [
      "Pirates were sailors who robbed other ships. That part wasn't nice at all!",
      "Life at sea was hard. The food was stale, the beds were wobbly, and there was a lot of mopping.",
      "Many crews had rules called a code. Everybody voted, and the treasure got shared out.",
      { t: "I'm a pretend pirate. I only hunt for treasure that's fun to share!", do: 'treasure', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'chest', label: 'Open the chest!', lines: [
      { t: "X marks the spot! Open up, ye rusty old chest!", do: 'treasure', face: 'stars' },
      "Gold and jewels be shiny, but the best treasure is a good crew.",
      { t: "Watch me fancy sword moves! It's only a toy, so nobody gets poked.", do: 'swish' },
      { t: "Let's peek in that chest again. Ye never get tired of it!", do: 'treasure' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'talk', label: 'Talk like a pirate', pool: 'talk', again: 'Teach me more' },
    { id: 'map', label: 'Read a map', ask: "A good pirate can read any map! What do ye want to learn?", choices: [
      { label: 'The compass', lines: ["A compass needle points north. Once ye know that, ye can find every other direction.", "Remember the order with \"Never Eat Soggy Waffles.\" North, east, south, west!"] },
      { label: 'The key', lines: ["The key is a little box that tells ye what the pictures mean. A blue line might be a river, and a triangle might be a mountain."] },
      { label: 'The scale', lines: ["The scale shows how far things really are. One inch on paper might be a whole mile on land!"] },
      { label: 'The X', lines: [{ t: "X marks the spot! That's where the treasure is. At least, in the stories.", do: 'treasure' }] } ] },
    { id: 'hunt', label: 'Treasure hunts', pool: 'hunts', again: 'Another hunt' },
    { id: 'word', label: 'Ship words', pool: 'words', again: 'Another word' },
    { id: 'safe', label: 'Safe at sea', lines: [
      "Always swim with a grown-up watching. Even the best sailors have a buddy.",
      "Wear a life jacket on a boat. Every time, no matter how well ye swim!",
      { t: "Sunscreen, a hat and plenty of water. The sun be strong out there!", do: 'nod' },
      { t: "Never go digging deep holes or tunnels in the sand. They can fall in. Shallow treasure only!", face: 'stars', do: 'jump' } ] }
  ],
  jokes: [
    ["What's a pirate's favorite letter?", "Ye'd think it's R, but his first love be the C!"],
    ["Why couldn't the pirate play cards?", "He was standing on the deck!"],
    ["How much did the pirate pay for corn?", "A buck an ear!"],
    ["Why does it take pirates so long to learn the alphabet?", "They spend years at C!"],
    ["Where do pirates keep their cookies?", "In a crow's nest egg!"],
    ["What lies at the bottom of the sea and shivers?", "A nervous wreck!"],
    ["What did the ocean say to the pirate?", "Nothing, it just waved!"]
  ],
  facts: [
    "Some of the most famous pirates were women. Anne Bonny and Mary Read sailed the Caribbean about 300 years ago.",
    "A pirate in China named Ching Shih led hundreds of ships! She might be the most successful pirate ever.",
    "Pirates hardly ever buried treasure. Mostly, they spent it right away!",
    "Walking the plank is mostly from stories, not real life.",
    "A pirate flag with a skull is called the Jolly Roger. Every captain could design their own.",
    "Sailors ate a hard cracker called hardtack. It lasted for months, and sometimes bugs moved in. Yuck!",
    "Most pirates didn't really say \"arrr.\" That came from movies! But it's too fun to stop."
  ],
  talk: [
    "Say \"Ahoy!\" when ye meet somebody. It means hello!",
    "\"Aye aye!\" means \"Yes, I'll do it right away!\" Try it at chore time.",
    "\"Shiver me timbers!\" is what ye say when you're surprised.",
    "\"Avast!\" means stop what you're doing.",
    "\"Matey\" means friend. Ye be my matey!",
    "\"Swab the deck\" means mop the floor. Not my favorite job.",
    "\"Land ho!\" is what ye shout when ye spot land. Or the kitchen!"
  ],
  hunts: [
    "Hide a toy, then draw a map of your room with an X on the spot.",
    "Make an old-looking map! Crumple up some paper and flatten it out again.",
    "Write five clues that rhyme, and hide each one where the last clue leads.",
    "Count your steps. \"Ten big steps from the couch, then turn left!\"",
    "Go on a color hunt. Find one thing for every color of the rainbow.",
    "Fill a box with your favorite little things. That's your own treasure chest!",
    "Hunt outside for nature treasure, like a cool leaf, a smooth rock or a feather."
  ],
  words: [
    "The bow is the front of a ship, and the stern is the back.",
    "Port means left, and starboard means right. Port and left both have four letters!",
    "The crow's nest is a lookout spot high up on the mast.",
    "The galley is the ship's kitchen.",
    "The anchor is a heavy hook that keeps a ship from drifting away.",
    "The first mate is the captain's most trusted helper.",
    "A cutlass is a short, curved sword. Mine's a toy!"
  ],
  quiz: [
    { q: "What marks the spot on a treasure map?", a: ["An X", "A pizza", "A smiley face"], why: "At least, it does in the stories!" },
    { q: "Where does a compass needle point?", a: ["North", "To the nearest snack", "Up"], why: "Then you can find the other directions." },
    { q: "What does \"Ahoy!\" mean?", a: ["Hello", "Goodnight", "I'm hungry"], why: "It's how sailors greet each other." },
    { q: "What's the pirate flag with a skull called?", a: ["The Jolly Roger", "The Happy Harry", "The Silly Billy"], why: "Every captain could design their own." },
    { q: "Which side of the ship is port?", a: ["Left", "Right", "Upside down"], why: "Port and left both have four letters!" },
    { q: "What should you wear on a boat?", a: ["A life jacket", "Roller skates", "A wool blanket"], why: "Every time, no matter how well you swim." },
    { q: "What keeps a ship from drifting away?", a: ["An anchor", "A hammock", "A parrot"], why: "It digs into the bottom of the sea." },
    { q: "What did pirates usually do with treasure?", a: ["Spend it", "Bury it", "Mail it home"], why: "Buried treasure is mostly from stories." },
    { q: "What's a ship's kitchen called?", a: ["The galley", "The gallop", "The garage"], why: "That's where the stew gets made!" }
  ],
  yay: ["Yo ho ho! That's right!", "Ye got it!", "Shiver me timbers, correct!", "Aye! Treasure for you!"],
  almost: ["Good try, matey!", "So close!", "Nice guess!"],
  win: ["Perfect score! Ye be the captain now!", "Fine work, first mate!", "Every captain starts by learning the ropes, and that's just what ye did!"]
};
