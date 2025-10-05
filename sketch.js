// background
let columns = 30;
let colSize;
let c = [];

// foreground
let rows = 50;
let rowSize;
let f = [];

function setup(){
  createCanvas(400, 400);
  colSize = width/columns;
  rowSize = height/rows;
  randomColors();
}

function mouseClicked(){
  randomColors();
}

// background colors
function randomColors(){
  for (let i=0; i<columns; i++){
    c[i] = [];
    for (let j=0; j<columns; j++){
      c[i][j] = color(random(256), random(256), random(256), 150);
  }
}
  
// foreground colors
  for (let i=0; i<columns; i++){
    f[i] = [];
    for (let j=0; j<rows; j++){
      f[i][j] = color(random(256), random(256), random(256), 150);
    }
  }
}

function draw(){
  background(255);
  
// draw background columns
  for (let i=0; i<columns; i++){
    fill(c[i][0]);
    noStroke();
    rect(i*colSize, 0, colSize, height);
}
  
// draw foreground horizontal rows
  for (let j=0; j<rows; j++){
    fill(f[0][j]);
    noStroke();
    rect(0, j*rowSize, width, colSize);
  }
}