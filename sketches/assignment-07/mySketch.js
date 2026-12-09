// Flute sound

let ghosts = [];
let portalTime = 0;
let ghostIntroPage = 0;
let hurtTime = 0;
let endTime = 0;
let drankSoup = false;
let forgetTime = 0;
let scene = 1;
let yun;
let hasXiao = false;
let memories = [];
let found = 0;
let glowTime = 0;

let lianX = 500;
let lianY = 200;
let ending = false;

let audioContext;
let melodyBusy = false;
let memoryText = "";
let memoryTitle = "";
let reunionPage = 0;

let xiaoImage;

function preload() {
  xiaoImage = loadImage("xiao.png");
}

function setup() {
  createCanvas(600, 400);
  textSize(14);
  resetGame();
}

function resetGame() {
  scene = 1;
  memoryText = "";
  reunionPage = 0;
  endTime = 0;
  drankSoup = false;
  forgetTime = 0;
  portalTime = 0;
  ghostIntroPage = 0;
  hurtTime = 0;
  ghosts = [new Ghost(220,180,0), new Ghost(400,240,2), new Ghost(320,110,4)];
  yun = new Player(50, 200);
  hasXiao = false;
  found = 0;
  glowTime = 0;
  ending = false;
  lianX = 500;
  lianY = 200;

  memories = [
    new MemoryItem(150, 100, "Hairpin"),
    new MemoryItem(350, 280, "Love poem"),
    new MemoryItem(470, 120, "Yun portrait")
  ];
}

function draw() {
  background(25);
  textSize(14);textAlign(LEFT);
  noStroke();

  switch (scene) {
    case 6:
      drawStayEnding();
      break;
    case 5:
      drawReunion();
      break;
    case 7:
      drawGhostArrival();
      break;
    case 4:
      portalTime++;
      drawAshTransition();
      if(portalTime>300) {scene=7;ghostIntroPage=0;yun.x=50;yun.y=200;}
      break;
    case 1:
      background(239, 226, 202);
      paperLandscape(false);

      drawAntiqueObjects();

      // Antique table
      fill(110, 75, 55);
      rect(400, 240, 130, 20);
      rect(415, 260, 10, 70);
      rect(505, 260, 10, 70);

      if (hasXiao == false) {
        // Bamboo xiao picture
        image(xiaoImage, 444, 140, 14, 100, 440, 10, 210, 1515);

        if (dist(yun.x + 15, yun.y + 15, 454, 220) < 30) {
          hasXiao = true;
          memoryTitle="THE SELLER";
          memoryText="A failed instrument. No one has ever made it sound.\nTake it for a few coins, if you like.";
        }
      } else {
        fill(85, 58, 51);
        text("Yun buys the failed xiao. Click to try playing it.", 20, 375);
      }

      yun.move();
      yun.show();
      // Text goes above the scenery
      push();
      noStroke();
      fill(239, 226, 202);
      rect(14, 14, 572, 68);
      fill(85, 58, 51);
      textAlign(LEFT);
      textSize(14);
      text("1. The Antique Market", 20, 31);
      textSize(12);
      text("Today, Yun wanders through an old antique market.", 20, 52);
      text("WASD: browse the stalls. An old bamboo xiao catches her eye.", 20, 71);
      pop();
      paperFrame();
      break;

    case 2:
      background(239, 226, 202);
      drawMarket();
      paperLandscape(true);
      if (memoryText == "" && hurtTime > 0) hurtTime--;
      for (let ghost of ghosts) { if(memoryText == "") ghost.update(); ghost.show(); }

      // Lanterns
      for (let x = 70; x < width; x += 110) {
        stroke(140, 95, 75);
        line(x, 0, x, 55);
        noStroke();
        fill(190, 45, 55);
        ellipse(x, 65, 32, 40);
        fill(245, 180, 90);
        rect(x - 3, 85, 6, 12);
      }

      fill(85, 58, 51);
      text("2. The Ghost Market", 20, 25);
      fill(255,225,200);
      if(memoryText=="") text("Click: reveal memories / still ghosts.  Collected: " + found + "/3",20,375);

      if(memoryText == "") yun.move();

      for (let i = 0; i < memories.length; i++) {
        memories[i].show();
        if(memoryText == "") memories[i].checkCollision();
      }

      if (glowTime > 0) {
        glowTime--;
      }

      // Show Lian after 3 memories
      if (found == 3 && memoryText == "") {
        drawTraditionalLian(lianX, lianY);
        fill(255);
        text("Lian", lianX, lianY - 10);
        text("A man waits beneath the last lantern. Walk toward him.", 20, 350);

        if (dist(yun.x, yun.y, lianX, lianY) < 40) {
          scene = 5;
          reunionPage = 0;
        }
      }


      yun.show();
      paperFrame();
      break;

    case 3:
      drawBridgeScene();
      fill(85,58,51); text("3. The River of Forgetting",24,34);
      if (!drankSoup) {
        drawWoman(115,205,"#bc4554"); drawTraditionalLian(65,205);
        drawBowl(205,225); drawBowl(245,225);
        drawFinalChoice();
      } else if (!ending) {
        forgetTime++;
        // Forget the past
        if(forgetTime<180) {
          drawWoman(yun.x,yun.y,"#bc4554");drawTraditionalLian(lianX,lianY);
          push();noStroke();fill(48,51,68,min(forgetTime,150));rect(30,265,540,108);
          fill(239,216,186);textAlign(CENTER);textSize(14);
          text("The names disappear first. Then the faces. Then the song.",300,302);
          text("Neither remembers why they came here.",300,329);pop();
        } else {
          text("WASD: walk toward the light.",24,365);
          if(yun.x-lianX<65 || keyIsDown(65)) yun.move();
          yun.y=constrain(yun.y,180,215);
          if(lianX<yun.x-35) lianX+=1.5;
          if(lianX>yun.x-25) lianX-=1.5;
          lianY=yun.y;
          drawTraditionalLian(lianX,lianY);drawWoman(yun.x,yun.y,"#bc4554");
          if(yun.x>535 && lianX>490) {ending=true;endTime=0;}
        }
      } else {endTime++;drawRebirth();}
      paperFrame();
      break;
  }
  if(memoryText != "") drawMemoryDialogue();
}

