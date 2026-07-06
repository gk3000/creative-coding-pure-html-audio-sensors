class Particle {
  constructor(p) {
    this.p = p

    this.position = p.createVector(
      p.width / 2,
      80
    )

    this.velocity = p.createVector(
      p.random(-3, 3),
      p.random(-2, 0)
    )

    this.acceleration = p.createVector(0, 0)

    this.size = p.random(5, 12)

    this.life = 255
    this.fadeSpeed = 2
  }

  applyForce(force) {
    this.acceleration.add(force)
  }

  update() {
    this.velocity.add(this.acceleration)
    this.velocity.mult(0.99)

    this.position.add(this.velocity)

    this.acceleration.mult(0)

    this.life -= this.fadeSpeed
  }

  display() {
    this.p.noStroke()
    this.p.fill(255, 180, 80, this.life)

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
  p.background(10)

  particles.push(new Particle(p))

  const gravity = p.createVector(0, 0.12)
  const wind = p.createVector(0.02, 0)

  particles.forEach((particle) => {
    particle.applyForce(gravity)
    particle.applyForce(wind)

    particle.update()
    particle.display()
  })

  particles = particles.filter((particle) => {
    return !particle.isDead()
  })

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
