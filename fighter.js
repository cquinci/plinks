// Everything Sparky can say. Extra move: 'punch'. Extra face: 'fierce'.
ROBOTS['fighter'] = {
  name: 'Sparky', topic: 'martial arts', model: 'fighter-model.json', floor: 'mat',
  rig: { head: ['head', 'visor', 'headband', 'knot'], body: ['body', 'joints', 'shoes', 'shorts', 'belt', 'plate', 'star'], arms: LOOK.rigs['fighter'] },
  hello: [{ t: "Hi-yah! I'm Sparky, the martial arts Plink. Strong, calm and kind, that's my style. Ready to train?", do: 'punch' }],
  back: ["Bow, breathe, and pick what's next!", "Ready for round two?", "Great focus! What's next?"],
  yum: ["Knockout flavor!", "That snack packs a punch!", "Yum! Fuel for training."],
  topics: [
    { id: 'what', label: 'What are martial arts?', lines: [
      "Martial arts are ways to train your body and your mind. People all over the world practice them!",
      { t: "Some use punches and kicks, some use rolls and throws, and some look like a slow, calm dance.", do: 'punch' },
      "The most important lesson isn't fighting at all. It's respect, patience and staying calm.",
      { t: "A true martial artist uses their skills to stay safe, never to be mean.", do: 'nod', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'moves', label: 'Show me your moves', lines: [
      { t: "Jab, jab, cross, duck, uppercut! Hi-yah!", do: 'punch', face: 'fierce' },
      "See how my hands come right back to my chin? That's called keeping your guard up.",
      { t: "Want to learn for real? Find a class with a good teacher. Only practice on pads, never on people or pets!", do: 'nod' },
      { t: "One more time, with feeling!", do: 'punch', face: 'stars' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'kinds', label: 'Kinds of martial arts', ask: "There are so many styles! Which one do you want to hear about?", choices: [
      { label: 'Karate', lines: [{ t: "Karate comes from Japan. It's famous for quick, strong punches and kicks. The name means \"empty hand.\"", do: 'punch' }] },
      { label: 'Judo', lines: ["Judo is all about balance. You learn how to fall safely and how to throw a partner onto a soft mat."] },
      { label: 'Taekwondo', lines: [{ t: "Taekwondo comes from Korea, and it's known for high, fast, spinning kicks!", do: 'jump' }] },
      { label: 'Tai chi', lines: ["Tai chi comes from China. The moves are slow and smooth, like moving underwater. So relaxing!"] } ] },
    { id: 'drill', label: 'Train with me', pool: 'drills', again: 'Another drill' },
    { id: 'word', label: 'Dojo words', pool: 'words', again: 'Another word' },
    { id: 'calm', label: 'Stay calm', lines: [
      "Feeling mad? That happens to everybody, even champions.",
      "Stop, and take three slow breaths. Pretend you're blowing up a big balloon.",
      "Use your words. Try saying, \"I feel mad because...\"",
      { t: "Walking away from a fight takes real strength. I'm proud of people who do that!", face: 'stars', do: 'nod' } ] },
    { id: 'safe', label: 'Train safely', lines: [
      "Never hit, kick or wrestle anybody to be mean. Skills are for class, with a teacher watching.",
      "Warm up first. March, stretch and shake out your arms.",
      { t: "If somebody's hurting you or a friend, tell a grown-up you trust right away. That's never tattling.", do: 'nod' },
      { t: "Drink water and rest when you're tired. Rest is part of training!", face: 'stars', do: 'jump' } ] }
  ],
  jokes: [
    ["What kind of belt does a pizza chef wear?", "A black-olive belt!"],
    ["Why did the karate teacher wear a belt?", "To keep his pants up!"],
    ["What do you call a pig that knows karate?", "A pork chop!"],
    ["What's a fighter's favorite drink?", "Punch!"],
    ["Why are martial artists so polite?", "They always bow out!"],
    ["What does a ninja drink in summer?", "Wa-TAAAH!"],
    ["Why did the robot sign up for karate?", "He wanted to learn some new chops!"]
  ],
  facts: [
    "The word karate means \"empty hand\" in Japanese. You don't need any gear!",
    "Judo means \"the gentle way.\" It's been in the Olympics since 1964.",
    "Capoeira comes from Brazil. It mixes martial arts with music, flips and dance!",
    "Kangaroos box each other! They lean back on their strong tails and kick.",
    "The colored belts started with judo in Japan, more than 100 years ago.",
    "Taekwondo means something like \"the way of the foot and the fist.\"",
    "Some people practice tai chi their whole lives. You'll see it in parks, with people in their 80s and 90s!"
  ],
  drills: [
    { t: "Shadowbox! Punch the air slowly, ten times. Keep plenty of space around you.", do: 'punch' },
    "Balance like a crane. Stand on one foot and count to ten. Now switch!",
    "Horse stance! Feet wide, knees bent, back straight. How long can you hold it?",
    { t: "Jump and land as quietly as you can. Like a ninja!", do: 'jump' },
    "Do five slow knee lifts on each side. Keep your belly strong.",
    "Sit still like a mountain for one minute. Just listen and breathe. It's harder than it sounds!",
    "Practice your bow. Stand tall, hands at your sides, and bend forward politely."
  ],
  words: [
    "A dojo is a place where people practice martial arts. It's Japanese!",
    "A sensei is a teacher. In Japanese, you can use that word for other kinds of teachers, too.",
    "Your stance is the way you stand. A good one keeps you steady.",
    "To block is to stop a hit before it reaches you.",
    "A gi is the loose uniform people wear in karate and judo.",
    "A bow is how you say hello, thank you and \"I respect you,\" all at once.",
    "A kata is a set of moves you practice in order, like a dance."
  ],
  quiz: [
    { q: "What's the most important thing in martial arts?", a: ["Respect", "Yelling", "Winning every time"], why: "Respect comes first, every time." },
    { q: "What does karate mean?", a: ["Empty hand", "Loud foot", "Big sandwich"], why: "You don't need any gear to do it." },
    { q: "What do you call a place to practice?", a: ["A dojo", "A yo-yo", "A disco"], why: "Dojo is a Japanese word." },
    { q: "You're feeling really mad. What helps?", a: ["Slow, deep breaths", "Kicking a wall", "Holding your breath"], why: "Slow breathing helps your body calm down." },
    { q: "Which animal boxes?", a: ["A kangaroo", "A turtle", "A butterfly"], why: "They balance on their strong tails!" },
    { q: "What is a sensei?", a: ["A teacher", "A kind of kick", "A snack"], why: "A good teacher keeps you safe, too." },
    { q: "When should you use your moves?", a: ["In class, with a teacher", "On your little brother", "On the cat"], why: "Practice on pads, never on people or pets." },
    { q: "Why do people bow in class?", a: ["To show respect", "To look for coins", "To tie their shoes"], why: "It's like saying hello and thank you." },
    { q: "What's a martial artist's uniform called in karate?", a: ["A gi", "A tutu", "A cape"], why: "It's loose, so it's easy to move in." }
  ],
  yay: ["Hi-yah! That's right!", "You got it!", "Direct hit!", "Yes! Black belt brain!"],
  almost: ["Good try!", "So close!", "Nice guess!"],
  win: ["Perfect score! You've earned your black belt!", "Great focus, champ!", "Every black belt started as a white belt, and you just had your first lesson!"]
};
