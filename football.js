// Everything Blitz can say. Extra move: 'throw'. Extra face: 'fierce'.
ROBOTS['football'] = {
  name: 'Blitz', topic: 'football', model: 'football-model.json', floor: 'field',
  rig: { head: ['head', 'visor', 'helmet', 'hstripe', 'mask'], body: ['body', 'joints', 'shoes', 'jersey', 'pants', 'number'], arms: LOOK.rigs['football'] },
  hello: [{ t: "Blue 12, blue 12, hut, hut, hike! I'm Blitz, the football Plink. Ready to huddle up?", do: 'wave' }],
  back: ["What's the next play, coach?", "Huddle up! Pick another one.", "First down! What's next?"],
  yum: ["That snack is a touchdown!", "Yum! Halftime is my favorite.", "Crunch! That's what I call a good tackle."],
  topics: [
    { id: 'how', label: 'How do you play?', lines: [
      "Two teams try to move the ball into the other team's end zone. Each team has 11 players on the field.",
      "You get four tries to move the ball 10 yards. Those tries are called downs. Make it, and you get four more!",
      { t: "You can run with the ball, or throw it to a teammate. Like this!", do: 'throw' },
      { t: "Get into the end zone and it's a touchdown! That's 6 points and one very silly dance.", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'throw', label: 'Throw me a pass', lines: [
      { t: "Go long! Here it comes!", do: 'throw', face: 'fierce' },
      "See how it spins? That's called a spiral. Spinning helps the ball fly straight.",
      { t: "Put your fingers on the laces, step forward, and let it roll off your fingertips.", do: 'throw' },
      { t: "Want to catch one? Make a diamond shape with your hands and watch the ball all the way in.", do: 'nod' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'score', label: 'How do you score?', pool: 'scores', again: 'Another way' },
    { id: 'who', label: 'Who does what?', ask: "Every player has a special job. Who do you want to hear about?", choices: [
      { label: 'Quarterback', lines: [{ t: "That's the leader of the offense. They call the play and throw the passes.", do: 'throw' }] },
      { label: 'Wide receiver', lines: ["Receivers run fast and catch passes. They need quick feet and soft hands!"] },
      { label: 'Linemen', lines: [{ t: "They line up at the front and protect their teammates. They're big, strong and super important.", face: 'fierce' }] },
      { label: 'Kicker', lines: [{ t: "The kicker boots the ball through the tall yellow posts. One kick can win the whole game!", do: 'jump' }] } ] },
    { id: 'drill', label: 'Things to practice', pool: 'drills', again: 'Another drill' },
    { id: 'word', label: 'Football words', pool: 'words', again: 'Another word' },
    { id: 'safe', label: 'Play safe', lines: [
      "Flag football is a great way to start. You pull a flag instead of tackling, so there are fewer bumps.",
      "Playing tackle? Only do it with a coach, a helmet and all the right gear.",
      { t: "If you bump your head, stop playing and tell a grown-up right away. That's a rule for everybody.", do: 'nod' },
      { t: "Drink water, take breaks, and help other players up. That's what strong looks like!", face: 'stars', do: 'jump' } ] }
  ],
  jokes: [
    ["Why did the football coach go to the bank?", "To get his quarter back!"],
    ["What do you call a robot who loves the end zone?", "A touchdown-load!"],
    ["Why was the stadium so cool?", "It was full of fans!"],
    ["What's a football player's favorite day of the week?", "Tackle Tuesday!"],
    ["Why did the football quit?", "It was tired of being kicked around!"],
    ["What do football players drink from?", "The Super Bowl!"],
    ["Why did the chicken join the team?", "It was great at fowl plays!"]
  ],
  facts: [
    "A football field is 100 yards long, plus a 10-yard end zone at each side.",
    "The team huddle was made famous by players at a school for deaf students in the 1890s. They made a circle so the other team couldn't see their signs!",
    "People call a football a pigskin, but today's pro footballs are made of cow leather.",
    "The first Super Bowl was played in 1967.",
    "A football's pointy shape helps it zip through the air when it spins.",
    "The yellow line you see on TV isn't really on the grass. A computer draws it!",
    "Referees throw a yellow flag when somebody breaks a rule."
  ],
  scores: [
    { t: "A touchdown is worth 6 points. Carry or catch the ball in the end zone!", do: 'jump' },
    "A field goal is worth 3 points. Kick the ball through the tall posts!",
    "After a touchdown, you can kick for 1 extra point.",
    { t: "Feeling brave? After a touchdown, you can try to get into the end zone again for 2 points.", face: 'fierce' },
    "A safety is worth 2 points. It happens when you stop the other team inside their own end zone."
  ],
  drills: [
    { t: "Play catch with a friend. Take one step back after every good catch!", do: 'throw' },
    "Set up some shoes in a line and zigzag through them as fast as you can.",
    "Hang up a hoop or a towel and try to throw a soft ball at it.",
    "Run in place with super quick feet for 10 seconds. Go, go, go!",
    "Make up your own play! Draw it on paper with X's and O's.",
    { t: "Invent a touchdown dance. Mine has a lot of jumping!", do: 'jump' }
  ],
  words: [
    "A huddle is when the team gets in a circle to plan the next play.",
    "A spiral is a pass that spins smoothly, like a drill.",
    "A fumble is when somebody drops the ball. Uh-oh! Anyone can grab it.",
    "An interception is when the other team catches your pass.",
    "A blitz is when extra defenders rush at the quarterback. It's fast and surprising, like me!",
    "Hut! is the word a quarterback yells to start the play.",
    "A down is one try at moving the ball. You get four."
  ],
  quiz: [
    { q: "How many points is a touchdown?", a: ["6", "1", "100"], why: "Then you can try for an extra point." },
    { q: "What's a pass that spins smoothly called?", a: ["A spiral", "A pretzel", "A wobbler"], why: "Spinning helps it fly straight." },
    { q: "Who throws most of the passes?", a: ["The quarterback", "The referee", "The mascot"], why: "The quarterback leads the offense." },
    { q: "Where do you go to score a touchdown?", a: ["The end zone", "The snack bar", "The parking lot"], why: "There's one at each end of the field." },
    { q: "How long is the field between the end zones?", a: ["100 yards", "10 yards", "5 miles"], why: "That's a lot of running!" },
    { q: "What's a team circle for making plans called?", a: ["A huddle", "A cuddle", "A puddle"], why: "Everybody leans in to hear the play." },
    { q: "What's it called when somebody drops the ball?", a: ["A fumble", "A giggle", "A field goal"], why: "Hold it tight with both hands!" },
    { q: "How many tries do you get to go 10 yards?", a: ["4", "1", "50"], why: "Each try is called a down." },
    { q: "What do you pull in flag football?", a: ["A flag", "A tooth", "A wagon"], why: "Pulling a flag counts as a tackle." }
  ],
  yay: ["Touchdown! That's right!", "You got it!", "It's good!", "Yes! What a play!"],
  almost: ["Good try!", "So close!", "Incomplete, but nice throw!"],
  win: ["Perfect score! You're the MVP!", "Awesome game, teammate!", "Every champion starts with practice, and you just practiced!"]
};
