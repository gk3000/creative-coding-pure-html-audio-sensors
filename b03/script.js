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
    p.circle(60, 70, 4)
    p.circle(180, 120, 3)
    p.circle(320, 90, 5)
    p.circle(500, 70, 4)
    p.circle(680, 140, 3)
    p.circle(760, 240, 5)
    p.circle(130, 360, 4)
    p.circle(260, 430, 3)
    p.circle(520, 380, 5)
    p.circle(710, 410, 4)

    // Move to the center (the Sun)
    p.translate(p.width / 2, p.height / 2)

    // Sun
    p.fill(255, 190, 0)
    p.circle(0, 0, 120)

    // Earth (with its Moon)
    p.push()
    p.rotate(p.frameCount * 0.02)

    p.fill(70, 170, 255)
    p.circle(180, 0, 40)

    p.translate(180, 0)
    p.rotate(p.frameCount * 0.08)
    p.fill(220)
    p.circle(45, 0, 14)
    p.pop()

    // Second planet
    p.push()
    p.rotate(p.frameCount * 0.01)
    p.fill(255, 120, 80)
    p.circle(300, 0, 60)
    p.pop()
  }

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight)
  }


}

new p5(sketch, document.getElementById('sketch'))
