let oceanGrain;

// ============================================================
//  Assignment #1 — Locating Place | Space
//  Translating a partner's written description of an early
//  morning ocean into code.
//
//  Animated portfolio revision with Codex assistance.
//  Original still preserved separately. Added millis(), sin(), loops and pointer input.
//  Original vocabulary: 2D primitives, fill(), stroke(),
//  blendMode(), translate(), rotate(), push(), pop().
// ============================================================

function setup() {
  createCanvas(800, 600);
  angleMode(DEGREES);   // rotate() takes degrees instead of radians
  noStroke();
  pixelDensity(1);
  oceanGrain = createGraphics(800, 600);
  oceanGrain.pixelDensity(1);
  oceanGrain.noStroke();
  randomSeed(81);
  for (let i = 0; i < 28000; i++) {
    oceanGrain.fill(random() > 0.5 ? 255 : 0, 16);
    oceanGrain.rect(random(800), random(600), 1, 1);
  }
  frameRate(30);        // redraw continuously for the animated revision
}

function draw() {
  // Animation phase is based on elapsed time, not the number of frames.
  let t = millis() / 1000;
  let breeze = map(constrain(mouseX, 0, width), 0, width, 0.6, 1.6);
  let drift = sin(t * 12) * 15;
  let bob = sin(t * 42) * 3;
  noStroke();

  // ---------- SKY : y = 0 to 300 ----------
  // Cool blue-grey at the top, warming downward through dusty
  // grey and soft purple into peach, then off-white at the
  // horizon. The horizon lands at y = 300, so the canvas is
  // "split in the middle" as the description says.
  // Smooth dusk-to-peach atmosphere, with a soft bloom above the horizon.
  drawDawnSky(t);

  // ---------- MORNING LIGHT LOW IN THE SKY ----------
  // The description says the sun "hits some faces" of the clouds
  // but never says the sun is visible, so there is no sun disc.
  // SCREEN can only brighten, never darken.
  blendMode(SCREEN);
  fill(54, 38, 24, 80);  ellipse(330, 300, 760, 190);
  fill(56, 40, 26, 65);  ellipse(330, 296, 380, 100);
  blendMode(BLEND);

  // ---------- CLOUD MASSES ----------
  // Each cloud is a small group of stretched ellipses, wrapped in
  // push() / translate() / rotate() / pop() so the whole group
  // tilts a few degrees. That tilt is what keeps them from
  // reading as flat horizontal ovals.
  // MULTIPLY makes every overlap slightly denser, which builds
  // soft edges automatically.
  blendMode(MULTIPLY);

  push();
  translate(140 + sin(t * 5) * 20 * breeze, 50);
  rotate(-5);
  fill(186, 196, 212, 70);
  ellipse(0, 0, 210, 30);
  ellipse(-76, 8, 124, 22);
  ellipse(74, 6, 134, 24);
  ellipse(-18, -14, 100, 24);
  pop();

  push();
  translate(420 + sin(t * 5 + 40) * 15 * breeze, 34);
  rotate(4);
  fill(190, 198, 213, 64);
  ellipse(0, 0, 240, 28);
  ellipse(-88, 8, 132, 20);
  ellipse(86, 6, 140, 22);
  ellipse(14, -13, 108, 22);
  pop();

  push();
  translate(690 + sin(t * 5 + 90) * 18 * breeze, 74);
  rotate(-4);
  fill(184, 194, 211, 66);
  ellipse(0, 0, 190, 28);
  ellipse(-68, 8, 112, 20);
  ellipse(66, 6, 120, 22);
  pop();

  push();
  translate(230 + sin(t * 4 + 25) * 13 * breeze, 138);
  rotate(-3);
  fill(198, 196, 208, 56);
  ellipse(0, 0, 220, 24);
  ellipse(-80, 7, 124, 18);
  ellipse(78, 5, 130, 20);
  ellipse(-6, -11, 98, 20);
  pop();

  push();
  translate(540 + sin(t * 4 + 60) * 12 * breeze, 160);
  rotate(3);
  fill(202, 196, 207, 52);
  ellipse(0, 0, 230, 22);
  ellipse(-84, 6, 128, 16);
  ellipse(82, 5, 134, 18);
  pop();

  push();
  translate(300 + sin(t * 3 + 30) * 9 * breeze, 228);
  rotate(-2);
  fill(214, 202, 203, 40);
  ellipse(0, 0, 250, 18);
  ellipse(-92, 5, 134, 14);
  ellipse(90, 4, 140, 14);
  pop();

  push();
  translate(646 + sin(t * 3 + 80) * 8 * breeze, 250);
  rotate(3);
  fill(216, 204, 203, 34);
  ellipse(0, 0, 200, 16);
  ellipse(-72, 4, 114, 12);
  pop();

  blendMode(BLEND);

  // ---------- LIT CLOUD FACES ----------
  // The literal line in the description: "sun hitting on SOME
  // faces." Only some. These highlights sit on the undersides,
  // and only on clouds toward the left and toward the horizon,
  // so the light reads as coming from one place.
  blendMode(SCREEN);

  push();
  translate(152 + sin(t * 5) * 20 * breeze, 68);
  rotate(-5);
  fill(76, 52, 32, 95);
  ellipse(0, 0, 180, 11);
  ellipse(-62, 3, 100, 8);
  pop();

  push();
  translate(242 + sin(t * 4 + 25) * 13 * breeze, 152);
  rotate(-3);
  fill(80, 56, 34, 100);
  ellipse(0, 0, 196, 10);
  ellipse(-70, 3, 110, 8);
  pop();

  push();
  translate(414 + sin(t * 5 + 40) * 15 * breeze, 24);
  rotate(4);
  fill(56, 54, 56, 75);
  ellipse(0, 0, 200, 10);
  ellipse(76, 2, 108, 8);
  pop();

  push();
  translate(308 + sin(t * 3 + 30) * 9 * breeze, 240);
  rotate(-2);
  fill(84, 58, 34, 85);
  ellipse(0, 0, 220, 8);
  pop();

  blendMode(BLEND);

  // ---------- OCEAN : y = 300 to 600 ----------
  // "Reflecting the sky's colors." Each band below is a sky band
  // from the mirrored position above the horizon, made much
  // darker. So the water starts as darkened off-white and ends
  // as darkened blue-grey — the same color family as the sky,
  // but clearly deeper and cooler.
  drawLayeredOcean(t, breeze);

  // One thin warm line where the two halves meet
  stroke(238, 216, 196, 190);
  strokeWeight(1);
  line(0, 300, 800, 300);
  noStroke();

  // ---------- DISTANT CLIFF : right side ----------
  // "Starts at the horizon." It is far away, so it stays pale
  // and low-contrast, almost dissolved into the haze.
  fill(186, 178, 180, 150);
  triangle(608, 300, 652, 274, 700, 300);

  fill(158, 152, 162, 215);
  quad(674, 300, 700, 258, 800, 234, 800, 300);
  triangle(700, 258, 726, 246, 742, 262);

  fill(243, 224, 206, 80);          // haze at the base
  ellipse(724, 296, 280, 20);

  fill(30, 36, 42, 90);             // short reflection
  ellipse(744, 308, 180, 6);
  ellipse(758, 316, 140, 4);

  // Added animation: small current lines travel sideways and rise/fall gently.
  // The regular formulas keep the motion stable instead of randomizing every frame.
  for (let i = 0; i < 58; i++) {
    let waterY = 312 + (i * 37) % 275;
    let waterX = ((i * 137 + t * (5 + i % 4) * breeze) % 940) - 70;
    let perspective = map(waterY, 300, 600, 0.25, 1);
    let shimmer = 25 + 18 * sin(t * 33 + i * 41);
    stroke(224, 201, 188, shimmer);
    strokeWeight(perspective);
    let waveY = waterY + sin(t * 30 + i * 25) * 2 * perspective;
    line(waterX, waveY, waterX + (18 + i % 40) * perspective, waveY);
  }
  noStroke();

  // ---------- REFLECTIONS ON THE WATER ----------
  // "Minimal current," so these are thin slivers, not ovals.
  // They cluster under the brightest part of the sky, and widen
  // and fade as they come toward the viewer. Each is tilted a
  // degree or two so the column never looks like a ladder.
  blendMode(SCREEN);

  push();  translate(330, 312);  rotate(-1);  fill(90, 64, 44, 92);  ellipse(0, 0,  90, 3);  pop();
  push();  translate(340, 328);  rotate(1);   fill(84, 60, 40, 80);  ellipse(0, 0, 140, 4);  pop();
  push();  translate(318, 350);  rotate(2);   fill(78, 56, 38, 70);  ellipse(0, 0, 190, 4);  pop();
  push();  translate(348, 380);  rotate(-2);  fill(72, 50, 36, 60);  ellipse(0, 0, 240, 5);  pop();
  push();  translate(312, 418);  rotate(1);   fill(64, 46, 32, 50);  ellipse(0, 0, 290, 5);  pop();
  push();  translate(352, 470);  rotate(-1);  fill(54, 40, 30, 38);  ellipse(0, 0, 340, 6);  pop();

  push();  translate(580, 348);  rotate(1);   fill(40, 50, 68, 58);  ellipse(0, 0, 140, 3);  pop();
  push();  translate(140, 364);  rotate(-2);  fill(40, 50, 68, 54);  ellipse(0, 0, 110, 3);  pop();
  push();  translate(660, 440);  rotate(2);   fill(34, 44, 62, 42);  ellipse(0, 0, 210, 4);  pop();
  push();  translate(130, 508);  rotate(-1);  fill(32, 42, 60, 34);  ellipse(0, 0, 230, 4);  pop();

  blendMode(BLEND);

  // ---------- MINIMAL CURRENT ----------
  // A few very thin arcs, because the water is calm.
  noFill();
  strokeWeight(1);
  stroke(150, 140, 134, 55);
  arc(190, 346, 150, 10, 10, 170);
  arc(480, 382, 180, 12, 10, 170);
  stroke(130, 128, 130, 45);
  arc(280, 462, 230, 14, 10, 170);
  arc(590, 520, 250, 16, 10, 170);
  noStroke();

  // A spreading wake connects the board to the moving water.
  drawBoardWake(206 + drift, 455 + bob, t);

  // ---------- MAN ON THE PADDLE BOARD : left side ----------
  // One push() / translate() / rotate() / pop() places the whole
  // figure and tilts board and rider together, so they stay
  // attached. He "drifts," so the paddle is nearly upright with
  // the blade only resting in the water — no stroke in progress.
  push();
  translate(206 + drift, 434 + bob);
  rotate(-3 + sin(t * 36) * 1.5);

  fill(24, 28, 36, 120);           // shadow under the board
  ellipse(6, 24, 176, 15);

  fill(118, 106, 104);             // board, shaded side
  ellipse(0, 18, 164, 15);
  fill(222, 202, 186);             // board, lit deck
  ellipse(-6, 15, 144, 8);

  stroke(38, 44, 56);              // legs
  strokeWeight(5);
  line(-8, -14, -6, 13);
  line(6, -14, 8, 13);

  noStroke();
  fill(40, 46, 58);                // torso
  triangle(-14, -50, 11, -50, 2, -11);
  fill(36, 42, 54);                // head
  circle(-1, -60, 17);

  stroke(38, 44, 56);              // arms, relaxed
  strokeWeight(4);
  line(-9, -43, 10, -36);
  line(5, -45, 13, -34);

  push();                          // nested push, for the paddle
  translate(12, -40);
  rotate(9 + sin(t * 38) * 11);    // a gentle paddle sway
  stroke(62, 52, 46);
  strokeWeight(4);
  line(0, -22, 0, 58);
  noStroke();
  fill(34, 40, 52);
  ellipse(0, 62, 9, 22);           // blade at the surface
  pop();

  pop();

  // His reflection: thin, broken, dark — not a mirror
  fill(24, 28, 36, 110);
  ellipse(200 + drift, 458 + bob, 112 + sin(t * 40) * 12, 4);
  ellipse(208 + drift, 468 + bob, 78 + sin(t * 40 + 40) * 9, 3);
  ellipse(196 + drift, 477 + bob, 50 + sin(t * 40 + 80) * 6, 3);
  drawDistantBirds(t);
  // A fixed grain layer gives texture without flickering random noise.
  image(oceanGrain, 0, 0);
}
// Atmosphere: interpolate a small palette rather than drawing flat color bands.
function drawDawnSky(t) {
  let sky = [color('#343c61'), color('#776c8b'), color('#c799a5'), color('#efbaa2'), color('#ffe2bd')];
  for (let y = 0; y < 300; y++) {
    let position = y / 300 * (sky.length - 1);
    let part = min(floor(position), sky.length - 2);
    stroke(lerpColor(sky[part], sky[part + 1], position - part));
    line(0, y, width, y);
  }
  noStroke();
  blendMode(SCREEN);
  for (let radius = 360; radius > 10; radius -= 8) {
    fill(110, 58, 34, 1.3);
    ellipse(325, 295, radius * 2.1, radius * 0.75);
  }
  blendMode(BLEND);
  // Fine drifting haze: individual bands have soft, translucent edges.
  for (let i = 0; i < 12; i++) {
    let mistX = 400 + sin(t * 3 + i * 21) * 45;
    fill(238, 195, 194, 2);
    ellipse(mistX, 270 + i * 2.4, 830 - i * 15, 15);
  }
}

