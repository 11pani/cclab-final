// DATA PORTRAIT: The Museum That Dreams
// 80 real objects from the Cleveland Museum of Art Open Access collection (CC0).
// Every object floats in a dream museum as a glowing artwork: the real picture, with no frame.
// Each frame drips soft light that sways down to the mirror floor and makes ripples.
//
// Data and images: Cleveland Museum of Art Open Access (CC0 public domain).
// Inspiration for the flowing light: Staircase Waterway (tweet-code by はぅ君)
// and the glowing particle trails of "靈" by Zaron Chen. The code here is my own.
//
// HOW TO USE
//   Mouse near the left or right edge -> walk through the museum
//   Arrow keys LEFT / RIGHT           -> walk too
//   Mouse moving near the water       -> blows the drops away like wind
//   Move the mouse near an artwork    -> it melts like a dream (faster mouse = more melting)
//   Hover over a frame                -> the artwork comes closer, makes more light, and shows its label
//   Click a frame                     -> the artwork opens BIG so you can look at it carefully
//       (click again, or press ESC, to close.  LEFT / RIGHT arrows = next artwork)
//   FULL SCREEN button or press F     -> full screen on / off
//   THEME button or press T           -> change the background color (gold, night, rose, jade)
//   SOUND button                      -> sound on / off (sound starts after your first click)
//     Every artwork has its own bell note: older objects ring lower, newer ones higher.
//   Click a tab at the top, or press 1, 2, 3 -> the museum rearranges itself into a new hall
//     Hall 1: by place   Hall 2: by age   Hall 3: by kind of object

let HORIZON = 410;       // y position where the floor starts
let FRAME_W = 128;        // size of a frame (before it is made bigger)
let FRAME_H = 168;
let SIZE = 1;         // every frame is drawn this much bigger
let GAP = 150;           // space between frames in the hall

let story = 0;           // which hall we are in (0, 1 or 2)
let storyNames = ["HALL 1: BY PLACE, WEST TO EAST", "HALL 2: BY AGE, OLDEST TO NEWEST", "HALL 3: BY KIND OF OBJECT"];
let kindNames = ["Cloth", "Pictures", "Weapons", "Jewelry & coins", "Home & other"];
let kindHues = [190, 230, 275, 325, 45];   // one color for each kind

let cam = 0;             // how far we have walked (pixels)
let maxCam = 0;          // the end of the hall
let hoverIndex = -1;     // which frame the mouse is touching (-1 = none)
let viewing = -1;        // which artwork is open big (-1 = none)
let tabNames = ["1  PLACE", "2  AGE", "3  KIND"];   // the three buttons at the top

let targetSlot = [];     // where each frame wants to be in the hall (0, 1, 2 ...)
let frameX = [];         // where each frame is right now (it glides to its new place)
let pictures = [];       // the artwork pictures (they load when we walk near them)
let melt = [];           // how much each artwork is melting right now (0 = not at all)

// The water drops (one array for each piece of information)
let dropX = [];          // x in the hall
let dropY = [];          // y on the screen
let dropSpeed = [];      // how fast it is falling
let dropHue = [];        // color
let dropSize = [];       // thickness
let dropLand = [];       // the y where it hits the floor

// The ripples on the floor
let ripX = [];
let ripY = [];
let ripR = [];
let ripHue = [];

let trails;              // a see-through layer that keeps the glowing trails

function setup() {
  createCanvas(600, 600);
  colorMode(HSB, 360, 100, 100, 100);   // hue, saturation, brightness, alpha

  fitCanvas();   // make the canvas as wide as the window (this also makes the trails layer)

  // FONT: an elegant museum-style serif font from Google Fonts (Georgia if it cannot load)
  let link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap';
  document.head.appendChild(link);
  textFont('Cormorant Garamond, Georgia, serif');

  arrange();
  // Start with every frame already in its place
  for (let i = 0; i < titles.length; i++) {
    frameX.push(150 + targetSlot[i] * GAP);
    pictures.push(null);   // no picture loaded yet
    melt.push(0);          // every artwork starts still
  }
}

function draw() {
  // IF: the window changed size (for example full screen), fit the canvas again
  if (screenW() != fittedW || screenH() != fittedH) {
    fitCanvas();
  }
  // IF: we only walk when no artwork is open
  if (viewing < 0) {
    walk();
  }

  drawSky();
  drawArches();
  drawFloor();
  drawRipples();
  drawFrames();
  updateDrops();
  image(trails, 0, 0);     // the glowing water on top of everything
  drawMap();
  drawText();
  drawViewer();            // the big artwork (only when one is open)
  drawFullButton();        // the full screen button (top left)
  drawSoundButton();       // the sound button (next to it)
  drawThemeButton();       // the background theme button
  updateSound();           // bell notes and the drone follow what happens
  updateCursor();
}

// ---------- WALKING ----------
function walk() {
  // The end of the hall: the last frame can come to the middle of the screen
  maxCam = 150 + (titles.length - 1) * GAP - width / 2;
  let side = mouseX - width / 2;
  // IF: near the left or right edge = walk (the middle is a rest area)
  if (abs(side) > 80 && (mouseX != 0 || mouseY != 0)) {
    cam = cam + side * 0.035;
  }
  if (keyIsDown(LEFT_ARROW)) cam = cam - 8;
  if (keyIsDown(RIGHT_ARROW)) cam = cam + 8;
  cam = constrain(cam, 0, maxCam);
}

// ---------- BACKGROUND (black and gold, like a quiet museum hall) ----------
function drawSky() {
  noStroke();
  // LOOP: almost black at the top, a little warmer near the floor
  for (let y = 0; y < HORIZON; y += 6) {
    fill(themeHue(), map(y, 0, HORIZON, 20, 45), map(y, 0, HORIZON, 3, 11));
    rect(0, y, width, 7);
  }

  // A soft golden light behind the frames (like a lamp far away)
  let gx = width / 2 - cam * 0.02;
  for (let k = 8; k >= 1; k--) {
    fill(themeHue(), 50, 100, 2.5);
    ellipse(gx, HORIZON - 40, 150 + k * 70, 60 + k * 28);
  }

  // Tiny gold dust floating up (randomSeed keeps each speck in the same place)
  randomSeed(3);
  for (let i = 0; i < 60; i++) {
    let sx = ((random(width * 2) - cam * 0.1) % width + width) % width;
    let sy = random(HORIZON - 20);
    fill(themeHue(), 40, 100, 25 + 25 * sin(frameCount * 0.04 + i));
    circle(sx, sy, random(1, 2.5));
  }
}

