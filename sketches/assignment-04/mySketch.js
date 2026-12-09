// Assignment 4: Exquisite Corpse
// Head: Pinky by Marcel
// Upper Body: QBQ by Isabella
// Lower Body: Jell by Wendy
//
// Mouse interaction:
// Move mouse = character, eyes, and sleeves respond
// Hold mouse = vinyl spins faster

let recordAngle = 0;

function setup() {
  createCanvas(400, 600);

  angleMode(DEGREES);
  rectMode(CENTER);
  strokeCap(ROUND);
}

function draw() {
  // --------------------
  // BACKGROUND
  // --------------------

  background(245, 240, 250);

  // Floor
  noStroke();
  fill(237, 229, 244);
  rect(200, 520, 400, 160);

  // Background bubbles
  fill(255, 255, 255, 140);
  circle(55, 130, 22);
  circle(345, 175, 14);
  circle(55, 430, 12);
  circle(335, 455, 25);

  // Shadow
  fill(170, 150, 190, 60);
  ellipse(200, 565, 220, 28);

  // --------------------
  // MOVEMENT
  // --------------------

  // Gentle floating
  let floatY = sin(frameCount * 2) * 4;

  // Character follows the mouse slightly
  let followX = map(
    constrain(mouseX, 0, width),
    0,
    width,
    -8,
    8
  );

  let followY = map(
    constrain(mouseY, 0, height),
    0,
    height,
    -4,
    4
  );

  // Sleeves respond to mouse and move gently
  let sleeveSwing =
    map(
      constrain(mouseX, 0, width),
      0,
      width,
      -8,
      8
    ) +
    sin(frameCount * 2) * 3;

  push();

  translate(
    followX,
    floatY + followY
  );

  // Lower body
  drawJellLowerBody(
    200,
    400,
    1
  );

  // Upper body
  drawQBQUpperBody(
    200,
    300,
    1,
    "#F4A6B8",
    recordAngle,
    sleeveSwing
  );

  // Head
  drawPinkyHead(
    200,
    120,
    1,
    "#F7B4BC"
  );

  pop();

  // Hold mouse to spin the vinyl faster
  if (mouseIsPressed) {
    recordAngle = recordAngle + 3;
  } else {
    recordAngle = recordAngle + 0.4;
  }

  recordAngle = recordAngle % 360;
}


// =================================
// PINKY HEAD
// =================================

function drawPinkyHead(
  x,
  y,
  size,
  headColor
) {
  push();

  translate(x, y);
  scale(size);

  // Ears
  stroke(70, 42, 58);
  strokeWeight(5);
  fill(headColor);

  triangle(
    -66, -52,
    -50, -104,
    -16, -66
  );

  triangle(
    66, -52,
    50, -104,
    16, -66
  );

  // Inner ears
  noStroke();
  fill(235, 125, 145);

  triangle(
    -54, -61,
    -48, -88,
    -29, -66
  );

  triangle(
    54, -61,
    48, -88,
    29, -66
  );

  // Face
  stroke(70, 42, 58);
  strokeWeight(5);
  fill(headColor);

  ellipse(
    0,
    0,
    165,
    145
  );

  // Eyes follow the mouse
  let eyeMoveX = map(
    constrain(mouseX, 0, width),
    0,
    width,
    -4,
    4
  );

  let eyeMoveY = map(
    constrain(mouseY, 0, height),
    0,
    height,
    -3,
    3
  );

  // Eyes
  noStroke();
  fill(55, 38, 50);

  circle(
    -38 + eyeMoveX,
    -12 + eyeMoveY,
    15
  );

  circle(
    38 + eyeMoveX,
    -12 + eyeMoveY,
    15
  );

  // Eye highlights
  fill(255);

  circle(
    -35 + eyeMoveX,
    -15 + eyeMoveY,
    4
  );

  circle(
    41 + eyeMoveX,
    -15 + eyeMoveY,
    4
  );

  // Blush
  fill(245, 140, 160, 110);

  ellipse(-58, 18, 25, 13);
  ellipse(58, 18, 25, 13);

  // Nose
  stroke(70, 42, 58);
  strokeWeight(4);
  fill(237, 130, 150);

  ellipse(
    0,
    24,
    62,
    42
  );

  // Nostrils
  noStroke();
  fill(75, 42, 55);

  ellipse(-13, 24, 7, 13);
  ellipse(13, 24, 7, 13);

  pop();
}


// =================================
// QBQ UPPER BODY
// =================================

