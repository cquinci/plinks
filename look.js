// The shared look: shiny silver, satin plastic, studio lights. Used by the live robot and the friends' pictures.
const LOOK = {
  silver: { color: 0xc9cdd3, metalness: .88, roughness: .27, envMapIntensity: 1.15 },
  plastic: { metalness: 0, roughness: .46, envMapIntensity: .5 },
  setup(renderer, scene) {
    renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.NoToneMapping;
    // a small studio for the metal to reflect: bright ceiling, darker floor, two light panels
    const s = new THREE.Scene(), add = (geo, c, k, x, y, z) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m) };
    const ball = new THREE.SphereGeometry(50, 32, 16), n = ball.attributes.position, col = [];
    for (let i = 0; i < n.count; i++) { const h = n.getY(i) / 50, a = h > 0 ? .40 + h * .35 : .40 + h * .34; col.push(a * .96, a, a * 1.05) }
    ball.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    s.add(new THREE.Mesh(ball, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    add(new THREE.PlaneGeometry(26, 34), 0xffffff, 2.6, -28, 22, 24); add(new THREE.PlaneGeometry(12, 40), 0xeaf6ff, 1.9, 36, 8, 10); add(new THREE.PlaneGeometry(50, 10), 0x1a2026, 1, 0, -6, 42);
    const g = new THREE.PMREMGenerator(renderer); scene.environment = g.fromScene(s, .03).texture; g.dispose();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x7fa0b4, .42));
    const sun = new THREE.DirectionalLight(0xfff4e6, .72); sun.position.set(-70, 150, 110); scene.add(sun);
    const rim = new THREE.DirectionalLight(0xbfeaff, .35); rim.position.set(90, 60, -80); scene.add(rim);
    return sun;
  }
};