// Play sound after clicking
async function playXiao() {
  try {
    if(!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    await audioContext.resume();
    if(audioContext.state != "running") return;
    if(melodyBusy) return;
    melodyBusy=true;
    let notes=[440,523.25,587.33,523.25,440,392];
    let start=audioContext.currentTime+.04;
    for(let i=0;i<notes.length;i++) {
      let tone=audioContext.createOscillator();
      let breath=audioContext.createOscillator();
      let gain=audioContext.createGain();
      let soft=audioContext.createGain();
      let at=start+i*.42;
      tone.type="sine";tone.frequency.setValueAtTime(notes[i],at);
      breath.type="sine";breath.frequency.setValueAtTime(notes[i]*2,at);
      soft.gain.value=.12;breath.connect(soft);soft.connect(gain);
      tone.connect(gain);gain.connect(audioContext.destination);
      gain.gain.setValueAtTime(0,at);
      gain.gain.linearRampToValueAtTime(.22,at+.09);
      gain.gain.exponentialRampToValueAtTime(.001,at+.65);
      tone.start(at);breath.start(at);tone.stop(at+.7);breath.stop(at+.7);
      if(i==notes.length-1) tone.onended=()=>{melodyBusy=false;};
    }
  } catch(error) {console.warn("Audio unavailable:", error);melodyBusy=false;}
}

function mousePressed() {
  // Only clicks inside the canvas
  if (mouseX < 0 || mouseX > width ||
      mouseY < 0 || mouseY > height) {
    return;
  }

  if(scene==7) {ghostIntroPage++;if(ghostIntroPage>=ghostArrivalLines.length) scene=2;return;}
  if(scene==6) {
    if(mouseX>240 && mouseX<360 && mouseY>340 && mouseY<375) resetGame();
    else playXiao();
    return;
  }
  if(memoryText != "") {memoryText="";return;}
  if(scene == 5) {
    reunionPage++;
    if(reunionPage>=reunionLines.length) {
      scene=3;yun.x=90;yun.y=200;lianX=50;lianY=200;
    }
    return;
  }
  if(scene == 1 && !hasXiao) return;
  if (scene == 1 && hasXiao) {
    playXiao();
    scene = 4;
    portalTime = 0;
    yun.x = 50;
    yun.y = 200;
  } else if (scene == 2) {
    playXiao();
    glowTime = 180;
  } else if (scene == 3 && !drankSoup) {
    if(mouseY>=330 && mouseY<=372) {
      if(mouseX>=35 && mouseX<=290) {scene=6;playXiao();}
      else if(mouseX>=310 && mouseX<=565) {drankSoup=true;forgetTime=0;playXiao();}
    }
  } else if (scene == 3 && ending && endTime > 420) {
    if (mouseX > 240 && mouseX < 360 &&
        mouseY > 340 && mouseY < 375) {
      resetGame();
    }
  }
}

// WASD keys
function keyPressed() {
  if (keyCode == 65 || keyCode == 68 ||
      keyCode == 87 || keyCode == 83) {
    return false;
  }
}

class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 30;
    this.speed = 3;
  }

  move() {
    if(memoryText != "") return;
    if (keyIsDown(65)) this.x -= this.speed;
    if (keyIsDown(68)) this.x += this.speed;
    if (keyIsDown(87)) this.y -= this.speed;
    if (keyIsDown(83)) this.y += this.speed;

    this.x = constrain(this.x, 0, width - this.size);
    this.y = constrain(this.y, 70, height - 65);
  }

  show() {
    noStroke();
    if (scene == 1) {
      drawModernYun(this.x, this.y);
    } else {
      drawWoman(this.x, this.y, "#bc4554");
    }

    fill(255, 225, 200);
    push();
    textAlign(CENTER);
    textSize(11);
    fill(255, 75, 165);
    text("Yun", this.x + 15, this.y - 34);
    pop();
  }
}

class MemoryItem {
  constructor(x, y, name) {
    this.x = x;
    this.y = y;
    this.name = name;
    this.collected = false;
  }

  show() {
    if (this.collected == false) {
      noStroke();

      push();drawingContext.globalAlpha=glowTime>0?1:.24;
      drawMemory(this.x, this.y, this.name);pop();

      if (glowTime > 0) {
        fill(255, 225, 190);
        text(this.name, this.x - 25, this.y - 20);
      }
    }
  }