// Thin golden arches far away. They move slower than the frames, so the hall feels deep.
function drawArches() {
  let offset = (cam * 0.5) % 260;
  noFill();
  for (let a = -1; a < 4; a++) {
    let ax = a * 260 - offset;
    stroke(themeHue(), 55, 100, 28);
    strokeWeight(1.5);
    arc(ax + 143, 200, 230, 230, PI, TWO_PI);         // arch
    arc(ax + 143, 200, 250, 250, PI, TWO_PI);         // second thin line
    line(ax + 28, 200, ax + 28, HORIZON);             // left pillar line
    line(ax + 258, 200, ax + 258, HORIZON);           // right pillar line
  }
  noStroke();
}

// A black mirror floor: the horizon is a gold line, and the water shines under it
function drawFloor() {
  noStroke();
  // LOOP: black floor with a faint warm glow just under the horizon
  for (let y = HORIZON; y < height; y += 6) {
    fill(themeHue(), 30, map(y, HORIZON, height, 9, 2));
    rect(0, y, width, 7);
  }
  // The gold horizon line
  stroke(themeHue(), 50, 100, 45);
  strokeWeight(1);
  line(0, HORIZON, width, HORIZON);

  // LOOP: a few soft lines on the water, brighter near the horizon
  noFill();
  for (let y = HORIZON + 14; y < height; y += 22) {
    stroke(themeHue(), 40, 100, map(y, HORIZON, height, 14, 3));
    strokeWeight(1);
    beginShape();
    for (let x = 0; x <= width; x += 20) {
      vertex(x, y + sin(x * 0.03 + frameCount * 0.03 + y) * 2);
    }
    endShape();
  }
  noStroke();
}


// ---------- THE FRAMES ----------
function drawFrames() {
  hoverIndex = -1;
  let hotX = 0;
  let hotY = 0;

  // LOOP: go through every object in the arrays
  for (let i = 0; i < titles.length; i++) {
    // Glide toward the place this hall wants for this frame
    let goal = 150 + targetSlot[i] * GAP;
    frameX[i] = lerp(frameX[i], goal, 0.05);

    // While moving the frame floats up a bit. Standing still it bobs gently.
    let lift = constrain(abs(goal - frameX[i]) * 0.15, 0, 60);
    let sx = frameX[i] - cam;
    let y = 205 + sin(frameCount * 0.02 + i * 0.7) * 10 - lift;

    // Start loading the picture when we get close to this frame
    if (sx > -500 && sx < width + 500) {
      loadPicture(i);
    }

    // IF: only draw the frames we can see
    if (sx > -100 && sx < width + 100) {
      let h = getHue(i);

      // MELTING: the closer the mouse, and the faster it moves, the more the artwork melts
      let d = dist(mouseX, mouseY, sx, y);
      let close = constrain(map(d, 220, 40, 0, 1), 0, 1);
      let speed = dist(mouseX, mouseY, pmouseX, pmouseY);
      let wantMelt = close * (6 + speed * 1.2);
      if (viewing >= 0) {
        wantMelt = 0;
      }
      melt[i] = lerp(melt[i], min(wantMelt, 32), 0.08);

      // IF: is the mouse on this frame?
      let hot = mouseX > sx - FRAME_W * SIZE / 2 && mouseX < sx + FRAME_W * SIZE / 2 &&
                mouseY > y - FRAME_H * SIZE / 2 && mouseY < y + FRAME_H * SIZE / 2;
      if (hot) {
        hoverIndex = i;
        hotX = sx;
        hotY = y;
      }

      // The reflection in the water (the same frame, upside down, a little flatter)
      push();
      translate(0, HORIZON);
      scale(1, -0.55);
      translate(0, -HORIZON);
      drawFrame(i, sx + sin(frameCount * 0.05 + i) * 3, y, SIZE, 22, h);
      pop();

      // The real frame (the one we are touching is drawn later, bigger, on top)
      if (!hot) {
        drawFrame(i, sx, y, SIZE, 85, h);
      }

      // Small caption under the frame
      noStroke();
      fill(0, 0, 100, 60);
      textAlign(CENTER);
      textSize(11);
      text(captionFor(i), sx, y + halfHeight(i) + 16);

      // Water drips from the bottom of the frame (more when the mouse is on it)
      let amount = 0;
      if (random() < 0.12) {
        amount = 1;
      }
      if (hot) {
        amount = 2;
      }
      for (let k = 0; k < amount; k++) {
        addDrop(frameX[i] + random(-50, 50), y + halfHeight(i) + 24, h);
      }
    }
  }

  // The frame we are touching comes closer: it is drawn bigger and on top
  if (hoverIndex >= 0) {
    drawFrame(hoverIndex, hotX, hotY - 6, 1.6, 100, getHue(hoverIndex));
  }
}

// Start loading the real picture of an object. It comes from the museum's website.
function loadPicture(i) {
  // IF: not started yet, and this object has a picture
  if (pictures[i] == null && imageUrls[i] != "") {
    pictures[i] = createImg(imageUrls[i], "");
    pictures[i].hide();   // we draw it ourselves inside the frame
  }
}

// Is the picture of object i loaded and ready to draw?
function pictureReady(i) {
  if (pictures[i] == null) {
    return false;
  }
  return pictures[i].elt.complete && pictures[i].elt.naturalWidth > 0;
}

// Half of the height of the artwork as it is drawn (so labels and light can sit right under it)
function halfHeight(i) {
  if (pictureReady(i)) {
    let img = pictures[i].elt;
    let k = min(FRAME_W / img.naturalWidth, FRAME_H / img.naturalHeight);
    return img.naturalHeight * k / 2;
  }
  return 60;
}

// A melting artwork: cut it into thin horizontal strips.
// Each strip slides sideways on a wave, and the lower strips drip down, like a dream melting.
function drawMelting(i, img, w, hh) {
  let strips = 50;
  let m = melt[i];
  // LOOP: draw the artwork one strip at a time
  for (let k = 0; k < strips; k++) {
    let t = k / strips;                                        // 0 at the top, 1 at the bottom
    let sy = t * img.naturalHeight;                            // where the strip is in the picture
    let sh = img.naturalHeight / strips;
    let dy = -hh / 2 + t * hh;                                 // where the strip goes on the screen
    let wave = sin(k * 0.45 + frameCount * 0.09 + i) * m * 0.5;     // slide sideways
    let drip = t * t * m * 1.4 * (1 + noise(k * 0.3, i, frameCount * 0.02));   // lower strips fall more
    drawingContext.drawImage(img, 0, sy, img.naturalWidth, sh,
                             -w / 2 + wave, dy + drip, w, hh / strips + 1.5 + m * 0.25);   // a bit taller, so there are no gaps
  }
}

