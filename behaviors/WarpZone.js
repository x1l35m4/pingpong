import { default as gv } from '../GlobalVars.js';
import Player from '../entities/Player.js';

export default class WarpZone {
  constructor(owner) {
    this.owner = owner;
    this.goalCooldown = false; // impede pontos seguidos
  }
  
  execute() {
    this.warpX();
    this.warpY();
  }
  
  warpX() {
    if (this.owner.px < 0) {
      this.owner.vx = 5
    } else if (this.owner.px + this.owner.w > gv.stageWidth) {
      this.owner.vx = -5
    }
  }
  
  warpY() {
    if (this.goalCooldown) return; // impede reentradas durante reset
    
    if (this.owner.py < 0) {
      console.log("p2++")
      //this.addPonto(1)
      this.resetBall(5);
    } else if (this.owner.py + this.owner.h > gv.stageHeight) {
      console.log("p1++")
      //this.addPonto(0)
      this.resetBall(-5);
    }
  }
  
  resetBall(direction) {
    const time = Math.round(Math.random() * 5) * 1000;
    
    this.goalCooldown = true; // bloqueia novos pontos
    this.owner.py = gv.stageHeight / 2 - this.owner.h / 2;
    this.owner.px = gv.stageWidth / 2;
    this.owner.vy = 0;
    
    setTimeout(() => {
      this.owner.vy = direction;
      this.goalCooldown = false;
      // libera após reinício
    }, time);
  }
  
  addPonto(playerId) {
    if (Player.group[playerId]) {
      Player.group[playerId].addPonto(1);
      console.log(
      {
        goal: "player" + playerId,
        pontos: Player.group[playerId].pontos
      });
    }
  }
}