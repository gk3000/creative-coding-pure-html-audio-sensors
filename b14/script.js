const draw = (p, fft) => {
  p.background(5, 10, 35)

  fft.analyze()

  const bass = fft.getEnergy('bass')
  const mid = fft.getEnergy('mid')
  const treble = fft.getEnergy('treble')

  const bassSize = p.map(bass, 0, 255, 80, 320)
  const midSize = p.map(mid, 0, 255, 60, 240)
  const trebleSize = p.map(treble, 0, 255, 40, 180)

  p.noFill()
  p.strokeWeight(4)

  p.stroke(255, 100, 100)
  p.circle(p.width / 2, p.height / 2, bassSize)

  p.stroke(100, 255, 180)
  p.circle(p.width / 2, p.height / 2, midSize)

  p.stroke(120, 180, 255)
  p.circle(p.width / 2, p.height / 2, trebleSize)

  p.noStroke()
  p.fill(255)
  p.textSize(18)

  p.text(`Bass: ${bass}`, 20, 30)
  p.text(`Mid: ${mid}`, 20, 55)
  p.text(`Treble: ${treble}`, 20, 80)
}

const sketch = (p) => {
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
    draw(p, fft)
  }

  p.windowResized = () => {
    p.resizeCanvas(p.windowWidth, p.windowHeight)
  }

}

new p5(sketch, document.getElementById('sketch'))
