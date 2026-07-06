const draw = (p, mic) => {
  p.background(5, 10, 35)

  const volume = mic.getLevel()

  const size = p.map(volume, 0, 0.3, 50, 300)

  p.noStroke()
  p.fill(120, 180, 255)

  p.circle(
    p.width / 2,
    p.height / 2,
    size
  )

  p.fill(255)
  p.textSize(18)
  p.text(`Volume: ${volume.toFixed(3)}`, 20, 30)
}

const sketch = (p) => {
  let mic

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight)

    mic = new p5.AudioIn()
    mic.start()
  }

  p.draw = () => {
    draw(p, mic)
  }

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight)
  }

}

new p5(sketch, document.getElementById('sketch'))
