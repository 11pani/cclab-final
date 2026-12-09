let faceWidth, faceHeight, corner;
let eyeSize, eyeDistance;
let mouthWidth, mouthHeight, mouthType;
let browTilt, faceColor, bgColor;

function setup() {
  createCanvas(400, 400);
  rectMode(CENTER);
  angleMode(DEGREES);
  newFace();
}

function draw() {
  background(bgColor);

  // Face
  noStroke();
  fill(faceColor);
  rect(200, 205, faceWidth, faceHeight, corner);

  let eyeY = 170;
  let leftEye = 200 - eyeDistance;
  let rightEye = 200 + eyeDistance;

  // Eyes
  fill(20);
  rect(leftEye, eyeY, eyeSize, eyeSize, 2);
  rect(rightEye, eyeY, eyeSize, eyeSize, 2);

  let lookX = map(
    constrain(mouseX, 0, width),
    0, width, -eyeSize * 0.2, eyeSize * 0.2
  );

  let lookY = map(
    constrain(mouseY, 0, height),
    0, height, -eyeSize * 0.2, eyeSize * 0.2
  );

  noStroke();
  fill(245, 255, 240);

  rect(leftEye + lookX, eyeY + lookY,
       eyeSize * 0.25, eyeSize * 0.25);

  rect(rightEye + lookX, eyeY + lookY,
       eyeSize * 0.25, eyeSize * 0.25);

  // Eyebrows
  let browY = eyeY - eyeSize / 2 - 12;

  push();
  translate(leftEye, browY);
  rotate(browTilt);
  stroke(20);
  strokeWeight(3);
  line(-eyeSize / 2, 0, eyeSize / 2, 0);
  pop();

  push();
  translate(rightEye, browY);
  rotate(-browTilt);
  stroke(20);
  strokeWeight(3);
  line(-eyeSize / 2, 0, eyeSize / 2, 0);
  pop();

  // Three different mouths
  let mouthY = 270;

  if (mouthType === 0) {
    // Large rectangular mouth
    noStroke();
    fill(255, 35, 65);
    rect(200, mouthY, mouthWidth, mouthHeight, 3);

  } else if (mouthType === 1) {
    // Smile
    noFill();
    stroke(25);
    strokeWeight(3);
    arc(200, mouthY - 8, mouthWidth, mouthHeight, 0, 180);

  } else {
    // Surprised mouth
    noStroke();
    fill(25);
    ellipse(200, mouthY, mouthWidth * 0.5, mouthHeight);
  }

  // Three hairs above the face
  let topY = 205 - faceHeight / 2;

  stroke(25);
  strokeWeight(2);
  line(193, topY + 3, 186, topY - 12);
  line(200, topY + 3, 200, topY - 16);
  line(207, topY + 3, 214, topY - 12);
}

function newFace() {
  // Shape
  faceWidth = random(65, 350);
  faceHeight = random(300, 350);
  corner = map(faceWidth, 65, 350, 175, 0);

  // Keep the eyes inside the face
  eyeDistance = faceWidth * 0.25;
  eyeSize = random(faceWidth * 0.12, faceWidth * 0.38);

  // Mouth and eyebrows
  mouthWidth = random(faceWidth * 0.25, faceWidth * 0.6);
  mouthHeight = random(12, 65);
  mouthType = floor(random(3));
  browTilt = random(-20, 20);

  // Two color families
  if (random(1) < 0.5) {
    faceColor = color(255, random(0, 70), random(95, 160));
    bgColor = color(250, 235, 245);
  } else {
    faceColor = color(random(0, 70), 240, random(0, 90));
    bgColor = color(230, 240, 225);
  }
}

function mousePressed() {
  newFace();
}

function keyPressed() {
  if (key === "b" || key === "B") {
    if (random(1) < 0.25) {
      bgColor = color(0);
    } else {
      bgColor = color(
        random(180, 255),
        random(180, 255),
        random(180, 255)
      );
    }
  }

  // Space changes the mouth
  if (key === " ") {
    mouthType = (mouthType + 1) % 3;
    return false;
  }
}