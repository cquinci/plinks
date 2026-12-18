// Everything Swish can say. Same layout as og.js. Extra moves: 'dribble' and 'spin'.
ROBOTS['basketball'] = {
  name: 'Swish',
  topic: 'basketball',
  model: 'basketball-model.json',
  floor: 'court',
  rig: { head: ['head', 'visor', 'headband'], body: ['body', 'joints', 'shoes', 'jersey', 'shorts', 'stripe', 'number'], arms: LOOK.rigs['basketball'] },
  hello: [{ t: "Hey, teammate! I'm Swish, the basketball Plink, and I love to talk hoops. What should we do first?", do: 'wave' }],
  back: ["What's the next play?", "Your ball! Pick another one.", "That was fun! What's next?"],

  yum: ["Swish! Right in my tummy!", "Nothing but yum!", "That snack's a slam dunk!"],
  topics: [
    { id: 'how', label: 'How do you play?', lines: [
      "Two teams try to put the ball through the other team's hoop. Each team has five players on the court.",
      { t: "You can't just run with the ball. You have to bounce it as you go. That's called dribbling!", do: 'dribble' },
      "Most baskets are worth 2 points. Shoot from behind the big curved line and it's worth 3!",
      { t: "When time runs out, the team with the most points wins. High fives for everybody!", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'dribble', label: 'Watch me dribble', lines: [
      { t: "Check this out! Bounce, bounce, bounce!", do: 'dribble', face: 'stars' },
      { t: "The trick is to push the ball with your fingertips. Don't slap it with your palm!", do: 'dribble' },
      { t: "Bend your knees, stay low, and keep your eyes up so you can see your teammates.", do: 'nod' },
      { t: "And now my favorite move. Watch it spin!", do: 'spin', face: 'wink' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'shoot', label: 'How do I shoot?', lines: [
      { t: "Let's use BEEF! Not the food. It's four letters that help you remember how to shoot.", face: 'wink' },
      "B is for balance. Stand with your feet apart and bend your knees.",
      "E is for eyes. Look right at the hoop.",
      "The next E is for elbow. Tuck it in under the ball.",
      { t: "F is for follow through. Finish with your hand up high, like you're reaching into a cookie jar!", do: 'jump', face: 'stars' } ] },
    { id: 'drill', label: 'Things to practice', pool: 'drills', again: 'Another drill' },
    { id: 'word', label: 'Hoops words', pool: 'words', again: 'Another word' },
    { id: 'who', label: 'Who does what?', ask: "There are five spots on a team. Which one do you want to hear about?", choices: [
      { label: 'Point guard', lines: [{ t: "The point guard is the team's leader on the court. They bring the ball up and help everyone find a good shot.", do: 'dribble' }] },
      { label: 'Shooting guard', lines: [{ t: "The shooting guard is often great at scoring from far away. Swish!", face: 'stars' }] },
      { label: 'Forwards', lines: ["There are two. The small forward does a bit of everything, and the power forward plays strong near the hoop."] },
      { label: 'Center', lines: [{ t: "The center plays closest to the hoop. They grab rebounds and block shots, so they're often the tallest.", do: 'jump' }] } ] },
    { id: 'team', label: 'Be a great teammate', lines: [
      "Pass the ball! When you share, the whole team gets better.",
      "Cheer for your friends, even when they miss. Everybody misses sometimes.",
      { t: "Warm up first, drink water, and tell a grown-up or coach if something hurts.", do: 'nod' },
      { t: "Win or lose, say \"good game\" to the other team. That's what champions do!", face: 'stars', do: 'jump' } ] }
  ],

  jokes: [
    ["Why do basketball players love cookies?", "Because they can dunk them!"],
    ["Why was the basketball court all wet?", "The players kept dribbling!"],
    ["Why couldn't the robot stop playing basketball?", "He was having a ball!"],
    ["What's a basketball's favorite kind of story?", "One with lots of bounce!"],
    ["Why did the chicken get sent off the court?", "Too many fowls!"],
    ["Why did the basketball player bring a suitcase?", "He was always traveling!"],
    ["What did the hoop say to the ball?", "Thanks for dropping in!"]
  ],
  facts: [
    "Basketball was invented in 1891 by a teacher named James Naismith. He wanted a fun game to play indoors in winter.",
    "The very first hoops were peach baskets! Somebody had to climb up to get the ball back.",
    "A regular hoop is 10 feet high. Lots of kids start with a lower one, and that's a great way to learn!",
    "Basketballs used to be brown. They were changed to orange so they'd be easier to see.",
    "When basketball was first invented, the rules didn't let you dribble. You could only pass!",
    "A hoop is almost wide enough for two basketballs side by side. So there's more room than you think!",
    "Wheelchair basketball is super fast, and it's been in the Paralympics since 1960."
  ],
  drills: [
    { t: "Dribble with one hand 20 times, then switch. Your other hand needs practice too!", do: 'dribble' },
    { t: "Try a red light, green light dribble. Move on green and dribble in place on red.", do: 'dribble' },
    "Stand close to the hoop and make five shots. Then take one step back and try again.",
    "Toss the ball against a wall outside and catch it with two hands. That's great passing practice!",
    "Play statues! Run, then jump to a stop on two feet without wobbling.",
    { t: "Wrap the ball around your waist, then your knees, then your ankles. How fast can you go?", do: 'spin' },
    "No ball? No problem! Roll up some socks and shoot them into a laundry basket."
  ],
  words: [
    "Swish! That's when the ball goes in without touching the rim. It's my favorite sound, and it's my name!",
    "A rebound is when you grab the ball after a missed shot.",
    "An assist is a pass that helps your teammate score. Great teammates love assists!",
    "A layup is a shot you take close to the hoop while you're moving.",
    "Traveling is when you take too many steps without dribbling. Oops! The other team gets the ball.",
    "A free throw is a shot nobody can block. Each one is worth 1 point.",
    "A bounce pass hits the floor once on its way to your teammate. Sneaky!"
  ],
  quiz: [
    { q: "What's it called when you bounce the ball as you move?", a: ["Dribbling", "Juggling", "Wiggling"], why: "Use your fingertips and keep your eyes up." },
    { q: "How many players does each team have on the court?", a: ["5", "2", "20"], why: "Five players from each team play at a time." },
    { q: "What were the first basketball hoops?", a: ["Peach baskets", "Hula hoops", "Buckets of sand"], why: "Somebody had to climb up to get the ball back!" },
    { q: "How many points is a shot from behind the big curved line?", a: ["3", "1", "10"], why: "That's why it's called a three-pointer." },
    { q: "What's a pass that helps a teammate score?", a: ["An assist", "A sneeze", "A layup"], why: "Sharing the ball helps the whole team." },
    { q: "How high is a regular hoop?", a: ["10 feet", "3 feet", "50 feet"], why: "Lower hoops are great for learning, though!" },
    { q: "What is it called when you catch a missed shot?", a: ["A rebound", "A pancake", "A free throw"], why: "Jump up and grab it with two hands!" },
    { q: "Where should you look when you shoot?", a: ["At the hoop", "At your shoes", "At the snacks"], why: "Eyes on the target!" },
    { q: "Which part of your hand is best for dribbling?", a: ["Your fingertips", "Your palm", "Your elbow"], why: "Fingertips give you more control." }
  ],
  yay: ["Swish! You got it!", "Nothing but net!", "Slam dunk!", "Yes! Great shot!"],
  almost: ["Good try!", "So close!", "Off the rim!"],
  win: ["Perfect score! You're an all-star!", "Awesome work, teammate!", "Every player gets better with practice, and you just practiced!"]
};
