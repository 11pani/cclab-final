// Assignment 6 — A Collection, Two Stories
// Simplified revision made with Codex assistance. Learn each step before presenting.
// Collection: Cleveland Museum of Art Open Access, https://www.clevelandart.org/open-access
// data.js preserves the earlier selection of 80 records and representative dates.

let order = [];       // The object index assigned to each grid position.
let dotX = [];        // Current animated position of each object.
let dotY = [];
let mode = 1;
let hovered = -1;
let selected = -1;

// STEP 1: Create the canvas and one position for every data record.
function setup() {
  let canvas = createCanvas(600, 600);
  canvas.attribute('tabindex', '0');
  canvas.attribute('aria-label', '80 museum objects. Press 1 or 2 to change the arrangement.');
  textFont('monospace');
  for (let i = 0; i < titles.length; i++) {
    order.push(i);
    dotX.push(300);
    dotY.push(290);
  }
}

// STEP 2: Reduce the museum departments to three readable color groups.
// These are display groups chosen for this visualization, not museum categories.
function groupOf(i) {
  if (depts[i] === 'Textiles') return 0;
  if (depts[i].includes('Print') || depts[i].includes('Drawing')) return 1;
  return 2;
}

function groupColor(i) {
  if (groupOf(i) === 0) return '#f38bb2';
  if (groupOf(i) === 1) return '#b3a0f5';
  return '#c8dc83';
}

function draw() {
  background('#181320');
  fill('#f2eadb');
  noStroke();
  textSize(22);
  text('A COLLECTION, TWO STORIES', 28, 38);
  textSize(11);
  text('80 MUSEUM OBJECTS / ONE DOT = ONE OBJECT', 28, 61);

  // STEP 3: Visible buttons and instructions describe the two arrangements.
  drawButton(28, 80, 1, '1  COLLECTION');
  drawButton(205, 80, 2, '2  CHRONOLOGY');
  fill('#d0c4d8');
  text(mode === 1 ? 'Original selection order; color shows material / medium group.'
    : 'Oldest → newest, read left to right, then top to bottom.', 28, 126);

  hovered = -1;
  // STEP 4: A loop turns all 80 records into a 10-column grid.
  for (let slot = 0; slot < order.length; slot++) {
    let i = order[slot];
    let column = slot % 10;
    let row = floor(slot / 10);
    let targetX = 55 + column * 54;
    let targetY = 160 + row * 36;

    // STEP 5: Move 12% of the remaining distance each frame.
    dotX[i] = lerp(dotX[i], targetX, 0.12);
    dotY[i] = lerp(dotY[i], targetY, 0.12);
    if (dist(mouseX, mouseY, dotX[i], dotY[i]) < 15) hovered = i;
    fill(groupColor(i));
    stroke(i === selected ? '#ffffff' : '#181320');
    strokeWeight(i === selected ? 3 : 1);
    circle(dotX[i], dotY[i], 22);
  }

  // STEP 6: Hover for details; clicking keeps an object selected.
  let active = hovered >= 0 ? hovered : selected;
  if (active >= 0) {
    noFill();
    stroke('#ffffff');
    strokeWeight(1);
    circle(dotX[active], dotY[active], 31);
  }
  noStroke();
  fill('#d0c4d8');
  textSize(10);
  text('PINK: TEXTILES   LILAC: PRINTS / DRAWINGS   LIME: OTHER', 28, 443);
  fill('#27202f');
  rect(24, 455, 552, 112);
  fill('#f2eadb');
  textSize(12);
  if (active >= 0) {
    text(titles[active], 36, 465, 528, 35);
    textSize(10);
    text(cultures[active], 36, 503, 528, 27);
    let date = years[active] < 0 ? abs(years[active]) + ' BCE' : years[active] + ' CE';
    text('Representative date: ' + date, 36, 546);
  } else {
    text('Hover over a dot to read its record.', 36, 487);
    text('Click to keep it selected. Press R to clear.', 36, 515);
  }
  textSize(9);
  fill('#bcb0c7');
  text('DATA: CLEVELAND MUSEUM OF ART / OPEN ACCESS', 28, 586);
}

function drawButton(x, y, number, label) {
  stroke('#a994b3');
  strokeWeight(1);
  fill(mode === number ? '#d9c4dd' : '#27202f');
  rect(x, y, 165, 29);
  noStroke();
  fill(mode === number ? '#181320' : '#f2eadb');
  textSize(12);
  text(label, x + 10, y + 19);
}

// STEP 7: Reorder the index array; never separate titles from their metadata.
function changeMode(number) {
  mode = number;
  if (mode === 1) order.sort((a, b) => a - b);
  if (mode === 2) order.sort((a, b) => years[a] - years[b] || a - b);
}

function mousePressed() {
  if (mouseY >= 80 && mouseY <= 109) {
    if (mouseX >= 28 && mouseX <= 193) changeMode(1);
    if (mouseX >= 205 && mouseX <= 370) changeMode(2);
  } else {
    selected = hovered;
  }
}

function keyPressed() {
  if (key === '1') changeMode(1);
  if (key === '2') changeMode(2);
  if (key === 'r' || key === 'R') selected = -1;
  if (key === '1' || key === '2') return false;
}