  checkCollision() {
    // Collect while glowing
    if (this.collected == false && glowTime > 0 &&
        dist(yun.x + 15, yun.y + 15, this.x, this.y) < 25) {
      this.collected = true;
      found++;
      memoryTitle=this.name;
      if(this.name=="Hairpin") memoryText="He fastened this pin into her hair before they parted.\nShe remembers his hands, but not yet his name.";
      else if(this.name=="Love poem") memoryText="By lamplight I once traced your brows; now I draw only you.\nA poem in his handwriting, kept long after she was gone.";
      else memoryText="The woman in the painting has her face, her hairpin, these sleeves.\nThe inscription reads: To my beloved, Yun.";
    }
  }
}

// Draw characters and scenery
function drawWoman(x,y,robe) {
  push(); translate(x+15,y+15);
  let sway = sin(frameCount*0.035)*2;
  noStroke(); fill(15,12,22,75); ellipse(0,29,46,9);
  fill(22,16,26); ellipse(0,-20,25,33); ellipse(0,-37,17,12);
  fill(robe);
  beginShape(); vertex(-9,-9); vertex(8,-9); vertex(17,29); vertex(-19,29); endShape(CLOSE);
  beginShape(); vertex(-8,-7); vertex(-25,12+sway); vertex(-17,22+sway); vertex(-3,5); endShape(CLOSE);
  beginShape(); vertex(8,-7); vertex(25,12-sway); vertex(17,22-sway); vertex(3,5); endShape(CLOSE);
  fill(235,209,178); ellipse(1,-22,15,20);
  fill(25,16,24); arc(0,-27,21,20,PI,TWO_PI);
  stroke(35,18,28); strokeWeight(1.5); line(0,-23,4,-23);
  stroke(224,177,104); line(-7,-10,3,4); line(8,-10,3,4); line(-10,10,10,10);
  stroke(212,79,77); line(-13,-37,14,-37);
  noStroke(); fill(227,181,105); circle(14,-37,4);
  for(let i=0;i<3;i++) { push(); translate(-8+i*8,19); rotate(PI/4); rect(-2,-2,4,4); pop(); }
  pop();
}
function drawMarket() {
  noStroke();
  for(let x=0;x<600;x+=100) {
    fill(38, 33, 46); rect(x,90,85,240);
    fill(29, 28, 39); quad(x-8,95,x+42,62,x+94,95,x+84,104);
    fill(114,45,48,90); rect(x+18,130,45,64);
    stroke(23,18,25); line(x+40,130,x+40,194); line(x+18,160,x+63,160); noStroke();
  }
  fill(78, 58, 68); quad(0,330,600,330,600,400,0,400);
  for(let i=0;i<7;i++) {fill(160,150,170,12); ellipse((frameCount*.25+i*105)%740-70,280+i%3*22,150,24);}
}
class Ghost {
  constructor(x,y,phase) { this.x=x; this.y=y; this.homeY=y; this.phase=phase; }
  update() {
    if(glowTime <= 0) {
      this.x += sin(frameCount*.014+this.phase)*1.1;
      this.y = this.homeY+sin(frameCount*.023+this.phase)*28;
      this.x = constrain(this.x,90,540);
      if(hurtTime == 0 && dist(yun.x+15,yun.y+15,this.x,this.y)<30) {
        yun.x=50; yun.y=200; hurtTime=100;
      }
    }
  }
  show() {
    push(); translate(this.x,this.y); noStroke();
    fill(220,215,207,glowTime>0?90:210);
    beginShape(); vertex(-18,17); bezierVertex(-26,-35,25,-35,19,16);
    vertex(13,26); vertex(5,17); vertex(-3,29); vertex(-11,19); vertex(-18,27); endShape(CLOSE);
    fill(38,29,42); ellipse(-7,-6,4,8); ellipse(7,-6,4,8); ellipse(0,7,5,8);
    fill(161,44,51); rect(-7,-26,14,20); fill(220,182,112); rect(-1,-23,2,13);
    pop();
    if(hurtTime>0) {fill(255,220,190); text("A ghost pushed you back. Play the xiao to still them.",20,348);}
  }
}


// Modern Yun
function drawModernYun(x,y) {
  push(); translate(x+15,y+15); noStroke();
  fill(15,12,22,60); ellipse(0,29,39,8);
  fill(28,24,32); ellipse(0,-21,25,32);
  fill(238,211,187); ellipse(1,-22,16,20);
  fill(28,24,32); arc(0,-28,23,19,PI,TWO_PI);
  fill(196,177,149);
  beginShape(); vertex(-9,-10); vertex(9,-10); vertex(13,12); vertex(-13,12); endShape(CLOSE);
  stroke(196,177,149); strokeWeight(8); line(-9,-5,-17,12); line(9,-5,17,12);
  stroke(49,61,77); strokeWeight(7); line(-6,12,-7,25); line(6,12,7,25);
  stroke(235,225,210); strokeWeight(5); line(-10,28,-3,28); line(5,28,13,28);
  stroke(65,41,34); strokeWeight(2); line(8,-8,-10,9);
  noStroke(); fill(113,70,49); rect(-15,5,12,12,3);
  fill(30); ellipse(4,-23,2,2); pop();
}

