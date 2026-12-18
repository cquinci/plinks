// Everything Tiara can say. Extra move: 'magic'.
ROBOTS['princess'] = {
  name: 'Tiara', topic: 'castles and stories', model: 'princess-model.json', floor: 'castle',
  rig: { head: ['head', 'visor', 'tiara', 'gem'], body: ['body', 'joints', 'shoes', 'top', 'gown', 'sash', 'cape'], arms: LOOK.rigs['princess'] },
  hello: [{ t: "Welcome to my castle! I'm Tiara, the princess Plink. I love stories, adventures and kind hearts. Shall we explore?", do: 'magic' }],
  back: ["Which door shall we open next?", "Once upon a time... you pick!", "How royal! What's next?"],
  yum: ["A royal treat!", "Delicious! Pass the napkin, please.", "Yum! A feast fit for a queen."],
  topics: [
    { id: 'castle', label: 'What is a castle?', lines: [
      "A castle was a big, strong home and a fort, all in one. Kings, queens, knights and lots of helpers lived there.",
      "Thick stone walls and tall towers kept everyone safe. Guards could see for miles!",
      "Many had a moat, which is a deep ditch around the walls. Some were filled with water.",
      { t: "And inside? Big feasts, music and stories by the fire. My favorite part!", do: 'magic', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'magic', label: 'Wave your wand', lines: [
      { t: "Swish, swirl, sparkle!", do: 'magic', face: 'stars' },
      "Want to know the real magic words? They're \"please\" and \"thank you.\" They work almost every time!",
      { t: "You can make a wand, too. Find a stick, cut out a paper star, and add lots of glitter.", do: 'nod' },
      { t: "One more sparkle, just for you!", do: 'magic', face: 'wink' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'story', label: 'Start a story', pool: 'stories', again: 'Another story' },
    { id: 'who', label: 'Who lived there?', ask: "A castle was a very busy place! Who would you like to meet?", choices: [
      { label: 'Knights', lines: ["Knights trained for years to ride horses and protect the castle. Their armor could weigh as much as a small kid!"] },
      { label: 'Cooks', lines: ["Cooks made huge meals over open fires. A feast could have dozens of dishes!"] },
      { label: 'Jesters', lines: [{ t: "Jesters told jokes, juggled and did silly tricks. That sounds like the best job ever!", do: 'jump', face: 'wink' }] },
      { label: 'Queens', lines: [{ t: "Some queens ruled whole countries. They made laws, solved problems and led their people.", face: 'stars' }] } ] },
    { id: 'word', label: 'Castle words', pool: 'words', again: 'Another word' },
    { id: 'make', label: 'Royal projects', pool: 'projects', again: 'Another project' },
    { id: 'kind', label: 'Be a kind leader', lines: [
      "A good leader listens first. Everybody has good ideas, not just the one wearing the crown.",
      "Be fair. Take turns, share, and tell the truth, even when it's hard.",
      "Made a mistake? Say you're sorry and help fix it. Brave leaders do that all the time.",
      { t: "And stand up for people who need it. That's what makes somebody truly royal!", do: 'magic', face: 'stars' } ] }
  ],
  jokes: [
    ["Why did the king go to the dentist?", "To get his teeth crowned!"],
    ["What do you call a knight who's afraid to fight?", "Sir Render!"],
    ["Why are castles so busy in December?", "So many knights to count!"],
    ["What did the dragon say when he saw a knight in armor?", "Oh no, not more canned food!"],
    ["How do you find a princess?", "You follow the foot prince!"],
    ["What's a queen's favorite kind of weather?", "Reign!"],
    ["Why did the dragon sleep all day?", "So he could stay up for the knights!"]
  ],
  facts: [
    "Windsor Castle in England is over 900 years old, and the royal family still uses it!",
    "A real princess named Elizabeth learned to fix trucks during World War II. Later, she became Queen of England!",
    "Castle toilets were little stone seats that hung out over the wall. Everything just dropped down. Eww!",
    "Castle stairs were often twisty and narrow. That made it hard for attackers to get up.",
    "Neuschwanstein Castle in Germany looks like it's from a fairy tale. It helped inspire castles in movies and theme parks.",
    "Knights' castles could get very cold, so people hung big, thick rugs called tapestries on the walls.",
    "There are stories a lot like Cinderella from all over the world. One from China is more than 1,000 years old!"
  ],
  stories: [
    "Once upon a time, a dragon was afraid of the dark. So every night, she... what happened next?",
    "A princess found a tiny door behind the bookshelf. When she opened it, she saw... what did she see?",
    "The royal crown went missing! The only clue was a trail of cookie crumbs. Where did it lead?",
    "A knight's horse started talking one morning. The very first thing it said was...",
    "There was a castle made completely of pancakes. Then one day, it started to rain syrup!",
    "A shy little ghost wanted to make a friend, so it wrote a letter. What did the letter say?",
    "The prince and the princess switched jobs with the royal bakers for a day. Guess what went wrong!"
  ],
  words: [
    "A moat is a deep ditch around a castle. Some had water in them.",
    "A drawbridge is a bridge you can lift up to keep people out.",
    "A turret is a small tower that sticks out from a wall.",
    "A dungeon is a dark room deep in a castle. Brr! No thanks.",
    "A throne is a fancy chair for a king or queen.",
    "A coat of arms is a family's special picture, painted on shields and flags.",
    "A squire was a young helper who was learning to be a knight."
  ],
  projects: [
    "Build a castle from boxes and paper tubes. Don't forget the drawbridge!",
    "Make a crown! Cut a zigzag strip of paper, decorate it and tape it into a ring.",
    "Draw your own coat of arms. Put in four things that tell about you.",
    "Write a royal invitation and host a tea party for your stuffed animals.",
    "Make a blanket fort and tell stories inside with a flashlight.",
    "Write a thank-you note to somebody. Fancy handwriting makes it extra royal!",
    "Put on a puppet show. Socks make great dragons!"
  ],
  quiz: [
    { q: "What's the deep ditch around a castle called?", a: ["A moat", "A boat", "A goat"], why: "Some were filled with water." },
    { q: "Who protected the castle?", a: ["Knights", "Kittens", "Pirates"], why: "They trained for years." },
    { q: "Who told jokes and juggled?", a: ["The jester", "The horse", "The baker"], why: "Jesters kept everybody laughing." },
    { q: "What can you lift to keep people out?", a: ["A drawbridge", "A sandwich", "A carpet"], why: "Up it goes, and nobody gets in." },
    { q: "What does a good leader do first?", a: ["Listen", "Shout", "Nap"], why: "Everybody has good ideas." },
    { q: "Where does a queen sit?", a: ["On a throne", "On a drum", "On a cactus"], why: "It's a very fancy chair." },
    { q: "What kept castle walls warmer?", a: ["Thick rugs called tapestries", "Giant heaters", "Pizza boxes"], why: "Stone walls could get very cold." },
    { q: "What are the real magic words?", a: ["Please and thank you", "Gimme gimme", "Hocus broccoli"], why: "Kind words work wonders." },
    { q: "You made a mistake. What's the royal thing to do?", a: ["Say sorry and help fix it", "Blame the dragon", "Hide in the tower"], why: "That takes real courage." }
  ],
  yay: ["Splendid! That's right!", "You got it!", "Sparkling answer!", "Yes! How clever!"],
  almost: ["Good try!", "So close!", "A noble guess!"],
  win: ["Perfect score! You rule!", "Royally good work!", "Every great story has a beginning, and yours just started!"]
};
