let explosionX
let explosionY

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(80);

  //mountain
  fill(0)
  triangle(0, 370, 300, 250, 600, 370)

  //moon
  fill(237, 224, 180)
  circle(320, 100, 20)

  //clouds
  fill(175, 175, 175, 30)
  ellipse(100, 100, 100, 40)
  ellipse(150, 80, 80, 30)
  ellipse(220, 120, 70, 40)
  ellipse(280, 140, 160, 40)
  ellipse(330, 90, 70, 20)

  //skyline
  fill(10)
  rect(30, 300, 25, 60)
  rect(50, 300, 25, 40)
  rect(90, 300, 45, 50)
  rect(120, 300, 25, 60)
  rect(153, 300, 25, 53)
  rect(175, 300, 25, 40)

  fill(250, 224, 137)
  rect(30, 280, 25, 2)
  rect(23, 290, 10, 2)
  rect(30, 310, 25, 2)

  rect(55, 285, 20, 2)
  rect(58, 290, 10, 2)

  rect(78, 280, 20, 2)
  rect(78, 285, 20, 2)
  rect(90, 310, 45, 2)
  rect(107, 318, 10, 2)

  rect(127, 275, 15, 2)
  rect(120, 285, 25, 2)
  rect(125, 313, 15, 2)

  rect(150, 280, 25, 2)
  rect(153, 310, 25, 2)

  rect(175, 315, 25, 2)

  //river
  rectMode(CENTER)
  fill(20)
  rect(200, 360, 400, 80)

  fill(242, 224, 177, 90)
  rect(35, 360, 100, 4)
  rect(50, 350, 150, 4)
  rect(30, 330, 300, 4)

  fill(242, 224, 177, 50)
  rect(330, 353, 10, 4)
  rect(330, 360, 20, 4)
  rect(330, 370, 15, 4)
  
  //bridge
  fill(50)
  rect(200, 300, 400, 15)
  rect(30, 300, 10, 40)
  rect(90, 300, 10, 40)
  rect(150, 300, 10, 40)
  rect(210, 300, 10, 40)
  rect(270, 300, 10, 40)
  rect(330, 300, 10, 40)
  rect(390, 300, 10, 40)
  

  noStroke()
  fill(random(150, 255), random(100, 200), random(150, 255));
  circle(explosionX + random(-100, 150),
         explosionY + random(-100, 150),
         random(5, 80))
}

function mousePressed() {
  explosionX = mouseX
  explosionY = mouseY
}

function keyPressed() {
  if(key == " ") {
    saveCanvas('개인과제2', 'png')
  }
}