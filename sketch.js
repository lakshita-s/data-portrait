
let bells = [];
let isPlaying = false;
let currentEventIndex = 0;
let playStartTime = 0;
let bellSound;
let ping = 0;

const events = [
  
  //tuesday
  { time: 0, removed: [1], added: [], still: [] },
  { time: 1.5, removed: [], added: [1, 2, 3, 4], still: [] },
  { time: 3, removed: [1, 3, 4], added: [], still: [2] },
  { time: 4.5, removed: [], added: [1, 3, 4], still: [2] },
  { time: 6, removed: [2, 3, 4], added: [], still: [] },
  { time: 7.5, removed: [], added: [2, 3, 4], still: [1] },
  { time: 9, removed: [1, 2, 3, 4], added: [], still: [] },
  { time: 10.5, removed: [], added: [1, 2, 3, 4], still: [] },
  { time: 12, removed: [2, 3, 4], added: [], still: [] },
  { time: 13.5, removed: [1], added: [], still: [] },
  { time: 15, removed: [], added: [1], still: [] },
  { time: 16.5, removed: [1], added: [], still: [] },
  { time: 18, removed: [], added: [1], still: [] },
  
  //wednesday
  { time: 19.5, removed: [1], added: [], still: [] },
  { time: 21, removed: [], added: [1], still: [] },
  { time: 22.5, removed: [1], added: [], still: [] },
  { time: 24, removed: [], added: [1, 2, 3, 4], still: [] },
  { time: 25.5, removed: [1, 2, 3, 4], added: [], still: [] },
  { time: 27, removed: [], added: [1, 2, 3, 4], still: [] },
  { time: 28.5, removed: [2, 3, 4], added: [], still: [1] },
  
  //thursday
  { time: 30, removed: [1], added: [2, 3, 4, 5, 6], still: [] },
  { time: 31.5, removed: [2, 5, 6], added: [], still: [1, 3, 4] },
  { time: 33, removed: [3], added: [], still: [1, 4] },
  { time: 34.5, removed: [], added: [2, 3, 5, 6], still: [1, 4] },
  { time: 36, removed: [1, 4], added: [2, 3, 4, 5, 6], still: [] },
  
  //friday
  { time: 37.5, removed: [1, 4, 6], added: [2, 3, 4, 6], still: [] },
  { time: 39, removed: [2, 3, 4, 6], added: [2, 3], still: [1] },
  { time: 40.5, removed: [], added: [2, 3], still: [1] },
  { time: 42, removed: [2, 3, 1], added: [2], still: [] },
  { time: 43.5, removed: [2], added: [3, 4, 6, 1], still: [] },
  { time: 45, removed: [3, 4, 6, 1], added: [1], still: [] },
  
  //saturday
  { time: 46.5, removed: [1], added: [2, 3, 4], still: [] },
  { time: 48, removed: [2, 3, 4], added: [3], still: [] },
  { time: 49.5, removed: [], added: [3], still: [] },
  { time: 51, removed: [3], added: [2, 3, 4], still: [] },
  { time: 52.5, removed: [2, 3, 4], added: [1], still: [] },
  { time: 54, removed: [], added: [1], still: [] },
  
  //sunday
  { time: 55.5, removed: [1], added: [2, 3, 4, 7], still: [] },
  { time: 57, removed: [], added: [2, 3, 7, 1], still: [] },
  { time: 58.5, removed: [2, 3, 7], added: [1], still: [4] },
  { time: 60, removed: [1, 4], added: [4], still: [] }
];

function preload() {
  bellSound = loadSound('BELL.mp3');
}

function setup() {
//   frameRate(30);
  createCanvas(600, 600);
  rectMode(CENTER);
  userStartAudio();
  
    bells = [
    new Bell(300, 300),
    new Bell(300, 150),
    new Bell(300, 450),
    new Bell(170, 225),
    new Bell(430, 225),
    new Bell(170, 375),
    new Bell(430, 375)
  ];
  isPlaying = false;
}

function draw() {
  background("#BDAA8E");

  // push();
  // strokeWeight(1);
  // fill(255);
  // text("Mouse: " + mouseX + ", " + mouseY, 100, 20);
  // pop();
  
  //bells frame
  
  push();
  stroke("#523B10");
  strokeWeight(3);
  noFill();
  circle(300,6,14);    
  circle(300,21,14);
  circle(300,36,14);
  circle(300,51,14);
  circle(300,66,14);
  
    circle(170,458,15);
      triangle(170,467,155,491,185,491);
    circle(430,459,15);
      triangle(430,467,415,491,445,491);
    circle(300,533,15);
      triangle(300,541,285,565,315,565);
  line(170, 493, 170,508);
  line(160, 493, 160,508);
  line(180, 493, 180,508);
  line(430, 493, 430,508);
  line(420, 493, 420,508);
  line(440, 493, 440,508);
  line(300, 565, 300,580);
  line(290, 565, 290,580);
  line(310, 565, 310,580);

  pop();
  
  //animation
  if (isPlaying) {
    let elapsed = (millis() - playStartTime) / 1000;  
    
    for (let event of events) {
      if (elapsed >= event.time && elapsed < event.time + 0.5) {
        
        //"remove" rings
        for (let ringNum of event.removed) {
          let bell = bells[ringNum - 1];
          bell.isOn = false;
          bell.ring();
        }
        //"add" rings
        for (let ringNum of event.added) {
          let bell = bells[ringNum - 1];
          bell.isOn = true;
          bell.ring();
        }
      }
    }
  }
  
  for (let bell of bells) {
    bell.swing();
    bell.display();
  }
  print(frameCount);
  if(frameCount % 30 == 0 && isPlaying){
    print("hiiiiiiiit");
    bellSound.play();
  }
}

function keyPressed() {
  if (key === ' ') {
    if (isPlaying) {
      isPlaying = false;
      for (let bell of bells) {
        bell.angle = 0;
        bell.isSwinging = false;

      }
    } else {
      isPlaying = true;
      playStartTime = millis();
    }
  }
  if (key === 'c'){
    bellSound.play();
  }
}