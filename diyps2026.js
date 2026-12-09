var imgGlitch;
var imgSelfie;
var imgPiano;
var initials = 'pb'; // Penehelophe Bazan
var choice = '1'; // starting tool
var screenbg = 245; // soft off-white canvas
var lastscreenshot = 61;

async function setup() {
  createCanvas(600, 600);
  background(screenbg);
  
  // Load your GitHub images using p5.js 2.x async/await
  imgGlitch = await loadImage('https://raw.githubusercontent.com/penehelophe/penny/main/glitch2.png');
  imgSelfie = await loadImage('https://raw.githubusercontent.com/penehelophe/penny/main/selfie.png');
  imgPiano = await loadImage('https://raw.githubusercontent.com/penehelophe/penny/main/pianominecraft.png');
}

function draw() {
  if (keyIsPressed) {
    choice = key; // switch tool whenever you press 1-0, x, or p
    clear_print();
  }
  if (mouseIsPressed) {
    newkeyChoice(choice);
  }
}

function newkeyChoice(toolChoice) {
  if (toolChoice == '1') {
    // Tool 1: Fine black ink sketch pen
    stroke(20);
    strokeWeight(2);
    line(mouseX, mouseY, pmouseX, pmouseY);
    
  } else if (toolChoice == '2') {
    // Tool 2: Bold magenta-pink marker
    stroke(255, 60, 140);
    strokeWeight(14);
    line(mouseX, mouseY, pmouseX, pmouseY);
    
  } else if (toolChoice == '3') {
    // Tool 3: Translucent electric-cyan highlighter
    stroke(0, 210, 255, 70);
    strokeWeight(24);
    line(mouseX, mouseY, pmouseX, pmouseY);
    
  } else if (toolChoice == '4123') {
    // Tool 4: Neon lime spray-paint splatter
    stroke(180, 255, 40);
    strokeWeight(3);
    for (var i = 0; i < 8; i++) {
      point(mouseX + random(-18, 18), mouseY + random(-18, 18));
    }
    
  } else if (toolChoice == '5') {
    // Tool 5: Soft pastel-purple bubble stamps
    noStroke();
    fill(170, 120, 255, 130);
    var bubbleSize = random(12, 36);
    ellipse(mouseX, mouseY, bubbleSize, bubbleSize);
    
  } else if (toolChoice == '6') {
    // Tool 6: Glitch scanline bars (horizontal digital static)
    noStroke();
    fill(random(255), random(255), random(255), 180);
    rect(mouseX - 25, mouseY, random(30, 80), 4);
    
  } else if (toolChoice == '7') {
    // Tool 7: Geometric golden-yellow triangles
    stroke(30);
    strokeWeight(1.5);
    fill(255, 210, 60, 200);
    triangle(mouseX, mouseY - 15, mouseX - 14, mouseY + 12, mouseX + 14, mouseY + 12);
    
  } else if (toolChoice == '8') {
    // Tool 8: Stamp your glitch art photo
    image(imgGlitch, mouseX - 35, mouseY - 35, 70, 70);
    
  } else if (toolChoice == '9') {
    // Tool 9: Stamp your self-portrait
    image(imgSelfie, mouseX - 35, mouseY - 35, 70, 70);
    
  } else if (toolChoice == '0') {
    // Tool 0: Stamp your piano/Minecraft image
    image(imgPiano, mouseX - 40, mouseY - 30, 80, 60);
  }
}

function clear_print() {
  // Press 'x' or 'X' to clear the canvas
  if (choice == 'x' || choice == 'X') {
    background(screenbg);
  } else if (choice == 'p' || choice == 'P') {
    saveme();
  }
}

function saveme() {
  var filename = initials + day() + hour() + minute() + second();
  if (second() != lastscreenshot) {
    saveCanvas(filename, 'jpg');
    key = '';
  }
  lastscreenshot = second();
}
