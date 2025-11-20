class Bell {
  constructor(x, y, ringNumber) {
    this.x = x;
    this.y = y;
    this.ringNumber = ringNumber;
    this.ringDiameter = 150;
    this.angle = 0;
    this.isSwinging = false;
    this.swingSpeed = 0;
    this.isOn = false;
  }
  
  display() {
    push();
    translate(this.x, this.y);
    
    //bells frame circles
    push();
    stroke("#523B10");
    strokeWeight(4);
    noFill();
    circle(0, 0, this.ringDiameter);
    circle(0, -58, 32);  

    // fill(20,20,20)
    // circle(300,300,900)
    pop();
    
    let swing = this.getSwing();
    rotate(swing);
    
    //bells
    if (this.isOn) {
      fill(13, 64, 13);
      } else {
      fill(122, 27, 27);
      }
  
    noStroke();
    circle(0, -10, 60);  
    rect(0, 15, 60, 50);  
    rect(0, 45, 15, 20, 20);  
    
    strokeWeight(6);
    if (this.isOn) {
      stroke(13, 64, 13);
      } else {
      stroke(122, 27, 27);
      }
    noFill();
    line(-35, -10, 35, -10);
    
    pop();
  }
  
  swing() {
    if (this.isSwinging) {
      this.angle += 0.1; 
      
      
      if (this.angle > TWO_PI) {
        this.isSwinging = false;
        this.angle = 0;
      }
    }
  }
  
  getSwing() {
    
    return sin(this.angle) * 0.5;
  }
  
  // playSound() {
  //   if (bellSound && bellSound.isLoaded()) {
  //     bellSound.play();
  //   }
  // }
  
  playSound() {
    if (bellSound && bellSound.isLoaded() && !this.hasPlayedSound) {
      bellSound.play();
    }
  }
  
 ring() {
  this.isSwinging = true;
  this.angle = 0;
  // this.playSound();
}
}