function drawLayeredOcean(t, breeze) {
  let top = color('#c29d92'), bottom = color('#182436');
  for (let y = 300; y < height; y++) {
    let depth = (y - 300) / 300;
    stroke(lerpColor(top, bottom, pow(depth, 0.7)));
    line(0, y, width, y);
  }
  noFill();
  // Perspective increases the spacing, width and movement near the viewer.
  for (let row = 0; row < 75; row++) {
    let depth = row / 74;
    let baseY = 302 + pow(depth, 1.8) * 300;
    strokeWeight(0.5 + depth * 0.9);
    stroke(190, 179, 195, 8 + depth * 13);
    beginShape();
    for (let x = -10; x <= width + 10; x += 10) {
      let wave = sin(x * (0.7 - depth * 0.3) + t * 18 * breeze + row * 32);
      let smallerWave = sin(x * 1.2 - t * 12 + row * 17);
      vertex(x, baseY + wave * (0.4 + depth * 3) + smallerWave * depth);
    }
    endShape();
  }
  // A broken column of warm light: short marks avoid a solid painted stripe.
  randomSeed(32);
  blendMode(SCREEN);
  noStroke();
  for (let i = 0; i < 210; i++) {
    let depth = random();
    let y = 304 + pow(depth, 1.4) * 290;
    let spread = 12 + depth * 160;
    let x = 325 + random(-spread, spread) + sin(t * 22 + i * 31) * (2 + depth * 7);
    let alpha = (10 + 20 * sin(t * 30 + i * 51)) * (1 - depth * 0.65);
    fill(210, 138, 91, max(0, alpha));
    ellipse(x, y + sin(t * 19 + i * 13) * depth * 2, random(3, 22) * (0.2 + depth), 0.5 + depth);
  }
  blendMode(BLEND);
  noStroke();
}

function drawBoardWake(x, y, t) {
  noFill();
  for (let i = 0; i < 7; i++) {
    let phase = ((t * 0.22 + i / 7) % 1);
    stroke(221, 205, 191, (1 - phase) * 42);
    strokeWeight(0.6);
    ellipse(x + sin(t * 20) * phase * 8, y + phase * 13, 120 + phase * 155, 5 + phase * 21);
  }
  noStroke();
}

function drawDistantBirds(t) {
  noFill();
  strokeWeight(1);
  for (let i = 0; i < 5; i++) {
    let x = ((t * 6 + i * 26) % 1050) - 120;
    let y = 169 + i * 7 + sin(t * 14 + i * 60) * 5;
    let wing = sin(t * 180 + i * 47) * 3;
    stroke(73, 66, 86, 110);
    beginShape();vertex(x - 5, y + wing);vertex(x, y);vertex(x + 5, y + wing);endShape();
  }
  noStroke();
}
