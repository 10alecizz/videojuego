
/** Draws and animates the roulette wheel on a canvas. */
class RouletteWheel {
  constructor(canvas) {
    this.ctx = canvas.getContext("2d");
    this.size = canvas.width;
    this.rotation = 0;
    this.draw();
  }

  get slice() { return (Math.PI * 2) / CONFIG.wheelOrder.length; }

  draw() {
    const c = this.ctx, s = this.size, r = s / 2 - 12;
    const fills = { red: "#b3261e", black: "#141414", green: "#1e7a46" };
    c.clearRect(0, 0, s, s);
    c.save();
    c.translate(s / 2, s / 2);
    c.fillStyle = "#5a3a1a";
    c.beginPath(); c.arc(0, 0, r + 10, 0, Math.PI * 2); c.fill();
    c.rotate(this.rotation);
    CONFIG.wheelOrder.forEach((n, i) => {
      const a = i * this.slice;
      c.fillStyle = fills[colorOf(n)];
      c.beginPath(); c.moveTo(0, 0);
      c.arc(0, 0, r, a - this.slice / 2, a + this.slice / 2);
      c.closePath(); c.fill();
      c.save();
      c.rotate(a); c.translate(r * 0.82, 0); c.rotate(Math.PI / 2);
      c.fillStyle = "#f3ead2"; c.font = "bold 12px Georgia"; c.textAlign = "center";
      c.fillText(n, 0, 4);
      c.restore();
    });
    c.fillStyle = "#c9a227";
    c.beginPath(); c.arc(0, 0, r * 0.42, 0, Math.PI * 2); c.fill();
    c.restore();
    // Fixed pointer at the top.
    c.fillStyle = "#f3ead2";
    c.beginPath();
    c.moveTo(s / 2 - 10, 0); c.lineTo(s / 2 + 10, 0); c.lineTo(s / 2, 26);
    c.closePath(); c.fill();
  }

  /** Spins until the given number sits under the pointer. Returns a Promise. */
  spinTo(number) {
    const full = Math.PI * 2;
    const k = CONFIG.wheelOrder.indexOf(number);
    const target = (((-Math.PI / 2 - k * this.slice) % full) + full) % full;
    const start = this.rotation;
    const current = ((start % full) + full) % full;
    const delta = ((target - current + full) % full) + full * 5;
    const t0 = performance.now();
    return new Promise((resolve) => {
      const step = (now) => {
        const t = Math.min((now - t0) / CONFIG.spinDuration, 1);
        this.rotation = start + delta * (1 - Math.pow(1 - t, 3)); // ease-out cubic
        this.draw();
        if (t < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  }
}
