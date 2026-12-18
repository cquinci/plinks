// Everything Rivet can say. Extra move: 'fix'.
ROBOTS['engineer'] = {
  name: 'Rivet', topic: 'building things', model: 'engineer-model.json', floor: 'workshop',
  rig: { head: ['head', 'visor', 'hat'], body: ['body', 'joints', 'buckle', 'pad', 'shoes', 'vest', 'stripes'], arms: LOOK.rigs['engineer'] },
  hello: [{ t: "Hard hats on! I'm Rivet, the engineer Plink. I love to build, fix and figure things out. Want to help?", do: 'fix' }],
  back: ["What should we build next?", "Grab your tools! Pick another one.", "Good work, crew! What's next?"],
  yum: ["Nuts and bolts, that's good!", "Yum! My gears feel oiled.", "Crunchy! Solid construction."],
  topics: [
    { id: 'what', label: 'What do engineers do?', lines: [
      "Engineers solve problems by making things! Bridges, robots, rockets, roller coasters, even toothbrushes.",
      "First we ask, \"What's the problem?\" Then we draw ideas, build one and test it.",
      { t: "It almost never works the first time. So we fix it and try again!", do: 'fix' },
      { t: "That's the whole secret. Keep testing, keep fixing, and don't give up!", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'fix', label: 'Make the gears go', lines: [
      { t: "Crank it! Look at those gears spin!", do: 'fix', face: 'stars' },
      "Gears are wheels with teeth. When one turns, it pushes the next one.",
      "Here's the cool part. Two gears that touch always spin in opposite directions!",
      { t: "You'll find gears in bikes, clocks and robots like me. Let's go again!", do: 'fix' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'build', label: 'Build challenge', pool: 'builds', again: 'Another challenge' },
    { id: 'machine', label: 'Simple machines', ask: "Simple machines make hard jobs easier. Which one do you want to see?", choices: [
      { label: 'Lever', lines: ["A seesaw is a lever! Push down on one side, and the other side goes up."] },
      { label: 'Wheel', lines: [{ t: "Wheels let heavy things roll instead of drag. Just try moving a wagon without them!", do: 'fix' }] },
      { label: 'Ramp', lines: ["A ramp lets you move something up a little at a time. It's much easier than lifting it straight up."] },
      { label: 'Pulley', lines: ["A pulley is a wheel with a rope. Pull down, and the load goes up! Flagpoles use them."] } ] },
    { id: 'word', label: 'Builder words', pool: 'words', again: 'Another word' },
    { id: 'jobs', label: 'Kinds of engineers', pool: 'jobs', again: 'Another kind' },
    { id: 'safe', label: 'Build safely', lines: [
      "Always ask a grown-up before you use real tools. Hammers, saws and drills need a helper!",
      "Wear safety glasses when things might fly. Your eyes are the only ones you've got.",
      { t: "Never poke anything into a wall outlet or open up something that's plugged in. Electricity can really hurt you.", do: 'nod' },
      { t: "Clean up your bits and pieces when you're done. Little parts can hurt small kids and pets!", face: 'stars', do: 'jump' } ] }
  ],
  jokes: [
    ["What did the hammer say to the nail?", "You're really hitting it off!"],
    ["Why was the robot so tired?", "It had a hard drive!"],
    ["What do you get when you cross a bridge and a bicycle?", "To the other side!"],
    ["Why did the gear go to school?", "It wanted to be a little sharper!"],
    ["How do you fix a broken tuba?", "With a tuba glue!"],
    ["What's a builder's favorite kind of bird?", "A crane!"],
    ["Why did the wrench feel sad?", "It was having a tight day!"]
  ],
  facts: [
    "The Eiffel Tower grows up to about six inches taller in summer. The metal stretches when it gets hot!",
    "Velcro was invented after a man saw prickly seeds stuck to his dog's fur.",
    "The first Ferris wheel was built in 1893 in Chicago. It was as tall as a 26-story building!",
    "The Slinky was an accident! An engineer knocked a spring off a shelf and watched it walk.",
    "The tallest building in the world, the Burj Khalifa, is more than half a mile high.",
    "Triangles are the strongest simple shape. That's why you see so many in bridges!",
    "The International Space Station is about as long as a football field, and it was built piece by piece in space."
  ],
  builds: [
    "Make a bridge from one sheet of paper. How many pennies can it hold? Try folding it!",
    "Stack cups as high as you can. What's the best shape for the bottom?",
    "Build a boat from foil. Add coins one by one until it sinks. Then make a better one!",
    "Make a marble run from paper tubes and tape. Can you make it slow down?",
    "Build the tallest tower you can with blocks, then make it survive an earthquake. Shake gently!",
    "Make a paper airplane. Change one thing at a time and see which one flies farthest.",
    "Invent a machine that does a silly job, like a sock finder. Draw it and label the parts!"
  ],
  words: [
    "A rivet is a metal pin that holds two pieces together. That's me!",
    "A blueprint is a drawing that shows how to build something.",
    "A prototype is the first try at making something. It doesn't have to be perfect!",
    "To test is to find out if your idea really works.",
    "A beam is a long, strong piece that holds up a floor or a roof.",
    "Friction is the rubbing that slows things down. It's why your shoes grip the floor.",
    "To tinker is to play around with something to see how it works. I do it all day!"
  ],
  jobs: [
    "Civil engineers build roads, bridges and tunnels.",
    "Mechanical engineers make machines, like cars and elevators.",
    "Software engineers write the code that runs games and apps.",
    "Aerospace engineers design airplanes and rockets. My buddy Comet loves them!",
    "Electrical engineers work with lights, wires and power.",
    "Robotics engineers build robots. They're basically my family!",
    "Biomedical engineers make things that help people heal, like robot hands."
  ],
  quiz: [
    { q: "What do you call a first try at building something?", a: ["A prototype", "A pancake", "A porcupine"], why: "It doesn't have to be perfect!" },
    { q: "Two gears are touching. How do they spin?", a: ["In opposite directions", "They don't", "Both the same way"], why: "One pushes the other the opposite way." },
    { q: "Which simple machine is a seesaw?", a: ["A lever", "A pulley", "A toaster"], why: "Push down on one side and the other goes up." },
    { q: "Which shape is super strong?", a: ["A triangle", "A noodle", "A squiggle"], why: "That's why bridges use lots of them." },
    { q: "Your idea didn't work. What would an engineer do?", a: ["Fix it and try again", "Give up", "Blame the glue"], why: "That's how everything gets invented!" },
    { q: "What's a drawing that shows how to build something?", a: ["A blueprint", "A fingerprint", "A footprint"], why: "It's the plan for the whole project." },
    { q: "What should you wear when things might fly?", a: ["Safety glasses", "A swimsuit", "Roller skates"], why: "Protect those eyes!" },
    { q: "What slows things down by rubbing?", a: ["Friction", "Fiction", "Frosting"], why: "It helps your shoes grip the floor." },
    { q: "Why does the Eiffel Tower get taller in summer?", a: ["Heat makes the metal stretch", "It eats vegetables", "It stands on tiptoe"], why: "Metal gets a little bigger when it's hot." }
  ],
  yay: ["Nailed it!", "You got it!", "That's built to last!", "Yes! Great engineering!"],
  almost: ["Good try!", "So close!", "Back to the drawing board!"],
  win: ["Perfect score! You're the chief engineer!", "Solid work, builder!", "Engineers learn the most from mistakes, so you're doing it right!"]
};