// One artwork, shown by itself (no frame). size = how much bigger than normal.
function drawFrame(i, x, y, size, alpha, h) {
  let kind = kindIndex[i];

  push();
  translate(x, y);   // from here on, (0, 0) is the center of the artwork
  scale(size);

  // IF / ELSE: the real artwork if it is loaded, otherwise a small drawing made from the data
  if (pictureReady(i)) {
    // Fit the whole artwork inside the box, keeping its shape
    let img = pictures[i].elt;
    let k = min(FRAME_W / img.naturalWidth, FRAME_H / img.naturalHeight);
    let w = img.naturalWidth * k;
    let hh = img.naturalHeight * k;

    // A soft colored glow behind the artwork (a loop of bigger and bigger rectangles)
    noStroke();
    for (let g = 5; g >= 1; g--) {
      fill(h, 60, 100, alpha * 0.04);
      rect(-w / 2 - g * 5, -hh / 2 - g * 5, w + g * 10, hh + g * 10, 6 + g * 3);
    }
    drawingContext.save();
    drawingContext.globalAlpha = alpha / 100;
    // IF / ELSE: a still artwork is drawn in one piece, a melting one in thin strips
    if (melt[i] < 0.3) {
      drawingContext.drawImage(img, -w / 2, -hh / 2, w, hh);
    } else {
      drawMelting(i, img, w, hh);
    }
    drawingContext.restore();
  } else {
    // No picture (yet): a small glowing drawing that depends on the kind of object
    scale(1.6);
    stroke(h, 50, 100, alpha * 0.8);
    strokeWeight(1.5);
    noFill();
    if (kind == 0) {
      // Cloth: wavy threads
      for (let k = 0; k < 5; k++) {
        beginShape();
        for (let xx = -32; xx <= 32; xx += 6) {
          vertex(xx, -30 + k * 12 + sin(xx * 0.2 + k + frameCount * 0.03) * 4);
        }
        endShape();
      }
    } else if (kind == 1) {
      // Pictures: frames inside frames
      for (let k = 0; k < 4; k++) {
        rect(-32 + k * 8, -36 + k * 8, 64 - k * 16, 70 - k * 16);
      }
    } else if (kind == 2) {
      // Weapons: a blade
      triangle(0, -36, -10, 22, 10, 22);
      line(-18, 22, 18, 22);
      line(0, 22, 0, 36);
    } else if (kind == 3) {
      // Jewelry and coins: rings
      for (let k = 0; k < 4; k++) {
        circle(0, 0, 12 + k * 14);
      }
    } else {
      // Home and other: a doorway with a sun
      arc(0, 10, 54, 80, PI, TWO_PI);
      line(-27, 10, -27, 32);
      line(27, 10, 27, 32);
      circle(0, -4, 14);
    }
    noStroke();
  }

  pop();
}

// ---------- SOUND (made with the browser's Web Audio, no extra library needed) ----------
// A soft dreamy drone plays in the background. Every interaction plays a bell note.
// The notes come from the DATA: older objects ring lower, newer objects ring higher.
let audio = null;        // the sound engine (it can only start after the first click)
let master, echo, padFilter;
let soundOn = true;
let lastHover = -1;      // to know when the mouse moves onto a NEW artwork
let lastDrip = 0;        // time of the last water sound (so it is not too busy)
let notesOfScale = [0, 2, 4, 7, 9];   // a pentatonic scale: these notes always sound nice together

function startSound() {
  audio = new AudioContext();
  master = audio.createGain();
  master.gain.value = 0.6;
  master.connect(audio.destination);

  // An echo, so the bells sound like they are in a big hall
  echo = audio.createDelay();
  echo.delayTime.value = 0.38;
  let feedback = audio.createGain();
  feedback.gain.value = 0.4;
  echo.connect(feedback);
  feedback.connect(echo);
  echo.connect(master);

  // The drone: four soft notes that never stop
  padFilter = audio.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 350;
  let padGain = audio.createGain();
  padGain.gain.value = 0;
  padGain.gain.linearRampToValueAtTime(0.06, audio.currentTime + 4);   // fade in slowly
  padFilter.connect(padGain);
  padGain.connect(master);
  let padNotes = [110, 164.8, 220, 277.2];
  // LOOP: one oscillator for each drone note
  for (let k = 0; k < padNotes.length; k++) {
    let osc = audio.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = padNotes[k];
    osc.detune.value = random(-8, 8);    // a little out of tune = warmer
    osc.connect(padFilter);
    osc.start();
  }
}

// Turn a step of the scale into a frequency (step 0 = a low G)
function noteFreq(step) {
  let octave = floor(step / 5);
  let semis = notesOfScale[step % 5] + octave * 12;
  return 196 * pow(2, semis / 12);
}

// One bell note: it starts loud and fades out slowly
function bell(freq, vol, len) {
  if (audio == null || !soundOn) {
    return;
  }
  let t = audio.currentTime;
  let osc = audio.createOscillator();
  let g = audio.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  osc.connect(g);
  g.connect(master);
  g.connect(echo);
  osc.start(t);
  osc.stop(t + len + 0.1);
}

// The note of an artwork: older = lower, newer = higher (this is the data you can hear)
function noteOf(i) {
  return noteFreq(floor(map(years[i], -1540, 1936, 0, 12)));
}

// Called every frame: sounds that follow what is happening on the screen
function updateSound() {
  if (audio == null) {
    return;
  }
  // A new artwork under the mouse -> its own bell note
  if (hoverIndex != lastHover && hoverIndex >= 0 && viewing < 0) {
    bell(noteOf(hoverIndex), 0.12, 2.5);
  }
  lastHover = hoverIndex;

  // Melting opens the drone (it gets brighter and stranger)
  let most = max(melt);
  padFilter.frequency.setTargetAtTime(350 + most * 70, audio.currentTime, 0.3);
}

// A tiny high note when a drop of light falls into the water
function dripSound(x) {
  if (millis() - lastDrip > 180) {
    lastDrip = millis();
    let step = 10 + floor(constrain(map(x - cam, 0, width, 0, 5), 0, 4.99));
    bell(noteFreq(step), 0.025, 1.2);
  }
}

// The SOUND button, next to the FULL SCREEN button
function overSoundButton() {
  return mouseX > 108 && mouseX < 188 && mouseY > 10 && mouseY < 32;
}

function drawSoundButton() {
  if (overSoundButton()) {
    fill(themeHue(), 40, 100, 25);
  } else {
    noFill();
  }
  stroke(themeHue(), 50, 100, 70);
  strokeWeight(1);
  rect(108, 10, 80, 22, 11);
  noStroke();
  fill(themeHue(), 30, 100, 90);
  textAlign(CENTER);
  textSize(10);
  if (audio == null) {
    text("SOUND: CLICK", 148, 25);
  } else if (soundOn) {
    text("SOUND ON", 148, 25);
  } else {
    text("SOUND OFF", 148, 25);
  }
}

