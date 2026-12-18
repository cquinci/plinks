// false: tap any robot that's awake to open it (for testing).
// true: a robot only opens when its own chip is scanned.
const CHIPS_ONLY = false;

// Everyone on the home page, in order.
// lines: the robot's talking file. key: the SHA-256 of the code on its chip, so the code itself is never in the page.
// A robot without lines and key only shows up as a picture.
const FRIENDS = [
  { id: 'original', name: 'Fill', role: 'The first Plink', likes: '3D printing', lines: 'og.js', key: '941583fe9c451d15fd09a77636280bfad50537c385b910acedd7283907a30d8d' },
  { id: 'basketball', name: 'Swish', role: 'Basketball player', likes: 'shooting hoops', lines: 'basketball.js', key: '8d6ef33f7c7fd6fa0e235f022b6bf1a7e238bf4c901b80cfe50517d542a0074d' },
  { id: 'card-collector', name: 'Mint', role: 'Card collector', likes: 'trading cards', lines: 'card-collector.js', key: '3c52311030650bdfe7d6e3b8bfb796015989271a0c48dabdb5842d1764988c2c' },
  { id: 'football', name: 'Blitz', role: 'Football player', likes: 'touchdowns', lines: 'football.js', key: '117f5110f10e50197f43cc2470f0066f9252a616b144ed98775e58cccc6a9a55' },
  { id: 'gardener', name: 'Sprout', role: 'Gardener', likes: 'growing things', lines: 'gardener.js', key: '31e271e9fb47fd68109339cb1fd3e97018861333ab5b6c8207a3eec57e1b4ff5' },
  { id: 'dancer', name: 'Twirl', role: 'Dancer', likes: 'dancing', lines: 'dancer.js', key: 'e03f24340827537b5424be00723108d6edddc0d94e906b6e98c7a2d714245565' },
  { id: 'superhero', name: 'Kapow', role: 'Superhero', likes: 'helping people', lines: 'superhero.js', key: '04a594f9951dc8a42fdb7f5ed9a292a46150041b06b5fefc2967db4b419d2dc0' },
  { id: 'chef', name: 'Sizzle', role: 'Chef', likes: 'cooking', lines: 'chef.js', key: 'e36385ef5a9ca3a1e47a08061bcfe1ec9515dd84f7f5f4fdfba7f86264fed9d0' },
  { id: 'gamer', name: 'Pixel', role: 'Gamer', likes: 'video games', lines: 'gamer.js', key: 'e8c17abafb7caca1d2e9f5a80931e33f6837b11f7716d4ef57795d3c19e3b275' },
  { id: 'fighter', name: 'Sparky', role: 'Fighter', likes: 'martial arts' },
  { id: 'princess', name: 'Tiara', role: 'Princess', likes: 'castles and stories' },
  { id: 'engineer', name: 'Rivet', role: 'Engineer', likes: 'building things' },
  { id: 'astronaut', name: 'Comet', role: 'Astronaut', likes: 'outer space' },
  { id: 'wizard', name: 'Fizz', role: 'Wizard', likes: 'magic tricks' },
  { id: 'pirate', name: 'Patch', role: 'Pirate', likes: 'treasure maps' },
  { id: 'dj', name: 'Wub', role: 'DJ', likes: 'music' },
  { id: 'hockey', name: 'Puck', role: 'Hockey player', likes: 'ice hockey' },
];
