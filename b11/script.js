class Particle {
  constructor(p) {
    this.p = p

    this.position = p.createVector(
      p.random(0, p.width),
      p.random(0, p.height)
    )

    this.velocity = p.createVector(0, 0)
    this.acceleration = p.createVector(0, 0)

    this.size = p.random(2, 5)

    this.life = 255
    this.fadeSpeed = 0.8
  }

  applyForce(force) {
    this.acceleration.add(force)
  }

  update() {
    this.velocity.add(this.acceleration)
    this.velocity.limit(3)

    this.position.add(this.velocity)

    this.acceleration.mult(0)

    this.life -= this.fadeSpeed
  }

  display() {
    this.p.noStroke()
    this.p.fill(180, 220, 255, this.life)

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

  for (let i = 0; i < 4; i++) {
    particles.push(new Particle(p))
  }

  particles.forEach((particle) => {
    const n = p.noise(
      particle.position.x * 0.005,
      particle.position.y * 0.005,
      p.frameCount * 0.005
    )

    const angle = p.map(n, 0, 1, 0, p.TWO_PI)

    const force = p5.Vector.fromAngle(angle)

    force.mult(0.2)

    particle.applyForce(force)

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
