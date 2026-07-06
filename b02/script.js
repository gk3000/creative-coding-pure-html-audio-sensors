const sketch = (p) => {

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight)
  }

  p.draw = () => {
    // Background
    p.background(5, 10, 35)

    // Stars
    p.noStroke()
    p.fill(255)
    p.circle(80, 60, 4)
    p.circle(170, 130, 3)
    p.circle(310, 70, 5)
    p.circle(450, 180, 4)
    p.circle(600, 90, 3)
    p.circle(720, 150, 5)
    p.circle(120, 330, 4)
    p.circle(260, 420, 3)
    p.circle(520, 360, 5)
    p.circle(700, 430, 4)

    // Planet
    p.fill(60, 200, 120)
    p.circle(520, 150, 30)
    p.circle(585, 190, 40)
    p.circle(560, 125, 18)

    // Ring
    p.noFill()
    p.stroke(220)
    p.strokeWeight(4)
    p.ellipse(550, 170, 210, 60)

    // Rocket body
    p.noStroke()
    p.fill(220)
    p.rect(180, 260, 45, 120)

    // Window
    p.fill(80, 180, 255)
    p.circle(202, 295, 20)

    // Rocket nose
    p.fill(255, 80, 80)
    p.triangle(180, 260, 225, 260, 202, 220)

    // Title
    p.fill(255)
    p.noStroke()
    p.textAlign(p.CENTER)
    p.textSize(48)
    p.text("LOST", p.width / 2, 420)
    p.textSize(26)
    p.text("IN SPACE", p.width / 2, 460)
  }

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight)
  }

}

new p5(sketch, document.getElementById('sketch'))
