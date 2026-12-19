// Everything Bunt can say. Extra move: 'bat'.
ROBOTS['baseball'] = {
  name: 'Bunt', topic: 'baseball', model: 'baseball-model.json', floor: 'diamond', tall: 4,
  rig: { head: ['head', 'visor', 'cap', 'brim', 'capp'], body: ['body', 'joints', 'shoes', 'jersey', 'pins', 'pants', 'belt', 'socks', 'number'], arms: LOOK.rigs['baseball'] },
  hello: [{ t: "Batter up! I'm Bunt, the baseball Plink. Grab your cap and let's play ball!", do: 'bat' }],
  back: ["New inning! What do you pick?", "You're up to bat! Choose another one.", "Great play! What's next?"],
  yum: ["Yum! Better than ballpark peanuts!", "That one was a home run!", "Right in the strike zone!"],
  topics: [
    { id: 'how', label: 'How do you play?', lines: [
      "Two teams take turns batting and fielding. When you bat, you try to hit the ball and run around four bases.",
      "First base, second base, third base, home! If you make it all the way around, your team gets a run.",
      { t: "The pitcher throws, and the batter swings. Like this!", do: 'bat' },
      "Three strikes and you're out. Three outs and the teams trade places.",
      { t: "A big league game has nine innings. Whoever has the most runs at the end wins!", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'swing', label: 'Swing for the fences!', lines: [
      { t: "Here comes the pitch... crack!", do: 'bat', face: 'stars' },
      "The trick is to keep your eye on the ball, all the way from the pitcher's hand to your bat.",
      { t: "Bend your knees, hold the bat with both hands, and swing level. I only use one hand because I'm a robot!", face: 'wink' },
      { t: "One more. It's going, going... gone!", do: 'bat' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'who', label: 'Who does what?', ask: "Nine players are out on the field at once. Who do you want to meet?", choices: [
      { label: 'Pitcher', lines: [{ t: "The pitcher stands on a little hill called the mound and throws to the batter. Fast ones, slow ones, and ones that curve!", face: 'stars' }] },
      { label: 'Catcher', lines: ["The catcher squats behind home plate with a mask and a big padded mitt, and tells the pitcher what to throw with secret signs."] },
      { label: 'Infielders', lines: ["They guard the bases and grab balls that roll along the ground. The shortstop stands between second and third."] },
      { label: 'Outfielders', lines: [{ t: "They play way out on the grass and catch the high fly balls. You need fast feet for that!", do: 'jump' }] } ] },
    { id: 'drill', label: 'Things to practice', pool: 'drills', again: 'Another drill' },
    { id: 'word', label: 'Baseball words', pool: 'words', again: 'Another word' },
    { id: 'name', label: 'Why are you called Bunt?', lines: [
      "A bunt is a sneaky little hit. You hold the bat still and let the ball bump into it.",
      "The ball only rolls a few feet, and everyone has to scramble to pick it up while you run!",
      { t: "I'm small, just like a bunt. But small things can surprise you!", do: 'bat', face: 'wink' } ] },
    { id: 'safe', label: 'Play safe', lines: [
      "Wear a batting helmet when you're up to bat or running the bases. My cap is just for looking good!",
      "Before you swing, look all around. Make sure nobody is close enough to get hit.",
      { t: "Never throw the bat. Set it down, then run!", do: 'nod' },
      { t: "Drink water, rest your arm, and tell a grown-up if anything hurts. Then high fives for both teams!", face: 'stars' } ] }
  ],
  jokes: [
    ["Why did the baseball player bring a rope?", "To tie the game!"],
    ["What animal is best at baseball?", "A bat!"],
    ["Why is a baseball stadium so cool?", "It's full of fans!"],
    ["Why did the cake join the baseball team?", "It had a great batter!"],
    ["How is a baseball team like a pancake?", "They both need a good batter!"],
    ["Which baseball player holds the lemonade?", "The pitcher!"],
    ["Why couldn't the robot get home?", "He was stuck on first base!"]
  ],
  facts: [
    "There are 108 red double stitches on a big league baseball. They help the pitcher make it curve!",
    "The bases are 90 feet apart on a big league field. That's about as long as two school buses!",
    "A fast pitch gets to the batter in less than half a second. Blink and you'll miss it!",
    "The middle of a baseball is a little ball of cork and rubber, wrapped in lots and lots of yarn.",
    "Home plate isn't a square. It has five sides and looks like a little house!",
    "Hitting a home run with runners on every base is called a grand slam. It scores four runs!",
    "Jackie Robinson was so brave and so good that every big league team retired his number, 42."
  ],
  drills: [
    "Play catch with a friend. Take one step back each time you both catch it!",
    "Roll a ball against a wall and scoop it up with two hands.",
    { t: "Practice your swing with nothing in your hands. Step, turn, and swing!", do: 'bat' },
    "Put an empty cup on a box and see if you can knock it over with a soft ball.",
    "Throw a soft ball up high and catch it. Can you clap once before you catch it? Twice?",
    "Put down four pillows as bases and run all the way around. Time yourself!",
    "Hit a soft ball off a tee, or off the top of a cardboard tube."
  ],
  words: [
    "A home run is when you hit the ball over the fence and get to run around all the bases.",
    "A strike is when you swing and miss, or when a good pitch goes by and you don't swing.",
    "A ball is also a pitch that misses the strike zone. Get four of them and you walk to first base!",
    "Stealing a base means running to the next base before the ball gets hit. It's the only good kind of stealing!",
    "A double play is when the fielders get two outs on one play.",
    "The dugout is the bench area where the team sits and cheers.",
    "The seventh inning stretch is when everybody in the crowd stands up and stretches."
  ],
  quiz: [
    { q: "How many strikes until you're out?", a: ["3", "1", "20"], why: "One, two, three strikes, you're out!" },
    { q: "What do you get for running all the way around the bases?", a: ["A run", "A goal", "A sandwich"], why: "Every trip around the bases scores one run." },
    { q: "Who throws the ball to the batter?", a: ["The pitcher", "The catcher", "The goalie"], why: "The pitcher throws from the mound." },
    { q: "What shape is home plate?", a: ["A little house with 5 sides", "A circle", "A star"], why: "Its point faces the catcher." },
    { q: "What's a grand slam?", a: ["A home run with the bases loaded", "A loud door", "A giant pancake"], why: "It scores four runs at once!" },
    { q: "How many innings are in a big league game?", a: ["9", "2", "50"], why: "Unless it's tied. Then they keep playing!" },
    { q: "What should you do with the bat after you hit the ball?", a: ["Set it down and run", "Throw it", "Take it with you"], why: "Throwing a bat could hurt someone." },
    { q: "What's a bunt?", a: ["A tiny, soft hit", "A huge home run", "A kind of hat"], why: "Small and sneaky, just like me!" },
    { q: "Where should you look when you swing?", a: ["At the ball", "At your shoes", "At the clouds"], why: "Keep your eye on the ball!" }
  ],
  yay: ["Home run! That's right!", "You got it!", "Safe at home!", "Yes! Out of the park!"],
  almost: ["Good try!", "So close!", "Foul ball! Nice swing, though."],
  win: ["Perfect score! That's a grand slam!", "Great game, slugger!", "Even the best hitters miss more than they hit, and you kept swinging!"]
};