function paperFrame() {
  push(); noFill(); stroke(157,65,60); strokeWeight(5); rect(7,7,586,386);
  stroke(213,161,100); strokeWeight(1); rect(13,13,574,374);
  for(let x=22;x<590;x+=23) {line(x,9,x+7,15); line(x,391,x+7,385);}
  for(let x of [24,576]) for(let y of [24,376]) {push(); translate(x,y); rotate(PI/4); rect(-6,-6,12,12); pop();}
  pop();
}
function paperLandscape(dark) {
  push(); noStroke();
  if(!dark) {
    fill(57,43,46); for(let x=0;x<600;x+=80) {rect(x,95,65,115); quad(x-5,95,x+32,65,x+72,95,x+65,105);}
    fill(180,125,77); for(let x=20;x<600;x+=80) {rect(x,115,21,31);}
  }
  stroke(dark?color(116,58,63):color(123,81,59)); strokeWeight(3);
  for(let side of [0,600]) {
    line(side,290,side==0?48:552,170);
    for(let i=0;i<5;i++) {let x=side+(side==0?1:-1)*(i*9); let y=255-i*17;
      line(x,y,x+(side==0?27:-27),y-12);
      noStroke(); fill(167,62,67); for(let j=0;j<5;j++) {ellipse(x+cos(j*TWO_PI/5)*7,y+sin(j*TWO_PI/5)*7,8,5);} stroke(116,58,63);
    }
  }
  pop();
}
function drawMemory(x,y,name) {
  push();translate(x,y);stroke(234,192,116);strokeWeight(1.5);noFill();
  if(name=="Hairpin") {
    line(-10,8,10,-8);
    for(let a=0;a<5;a++) ellipse(9+cos(a*TWO_PI/5)*4,-8+sin(a*TWO_PI/5)*4,5,3);
  } else if(name=="Love poem") {
    fill(231,207,164);quad(-13,-15,11,-13,14,15,-11,17);
    stroke(188,151,110);line(-11,-1,12,1);

    noStroke();fill(155,51,50);rect(-8,9,4,4);
  } else if(name=="Yun portrait") {
    noStroke();fill(216,188,142);rect(-14,-20,28,40);
    fill(108,64,45);rect(-17,-22,34,4);rect(-17,19,34,4);
    fill(36,28,34);ellipse(0,-6,12,18);ellipse(0,-16,8,6);
    fill(190,71,81);quad(-5,1,5,1,10,16,-10,16);
    fill(236,210,179);ellipse(0,-7,8,10);
    stroke(64,36,39);strokeWeight(.65);line(-2,-8,-.6,-8);line(.6,-8,2,-8);line(-1,-4,1,-4);
    stroke(215,174,101);strokeWeight(1);line(-4,1,0,6);line(4,1,0,6);line(-7,-16,7,-16);
    noStroke();fill(153,45,47);rect(9,11,3,4);
  }
  pop();
}
function drawBowl(x,y) {
  push(); translate(x,y); noStroke(); fill(220,188,142); arc(0,0,27,20,0,PI); ellipse(0,0,27,6);
  noFill(); stroke(220,205,176,100); bezier(-4,-5,-15,-20,8,-22,-2,-34); pop();
}
function drawBridgeScene() {
  background(239, 226, 202);
  // Twinkling stars
  push(); noStroke();
  for(let i=0;i<38;i++) {
    let sx=28+(i*83)%544;
    let sy=48+(i*47)%87;
    let light=125+100*sin(frameCount*0.025+i*1.7);
    fill(151,108,67,light); circle(sx,sy,i%5==0?3:1.5);
    if(i%7==0) {stroke(151,108,67,light*.7);strokeWeight(1);line(sx-3,sy,sx+3,sy);line(sx,sy-3,sx,sy+3);noStroke();}
  }
  pop(); noStroke(); fill(189,137,109); circle(450,85,70);
  for(let layer=0;layer<3;layer++) {fill(45+layer*12,35+layer*7,47+layer*6);beginShape();vertex(0,260);for(let x=0;x<=600;x+=20)vertex(x,160+layer*28-sin(x*.015+layer)*35);vertex(600,300);endShape(CLOSE);}
  fill(54, 82, 89);rect(0,240,600,160);
  // Moving water
  push(); noFill(); strokeWeight(1);
  for(let y=263;y<380;y+=15) {
    stroke(127,159,151,85);
    for(let j=-1;j<9;j++) {
      let start=((j*80+frameCount*0.45+y*2)%720)-80;
      beginShape();
      for(let dx=0;dx<=48;dx+=6) vertex(start+dx,y+sin(dx*.09+frameCount*.025+y)*2.5);
      endShape();
    }
  }
  // Moon reflection
  stroke(207,166,117,65);
  for(let i=0;i<8;i++) {let yy=261+i*13;let cx=450+sin(frameCount*.02+i)*10;let half=10+i*3;line(cx-half,yy,cx+half,yy);}
  pop();
  noStroke();fill(114,44,49);rect(0,180,600,70);
  fill(202,118,88);rect(0,178,600,5);rect(0,245,600,5);
  for(let x=18;x<600;x+=48){fill(147,58,56);rect(x,153,7,95);fill(227,166,104);ellipse(x+3,150,12,8);noFill();stroke(205,125,94);strokeWeight(1);quad(x+10,194,x+24,182,x+39,194,x+24,208);noStroke();}
  for(let x=20;x<600;x+=24){fill(80,31,39);rect(x,225,1,17);}
}
function drawRebirth() {
  if(endTime<240) {
    push();translate(250,185);drawWoman(0,0,"#bc4554");drawTraditionalLian(45,0);pop();
    // Paper flames
    for(let i=0;i<18;i++) {let x=235+i*6;let h=constrain(endTime*.45,0,100)+sin(frameCount*.09+i)*12;
      fill(i%2==0?color(185,55,44):color(235,153,66));beginShape();vertex(x,250);bezierVertex(x-14,230,x+15,220,x+sin(i)*8,250-h);bezierVertex(x+22,220,x+10,240,x+13,250);endShape(CLOSE);}
    fill(245,220,180);textAlign(CENTER);text("Their paper bodies return to ash.",300,325);textAlign(LEFT);
  } else {
    let fade=constrain((endTime-240)/180,0,1); noStroke();fill(243,220,186,fade*255);rect(15,15,570,370);
    for(let i=0;i<55;i++){let x=260+sin(i*14)*70+sin(endTime*.01+i)*20;let y=240-((endTime-240)*.7+i*13)%240;fill(196,133,66,180);push();translate(x,y);rotate(i+endTime*.01);rect(-2,-2,4,4);pop();}
    if(endTime>420){
      fill(234,210,174);rect(15,15,570,370);
      stroke(160,94,75);strokeWeight(2);line(60,255,540,255);noStroke();
      // Meet again in a new life
      drawModernYun(255,215);drawModernLian(310,215);
      fill(117,54,54);textAlign(CENTER);textSize(22);text("Another life. A new beginning.",300,95);textSize(13);
      text("They remember nothing of their former lives.",300,282);
      text("Years later, a chance meeting becomes a first date.",300,301);
      text("As strangers, they slowly fall in love again.",300,320);
      fill(133,53,56);rect(240,340,120,35,4);fill(250,226,187);text("PLAY AGAIN",300,363);textAlign(LEFT);
    }
  }
}

