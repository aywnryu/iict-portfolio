// SPOOKIE SMOOTHIE SHOP
// Default screen — p5.js
// Canvas: 800 x 800

let pumpkin = false;
let syrup = false;
let bat = false;
let cinnamon = false;

function setup() {
  createCanvas(800, 800);
  angleMode(DEGREES);
}

function draw() {
  drawBackground();
  drawSign();
  drawSpiderWeb();
  drawSpider();
  drawGhost();
  drawSmoothie();

  if((mouseX > 30)
    && (mouseX < 180)
    && (mouseY > 575)
    && (mouseY < 655)){
    drawPumpkinSpeech()
    };
  
  if((mouseX > 225)
    && (mouseX < 375)
    && (mouseY > 575)
    && (mouseY < 655)){
    drawSyrupSpeech()
  };

  if((mouseX > 420)
    && (mouseX < 570)
    && (mouseY > 575)
    && (mouseY < 655)){
    drawBatSpeech()
    };

  if((mouseX > 615)
    && (mouseX < 765)
    && (mouseY > 575)
    && (mouseY < 655)){
    drawCinSpeech()
    };

  if(cinnamon){
    drawAddedCinnamonSticks()
  };
  
  if(pumpkin){
  drawAddedPumpkin()
  };
  
  if(syrup){
    drawAddedBatSyrupDrizzle()
  };

  if(bat){
    drawAddedBatChocolateChips()
  };

  
  drawIngredientTray(105, 625, "pumpkin");
  drawIngredientTray(300, 625, "syrup");
  drawIngredientTray(495, 625, "bat");
  drawIngredientTray(690, 625, "cinnamon");
}

function drawPumpkinSpeech(){
  // Pumpkin tray bubble
  drawSpeechBubble(35, 515, 140, 45);
  
  fill(83, 53, 39);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(12);
  text("Want some pumpkin?", 105, 537);
}

function drawSyrupSpeech(){
  // Syrup tray bubble
  drawSpeechBubble(230, 535, 140, 45);
  
  fill(83, 53, 39);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(12);
  text("A little drizzle won't hurt", 300, 557);
}

function drawBatSpeech(){
  // Bat chocolate tray bubble
  drawSpeechBubble(425, 530, 140, 45);
  
  fill(83, 53, 39);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(12);
  text("Bet bats are good", 495, 552);
}

function drawCinSpeech(){
  // Cinnamon tray bubble
  drawSpeechBubble(620, 530, 140, 45);
  
  fill(83, 53, 39);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(12);
  text("Cinnamon to the rescue", 690, 552);
}

// ---------- SPEECH BUBBLE ----------
function drawSpeechBubble(x, y, w, h) {
  push();

  // Bubble body
  stroke(104, 76, 57);
  strokeWeight(2);
  fill(255, 250, 238);
  rect(x, y, w, h, 10);

  // Small tail pointing down
  fill(255, 250, 238);
  triangle(
    x + w / 2 - 8, y + h - 1,
    x + w / 2 + 8, y + h - 1,
    x + w / 2, y + h + 12
  );

  // Tail outline accents
  stroke(104, 76, 57);
  strokeWeight(2);
  line(x + w / 2 - 8, y + h - 1, x + w / 2, y + h + 12);
  line(x + w / 2, y + h + 12, x + w / 2 + 8, y + h - 1);

  pop();
}
// ---------- BACKGROUND ----------
function drawBackground() {
  background(250, 244, 231);

  // Subtle autumn-colored floor / lower panel
  noStroke();
  fill(239, 224, 202);
  rect(0, 575, width, 225);

  // Little decorative dots
  fill(218, 194, 160, 100);

  for (let i = 0; i < 24; i++) {
    circle(
      (i * 97 + 23) % width,
      590 + (i * 43) % 195,
      3
    );
  }
}
// ---------- SHOP SIGN ----------
function drawSign() {
  // Soft shadow
  noStroke();
  fill(70, 43, 27, 35);
  rect(72, 45, 656, 112, 12);

  // Wooden sign
  stroke(104, 66, 39);
  strokeWeight(3);
  fill(153, 105, 66);
  rect(62, 35, 656, 112, 10);

  // Inner wood panel
  stroke(205, 160, 111);
  strokeWeight(2);
  fill(184, 137, 91);
  rect(72, 45, 636, 92, 7);

  // Simple wood grain
  stroke(126, 82, 49, 130);
  strokeWeight(2);
  line(95, 64, 155, 64);
  line(615, 119, 679, 119);
  line(170, 124, 220, 124);
  line(550, 58, 595, 58);

  // Temporary title
  noStroke();
  fill(67, 39, 29);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(45);
  text("Spookie Smoothie Shop", 390, 95);
  textStyle(NORMAL);
}
// ---------- SPIDER WEB ----------
function drawSpiderWeb() {
  stroke(92, 111, 112, 210);
  strokeWeight(1.5);
  noFill();

  // Web lines from the upper-left corner
  line(0, 0, 112, 0);
  line(0, 0, 0, 112);
  line(0, 0, 104, 62);
  line(0, 0, 62, 104);
  line(0, 0, 145, 24);

  // Curved web rings
  arc(0, 0, 48, 48, 0, 90);
  arc(0, 0, 76, 76, 0, 90);
  arc(0, 0, 104, 104, 0, 90);
  arc(0, 0, 132, 132, 0, 90);
}

