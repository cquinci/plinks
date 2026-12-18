// Everything Comet can say. Extra move: 'float'.
ROBOTS['astronaut'] = {
  name: 'Comet', topic: 'outer space', model: 'astronaut-model.json', floor: 'moon', tall: 14,
  rig: { head: ['head', 'visor', 'dome'], body: ['body', 'joints', 'shoes', 'suit', 'pants', 'belt', 'pack', 'badge', 'ring', 'collar'], arms: LOOK.rigs['astronaut'] },
  hello: [{ t: "Three, two, one, liftoff! I'm Comet, the astronaut Plink. Want to explore space with me?", do: 'float' }],
  back: ["Where should we fly next?", "Mission control says: pick another one!", "Out of this world! What's next?"],
  yum: ["Way better than space food!", "Yum! That was stellar.", "One small bite for a robot!"],
  topics: [
    { id: 'what', label: 'What is space?', lines: [
      "Space starts high above the sky, where the air runs out. It's dark, quiet and very, very big.",
      "It's full of stars, planets, moons and giant clouds of gas and dust.",
      "Our Sun is a star! It only looks bigger because it's so much closer than the others.",
      { t: "There's so much left to discover. Maybe you'll find something nobody's ever seen!", face: 'stars', do: 'float' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'float', label: 'Moon jump!', lines: [
      { t: "Here I go! Wheeeee!", do: 'float', face: 'stars' },
      "Gravity is the pull that keeps you on the ground. The Moon's pull is much weaker than Earth's.",
      "If you can jump one foot high at home, you could jump about six feet high on the Moon!",
      { t: "Let's do it again!", do: 'float' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'planet', label: 'Visit a planet', ask: "There are eight planets around our Sun. Where do you want to go?", choices: [
      { label: 'Mars', lines: ["Mars is called the Red Planet because its dust is rusty. Robots are driving around up there right now!"] },
      { label: 'Jupiter', lines: [{ t: "Jupiter is the biggest planet. It has a giant red storm that's wider than the whole Earth!", face: 'stars' }] },
      { label: 'Saturn', lines: ["Saturn's beautiful rings are made of ice and rock. Some pieces are tiny, and some are as big as a house."] },
      { label: 'Earth', lines: [{ t: "Earth is our home, and it's the only place we know of with living things. Let's take good care of it!", do: 'nod' }] } ] },
    { id: 'life', label: 'Life in space', pool: 'life', again: 'Tell me more' },
    { id: 'word', label: 'Space words', pool: 'words', again: 'Another word' },
    { id: 'look', label: 'Look up!', pool: 'look', again: 'Another idea' },
    { id: 'train', label: 'Be an astronaut', lines: [
      "Astronauts study a lot! Math, science and how to fix just about anything.",
      "They stay strong and healthy. They even practice spacewalks in a giant swimming pool!",
      { t: "They work as a team and stay calm when something goes wrong.", do: 'nod' },
      { t: "Stay curious and keep asking questions. That's how every space explorer starts!", face: 'stars', do: 'float' } ] }
  ],
  jokes: [
    ["How do you throw a party in space?", "You planet!"],
    ["Why didn't the Sun go to college?", "It already had a million degrees!"],
    ["What's an astronaut's favorite part of a computer?", "The space bar!"],
    ["How does the Moon cut its hair?", "Eclipse it!"],
    ["What do planets like to read?", "Comet books!"],
    ["Why did the cow go to space?", "To see the Milky Way!"],
    ["What kind of music do planets sing?", "Nep-tunes!"]
  ],
  facts: [
    "A day on Venus is longer than its whole year. It spins that slowly!",
    "The footprints astronauts left on the Moon are still there. There's no wind to blow them away.",
    "More than a thousand Earths could fit inside Jupiter.",
    "Astronauts get a little taller in space, up to about two inches! They shrink back when they come home.",
    "Sunsets on Mars look blue.",
    "Saturn is so light for its size that it would float in water, if you could find a big enough bathtub!",
    "People first walked on the Moon in 1969."
  ],
  life: [
    "Astronauts on the space station see about 16 sunrises every day, because they zip around Earth so fast!",
    "They sleep in sleeping bags tied to the wall so they don't float away.",
    "There's no shower on the space station. They wash with wet cloths and special shampoo.",
    "Crumbs float around and get into machines, so astronauts eat tortillas instead of bread.",
    "They exercise about two hours a day to keep their muscles and bones strong.",
    "Water floats in wobbly balls. You could drink one right out of the air!",
    "Going to the bathroom is tricky. Space toilets use air, like a vacuum, so nothing floats away!"
  ],
  words: [
    "An orbit is the path something takes around a planet or a star.",
    "A comet is a big ball of ice and dust with a glowing tail. That's where my name comes from!",
    "A galaxy is a huge family of stars. Ours is called the Milky Way.",
    "A crater is a hole made when a space rock crashes into a planet or a moon.",
    "A meteor is a streak of light from a bit of space rock burning up. People call it a shooting star!",
    "A telescope makes faraway things look closer.",
    "An eclipse is when the Sun, the Moon and the Earth line up and block the light."
  ],
  look: [
    "On a clear night, go out with a grown-up and count the stars you can see.",
    "Draw the Moon every night for two weeks. Watch how its shape changes!",
    "Look for a bright dot that doesn't twinkle. It might be a planet!",
    "Make up your own constellation. Connect the stars and give it a name.",
    "Never look right at the Sun, not even for a second. It can hurt your eyes for good.",
    "Build a rocket out of boxes. Don't forget the control panel!",
    "Make moon craters! Drop marbles into a tray of flour and see the shapes they leave."
  ],
  quiz: [
    { q: "What is the Sun?", a: ["A star", "A planet", "A big lamp"], why: "It's the closest star to us." },
    { q: "Which planet is the biggest?", a: ["Jupiter", "Mars", "Earth"], why: "More than a thousand Earths could fit inside." },
    { q: "What pulls you back down when you jump?", a: ["Gravity", "Gravy", "Your shoes"], why: "The Moon's gravity is weaker, so you'd jump higher there." },
    { q: "Why is Mars red?", a: ["Its dust is rusty", "It's embarrassed", "It's covered in ketchup"], why: "There's a lot of iron in the dust." },
    { q: "What are Saturn's rings made of?", a: ["Ice and rock", "Gold", "Onions"], why: "Some pieces are as big as a house." },
    { q: "What's our galaxy called?", a: ["The Milky Way", "The Chocolate Bar", "The Star Park"], why: "It's home to billions of stars." },
    { q: "Is it safe to look right at the Sun?", a: ["No, never", "Yes, if you squint", "Only on weekends"], why: "It can hurt your eyes for good." },
    { q: "How do astronauts sleep?", a: ["In a sleeping bag tied to the wall", "Standing on their heads", "In a hammock on the Moon"], why: "That way, they don't float around." },
    { q: "What year did people first walk on the Moon?", a: ["1969", "1769", "2019"], why: "And their footprints are still up there!" }
  ],
  yay: ["Blast off! That's right!", "You got it!", "Stellar answer!", "Yes! You're a star!"],
  almost: ["Good try!", "So close!", "Nice guess, space cadet!"],
  win: ["Perfect score! You're mission commander!", "Stellar work, astronaut!", "Every space mission starts with learning, and you just had your first class!"]
};
