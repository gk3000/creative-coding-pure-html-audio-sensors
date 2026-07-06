class Particle {
  constructor(p) {
    this.p = p

    this.position = p.createVector(
      p.width / 2,
      p.height / 2
    )

    this.velocity = p.createVector(
      p.random(-4, 4),
      p.random(-4, 4)
    )

    this.size = p.random(4, 10)

    this.life = 255
    this.fadeSpeed = 3
  }

  update() {
    this.position.add(this.velocity)

    this.life -= this.fadeSpeed
  }

  display() {
    this.p.noStroke()

    this.p.fill(
      120,
      180,
      255,
      this.life
    )

    this.p.circle(
      this.position.x,
      this.position.y,
      this.size
    )
  }

  isDead() {
    return this.life <= 0
  }
}

const draw = (p, particles) => {
  p.background(5, 10, 35)

  particles.push(new Particle(p))

  particles.forEach((particle) => {
    particle.update()
    particle.display()
  })

  particles = particles.filter((particle) => {
    return !particle.isDead()
  })

  p.fill(255)
  p.noStroke()
  p.textSize(18)
  p.text(`Particles: ${particles.length}`, 20, 30)

  return particles
}

const sketch = (p) => {
  let particles = []

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight)
  }

  p.draw = () => {
    particles = draw(p, particles)
  }

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight)
  }

}

new p5(sketch, document.getElementById('sketch'))
