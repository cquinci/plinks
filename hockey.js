// Everything Puck can say. Extra move: 'shoot'.
ROBOTS['hockey'] = {
  name: 'Puck', topic: 'ice hockey', model: 'hockey-model.json', floor: 'rink',
  rig: { head: ['head', 'visor', 'helmet', 'hstripes'], body: ['body', 'joints', 'shoes', 'jersey', 'jstripe', 'pants', 'number'], arms: LOOK.rigs['hockey'] },
  hello: [{ t: "He shoots, he scores! I'm Puck, the hockey Plink. Lace up your skates and let's hit the ice!", do: 'shoot' }],
  back: ["Next shift! What do you pick?", "Face-off time! Pick another one.", "Great play! What's next?"],
  yum: ["Yum! He snacks, he scores!", "That's a hat trick of flavor!", "Crunchier than fresh ice!"],
  topics: [
    { id: 'how', label: 'How do you play?', lines: [
      "Two teams skate on ice and try to shoot a puck into the other team's net. Each goal is worth 1 point.",
      "Each team has six players on the ice. Five skaters, and one goalie who guards the net.",
      { t: "You pass, shoot and skate as fast as you can. Watch this slap shot!", do: 'shoot' },
      { t: "A game has three periods. Whoever has the most goals at the end wins!", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'shoot', label: 'Take a shot!', lines: [
      { t: "Wind up... and fire!", do: 'shoot', face: 'stars' },
      "That's a slap shot. It's the fastest shot in hockey! Pros can shoot more than 100 miles an hour.",
      { t: "A wrist shot is slower, but easier to aim. That's the best one to learn first.", do: 'nod' },
      { t: "Top shelf! One more!", do: 'shoot' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'who', label: 'Who does what?', ask: "Every player has a job on the ice. Who do you want to meet?", choices: [
      { label: 'Goalie', lines: [{ t: "The goalie guards the net with big pads and a big glove. It takes super quick reactions!", face: 'stars' }] },
      { label: 'Defense', lines: ["Two defenders help the goalie. They block shots and clear the puck away."] },
      { label: 'Wingers', lines: ["Wingers skate along the sides. They zoom up the ice and try to score."] },
      { label: 'Center', lines: [{ t: "The center plays in the middle and takes the face-offs. They help out everywhere!", do: 'shoot' }] } ] },
    { id: 'drill', label: 'Things to practice', pool: 'drills', again: 'Another drill' },
    { id: 'word', label: 'Hockey words', pool: 'words', again: 'Another word' },
    { id: 'skate', label: 'Learn to skate', lines: [
      "Start by marching in place in your skates. Little steps, like a penguin!",
      "Bend your knees and lean forward a tiny bit. If you lean back, you'll sit down fast!",
      "Falling is part of skating. Bend your knees, fall to the side, and pop back up.",
      { t: "Even the pros started out wobbling. Keep at it and you'll be gliding!", do: 'jump', face: 'stars' } ] },
    { id: 'safe', label: 'Play safe', lines: [
      "Always wear a helmet, pads and gloves. Mine stays on even when I nap!",
      "Keep your stick down low, and never swing it near other people.",
      { t: "Never walk or skate on a frozen pond unless a grown-up has checked that it's safe. Thin ice is very dangerous.", do: 'nod' },
      { t: "If you bump your head, stop and tell a grown-up right away. Then shake hands after the game!", face: 'stars' } ] }
  ],
  jokes: [
    ["Why did the hockey player bring a pencil?", "So he could draw a penalty!"],
    ["What's a hockey player's favorite tea?", "Penal-tea!"],
    ["Why are hockey rinks so cool?", "They're full of fans!"],
    ["What do you call a pig on the ice?", "A puck-er!"],
    ["Why was the skeleton so bad at hockey?", "He had no body to pass to!"],
    ["What do hockey players and magicians have in common?", "They both do hat tricks!"],
    ["How do snowmen get to the rink?", "By icicle!"]
  ],
  facts: [
    "Pucks get frozen before big games. Cold pucks slide better and bounce less!",
    "A hockey puck is made of hard rubber. It's three inches wide and one inch thick.",
    "The machine that smooths the ice was invented in 1949. Before that, it took people over an hour with shovels!",
    "Three goals by one player is called a hat trick. Fans throw their hats on the ice!",
    "Hockey players take short turns on the ice, often less than a minute, because they skate so hard.",
    "The lines on the ice are painted underneath it! The rink gets frozen in thin layers on top.",
    "In para ice hockey, players zoom around on sleds and use two short sticks. It's super fast!"
  ],
  drills: [
    { t: "Street hockey! Grab a stick and a ball, and shoot at a box on the driveway. Stay away from cars.", do: 'shoot' },
    "Put some cups in a line and steer a ball around them with a stick.",
    "Balance on one foot and count to 20. Great for skating!",
    "Sock hockey! Roll up a sock and use your hands to play on a smooth floor.",
    "Goalie game! Have a friend gently toss soft balls, and catch or block every one.",
    "Jump side to side over a line, ten times. Quick feet!",
    "Practice passing with a friend. Keep the ball flat on the ground."
  ],
  words: [
    "A face-off is how play starts. The referee drops the puck between two players.",
    "A hat trick is three goals by one player in a game.",
    "A slap shot is a big, loud, super fast shot.",
    "A power play is when the other team has fewer players because somebody's in the penalty box.",
    "The penalty box is where you sit when you break a rule. It's like a time-out!",
    "An assist is a pass that helps your teammate score.",
    "A breakaway is when it's just you and the goalie. So exciting!"
  ],
  quiz: [
    { q: "What do players try to shoot into the net?", a: ["A puck", "A duck", "A truck"], why: "That's where my name comes from!" },
    { q: "How many players does each team have on the ice?", a: ["6", "2", "40"], why: "Five skaters and a goalie." },
    { q: "Three goals by one player is called...", a: ["A hat trick", "A magic show", "A shoe swap"], why: "Fans throw their hats on the ice!" },
    { q: "Who guards the net?", a: ["The goalie", "The referee", "A penguin"], why: "With big pads and quick hands." },
    { q: "Why do they freeze the puck?", a: ["So it bounces less", "So it tastes better", "So it glows"], why: "Cold pucks slide smoothly." },
    { q: "Where do you go if you break a rule?", a: ["The penalty box", "The sandbox", "The mailbox"], why: "It's like a time-out." },
    { q: "How does play start?", a: ["With a face-off", "With a pillow fight", "With a song"], why: "The referee drops the puck." },
    { q: "How can you keep from falling when you skate?", a: ["Bend your knees", "Close your eyes", "Lean way back"], why: "Bent knees keep you steady." },
    { q: "Is it safe to walk on a frozen pond?", a: ["Only if a grown-up has checked it", "Yes, always", "Yes, if you run"], why: "Thin ice is very dangerous." }
  ],
  yay: ["Goal! That's right!", "You got it!", "He shoots, he scores!", "Yes! Top shelf!"],
  almost: ["Good try!", "So close!", "Off the post! Nice shot, though."],
  win: ["Perfect score! You win the cup!", "Great game, teammate!", "Every player falls down while they're learning, and you got right back up!"]
};
