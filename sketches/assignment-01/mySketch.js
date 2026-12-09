// ============================================================
//  Assignment #1 — Locating Place | Space
//  Translating a partner's written description of an early
//  morning ocean into code.
//
//  Week 2 vocabulary only: 2D primitives, fill(), stroke(),
//  blendMode(), translate(), rotate(), push(), pop().
// ============================================================

function setup() {
  createCanvas(800, 600);
  angleMode(DEGREES);   // rotate() takes degrees instead of radians
  noStroke();
  noLoop();             // a still image, drawn once
}

function draw() {

  // ---------- SKY : y = 0 to 300 ----------
  // Cool blue-grey at the top, warming downward through dusty
  // grey and soft purple into peach, then off-white at the
  // horizon. The horizon lands at y = 300, so the canvas is
  // "split in the middle" as the description says.
  fill(108, 126, 148);  rect(0,   0, 800, 21);
  fill(118, 132, 152);  rect(0,  20, 800, 21);
  fill(128, 137, 155);  rect(0,  40, 800, 21);
  fill(138, 142, 158);  rect(0,  60, 800, 21);
  fill(148, 146, 160);  rect(0,  80, 800, 21);
  fill(157, 149, 161);  rect(0, 100, 800, 21);
  fill(166, 151, 162);  rect(0, 120, 800, 21);
  fill(175, 153, 163);  rect(0, 140, 800, 21);
  fill(184, 156, 163);  rect(0, 160, 800, 21);
  fill(194, 161, 164);  rect(0, 180, 800, 21);
  fill(204, 169, 165);  rect(0, 200, 800, 21);
  fill(214, 178, 167);  rect(0, 220, 800, 21);
  fill(225, 189, 173);  rect(0, 240, 800, 21);
  fill(236, 208, 190);  rect(0, 260, 800, 21);
  fill(247, 228, 210);  rect(0, 280, 800, 21);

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
  translate(140, 50);
  rotate(-5);
  fill(186, 196, 212, 70);
  ellipse(0, 0, 210, 30);
  ellipse(-76, 8, 124, 22);
  ellipse(74, 6, 134, 24);
  ellipse(-18, -14, 100, 24);
  pop();

  push();
  translate(420, 34);
  rotate(4);
  fill(190, 198, 213, 64);
  ellipse(0, 0, 240, 28);
  ellipse(-88, 8, 132, 20);
  ellipse(86, 6, 140, 22);
  ellipse(14, -13, 108, 22);
  pop();

  push();
  translate(690, 74);
  rotate(-4);
  fill(184, 194, 211, 66);
  ellipse(0, 0, 190, 28);
  ellipse(-68, 8, 112, 20);
  ellipse(66, 6, 120, 22);
  pop();

  push();
  translate(230, 138);
  rotate(-3);
  fill(198, 196, 208, 56);
  ellipse(0, 0, 220, 24);
  ellipse(-80, 7, 124, 18);
  ellipse(78, 5, 130, 20);
  ellipse(-6, -11, 98, 20);
  pop();

  push();
  translate(540, 160);
  rotate(3);
  fill(202, 196, 207, 52);
  ellipse(0, 0, 230, 22);
  ellipse(-84, 6, 128, 16);
  ellipse(82, 5, 134, 18);
  pop();

  push();
  translate(300, 228);
  rotate(-2);
  fill(214, 202, 203, 40);
  ellipse(0, 0, 250, 18);
  ellipse(-92, 5, 134, 14);
  ellipse(90, 4, 140, 14);
  pop();

  push();
  translate(646, 250);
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
  translate(152, 68);
  rotate(-5);
  fill(76, 52, 32, 95);
  ellipse(0, 0, 180, 11);
  ellipse(-62, 3, 100, 8);
  pop();

  push();
  translate(242, 152);
  rotate(-3);
  fill(80, 56, 34, 100);
  ellipse(0, 0, 196, 10);
  ellipse(-70, 3, 110, 8);
  pop();

  push();
  translate(414, 24);
  rotate(4);
  fill(56, 54, 56, 75);
  ellipse(0, 0, 200, 10);
  ellipse(76, 2, 108, 8);
  pop();

  push();
  translate(308, 240);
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
  fill(153, 141, 130);  rect(0, 300, 800, 21);
  fill(138, 122, 111);  rect(0, 320, 800, 21);
  fill(124, 104,  95);  rect(0, 340, 800, 21);
  fill(111,  93,  87);  rect(0, 360, 800, 21);
  fill(100,  83,  81);  rect(0, 380, 800, 21);
  fill( 90,  75,  76);  rect(0, 400, 800, 21);
  fill( 81,  69,  72);  rect(0, 420, 800, 21);
  fill( 74,  64,  68);  rect(0, 440, 800, 21);
  fill( 66,  60,  65);  rect(0, 460, 800, 21);
  fill( 60,  57,  62);  rect(0, 480, 800, 21);
  fill( 55,  54,  59);  rect(0, 500, 800, 21);
  fill( 49,  50,  56);  rect(0, 520, 800, 21);
  fill( 44,  47,  53);  rect(0, 540, 800, 21);
  fill( 38,  43,  49);  rect(0, 560, 800, 21);
  fill( 33,  39,  46);  rect(0, 580, 800, 21);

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

  // ---------- MAN ON THE PADDLE BOARD : left side ----------
  // One push() / translate() / rotate() / pop() places the whole
  // figure and tilts board and rider together, so they stay
  // attached. He "drifts," so the paddle is nearly upright with
  // the blade only resting in the water — no stroke in progress.
  push();
  translate(206, 434);
  rotate(-3);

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
  rotate(9);                       // nearly upright: he is drifting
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
  ellipse(200, 458, 112, 4);
  ellipse(208, 468, 78, 3);
  ellipse(196, 477, 50, 3);
}