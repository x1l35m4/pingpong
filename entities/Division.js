

export default class Dividion {
  static group = [];
  constructor(color, px = 0, py = 0, w = 8, h = 8, vx = 0, vy = 0) {
    this.color = color;
    this.px = px;
    this.py = py;
    this.w = w;
    this.h = h;
    this.vx = vx;
    this.vy = vy;
  }
  
  update() {
    this.px += this.vx;
    this.py += this.vy;
  }
  
  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.px, this.py, this.w, this.h);
  }
}