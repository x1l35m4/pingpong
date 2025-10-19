import WarpZone from "../behaviors/WarpZone.js";
import Colision from "../behaviors/Colision.js"
import Player from "./Player.js"
export default class Ball {
  static group = [];
  constructor(color, px, py, w, h, vx, vy) {
    this.color = color;
    this.px = px;
    this.py = py;
    this.w = w;
    this.h = h;
    this.vx = vx;
    this.vy = vy;
    this.warp = new WarpZone(this);
    this.Colision = new Colision(this);
    
  }
  
  update() {
    this.px += this.vx;
    this.py += this.vy;
    this.warp.execute()
    this.Colision.testCollisionWithGroup(Ball.group);
    this.Colision.testCollisionWithGroup(Player.group);
    
  }
  
  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.px, this.py, this.w, this.h);
  }
}