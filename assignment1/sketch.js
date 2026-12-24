function setup() {
  createCanvas(400, 400);
}

function draw() {
  //background and halo
  background(100);
  noStroke()
  fill(105, 104, 104)
  circle(200, 200, 360)
  fill(143, 141, 141)
  circle(200, 200, 230)
  fill(173, 173, 173)
  circle(200, 200, 100)
  //person neck
  stroke(0)
  fill(214, 173, 126);
  rectMode(CENTER);
  rect(130, 133, 20, 30);
  //person head
  ellipse(130, 100, 50, 60);
  //person body
  fill(120, 101, 79);
  rect(130, 185, 55, 90);
  //person left arm
  rect(68, 150, 70, 20);
  //person right arm
  rect(192, 150, 70, 20);
  //person legs
  fill(70, 62, 120);
  rect(115, 280, 25, 100);
  rect(145, 280, 25, 100);
  //person feet
  fill(0);
  arc(113, 340, 30, 15, PI, 0);
  arc(145, 340, 30, 15, PI, 0);
  //person hair
  arc(130, 95, 60, 60, PI, 0);
  //person hand
  fill(214, 173, 126);
  arc(35, 150, 30, 20, HALF_PI, PI+HALF_PI);
  arc(220, 150, 30, 20, PI+HALF_PI, HALF_PI);
  //light string
  noFill();
  arc(127, 145, 210, 250, 0, PI);
  //light bulbs on string
  fill(237, 191, 38);
  circle(30, 185, 20);
  circle(45, 235, 20);
  circle(70, 240, 20);
  circle(120, 275, 20);
  circle(170, 255, 20);
  //ladder
  fill(128, 75, 59);
  rect(130, 347, 80, 15);
  rect(130, 370, 80, 15);
  rect(130, 393, 80, 15);
  //tree body
  fill(12, 102, 23);
  triangle(250, 20, 130, 370, 370, 370);
  quad(167, 370, 145, 400, 351, 400, 330, 370);
  //lights on tree
  noFill();
  arc(202, 30, 210, 250, QUARTER_PI, HALF_PI);
  arc(250, 173, 210, 250, QUARTER_PI, HALF_PI + QUARTER_PI);
  arc(250, 225, 400, 250, QUARTER_PI, HALF_PI + QUARTER_PI);
  fill(217, 177, 78);
  circle(273, 133, 20);
  circle(205, 146, 20);
  fill(214, 161, 13);
  circle(330, 250, 20);
  circle(315, 275, 20);
  circle(250, 300, 20);
  circle(176, 260, 20);
  circle(185, 280, 20);
  fill(161, 125, 35)
  circle(300, 350, 20);
  circle(325, 335, 20);
  circle(230, 350, 20);
  circle(145, 325, 20);
  //sparkles on tree
  fill(255)
  triangle(240, 50, 230, 60, 250, 65)
  triangle(250, 100, 270, 130, 240, 120)
  triangle(170, 220, 210, 210, 200, 230)
  triangle(300, 150, 280, 180, 310, 160)
  triangle(290, 240, 280, 250, 300, 260)
  triangle(280, 280, 270, 310, 290, 300)
  triangle(230, 380, 220, 390, 200, 360)
  //sparkle on lights
  circle(35, 185, 5);
  circle(40, 235, 5);
  circle(277, 133, 5);
  circle(315, 275, 5);
  circle(245, 300, 5);
  circle(180, 260, 5);
  circle(305, 350, 5);
  circle(320, 335, 5);
}
