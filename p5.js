//fire by gird, random side and  random up cool, [Cellular automata]
const COLS = 50;
const ROWS = 35;
const PIXEL = 8;

let fire = [];
let fireLight = 0;

const palette = [
  [0, 0, 0],         //  index 0) fully black
  [80, 18, 9],       // 1) intesne red
  [160, 25, 5],      // 2)reddish yellow
  [220, 65, 5],      // 3) darkorange
  [255, 120, 10],    // 4) orange
  [255, 185, 25],    // 5)  yellowish orange
  [255, 235, 100],   // 6) orange
  [255, 255, 236],   // 7) full whitish hottest area



];

function setup() {
  let canvas = createCanvas(COLS * PIXEL, ROWS * PIXEL);
  
  canvas.parent("fire-sketch");

  // Initialize
  for (let y = 0; y < ROWS; y++) {
    fire[y] = [];

    for (let x = 0; x < COLS; x++) {
      fire[y][x] = 0;
    }
  }
}

function draw() {
//   background(0, 0);
  clear();

  // Heat source at the bottom
  for (let x = 0; x < COLS; x++) {
    fire[ROWS - 1][x] = random(5, 8);
  }

  //heat flow (upwards)
  for (let y = 0; y < ROWS - 1; y++) {
    for (let x = 0; x < COLS; x++) {

      let below = fire[y + 1][x];

      let cooling = floor(random(0, 3));

      let spread = floor(random(-1, 2));

      let newX = constrain(x + spread, 0, COLS - 1);

      fire[y][newX] = max(0, below - cooling);
    }
  }

  // draw fire blocks
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
        
      let value = floor(fire[y][x]);

      value = constrain(value, 0, 7);
      if(value == 0){continue;}

      let c = palette[value];

      noStroke();
      fill(c[0], c[1], c[2]);

      rect(
        x * PIXEL,
        y * PIXEL,
        PIXEL,
        PIXEL
      );
    }
  }

    // average heat of the whole grid -> 0..1
  let total = 0;
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      total += fire[y][x];
    }
  }
  let intensity = constrain((total / (COLS * ROWS)) / 1.5, 0, 1);

  fireLight = lerp(fireLight, intensity, 0.35);   // smooths the jitter a bit
  document.documentElement.style.setProperty("--fire-light", fireLight);
}