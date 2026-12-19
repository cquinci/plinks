// false: tap any robot that's awake to open it (for testing).
// true: a robot only opens when its own chip is scanned, and nobody sees the others. The GitHub copy is built with this on.
const CHIPS_ONLY = true;
// The SHA-256 of the owner's code. The owner link opens every robot, for that browser tab.
const OWNER = '2f88464025cbc7f73a9000bdc34f64fe45389d91526251cc8a032fdc3ced0ccc';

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
  { id: 'fighter', name: 'Sparky', role: 'Fighter', likes: 'martial arts', lines: 'fighter.js', key: '855ca3da9bd0391efa8ca6610b289d5c205905aa92939c7576fccc7b368f33a1' },
  { id: 'princess', name: 'Tiara', role: 'Princess', likes: 'castles and stories', lines: 'princess.js', key: '5c6305b694368158bbed516b121ad7154b6184e725ff4b17133083092c51bb4a' },
  { id: 'engineer', name: 'Rivet', role: 'Engineer', likes: 'building things', lines: 'engineer.js', key: 'd1475ba586ddf54d3eebe56d36790b3831baa2a03cbf8cd59def840b0d97e134' },
  { id: 'astronaut', name: 'Comet', role: 'Astronaut', likes: 'outer space', lines: 'astronaut.js', key: 'ed6b21075392b53e5be50927d7212193cd58f8e6c0986bd5d5141f00db6e75f8' },
  { id: 'wizard', name: 'Fizz', role: 'Wizard', likes: 'magic tricks', lines: 'wizard.js', key: '362de0691d501dcec0d82c6e833635393ccc35e838c3e79b989bbaeb4a270bfa' },
  { id: 'pirate', name: 'Patch', role: 'Pirate', likes: 'treasure maps', lines: 'pirate.js', key: '334161b6fb27b164318b241a2a78245df8bbb7f4881fc7ef5acd50a2cfac468b' },
  { id: 'dj', name: 'Wub', role: 'DJ', likes: 'music', lines: 'dj.js', key: '39aaf9674ac6871ed19b67bceada872b2f7a0214156804626c1b842fdb592f8f' },
  { id: 'hockey', name: 'Puck', role: 'Hockey player', likes: 'ice hockey', lines: 'hockey.js', key: '7d90c4971b226197221ed812a512f1992ccfe93a581bc3535be9533010768dab' },
  { id: 'baseball', name: 'Bunt', role: 'Baseball player', likes: 'home runs', lines: 'baseball.js', key: '39a812553729d64ce2174458c1cb0b2c03bf268d649049558c83daa82049226a' },
  { id: 'soccer', name: 'Nutmeg', role: 'Soccer player', likes: 'scoring goals', lines: 'soccer.js', key: '5e1c03635671b0de2a2148112376ecbfb34de76903ced2b395d4779560c671c4' },
  { id: 'veterinarian', name: 'Paws', role: 'Veterinarian', likes: 'helping animals', lines: 'veterinarian.js', key: '536a90ac61b93c29941f2c6166da04e9dce7d26bd08193d4e84c7745dea1ca01' },
];
