// Everything Fill can say. Each robot gets a file like this one.
// A line is a string, or {t: text, face: 'happy' | 'wink' | 'stars', do: 'wave' | 'print' | 'explode' | 'build' | 'nod' | 'jump'}
ROBOTS['original'] = {
  name: 'Fill',
  topic: '3D printing',
  model: 'og-model.json',
  floor: 'printbed',
  // which parts move together, and where each one goes when he comes apart (mm)
  rig: {
    head: ['head', 'chin', 'ear_R', 'ear_L'],
    armR: ['upper_arm_R', 'forearm_R'],
    armL: ['upper_arm_L', 'forearm_L'],
    body: ['torso', 'legs', 'buckle', 'vest', 'boot_R', 'boot_L', 'buckle_pad', 'neck']
  },
  apart: {
    head: [0, 34, 0], chin: [0, 20, 0], ear_R: [14, 34, 0], ear_L: [-14, 34, 0], neck: [0, 14, 0], vest: [0, 9, -16], torso: [0, 4, 0],
    buckle: [0, 4, 12], buckle_pad: [0, 4, 20], legs: [0, -1, 0], upper_arm_R: [9, 6, 0], upper_arm_L: [-9, 6, 0], forearm_R: [15, -1, 0],
    forearm_L: [-15, -1, 0], boot_R: [6, 0, 16], boot_L: [-6, 0, 16], shell: [0, 34, 24], base: [0, 34, 14], eyes: [0, 34, 14], mouth: [0, 34, 14]
  },
  hello: [{ t: "Hi, I'm Fill, the very first Plink! Fill is short for filament, the plastic I'm printed from. What should we do first?", do: 'wave' }],
  back: ["What do you want to do next?", "I've got plenty more. Pick another one!", "That was fun! What's next?"],

  yum: ["Yum! Recycling never tasted so good.", "Mmm! That's the good stuff.", "Crunch! I love leftovers."],
  topics: [
    { id: 'how', label: 'How does it work?', lines: [
      "A 3D printer melts plastic and draws with it. It's a bit like a tiny hot glue gun that a computer steers!",
      { t: "First it draws one flat layer. Then it moves up a tiny bit and draws the next layer on top. Watch!", do: 'print' },
      "My layers are 0.12 millimeters thick. That's only a little thicker than a sheet of paper!",
      { t: "Stack up hundreds of layers and you get a robot. Ta-da!", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'apart', label: 'Take me apart', lines: [
      { t: "Pop! I'm made of 18 main parts. Spin me around and see if you can find my boots.", do: 'explode', face: 'stars' },
      "My parts push together with little pegs and pins, so I don't need any glue.",
      "Each color gets printed on its own. That way the printer doesn't waste plastic switching colors.",
      "Here's a secret: there's a chip sealed inside my head! The printer pauses, a grown-up drops the chip in, and then the printer closes me up.",
      { t: "Okay, back together. Much better!", do: 'build' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'plastic', label: "What's filament?", lines: [
      "Filament is plastic string wrapped around a big spool. It's like ink for a 3D printer, and it's how I got my name!",
      { t: "I'm designed to be printed in PLA. It's made from plants, like corn. So I'm kind of a corn robot!", face: 'wink' },
      "There are other kinds too. PETG is extra tough. TPU is bendy, like a squishy phone case.",
      { t: "Filament comes in tons of colors. Mine are silver, orange, black and cyan. What colors would you pick?", do: 'nod' } ] },
    { id: 'make', label: 'What can I make?', pool: 'ideas', again: 'Another idea' },
    { id: 'design', label: 'Design tips', pool: 'tips', again: 'Another tip' },
    { id: 'help', label: 'Fix my print', ask: "Uh-oh! Every maker has prints that go wrong, even the experts. What does yours look like?", choices: [
      { label: "It won't stick", lines: ["The first layer needs a clean bed to hold on to. Ask a grown-up to wash the plate with dish soap and dry it.", { t: "Still slipping? Try adding a brim. That's a flat edge around your print that helps it grip.", do: 'nod' }] },
      { label: "It's all spaghetti", lines: [{ t: "Ha, noodles! That happens when a print comes loose and the printer keeps drawing in the air.", face: 'wink' }, "Press stop and let everything cool down. Then have a grown-up clean the plate, and try again. Supports can help parts that hang in the air."] },
      { label: "It has thin strings", lines: ["Those little hairs are called stringing. Damp filament is often the reason.", { t: "Ask a grown-up to help dry the filament. Then keep the spool in a sealed bag or box.", do: 'nod' }] },
      { label: "The corners curl up", lines: ["That's called warping. Plastic shrinks a little as it cools, and that can pull the corners up.", { t: "Keep the printer away from cold drafts, and add a brim to hold the corners down.", do: 'nod' }] } ] },
    { id: 'safe', label: 'Stay safe', lines: [
      "The nozzle gets to about 220 °C. That's way hotter than boiling water, so never touch it!",
      "The plate gets hot too, and the moving parts can pinch. Hands out while it's printing!",
      { t: "Always print with a grown-up, in a room with fresh air. Safe makers are the best makers!", face: 'stars', do: 'jump' } ] }
  ],

  // [setup, punchline]
  jokes: [
    ["Why is a 3D printer so calm?", "It takes everything one layer at a time!"],
    ["What's a 3D printer's favorite dessert?", "Cake! It has the most layers."],
    ["What kind of spaghetti can't you eat?", "A 3D print that went wrong!"],
    ["Why did the filament miss the party?", "It got all tied up!"],
    ["Why did the robot bring a ladder to the printer?", "To get to the next layer!"],
    ["How does a 3D printer get ready for a big race?", "It warms up first!"],
    ["Why did the little print stay home from the trip?", "It was too attached to its bed!"]
  ],
  facts: [
    "There's been a 3D printer in space! Astronauts got one on the International Space Station in 2014.",
    "One of the first things ever 3D printed was a tiny cup, way back in 1983.",
    "Some giant 3D printers squeeze out concrete and can print the walls of a house!",
    "Some 3D printers use chocolate instead of plastic. Yum!",
    "People 3D print hands and arms for kids and grown-ups who need them.",
    "The hole in most printer nozzles is only 0.4 millimeters wide. That's about as thick as four sheets of paper!",
    "I'm designed to be 75 millimeters tall. That's about as tall as a sticky note!",
    "When a printer switches colors, it squirts out a curly little blob of plastic. Makers call it printer poop!",
    "Printing all my parts should take about three hours and about 35 grams of plastic."
  ],
  ideas: [
    "Make a name tag for your backpack. Pick big, chunky letters so they print nicely!",
    "How about a pencil cup? You could put your favorite shape on the front.",
    "Try a bookmark! It's thin and flat, so it prints fast. Great for a first project.",
    "Design a little boat, then test it in the sink. Does it float?",
    "Make a marble maze! Draw the walls, print it, and challenge a friend.",
    "Print signs for a garden, so everyone knows which plant is which.",
    "Make your own game pieces. Every player could have their own character!",
    "Design a stand for something you collect, like cards, rocks or toy cars."
  ],
  tips: [
    "Give your design a flat bottom. It helps the first layer hold on tight.",
    "Watch out for parts that stick straight out with nothing under them. Plastic can't float! Slopes work better.",
    "Very thin parts snap easily. Make them a bit thicker and they'll be much stronger.",
    "Want two parts to fit together? Leave a tiny gap between them, or they'll get stuck.",
    "Print a small test first. If something's wrong, you'll find out fast and save plastic.",
    "Start with a drawing on paper. Lots of great designs start as a doodle!",
    "Big model? Split it into parts, like me! Each part can lie flat and print better."
  ],
  // The first answer is the right one. The page shuffles them.
  quiz: [
    { q: "How does a 3D printer build things?", a: ["One layer at a time", "All at once", "With tiny bricks"], why: "It draws a flat layer, then stacks the next one on top." },
    { q: "What's the plastic string on the spool called?", a: ["Filament", "Spaghetti", "Yarn"], why: "Filament is like ink for a 3D printer." },
    { q: "Which part of the printer gets super hot?", a: ["The nozzle", "The spool", "The power cord"], why: "It melts the plastic, so never touch it!" },
    { q: "PLA plastic is made from…", a: ["Plants, like corn", "Melted robots", "Sea shells"], why: "Plants like corn can be turned into PLA." },
    { q: "Which shape sticks to the bed best?", a: ["One with a flat bottom", "A round ball", "A pointy tip"], why: "A flat bottom gives the first layer lots to hold on to." },
    { q: "What can hold up parts that hang in the air?", a: ["Supports", "Balloons", "Magnets"], why: "Supports are extra pieces you snap off when the print is done." },
    { q: "Which plastic is bendy?", a: ["TPU", "PLA", "PETG"], why: "TPU is stretchy, so it's great for phone cases." },
    { q: "Your print turned into spaghetti. What should you do first?", a: ["Press stop", "Grab it", "Add sauce"], why: "Stop the printer, let it cool, then clean up with a grown-up." },
    { q: "How do my parts stay together?", a: ["Pegs and pins", "Lots of glue", "Sticky tape"], why: "They push together, so there's no glue at all." }
  ],
  yay: ["You got it!", "Yes! Great job!", "Woo-hoo, that's right!", "Nailed it!"],
  almost: ["Good try!", "So close!", "Nice guess!"],
  win: ["Perfect score! You're a 3D printing star!", "Awesome work, maker!", "You learned some new things today, and that's what makers do!"]
};