// Three rising notes when the museum rearranges into a new hall
function hallSound() {
  if (audio == null || !soundOn) {
    return;
  }
  for (let k = 0; k < 3; k++) {
    let f = noteFreq(story * 2 + k * 2 + 3);
    setTimeout(() => bell(f, 0.09, 2.5), k * 140);
  }
}

function toggleSound() {
  soundOn = !soundOn;
  if (soundOn) {
    master.gain.setTargetAtTime(0.6, audio.currentTime, 0.2);
  } else {
    master.gain.setTargetAtTime(0, audio.currentTime, 0.2);
  }
}

// ---------- BACKGROUND THEMES ----------
// The color of the hall (sky, arches, floor, buttons) can change. Click THEME or press T.
let themeNames = ["GOLD", "NIGHT", "ROSE", "JADE"];
let themeHues = [40, 220, 330, 165];
let theme = 0;

function themeHue() {
  return themeHues[theme];
}

function overThemeButton() {
  return mouseX > 196 && mouseX < 286 && mouseY > 10 && mouseY < 32;
}

function drawThemeButton() {
  if (overThemeButton()) {
    fill(themeHue(), 40, 100, 25);
  } else {
    noFill();
  }
  stroke(themeHue(), 50, 100, 70);
  strokeWeight(1);
  rect(196, 10, 90, 22, 11);
  noStroke();
  fill(themeHue(), 30, 100, 90);
  textAlign(CENTER);
  textSize(10);
  text("THEME: " + themeNames[theme], 241, 25);
}

function nextTheme() {
  theme = (theme + 1) % themeNames.length;
  bell(noteFreq(theme * 2 + 5), 0.08, 2);
}

// ---------- FULL SCREEN ----------
// A small button in the top left corner. Click it (or press F) for full screen.
function overFullButton() {
  return mouseX > 10 && mouseX < 100 && mouseY > 10 && mouseY < 32;
}

function drawFullButton() {
  if (overFullButton()) {
    fill(themeHue(), 40, 100, 25);
  } else {
    noFill();
  }
  stroke(themeHue(), 50, 100, 70);
  strokeWeight(1);
  rect(10, 10, 90, 22, 11);
  noStroke();
  fill(themeHue(), 30, 100, 90);
  textAlign(CENTER);
  textSize(10);
  if (fullscreen()) {
    text("EXIT FULL", 55, 25);
  } else {
    text("FULL SCREEN", 55, 25);
  }
}

function toggleFull() {
  fullscreen(!fullscreen());
}

// The museum is always 600 pixels tall, and as wide as the window's shape (landscape).
// Then the canvas is stretched to fill the whole window.
// The size of the space we can draw in.
// In full screen we use the whole screen (some websites, like OpenProcessing, do not tell
// the sketch its new size in full screen, so we ask the screen directly).
function screenW() {
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    return screen.width;
  }
  return window.innerWidth;
}

function screenH() {
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    return screen.height;
  }
  return window.innerHeight;
}

let fittedW = 0;   // the window size we fitted to last time
let fittedH = 0;

function fitCanvas() {
  let ww = screenW();
  let wh = screenH();
  fittedW = ww;
  fittedH = wh;
  // The museum is 600 tall, and its width has the same shape as the window
  let w = round(600 * ww / wh);
  w = constrain(w, 600, 1500);
  // A bigger canvas needs more pixels, so the picture stays sharp
  let s = wh / 600;
  pixelDensity(constrain(ceil(s * (window.devicePixelRatio || 1)), 1, 3));
  resizeCanvas(w, 600);

  // The layer for the glowing light trails must be the same size (remove the old one first)
  if (trails) {
    trails.remove();
  }
  trails = createGraphics(w, 600);
  trails.colorMode(HSB, 360, 100, 100, 100);

  // Stretch the canvas over the whole window (100vw = full width, 100vh = full height)
  let c = drawingContext.canvas;
  c.style.position = 'fixed';
  c.style.left = '0px';
  c.style.top = '0px';
  c.style.width = '100vw';
  c.style.height = '100vh';
  c.style.display = 'block';
  document.body.style.margin = '0';
  document.body.style.background = '#050505';
  document.body.style.overflow = 'hidden';
}

function windowResized() {
  fitCanvas();
}

// ---------- THE FALLING LIGHT (soft glowing drops that sway down into the water) ----------
function addDrop(x, y, h) {
  // Do not make too many (the computer would get slow)
  if (dropX.length < 900) {
    dropX.push(x);
    dropY.push(y);
    dropSpeed.push(0);
    dropHue.push(h);
    dropSize.push(random(1.5, 3.2));
    dropLand.push(HORIZON + random(5, 90));
  }
}

function updateDrops() {
  // Fade the old trails a little every frame, so each drop leaves a soft tail
  trails.erase(12);
  trails.noStroke();
  trails.rect(0, 0, width, height);
  trails.noErase();

  // LOOP: go through all drops, from the last to the first (so we can delete safely)
  for (let i = dropX.length - 1; i >= 0; i--) {
    let oldX = dropX[i] - cam;
    let oldY = dropY[i];

    // Fall slowly, a little faster and faster
    dropSpeed[i] = min(dropSpeed[i] + 0.02, 1.5);
    dropY[i] = dropY[i] + dropSpeed[i];
    // Noise makes the drop sway gently left and right (smooth, no steps)
    dropX[i] = dropX[i] + (noise(dropX[i] * 0.01, dropY[i] * 0.01, frameCount * 0.004) - 0.5) * 1.6;

    // The mouse is wind: it pushes the drops that are close to it
    let sx = dropX[i] - cam;
    let d = dist(sx, dropY[i], mouseX, mouseY);
    if (d < 100 && d > 0) {
      let push = (100 - d) * 0.03;
      dropX[i] = dropX[i] + (sx - mouseX) / d * push;
      dropY[i] = dropY[i] + (dropY[i] - mouseY) / d * push * 0.3;
    }

    // A thin soft tail and a small bright head
    trails.stroke(dropHue[i], 25, 100, 45);
    trails.strokeWeight(0.8);
    trails.line(oldX, oldY, dropX[i] - cam, dropY[i]);
    trails.noStroke();
    trails.fill(dropHue[i], 20, 100, 85);
    trails.circle(dropX[i] - cam, dropY[i], dropSize[i]);

    // IF: the drop reached the floor -> make a ripple, then remove it
    if (dropY[i] >= dropLand[i]) {
      if (random() < 0.5 && ripX.length < 80) {
        dripSound(dropX[i]);
        ripX.push(dropX[i]);
        ripY.push(dropY[i]);
        ripR.push(2);
        ripHue.push(dropHue[i]);
      }
      dropX.splice(i, 1);
      dropY.splice(i, 1);
      dropSpeed.splice(i, 1);
      dropHue.splice(i, 1);
      dropSize.splice(i, 1);
      dropLand.splice(i, 1);
    }
  }
}