function drawTraditionalLian(x,y) {
  push(); translate(x+15,y+15); noStroke();
  let sway=sin(frameCount*.035)*2;
  fill(15,12,22,75); ellipse(0,29,46,9);
  fill(27,24,33); rect(-11,-32,22,30,5); ellipse(0,-38,12,10);
  fill(100,119,137); quad(-12,-10,12,-10,18,29,-18,29);
  quad(-11,-8,-26,11+sway,-19,20+sway,-3,4);
  quad(11,-8,26,11-sway,19,20-sway,3,4);
  fill(235,209,178); ellipse(0,-23,17,21);
  fill(27,24,33); arc(0,-29,23,17,PI,TWO_PI);
  stroke(40,30,37);strokeWeight(1.5);line(-6,-26,-2,-27);line(2,-27,6,-26);
  stroke(220,181,115);line(-8,-10,2,3);line(8,-10,2,3);line(-13,9,13,9);
  noStroke();fill(47,52,68);rect(-13,8,26,5);fill(220,181,115);rect(-3,8,6,5);
  stroke(190,160,108);strokeWeight(2);line(-10,-38,10,-38);pop();
}
function drawModernLian(x,y) {
  push(); translate(x+15,y+15); noStroke();
  fill(40,25,37,55);ellipse(0,29,40,8);
  fill(240,211,186);ellipse(0,-23,18,22);
  fill(35,29,38);arc(0,-28,25,21,PI,TWO_PI);quad(-12,-29,-9,-36,9,-33,12,-24);
  fill(98,119,137);quad(-12,-10,12,-10,14,12,-14,12);
  stroke(98,119,137);strokeWeight(8);line(-11,-6,-18,12);line(11,-6,18,12);
  stroke(46,42,58);strokeWeight(7);line(-6,12,-7,26);line(6,12,7,26);
  stroke(64,47,49);strokeWeight(5);line(-11,29,-3,29);line(4,29,13,29);
  stroke(223,210,188);strokeWeight(1.5);line(-5,-9,0,-3);line(5,-9,0,-3);
  noStroke();fill(34,25,33);circle(-4,-23,2);circle(4,-23,2);pop();
}

