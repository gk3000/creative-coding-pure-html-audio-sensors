class Particle {
  constructor(p, volume) {
    this.p = p

    this.position = p.createVector(
      p.width / 2,
      p.height / 2
    )

    const speed = p.map(volume, 0, 0.3, 1, 8)

    this.velocity = p.createVector(
      p.random(-speed, speed),
      p.random(-speed, speed)
    )

    this.size = p.map(volume, 0, 0.3, 4, 24)

    this.life = 255
    this.fadeSpeed = p.random(2, 5)

    this.color = [
      p.random(120, 255),
      p.random(120, 220),
      255
    ]
  }

  update() {
    this.position.add(this.velocity)

    this.life -= this.fadeSpeed
  }

  display() {
    this.p.noStroke()

    this.p.fill(
      this.color[0],
      this.color[1],
      this.color[2],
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

const draw = (p, particles, mic) => {
  p.background(5, 10, 35)

  const volume = mic.getLevel()

  const amount = p.floor(
    p.map(volume, 0, 0.3, 1, 12)
  )

  for (let i = 0; i < amount; i++) {
    particles.push(new Particle(p, volume))
  }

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

  p.text(`Volume: ${volume.toFixed(3)}`, 20, 30)
  p.text(`Particles: ${particles.length}`, 20, 55)

  return particles
}

const sketch = (p) => {
  let particles = []
  let mic

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight)

    mic = new p5.AudioIn()
    mic.start()
  }

  p.draw = () => {
    particles = draw(p, particles, mic)
  }

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight)
  }

}

new p5(sketch, document.getElementById('sketch'))
