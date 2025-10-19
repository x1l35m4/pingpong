import WarpZone from "../behaviors/WarpZone.js";
import Colision from "../behaviors/Colision.js"

export default class Player {
  static player = 1;
  static group = [];
  constructor(color, px, py, w, h, vx, vy) {
    this.id = 0;
    this.color = color;
    this.px = px;
    this.py = py;
    this.w = w;
    this.h = h;
    this.vx = vx;
    this.vy = vy;
    this.pontos = 0;
    //this.warp = new WarpZone(this);
    this.Colision = new Colision(this);
    
  }
  
  static addPlayer() {
    if (!player) {
      this.player = 1;
    } else {
      const player = this.player;
      this.player++;
      return player;
    }
  }
  
  update() {
    this.px += this.vx;
    this.py += this.vy;
    //this.warp.execute()
    this.Colision.testCollisionWithGroup(Player.group);
  }
  
  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.px, this.py, this.w, this.h);
  }
  
  addPonto(ponto = 1) {
    console.log("Player.addPonto");
    this.pontos += ponto;
  }
}