// Everything Sprout can say. Extra move: 'water'.
ROBOTS['gardener'] = {
  name: 'Sprout', topic: 'gardening', model: 'gardener-model.json', floor: 'garden',
  rig: { head: ['head', 'visor', 'hat', 'hatband'], body: ['body', 'joints', 'shoes', 'shirt', 'overalls', 'bib', 'straps', 'pocket', 'flower', 'flowermid', 'buttonL', 'buttonR'], arms: LOOK.rigs['gardener'] },
  hello: [{ t: "Howdy! I'm Sprout, the gardening Plink. I love dirt, bugs and growing things. Want to dig in?", do: 'wave' }],
  back: ["What should we grow next?", "Let's keep digging! Pick another one.", "That was fun! What's next?"],
  yum: ["Yum! That'll help me grow.", "Crunchy as a fresh carrot!", "Mmm! Even better than compost."],
  topics: [
    { id: 'how', label: 'How do plants grow?', lines: [
      "Every plant starts small. Many begin as a seed, with a tiny baby plant tucked inside!",
      "The seed soaks up water. A root pokes down into the dirt, and a little sprout reaches up for the light.",
      { t: "Then it needs sun, air and water to keep growing. Watch!", do: 'water' },
      { t: "Leaves use sunlight to make the plant's food. It's like having a tiny kitchen in every leaf!", face: 'stars', do: 'jump' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'water', label: 'Water the flower', lines: [
      { t: "Sprinkle, sprinkle! Look at it grow!", do: 'water', face: 'stars' },
      "Not sure if a plant is thirsty? Poke a finger in the dirt. If it feels dry, give it a drink.",
      { t: "Pour the water down by the roots. That's where plants do their drinking.", do: 'water' },
      { t: "Don't give it too much, though. Plants can't swim!", face: 'wink' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'grow', label: 'What can I grow?', pool: 'grow', again: 'Another plant' },
    { id: 'bugs', label: 'Garden helpers', ask: "I've got lots of tiny helpers. Who do you want to meet?", choices: [
      { label: 'Bees', lines: [{ t: "Bees carry yellow dust called pollen from flower to flower. That helps plants make fruit and seeds. Thanks, bees!", do: 'jump' }] },
      { label: 'Worms', lines: ["Worms wiggle through the dirt and leave little tunnels. Air and water can reach the roots through them!"] },
      { label: 'Ladybugs', lines: [{ t: "Ladybugs are cute, and very hungry! They eat tiny bugs that nibble on plants.", face: 'stars' }] },
      { label: 'Birds', lines: ["Birds snack on caterpillars and other bugs. Some even plant seeds by dropping them in new places!"] } ] },
    { id: 'word', label: 'Garden words', pool: 'words', again: 'Another word' },
    { id: 'craft', label: 'Garden projects', pool: 'projects', again: 'Another project' },
    { id: 'safe', label: 'Garden safely', lines: [
      "Wash your hands after you play in the dirt. Even I rinse off my gears!",
      { t: "Never eat a plant, berry or mushroom unless a grown-up says it's safe.", do: 'nod' },
      "Look at bugs, but don't grab them. Some of them sting, like bees.",
      { t: "Wear a hat and sunscreen on sunny days. My hat's my favorite!", face: 'stars', do: 'jump' } ] }
  ],
  jokes: [
    ["What did the big flower say to the little flower?", "Hi there, bud!"],
    ["Why did the tomato blush?", "It saw the salad dressing!"],
    ["What's a plant's favorite drink?", "Root beer!"],
    ["Why was the gardener so good at music?", "He had the best beets!"],
    ["What kind of socks does a gardener wear?", "Garden hose!"],
    ["Why couldn't the flower ride its bike?", "It lost its petals!"],
    ["How do trees get on the internet?", "They log in!"]
  ],
  facts: [
    "Young sunflowers turn to follow the sun across the sky.",
    "A tomato is really a fruit! So are cucumbers and pumpkins.",
    "Carrots weren't always orange. Long ago, lots of them were purple!",
    "Some kinds of bamboo can grow almost three feet in one day.",
    "The little dots on the outside of a strawberry? A single berry can have about 200 of them!",
    "The biggest pumpkins ever grown weigh over 2,500 pounds. That's like a small car!",
    "Trees can live a very, very long time. Some are more than 4,000 years old."
  ],
  grow: [
    "Try beans! They sprout fast, and you can watch the roots if you grow one in a clear cup.",
    "Sunflowers are great for beginners. Some grow taller than your grown-ups!",
    "Radishes are speedy. Many are ready to pick in about four weeks.",
    "Grow a pizza garden! Plant tomatoes, basil and oregano.",
    "Lettuce grows well in a pot, even without a yard.",
    "Try mint in a pot. It smells amazing! And it isn't related to my buddy Mint.",
    "Marigolds are bright, cheerful and easy. Bees like to visit them too!"
  ],
  words: [
    "A seedling is a baby plant. So cute!",
    "Compost is old leaves and food scraps that turn into rich dirt. It's like plant vitamins!",
    "Roots hold a plant in the ground and drink up water.",
    "Pollen is the yellow dust inside flowers. It helps plants make seeds.",
    "A weed is a plant that's growing where you don't want it.",
    "Photosynthesis is a giant word for how leaves make food from sunlight.",
    "Harvest is when you pick what you've grown. Best day ever!"
  ],
  projects: [
    "Grow a bean in a clear cup with a damp paper towel. You can see the roots!",
    "Paint some rocks and use them to mark your plants.",
    "Regrow a green onion! Stand the white end in a little water and watch the top come back.",
    "Keep a garden diary. Draw your plant every few days and see how it changes.",
    "Make a grass head! Fill an old sock with dirt and grass seed, then give it a face.",
    "Go on a leaf hunt. How many different shapes can you find on the ground?",
    "Ask a grown-up to help you 3D print plant signs. Fill can give you some tips!"
  ],
  quiz: [
    { q: "What do plants need to grow?", a: ["Sun, air and water", "Pizza and TV", "Socks"], why: "Most like good dirt, too." },
    { q: "Which part of a plant drinks up water?", a: ["The roots", "The petals", "The bugs"], why: "Roots reach down into the dirt to find it." },
    { q: "What do bees carry between flowers?", a: ["Pollen", "Tiny suitcases", "Rocks"], why: "It helps plants make fruit and seeds." },
    { q: "What's a baby plant called?", a: ["A seedling", "A duckling", "A dumpling"], why: "Handle it gently!" },
    { q: "Which of these is a fruit?", a: ["A tomato", "A potato", "A carrot"], why: "It has seeds inside and grows from a flower." },
    { q: "What is compost made from?", a: ["Old leaves and food scraps", "Candy wrappers", "Marbles"], why: "It turns into great dirt for plants." },
    { q: "How can you tell if a plant is thirsty?", a: ["The dirt feels dry", "It asks for juice", "It starts to sing"], why: "Poke a finger in the dirt to check." },
    { q: "How do worms help a garden?", a: ["They dig tunnels in the dirt", "They paint the flowers", "They scare the birds"], why: "The tunnels let air and water reach the roots." },
    { q: "What should you do after playing in the dirt?", a: ["Wash your hands", "Rub your eyes", "Eat a snack right away"], why: "Soap and water wash the germs away." }
  ],
  yay: ["You got it!", "Blooming brilliant!", "Yes! You're growing so smart!", "That's right, bud!"],
  almost: ["Good try!", "So close!", "Nice guess!"],
  win: ["Perfect score! You've got a green thumb!", "Great work, gardener!", "Every big tree starts as a little seed, and you just planted one!"]
};