function drawRipples() {
  noFill();
  for (let i = ripX.length - 1; i >= 0; i--) {
    ripR[i] = ripR[i] + 0.7;
    stroke(ripHue[i], 40, 100, map(ripR[i], 0, 38, 70, 0));
    strokeWeight(1.2);
    ellipse(ripX[i] - cam, ripY[i], ripR[i] * 2, ripR[i] * 0.45);
    // IF: the ripple is big enough -> it disappears
    if (ripR[i] > 38) {
      ripX.splice(i, 1);
      ripY.splice(i, 1);
      ripR.splice(i, 1);
      ripHue.splice(i, 1);
    }
  }
  noStroke();
}

// ---------- THE THREE HALLS (the metadata decides the order and the color) ----------
function keyOf(i) {
  if (story == 0) {
    return lons[i];                                // from west to east
  } else if (story == 1) {
    return years[i];                               // from oldest to newest
  } else {
    return kindIndex[i] * 10000 + years[i] + 2000; // by kind, then by age
  }
}

// Give every object a place in the hall. Its place = how many objects come before it.
function arrange() {
  // NESTED LOOPS: compare every object with every other object
  for (let i = 0; i < titles.length; i++) {
    let place = 0;
    for (let j = 0; j < titles.length; j++) {
      if (keyOf(j) < keyOf(i) || (keyOf(j) == keyOf(i) && j < i)) {
        place++;
      }
    }
    targetSlot[i] = place;
  }
}

function getHue(i) {
  if (story == 0) {
    return map(constrain(lons[i], -110, 140), -110, 140, 190, 330);   // longitude
  } else if (story == 1) {
    return map(years[i], -1540, 1936, 330, 190);                      // year
  } else {
    return kindHues[kindIndex[i]];                                    // kind
  }
}

function yearText(i) {
  if (years[i] < 0) {
    return abs(years[i]) + " BCE";
  } else {
    return years[i];
  }
}

function captionFor(i) {
  if (story == 0) {
    return cultures[i].split(",")[0];
  } else if (story == 1) {
    return yearText(i);
  } else {
    return kindNames[kindIndex[i]];
  }
}

// ---------- MAP AND WORDS ----------
// A thin map at the bottom: every dot is a frame, the box is what we can see now
function drawMap() {
  let total = 150 + (titles.length - 1) * GAP + 150;
  stroke(0, 0, 100, 20);
  strokeWeight(1);
  line(40, 590, width - 40, 590);
  noStroke();
  for (let i = 0; i < titles.length; i++) {
    fill(getHue(i), 50, 100, 80);
    circle(map(frameX[i], 0, total, 40, width - 40), 590, 3);
  }
  noFill();
  stroke(0, 0, 100, 60);
  rect(map(cam, 0, total, 40, width - 40), 584, (width - 80) * width / total, 12, 2);
  noStroke();
}

function drawText() {
  noStroke();
  textAlign(CENTER);
  fill(0, 0, 100, 95);
  textSize(26);
  text("The Museum That Dreams", width / 2, 32);
  // The three tabs (buttons) for the three halls
  textSize(13);
  for (let k = 0; k < 3; k++) {
    // IF / ELSE: the tab of the hall we are in is filled
    if (k == story) {
      fill(themeHue(), 40, 100, 20);
      stroke(themeHue(), 50, 100, 80);
    } else {
      noFill();
      stroke(0, 0, 100, 30);
    }
    strokeWeight(1);
    rect(tabX(k) - 50, 42, 100, 22, 11);
    noStroke();
    fill(0, 0, 100, 90);
    text(tabNames[k], tabX(k), 57);
  }
  // a dark strip behind the hall name so it can always be read
  fill(0, 0, 0, 70);
  rect(width / 2 - 140, 68, 280, 16, 8);
  fill(themeHue(), 40, 100, 90);
  text(storyNames[story], width / 2, 80);

  // Credit
  textAlign(RIGHT);
  textSize(11);
  fill(0, 0, 100, 40);
  text("Data and images: Cleveland Museum of Art, CC0", width - 10, 14);
  textAlign(CENTER);

  // Color key for Hall 3
  if (story == 2) {
    textAlign(LEFT);
    textSize(13);
    for (let k = 0; k < kindNames.length; k++) {
      fill(kindHues[k], 60, 100);
      circle(18, 106 + k * 20, 8);
      fill(0, 0, 100, 85);
      text(kindNames[k], 30, 110 + k * 20);
    }
    textAlign(CENTER);
  }

  if (hoverIndex >= 0 && viewing < 0) {
    // The museum label for the frame we are touching
    let i = hoverIndex;
    fill(235, 50, 8, 88);
    stroke(200, 40, 100, 40);
    strokeWeight(1);
    rect(width / 2 - 215, 490, 430, 66, 6);
    noStroke();
    fill(0, 0, 100);
    textSize(16);
    text("#" + (i + 1) + "  " + titles[i].substring(0, 55), width / 2, 513);
    fill(0, 0, 100, 80);
    textSize(13);
    text(cultures[i].substring(0, 50) + "  |  " + yearText(i), width / 2, 532);
    text(depts[i] + "  |  " + kindNames[kindIndex[i]], width / 2, 549);
  } else if (viewing < 0) {
    fill(0, 0, 100, 55);
    textSize(13);
    text("Walk: mouse near the edges or arrow keys.  Click an artwork to open it (the first click starts the sound).", width / 2, 572);
  }
}

// ---------- THE BLURRY BACKGROUND ----------
// We make the blurry picture only once for each artwork (blurring every frame would be slow).
let blurBg = null;       // the blurry picture
let blurFor = -1;        // which artwork the blurry picture belongs to

function makeBlur(i) {
  if (blurFor == i && blurBg != null && blurBg.width == width) {
    return;              // already made
  }
  if (blurBg != null) {
    blurBg.remove();
  }
  blurBg = createGraphics(width, height);
  blurBg.pixelDensity(1);
  let img = pictures[i].elt;
  // Make the artwork bigger than the screen, so it covers everything
  let k = max(width / img.naturalWidth, height / img.naturalHeight) * 1.2;
  let w = img.naturalWidth * k;
  let hh = img.naturalHeight * k;
  let ctx = blurBg.drawingContext;
  ctx.filter = 'blur(40px) saturate(1.4)';   // very blurry, colors a little stronger
  ctx.drawImage(img, (width - w) / 2, (height - hh) / 2, w, hh);
  ctx.filter = 'none';
  blurFor = i;
}

