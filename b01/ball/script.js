let x = 120
let speed = 4
const radius = 40

const sketch = (p) => {

  p.setup = () => {
    p.createCanvas(p.windowWidth, p.windowHeight)
  }

  p.draw = () => {


    p.background(30)

    p.fill(255)
    p.noStroke()

    p.circle(x, 250, 80)

    x += speed

    if (x > p.width) {
      speed *= -1
    }

    if (x < 0) {
      speed *= -1
    }

    if (x > p.width - radius) {
      speed *= -1
    }

    if (x < radius) {
      speed *= -1

    }

  }

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight)
  }

}


new p5(sketch, document.getElementById('sketch'))