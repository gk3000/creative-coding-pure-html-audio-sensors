class Particle {
  constructor(p) {
    this.p = p

    this.x = p.random(0, p.width)
    this.y = p.random(0, p.height)

    this.length = p.random(10, 25)
    this.speed = p.random(4, 10)
  }

  update() {
    this.y += this.speed

    if (this.y > this.p.height) {
      this.y = 0
      this.x = this.p.random(0, this.p.width)
    }
  }

  display() {
    this.p.stroke(120, 180, 255)
    this.p.strokeWeight(2)

    this.p.line(
      this.x,
      this.y,
      this.x,
      this.y + this.length
    )
  }
}

const sketch = (p) => {
  let particles = []

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight)

    for (let i = 0; i < 300; i++) {
      particles.push(new Particle(p))
    }
  }

  p.draw = () => {
    p.background(5, 10, 35)

    particles.forEach((particle) => {
      particle.update()
      particle.display()
    })
  }

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight)
  }

}

new p5(sketch, document.getElementById('sketch'))
