class GalaxyParticle {
  constructor(p, treble) {
    this.p = p

    this.center = p.createVector(
      p.width / 2,
      p.height / 2
    )

    this.angle = p.random(0, p.TWO_PI)

    this.radius = p.random(40, p.height)

    this.orbitSpeed = p.random(0.002, 0.015)

    this.size = p.map(treble, 0, 255, 2, 30)

    this.life = 255
    this.fadeSpeed = p.random(1, 3)

    this.color = [
      p.random(120, 255),
      p.random(120, 220),
      255
    ]
  }

  update() {
    this.angle += this.orbitSpeed

    this.life -= this.fadeSpeed
  }

  display() {
    const x = this.center.x + Math.cos(this.angle) * this.radius
    const y = this.center.y + Math.sin(this.angle) * this.radius

    this.p.noStroke()

    this.p.fill(
      this.color[0],
      this.color[1],
      this.color[2],
      this.life
    )

    this.p.circle(x, y, this.size)
  }

  isDead() {
    return this.life <= 0
  }
}

const draw = (p, particles, fft, mic) => {
  p.background(3, 5, 20)

  fft.analyze()

  const volume = mic.getLevel()
  const bass = fft.getEnergy('bass')
  const treble = fft.getEnergy('treble')

  const amount = p.floor(
    p.map(volume, 0, 0.02, 1, 40)
  )

  for (let i = 0; i < amount; i++) {
    particles.push(new GalaxyParticle(p, treble))
  }

  const coreSize = p.map(bass, 0, 255, 20, p.width*0.6)

  p.noStroke()
  p.fill(120, 180, 255, 100)
  p.circle(p.width / 2, p.height / 2, coreSize)

  particles.forEach((particle) => {
    particle.update()
    particle.display()
  })

  particles = particles.filter((particle) => {
    return !particle.isDead()
  })

  p.fill(255)
  p.noStroke()
  p.textSize(12)
  p.text(`Volume: ${volume.toFixed(3)}`, 20, 30)
  p.text(`Bass: ${bass}`, 20, 55)
  p.text(`Treble: ${treble}`, 20, 80)
  p.text(`Particles: ${particles.length}`, 20, 105)

  return particles
}


    const sketch = (p) => {
      let particles = []
      let mic
      let fft

      p.setup = () => {
        p.createCanvas(p.windowWidth, p.windowHeight)

        mic = new p5.AudioIn()
        mic.start()

        fft = new p5.FFT()
        fft.setInput(mic)
      }

      p.draw = () => {
        particles = draw(p, particles, fft, mic)
      }

      p.windowResized = () => {
          p.resizeCanvas(p.windowWidth, p.windowHeight)
        }
    }

new p5(sketch, document.getElementById('sketch'))
