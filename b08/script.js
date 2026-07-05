class Particle {
  constructor(p) {
    this.p = p

    this.position = p.createVector(
      p.random(0, p.width),
      p.random(0, p.height)
    )

    this.velocity = p.createVector(0, 0)
    this.acceleration = p.createVector(0, 0)

    this.maxSpeed = 4
    this.maxForce = 0.2

    this.size = p.random(5, 12)
  }

  applyForce(force) {
    this.acceleration.add(force)
  }

  seek(target) {
    const desired = target.copy().sub(this.position)

    desired.normalize()
    desired.mult(this.maxSpeed)

    const steering = desired.sub(this.velocity)

    steering.limit(this.maxForce)

    this.applyForce(steering)
  }

  update() {
    this.velocity.add(this.acceleration)
    this.velocity.limit(this.maxSpeed)

    this.position.add(this.velocity)

    this.acceleration.mult(0)
  }

  display() {
    this.p.noStroke()
    this.p.fill(120, 180, 255)

    this.p.circle(
      this.position.x,
      this.position.y,
      this.size
    )
  }
}

const draw = (p, particles) => {
  p.background(5, 10, 35)

  const target = p.createVector(p.mouseX, p.mouseY)

  particles.forEach((particle) => {
    particle.seek(target)
    particle.update()
    particle.display()
  })

  p.noStroke()
  p.fill(255, 80, 80)
  p.circle(p.mouseX, p.mouseY, 16)

  return particles
}

const sketch = (p) => {
  let particles = []

  p.setup = () => {
    p.createCanvas(800, 500)

    for (let i = 0; i < 100; i++) {
      particles.push(new Particle(p))
    }
  }

  p.draw = () => {
    particles = draw(p, particles)
  }
}

new p5(sketch, document.getElementById('sketch'))