// ---------- SPIDER ----------
function drawSpider() {
  push();
  translate(93, 154);

  stroke(70, 76, 77);
  strokeWeight(2);

  // Hanging thread
  line(0, -30, 0, -4);

  // Legs
  line(-5, 0, -15, -7);
  line(-15, -7, -19, -3);
  line(-5, 4, -17, 7);
  line(-17, 7, -20, 12);

  line(5, 0, 15, -7);
  line(15, -7, 19, -3);
  line(5, 4, 17, 7);
  line(17, 7, 20, 12);

  // Body
  noStroke();
  fill(48, 53, 53);
  circle(0, 0, 17);
  circle(0, 11, 12);

  // Tiny eyes
  fill(250);
  circle(-3, -2, 3);
  circle(3, -2, 3);

  pop();
}
// ---------- LITTLE GHOST (p5.js 2.x) ----------
function drawGhost() {
  push();
  translate(693, 190);

  // Body and outline
  stroke(83, 76, 72);
  strokeWeight(2);
  fill(255, 253, 244);

  beginShape();

  // Starting point
  vertex(-28, 15);

  // Left arm: one curved segment
  bezierVertex(-49, 10);
  bezierVertex(-55, -5);
  bezierVertex(-44, -13);

  // Upper-left head
  bezierVertex(-34, -20);
  bezierVertex(-26, -8);
  bezierVertex(-22, -1);

  // Top of head
  bezierVertex(-27, -35);
  bezierVertex(-12, -54);
  bezierVertex(5, -53);

  // Upper-right head
  bezierVertex(27, -54);
  bezierVertex(37, -31);
  bezierVertex(30, -5);

  // Right arm
  bezierVertex(45, -22);
  bezierVertex(58, -13);
  bezierVertex(53, -3);

  // Right side of body
  bezierVertex(50, 6);
  bezierVertex(40, 12);
  bezierVertex(28, 16);

  // Lower-right side
  vertex(24, 42);

  bezierVertex(20, 60);
  bezierVertex(8, 67);
  bezierVertex(-2, 59);

  // Bottom of ghost
  bezierVertex(-17, 66);
  bezierVertex(-28, 55);
  bezierVertex(-27, 39);

  // Close the outline
  endShape(CLOSE);

  // Eyes and mouth
  noStroke();
  fill(53, 45, 43);

  ellipse(-9, -19, 7, 13);
  ellipse(13, -19, 7, 13);
  ellipse(2, -1, 10, 14);

  // Rosy cheeks
  fill(242, 174, 154, 150);
  ellipse(-18, -5, 8, 4);
  ellipse(22, -5, 8, 4);

  pop();
}
// ---------- SMOOTHIE GLASS ----------
function drawSmoothie() {
  push();

  // Glass shadow
  noStroke();
  fill(91, 66, 50, 25);
  ellipse(402, 551, 215, 23);

  // Glass body
  stroke(122, 147, 148);
  strokeWeight(3);
  fill(255, 255, 255, 70);

  beginShape();
  vertex(306, 337);
  vertex(494, 337);
  vertex(473, 510);

  // Curved bottom-right corner
  bezierVertex(469, 535);
  bezierVertex(453, 543);
  bezierVertex(400, 543);

  // Curved bottom-left corner
  bezierVertex(347, 543);
  bezierVertex(331, 535);
  bezierVertex(327, 510);

  endShape(CLOSE);

  // Creamy beige drink
  noStroke();
  fill(221, 196, 157);

  beginShape();
  vertex(315, 351);
  vertex(485, 351);
  vertex(466, 505);

  // Curved bottom-right corner
  bezierVertex(462, 523);
  bezierVertex(447, 532);
  bezierVertex(400, 532);

  // Curved bottom-left corner
  bezierVertex(353, 532);
  bezierVertex(338, 523);
  bezierVertex(334, 505);

  endShape(CLOSE);

  // Glass highlights
  stroke(255, 255, 255, 190);
  strokeWeight(5);
  line(324, 365, 340, 493);
  line(477, 369, 463, 482);

  strokeWeight(2);
  line(337, 510, 349, 524);

  // Glass rim
  noFill();
  stroke(111, 139, 141);
  strokeWeight(4);
  ellipse(400, 348, 180, 24);

  stroke(255, 255, 255, 220);
  strokeWeight(2);
  ellipse(400, 346, 172, 17);

  // Whipped cream
  noStroke();
  fill(255);

  ellipse(400, 328, 153, 44);
  ellipse(356, 321, 46, 40);
  ellipse(382, 305, 49, 46);
  ellipse(416, 305, 49, 47);
  ellipse(444, 320, 42, 38);
  ellipse(400, 292, 38, 39);
  ellipse(400, 280, 23, 28);

  // Cream shading
  fill(225, 214, 193);
  ellipse(354, 331, 28, 12);
  ellipse(443, 331, 25, 11);
  ellipse(380, 314, 20, 9);
  ellipse(418, 314, 20, 9);

  // Top curl
  fill(255, 252, 241);
  ellipse(400, 278, 19, 20);
  ellipse(405, 271, 12, 14);

  // Glass base
  stroke(122, 147, 148);
  strokeWeight(3);
  fill(255, 255, 255, 75);

  beginShape();
  vertex(378, 540);
  vertex(422, 540);
  vertex(427, 557);
  vertex(448, 562);
  vertex(448, 570);
  vertex(352, 570);
  vertex(352, 562);
  vertex(373, 557);
  endShape(CLOSE);

  // Base highlights
  stroke(255, 255, 255, 200);
  strokeWeight(2);
  line(379, 545, 383, 556);
  line(361, 565, 435, 565);

  pop();
}
// ---------- INGREDIENT TRAYS ----------
function drawIngredientTray(cx, cy, ingredient) {
  push();
  translate(cx, cy);

  // Tray shadow
  noStroke();
  fill(75, 56, 42, 25);
  ellipse(0, 13, 154, 37);

  // Metal tray
  stroke(132, 143, 143);
  strokeWeight(2);
  fill(199, 205, 201);
  ellipse(0, 0, 150, 40);

  // Inner metal surface
  stroke(235, 237, 229);
  strokeWeight(2);
  fill(222, 225, 217);
  ellipse(0, -4, 132, 28);

  // Shine
  noStroke();
  fill(255, 255, 255, 170);
  ellipse(-32, -10, 35, 5);

  // Choose the ingredient
  if (ingredient === "pumpkin") {
    drawPumpkin(0, -18);
  } else if (ingredient === "syrup") {
    drawSyrup(0, -15);
  } else if (ingredient === "bat") {
    drawBatChocolate(0, -15);
  } else if (ingredient === "cinnamon") {
    drawCinnamon(0, -17);
  }

  pop();
}
function drawPumpkin(x, y) {
  push();
  translate(x, y);

  noStroke();
  fill(226, 111, 40);
  ellipse(0, 0, 51, 43);
  ellipse(-12, 1, 24, 39);
  ellipse(12, 1, 24, 39);

  fill(244, 145, 54);
  ellipse(-5, 0, 15, 37);

  // Stem
  fill(91, 100, 52);
  rect(-4, -28, 9, 13, 3);

  pop();
}
function drawSyrup(x, y) {
  push();
  translate(x, y);

  // Darker syrup outline
  noStroke();
  fill(190, 113, 25);

  beginShape();
  vertex(-34, 15);

  bezierVertex(-23, 6);
  bezierVertex(-13, 18);
  bezierVertex(-3, 11);

  bezierVertex(10, 4);
  bezierVertex(20, 17);
  bezierVertex(34, 8);

  vertex(31, 21);

  bezierVertex(14, 29);
  bezierVertex(-16, 26);
  bezierVertex(-34, 22);

  endShape(CLOSE);

  // Golden highlight
  fill(232, 167, 55);

  beginShape();
  vertex(-30, 12);

  bezierVertex(-17, 4);
  bezierVertex(-8, 14);
  bezierVertex(1, 8);

  bezierVertex(13, 4);
  bezierVertex(21, 13);
  bezierVertex(31, 7);

  vertex(28, 15);

  bezierVertex(10, 22);
  bezierVertex(-12, 21);
  bezierVertex(-30, 17);

  endShape(CLOSE);

  // Drip
  fill(219, 147, 35);
  ellipse(18, 2, 8, 15);
  ellipse(18, -5, 7, 7);

  pop();
}
function drawBatChocolate(x, y) {
  push();
  translate(x, y);

  noStroke();
  fill(70, 37, 31);

  beginShape();
  vertex(-32, -7);
  vertex(-19, -3);
  vertex(-15, -16);
  vertex(-4, -8);
  vertex(0, -16);
  vertex(5, -8);
  vertex(17, -15);
  vertex(19, -3);
  vertex(32, -8);
  vertex(25, 7);
  vertex(12, 13);
  vertex(0, 7);
  vertex(-12, 13);
  vertex(-25, 7);
  endShape(CLOSE);

  // Tiny eyes
  fill(255, 223, 169);
  circle(-6, -1, 3);
  circle(6, -1, 3);

  pop();
}
function drawCinnamon(x, y) {
  push();
  translate(x, y);

  // Back cinnamon stick
  push();
  rotate(-12);
  stroke(112, 65, 39);
  strokeWeight(2);
  fill(145, 82, 48);
  rect(-30, -9, 60, 13, 6);

  // Rolled end
  noFill();
  stroke(205, 145, 91);
  strokeWeight(2);
  ellipse(-25, -2.5, 8, 8);
  pop();

  // Front cinnamon stick
  push();
  rotate(12);
  stroke(112, 65, 39);
  strokeWeight(2);
  fill(177, 104, 62);
  rect(-30, 1, 60, 13, 6);

  // Rolled end
  noFill();
  stroke(225, 168, 111);
  strokeWeight(2);
  ellipse(-25, 7.5, 8, 8);
  pop();

  pop();
}



