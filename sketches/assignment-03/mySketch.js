// EXPERIMENTAL CLOCK: Ocean Tide
// One cycle = 20 seconds
// Tide rises for 10 seconds and falls for 10 seconds
//
// Move mouse: rotate the ocean scene
// Hold mouse: fast-forward time
// Press SPACE: pause or resume

let cycleLength = 20000;
let halfCycle = 10000;
let layers = 6;
let oceanColors = [];

let clockTime = 0;
let lastMillis = 0;
let running = true;

function setup() {
  createCanvas(600, 600, WEBGL);
  noStroke();

  // Ocean colors
  oceanColors = [
    color(50, 110, 255),   // blue
    color(40, 225, 210),   // turquoise
    color(160, 100, 240),  // purple
    color(255, 130, 200)   // pink
  ];

  // Prevents the clock from jumping when it first starts
  lastMillis = millis();
}

// Slowly changes between the four ocean colors
function getOceanColor(offset) {
  let position = (clockTime / 10000 + offset) % 4;

  let currentColor = floor(position);
  let nextColor = (currentColor + 1) % 4;
  let amount = position - currentColor;

  return lerpColor(
    oceanColors[currentColor],
    oceanColors[nextColor],
    amount
  );
}

function draw() {
  // --------------------
  // TIME
  // --------------------

  let now = millis();
  let speed = 1;

  // Hold the mouse to make time move faster
  if (mouseIsPressed) {
    speed = 6;
  }

  // Time only moves while running is true
  if (running) {
    clockTime = clockTime + (now - lastMillis) * speed;
  }

  lastMillis = now;

  // Position inside the 20-second cycle
  let tideTime = clockTime % cycleLength;

  // --------------------
  // TIDE
  // --------------------

  let tideProgress;

  if (tideTime < halfCycle) {
    // First 10 seconds: tide rises
    tideProgress = map(
      tideTime,
      0,
      halfCycle,
      0,
      1
    );
  } else {
    // Next 10 seconds: tide falls
    tideProgress = map(
      tideTime,
      halfCycle,
      cycleLength,
      1,
      0
    );
  }

  // Makes the tide move smoothly
  tideProgress =
    tideProgress *
    tideProgress *
    (3 - 2 * tideProgress);

  // Low tide is lower on the screen
  // High tide is higher on the screen
  let tideY = map(
    tideProgress,
    0,
    1,
    150,
    -100
  );

  // --------------------
  // BACKGROUND
  // --------------------

  let currentOceanColor = getOceanColor(0);

  let backgroundColor = lerpColor(
    currentOceanColor,
    color(5, 10, 30),
    0.88
  );

  background(backgroundColor);

  // --------------------
  // MOUSE CAMERA EFFECT
  // --------------------

  let tiltX = map(
    mouseY,
    0,
    height,
    0.05,
    0.3
  );

  let turnY = map(
    mouseX,
    0,
    width,
    -0.5,
    0.5
  );

  rotateX(tiltX);
  rotateY(turnY);

  // --------------------
  // MOON
  // --------------------

  push();

  translate(130, -230, -600);

  fill(255, 240, 255, 150);
  sphere(60);

  pop();

  // --------------------
  // 3D WAVE LAYERS
  // --------------------

  // Start with the farthest layer
  // and finish with the closest layer
  for (let i = layers - 1; i >= 0; i--) {
    // Different z values create real 3D depth
    let zPosition = 200 - i * 120;

    // Each layer has a slightly different color
    let waveColor = getOceanColor(i * 0.25);

    // Farther waves are more transparent
    let waveAlpha = map(
      i,
      0,
      layers - 1,
      110,
      60
    );

    // Back waves sit slightly higher
    let layerY = tideY - i * 18;

    // Create one continuous wave surface
    beginShape(TRIANGLE_STRIP);

    for (let x = -800; x <= 800; x = x + 25) {
      // sin() creates the moving wave shape
      let waveMovement = sin(
        x * 0.012 +
        clockTime * 0.0008 +
        i * 1.5
      );

      let waveHeight =
        waveMovement * (20 + i * 4);

      // Top edge of the wave
      fill(
        red(waveColor),
        green(waveColor),
        blue(waveColor),
        waveAlpha
      );

      vertex(
        x,
        layerY + waveHeight,
        zPosition
      );

      // Bottom edge of the water
      fill(
        red(waveColor),
        green(waveColor),
        blue(waveColor),
        waveAlpha * 0.3
      );

      vertex(
        x,
        900,
        zPosition
      );
    }

    endShape();
  }
}

// Press SPACE to pause or resume
function keyPressed() {
  if (key === " ") {
    running = !running;
    return false;
  }
}