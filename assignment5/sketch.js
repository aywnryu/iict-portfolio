// ===================================
// THE READER'S JOURNEY
// Stage A: Data + Basic Visualization
// ===================================


// Interaction settings
let hoveredPoints = [];
let activeSeries = "all";


// 1. DATA
// -----------------------------------

let bookTable;

let throneOfGlass = [];
let caraval = [];

function preload() {
  bookTable = loadTable(
    "reader_data.csv",
    "csv",
    "header"
  );
}


// 2. VISUAL SETTINGS
// -----------------------------------

let canvasWidth = 1000;
let canvasHeight = 620;

// Chart boundaries
let chartLeft = 110;
let chartRight = 930;
let chartTop = 170;
let chartBottom = 500;

// Series colors
let togColor = "#B58AD6";
let caravalColor = "#D9AC69";

// Background and text colors
let backgroundColor = "#191624";
let textColor = "#EDE5E0";
let mutedColor = "#938B9D";
let gridColor = "#403747";

// 3. SETUP
// -----------------------------------

function setup() {
  let canvas = createCanvas(canvasWidth, canvasHeight);

  for (let i = 0; i < bookTable.getRowCount(); i++) {

  let book = {
    title: bookTable.getString(i, "title"),
    installment: bookTable.getNum(i, "installment"),
    activity: bookTable.getNum(i, "relative_rating_activity"),
    rating: bookTable.getNum(i, "average_rating")
  };

  if (bookTable.getString(i, "series") === "Throne of Glass") {
    throneOfGlass.push(book);
  }

  else if (bookTable.getString(i, "series") === "Caraval") {
    caraval.push(book);
  }

}

  canvas.parent("canvas-container");

  textFont("DM Sans");
  textFont("Noto Sans KR");

}


// 4. DRAW
// -----------------------------------

function draw() {

  background(backgroundColor);

  // Reset hovered points every frame
  hoveredPoints = [];

  drawChartTitle();

  drawGrid();

  drawAxes();

  drawSeries(throneOfGlass, togColor, "Throne of Glass");

  drawSeries(caraval, caravalColor, "Caraval");

  drawLegend();

  // Display all relevant tooltips
  if (hoveredPoints.length > 0) {
    drawTooltips();
  }

  updateCursor();

}


// 5. CHART TITLE
// -----------------------------------

function drawChartTitle() {

  fill(textColor);
  textStyle(BOLD);
  textSize(25);

  textAlign(LEFT, CENTER);

  text(
  "책 개수에 따른 시리즈 완료 지수",
  chartLeft,
  65
);

fill(mutedColor);
textStyle(NORMAL);
textSize(17);

text(
  "단, 각 책의 상대적 평점 활동 지수를 완독 지표로 삼을 때",
  chartLeft,
  95
);

}


// 6. GRID
// -----------------------------------

function drawGrid() {

  stroke(gridColor);
  strokeWeight(1);

  fill(mutedColor);

  textSize(15);

  textAlign(RIGHT, CENTER);

  // Horizontal grid lines and Y-axis labels
  for (let value = 0; value <= 100; value += 25) {

    let y = map(
      value,
      0,
      100,
      chartBottom,
      chartTop
    );

    line(chartLeft, y, chartRight, y);

    noStroke();

    text(
      value + "%",
      chartLeft - 15,
      y
    );

    stroke(gridColor);

  }

  // Vertical grid lines and X-axis labels
  for (let i = 1; i <= 8; i++) {

    let x = getX(i);

    stroke(gridColor);

    line(
      x,
      chartTop,
      x,
      chartBottom
    );

    noStroke();

    fill(mutedColor);

    textAlign(CENTER, TOP);

    text(
      i + "권",
       x,
       chartBottom + 15
    );

  }

}


// 7. AXES
// -----------------------------------

function drawAxes() {

  stroke(textColor);
  strokeWeight(1.5);

  line(
    chartLeft,
    chartTop,
    chartLeft,
    chartBottom
  );

  line(
    chartLeft,
    chartBottom,
    chartRight,
    chartBottom
  );

  // Y-axis title
  push();

  translate(30, (chartTop + chartBottom) / 2);

  rotate(-HALF_PI);

  noStroke();

  fill(mutedColor);

  textSize(17);

  textAlign(CENTER, CENTER);

  text(
  "상대적 평점 활동 지수(%)",
  0,
  0
);

  pop();

}


// 8. DRAW EACH SERIES
// -----------------------------------