// ---------- ADDED PUMPKIN ----------
function drawAddedPumpkin() {
  push();
  translate(335, 323);
  noStroke();

  // Pumpkin body
  fill(226, 111, 40);
  ellipse(0, 0, 38, 31);
  ellipse(-9, 0, 19, 29);
  ellipse(9, 0, 19, 29);

  // Center highlight
  fill(244, 145, 54);
  ellipse(-3, 0, 11, 27);

  // Stem
  fill(91, 100, 52);
  rect(-3, -20, 7, 10, 2);

  pop();
}
// ---------- ADDED SYRUP DRIZZLE ----------
function drawAddedBatSyrupDrizzle() {
  push();

  // Dark caramel outline
  noFill();
  stroke(160, 91, 30);
  strokeWeight(7);
  strokeCap(ROUND);
  strokeJoin(ROUND);

  beginShape();
  vertex(340, 313);
  vertex(350, 307);
  vertex(360, 315);
  vertex(371, 318);
  vertex(382, 306);
  vertex(393, 300);
  vertex(404, 310);
  vertex(414, 316);
  vertex(426, 307);
  vertex(440, 303);
  vertex(455, 313);
  endShape();

  // Golden center highlight
  stroke(232, 167, 55);
  strokeWeight(3);

  beginShape();
  vertex(340, 311);
  vertex(350, 305);
  vertex(360, 313);
  vertex(371, 316);
  vertex(382, 304);
  vertex(393, 298);
  vertex(404, 308);
  vertex(414, 314);
  vertex(426, 305);
  vertex(440, 301);
  vertex(455, 311);
  endShape();

  // Drips running down the cream and into the drink
  stroke(160, 91, 30);
  strokeWeight(7);

  line(355, 411, 355, 353);
  line(377, 465, 377, 353);
  line(439, 395, 439, 353);

  // Rounded drip ends
  noStroke();
  fill(219, 147, 35);

  ellipse(355, 408, 7, 10);
  ellipse(377, 462, 7, 10);
  ellipse(439, 392, 7, 10);

  pop();
}
// ---------- ADDED BAT CHOCOLATE CHIPS ----------
function drawAddedBatChocolateChips() {
  push();
  noStroke();
  fill(70, 37, 31);

  // Bat 1: upper left
  push();
  translate(360, 300);
  scale(0.55);
  drawMiniBat();
  pop();

  // Bat 2: upper right
  push();
  translate(421, 325);
  rotate(15);
  scale(0.65);
  drawMiniBat();
  pop();

  // Bat 3: on the drink, left side
  push();
  translate(384, 343);
  rotate(-10);
  scale(0.48);
  drawMiniBat();
  pop();

  // Bat 4: on the drink, right side
  push();
  translate(459, 345);
  rotate(12);
  scale(0.5);
  drawMiniBat();
  pop();

  // Bat 5: center of the drink
  push();
  translate(399, 280);
  rotate(-5);
  scale(0.4);
  drawMiniBat();
  pop();

  pop();
}