// ---------- THE BIG ARTWORK (opens when you click a frame) ----------
function drawViewer() {
  if (viewing >= 0) {
    let i = viewing;
    let h = getHue(i);
    let cx = width / 2;
    let cy = 235;

    // IF / ELSE: behind the artwork, a big blurry copy of it (only its color patches),
    // or a plain dark veil if there is no picture
    noStroke();
    if (pictureReady(i)) {
      makeBlur(i);
      image(blurBg, 0, 0, width, height);
      fill(0, 0, 0, 45);           // a little darker, so the artwork stands out
      rect(0, 0, width, height);
    } else {
      fill(235, 60, 4, 90);
      rect(0, 0, width, height);
    }

    // IF / ELSE: the real artwork, or (if there is none) the small drawing from the data
    if (pictureReady(i)) {
      let img = pictures[i].elt;
      // Fit the artwork inside the screen (400 tall), as big as possible
      let k = min((width - 100) / img.naturalWidth, 400 / img.naturalHeight);
      let w = img.naturalWidth * k;
      let hh = img.naturalHeight * k;
      drawingContext.drawImage(img, cx - w / 2, cy - hh / 2, w, hh);   // just the artwork, no frame
    } else {
      drawFrame(i, cx, cy, 2.2, 100, h);
      fill(0, 0, 100, 70);
      textAlign(CENTER);
      textSize(14);
      if (imageUrls[i] == "") {
        text("The museum has no picture of this object.", cx, 440);
      } else {
        text("Loading the picture...", cx, 440);
      }
    }

    // The museum label under the artwork
    textAlign(CENTER);
    noStroke();
    fill(0, 0, 100);
    textSize(17);
    text("#" + (i + 1) + "  " + titles[i].substring(0, 70), cx, 466);
    fill(0, 0, 100, 80);
    textSize(14);
    text(cultures[i].substring(0, 60) + "  |  " + yearText(i), cx, 487);
    text(depts[i] + "  |  " + kindNames[kindIndex[i]], cx, 505);
    fill(0, 0, 100, 50);
    textSize(13);
    text("Click anywhere or press ESC to close.   LEFT / RIGHT arrows = next artwork.", cx, 560);
  }
}

// The next (dir = 1) or the one before (dir = -1) artwork in the hall
function neighbor(i, dir) {
  let want = targetSlot[i] + dir;
  for (let j = 0; j < titles.length; j++) {
    if (targetSlot[j] == want) {
      return j;
    }
  }
  return i;
}

// ---------- THE TABS AT THE TOP ----------
function tabX(k) {
  return width / 2 + (k - 1) * 110;   // the center of tab number k
}

function overTab(k) {
  return mouseX > tabX(k) - 50 && mouseX < tabX(k) + 50 && mouseY > 42 && mouseY < 64;
}

