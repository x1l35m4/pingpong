export default class Collision {
  constructor(owner) {
    this.owner = owner;
  }
  
  execute() {
    
  }
  
  testCollisionWithGroup(group) {
    group.forEach((obj) => {
      if (obj != this.owner) {
        this.testCollisionWithObj(obj)
      }
    })
  }
  
  testCollisionWithObj(obj) {
    const dx = (this.owner.px + this.owner.w / 2) - (obj.px + obj.w / 2);
    const dy = (this.owner.py + this.owner.h / 2) - (obj.py + obj.h / 2);
    const width = (this.owner.w + obj.w) / 2;
    const height = (this.owner.h + obj.h) / 2;
    
    const crossWidth = width * dy;
    const crossHeight = height * dx;
    
    if (Math.abs(dx) <= width && Math.abs(dy) <= height) {
      if (crossWidth > crossHeight) {
        if (crossWidth > -crossHeight) {
          // Colisão no topo
          this.owner.vy = 5
        } else {
          // Colisão na direita
          this.owner.vx = -5
        }
      } else {
        if (crossWidth > -crossHeight) {
          // Colisão na esquerda
          this.owner.vx = 5
        } else {
          // Colisão embaixo
          this.owner.vy = -5
        }
      }
    }
  }
}