// Click through dialogue
const reunionLines=[
  ["LIAN", "Yun... you still stop in the middle of that song."],
  ["YUN", "How do you know my name?"],
  ["LIAN", "You asked me to wait by the lantern.\nI thought you would be back before it burned out."],
  ["YUN", "You painted me. You wrote those words for me.\nI remember now. You were the person I loved."],
  ["LIAN", "You lived another life. I could not leave this place.\nEvery time I heard footsteps, I thought they were yours."],
  ["YUN", "I forgot you... and you were still here."],
  ["LIAN", "You are here now. That is enough."],
  ["YUN", "Then this time, let us choose together."]
];
function dialoguePanel(speaker,words) {
  push();noStroke();fill(18,16,25);rect(24,275,552,108,4);
  fill(227,180,112);textAlign(LEFT);textSize(13);text(speaker,40,296);
  fill(242,222,199);textSize(14);text(words,40,319);
  fill(180,153,133);textSize(11);text("Click to continue",450,370);pop();
}
function drawMemoryDialogue() {
  if(memoryTitle=="Love poem" || memoryTitle=="Yun portrait") {
    push();noStroke();fill(16,14,23,175);rect(190,65,220,192,5);
    if(memoryTitle=="Love poem") {
      // Show the poem
      fill(231,207,164);quad(239,82,357,88,363,233,235,239);
      noFill();stroke(188,151,110);strokeWeight(1);rect(246,96,105,128);
      noStroke();fill(105,47,46);textAlign(CENTER);textSize(19);
      text("灯下曾描眉",300,139);text("别后只描你",300,177);
      fill(155,51,50);rect(329,201,12,12);
    } else {
      drawYunPortrait();
    }
    pop();
  }
  dialoguePanel(memoryTitle=="THE SELLER"?memoryTitle:"A MEMORY - "+memoryTitle,memoryText);
}
function drawReunion() {
  background(239, 226, 202);drawMarket();paperLandscape(true);
  push();noStroke();fill(233,170,89,25);ellipse(310,185,230,240);
  stroke(112,77,61);line(300,20,300,75);noStroke();fill(164,44,48);ellipse(300,92,34,45);
  fill(237,174,93);rect(298,113,4,17);pop();
  drawWoman(245,210,"#bc4554");drawTraditionalLian(320,210);
  // Red thread
  if(reunionPage>=3) {push();noFill();stroke(191,62,69);strokeWeight(1.5);bezier(275,231,290,253,310,253,323,231);pop();}
  push();fill(85,58,51);textAlign(CENTER);textSize(16);text("The person who never left",300,40);pop();
  dialoguePanel(reunionLines[reunionPage][0],reunionLines[reunionPage][1]);paperFrame();
}

// Choose an ending
function choiceButton(x,label) {
  push();stroke(209,161,102);strokeWeight(1);
  let hover=mouseX>x && mouseX<x+255 && mouseY>330 && mouseY<372;
  fill(hover?color(145,66,65):color(96,43,50));rect(x,330,255,42,3);
  noStroke();fill(247,225,191);textAlign(CENTER);textSize(13);text(label,x+127.5,356);pop();
}
function drawFinalChoice() {
  push();noStroke();fill(21,19,29,245);rect(24,261,552,118,4);
  fill(226,181,114);textSize(12);text("MENG PO",38,281);
  fill(242,220,193);textSize(13);
  text("Drink, and forget everything. Even each other.",38,302);
  text("Keep your memories, and remain here. There is no rebirth here.",38,319);pop();
  choiceButton(35,"STAY - KEEP OUR MEMORIES");choiceButton(310,"DRINK - BEGIN ANOTHER LIFE");
}
function drawStayEnding() {
  background(239, 226, 202);paperLandscape(true);
  // Draw the house
  push();noStroke();fill(61,36,39);rect(137,107,326,176);
  fill(35,26,35);quad(115,112,300,49,485,112,465,124);
  fill(180,119,67);rect(160,138,62,83);rect(378,138,62,83);
  stroke(90,52,46);strokeWeight(3);line(191,138,191,221);line(160,178,222,178);line(409,138,409,221);line(378,178,440,178);
  noStroke();fill(88,48,49);rect(240,133,120,150);
  for(let x of [120,480]) {stroke(128,80,58);line(x,30,x,104);noStroke();fill(175,49,48);ellipse(x,119,30,40);fill(228,170,89);rect(x-2,139,4,17);}
  fill(118,65,53);rect(85,271,430,6);pop();
  drawWoman(248,227,"#bc4554");drawTraditionalLian(317,227);
  // Yun and Lian stay together
  push();stroke(215,179,111);strokeWeight(3);line(267,218,291,233);
  noFill();stroke(183,65,70);strokeWeight(1.4);bezier(275,249,293,268,314,268,324,249);pop();
  push();fill(85,58,51);textAlign(CENTER);textSize(19);text("This time, no one has to wait.",300,37);
  textSize(13);text("They leave the bowls untouched and return to the lanterns.",300,298);
  text("Yun finishes the song. Lian is there to hear the last note.",300,317);
  fill(133,53,56);rect(240,340,120,35,4);fill(250,226,187);text("PLAY AGAIN",300,363);pop();paperFrame();
}

// Draw antiques
function antiqueTable(x,y,w) {
  push();noStroke();fill(83,51,42);rect(x,y,w,10);rect(x+7,y+10,6,38);rect(x+w-13,y+10,6,38);
  fill(151,106,70);rect(x-3,y-3,w+6,5);pop();
}
function antiqueVase(x,y,s) {
  push();translate(x,y);scale(s);noStroke();fill(177,198,181);
  beginShape();vertex(-5,-31);vertex(5,-31);vertex(4,-19);bezierVertex(17,-12,17,-2,8,0);vertex(-8,0);bezierVertex(-17,-2,-17,-12,-4,-19);endShape(CLOSE);
  stroke(77,110,109);strokeWeight(1);noFill();arc(0,-9,18,10,0,PI);line(-5,-28,5,-28);line(-7,-3,7,-3);pop();
}
function drawAntiqueObjects() {
  antiqueTable(107,173,100);antiqueTable(258,174,95);
  push();noStroke();
  // Books and vase
  fill(99,70,64);rect(116,160,43,10);fill(213,188,139);rect(119,162,37,5);
  fill(81,102,107);rect(122,149,35,10);fill(220,196,153);rect(125,151,29,5);
  antiqueVase(183,169,1.05);
  // Mirror
  fill(143,113,66);ellipse(283,144,28,35);fill(190,161,99);ellipse(282,143,21,28);
  stroke(216,191,133);strokeWeight(1);line(277,137,287,148);noStroke();fill(98,65,45);rect(280,159,6,13);rect(271,169,25,4);
  // Clock
  fill(82,60,51);rect(308,140,26,31,5);fill(218,191,142);circle(321,154,20);
  stroke(76,57,50);strokeWeight(1.5);line(321,154,321,147);line(321,154,326,156);noStroke();
  // Teacup and vase
  antiqueVase(510,237,.85);
  fill(171,139,88);ellipse(422,235,22,7);fill(216,190,147);arc(422,228,20,15,0,PI);ellipse(422,228,20,5);
  // Shop sign
  fill(110,74,52);rect(217,102,148,25,2);fill(222,192,141);textAlign(CENTER);textSize(11);text("OLD THINGS, NEW HOMES",291,118);pop();
}

