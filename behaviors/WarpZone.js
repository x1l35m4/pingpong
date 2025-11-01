import { default as gv } from '../GlobalVars.js';
import Player from '../entities/Player.js';

export default class WarpZone {
  constructor(owner) {
    this.owner = owner;
    this.goalCooldown = false;
    this.goalTimeout = null;
  }

  execute() {
    this.warpX();
    this.warpY();
  }

  warpX() {
    while (this.owner.px < 0) {
      this.owner.px++;
      this.owner.vx = 5
    }

    while (this.owner.px + this.owner.w > gv.stageWidth) {
      this.owner.px--;
      this.owner.vx = -5
    }
  }

  warpY() {
    if (this.owner.py < 0) {
      this.addPonto(1)
      this.resetBall(5);
    } else if (this.owner.py + this.owner.h > gv.stageHeight) {
      this.addPonto(0)
      this.resetBall(-5);
    }

    while (this.owner.py < 0) {
      this.owner.py++;
    }

    while (this.owner.py + this.owner.h > gv.stageHeight) {
      this.owner.py--;
    }
  }

  resetBall(direction) {
    const time = Math.round(Math.random() * 5) * 1000;

    if (this.goalTimeout){
      clearTimeout(this.goalTimeout);
      this.goalTimeout = null;
    } 

    this.goalCooldown = true;

    this.owner.py = gv.stageHeight / 2 - this.owner.h / 2;
    this.owner.px = gv.stageWidth / 2;
    this.owner.vy = 0;

    this.goalTime = setTimeout(() => {
      this.owner.vy = direction;
      this.goalCooldown = false;
    }, time);

  }

  addPonto(playerId) {
     if (this.goalCooldown) return;
    if (Player.group[playerId] && this.goalCooldown === false) {
      this.goalCooldown = true;
      Player.group[playerId].addPonto(1);
      console.log(
        {
          goal: "player" + playerId,
          pontos: Player.group[playerId].pontos
        });
    }
  }
}