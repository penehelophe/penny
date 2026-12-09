var ballx = 300;
var bally = 300;
var ballSize = 40;
var score = 0;
var gameState = "L1";


var bgImg;
var ballColor;

async function setup() {
  createCanvas(600, 600);
  bgImg = await loadImage('https://raw.githubusercontent.com/penehelophe/penny/main/glitch2.png');
  textAlign(CENTER);
  
  ballColor = color(255, 70, 130);
  textFont('Courier New');
  textSize(26);
} // end setup

function draw() {
  // Draw glitch2.png across the entire canvas
  image(bgImg, 0, 0, width, height);
  
  if (gameState == "L1") {
    levelOne();
  }
  if (gameState == "L2") {
    levelTwo();
  }
  if (gameState == "L3") {
    levelThree();
  }
  

  stroke(0);
  strokeWeight(5);
  fill(255);
  text("Score: " + score, width / 2, 42);
} // end draw

function levelOne() {
  stroke(0);
  strokeWeight(5);
  fill(255);
  text("Level 1", width / 2, height - 20);
  
  var distToBall = dist(ballx, bally, mouseX, mouseY);
  if (distToBall < ballSize / 2) {
    ballx = random(40, width - 40);
    bally = random(50, height - 50);
    score = score + 1;
    triggerTouchEffect();
  }
  
  if (score > 5) {
    gameState = "L2";
  }
  
  stroke(0);
  strokeWeight(2);
  fill(ballColor);
  ellipse(ballx, bally, ballSize, ballSize);
  
  stroke(255, 200);
  strokeWeight(2);
  line(ballx, bally, mouseX, mouseY);
} // end level one

function levelTwo() {
  stroke(0);
  strokeWeight(5);
  fill(255);
  text("Level 2", width / 2, height - 20);
  
  var distToBall = dist(ballx, bally, mouseX, mouseY);
  if (distToBall < ballSize / 2) {
    ballx = random(40, width - 40);
    bally = random(50, height - 50);
    score = score + 1;
    triggerTouchEffect();
  }
  
  if (score > 10) {
    gameState = "L3";
  }
  
  stroke(0);
  strokeWeight(2);
  fill(ballColor);
  ellipse(ballx, bally, ballSize, ballSize);
} // end level two

function levelThree() {
  stroke(0);
  strokeWeight(5);
  fill(255);
  text("Level 3", width / 2, height - 20);
  
  var distToBall = dist(ballx, bally, mouseX, mouseY);
  if (distToBall < ballSize / 2) {
    ballx = random(40, width - 40);
    bally = random(50, height - 50);
    score = score + 1;
    ballSize = max(14, ballSize - 1);
    triggerTouchEffect();
  }
  
  stroke(0);
  strokeWeight(2);
  fill(ballColor);
  ellipse(ballx, bally, ballSize, ballSize);
} // end level three

// Reactive effect every time you touch the ball
function triggerTouchEffect() {
  ballColor = color(random(80, 255), random(80, 255), random(80, 255));
  ballSize = random(28, 56);
}