// Introduce the ghost market
const ghostArrivalLines=[
  ["YUN", "The stalls are still here... but the people have no shadows.\nWhere did the daylight go?"],
  ["THE LANTERN KEEPER", "This is the Ghost Market, where the dead linger.\nThat xiao has called you back to a life you have forgotten."],
  ["YUN", "These sleeves... this is not what I was wearing.\nWhy does this place feel like somewhere I once knew?"],
  ["THE LANTERN KEEPER", "Play the xiao to reveal three belongings from your past.\nWalk close while they shine. The melody also stills the ghosts."]
];
function drawGhostArrival() {
  background(239, 226, 202);drawMarket();paperLandscape(true);
  for(let x=70;x<600;x+=110) {push();stroke(121,77,63);line(x,0,x,55);noStroke();fill(178,45,51);ellipse(x,65,32,40);fill(225,168,99);rect(x-2,85,4,12);pop();}
  drawWoman(75,206,"#bc4554");
  // Lantern keeper
  push();translate(365,205);noStroke();fill(69,71,79);quad(-12,-9,12,-9,22,33,-22,33);fill(209,198,174);ellipse(0,-21,18,24);fill(34,30,40);arc(0,-29,27,17,PI,TWO_PI);stroke(163,116,74);line(15,4,40,4);line(40,4,40,17);noStroke();fill(207,130,65);ellipse(40,28,21,26);fill(247,200,113);rect(38,19,4,18);pop();
  push();fill(85,58,51);textSize(16);text("Beyond the living world",24,33);pop();
  dialoguePanel(ghostArrivalLines[ghostIntroPage][0],ghostArrivalLines[ghostIntroPage][1]);paperFrame();
}
function drawAshTransition() {
  let t=portalTime;
  if(t<140) {background(239, 226, 202);paperLandscape(false);drawAntiqueObjects();antiqueTable(400,240,130);drawModernYun(270,205);}
  else {background(239, 226, 202);drawMarket();paperLandscape(true);}
  push();noStroke();
  // Market turns to ash
  let cover=constrain(t/150,0,1);
  for(let i=0;i<20;i++) {
    let x=i*32;
    let edge=400-cover*490+sin(i*2.7)*40;
    fill(45, 37, 52);beginShape();vertex(x,400);vertex(x,edge+20);vertex(x+9,edge-9);vertex(x+20,edge+9);vertex(x+32,edge-19);vertex(x+32,400);endShape(CLOSE);
  }
  // Floating ash
  for(let i=0;i<85;i++) {
    let age=max(0,t-i*.7);
    let x=(i*79)%600+sin(age*.025+i)*18;
    let y=410-((age*.95+i*19)%470);
    let opacity=constrain(t*4,0,190);
    fill(i%3==0?color(191,106,71,opacity):color(204,182,141,opacity));
    push();translate(x,y);rotate(age*.018+i);quad(-2,-3,3,-2,2,3,-3,1);pop();
  }
  if(t>125) {
    // Ghost market gate
    let reveal=constrain((t-125)/75,0,1);
    fill(122,42,49,230*reveal);rect(213,98,11,167);rect(376,98,11,167);
    fill(169,68,57,230*reveal);rect(198,94,204,12);
    fill(59,27,36,240*reveal);quad(187,94,300,55,413,94,400,104);
    fill(216,161,96,220*reveal);rect(253,102,94,24);
    fill(66,34,38,220*reveal);textAlign(CENTER);textSize(13);text("GHOST MARKET",300,119);
    for(let x of [232,368]) {fill(173,49,52,230*reveal);ellipse(x,150,22,29);fill(232,172,93,230*reveal);rect(x-2,164,4,12);}
    if(t>215) drawWoman(285,237,"#bc4554");
  }
  fill(19,16,25,245);rect(24,303,552,74,3);fill(241,216,181);textAlign(CENTER);textSize(14);
  if(t<100) {text("The failed xiao answers her breath.",300,330);text("The market falls silent.",300,353);}
  else if(t<210) {text("Signs, roofs, daylight - all peel away like burned paper.",300,330);text("Red lanterns appear beyond the ash.",300,353);}
  else {text("When the last ash settles, her clothes have changed.",300,330);text("Somewhere in the dark, someone has been waiting.",300,353);}
  pop();paperFrame();
}