function drawSeries(series, seriesColor, seriesName) {

  // Check whether this series is selected
  let seriesAlpha = 255;

  if (activeSeries !== "all" && activeSeries !== seriesName) {
    seriesAlpha = 55;
  }

  let currentColor = color(seriesColor);
  currentColor.setAlpha(seriesAlpha);


  // Draw connecting lines
  noFill();

  stroke(currentColor);

  strokeWeight(3);

  beginShape();

  for (let i = 0; i < series.length; i++) {

    let x = getX(series[i].installment);
    let y = getY(series[i].activity);

    vertex(x, y);

  }

  endShape();


  // Draw data points and detect hover
  for (let i = 0; i < series.length; i++) {

    let x = getX(series[i].installment);
    let y = getY(series[i].activity);

    // Calculate distance between mouse and data point
    let distance = dist(mouseX, mouseY, x, y);

    // Detect whether the mouse is near a point
    if (distance < 13) {

  hoveredPoints.push({
    book: series[i],
    seriesName: seriesName,
    color: seriesColor
      });
    }

    fill(currentColor);
    noStroke();

    // Enlarge the point when hovered
    if (distance < 13) {
      circle(x, y, 16);
    } else {
      circle(x, y, 10);
    }

  }

}


// 9. TOOLTIP
// -----------------------------------

// Draw all tooltips
function drawTooltips() {

  let boxWidth = 310;
  let boxHeight = 135;
  let spacing = 12;

  // Calculate total width needed
  let totalWidth =
    hoveredPoints.length * boxWidth +
    (hoveredPoints.length - 1) * spacing;

  // Position the boxes near the cursor
  let startX = mouseX + 20;
  let startY = mouseY + 20;

  // Keep all boxes inside the canvas
  startX = constrain(
    startX,
    10,
    width - totalWidth - 10
  );

  startY = constrain(
    startY,
    10,
    height - boxHeight - 10
  );


  // Draw each tooltip
  for (let i = 0; i < hoveredPoints.length; i++) {

    let x = startX + i * (boxWidth + spacing);

    drawTooltip(hoveredPoints[i], x, startY);

  }

}


// Draw one individual tooltip
function drawTooltip(info, x, y) {

  let book = info.book;

  let boxWidth = 310;
  let boxHeight = 135;


  // Tooltip background
  fill("#241E30");

  stroke(info.color);

  strokeWeight(2);

  rect(x, y, boxWidth, boxHeight, 10);


  // Book title
  noStroke();

  fill("#F3EEE9");

  textSize(16);

  textStyle(BOLD);

  textAlign(LEFT, TOP);

  text(
    book.title,
    x + 16,
    y + 14,
    boxWidth - 32
  );


  // Series name
  fill(info.color);

  textSize(12);

  textStyle(NORMAL);

  text(
    info.seriesName,
    x + 16,
    y + 43
  );


  // Relative rating activity
  fill("#F3EEE9");

  textSize(14);

  text(
    "상대적 평점 활동 지수: " +
    nf(book.activity, 1, 2) + "%",
    x + 16,
    y + 75
  );


  // Average rating
  fill("#C6B9CE");

  text(
    "평균 평점: " +
    nf(book.rating, 1, 2) + " / 5",
    x + 16,
    y + 101
  );

}


// 10. LEGEND
// -----------------------------------

function drawLegend() {

  let legendY = 555;

  // Throne of Glass
  let togAlpha = activeSeries === "Caraval" ? 80 : 255;

  let togCol = color(togColor);
  togCol.setAlpha(togAlpha);

  fill(togCol);
  noStroke();

  circle(350, legendY + 10, 10);

  fill(togCol);

  textSize(17);
  textAlign(LEFT, CENTER);

  text("Throne of Glass", 365, legendY + 10);


  // Caraval
  let caravalAlpha = activeSeries === "Throne of Glass" ? 80 : 255;

  let caravalCol = color(caravalColor);
  caravalCol.setAlpha(caravalAlpha);

  fill(caravalCol);

  circle(565, legendY + 10, 10);

  fill(caravalCol);

  text("Caraval", 580, legendY + 10);


  // Instructions
  fill(mutedColor);

  textSize(13);

  textAlign(CENTER, CENTER);

  text(
    "각 점에 마우스를 올리면 책 제목과 관련 정보가 표시됩니다.",
    width / 2,
    607
  );

}

// 11. POSITION CALCULATIONS
// -----------------------------------

// Convert installment number into an X position
function getX(installment) {

  return map(
    installment,
    1,
    8,
    chartLeft,
    chartRight
  );

}

// Convert activity percentage into a Y position
function getY(activity) {

  return map(
    activity,
    0,
    100,
    chartBottom,
    chartTop
  );

}

function mousePressed() {

  // Check whether the user clicked the legend
  if (mouseY > 535 && mouseY < 575) {

    // Throne of Glass
    if (mouseX > 320 && mouseX < 500) {

      if (activeSeries === "Throne of Glass") {
        activeSeries = "all";
      } else {
        activeSeries = "Throne of Glass";
      }

    }

    // Caraval
    else if (mouseX > 540 && mouseX < 680) {

      if (activeSeries === "Caraval") {
        activeSeries = "all";
      } else {
        activeSeries = "Caraval";
      }

    }

  }

}

function updateCursor() {

  if (
    mouseY > 535 &&
    mouseY < 575 &&
    (
      (mouseX > 320 && mouseX < 500) ||
      (mouseX > 540 && mouseX < 680)
    )
  ) {

    cursor(HAND);

  } else {

    cursor(ARROW);

  }

}