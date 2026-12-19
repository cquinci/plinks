// Everything Nutmeg can say. Extra moves: 'kick' and 'juggle'.
ROBOTS['soccer'] = {
  name: 'Nutmeg', topic: 'soccer', model: 'soccer-model.json', floor: 'pitch', tall: 9,
  rig: { head: ['head', 'visor', 'headband', 'tail', 'tie'], body: ['body', 'joints', 'shoes', 'socks', 'jersey', 'collar', 'shorts', 'trim', 'number'], arms: LOOK.rigs['soccer'] },
  hello: [{ t: "Goooal! I'm Nutmeg, the soccer Plink. Lace up your cleats and let's play!", do: 'kick' }],
  back: ["Kickoff! What do you pick?", "Pass it back to me with another one!", "Nice teamwork! What's next?"],
  yum: ["Yum! Better than halftime oranges!", "Right into the net!", "What a tasty assist!"],
  topics: [
    { id: 'how', label: 'How do you play?', lines: [
      "Two teams try to get the ball into the other team's goal. Every goal is worth 1 point.",
      "You can use your feet, your knees, your chest and your head. But no hands!",
      { t: "Only the goalkeeper can grab the ball. Everybody else has to kick it. Like this!", do: 'kick' },
      { t: "Pass, run, and help your friends. Whoever has the most goals at the end wins!", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'kick', label: 'Take a shot!', lines: [
      { t: "Step up... and kick!", do: 'kick', face: 'stars' },
      "To pass, use the inside of your foot. It's nice and flat, so the ball goes where you want.",
      "To shoot hard, point your toes down and hit the ball with your laces.",
      { t: "One more. Top corner!", do: 'kick' } ] },
    { id: 'juggle', label: 'Show me a trick', lines: [
      { t: "Watch this! One, two, three, four!", do: 'juggle', face: 'stars' },
      "That's called juggling. You keep the ball in the air without using your hands.",
      { t: "I can bounce it on my head because mine is hard plastic. Use your feet and knees instead!", face: 'wink' },
      "Start with a balloon. It floats down slowly, so you get lots of time." ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'who', label: 'Who does what?', ask: "A full team has 11 players on the field. Who do you want to meet?", choices: [
      { label: 'Goalkeeper', lines: [{ t: "The goalkeeper guards the net and can use their hands near the goal. They dive, jump and make amazing saves!", face: 'stars' }] },
      { label: 'Defenders', lines: ["Defenders stay near their own goal and stop the other team from shooting."] },
      { label: 'Midfielders', lines: ["Midfielders run and run! They connect the defense and the attack with lots of passes."] },
      { label: 'Forwards', lines: [{ t: "Forwards play up front and try to score. Shoot!", do: 'kick' }] } ] },
    { id: 'drill', label: 'Things to practice', pool: 'drills', again: 'Another drill' },
    { id: 'word', label: 'Soccer words', pool: 'words', again: 'Another word' },
    { id: 'name', label: 'Why are you called Nutmeg?', lines: [
      "A nutmeg is a soccer trick! You roll the ball right between another player's feet.",
      "Then you run around them and get the ball on the other side. Zoom!",
      { t: "It's also a spice that goes in cookies. I like both!", face: 'wink', do: 'jump' } ] },
    { id: 'safe', label: 'Play safe', lines: [
      "Always wear shin guards under your socks. Shins do not like surprise kicks!",
      "Kick the ball, not people. If somebody falls, stop and help them up.",
      { t: "Never climb or hang on a goal. It can tip over, and that's really dangerous.", do: 'nod' },
      { t: "Drink water, take breaks, and tell a grown-up if you bump your head. Then shake hands after the game!", face: 'stars' } ] }
  ],
  jokes: [
    ["Why did the soccer ball quit the team?", "It was tired of being kicked around!"],
    ["Why was Cinderella so bad at soccer?", "She kept running away from the ball!"],
    ["What lights up a soccer stadium?", "A soccer match!"],
    ["Why do soccer players do so well in school?", "They know how to use their heads!"],
    ["What's a ghost's favorite position?", "Ghoul-keeper!"],
    ["Why can't dogs play soccer?", "They keep getting called for barking at the referee!"],
    ["What tea do soccer players drink?", "Penal-tea!"]
  ],
  facts: [
    "Most of the world calls soccer football. It's the most popular sport on Earth!",
    "The classic black and white ball has 32 pieces. 20 have six sides and 12 have five sides.",
    "A soccer player can run about 7 miles in one game. That's like running around a track 28 times!",
    "The women's World Cup started in 1991, and the men's started in 1930.",
    "Scoring three goals in one game is called a hat trick. Hockey players say it too!",
    "Astronauts have kicked a soccer ball around on the International Space Station!",
    "In blind soccer, the ball has a rattle inside so the players can hear where it goes."
  ],
  drills: [
    "Dribble the ball around some cups. Use tiny taps and keep it close!",
    { t: "Put two shoes down as a goal and shoot from five steps away. How many can you make out of ten?", do: 'kick' },
    "Pass against a wall. Try your right foot, then your left foot.",
    "Put the bottom of your foot on the ball, then switch feet. Tap, tap, tap, like a dance!",
    { t: "Try juggling a balloon with your feet and knees. Don't let it touch the ground!", do: 'juggle' },
    "Roll the ball and freeze it with your foot when a friend yells stop.",
    "Play with your other foot for five minutes. It feels silly, but it makes you much better!"
  ],
  words: [
    "Dribbling means moving the ball with little taps of your feet.",
    "A throw-in is when the ball goes out on the side and you throw it back in with two hands.",
    "A corner kick happens when the other team knocks the ball over their own end line.",
    "A penalty kick is a free shot with only the goalkeeper in the way.",
    "A red card means a player broke a big rule and has to leave the game.",
    "A header is hitting the ball with your head. Lots of kids' leagues save that for when you're older.",
    "A clean sheet is when a team doesn't let in any goals."
  ],
  quiz: [
    { q: "Who is allowed to use their hands?", a: ["The goalkeeper", "Everybody", "The fans"], why: "Goalkeepers can use their hands near their own goal." },
    { q: "How many players does a full team have on the field?", a: ["11", "3", "100"], why: "Ten field players and one goalkeeper." },
    { q: "Moving the ball with little taps is called...", a: ["Dribbling", "Wiggling", "Scribbling"], why: "Little taps keep the ball close." },
    { q: "What part of your foot is best for passing?", a: ["The inside", "The very tip of your toe", "The heel"], why: "It's flat, so the ball goes straight." },
    { q: "What's a nutmeg in soccer?", a: ["Rolling the ball between someone's feet", "A halftime snack", "A kind of shoe"], why: "And it's my name!" },
    { q: "What protects your shins?", a: ["Shin guards", "Mittens", "Sunglasses"], why: "Wear them under your socks." },
    { q: "What do most countries call soccer?", a: ["Football", "Kickball", "Netball"], why: "Because you play it with your feet!" },
    { q: "Should you climb on a goal?", a: ["No, never", "Yes, always", "Only on Tuesdays"], why: "Goals can tip over, and that's very dangerous." },
    { q: "Three goals by one player is called...", a: ["A hat trick", "A sock trick", "A magic trick"], why: "Hooray for hat tricks!" }
  ],
  yay: ["Goooal! That's right!", "You got it!", "Top corner!", "Yes! What a shot!"],
  almost: ["Good try!", "So close!", "Off the post! Great kick, though."],
  win: ["Perfect score! You win the cup!", "Great game, teammate!", "Every player misses sometimes, and you kept on kicking!"]
};