// Draw the portrait
function drawYunPortrait() {
  push();translate(224,70);noStroke();
  fill(0,0,0,45);rect(5,6,152,184,3);
  fill(176,132,88);rect(0,0,152,181);
  fill(232,214,178);rect(7,8,138,165);
  fill(243,228,196);rect(12,12,128,156);
  // Paper texture
  stroke(155,120,82,22);strokeWeight(.5);
  for(let i=0;i<32;i++) {let xx=16+(i*37)%118;let yy=17+(i*23)%144;line(xx,yy,xx+5,yy+.6);}
  // Plum flowers
  noFill();stroke(109,104,81);strokeWeight(1);
  bezier(19,146,37,122,24,102,43,82);bezier(29,123,13,111,17,99,14,94);
  for(let i=0;i<7;i++) {let px=22+(i*11)%23,py=92+i*7;
    noStroke();fill(175,78,82,150);
    for(let j=0;j<5;j++) ellipse(px+cos(j*TWO_PI/5)*2.2,py+sin(j*TWO_PI/5)*2.2,3.4,3.4);
    fill(202,156,95);circle(px,py,1.5);
  }
  // Hair
  noStroke();fill(46,39,38);
  beginShape();vertex(66,57);bezierVertex(56,67,56,94,53,122);bezierVertex(63,136,93,132,104,114);bezierVertex(104,90,100,65,91,56);endShape(CLOSE);
  ellipse(72,48,29,19);ellipse(65,40,24,15);ellipse(79,44,18,17);
  noFill();stroke(88,71,58);strokeWeight(.7);bezier(55,40,60,30,77,37,73,48);bezier(60,52,64,45,83,48,89,55);
  // Face and neck
  noStroke();fill(231,198,164);quad(72,85,87,84,90,106,69,106);
  fill(246,219,185);
  beginShape();vertex(67,58);bezierVertex(80,50,94,58,95,70);bezierVertex(95,77,99,79,97,81);vertex(94,83);bezierVertex(93,93,84,100,80,98);bezierVertex(68,94,63,78,67,58);endShape(CLOSE);
  fill(235,185,162,100);ellipse(88,83,10,4);
  fill(46,39,38);beginShape();vertex(63,65);bezierVertex(62,49,87,46,96,65);bezierVertex(84,58,79,62,74,59);bezierVertex(72,67,69,72,65,75);endShape(CLOSE);
  // Eyes and mouth
  noFill();stroke(83,55,47);strokeWeight(.85);bezier(75,72,78,70,81,70,84,71);bezier(88,71,90,70,92,71,94,72);
  strokeWeight(.7);bezier(75,76,78,78,81,78,84,75);bezier(88,75,90,77,92,77,94,75);
  stroke(176,126,106);strokeWeight(.55);bezier(87,77,86,81,90,83,86,84);
  stroke(163,71,73);strokeWeight(.9);bezier(83,89,85,90,88,90,90,88);
  // Hairpin
  stroke(174,132,65);strokeWeight(1.2);line(52,49,93,46);
  noStroke();fill(186,132,66);ellipse(53,48,7,4);fill(179,70,76);circle(55,47,3.5);
  stroke(174,132,65);strokeWeight(.6);line(61,50,59,64);noStroke();fill(244,228,194);circle(59,65,3);
  // Clothes
  fill(161,58,66);beginShape();vertex(69,99);vertex(88,100);bezierVertex(115,105,123,136,128,160);vertex(35,160);bezierVertex(40,133,46,107,69,99);endShape(CLOSE);
  fill(192,83,87);beginShape();vertex(62,107);bezierVertex(43,117,43,137,36,154);bezierVertex(52,157,61,149,72,141);vertex(80,120);endShape(CLOSE);
  fill(178,66,76);beginShape();vertex(94,107);bezierVertex(108,117,113,142,125,156);bezierVertex(103,158,91,146,80,136);endShape(CLOSE);
  fill(235,211,173);quad(68,99,78,109,89,100,96,105);fill(211,168,118);quad(62,105,68,101,86,125,81,130);quad(91,101,97,106,73,139,69,134);
  noFill();stroke(129,49,61);strokeWeight(.8);bezier(50,125,54,140,67,141,75,146);bezier(105,125,101,138,91,143,85,145);
  // Hand
  noStroke();fill(239,208,174);ellipse(81,140,17,5);fill(207,151,116);rect(57,148,48,4);
  // Sleeve pattern
  stroke(215,163,114);strokeWeight(.6);noFill();
  for(let i=0;i<4;i++) {let yy=121+i*8;bezier(108,yy,103,yy-4,101,yy,108,yy+3);}
  // Scroll and writing
  noStroke();fill(95,58,43);rect(-3,-2,158,7,2);rect(-3,175,158,7,2);
  fill(181,139,85);rect(-3,0,158,1);rect(-3,177,158,1);
  fill(105,71,57);textAlign(CENTER);textSize(10);text("赠",125,35);text("吾",125,48);text("爱",125,61);text("云",125,74);
  fill(158,54,53);rect(122,145,10,13);noFill();stroke(236,203,161);strokeWeight(.6);rect(124,147,6,9);line(124,151,130,151);
  pop();
}