function drawQBQUpperBody(
  x,
  y,
  size,
  robeColor,
  vinylRotation,
  sleeveSwing
) {
  push();

  translate(x, y);
  scale(size);

  // Neck
  noStroke();
  fill(235, 155, 165);

  rect(
    0,
    -100,
    30,
    25,
    8
  );

  // --------------------
  // LEFT MOVING SLEEVE
  // --------------------

  push();

  // Rotate from the left shoulder
  translate(-42, -58);
  rotate(sleeveSwing);

  stroke(115, 55, 80);
  strokeWeight(4);
  fill(robeColor);

  quad(
    0, -15,
    -30, -5,
    -60, 65,
    -25, 90
  );

  // Left hand
  noStroke();
  fill(245, 175, 180);

  circle(
    -38,
    91,
    18
  );

  pop();

  // --------------------
  // RIGHT MOVING SLEEVE
  // --------------------

  push();

  // Rotate from the right shoulder
  translate(42, -58);
  rotate(-sleeveSwing);

  stroke(115, 55, 80);
  strokeWeight(4);
  fill(robeColor);

  quad(
    0, -15,
    30, -5,
    60, 65,
    25, 90
  );

  // Right hand
  noStroke();
  fill(245, 175, 180);

  circle(
    38,
    91,
    18
  );

  pop();

  // --------------------
  // MAIN ROBE
  // --------------------

  stroke(115, 55, 80);
  strokeWeight(4);
  fill(robeColor);

  beginShape();

  vertex(-43, -92);
  vertex(43, -92);
  vertex(60, -62);
  vertex(68, 98);
  vertex(-68, 98);
  vertex(-60, -62);

  endShape(CLOSE);

  // Chinese-style collar
  noFill();
  stroke(115, 55, 80);
  strokeWeight(4);

  line(-36, -76, 4, -38);
  line(36, -76, -4, -38);

  // Collar button
  noStroke();
  fill(180, 45, 85);

  circle(
    0,
    -38,
    12
  );

  // Flower decorations
  drawFlower(
    -42,
    55,
    25,
    "#FFD4DC"
  );

  drawFlower(
    45,
    65,
    22,
    "#FFD4DC"
  );

  // Rotating vinyl record
  drawVinyl(
    0,
    28,
    82,
    vinylRotation
  );

  pop();
}


// =================================
// FLOWER
// =================================

function drawFlower(
  x,
  y,
  size,
  flowerColor
) {
  push();

  translate(x, y);

  noStroke();
  fill(flowerColor);

  for (
    let angle = 0;
    angle < 360;
    angle = angle + 72
  ) {
    let petalX =
      cos(angle) * size * 0.3;

    let petalY =
      sin(angle) * size * 0.3;

    circle(
      petalX,
      petalY,
      size * 0.5
    );
  }

  fill(255, 205, 105);

  circle(
    0,
    0,
    size * 0.35
  );

  pop();
}


// =================================
// VINYL RECORD
// =================================

function drawVinyl(
  x,
  y,
  recordSize,
  rotationAmount
) {
  push();

  translate(x, y);
  rotate(rotationAmount);

  // Record
  noStroke();
  fill(52, 35, 62);

  circle(
    0,
    0,
    recordSize
  );

  // Grooves
  noFill();
  stroke(125, 100, 135);
  strokeWeight(1.5);

  circle(
    0,
    0,
    recordSize * 0.8
  );

  circle(
    0,
    0,
    recordSize * 0.62
  );

  circle(
    0,
    0,
    recordSize * 0.45
  );

  // Pink center
  noStroke();
  fill(215, 55, 115);

  circle(
    0,
    0,
    recordSize * 0.32
  );

  // Center hole
  fill(245, 210, 130);
  circle(0, 0, 6);

  // Yellow dot makes rotation visible
  fill(255, 225, 140);

  circle(
    recordSize * 0.11,
    0,
    6
  );

  pop();
}


// =================================
// JELL LOWER BODY
// =================================

function drawJellLowerBody(
  x,
  y,
  size
) {
  push();

  translate(x, y);
  scale(size);

  // Animated tentacles
  drawTentacle(
    -62,
    15,
    125,
    13,
    "#658DEB",
    0,
    "#7451B8"
  );

  drawTentacle(
    -32,
    15,
    145,
    14,
    "#9A63E8",
    70,
    "#4D80D8"
  );

  drawTentacle(
    0,
    15,
    155,
    15,
    "#5EA7F2",
    140,
    "#7B50C5"
  );

  drawTentacle(
    32,
    15,
    142,
    14,
    "#8B59DD",
    210,
    "#4E86DC"
  );

  drawTentacle(
    62,
    15,
    122,
    13,
    "#55A2EB",
    280,
    "#7751BD"
  );

  // Jellyfish waist
  stroke(62, 62, 125);
  strokeWeight(4);
  fill(55, 145, 235);

  rect(
    0,
    7,
    175,
    46,
    20
  );

  // Waist decorations
  noStroke();
  fill(100, 215, 245);

  ellipse(-55, 7, 25, 10);
  ellipse(-18, 7, 25, 10);
  ellipse(20, 7, 25, 10);
  ellipse(56, 7, 25, 10);

  pop();
}


// =================================
// ANIMATED TENTACLE
// =================================

function drawTentacle(
  x,
  y,
  tentacleLength,
  thickness,
  tentacleColor,
  phase,
  shoeColor
) {
  // Different phase makes each
  // tentacle move differently
  let sway =
    sin(frameCount * 2 + phase) * 9;

  noFill();
  stroke(tentacleColor);
  strokeWeight(thickness);

  bezier(
    x,
    y,

    x - 18 + sway,
    y + tentacleLength * 0.3,

    x + 18 - sway,
    y + tentacleLength * 0.65,

    x + sway,
    y + tentacleLength
  );

  // Shoe
  noStroke();
  fill(shoeColor);

  ellipse(
    x + sway + 7,
    y + tentacleLength + 5,
    31,
    15
  );
}