// Everything Pixel can say. Extra move: 'play'.
ROBOTS['gamer'] = {
  name: 'Pixel', topic: 'video games', model: 'gamer-model.json', floor: 'arcade',
  rig: { head: ['head', 'visor', 'phones', 'cups', 'mic'], body: ['body', 'joints', 'buckle', 'pad', 'shoes', 'vest', 'strings'], arms: LOOK.rigs['gamer'] },
  hello: [{ t: "Player one, ready! I'm Pixel, the gamer Plink. Want to level up with me?", do: 'wave' }],
  back: ["Next level! What do you pick?", "Press any button to keep going!", "That was fun! What's next?"],
  yum: ["Health bar: full!", "Power-up! I feel stronger already.", "Yum! That's worth 100 points."],
  topics: [
    { id: 'what', label: 'What are games?', lines: [
      "Video games are worlds you can play in! You press buttons, and the game reacts to what you do.",
      { t: "Some games are fast, some are puzzles, and some let you build anything you want.", do: 'play' },
      "Lots of people team up to make one game. Artists, coders, musicians and storytellers all help!",
      { t: "The best games make you think, laugh or try again. Sometimes all three!", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'play', label: 'Watch me play', lines: [
      { t: "Left! Right! Jump, jump! Woo-hoo, I did it!", do: 'play', face: 'happy' },
      "Want to know my secret? I lost that level 37 times first. Every try taught me something.",
      { t: "So if you lose, take a breath, think about what happened, and try a new plan.", do: 'nod' },
      { t: "One more round! This one's for the high score!", do: 'play', face: 'stars' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'invent', label: 'Invent a game', pool: 'invent', again: 'Another idea' },
    { id: 'kinds', label: 'Kinds of games', ask: "There's a game for everybody! Which kind do you want to hear about?", choices: [
      { label: 'Puzzle games', lines: ["Puzzle games make your brain stretch. Match shapes, solve riddles or find the way out!"] },
      { label: 'Racing games', lines: [{ t: "Zoom! Race to the finish line, and watch out for banana peels.", do: 'play' }] },
      { label: 'Building games', lines: [{ t: "In building games, you're the boss. Make a castle, a city or a giant robot!", face: 'stars' }] },
      { label: 'Board games', lines: ["You don't need a screen to be a gamer! Cards, dice and board games count too."] } ] },
    { id: 'word', label: 'Gamer words', pool: 'words', again: 'Another word' },
    { id: 'sport', label: 'Be a good sport', lines: [
      "Win or lose, say \"good game.\" Gamers type it as GG!",
      "Take turns with the controller. Cheering for a friend is fun too.",
      "Feeling mad at a game? That's a sign to put it down for a while. It'll still be there later.",
      { t: "Being kind is the best high score there is!", face: 'stars', do: 'jump' } ] },
    { id: 'safe', label: 'Play it safe', lines: [
      "Never share your real name, address, school or passwords in a game.",
      { t: "If somebody online is mean, or asks you to keep a secret, tell a grown-up you trust right away.", do: 'nod' },
      "Ask a grown-up before you buy or download anything.",
      { t: "Take breaks! Stand up, stretch, drink some water and go play outside. Even I need to recharge.", face: 'stars', do: 'wave' } ] }
  ],
  jokes: [
    ["Why did the gamer bring a ladder?", "To get to the next level!"],
    ["Why are video game characters so good at jokes?", "They've had lots of tries!"],
    ["What's a computer's favorite snack?", "Microchips!"],
    ["Why was the computer cold?", "It left its windows open!"],
    ["What do you call a controller that loves to dance?", "A joy-stick!"],
    ["Why did the robot get a sticker?", "He pressed all the right buttons!"],
    ["Where do game characters sleep?", "On a save point!"]
  ],
  facts: [
    "A pixel is one tiny square of color on a screen. Put millions together and you get a picture. That's how I got my name!",
    "One of the first video games was a tennis game made in 1958. It was just a few glowing lines on a tiny round screen!",
    "Old arcade games were as big as a closet, and you had to put in a coin to play.",
    "A puzzle game called Tetris went to space in 1993. A cosmonaut played it on his trip!",
    "Some big games take hundreds of people and many years to make.",
    "Games have their own music writers. Some orchestras even play game music at concerts!",
    "Game secrets are called Easter eggs. The people who make the game hide them for you to find!"
  ],
  invent: [
    "Start with a hero. Who are you? A brave snail? A sleepy dragon? A flying sandwich?",
    "Pick a goal! Find the lost sock, save the moon, or bake the biggest pie ever.",
    "Draw your first level on paper. Add a start, a finish and three tricky spots.",
    "Make up a power-up. What does it do? Super bounce? Turn into a puddle?",
    "Every game needs a silly villain. Mine would be Baron Von Broccoli!",
    "Turn your living room into a level. The rug is an island, and the floor is lava!",
    "Want to make a real game? Ask a grown-up to help you find a coding site for kids."
  ],
  words: [
    "GG means \"good game.\" It's a nice thing to say at the end.",
    "A boss is a big, tough bad guy at the end of a level.",
    "A power-up is something that gives you a special boost.",
    "To level up is to get stronger or better. You can do it in real life, too!",
    "Co-op is short for cooperative. It means you play together on the same team.",
    "An avatar is the character that stands for you in a game.",
    "Lag is when a game gets slow and jumpy. So annoying!"
  ],
  quiz: [
    { q: "What's a pixel?", a: ["A tiny square of color", "A kind of fairy", "A small pickle"], why: "Millions of them make the picture on a screen." },
    { q: "What does GG mean?", a: ["Good game", "Giant goose", "Green grapes"], why: "It's a friendly thing to say when a game ends." },
    { q: "What should you never share online?", a: ["Your address", "A good joke", "Your favorite color"], why: "Keep private things private, like your name, school and passwords." },
    { q: "What does co-op mean?", a: ["Playing together on a team", "Playing with chickens", "Playing in the dark"], why: "It's short for cooperative." },
    { q: "You lost a level. What's a good thing to do?", a: ["Think of a new plan and try again", "Throw the controller", "Blame the cat"], why: "Every try teaches you something." },
    { q: "Somebody online asks you to keep a secret. What do you do?", a: ["Tell a grown-up you trust", "Keep it quiet", "Send them a photo"], why: "A grown-up you trust can help keep you safe." },
    { q: "What's a hidden surprise in a game called?", a: ["An Easter egg", "A snowball", "A pizza roll"], why: "Game makers love to hide them." },
    { q: "Why is it good to take breaks?", a: ["Your eyes and body need a rest", "The game gets hungry", "The TV gets lonely"], why: "Stretch, drink water and move around." },
    { q: "Which one is a game, too?", a: ["A board game", "A toothbrush", "A lampshade"], why: "Games don't need a screen to be fun." }
  ],
  yay: ["Level up! That's right!", "You got it!", "Plus 100 points!", "Yes! High score!"],
  almost: ["Good try!", "So close!", "Nice guess! Extra life for you."],
  win: ["Perfect score! You beat the game!", "Awesome run, player!", "You earned lots of experience points, and that's how you level up!"]
};