// The mouse becomes a hand when you can click something
function updateCursor() {
  if (overThemeButton() || overSoundButton() || overFullButton() || viewing >= 0 || hoverIndex >= 0 || overTab(0) || overTab(1) || overTab(2)) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

// ---------- CONTROLS ----------
function mousePressed() {
  // The browser only allows sound after the first click, so we start it here
  if (audio == null) {
    startSound();
  }
  if (overThemeButton()) {
    nextTheme();               // the theme button: change the background color
  } else if (overSoundButton()) {
    toggleSound();             // the sound button
  } else if (overFullButton()) {
    toggleFull();              // the full screen button
  } else if (viewing >= 0) {
    viewing = -1;              // a click anywhere closes the big artwork
    bell(noteFreq(2), 0.08, 2);
  } else if (hoverIndex >= 0) {
    viewing = hoverIndex;      // a click on a frame opens it big
    bell(noteOf(viewing), 0.14, 4);           // its own note...
    bell(noteOf(viewing) * 1.5, 0.08, 4);     // ...and a fifth above it, like a chord
    loadPicture(viewing);
  } else {
    // A click on one of the three tabs changes the hall
    for (let k = 0; k < 3; k++) {
      if (overTab(k)) {
        story = k;
        arrange();
        hallSound();
      }
    }
  }
}

function keyPressed() {
  if (key == '1' || key == '2' || key == '3') {
    story = int(key) - 1;
    arrange();
    if (audio == null) {
      startSound();
    }
    hallSound();
  }
  if (key == 't' || key == 'T') {
    nextTheme();                   // T = next background theme
  }
  if (key == 'f' || key == 'F') {
    toggleFull();                  // F = full screen on / off
  }
  if (keyCode == 27) {
    viewing = -1;
  }
  // While an artwork is open, the arrow keys go to the next or the one before
  if (viewing >= 0 && keyCode == 39) {
    viewing = neighbor(viewing, 1);
    bell(noteOf(viewing), 0.12, 3);
    loadPicture(viewing);
  }
  if (viewing >= 0 && keyCode == 37) {
    viewing = neighbor(viewing, -1);
    bell(noteOf(viewing), 0.12, 3);
    loadPicture(viewing);
  }
}


// ============================================================
// THE DATA (80 real objects, Cleveland Museum of Art Open Access, CC0)
// Each array is one piece of information. Item number 0 in every array
// belongs to the same object, item number 1 to the next object, and so on.
// ============================================================

// DATA: the name of each object
let titles = [
  "Portrait", "On Morse Mountain, No. 6, Maine", "Poppy Filigree Table Lamp", "Globe Work Table (Globustisch)",
  "Wheel-Lock from a Hunting Rifle", "L'Heure du silence", "Venus tells Aeneas and his friend Achates to go to Carthage", "The Triumph of the Church",
  "Ta'khe", "Silk \"Sampot\" (Loin Cloth)", "Yellow-Glazed Bowl", "Sleeveless garment",
  "Brisé Fan", "Jar", "Earring", "Lace Fragment",
  "Fragment of Burial Clothing", "Tray with Pond Scene", "Tetradrachm: Head of Alexander III [The Great] (obverse); Athena (reverse)", "Langdale Pikes, Windermere",
  "Hampstead Heath, Looking Toward Harrow", "Street Singer and Child", "Fishmarket", "A Miller's Carriage",
  "Under the Flowers (Sous les Fleurs)", "The Resurrection of Christ", "Apocalypse: The Adoration of the Lamb—The Hymn of the Chosen", "Black and White Morion",
  "Protocorinthian (Early Black-Figure) Aryballos (Oil Flask): Animals", "Pillow Cover", "Diana and Her Nymphs", "Earring",
  "Linen Blouse", "Carved Wood Panel", "Hanging with niche design", "Sword",
  "Turban ornament", "Sarong", "Jug", "Vase",
  "Two Loom Widths Sewn Together", "Dish with Splashes of Green", "Reclining Nude with Cupid", "Menu Page (Angelus: Liqeur des Salésiens de Dom Bosco)",
  "Upper Paneling from a Sacristy Armoire", "Eight Scenes of Cherry Blossom: Arashiyama", "Tenjin Traveling to China", "Noh Costume (Chōken)",
  "Landscape with Fishermen", "Bridal Robe (Hwarot)", "Scarf", "Tripod Dish",
  "Forehead Pendant with Sun God Surya in a Chariot with Attendants", "Study of a Tulip (Wit en root boode)", "Breton Landscape", "Beaufort House, Chelsea",
  "Funeral Urn", "Fragment of a Border", "Dagger and Scabbard", "Headcloth (Yakan seputangan)",
  "Sash", "Tschinki (Wheel-Lock Hunting Rifle)", "Parasol Handle", "Square",
  "Triptych with Christ, the Virgin, and St. John the Evangelist", "Basket-Hilt Broadsword", "The Pipes of Pan", "Lace Pillow",
  "Pieta", "Ring", "Portrait of the Artist and His Model", "Paris by Night (Paris La Nuit)",
  "Illustration and Border Design for Kupfer-Bibel (Copper Bible)", "Halberd", "Flask or Sprinkler", "Mandala",
  "Textile Hanging", "Gilded Dish with Flowers and Leaves", "Lampas with compressed undulating vines", "Box"
];
// METADATA: the culture / place it was made
let cultures = [
  "America", "America", "America, New York", "Austria, Vienna",
  "Austria", "Belgium", "Belgium, 17th century", "Flanders",
  "Cambodia", "Cambodia", "China, Jiangxi province, Jingdezhen kilns, Ming dynasty (1368–1644), Zhengde mark and reign (1505–21)", "China, Qing dynasty (1644-1911)",
  "China, 19th century", "Colombia, 19th-20th century", "Cyprus", "Denmark",
  "Egypt, Egypto-Arabic, c. 10th - 11th century", "Egypt, New Kingdom (1540–1069 BCE), Dynasty 18", "Egypt, Greco-Roman period (332 BCE–395 CE), reign of Ptolemy I (303–282 BCE),  minted at Alexandria", "Britain",
  "England, 19th century", "England, 18th century", "France, 20th century", "France, 19th-20th century",
  "France", "Germany", "Germany", "Germany, early 17th Century",
  "Greek, Corinthian", "Greece, Cyclades Islands, Naxos, 18th-19th century", "Hungary", "Hungary",
  "Hungary", "India", "India, late 18th - early 19th century", "Indonesia, Sulawesi (Celebes)",
  "Java", "Indonesia, Java, North Coast, mid-19th century", "Iran", "Iran, Sasanian Empire (224–651 CE)",
  "Iran, 19th - early 20th century", "Iraq, Basra, Abbasid period (750–1258)", "Italy", "Italy",
  "Italy, Florence", "Japan, Shōwa period (1926–89)", "Japan, Momoyama period (1573–1615)", "Japan, Edo period (1615–1868)",
  "Korea, Joseon dynasty (1392–1910)", "Korea, Joseon dynasty (1392–1910)", "Mexico, late 18th-19th century", "Mexico, Aztec, 14th-16th century",
  "Nepal, Kathmandu Valley", "Netherlands", "Netherlands", "Netherlands",
  "Peru, Chimú", "Peru, South Coast, Paracas, Late Period", "Philippines", "Philippines",
  "Poland, 18th century", "Poland, Silesia, 17th century", "Russia, St. Petersburg", "Russia",
  "Russia", "Scotland, Stirling(?), 18th century", "Spain", "Spain",
  "Spain", "Sweden, 18th-19th century", "Sweden, late 19th Century", "Switzerland",
  "Switzerland", "Switzerland", "Syria", "Tibet",
  "Tibet", "Turkey, Iznik, Ottoman period (1299–1922)", "Turkey, Bursa", "Turkey, 19th century"
];
// METADATA: the year it was made (negative = BCE)
let years = [
  1919, 1928, 1902, 1805,
  1660, 1897, 1679, 1628,
  1750, 1900, 1505, 1800,
  1800, 1800, -499, 1600,
  900, -1540, -306, 1895,
  1816, 1761, 1902, 1890,
  1888, 1600, 1496, 1595,
  -645, 1700, 1853, 1700,
  1900, 1700, 1790, 1850,
  1800, 1840, 900, 224,
  1800, 830, 1755, 1911,
  1455, 1936, 1610, 1800,
  1600, 1850, 1775, 1325,
  1600, 1640, 1891, 1707,
  1150, -300, 1850, 1900,
  1700, 1630, 1886, 1700,
  1800, 1735, 1865, 1800,
  1500, 1700, 1899, 1903,
  1725, 1600, 1200, 1700,
  1900, 1580, 1600, 1800
];
// METADATA: the museum department that keeps it
let depts = [
  "Prints", "Drawings", "Decorative Art and Design", "Decorative Art and Design",
  "Medieval Art", "Prints", "Textiles", "European Painting and Sculpture",
  "Indian and Southeast Asian Art", "Textiles", "Chinese Art", "Textiles",
  "Decorative Art and Design", "Art of the Americas", "Greek and Roman Art", "Textiles",
  "Textiles", "Egyptian and Ancient Near Eastern Art", "Greek and Roman Art", "Prints",
  "Modern European Painting and Sculpture", "European Painting and Sculpture", "Modern European Painting and Sculpture", "Drawings",
  "Prints", "European Painting and Sculpture", "Prints", "Medieval Art",
  "Greek and Roman Art", "Textiles", "Modern European Painting and Sculpture", "Decorative Art and Design",
  "Textiles", "Indian and Southeast Asian Art", "Textiles", "Oceania",
  "Indian and Southeast Asian Art", "Textiles", "Islamic Art", "Egyptian and Ancient Near Eastern Art",
  "Textiles", "Islamic Art", "Drawings", "Prints",
  "Medieval Art", "Prints", "Japanese Art", "Textiles",
  "Korean Art", "Textiles", "Textiles", "Art of the Americas",
  "Indian and Southeast Asian Art", "Drawings", "Modern European Painting and Sculpture", "Prints",
  "Art of the Americas", "Textiles", "Oceania", "Textiles",
  "Textiles", "Medieval Art", "Decorative Art and Design", "Textiles",
  "Modern European Painting and Sculpture", "Medieval Art", "Drawings", "Textiles",
  "Medieval Art", "Decorative Art and Design", "Prints", "Prints",
  "Drawings", "Medieval Art", "Islamic Art", "Indian and Southeast Asian Art",
  "Textiles", "Islamic Art", "Textiles", "Decorative Art and Design"
];
// DATA: web address of the real picture of each object (empty = no picture)
let imageUrls = [
  "https://openaccess-cdn.clevelandart.org/2018.1072/2018.1072_web.jpg", "https://openaccess-cdn.clevelandart.org/2020.135/2020.135_web.jpg", "https://openaccess-cdn.clevelandart.org/2018.275/2018.275_web.jpg", "https://openaccess-cdn.clevelandart.org/2020.199/2020.199_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1916.1546/1916.1546_web.jpg", "https://openaccess-cdn.clevelandart.org/2016.222/2016.222_web.jpg", "https://openaccess-cdn.clevelandart.org/1915.79.1/1915.79.1_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1037/1916.1037_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1918.365/1918.365_web.jpg", "https://openaccess-cdn.clevelandart.org/1925.117/1925.117_web.jpg", "https://openaccess-cdn.clevelandart.org/2020.180/2020.180_web.jpg", "https://openaccess-cdn.clevelandart.org/1915.410/1915.410_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1916.366/1916.366_web.jpg", "https://openaccess-cdn.clevelandart.org/1921.1522/1921.1522_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.131/1916.131_web.jpg", "https://openaccess-cdn.clevelandart.org/1920.1103/1920.1103_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1914.525/1914.525_web.jpg", "https://openaccess-cdn.clevelandart.org/1914.538/1914.538_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.994/1916.994_web.jpg", "https://openaccess-cdn.clevelandart.org/2016.96/2016.96_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1916.1027/1916.1027_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1030/1916.1030_web.jpg", "https://openaccess-cdn.clevelandart.org/2020.113/2020.113_web.jpg", "https://openaccess-cdn.clevelandart.org/2015.449/2015.449_web.jpg",
  "https://openaccess-cdn.clevelandart.org/2016.90/2016.90_web.jpg", "https://openaccess-cdn.clevelandart.org/2017.192/2017.192_web.jpg", "https://openaccess-cdn.clevelandart.org/2015.580/2015.580_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1080/1916.1080_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1915.532/1915.532_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1234/1916.1234_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1024/1916.1024_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.147/1916.147_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1918.568/1918.568_web.jpg", "https://openaccess-cdn.clevelandart.org/1917.1648/1917.1648_web.jpg", "https://openaccess-cdn.clevelandart.org/1915.667/1915.667_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1012/1916.1012_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1916.196/1916.196_web.jpg", "https://openaccess-cdn.clevelandart.org/1917.26/1917.26_web.jpg", "https://openaccess-cdn.clevelandart.org/1915.306/1915.306_web.jpg", "https://openaccess-cdn.clevelandart.org/1915.540/1915.540_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1915.656/1915.656_web.jpg", "https://openaccess-cdn.clevelandart.org/1915.304/1915.304_web.jpg", "https://openaccess-cdn.clevelandart.org/2019.257/2019.257_web.jpg", "https://openaccess-cdn.clevelandart.org/2016.149/2016.149_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1915.526/1915.526_web.jpg", "https://openaccess-cdn.clevelandart.org/2016.86/2016.86_web.jpg", "https://openaccess-cdn.clevelandart.org/2015.456/2015.456_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1/1916.1_web.jpg",
  "https://openaccess-cdn.clevelandart.org/2015.516/2015.516_web.jpg", "https://openaccess-cdn.clevelandart.org/1918.549/1918.549_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1280/1916.1280_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.911/1916.911_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1915.337/1915.337_web.jpg", "https://openaccess-cdn.clevelandart.org/2020.130/2020.130_web.jpg", "https://openaccess-cdn.clevelandart.org/2020.117/2020.117_web.jpg", "https://openaccess-cdn.clevelandart.org/2020.163/2020.163_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1916.909/1916.909_web.jpg", "https://openaccess-cdn.clevelandart.org/1921.1550/1921.1550_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1013/1916.1013_web.jpg", "https://openaccess-cdn.clevelandart.org/1917.746/1917.746_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1916.1281/1916.1281_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1782/1916.1782_web.jpg", "https://openaccess-cdn.clevelandart.org/2018.226/2018.226_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1418/1916.1418_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1918.404/1918.404_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.703/1916.703_web.jpg", "https://openaccess-cdn.clevelandart.org/2015.446/2015.446_web.jpg", "https://openaccess-cdn.clevelandart.org/1914.533/1914.533_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1915.3/1915.3_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.149/1916.149_web.jpg", "https://openaccess-cdn.clevelandart.org/1918.127/1918.127_web.jpg", "https://openaccess-cdn.clevelandart.org/2016.243/2016.243_web.jpg",
  "https://openaccess-cdn.clevelandart.org/2015.439/2015.439_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.1554/1916.1554_web.jpg", "https://openaccess-cdn.clevelandart.org/1919.235/1919.235_web.jpg", "https://openaccess-cdn.clevelandart.org/1915.316/1915.316_web.jpg",
  "https://openaccess-cdn.clevelandart.org/1917.39/1917.39_web.jpg", "https://openaccess-cdn.clevelandart.org/1915.663/1915.663_web.jpg", "https://openaccess-cdn.clevelandart.org/1915.676/1915.676_web.jpg", "https://openaccess-cdn.clevelandart.org/1916.346/1916.346_web.jpg"
];
// METADATA: kind of object (0 cloth, 1 pictures, 2 weapons, 3 jewelry and coins, 4 home and other)
let kindIndex = [
  1, 1, 4, 4,
  2, 1, 0, 1,
  4, 0, 4, 0,
  3, 4, 3, 0,
  0, 3, 3, 1,
  1, 1, 1, 1,
  1, 1, 1, 2,
  4, 0, 1, 3,
  0, 4, 0, 2,
  3, 0, 4, 4,
  0, 4, 1, 1,
  4, 1, 1, 0,
  1, 0, 0, 4,
  3, 1, 1, 1,
  4, 0, 2, 0,
  0, 2, 3, 0,
  1, 2, 1, 0,
  4, 3, 1, 1,
  1, 2, 3, 1,
  0, 4, 0, 4
];
// METADATA: longitude of the country where it was made (center of the country, spread a little so objects from one country do not sit on the same spot; negative = west)
let lons = [
  -95.86, -101.58, -98.36, 17.74,
  11.62, 8.05, 1.06, 4.99,
  107.03, 102.8, 106.79, 101.38,
  104.43, -74.1, 33.4, 10.0,
  33.14, 28.25, 31.01, 1.99,
  -5.29, -1.2, 5.38, -1.05,
  2.57, 13.8, 6.72, 10.69,
  24.71, 19.39, 22.62, 16.11,
  19.77, 81.25, 76.8, 115.96,
  111.65, 114.09, 56.18, 51.0,
  53.92, 43.7, 15.48, 9.47,
  12.85, 140.9, 135.47, 138.53,
  130.52, 125.38, -100.22, -104.73,
  84.1, 8.77, 1.54, 5.59,
  -72.92, -77.1, 124.93, 120.69,
  22.56, 15.85, 109.53, 100.1,
  105.37, -4.2, -0.93, -6.71,
  -3.46, 19.61, 10.8, 11.3,
  4.84, 8.47, 38.9, 90.46,
  85.61, 37.91, 32.25, 35.44
];