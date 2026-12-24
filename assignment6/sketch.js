// THE PRESENT — p5.js prototype
// Main idea: the cursor represents the fleeting "now".
// Its movement leaves traces (past), while particles ahead of it suggest possibility (future).

let particles = [];
let trails = [];
let mode = "continuous";
let capturedUntil = 0;
let capturePoint = null;
let lastFrame = 0;
let canvasW = 960;
let canvasH = 560;

function setup() {
  let w = min(windowWidth - 44, 1060);
  canvasW = max(320, w);
  canvasH = canvasW * 0.58;
  let c = createCanvas(canvasW, canvasH);
  c.parent("canvas-wrap");
  pixelDensity(1);
  for (let i = 0; i < 150; i++) {
    particles.push(new Particle(random(width), random(height)));
  }
  background(9, 12, 19);
  document.querySelectorAll(".mode").forEach(btn => {
    btn.addEventListener("click", () => setMode(btn.dataset.mode));
  });
  document.getElementById("capture").addEventListener("click", captureMoment);
  document.getElementById("reset").addEventListener("click", resetScene);
}

function draw() {
  // Transparent background lets previous frames linger as traces of the past.
  background(9, 12, 19, mode === "still" ? 38 : 24);

  drawAmbientStars();

  // Particles drift toward/around the cursor, reacting to the user's current position.
  for (let p of particles) {
    p.update();
    p.display();
  }

  // The present is represented by a luminous point that exists only at the cursor.
  if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
    drawPresentPoint(mouseX, mouseY);
  } else {
    drawPresentPoint(width / 2, height / 2);
  }

  drawCaptureEffect();
  drawLabels();
}

function drawAmbientStars() {
  noStroke();
  for (let i = 0; i < 32; i++) {
    let x = (i * 137.5) % width;
    let y = (i * 83.7) % height;
    let twinkle = 30 + 25 * sin(frameCount * 0.018 + i);
    fill(190, 196, 210, twinkle);
    circle(x, y, 1.4);
  }
}

function drawPresentPoint(x, y) {
  noStroke();
  // Soft rings make the "now" feel temporary rather than solid.
  for (let r = 44; r > 5; r -= 7) {
    fill(202, 207, 218, map(r, 44, 5, 5, 25));
    circle(x, y, r + sin(frameCount * 0.04) * 3);
  }
  fill(245, 239, 224, 230);
  circle(x, y, 3.5);
  stroke(225, 222, 213, 55);
  line(x - 14, y, x - 5, y);
  line(x + 5, y, x + 14, y);
  line(x, y - 14, x, y - 5);
  line(x, y + 5, x, y + 14);
  noStroke();
}

function drawCaptureEffect() {
  if (millis() < capturedUntil && capturePoint) {
    let progress = 1 - (capturedUntil - millis()) / 1800;
    let radius = progress * 180;
    noFill();
    stroke(225, 214, 190, 170 * (1 - progress));
    strokeWeight(1);
    circle(capturePoint.x, capturePoint.y, radius);
    circle(capturePoint.x, capturePoint.y, radius * 0.72);
    noStroke();
    fill(230, 222, 207, 180 * (1 - progress));
    textAlign(CENTER);
    textFont("Georgia");
    textSize(14);
    text("IT WAS.", capturePoint.x, capturePoint.y - 55 - progress * 20);
  }
}

function drawLabels() {
  fill(137, 145, 160, 150);
  noStroke();
  textFont("monospace");
  textSize(9);
  textAlign(LEFT, TOP);
  text("PAST  /  TRACES", 20, 18);
  textAlign(RIGHT, TOP);
  text("FUTURE  /  POSSIBILITY", width - 20, 18);
  textAlign(CENTER, BOTTOM);
  text(mode.toUpperCase() + "  ·  " + (mode === "continuous" ? "60 FPS" : mode === "fragmented" ? "8 FPS" : "1 FPS"), width / 2, height - 17);
}

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = random(-0.35, 0.35);
    this.vy = random(-0.35, 0.35);
    this.size = random(1, 3);
    this.phase = random(TWO_PI);
  }

  update() {
    let targetX = (mouseX > 0 && mouseX < width) ? mouseX : width / 2;
    let targetY = (mouseY > 0 && mouseY < height) ? mouseY : height / 2;
    let d = dist(this.x, this.y, targetX, targetY);
    // Particles gently respond to the cursor, but never settle completely.
    if (d < 180) {
      let angle = atan2(this.y - targetY, this.x - targetX);
      let force = map(d, 0, 180, 0.035, 0);
      this.vx += cos(angle) * force;
      this.vy += sin(angle) * force;
    }
    let n = noise(this.x * 0.003, this.y * 0.003, frameCount * 0.002);
    this.vx += cos(n * TWO_PI) * 0.012;
    this.vy += sin(n * TWO_PI) * 0.012;
    this.vx *= 0.985;
    this.vy *= 0.985;
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0) this.x = width;
    if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height;
    if (this.y > height) this.y = 0;
  }

  display() {
    let a = 65 + 45 * sin(frameCount * 0.025 + this.phase);
    noStroke();
    fill(191, 197, 211, a);
    circle(this.x, this.y, this.size);
  }
}

function setMode(nextMode) {
  mode = nextMode;
  let fps = mode === "continuous" ? 60 : mode === "fragmented" ? 8 : 1;
  frameRate(fps);
  document.querySelectorAll(".mode").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });
}

function captureMoment() {
  let x = (mouseX > 0 && mouseX < width) ? mouseX : width / 2;
  let y = (mouseY > 0 && mouseY < height) ? mouseY : height / 2;
  capturePoint = { x, y };
  capturedUntil = millis() + 1800;
}

function resetScene() {
  background(9, 12, 19);
  capturePoint = null;
  capturedUntil = 0;
  particles = [];
  for (let i = 0; i < 150; i++) particles.push(new Particle(random(width), random(height)));
  setMode("continuous");
}

function windowResized() {
  let w = min(windowWidth - 44, 1060);
  if (w < 320) w = 320;
  resizeCanvas(w, w * 0.58);
  canvasW = width;
  canvasH = height;
}