// ---------- jointed arms ----------
// Positions are in the model's own units: 1360 = full height, x to the viewer's right, y towards the back, z up.
LOOK.S = 75 / 1360;
LOOK.ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x) };
LOOK.arms = (P, robot, rig) => {
  const V = (x, y, z) => new THREE.Vector3(x, z, -y), S = LOOK.S, LU = 117.9, LF = 183.8, mix = (a, b, t) => a + (b - a) * t, ease = LOOK.ease;
  const lerp3 = (a, b, t) => a.map((v, i) => mix(v, b[i], t)), blend = (a, b, t) => ({ w: lerp3(a.w, b.w, t), f: lerp3(a.f, b.f, t), n: lerp3(a.n, b.n, t), pole: lerp3(a.pole, b.pole, t) });
  const frame = (o, dir, ref) => { const y = dir.clone().normalize().negate(), z = ref.clone().addScaledVector(y, -ref.dot(y)).normalize(), x = y.clone().cross(z); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)) };
  const arm = k => {
    const s = k === 'R' ? 1 : -1, sh = V(232 * s, 20, 648), [up, fo, ha] = [0, 1, 2].map(() => { const g = new THREE.Group(); robot.add(g); return g });
    const put = (g, ...n) => n.forEach(x => P[x] && g.add(P[x])); put(up, 'upper_' + k); put(fo, 'elbow_' + k, 'sleeve_' + k, 'wrist_' + k); put(ha, 'hand_' + k);
    const item = new THREE.Group(); ha.add(item); (rig[k].item || []).forEach(n => item.add(P[n]));
    // w: wrist, f: where the fingers point, n: where the palm faces, pole: which way the elbow sticks out
    return { s, item, ha, set({ w, f, n, pole }) {
      let W = V(...w), d = W.clone().sub(sh), L = d.length(); const max = (LU + LF) * .998; if (L > max) { d.multiplyScalar(max / L); L = max; W = sh.clone().add(d) } d.normalize();
      const a = (LU * LU - LF * LF + L * L) / (2 * L), h = Math.sqrt(Math.max(0, LU * LU - a * a)), p = V(...pole); p.addScaledVector(d, -p.dot(d)).normalize();
      const E = sh.clone().addScaledVector(d, a).addScaledVector(p, h), out = p.clone().negate();
      up.position.copy(sh).multiplyScalar(S); frame(up, E.clone().sub(sh), out); fo.position.copy(E).multiplyScalar(S); frame(fo, W.clone().sub(E), out);
      ha.position.copy(W).multiplyScalar(S); frame(ha, V(...f), V(...n));
    } };
  };
  const R = arm('R'), L = arm('L'), ball = P.ball ? new THREE.Group() : null; if (ball) { ball.add(P.ball); robot.add(ball) }
  const rest = s => ({ w: [348 * s, 10, 380], f: [0, 0, -1], n: [0, -1, 0], pole: [.25 * s, 1, 0] }), HR = rig.R.hold || rest(1), HL = rig.L.hold || rest(-1);
  // a controller held in both hands, or a pancake that lives in the pan
  const group = names => { const g = new THREE.Group(); names.forEach(n => P[n] && g.add(P[n])); robot.add(g); return g };
  const pad = P.controller ? group(['controller', 'cpad', 'cbtn', 'cstick', 'clight']) : null, cake = P.pancake ? group(['pancake', 'pancaketop', 'butter']) : null, PAN = new THREE.Vector3(282 * S, -62 * S, 42 * S);
  const GRIP = [-74, -42]; // where a fist holds things, in the hand's own frame
  const C0 = [0, -338, 596], TILT = .5;
  const hold = (c, roll, k, mash = 0) => { const x = 205 * k, z = -38, f = [-.62 * k, -.78, .08], n = [-.12 * k, -.2, 1], co = Math.cos(roll), si = Math.sin(roll), R2 = (a, b) => [a * co - b * si, a * si + b * co], [px, pz] = R2(x, z), [fx, fz] = R2(f[0], f[2]), [nx, nz] = R2(n[0], n[2]); return { w: [c[0] + px, c[1] + 118, c[2] + pz], f: [fx, f[1], fz + mash], n: [nx, n[1], nz], pole: [.9 * k, .5, -.7] } };
  // a puck, baseball or soccer ball that lives on the floor
  const puck = P.puck ? group(['puck']) : P.bball ? group(['bball', 'bseam']) : P.sball ? group(['sball', 'spots']) : null, PUCK = P.bball ? [225, -345, 40] : P.sball ? [128, -305, 88] : [225, -392, 14];
  // a leg that can kick: it swings from the hip
  const HIP = [108, 0, 262], leg = P.leg_R ? group(['leg_R', 'shoe_R', 'sock_R']) : null; if (leg) { const h = V(...HIP).multiplyScalar(S); leg.children.forEach(m => m.position.copy(h).negate()); leg.position.copy(h) }
  const tip = u => itemPoint(new THREE.Vector3(u * S, -74 * S, 42 * S)), DISC = new THREE.Vector3(0, -206 * S, 34 * S);
  const spark = (b, p, rate, cs, v = 14, g = 14, k = 'star') => (b.fx = b.fx || []).push({ p, rate, cs, v, g, k });
  const B0 = rig.R.ball, RB = 104, TOP = [372, -235, 345], REL = 272;
  // the hand sits on the ball at c (a direction from the ball's middle)
  const onBall = (b, c, f, gap = 0) => { const l = Math.hypot(...f); f = f.map(v => v / l); R.set({ w: b.map((v, i) => v + c[i] * (RB + 23 + gap) - f[i] * 62), f, n: c.map(v => -v), pole: [.5, 1, -.2] }) };
  const CY = .62, GO = .5, env = (s, d, a = .4, z = a) => ease(s / a) * ease((d - s) / z);
  // where a point of the held thing is, and how to fly the thing on its own
  const itemPoint = p => { R.item.updateMatrix(); R.ha.updateMatrix(); return p.clone().applyMatrix4(R.item.matrix).applyMatrix4(R.ha.matrix) };
  const flyItem = (mid, at, q) => { const inv = R.ha.quaternion.clone().invert(); R.item.quaternion.copy(inv).multiply(q); R.item.position.copy(at).sub(mid.clone().applyQuaternion(q)).sub(R.ha.position).applyQuaternion(inv) };
  const CARD = new THREE.Vector3(0, -190 * S, 34 * S), FOOT = new THREE.Vector3(0, -58 * S, 97 * S), SPOUT = new THREE.Vector3(214 * S, -173 * S, 42 * S);
  const up = { w: [-425, -90, 770], f: [-.1, 0, 1], n: [0, -1, 0], pole: [-1, .3, -.8] };
  // each move: how long it lasts, and what it does s seconds in. r and l are the two arms; b is the body.
  // holding something upright: ux leans it outwards, uy leans it back
  const upr = (x, y, z, ux = 0, uy = 0) => ({ w: [x, y, z], f: [0, -1, uy], n: [-1, 0, ux], pole: [.7, 1, -.3] });
  const stick = (a, x, y, z) => { const f = [0, -Math.cos(a), Math.sin(a)]; return { w: [x + 42, y - f[1] * 74, z - f[2] * 74], f, n: [-1, 0, 0], pole: [.8, 1, -.2] } };
  const unit = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l) }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // the bat: w is the wrist, B is where the tip points, f is where the fingers point
  const batAt = (w, B, f, pole = [.8, .9, -.3]) => { B = unit(B); const n = unit(cross(f, B)); return { w, f: cross(B, n), n, pole, B } };
  const along = (keys, s) => { let i = 0; while (i < keys.length - 2 && s > keys[i + 1][0]) i++; const [t0, a] = keys[i], [t1, b, p] = keys[i + 1], q = Math.max(0, Math.min(1, (s - t0) / (t1 - t0))), u = p === 'in' ? q * q : p === 'out' ? 1 - (1 - q) ** 2 : p === 'line' ? q : ease(q); return a.map((v, k) => Array.isArray(v) ? lerp3(v, b[k], u) : mix(v, b[k], u)) };
  const fall = (q, h, up) => q < .62 ? h * (1 - (q / .62) ** 2) : up * Math.sin((q - .62) / .38 * Math.PI);
  const moves = {
    // dig in, swing, and it's going, going, gone
    bat: { d: 4.2, run(s, r, l, b) {
      const HB = cross(r.n, r.f), K = [[0, [r.w, HB, r.f]], [.6, [[392, -45, 668], [.28, .5, .82], [-.2, -1, .1]]], [.98, [[408, -5, 682], [.4, .62, .68], [-.2, -1, .2]]], [1.16, [[300, -262, 560], [.62, -.78, .02], [-.78, -.62, 0]], 'in'], [1.34, [[170, -272, 585], [-.6, -.8, .1], [-.8, .6, 0]], 'line'], [1.62, [[120, -265, 590], [-.95, -.3, .1], [-.3, .95, 0]], 'out'], [2.3, [[120, -265, 590], [-.95, -.3, .1], [-.3, .95, 0]]], [2.75, [[250, -290, 580], [.1, -.9, .45], [-.9, -.1, 0]]], [3.1, [[330, -220, 610], [.1, -.2, 1], [-.2, -1, 0]]], [3.6, [r.w, HB, r.f]]], k = along(K, s);
      const t = batAt(...k); r = { ...t, pole: [.8, .7, -.5] };
      b.turn = along([[0, [0]], [.6, [.42]], [1, [.55]], [1.34, [-.55], 'in'], [1.7, [-.7], 'out'], [2.6, [-.5]], [3.4, [0]]], s)[0]; b.dip = env(s - .2, .9, .4, .2) * .9; b.look = s < 1.2 ? -.5 * ease(s / .5) : -.2 * env(s - 1.2, 1.8, .2, .5); b.down = s > 1.2 ? -2.6 * env(s - 1.2, 1.7, .25, .4) : 0; b.hop = s > 2.2 ? Math.abs(Math.sin((s - 2.2) * 8)) * 3.2 * env(s - 2.2, 1.1, .1, .2) : 0;
      l = blend(l, { w: [-330, -150, 560], f: [.2, -.9, .3], n: [.6, 0, -.7], pole: [-.9, .8, -.2] }, env(s, 2, .5, .4)); l = blend(l, { ...up, w: [-440, -90, 760] }, env(s - 2.1, 1.5, .3, .4));
      const hit = 1.15, C = [468, -500, 566]; if (s < .72) { b.gone = s > .05; } else if (s < hit) { const q = (s - .72) / (hit - .72); b.puck = [mix(250, C[0], q), mix(-1900, C[1], q), mix(700, C[2], q) + 70 * Math.sin(q * Math.PI)] } else if (s < 3.3) { const q = s - hit; b.puck = [C[0] + q * 700, C[1] - q * 900 + q * q * 500, C[2] + q * 2100]; if (q > .85) { b.puck = null; b.gone = true } } else { const q = Math.min(1, (s - 3.3) / .6); b.puck = [PUCK[0], PUCK[1], PUCK[2] + fall(q, 900, 110)] }
      b.spin = -s * 9; b.after = () => { if (s > hit - .03 && s < hit + .16) spark(b, V(...C).multiplyScalar(S), 260, [0xffffff, 0xffe066, 0xff8a5c], 34, 40); if (s > 2.2 && s < 3.1) spark(b, V((Math.random() - .5) * 900, -100, 500 + Math.random() * 800).multiplyScalar(S), 26, [0xffe066, 0x35c8f5, 0xff6fb0], 14, 20) }; return [r, l];
    } },
    // step back, kick, and a new ball drops in
    kick: { d: 3.8, run(s, r, l, b) {
      const a = along([[0, [0]], [.55, [.85]], [.78, [-1.15], 'in'], [1, [-1.3], 'out'], [1.6, [0]]], s)[0], hit = .72; b.leg = a; const e = env(s, 1.6, .35, .5);
      b.lean = along([[0, [0]], [.55, [.12]], [.85, [-.2]], [1.6, [0]]], s)[0]; b.turn = along([[0, [0]], [.55, [.2]], [.85, [-.2]], [1.6, [0]]], s)[0]; b.down = s < .7 ? 1.6 * ease(s / .3) : -1.6 * env(s - .7, 1.6, .3, .5); b.look = .25 * env(s, 1.2, .3, .4); b.lift = .8 * env(s - .6, .5, .12, .3);
      l = blend(l, { w: [-470, -120, 640], f: [-.8, -.4, .2], n: [0, -.5, -.8], pole: [-.3, .8, -.6] }, e); r = blend(r, { w: [452, 110, 560], f: [.7, .4, -.2], n: [0, -.8, -.5], pole: [.4, .9, -.4] }, e);
      const y = env(s - 1.9, 1.7, .3, .4); l = blend(l, { ...up, w: [-440, -90, 765] }, y); r = blend(r, { w: [440, -90, 765], f: [.1, 0, 1], n: [0, -1, 0], pole: [1, .3, -.8] }, y); b.hop = y * Math.abs(Math.sin((s - 1.9) * 7)) * 4;
      if (s > hit && s < 2.7) { const q = s - hit; b.puck = [PUCK[0] - q * 420, PUCK[1] - q * 2300, PUCK[2] + q * 1500 - q * q * 500]; if (q > .8) { b.puck = null; b.gone = true } } else if (s >= 2.7) { const q = Math.min(1, (s - 2.7) / .7); b.puck = [PUCK[0], PUCK[1], PUCK[2] + fall(q, 950, 170)] }
      b.spin = s > hit && s < 2.7 ? -s * 14 : 0; b.after = () => { if (s > hit - .02 && s < hit + .14) spark(b, V(PUCK[0], PUCK[1] + 60, 90).multiplyScalar(S), 220, [0xffffff, 0xd6f5c8, 0xffe066], 30, 60) }; return [r, l];
    } },
    // flick it up and bounce it on your head, three times
    juggle: { d: 5.4, run(s, r, l, b) {
      const T = [1, 1.8, 2.6, 3.4], TOPZ = 1372 + 88, X = [0, -60]; let p = null, pop = 0; b.leg = along([[0, [0]], [.25, [.3]], [.42, [-.75], 'in'], [.9, [0]]], s)[0];
      if (s < .38) p = PUCK.slice(); else if (s < T[0]) { const q = (s - .38) / (T[0] - .38); p = [mix(PUCK[0], X[0], q), mix(PUCK[1] - 130 * Math.sin(q * Math.PI), X[1], q), mix(PUCK[2], TOPZ, q) + 560 * 4 * q * (1 - q) * .55] } else if (s < T[3]) { const i = T.findIndex((t, k) => s >= t && s < T[k + 1]), q = (s - T[i]) / .8; p = [X[0] + 18 * Math.sin(q * Math.PI) * (i % 2 ? -1 : 1), X[1], TOPZ + 4 * q * (1 - q) * 170] } else { const q = (s - T[3]) / .75; if (q < 1) p = [mix(X[0], PUCK[0], q), mix(X[1], PUCK[1], ease(q)) - 150 * Math.sin(q * Math.PI), mix(TOPZ, PUCK[2], q * q) + 160 * Math.sin(Math.min(1, q * 1.6) * Math.PI) * (1 - q)]; else { const u = Math.min(1, (s - T[3] - .75) / .4); p = [PUCK[0], PUCK[1], PUCK[2] + 110 * Math.sin(u * Math.PI)] } }
      for (const t of T) pop = Math.max(pop, env(s - t + .16, .4, .16, .24)); b.puck = p; b.spin = s * 5; b.lift = pop * 1.6 - .5; b.lift = Math.max(0, b.lift); p[2] += s > .9 && s < 3.5 ? b.lift / S * (pop > .6 ? 1 : 0) * .6 : 0; b.down = -2.2 * env(s - .5, 3.2, .3, .4); const e = env(s, 4.4, .4, .6);
      l = blend(l, { w: [-478, -60, 560 + pop * 60], f: [-.85, -.3, .1], n: [0, -.5, -.8], pole: [-.2, .9, -.5] }, e); r = blend(r, { w: [478, -60, 560 + pop * 60], f: [.85, -.3, .1], n: [0, -.5, -.8], pole: [.2, .9, -.5] }, e); b.after = () => T.forEach(t => { if (s > t && s < t + .1) spark(b, V(0, -60, 1380).multiplyScalar(S), 120, [0xffffff, 0xffe066], 16, 30) }); return [r, l];
    } },
    // toss the treat, then pull out another one
    treat: { d: 4.6, run(s, r, l, b) {
      const back = { w: [360, -10, 470], f: [0, -.7, -.7], n: [-1, 0, 0], pole: [.7, 1, -.2] }, out = { w: [372, -235, 560], f: [0, -1, .25], n: [-1, 0, 0], pole: [.8, .8, -.3] }, hide = { w: [420, 60, 450], f: [.2, .4, .9], n: [-1, 0, .2], pole: [.6, .6, -.6] };
      let a; if (s < .4) a = blend(r, back, ease(s / .4)); else if (s < .68) a = blend(back, out, ease((s - .4) / .28)); else if (s < 1.6) a = out; else if (s < 2.6) a = blend(out, hide, ease((s - 2) / .5)); else a = blend(hide, r, ease((s - 2.75) / .5)); r = a;
      b.look = .85 * env(s, 3, .4, .5); b.down = 1.5 * env(s, 3, .4, .5); b.lean = .07 * env(s, 2.6, .4, .5); b.pup = { hop: env(s - .72, .5, .22, .28), chew: s > 1.02 && s < 2.1 ? 1 : 0, wag: env(s, 4.2, .3, .6) }; l = blend(l, { w: [-385, -150, 600], f: [-.3, -.6, .6], n: [.5, -.3, .8], pole: [-.8, .9, -.3] }, env(s - 1, 2, .3, .5));
      const M = new THREE.Vector3(0, GRIP[0] * S, -GRIP[1] * S), q = (s - .6) / .42; if (q > 0 && s < 2.65) { if (q < 1) b.after = () => { const from = M.clone().applyQuaternion(R.ha.quaternion).add(R.ha.position), to = V(330, -470, 290).multiplyScalar(S), at = from.lerp(to, q); at.y += Math.sin(q * Math.PI) * 7; flyItem(M, at, new THREE.Quaternion().setFromEuler(new THREE.Euler(q * 7, 0, Math.PI / 2))) }; else R.item.scale.setScalar(.001) } return [r, l];
    } },
    spin: { d: 2.4 }, dribble: { d: 2 * GO + CY * 6 },
    flip: { d: 1.5, run(s, r, l, b) { const q = s / 1.5, u = Math.sin(q * Math.PI); R.item.position.y = -u * 11; R.item.rotation.y = ease(q) * Math.PI * 4; b.look = u * .8; b.down = -u } },
    // hide it, whip it out, wiggle, spin, cheer
    show: { d: 4.2, run(s, r, l, b) {
      const hide = { w: [420, 60, 470], f: [.2, .4, .9], n: [-.2, -1, 0], pole: [.6, .6, -.6] }, out = { w: [300, -268, 600], f: [.1, -.12, 1], n: [-.12, -1, 0], pole: [.8, .2, -1] };
      let a; if (s < .45) a = blend(r, hide, ease(s / .45)); else if (s < .8) { const q = (s - .45) / .35, o = 1 + 2.4 * (q - 1) ** 3 + 1.4 * (q - 1) ** 2; a = blend(hide, out, o) } else a = blend(out, r, ease((s - 3.7) / .5));
      const on = env(s - .6, 3.2, .3, .3), wig = env(s - .8, 1.1, .15, .2) * Math.sin(s * 19), bob = Math.abs(Math.sin((s - .8) * 5)) * env(s - .8, 2.8, .2, .3);
      a.w = a.w.slice(); a.w[0] += wig * 26; a.w[2] += bob * 22; a.f = a.f.slice(); a.f[0] += wig * .28; r = a;
      const sp = ease((s - 2) / .8); R.item.rotation.y = sp * Math.PI * 4; R.item.position.y = -Math.sin(sp * Math.PI) * 5; R.item.scale.setScalar(1 + on * .32);
      const c = { ...up, w: [-425, -80, 780 + bob * 30] }; l = blend(l, c, env(s - .75, 2.9, .3, .35)); b.hop = bob * 3.2; b.lean = on * .07; b.look = s < .5 ? -.25 * ease(s / .4) : on * .55; b.sparkle = s > .75 && s < 3.4 ? 1 : 0; return [r, l];
    } },
    // wind up, throw a spiral, then catch it as it comes back down
    throw: { d: 3.3, run(s, r, l, b) {
      const wind = { w: [452, 70, 735], f: [.1, .2, 1], n: [-.1, -1, .2], pole: [.8, .6, -.6] }, rel = { w: [330, -262, 640], f: [-.05, -1, .25], n: [0, -.25, -1], pole: [.8, .4, -.2] }, ready = { w: [395, -150, 560], f: [.25, -.8, .6], n: [-.6, -.5, .65], pole: [.7, 1, -.4] };
      let a; if (s < .55) a = blend(r, wind, ease(s / .55)); else if (s < .75) a = blend(wind, rel, ((s - .55) / .2) ** 1.5); else if (s < 1.5) a = blend(rel, ready, ease((s - 1) / .5)); else a = blend(ready, r, ease((s - 2.65) / .5));
      a.w = a.w.slice(); if (s > 2.55) a.w[2] -= 60 * Math.sin(Math.min(1, (s - 2.55) / .4) * Math.PI);
      l = blend(l, { w: [-300, -230, 560], f: [-.1, -1, .3], n: [.4, 0, 1], pole: [-.8, 1, -.3] }, env(s, 3.2, .4)); b.look = s < .75 ? .25 : env(s - .75, 1.9, .2, .2) * .3; b.down = -env(s - 1.2, 1.4, .3, .2) * 2.2; b.lean = s < .55 ? -.12 * ease(s / .5) : .16 * env(s - .55, .7, .12, .5);
      b.after = () => { if (s < .7 || s > 2.6) return; const q = (s - .7) / 1.9, hand = FOOT.clone().applyQuaternion(R.ha.quaternion).add(R.ha.position), from = V(330, -360, 650).multiplyScalar(S), far = V(150, -900, 2300).multiplyScalar(S), at = q < .5 ? from.clone().lerp(far, 1 - (1 - q * 2) ** 1.7) : far.clone().lerp(hand, (q * 2 - 1) ** 1.7);
        const dir = (q < .5 ? far.clone().sub(from) : hand.clone().sub(far)).normalize(), t = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir), roll = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), s * 26), Q = t.multiply(roll); if (q > .9) Q.slerp(R.ha.quaternion, (q - .9) * 10); flyItem(FOOT, at, Q) }; return [a, l];
    } },
    twirl: { d: 3, run(s, r, l, b) {
      const e = env(s, 3, .45), q = ease((s - .3) / 2), c = k => ({ w: [300 * k, -235, 640], f: [-.8 * k, -.5, .1], n: [-.4 * k, .9, 0], pole: [1.2 * k, .1, -.5] }), open = k => ({ w: [478 * k, -70, 720], f: [.8 * k, -.1, .5], n: [0, -.5, -1], pole: [.3 * k, .6, -1] });
      const o = env(s - 2.1, .9, .25, .3); r = blend(blend(r, c(1), e), open(1), o); l = blend(blend(l, c(-1), e), open(-1), o); b.turn = q * Math.PI * 6; b.lift = Math.sin(Math.min(1, s / 2.4) * Math.PI) * 2.6; b.lean = .22 * env(s - 2.2, .8, .3, .3); b.sparkle = s > .4 && s < 2.3 ? 2 : 0; return [r, l];
    } },
    fly: { d: 4, run(s, r, l, b) {
      const e = env(s - .45, 3.3, .45, .5), sq = env(s, .6, .25, .2); r = blend(r, { w: [262, -275, 655], f: [0, -1, .15], n: [0, 0, -1], pole: [1, .3, -.4] }, e); l = blend(l, { w: [-330, 130, 470], f: [-.2, .8, -.6], n: [1, 0, 0], pole: [-1, .4, .3] }, e);
      b.lift = e * (15 + Math.sin(s * 4) * 2.2) - sq * 1.2; b.lean = e * .62 - sq * .1; b.roll = e * Math.sin(s * 2.2) * .16; b.down = -e * 3.4; b.swoosh = e > .5 ? 1 : 0; return [r, l];
    } },
    flex: { d: 2.4, run(s, r, l, b) { const e = env(s, 2.4, .35), p = Math.sin(s * 8) * e; l = blend(l, { w: [-486, -50, 775], f: [.12, -.05, 1], n: [1, -.35, 0], pole: [-.3, .2, -1] }, e); r = { ...r, w: [r.w[0] - p * 22, r.w[1], r.w[2] + p * 18] }; l.w[0] += p * 22; l.w[2] += p * 18; b.hop = Math.abs(p) * 1.6; b.look = Math.sin(s * 2.6) * e * .9; return [r, l] } },
    // jab, jab, cross, duck, uppercut
    punch: { d: 4.2, run(s, r, l, b) {
      const seq = [[.35, -1], [.75, -1], [1.2, 1], [2.35, -1], [2.75, 1], [3.3, 1, 1]], hits = []; for (const [t0, k, up] of seq) { const p = env(s - t0, .36, .1, .2); if (p <= 0) continue; const to = up ? { w: [300 * k, -258, 748], f: [-.15 * k, -.25, 1], n: [-.2 * k, .9, .2], pole: [.5 * k, .2, -1] } : { w: [175 * k, -330, 665], f: [-.12 * k, -1, .05], n: [0, 0, -1], pole: [1 * k, .2, -.5] };
        if (k > 0) r = blend(r, to, p); else l = blend(l, to, p); b.turn -= k * .34 * p; b.hop += up ? 4 * p : 0; if (p > .85) hits.push(k) }
      const duck = env(s - 1.7, .5, .18, .2); b.lean = duck * .3; b.lift = -duck * .6; b.roll = Math.sin(s * 9) * .03; b.hop += Math.abs(Math.sin(s * 7)) * .9;
      b.after = () => hits.forEach(k => { const a = k > 0 ? R : L; spark(b, new THREE.Vector3(0, -150 * S, 0).applyQuaternion(a.ha.quaternion).add(a.ha.position), 70, [0xffe066, 0xffffff, 0xff8a5c], 34, 30) }); return [r, l];
    } },
    // a loop, a swoosh and a curtsy
    magic: { d: 3.6, run(s, r, l, b) { const e = env(s, 3.2, .4, .5), a = s * 5.2, c = env(s - 2.5, 1, .3, .35); r = blend(r, upr(405 + Math.cos(a) * 52, -190 + Math.sin(a) * 30, 640 + Math.sin(a) * 60, .25 + Math.cos(a) * .35, -.35), e * (1 - c)); l = blend(l, { w: [-450, -70, 520 + Math.sin(a) * 20], f: [-.8, -.4, .1], n: [0, -.6, -.8], pole: [-.3, 1, -.3] }, e); b.look = e * .5 * (1 - c); b.down = -e * 1.2 * (1 - c); b.lean = c * .2; b.after = () => e > .5 && spark(b, tip(238), 60, [0xffe066, 0xffffff, 0xff9ed0, 0xc9a6ff], 12, 16); return [r, l] } },
    // crank, crank, clunk
    fix: { d: 3.8, run(s, r, l, b) { const e = env(s, 3.6, .4, .45), a = .75 + Math.sin(s * 8) * .42; r = blend(r, { w: [372, -215, 505], f: [0, -Math.cos(a), -Math.sin(a)], n: [-1, 0, 0], pole: [.8, .8, -.2] }, e); l = blend(l, { w: [-330, -200, 520], f: [.2, -.9, .2], n: [.4, 0, -1], pole: [-.9, .8, -.2] }, e); b.gears = e; b.down = e * 1.4; b.look = e * .5; b.dip = e * (.5 + .5 * Math.sin(s * 8)); b.after = () => Math.sin(s * 8) > .6 && e > .6 && spark(b, tip(196), 70, [0xffd23f, 0xffffff, 0xff9a3c], 26, 60); return [r, l] } },
    // one small hop, very slowly
    float: { d: 5.6, run(s, r, l, b) { const q = Math.max(0, Math.min(1, (s - .4) / 4.6)), u = Math.sin(q * Math.PI), sq = env(s, .5, .25, .2) + env(s - 5, .5, .1, .35); b.lift = u * 21 - sq * .8; b.roll = Math.sin(q * Math.PI * 2) * .2; b.lean = -.16 * u + sq * .1; b.turn = Math.sin(q * Math.PI * 2) * .35; l = blend(l, { w: [-470, -60, 690], f: [-.8, -.2, .4], n: [0, -.5, -.8], pole: [-.2, .6, -1] }, u); r = { ...r, w: [r.w[0] + 18 * u, r.w[1], r.w[2] + 50 * u] }; b.down = -u * .8; b.dust = s > .35 && s < .6 || s > 5 && s < 5.2 ? 1 : 0; b.after = () => u > .2 && spark(b, new THREE.Vector3((Math.random() - .5) * 60, 20 + Math.random() * 70, (Math.random() - .5) * 40), 9, [0xffffff, 0xbfe4ff], 3, 0); return [r, l] } },
    // thump the staff, vanish, and pop back
    spell: { d: 4.2, run(s, r, l, b) { const up = env(s, 1, .55, .15), gone = ease((s - 1.25) / .16) * ease((2.9 - s) / .01), back = s > 2.6 ? Math.min(1, (s - 2.6) / .45) : 0; r = { ...r, w: [r.w[0], r.w[1] - 10 * up, r.w[2] + 85 * up] }; l = blend(l, { w: [-450, -120, 720], f: [-.4, -.3, 1], n: [0, -1, 0], pole: [-.6, .5, -.8] }, env(s, 1.3, .5, .2) + env(s - 2.75, 1.3, .3, .4)); b.scale = s < 1.25 ? 1 : s < 2.6 ? Math.max(.001, 1 - gone) : Math.max(.001, 1 + 2.7 * (back - 1) ** 3 + 1.7 * (back - 1) ** 2); b.turn = back ? (1 - ease(back)) * -4 : 0; b.poof = s > 1.2 && s < 1.42 || s > 2.56 && s < 2.74 ? 1 : 0; b.swirl = s > 1.3 && s < 2.6 ? 1 : 0; b.after = () => up > .3 && spark(b, tip(372), 60, [0x7dffb0, 0xffffff, 0xffe066], 16, 6); return [r, l] } },
    // point, creak, jackpot
    treasure: { d: 4.4, run(s, r, l, b) { const e = env(s, 1.6, .4, .5), hip = env(s - 1.5, 2.7, .4, .5); r = blend(r, upr(330, -215, 640, -1.1, -1.2), e); r.w[2] += 30 * env(s - 1.7, 1.6, .2, .3) * Math.abs(Math.sin(s * 8)); l = blend(l, { w: [-440, -90, 740], f: [-.2, -.1, 1], n: [0, -1, 0], pole: [-.8, .4, -.8] }, hip); b.look = -.9 * env(s, 2.6, .4, .5); b.down = env(s, 2.4, .4, .4) * 1.3; b.chest = env(s - .8, 3.4, .35, .4); b.coins = s > 1 && s < 2.4 ? 1 : 0; b.hop = hip * Math.abs(Math.sin((s - 1.6) * 8)) * 4; return [r, l] } },
    swish: { d: 2.6, run(s, r, l, b) { const e = env(s, 2.5, .35, .4), a = s * 6.5; r = blend(r, upr(400 + Math.sin(a) * 34, -215, 600 + Math.sin(a * 2) * 40, Math.sin(a) * 1.15, -.45), e); l = blend(l, { w: [-322, -95, 452], f: [.8, -.1, -.55], n: [.45, .7, .5], pole: [-1, .5, 0] }, e); b.roll = -Math.sin(a) * .07 * e; b.dip = Math.abs(Math.sin(a)) * e * .6; b.after = () => e > .5 && spark(b, tip(330), 34, [0xffffff, 0xdfe8f2], 6, 8); return [r, l] } },
    // spin the record and bounce to the beat
    mix: { d: 5, run(s, r, l, b) { const e = env(s, 4.8, .35, .45), beat = Math.abs(Math.sin(s * 6.6)), a = -(s < 1.2 ? s * 5 : s < 2.2 ? 6 + Math.sin((s - 1.2) * 22) * .9 : 6 + (s - 2.2) * 9); R.item.rotation.z = a * e; R.item.position.copy(DISC).sub(DISC.clone().applyEuler(R.item.rotation)); r = { ...r, w: [r.w[0], r.w[1], r.w[2] + beat * 22 * e] }; l = blend(l, { w: [-440, -90, 700 + beat * 80], f: [-.15, -.1, 1], n: [0, -1, 0], pole: [-.8, .4, -.8] }, e); b.hop = beat * 1.7 * e; b.down = beat * 1.5 * e; b.roll = Math.sin(s * 6.6) * .07 * e; b.lights = e; b.sparkle = 0; b.after = () => e > .5 && beat > .85 && spark(b, new THREE.Vector3((Math.random() - .5) * 70, 40 + Math.random() * 45, 10), 40, [0xff4fd8, 0x00e0cc, 0xffe066], 10, 8); return [r, l] } },
    // wind up, slap it, and a new puck drops in
    shoot: { d: 3.6, run(s, r, l, b) { const A = .35; let a = A; if (s < .7) a = mix(A, -.95, ease(s / .7)); else if (s < .95) a = mix(-.95, 1.15, ((s - .7) / .25) ** 1.4); else a = mix(1.15, A, ease((s - 1.3) / .7)); const k = Math.max(0, -a); r = stick(a, 330 + 50 * k, -185 + 20 * k, 470 + 20 * Math.abs(a - A)); l = blend(l, { w: [-430, -60, 560], f: [-.6, -.3, -.2], n: [0, -.4, -.9], pole: [-.4, 1, -.3] }, env(s, 2, .4, .5)); b.turn = s < .7 ? .28 * ease(s / .6) : mix(.28, -.3, ease((s - .7) / .25)) + .3 * ease((s - 1.4) / .6) + 0; b.lean = .1 * env(s - .6, .9, .15, .4); b.look = s < 1 ? .4 : 0; b.down = s < .9 ? 1.2 * ease(s / .4) : 0;
      const hit = .86; if (s > hit && s < 2.5) { const q = s - hit; b.puck = [PUCK[0] - q * 300, PUCK[1] - q * 2500, PUCK[2] + Math.max(0, q * 900 - q * q * 500)]; if (q > .8) b.puck = null } else if (s >= 2.5) { const q = Math.min(1, (s - 2.5) / .55), h = q < .6 ? 1 - (q / .6) ** 2 : .12 * Math.sin((q - .6) / .4 * Math.PI); b.puck = [PUCK[0], PUCK[1], PUCK[2] + h * 900] }
      b.gone = s > hit && s < 2.5 && !b.puck; b.after = () => s > hit - .02 && s < hit + .16 && spark(b, V(PUCK[0], PUCK[1], 30).multiplyScalar(S), 200, [0xffffff, 0xd8f0ff], 34, 60); return [r, l] } },
    // thumbs go wild, lean into the turns, then celebrate
    play: { d: 4.6, run(s, r, l, b) { const e = env(s, 3.5, .35), win = env(s - 3.3, 1.3, .25, .4), a = Math.sin(s * 3.1) * .42 * e, m = k => Math.sin(s * 27 + k) * .16 * e, c = [C0[0] + a * 70, C0[1] - 10 * e, C0[2] + 14 * e + Math.sin(s * 12) * 4 * e + win * 40]; b.pad = { c, roll: a }; b.roll = -a * .3; b.look = -a * .5; b.down = e * 1.1; b.hop = win * Math.abs(Math.sin(s * 9)) * 4; b.sparkle = win > .5 ? 2 : 0; b.lean = e * .05; return [hold(c, a, 1, m(0)), hold(c, a, -1, m(2))] } },
    // dip, flip, catch
    toss: { d: 2.3, run(s, r, l, b) { const dip = env(s, .42, .25, .15), up = env(s - .36, .3, .1, .2), land = env(s - 1.52, .4, .08, .3); r.w = r.w.slice(); r.f = r.f.slice(); r.w[2] += -46 * dip + 62 * up - 34 * land; r.w[1] -= 14 * up; r.f[1] += .16 * up; const q = Math.max(0, Math.min(1, (s - .5) / 1.05)); b.cake = { up: 4 * q * (1 - q) * 36, turn: ease(q) * Math.PI * 3, sq: land }; b.down = -4 * q * (1 - q) * 2.4; b.look = .5 * env(s, 2.3, .3); b.dip = dip * .6; l = { ...l, w: [l.w[0], l.w[1], l.w[2] + 26 * Math.sin(Math.min(1, q) * Math.PI)] }; b.steam = s > 1.5 && s < 1.75 ? 1 : 0; return [r, l] } },
    water: { d: 4.2, run(s, r, l, b) { const e = env(s, 4.2, .55), k = .5 * e; r = blend(r, { w: [326, -250, 690], f: [0, Math.sin(k), -Math.cos(k)], n: [-1, 0, 0], pole: [.8, .7, -.3] }, e); l = blend(l, { w: [-390, -120, 500], f: [-.5, -.5, .2], n: [0, -.5, -1], pole: [-.4, 1, -.4] }, e); b.look = e * .8; b.down = e * 1.3; b.lean = e * .06; b.pour = e > .9 ? 1 : 0; return [r, l] } }
  };
  return {
    moves, card: () => itemPoint(CARD), spout: () => itemPoint(SPOUT), cake: () => cake.position.clone(),
    // m: {t, idle, wave 0..1, j 0..1, act, s: seconds into the act}; returns how the body should react
    pose(m) {
      const t = m.t || 0, sway = Math.sin(t * 1.7) * (m.idle || 0), j = m.j || 0, body = { dip: 0, look: 0, down: 0, hop: 0, lean: 0, lift: 0, turn: 0, roll: 0 }, w = m.wave || 0, act = m.act;
      const q = Math.sin(t * 10), hail = { ...up, w: [-425 + 26 * q, -90, 770], f: [.28 * q - .1, 0, 1] };
      let l = blend(HL, hail, w), r = blend(HR, HR, 0); l.w[2] += sway * 5 + j * 90 * (1 - w); l.w[0] -= j * 60 * (1 - w); if (w > 0 && w < 1) l.f[0] -= .6 * Math.sin(w * Math.PI); r.w[2] += sway * 5 + j * 40;
      R.item.position.set(0, 0, 0); R.item.rotation.set(0, 0, 0); R.item.scale.setScalar(1);
      if (pad) { const c = [C0[0], C0[1], C0[2] + sway * 6 + j * 70]; body.pad = { c, roll: sway * .03 }; r = hold(c, sway * .03, 1); l = w > 0 ? blend(hold(c, sway * .03, -1), hail, w) : hold(c, sway * .03, -1) }
      if (act && moves[act].run) [r, l] = moves[act].run(m.s, r, l, body) || [r, l];
      L.set(l);
      if (pad) { const { c, roll } = body.pad; pad.position.copy(V(...c)).multiplyScalar(S); pad.rotation.set(TILT, 0, roll) }
      if (puck) { const p = body.puck || PUCK; puck.visible = !body.gone; puck.position.copy(V(...p)).multiplyScalar(S); puck.rotation.set(body.spin || 0, .5, 0) }
      if (leg) leg.rotation.x = body.leg || 0;
      if (!ball) { R.set(r);
        if (cake) { const k = body.cake || { up: 0, turn: 0, sq: 0 }; R.item.updateMatrix(); R.ha.updateMatrix(); cake.position.copy(PAN).applyMatrix4(R.ha.matrix); cake.position.y += .75 + k.up; cake.rotation.set(k.up > 1 ? k.turn * 2 / 1.5 : 0, .3, 0); cake.scale.set(1 + k.sq * .1, 1 - k.sq * .35, 1 + k.sq * .1) } body.after && body.after(); return body }
      let b = B0.slice(), c = [0, 0, -1], f = [-.12, -1, .1], gap = 0, sq = 1; b[2] += sway * 6 + j * 30;
      if (act === 'dribble') {
        const D = m.s, end = moves.dribble.d, out = D > end - GO, u = D < GO ? D / GO : out ? (end - D) / GO : 1;
        if (u < 1) { const e = ease(u), a = e * Math.PI, hop = Math.sin(u * Math.PI); b = lerp3(b, TOP, e); b[2] += 75 * hop; b[0] -= 62 * hop; c = [Math.sin(a), 0, -Math.cos(a)]; gap = 26 * hop }
        else {
          const p = ((D - GO) / CY) % 1, H = TOP[2], fl = RB; c = [0, 0, 1]; b = TOP.slice(); let hz = 0, z;
          if (p < .2) z = H - (H - REL) * (p / .2) ** 2;                                              // push
          else if (p < .45) { const q = (p - .2) / .25; z = mix(REL, fl, q * (.8 + .2 * q)) }            // fall
          else if (p < .5) { z = fl; sq = 1 - .17 * Math.sin((p - .45) / .05 * Math.PI); z -= RB * (1 - sq) } // bounce
          else if (p < .8) { const q = (p - .5) / .3; z = mix(fl, REL, 1 - (1 - q) ** 1.6) }              // rise
          else { const q = (p - .8) / .2; z = mix(REL, H, 1 - (1 - q) ** 2) }                             // meet the hand
          b[2] = z; if (p >= .2 && p < .8) { const q = (p - .2) / .6; hz = REL - 26 * Math.sin(Math.min(1, q * 1.5) * Math.PI) + 14 * q * (1 - q) - z }
          const press = p < .2 ? p / .2 : p < .5 ? 1 - (p - .2) / .3 : 0; body.dip = press; f = [-.1, -1, .22 - .35 * press]; gap = Math.max(0, hz);
        }
        const k = Math.min(1, u * 1.2); body.look = k; body.down = k; ball.rotation.x = -Math.max(0, D - GO) * 1.6;
      } else ball.rotation.set(0, 0, 0);
      if (act === 'spin') { const d = moves.spin.d, u = env(m.s, d, .3); b[2] += 22 * u; gap = 12 * u; ball.rotation.y = ease(m.s / d) * Math.PI * 12; body.look = u * .7 }
      ball.position.copy(V(...b)).multiplyScalar(S); ball.scale.set(1 + (1 - sq) * .5, sq, 1 + (1 - sq) * .5); onBall(b, c, f, gap);
      return body;
    }
  };
};
LOOK.rigs = {
  original: { R: {}, L: {} },
  basketball: { R: { ball: [372, -165, 590] }, L: {} },
  'card-collector': { R: { hold: { w: [398, -205, 548], f: [.1, .1, 1], n: [-.22, -1, .08], pole: [.5, .5, -1] }, item: ['card', 'cardblue', 'cardstar', 'cardbar'] }, L: {} },
  football: { R: { hold: { w: [424, -62, 500], f: [.62, -.78, .1], n: [-.78, -.6, -.1], pole: [.6, 1, -.3] }, item: ['football', 'fstripes', 'laces'] }, L: {} },
  superhero: { R: { hold: { w: [486, -50, 775], f: [-.12, -.05, 1], n: [-1, -.35, 0], pole: [.3, .2, -1] } }, L: { hold: { w: [-322, -95, 452], f: [.8, -.1, -.55], n: [.45, .7, .5], pole: [-1, .5, 0] } } },
  dancer: { R: { hold: { w: [455, -50, 775], f: [.25, 0, 1], n: [-.3, -1, 0], pole: [.4, .2, -1] } }, L: { hold: { w: [-432, -70, 510], f: [-.8, -.4, -.25], n: [0, -.6, -.8], pole: [-.3, 1, -.4] } } },
  gamer: { R: {}, L: {} },
  fighter: { R: { hold: { w: [268, -236, 612], f: [-.12, -.45, .95], n: [-.35, .9, .35], pole: [.7, .4, -.8] }, item: ['cuff_R'] }, L: { hold: { w: [-280, -228, 588], f: [.12, -.5, .9], n: [.35, .85, .4], pole: [-.7, .4, -.8] }, item: ['cuff_L'] } },
  princess: { R: { hold: { w: [396, -130, 525], f: [0, -1, -.15], n: [-1, 0, .22], pole: [.6, 1, -.3] }, item: ['wandstick', 'wandstar'] }, L: { hold: { w: [-424, -60, 455], f: [-.75, -.3, -.5], n: [.2, -.6, -.7], pole: [-.3, 1, -.4] } } },
  engineer: { R: { hold: { w: [398, -130, 525], f: [0, -1, -.1], n: [-1, 0, .2], pole: [.6, 1, -.3] }, item: ['wrench'] }, L: {} },
  astronaut: { R: { hold: { w: [412, -76, 462], f: [0, -1, 0], n: [-1, 0, 0], pole: [.6, 1, -.2] }, item: ['flagpole', 'flagcloth', 'flagstar'] }, L: {} },
  wizard: { R: { hold: { w: [418, -92, 462], f: [0, -1, 0], n: [-1, 0, 0], pole: [.6, 1, -.2] }, item: ['staffpole', 'orb'] }, L: {} },
  pirate: { R: { hold: { w: [402, -130, 520], f: [0, -1, -.15], n: [-1, 0, .25], pole: [.6, 1, -.3] }, item: ['blade', 'hilt'] }, L: {} },
  dj: { R: { hold: { w: [400, -205, 545], f: [.1, .1, 1], n: [-.22, -1, .08], pole: [.5, .5, -1] }, item: ['record', 'label', 'labeldot'] }, L: { hold: { w: [-424, -60, 470], f: [-.75, -.3, -.5], n: [.2, -.6, -.7], pole: [-.3, 1, -.4] } } },
  baseball: { R: { hold: { w: [404, -120, 500], f: [0, -1, -.12], n: [-1, 0, .1], pole: [.6, 1, -.3] }, item: ['bat', 'batgrip'] }, L: {} },
  soccer: { R: {}, L: { hold: { w: [-322, -95, 452], f: [.8, -.1, -.55], n: [.45, .7, .5], pole: [-1, .5, 0] } } },
  veterinarian: { R: { hold: { w: [396, -190, 520], f: [0, -1, .1], n: [-1, 0, 0], pole: [.6, 1, -.3] }, item: ['bone'] }, L: {} },
  hockey: { R: { hold: { w: [372, -115.5, 444.6], f: [0, -.939, .343], n: [-1, 0, 0], pole: [.8, 1, -.2] }, item: ['hstick', 'tape', 'butt'] }, L: {} },
  chef: { R: { hold: { w: [386, -78, 560], f: [0, 0, -1], n: [-1, 0, 0], pole: [.6, 1, -.2] }, item: ['pan', 'panhandle'] }, L: { hold: { w: [-392, -120, 560], f: [0, -1, .1], n: [1, .1, 0], pole: [-.7, 1, -.3] }, item: ['spatstick', 'spatula'] } },
  gardener: { R: { hold: { w: [378, -120, 520], f: [0, 0, -1], n: [-1, 0, 0], pole: [.6, 1, -.2] }, item: ['can'] }, L: {} }
};
LOOK.unpack = async url => { const raw = atob((await (await fetch(url)).json()).glb), bin = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) bin[i] = raw.charCodeAt(i); return new Promise((ok, no) => new THREE.GLTFLoader().parse(bin.buffer, '', ok, no)) };
LOOK.paint = m => { if (m.name === 'glass') { Object.assign(m, { side: THREE.FrontSide, transparent: true, opacity: .2, depthWrite: false, metalness: 0, roughness: .08, envMapIntensity: 1.2 }); return } m.side = THREE.DoubleSide; Object.assign(m, m.name === 'silver' ? { ...LOOK.silver, color: new THREE.Color(LOOK.silver.color) } : LOOK.plastic); if (m.name === 'glow') { m.emissive = m.color.clone(); m.emissiveIntensity = .5 } };
