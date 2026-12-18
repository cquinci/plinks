# Plinks

A static site for the Plinks, a crew of little 3D-printed robots. Every line is written ahead of time, there's nowhere to type, and the page saves nothing.

- `friends.js`: the list on the home page. Set `CHIPS_ONLY` to `true` so a robot only opens when its own chip is scanned.
- `og.js`, `basketball.js` and so on: what each robot says.
- `*-model.json`: each robot's 3D model for the page.
- `look.js`: lighting, arms and moves.
- `lib/`: three.js (MIT) and the Fredoka font (OFL), with their licenses.

Don't put the chip codes in this repository.
