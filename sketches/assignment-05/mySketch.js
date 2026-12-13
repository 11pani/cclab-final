// OPTICAL ILLUSION: The Bending Wall (psychedelic + sound)
// The gray lines are perfectly straight and parallel,
// but they look like they bend, tilt, and ripple.
//
// INTERACTION:
//   First click      -> starts the sound (uses the browser's own Web Audio, no library needed)
//   Later clicks     -> switch between psychedelic swirl colors and two-tone colors
//   Mouse left/right -> slide speed and direction (also changes the pitch)
//   Mouse up/down    -> how much the rows wave (also changes the volume)
//   Mouse position   -> tiles near the mouse jump to a different color
//   Press M          -> mute / unmute

let paletteMode = 0;
let tile = 40;          // size of each square tile
let scroll = 0;         // how far the rows have slid so far
let psychedelic = true; // boolean: true = swirling noise colors, false = two-tone

let audio;             // the browser's sound engine (Web Audio)
let osc1, osc2;         // two sound waves (oscillators)
let gain1, gain2;       // the volume of each sound wave
let soundAvailable = false;  // does this browser have Web Audio?
let soundStarted = false;    // has the user clicked yet? (browsers require a click)
let soundOn = true;          // mute switch

function setup() {
  createCanvas(max(600, windowWidth), max(400, windowHeight));
  pixelDensity(1);
  tile = constrain(width / 22, 28, 70);
  colorMode(HSB, 360, 100, 100, 1);   // hue, saturation, brightness
  noStroke();

  // Sound works in every modern browser (Chrome, Safari, Firefox)
  if (window.AudioContext || window.webkitAudioContext) {
    soundAvailable = true;
  }
}

function draw() {
  // The base color cycles through the whole color wheel
  let baseHue = (285 + millis() * 0.005) % 360;

  // Gray background and lines with a tiny tint of the current color
  background(baseHue, 15, 55);

  // ---------- 1. MOUSE CONTROLS (map) ----------
  let speed = map(constrain(mouseX, 0, width), 0, width, -2, 2);    // left = slide left, right = slide right
  let wobble = map(constrain(mouseY, 0, height), 0, height, 3, 25);  // how much each row waves

  scroll = scroll + speed;
  let slide = scroll % (tile * 2);   // the pattern repeats every 2 tiles

  // ---------- 2. TILES (nested for loops) ----------
  // Outer loop = each row, inner loop = each tile in that row
  for (let row = 0; row < ceil(height / tile); row++) {

    // Wave = a smooth sine wave + a little random Perlin noise
    let wave = sin(row * 0.6 + frameCount * 0.04) * wobble;
    wave = wave + (noise(row * 0.5, frameCount * 0.02) - 0.5) * wobble;

    // IF / ELSE: even rows slide one way, odd rows slide the other way
    let shift;
    if (row % 2 == 0) {
      shift = slide + wave;
    } else {
      shift = -slide + wave;
    }

    for (let col = -4; col < ceil(width / tile) + 4; col++) {
      let x = col * tile + shift;
      let y = row * tile;

      // Pick the tile's hue
      let h = baseHue;
      if (psychedelic) {
        // Noise makes slow swirling patches of color across the wall
        h = h + noise(col * 0.15 + 10, row * 0.15, frameCount * 0.01) * 240;
      }

      // IF: tiles close to the mouse jump to a new color
      let d = dist(mouseX, mouseY, x + tile / 2, y + tile / 2);
      if (d < 110) {
        h = h + 90;
      }

      // Three palettes keep the illusion structure but change its atmosphere.
      let proximity = max(0, 1 - d / (tile * 5));
      let pulse = sin(millis() * 0.0009 + row * 0.13) * 8;
      let bright = col % 2 === 0;
      if (paletteMode === 0) {
        let hue = (285 + noise(col * .09 + 10, row * .09, frameCount * .003) * 80 + proximity * 85) % 360;
        fill(hue, bright ? 65 : 48, bright ? 80 + pulse : 12 + proximity * 12);
      } else if (paletteMode === 1) {
        fill(bright ? 76 + proximity * 25 : 270, bright ? 70 : 55, bright ? 90 : 12);
      } else {
        fill(285 + proximity * 35, 8 + proximity * 18, bright ? 66 + pulse + proximity * 20 : 14);
      }
      if (!psychedelic) fill(0, 0, bright ? 90 : 8);
      rect(x, y, tile + .5, tile);
      // Narrow upper/lower facets add subtle depth; the mortar stays straight.
      if (bright) {
        fill(310, 20, 100, .12);rect(x, y, tile, max(1, tile * .055));
        fill(270, 50, 0, .2);rect(x, y + tile * .93, tile, tile * .07);
      }
    }
  }

  // ---------- 3. MORTAR LINES (regular for loop) ----------
  // These lines are perfectly straight and horizontal!
  stroke(285, 14, paletteMode === 2 ? 40 : 28);
  strokeWeight(2);
  for (let y = 0; y <= height; y += tile) {
    line(0, y, width, y);
  }
  noStroke();

  // ---------- 4. SOUND ----------
  if (soundStarted) {
    // Pitch follows the slide speed, with a little noise so it wobbles
    let pitch = map(abs(speed), 0, 2, 120, 330);
    pitch = pitch + (noise(frameCount * 0.02) - 0.5) * 60;

    let t = audio.currentTime;
    osc1.frequency.setTargetAtTime(pitch, t, 0.05);
    osc2.frequency.setTargetAtTime(pitch * 1.01, t, 0.05);   // slightly different pitch = a wobbling "beat"

    // Louder when the rows wave more
    let volume = map(wobble, 0, 25, 0.03, 0.08);
    if (!soundOn) {
      volume = 0;
    }
    gain1.gain.setTargetAtTime(volume, t, 0.1);   // glide to the new volume in about 0.1 seconds
    gain2.gain.setTargetAtTime(volume, t, 0.1);
  }

  // ---------- 5. SOUND HINT ----------
  // A small hint that disappears after the first click
  if (soundAvailable && !soundStarted) {
    fill(0, 0, 100);
    stroke(0, 0, 0);
    strokeWeight(3);
    textSize(16);
    textAlign(CENTER);
    // Sound is enabled explicitly by the floating control.
    noStroke();
  }
}

// First click starts the sound. After that, clicking flips the color mode.
function mousePressed() {
  if (soundAvailable && !soundStarted) {
    // Browsers only allow sound after a click, so we build the sound here
    audio = new (window.AudioContext || window.webkitAudioContext)();
    osc1 = audio.createOscillator();
    osc2 = audio.createOscillator();
    osc1.type = 'sine';
    osc2.type = 'sine';
    gain1 = audio.createGain();
    gain2 = audio.createGain();
    gain1.gain.value = 0;      // start silent
    gain2.gain.value = 0;
    osc1.connect(gain1);       // sound wave -> volume -> speakers
    osc2.connect(gain2);
    gain1.connect(audio.destination);
    gain2.connect(audio.destination);
    osc1.start();
    osc2.start();
    soundStarted = true;
  } else {
    psychedelic = !psychedelic;
  }
}

// Press M to mute / unmute
function keyPressed() {
  if (key === '1' || key === '2' || key === '3') paletteMode = Number(key) - 1;
  if (key == 'm' || key == 'M') {
    soundOn = !soundOn;
  }
}
function windowResized() {
  resizeCanvas(max(600, windowWidth), max(400, windowHeight));
  tile = constrain(width / 22, 28, 70);
}
