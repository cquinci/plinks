// Everything Kapow can say. Extra moves: 'fly' and 'flex'. Extra face: 'fierce'.
ROBOTS['superhero'] = {
  name: 'Kapow', topic: 'being a hero', model: 'superhero-model.json', floor: 'roof',
  rig: { head: ['head', 'visor', 'trim'], body: ['body', 'joints', 'shoes', 'top', 'shorts', 'belt', 'star', 'cape'], arms: LOOK.rigs['superhero'] },
  hello: [{ t: "Kapow! That's my name, and helping is my game. Want to learn how to be a hero?", do: 'flex' }],
  back: ["What's our next mission?", "The city needs us! Pick another one.", "Hero work never stops! What's next?"],
  yum: ["Super snack! Power level going up!", "Kapow! Right in the tummy.", "Yum! Even heroes need to refuel."],
  topics: [
    { id: 'what', label: 'What makes a hero?', lines: [
      { t: "Some people think it's big muscles and a cape. Those are fun!", do: 'flex' },
      "But real heroes are people who help. You don't need powers for that.",
      "Being brave doesn't mean you're never scared. It means you do the right thing, even when you feel a little wobbly.",
      { t: "So if you've ever helped somebody, guess what? You're already a hero!", face: 'stars', do: 'jump' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'fly', label: 'Show me your moves', lines: [
      { t: "Up, up and around! Whoosh!", do: 'fly', face: 'fierce' },
      { t: "Now my hero pose. Feet apart, chest up, big smile. You try it!", do: 'flex' },
      { t: "Remember, only pretend heroes can fly. Keep your feet on the ground, and never jump from high places!", do: 'nod' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Animal powers', pool: 'facts', again: 'Another power' },
    { id: 'mission', label: 'Give me a mission', pool: 'missions', again: 'Another mission' },
    { id: 'real', label: 'Real-life heroes', ask: "There are heroes all around you! Who do you want to hear about?", choices: [
      { label: 'Firefighters', lines: [{ t: "Firefighters rush in to help when there's a fire. They teach people how to stay safe, too.", face: 'fierce' }] },
      { label: 'Doctors and nurses', lines: ["They help people feel better, day and night. And they know a whole lot about bandages!"] },
      { label: 'Teachers', lines: [{ t: "Teachers help you learn to read, count and dream big. That's a real superpower!", face: 'stars' }] },
      { label: 'You!', lines: [{ t: "Yes, you! Every time you're kind, share, or help somebody out, that's hero work.", do: 'jump', face: 'stars' }] } ] },
    { id: 'invent', label: 'Invent a hero', pool: 'invent', again: 'Another idea' },
    { id: 'brave', label: 'Feeling scared?', lines: [
      "Everybody feels scared sometimes. Heroes too! It's nothing to be embarrassed about.",
      "Try a hero breath. Breathe in slowly and count to four. Then breathe out and count to four.",
      { t: "Stand up tall like me. Shoulders back, chin up!", do: 'flex' },
      { t: "Then tell a grown-up you trust. Asking for help is one of the bravest things you can do.", do: 'nod' } ] },
    { id: 'safe', label: 'Safety squad', lines: [
      "Real heroes know when to get help. If something feels wrong or unsafe, find a grown-up you trust.",
      "If somebody's badly hurt or in danger, call for help. In the United States, the number is 911.",
      { t: "Learn your address and a grown-up's phone number by heart. That's hero homework!", do: 'nod' },
      { t: "Stay safe first, then get help. That's how the pros do it!", face: 'stars', do: 'flex' } ] }
  ],
  jokes: [
    ["What's a superhero's favorite part of a joke?", "The punch line!"],
    ["Where do superheroes shop?", "At the supermarket!"],
    ["Why did the hero flush the toilet?", "It was his duty!"],
    ["What do you get when you cross a snowman and a superhero?", "A cool cape!"],
    ["What's a hero's favorite drink?", "Fruit punch!"],
    ["Why did the hero bring a pencil?", "To draw his cape!"],
    ["How does a robot hero save the day?", "He backs it up first!"]
  ],
  facts: [
    { t: "Ants can carry things many times heavier than they are. Super strength!", do: 'flex' },
    "Geckos can walk up walls and across ceilings. Their toes have millions of teeny tiny hairs that stick!",
    "An axolotl can grow back a lost leg. That's a real healing power!",
    "The mantis shrimp has one of the fastest punches in the animal world. Kapow!",
    "An octopus can change color in the blink of an eye to hide. It's a master of disguise!",
    { t: "A peregrine falcon can dive at more than 200 miles an hour. It's the fastest animal there is!", do: 'fly' },
    "Bats find their way in the dark by making sounds and listening for the echo."
  ],
  missions: [
    "Mission: Kindness! Say something nice to three people today.",
    "Mission: Clean Sweep! Pick up five things that are out of place.",
    "Mission: Secret Helper! Do a chore without being asked. Shh!",
    "Mission: Thank You! Draw a picture for somebody who helps you.",
    "Mission: New Buddy! Invite somebody to play who looks left out.",
    "Mission: Water Patrol! Turn off the tap while you brush your teeth.",
    { t: "Mission: Super Smile! Make somebody in your family laugh today.", do: 'jump' }
  ],
  invent: [
    "Pick a power! Super hearing? Talking to animals? Making perfect pancakes?",
    "Every hero needs a name. Try mixing a color and an animal, like the Purple Penguin!",
    "Design a symbol for your chest. Mine's a star. What does yours say about you?",
    "Give your hero a silly weakness. Maybe ticklish feet!",
    "Who's your sidekick? It could be a pet, a robot or a very brave sandwich.",
    "Where's your secret base? A treehouse? Under the sea? Behind the couch?",
    "Make a comic! Fold some paper, draw boxes, and tell your hero's first adventure."
  ],
  quiz: [
    { q: "What makes somebody a real hero?", a: ["Helping others", "Having a cape", "Being the tallest"], why: "Anybody can help, so anybody can be a hero." },
    { q: "What should you do if you feel unsafe?", a: ["Tell a grown-up you trust", "Keep it a secret", "Hide it in a sock"], why: "Asking for help is brave." },
    { q: "Which animal can walk on the ceiling?", a: ["A gecko", "A cow", "A penguin"], why: "Tiny hairs on its toes help it stick." },
    { q: "Who helps put out fires?", a: ["Firefighters", "Magicians", "Pirates"], why: "They've got the gear and the training." },
    { q: "What does being brave mean?", a: ["Doing the right thing, even if you're scared", "Never feeling scared", "Yelling the loudest"], why: "Every hero feels scared sometimes." },
    { q: "Which animal can grow back a leg?", a: ["An axolotl", "A goat", "A parrot"], why: "It's a real-life healing power!" },
    { q: "Somebody's sitting alone at recess. What would a hero do?", a: ["Invite them to play", "Walk away", "Laugh"], why: "A little kindness is a big superpower." },
    { q: "What can help when you feel nervous?", a: ["A slow, deep breath", "Holding your breath", "Spinning very fast"], why: "Slow breaths help your body calm down." },
    { q: "Can real people fly like superheroes?", a: ["No, that's pretend", "Yes, with a cape", "Only on Tuesdays"], why: "Keep those hero feet on the ground!" }
  ],
  yay: ["Kapow! That's right!", "You got it, hero!", "Super answer!", "Yes! Mission complete!"],
  almost: ["Good try, hero!", "So close!", "Nice guess!"],
  win: ["Perfect score! You're a superhero!", "Super work, hero!", "Every hero has to train, and you just did!"]
};
