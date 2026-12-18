// Everything Sizzle can say. Extra move: 'toss' (flip the pancake).
ROBOTS['chef'] = {
  name: 'Sizzle', topic: 'cooking', model: 'chef-model.json', floor: 'kitchen', tall: 12,
  rig: { head: ['head', 'visor', 'toque'], body: ['body', 'joints', 'shoes', 'coat', 'buttons', 'scarf'], arms: LOOK.rigs['chef'] },
  hello: [{ t: "Order up! I'm Sizzle, the chef Plink. I'm flipping pancakes today. Want to cook with me?", do: 'toss' }],
  back: ["What's next on the menu?", "Still hungry? Pick another one!", "That was tasty! What's next?"],
  yum: ["My compliments to the chef!", "Needs a pinch of salt. Just kidding, it's perfect!", "Mmm! Five stars from me."],
  topics: [
    { id: 'what', label: 'What do chefs do?', lines: [
      "Chefs turn ingredients into meals! They chop, mix, bake, taste, and then taste a little more.",
      { t: "They practice their moves, too. Watch this flip!", do: 'toss' },
      "A recipe is like a treasure map. Follow the steps and you'll find something yummy at the end.",
      { t: "The best part is sharing it. Food tastes better with people you love!", do: 'jump', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'flip', label: 'Flip a pancake!', lines: [
      { t: "Ready? Three, two, one, flip!", do: 'toss', face: 'stars' },
      "Wait until you see little bubbles on top. That means the bottom is ready.",
      { t: "Real pans are super hot, so leave the flipping to a grown-up. You can be in charge of the toppings!", do: 'nod' },
      { t: "One more for the road. Whee!", do: 'toss', face: 'wink' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'make', label: 'What can I make?', pool: 'ideas', again: 'Another idea' },
    { id: 'taste', label: 'Five tastes', ask: "Your tongue can pick out five main tastes. Which one do you want to try?", choices: [
      { label: 'Sweet', lines: ["Sweet is the taste of ripe strawberries, honey and birthday cake."] },
      { label: 'Salty', lines: [{ t: "Salty is the taste of pretzels, popcorn and ocean air!", do: 'nod' }] },
      { label: 'Sour', lines: [{ t: "Sour is lemons and pickles. It makes your face go like this!", face: 'wink' }] },
      { label: 'Bitter and umami', lines: ["Bitter is the taste of dark chocolate and some leafy greens.", "Umami is a deep, cozy taste. You'll find it in cheese, mushrooms and soup. You say it like this: oo-MAH-mee!"] } ] },
    { id: 'word', label: 'Kitchen words', pool: 'words', again: 'Another word' },
    { id: 'help', label: 'Kitchen helper', pool: 'help', again: 'Another job' },
    { id: 'safe', label: 'Cook safely', lines: [
      "Always cook with a grown-up. They're in charge of the stove, the oven and the sharp knives.",
      "Wash your hands before you start, and again after you touch raw eggs or meat.",
      { t: "Cooking for a friend? Ask if there's any food they can't eat. Some foods can make people really sick.", do: 'nod' },
      { t: "Wipe up spills right away so nobody slips. A tidy chef is a happy chef!", face: 'stars', do: 'jump' } ] }
  ],
  jokes: [
    ["What do you call cheese that isn't yours?", "Nacho cheese!"],
    ["Why did the pancake go to the party alone?", "It was feeling a little flat!"],
    ["What do you call a fake noodle?", "An impasta!"],
    ["Why did the cookie go to the doctor?", "It was feeling crumby!"],
    ["How do you fix a broken pizza?", "With tomato paste!"],
    ["Why did the egg hide?", "It was a little chicken!"],
    ["What kind of music do chefs love?", "Wok and roll!"]
  ],
  facts: [
    "Popcorn pops because there's a tiny drop of water inside each kernel. When it gets hot, it turns to steam and goes boom!",
    "Honey can last for years and years without going bad.",
    "Apples float because about a quarter of an apple is air.",
    "Chocolate is made from beans that grow on trees, inside big colorful pods.",
    "A chef's tall hat has a special name. It's called a toque. You say it like this: toke!",
    "Peanuts aren't really nuts. They grow underground, and they're related to beans!",
    "Pancakes are super old. People were making them in ancient Greece!"
  ],
  ideas: [
    "Make a funny face on a plate! Use fruit for the eyes, nose and hair.",
    "Try ants on a log. Spread something creamy on celery and put raisins on top.",
    "Build a rainbow fruit salad. Can you find something for every color?",
    "Make a mini pizza on an English muffin. You do the toppings, and a grown-up does the oven.",
    "Roll up a wrap with your favorite fillings, then slice it into little pinwheels.",
    "Mix your own trail mix. Cereal, pretzels and dried fruit are a great start.",
    "Freeze some yogurt and berries in a mold for a cool treat."
  ],
  words: [
    "To whisk is to stir super fast. It puts air in the mix and makes it fluffy!",
    "A pinch is the tiny bit you can hold between two fingers.",
    "To knead is to squish and fold dough. It's like playing with clay!",
    "To simmer is to cook something gently, with just a few little bubbles.",
    "Batter is a runny mix, like the one for pancakes. Dough is thicker, like the one for cookies.",
    "To garnish is to add something pretty on top, like a leaf of mint.",
    "Al dente means pasta that's still a little firm. It's Italian for \"to the tooth!\""
  ],
  help: [
    "Be the measurer! Scoop the flour and level it off with the back of a butter knife.",
    "Be the washer! Rinse the fruits and veggies until they shine.",
    "Be the stirrer! Go slowly so nothing flies out of the bowl.",
    "Be the reader! Read each step of the recipe out loud.",
    "Be the taster! Use a clean spoon every time.",
    "Be the table boss! Set out the plates, cups and napkins.",
    "Be the cleanup captain! Put on a song and see if you can finish before it ends."
  ],
  quiz: [
    { q: "What tells a chef which steps to follow?", a: ["A recipe", "A weather report", "A road sign"], why: "It's like a treasure map for food." },
    { q: "What should you do before you cook?", a: ["Wash your hands", "Put on a blindfold", "Juggle the eggs"], why: "Clean hands keep germs out of the food." },
    { q: "What makes popcorn pop?", a: ["Water inside turning to steam", "Tiny springs", "Magic beans"], why: "The steam pushes until the kernel bursts open." },
    { q: "Who should use the hot stove?", a: ["A grown-up", "The dog", "A teddy bear"], why: "You can help with mixing and toppings." },
    { q: "How does a lemon taste?", a: ["Sour", "Salty", "Spicy"], why: "That's why it makes you pucker up!" },
    { q: "What does it mean to whisk?", a: ["Stir very fast", "Eat very fast", "Run very fast"], why: "It adds air and makes things fluffy." },
    { q: "When is a pancake ready to flip?", a: ["When you see bubbles on top", "When it whistles", "When it turns blue"], why: "Bubbles mean the bottom is cooked." },
    { q: "What's a chef's tall hat called?", a: ["A toque", "A tuba", "A teapot"], why: "I'm wearing one right now!" },
    { q: "You're cooking for a friend. What should you ask?", a: ["Is there any food you can't eat?", "Can you eat a shoe?", "Do you like robots?"], why: "Some foods can make people really sick, so it's kind to check." }
  ],
  yay: ["Order up! That's right!", "You got it!", "Delicious answer!", "Yes, chef!"],
  almost: ["Good try!", "So close!", "Nice guess!"],
  win: ["Perfect score! You're the head chef!", "Great work, chef!", "Every chef starts by learning one recipe, and you just learned some new ones!"]
};
