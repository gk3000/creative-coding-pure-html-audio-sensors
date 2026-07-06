const sketch = (p) => {

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight)

    // Use a seed for a repeatable star map (try changing it)
    p.randomSeed(12)

    p.background(5, 10, 35)

    p.noStroke()

    const colors = [
      [255, 255, 255],
      [180, 220, 255],
      [255, 230, 180]
    ]

    for (let i = 0; i < 200; i++) {
      const x = p.random(0, p.width)
      const y = p.random(0, p.height)
      const size = p.random(2, 12)

      const color = p.random(colors)
      p.fill(color[0], color[1], color[2])

      p.circle(x, y, size)
    }
  }

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight)
  }

}

new p5(sketch, document.getElementById('sketch'))
