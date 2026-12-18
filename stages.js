// What the newer Plinks stand on. Each one builds its platform and returns a function that moves it every frame.
// c has: THREE, turn, tint, slab, seg, arc, pal, toss. Units are mm, the platform is 62 wide, +z is the front.
const STAGES = {
  lines: { mat: 0xffffff, castle: 0xffe27a, workshop: 0x7d8b99, moon: 0x9aa1ad, rune: 0x7dffb0, island: 0xe0bb72, club: 0x2b2440, rink: 0xd8323a },
  mat(c) { // puzzle mats for martial arts
    c.tint(0x24549c); for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) c.slab(-18 + i * 18, -18 + k * 18, 17.4, 17.4, (i + k) % 2 ? 0x3f7be0 : 0xe0483f, .5);
  },
  castle(c) {
    c.tint(0xb79af0); c.slab(0, 6, 22, 50, 0xe0588f, .25); c.slab(-11.6, 6, 1.2, 50, 0xffd23f, .35); c.slab(11.6, 6, 1.2, 50, 0xffd23f, .35);
    for (const [x, z, h] of [[-24, -23, 22], [24, -23, 22], [-13, -26, 13], [13, -26, 13]]) {
      const t = new c.THREE.Group(); t.position.set(x, 0, z); const add = (g, col, y) => { const m = new c.THREE.Mesh(g, c.pal(col)); m.position.y = y; m.castShadow = m.receiveShadow = true; t.add(m) };
      add(new c.THREE.CylinderGeometry(3.6, 4, h, 20), 0xf3ecff, h / 2); add(new c.THREE.ConeGeometry(5, 8, 20), 0x7a4fd0, h + 4); add(new c.THREE.SphereGeometry(.9, 12, 8), 0xffd23f, h + 8.4); add(new c.THREE.BoxGeometry(1.8, 3, 8.2), 0x4b3a78, h * .62); c.turn.add(t);
    }
  },
  workshop(c) {
    c.tint(0x46525f); for (let i = 0; i < 10; i++) c.slab(-25.2 + i * 5.6, 27, 5.6, 3.4, i % 2 ? 0x22272d : 0xffc21a, .2);
    const gears = [], gear = (x, z, r, n, col, sp) => {
      const g = new c.THREE.Group(); g.position.set(x, .9, z); const m = c.pal(col), add = (q, ...p) => { const k = new c.THREE.Mesh(q, m); k.position.set(...p); k.castShadow = k.receiveShadow = true; g.add(k); return k };
      add(new c.THREE.CylinderGeometry(r, r, 1.8, 36), 0, 0, 0); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = add(new c.THREE.BoxGeometry(2, 1.8, 2.1), Math.cos(a) * (r + .7), 0, Math.sin(a) * (r + .7)); k.rotation.y = -a }
      const hub = new c.THREE.Mesh(new c.THREE.CylinderGeometry(r * .3, r * .3, 2.6, 6), c.pal(0x2b3138)); g.add(hub); c.turn.add(g); gears.push([g, sp]);
    };
    gear(20.5, 17, 6.6, 12, 0xff8a1c, 1); gear(-20, 16, 5.4, 10, 0x35a7e0, -1.2); gear(-21.5, -19, 7, 13, 0xffc21a, .9);
    return (d, b) => gears.forEach(([g, s]) => g.rotation.y += d * s * (b.gears || 0) * 5);
  },
  moon(c) {
    c.tint(0xb4bac5); for (const [x, z, r] of [[-20, 17, 6], [18, 20, 4.4], [22, -18, 6.4], [-19, -20, 4.6], [-5, 24, 2.6], [24, 3, 2.8]]) {
      const ring = new c.THREE.Mesh(new c.THREE.TorusGeometry(r, 1, 10, 36), c.pal(0xc9ced8)); ring.rotation.x = Math.PI / 2; ring.scale.z = .7; ring.receiveShadow = ring.castShadow = true; ring.position.set(x, .1, z); c.turn.add(ring);
      const pit = new c.THREE.Mesh(new c.THREE.CylinderGeometry(r, r, .15, 36), c.pal(0x8b92a0)); pit.position.set(x, .08, z); pit.receiveShadow = true; c.turn.add(pit);
    }
    return (d, b) => { if (b.dust && Math.random() < d * 90) { const a = Math.random() * 6.3; c.toss('crumb', new c.THREE.Vector3(Math.cos(a) * 10, 1.5, Math.sin(a) * 10 + 3), new c.THREE.Color(0xd5dae4), new c.THREE.Vector3(Math.cos(a) * 16, 5 + Math.random() * 6, Math.sin(a) * 16), 1.4, 8) } };
  },
  rune(c) {
    c.tint(0x2b2358); const P = i => { const a = -Math.PI / 2 + i * Math.PI * 4 / 5; return [Math.cos(a) * 24, .06, Math.sin(a) * 24] }; for (let i = 0; i < 5; i++) c.seg(...P(i), ...P(i + 1)); c.arc(0, 0, 24, 0, Math.PI * 2); c.arc(0, 0, 27.4, 0, Math.PI * 2);
    const gems = [0xff6fb0, 0x35c8f5, 0xffd23f, 0x7dffb0, 0xc08bff].map((col, i) => { const m = new c.THREE.Mesh(new c.THREE.OctahedronGeometry(1.9), c.pal(col, { emissive: new c.THREE.Color(col), emissiveIntensity: .35 })), p = P(i); m.position.set(p[0], 4, p[2]); m.castShadow = true; c.turn.add(m); return m });
    return (d, b, t) => {
      gems.forEach((m, i) => { m.position.y = 4 + Math.sin(t * 2 + i) * .9; m.rotation.y += d * (1.2 + (b.swirl || 0) * 14) });
      const cols = [0xff6fb0, 0x35c8f5, 0xffd23f, 0x7dffb0, 0xc08bff];
      if (b.poof) for (let i = 0; i < 4; i++) { const a = Math.random() * 6.3; c.toss('star', new c.THREE.Vector3(Math.cos(a) * 9, 8 + Math.random() * 65, Math.sin(a) * 9), new c.THREE.Color(cols[i]), new c.THREE.Vector3(Math.cos(a) * 34, Math.random() * 16, Math.sin(a) * 34), .9, 6, true) }
      if (b.swirl && Math.random() < d * 50) { const a = t * 7; c.toss('star', new c.THREE.Vector3(Math.cos(a) * 12, 4 + (t * 40 % 70), Math.sin(a) * 12), new c.THREE.Color(cols[Math.random() * 5 | 0]), new c.THREE.Vector3(0, 9, 0), .7, 0, true) }
    };
  },
  island(c) {
    c.tint(0x35a9dc); const sand = new c.THREE.Mesh(new c.THREE.CylinderGeometry(28, 29.5, 1, 44), c.pal(0xf0d08a)); sand.position.y = -.35; sand.receiveShadow = true; c.turn.add(sand);
    for (const r of [.78, -.78]) { const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(9, .3, 1.9), c.pal(0xd8323a)); m.position.set(13, .35, 18); m.rotation.y = r; m.receiveShadow = true; c.turn.add(m) }
    const g = new c.THREE.Group(); g.position.set(-15.5, .2, 16.5); g.rotation.y = .5; const box = (w, h, dd, x, y, z, col, p = g) => { const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(w, h, dd), c.pal(col)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m) };
    box(13, 6, 8, 0, 3, 0, 0x8a4f24); for (const x of [-5, 5]) box(1.4, 6.3, 8.4, x, 3, 0, 0xffc93c); box(11.6, .6, 6.8, 0, 5.9, 0, 0xffd23f);
    const lid = new c.THREE.Group(); lid.position.set(0, 6.1, -4); const top = new c.THREE.Mesh(new c.THREE.CylinderGeometry(4, 4, 13, 24, 1, false, 0, Math.PI), c.pal(0x9a5a2a)); top.rotation.z = Math.PI / 2; top.position.z = 4; top.castShadow = true; lid.add(top); for (const x of [-5, 5]) { const s = new c.THREE.Mesh(new c.THREE.CylinderGeometry(4.2, 4.2, 1.4, 24, 1, false, 0, Math.PI), c.pal(0xffc93c)); s.rotation.z = Math.PI / 2; s.position.set(x, 0, 4); lid.add(s) } box(2, 2.4, .8, 0, .2, 8.3, 0xffe27a, lid); g.add(lid); c.turn.add(g);
    return (d, b) => { lid.rotation.x = -1.75 * (b.chest || 0); if (b.coins && Math.random() < d * 55) c.toss('coin', new c.THREE.Vector3(-15.5 + (Math.random() - .5) * 7, 7, 16.5 + (Math.random() - .5) * 4), new c.THREE.Color(Math.random() < .8 ? 0xffc21a : 0x35c8f5), new c.THREE.Vector3((Math.random() - .5) * 26, 34 + Math.random() * 26, (Math.random() - .3) * 22), 1.5, 80, true) };
  },
  club(c) {
    c.tint(0x191427); const tiles = [], cols = [0xff4fd8, 0x00e0cc, 0xffd23f, 0x7b5cf0]; for (let i = 0; i < 6; i++) for (let k = 0; k < 6; k++) { const m = new c.THREE.Mesh(new c.THREE.BoxGeometry(8.9, .6, 8.9), c.pal(0x2a2340)); m.position.set(-24 + i * 9.6, .3, -24 + k * 9.6); m.receiveShadow = true; m.material.emissive = new c.THREE.Color(0); c.turn.add(m); tiles.push([m, i, k]) }
    const C = cols.map(x => new c.THREE.Color(x).convertSRGBToLinear()), off = new c.THREE.Color(0);
    return (d, b, t) => { const on = b.lights || 0, step = Math.floor(t * 4.2); tiles.forEach(([m, i, k]) => { const h = (i * 7 + k * 13 + step * 5 + i * k) % 11, lit = on ? h < 6 : (i + k) % 5 === 0; m.material.emissive.lerp(lit ? C[(i + k * 2 + (on ? step : 0)) % 4] : off, Math.min(1, d * 12)); m.material.emissiveIntensity = on ? .95 : .5 }) };
  },
  rink(c) {
    c.tint(0xe6f3fb); c.slab(0, 0, 57, .9, 0xd8323a, .05); c.slab(0, -15, 57, 1.6, 0x2b62c9, .05); c.slab(0, 15, 57, 1.6, 0x2b62c9, .05); c.arc(0, 0, 11, 0, Math.PI * 2);
    const bar = (x, y, z, l, rx, rz, col = 0xe0312f) => { const m = new c.THREE.Mesh(new c.THREE.CylinderGeometry(.55, .55, l, 12), c.pal(col)); m.position.set(x, y, z); m.rotation.set(rx, 0, rz); m.castShadow = true; c.turn.add(m) };
    bar(-29, 6, -21, 12, 0, 0); bar(-29 + 17, 6, -21, 12, 0, 0); bar(-20.5, 12, -21, 18, 0, Math.PI / 2); for (let i = 0; i < 8; i++) bar(-28 + i * 2.2, 6, -24.5 + 1.7, 13, .5, 0, 0xffffff);
  }
};
