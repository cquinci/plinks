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
  const C0 = [0, -338, 596], TILT = .5;
  const hold = (c, roll, k, mash = 0) => { const x = 205 * k, z = -38, f = [-.62 * k, -.78, .08], n = [-.12 * k, -.2, 1], co = Math.cos(roll), si = Math.sin(roll), R2 = (a, b) => [a * co - b * si, a * si + b * co], [px, pz] = R2(x, z), [fx, fz] = R2(f[0], f[2]), [nx, nz] = R2(n[0], n[2]); return { w: [c[0] + px, c[1] + 118, c[2] + pz], f: [fx, f[1], fz + mash], n: [nx, n[1], nz], pole: [.9 * k, .5, -.7] } };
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
  const moves = {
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
    // thumbs go wild, lean into the turns, then celebrate
    play: { d: 4.6, run(s, r, l, b) { const e = env(s, 3.5, .35), win = env(s - 3.3, 1.3, .25, .4), a = Math.sin(s * 3.1) * .42 * e, m = k => Math.sin(s * 27 + k) * .16 * e, c = [C0[0] + a * 70, C0[1] - 10 * e, C0[2] + 14 * e + Math.sin(s * 12) * 4 * e + win * 40]; b.pad = { c, roll: a }; b.roll = -a * .3; b.look = -a * .5; b.down = e * 1.1; b.hop = win * Math.abs(Math.sin(s * 9)) * 4; b.sparkle = win > .5 ? 2 : 0; b.lean = e * .05; return [hold(c, a, 1, m(0)), hold(c, a, -1, m(2))] } },
    // dip, flip, catch
    toss: { d: 2.3, run(s, r, l, b) { const dip = env(s, .42, .25, .15), up = env(s - .36, .3, .1, .2), land = env(s - 1.52, .4, .08, .3); r.w = r.w.slice(); r.f = r.f.slice(); r.w[2] += -46 * dip + 62 * up - 34 * land; r.w[1] -= 14 * up; r.f[1] += .16 * up; const q = Math.max(0, Math.min(1, (s - .5) / 1.05)); b.cake = { up: 4 * q * (1 - q) * 36, turn: ease(q) * Math.PI * 3, sq: land }; b.down = -4 * q * (1 - q) * 2.4; b.look = .5 * env(s, 2.3, .3); b.dip = dip * .6; l = { ...l, w: [l.w[0], l.w[1], l.w[2] + 26 * Math.sin(Math.min(1, q) * Math.PI)] }; b.steam = s > 1.5 && s < 1.75 ? 1 : 0; return [r, l] } },
    water: { d: 4.2, run(s, r, l, b) { const e = env(s, 4.2, .55), k = .95 * e; r = blend(r, { w: [352, -170, 590], f: [0, Math.sin(k), -Math.cos(k)], n: [-1, 0, 0], pole: [.8, .7, -.3] }, e); l = blend(l, { w: [-390, -120, 500], f: [-.5, -.5, .2], n: [0, -.5, -1], pole: [-.4, 1, -.4] }, e); b.look = e * .8; b.down = e * 1.3; b.lean = e * .06; b.pour = e > .9 ? 1 : 0; return [r, l] } }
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
  basketball: { R: { ball: [372, -165, 590] }, L: {} },
  'card-collector': { R: { hold: { w: [398, -205, 548], f: [.1, .1, 1], n: [-.22, -1, .08], pole: [.5, .5, -1] }, item: ['card', 'cardblue', 'cardstar', 'cardbar'] }, L: {} },
  football: { R: { hold: { w: [424, -62, 500], f: [.62, -.78, .1], n: [-.78, -.6, -.1], pole: [.6, 1, -.3] }, item: ['football', 'fstripes', 'laces'] }, L: {} },
  superhero: { R: { hold: { w: [486, -50, 775], f: [-.12, -.05, 1], n: [-1, -.35, 0], pole: [.3, .2, -1] } }, L: { hold: { w: [-322, -95, 452], f: [.8, -.1, -.55], n: [.45, .7, .5], pole: [-1, .5, 0] } } },
  dancer: { R: { hold: { w: [455, -50, 775], f: [.25, 0, 1], n: [-.3, -1, 0], pole: [.4, .2, -1] } }, L: { hold: { w: [-432, -70, 510], f: [-.8, -.4, -.25], n: [0, -.6, -.8], pole: [-.3, 1, -.4] } } },
  gamer: { R: {}, L: {} },
  chef: { R: { hold: { w: [386, -78, 560], f: [0, 0, -1], n: [-1, 0, 0], pole: [.6, 1, -.2] }, item: ['pan', 'panhandle'] }, L: { hold: { w: [-392, -120, 560], f: [0, -1, .1], n: [1, .1, 0], pole: [-.7, 1, -.3] }, item: ['spatstick', 'spatula'] } },
  gardener: { R: { hold: { w: [378, -120, 520], f: [0, 0, -1], n: [-1, 0, 0], pole: [.6, 1, -.2] }, item: ['can'] }, L: {} }
};
LOOK.unpack = async url => { const raw = atob((await (await fetch(url)).json()).glb), bin = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) bin[i] = raw.charCodeAt(i); return new Promise((ok, no) => new THREE.GLTFLoader().parse(bin.buffer, '', ok, no)) };
LOOK.paint = m => { m.side = THREE.DoubleSide; Object.assign(m, m.name === 'silver' ? { ...LOOK.silver, color: new THREE.Color(LOOK.silver.color) } : LOOK.plastic); if (m.name === 'glow') { m.emissive = m.color.clone(); m.emissiveIntensity = .5 } };
