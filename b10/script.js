class Particle {
  constructor(p) {
    this.p = p

    this.position = p.createVector(
      p.width / 2,
      p.height - 40
    )

    this.velocity = p.createVector(
      p.random(-0.5, 0.5),
      p.random(-2, -0.5)
    )

    this.acceleration = p.createVector(0, 0)

    this.noiseOffset = p.random(1000)

    this.size = p.random(20, 50)

    this.life = 160
    this.fadeSpeed = 1
  }

  applyForce(force) {
    this.acceleration.add(force)
  }

  update() {
    const n = this.p.noise(this.noiseOffset)
    const drift = this.p.map(n, 0, 1, -0.8, 0.8)

    this.velocity.x += drift * 0.05

    this.velocity.add(this.acceleration)
    this.velocity.mult(0.98)

    this.position.add(this.velocity)

    this.acceleration.mult(0)

    this.life -= this.fadeSpeed

    this.noiseOffset += 0.01
  }

  display() {
    this.p.noStroke()
    this.p.fill(180, 180, 180, this.life)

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

  for (let i = 0; i < 2; i++) {
    particles.push(new Particle(p))
  }

  particles.forEach((particle) => {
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
