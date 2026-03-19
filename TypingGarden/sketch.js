let flower1;
let flower2;
let flower3;
let flower4;
let flower5;
let flower6;
let backgroundAudio;
let flowerAudio;
let plantedFlowers = [];
let buttonX = 10;
let buttonY = 10;
let buttonW = 80;
let buttonH = 30;
let started = false;

function preload() {
  // Images
  grass=loadImage('images/grass.jpg');
  flower1=loadImage('images/flower1.png');
  flower2=loadImage('images/flower2.png');
  flower3=loadImage('images/flower3.png');
  flower4=loadImage('images/flower4.png');
  flower5=loadImage('images/flower5.png');
  flower6=loadImage('images/flower6.png');
  
  // Audio
  backgroundAudio = loadSound('backgroundMusic.mp3');
}

function setup() {
  createCanvas(540, 360);
}

function draw() {
  // Grass Background
  background(220);
  image(grass, 0, 0, width, height);
  
  // Start Screen
  if (!started) {
    // Light Overlay
    fill(255, 150);
    noStroke();
    rect(0, 0, width, height);

    // Start Button & Text
    fill(255);
    circle(250, 150, 70);

    fill(0);
    textAlign(CENTER, CENTER);
    text("START", 250, 150);
    fill('purple');
    text("Click START to enter the garden!", 250, 220);
    return;
  }

  // Flowers
  for (let f of plantedFlowers) {
    let d = dist(mouseX, mouseY, f.x, f.y);
    
    if (d < 50) {
    f.offsetX = sin(frameCount * 0.1 + f.x) * 2; 
    f.offsetY = cos(frameCount * 0.1 + f.y) * 2; 
  } 
  
  else {
    f.offsetX = 0;
    f.offsetY = 0;
  }
  
  // Main Flower Display w/ Animation
  image(f.img, f.x + f.offsetX, f.y + f.offsetY, 50, 50);
  }
  //Button Summoning
  drawButton();
}

function drawButton() {
  // Color Change on Hover
  if (mouseX > buttonX && mouseX < buttonX + buttonW && mouseY > buttonY && mouseY < buttonY + buttonH) {
    fill(200);
  } 
  
  else {
    fill(255);
  }
  
  //The Reset Button
  stroke(0);
  rect(buttonX, buttonY, buttonW, buttonH, 20);

  fill('purple');
  noStroke();
  textAlign(CENTER, CENTER);
  text("Reset", buttonX + buttonW / 2, buttonY + buttonH / 2);
}

function mousePressed() {
  // Reset Command
   if (mouseX > buttonX && mouseX < buttonX + buttonW && mouseY > buttonY && mouseY < buttonY + buttonH) {
      plantedFlowers = [];
    }

    if (!started) {
      if (dist(mouseX, mouseY, 250, 150) <35) {
      backgroundAudio.play();
      started = true;
      }
    }
    
    

  }

function keyPressed(){
  //Flower Planting
  if (key === 'w' || key === 'W') {
    let x = random(width);
    let y = random(height);
    plantedFlowers.push({x: x, y: y, img: flower1, offsetX: 0, offsetY: 0});
  }

  else if (key === 'a' || key === 'A') {
    let x = random(width);
    let y = random(height);
    plantedFlowers.push({x: x, y: y, img: flower2});
  }

  else if (key === 's' || key === 'S') {
    let x = random(width);
    let y = random(height);
    plantedFlowers.push({x: x, y: y, img: flower3});
  }

  else if (key === 'd' || key === 'D') {
    let x = random(width);
    let y = random(height);
    plantedFlowers.push({x: x, y: y, img: flower4});
  }

  else if (key === ' ') {
    let x = random(width);
    let y = random(height);
    plantedFlowers.push({x: x, y: y, img: flower5});
  }

  else if (key === 'b' || key === 'B') {
    let x = random(width);
    let y = random(height);
    plantedFlowers.push({x: x, y: y, img: flower6});
  }
}