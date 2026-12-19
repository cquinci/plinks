// Everything Paws can say. Extra move: 'treat'.
ROBOTS['veterinarian'] = {
  name: 'Paws', topic: 'taking care of animals', model: 'veterinarian-model.json', floor: 'clinic', tall: 4,
  rig: { head: ['head', 'visor', 'cap', 'capband', 'cappaw'], body: ['body', 'joints', 'shoes', 'top', 'pants', 'coat', 'pocketpaw', 'tube', 'disc'], arms: LOOK.rigs['veterinarian'] },
  hello: [{ t: "Hello, animal friend! I'm Paws, the vet Plink. This is my helper, Biscuit. He loves treats!", do: 'treat' }],
  back: ["Next patient, please! What do you pick?", "Biscuit says woof! That means pick another one.", "You're a great helper! What's next?"],
  yum: ["Yum! Now I know how Biscuit feels!", "That deserves a tail wag!", "Good robot! I'll have another!"],
  topics: [
    { id: 'what', label: "What's a vet?", lines: [
      "Vet is short for veterinarian. That's a big word for an animal doctor!",
      "We help cats, dogs, bunnies, birds, horses and cows. Some vets even help lions and whales!",
      "Animals can't tell us where it hurts. So we look, listen and gently feel to find clues.",
      { t: "And we give out treats for being brave. Right, Biscuit?", do: 'treat', face: 'stars' } ] },
    { id: 'quiz', label: 'Quiz me', quiz: true },
    { id: 'treat', label: "Who's a good boy?", lines: [
      { t: "Biscuit is! Catch!", do: 'treat', face: 'stars' },
      "Treats are great for teaching tricks. Give one right away when your pet does the right thing.",
      "Just a few small ones, though. Too many treats can give a pet a tummy ache.",
      { t: "Okay, one more. Sit... stay... catch!", do: 'treat' } ] },
    { id: 'joke', label: 'Tell me a joke', pool: 'jokes', again: 'Another joke' },
    { id: 'fact', label: 'Fun fact', pool: 'facts', again: 'Another fact' },
    { id: 'check', label: "Biscuit's checkup", lines: [
      "Time for a checkup! First, I listen to his heart with my stethoscope. Thump-thump, thump-thump!",
      "Next I look at his eyes, ears and teeth. Nice and clean!",
      "Then I weigh him. That tells me if he's eating the right amount.",
      { t: "All done, and you were so brave! Here's your treat.", do: 'treat', face: 'stars' } ] },
    { id: 'care', label: 'Pet care', ask: "Every pet needs something a little different. Which one do you want to know about?", choices: [
      { label: 'Dogs', lines: ["Dogs need walks, fresh water, good food and lots of playtime.", { t: "They also need a friend. That's the best part!", do: 'treat' }] },
      { label: 'Cats', lines: ["Cats love clean litter boxes, scratching posts and cozy high spots.", { t: "When a cat blinks slowly at you, it feels safe. Try blinking slowly back!", face: 'wink' }] },
      { label: 'Fish', lines: ["Fish need clean water that's the right temperature, and just a tiny pinch of food.", "Never tap on the glass. It's really loud to them!"] },
      { label: 'Bunnies', lines: ["Bunnies mostly eat hay. Their teeth never stop growing, and chewing keeps them short!", { t: "A happy bunny jumps and twists in the air. That's called a binky!", do: 'jump', face: 'stars' }] } ] },
    { id: 'feel', label: 'How do animals feel?', pool: 'feelings', again: 'Another one' },
    { id: 'help', label: 'How can I help?', pool: 'helping', again: 'Another idea' },
    { id: 'safe', label: 'Be safe with animals', lines: [
      "Always ask the owner before you pet a dog or cat you don't know. And ask your grown-up too!",
      "Let the animal sniff you first, then pet it softly on the side or back.",
      "Leave animals alone when they're eating, sleeping or with their babies.",
      { t: "If you find a hurt animal, don't touch it. Get a grown-up, and they can call a vet or a wildlife helper.", do: 'nod' },
      { t: "And wash your hands after you play with animals. Scrub, scrub, scrub!", face: 'stars' } ] }
  ],
  jokes: [
    ["What do you call a dog magician?", "A labra-cadabra-dor!"],
    ["Why did the cat sit on the computer?", "To keep an eye on the mouse!"],
    ["What do you get when you cross a puppy with a frog?", "A croaker spaniel!"],
    ["Where do sheep get their hair cut?", "At the baa-baa shop!"],
    ["Why did the pony ask for a glass of water?", "She was a little hoarse!"],
    ["What's a cat's favorite color?", "Purr-ple!"],
    ["How do you stop a dog from barking in the backyard?", "Put him in the front yard!"]
  ],
  facts: [
    "Every dog's nose print is different, just like your fingerprints!",
    "Cats sleep for about 12 to 16 hours a day. That's a lot of naps!",
    "An octopus has three hearts and blue blood.",
    "Cows have best friends, and they get a little stressed when they're apart.",
    "Elephants can hear rumbles from other elephants that are miles away.",
    "Sea otters sometimes hold paws while they sleep, so they don't drift apart.",
    "A hummingbird's heart can beat more than 1,000 times a minute when it flies!"
  ],
  feelings: [
    { t: "A loose, wiggly body and a swishy tail usually mean a dog is happy.", do: 'treat' },
    "If a dog's tail is tucked between its legs, it's scared. Give it lots of space.",
    "A purring cat is usually happy, but sometimes cats purr to feel better when they're sick.",
    "When a cat's ears go flat, it wants to be left alone.",
    "If a dog growls or shows its teeth, stop, stay calm and back away slowly. Then tell a grown-up.",
    "Guinea pigs hop straight up when they're excited. It's called popcorning!",
    "Horses point their ears at whatever they're interested in. Ears forward means they're curious!"
  ],
  helping: [
    "Fill up your pet's water bowl every day. Fresh water is the best gift!",
    "Put out a shallow dish of water for birds on a hot day, and change it often.",
    "Pick up litter at the park with a grown-up, so animals don't eat it by mistake.",
    "Ask a grown-up if your local shelter needs old towels or blankets.",
    "Brush your pet gently. It feels nice, and it keeps their fur clean.",
    "Plant some flowers for the bees and butterflies. Sprout can tell you how!",
    "Be quiet and gentle around animals. That helps them feel safe with you."
  ],
  quiz: [
    { q: "What's a vet?", a: ["An animal doctor", "A vegetable", "A kind of boat"], why: "Vet is short for veterinarian." },
    { q: "What should you do before petting a dog you don't know?", a: ["Ask the owner", "Hug it", "Run at it"], why: "Always ask first, every time." },
    { q: "What do I use to listen to a heartbeat?", a: ["A stethoscope", "A telescope", "A trumpet"], why: "It makes the thump-thump sound louder." },
    { q: "What do bunnies eat the most of?", a: ["Hay", "Pizza", "Ice cream"], why: "Chewing hay keeps their teeth short." },
    { q: "A dog's tail is tucked between its legs. How does it feel?", a: ["Scared", "Hungry for tacos", "Super happy"], why: "Give scared dogs lots of space." },
    { q: "What should you do if you find a hurt animal?", a: ["Get a grown-up", "Pick it up", "Give it a bath"], why: "Hurt animals can be scared, and they might bite." },
    { q: "How many hearts does an octopus have?", a: ["3", "1", "100"], why: "And its blood is blue!" },
    { q: "What should you do after playing with animals?", a: ["Wash your hands", "Lick your fingers", "Take a nap in their bed"], why: "Soap and water keep germs away." },
    { q: "When should you leave a pet alone?", a: ["When it's eating or sleeping", "When it brings you a toy", "Never"], why: "Pets need quiet time too." }
  ],
  yay: ["Woof! That's right!", "You got it!", "Pawsome!", "Yes! Good thinking!"],
  almost: ["Good try!", "So close!", "Nice guess! Biscuit thought so too."],
  win: ["Perfect score! You'd make a great vet!", "Great job, animal helper!", "You learned how to take care of animals today, and that matters most!"]
};