// One reusable bat shape
function drawMiniBat() {
  beginShape();
  vertex(-16, -4);
  vertex(-10, -2);
  vertex(-8, -9);
  vertex(-2, -5);
  vertex(0, -10);
  vertex(3, -5);
  vertex(9, -9);
  vertex(10, -2);
  vertex(16, -4);
  vertex(12, 4);
  vertex(6, 7);
  vertex(0, 4);
  vertex(-6, 7);
  vertex(-12, 4);
  endShape(CLOSE);
}
// ---------- ADDED CINNAMON STICKS ----------
function drawAddedCinnamonSticks() {
  push();

  // First stick
  push();
  translate(385, 298);
  rotate(-70);
  stroke(112, 65, 39);
  strokeWeight(2);
  fill(145, 82, 48);
  rect(0, 34, 46, 9, 4);

  // Rolled end
  noFill();
  stroke(225, 168, 111);
  strokeWeight(2);
  ellipse(40, 38.5, 6, 6);
  pop();

  // Second stick
  push();
  translate(410, 305);
  rotate(125);
  stroke(112, 65, 39);
  strokeWeight(2);
  fill(177, 104, 62);
  rect(-50, -34, 46, 9, 4);

  // Rolled end
  noFill();
  stroke(225, 168, 111);
  strokeWeight(2);
  ellipse(-45, -30.5, 6, 6);
  pop();

  pop();
}

function mousePressed(){
//--- IF "PUMPKIN"
  let mouseP = (mouseX > 30)
    && (mouseX < 180)
    && (mouseY > 575)
    && (mouseY < 655)
  if (mouseP){
    pumpkin =!pumpkin
  }
//--- IF "SYRUP"
  let mouseS = (mouseX > 225)
    && (mouseX < 375)
    && (mouseY > 575)
    && (mouseY < 655)
  if (mouseS)
    syrup =!syrup
//--- IF "BAT"
  let mouseB = (mouseX > 420)
    && (mouseX < 570)
    && (mouseY > 575)
    && (mouseY < 655)
  if (mouseB)
    bat =!bat
//--- IF "cinnamon"
  let mouseC = (mouseX > 615)
    && (mouseX < 765)
    && (mouseY > 575)
    && (mouseY < 655)
  if (mouseC)
    cinnamon =!cinnamon
}

function keyPressed(){
  if(key == ' ')
    pumpkin = false
    syrup = false
    bat = false
    cinnamon = false
}
