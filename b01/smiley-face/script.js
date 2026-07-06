let x = 120
let speed = 4
const radius = 60

const sketch = (p) => {

    p.setup = () => {
        p.createCanvas(p.windowWidth, p.windowHeight)
    }

    p.draw = () => {
        p.background(30)

        p.noStroke()
        p.fill(255, 204, 0)
        p.circle(400, 250, 180)

        p.fill(255)
        p.circle(360, 220, 25)
        p.circle(440, 220, 25)

        p.fill(40)
        p.circle(360, 220, 10)
        p.circle(440, 220, 10)

        p.noFill()
        p.stroke(40)
        p.strokeWeight(6)
        p.arc(400, 270, 80, 60, 0, p.PI)
    }

          p.windowResized = () => {
          p.resizeCanvas(p.windowWidth, p.windowHeight)
        }
        
}


new p5(sketch, document.getElementById('sketch'))