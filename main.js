import { default as gv } from './GlobalVars.js';
import Ball from './entities/Ball.js';
import Player from './entities/Player.js';

import Dividion from './entities/Division.js';

let lastTime = performance.now();
let frames = 0;
let framesOld = 0;

const cnv = document.querySelector("#cnv");
const ctx = cnv.getContext("2d");
let px = 0;
let py = 0;

const consoleVisibleBtn = document.querySelector("#consoleVisible");

const colors = {
  BLACK: "#000000",
  WHITE: "#ffffff",
  
  RED: "#ff6961",
  GREEN: "#77dd77",
  BLUE: "#779ecb",
  YELLOW: "#fdfd96",
  PINK: "#ffb7ce",
  
  REDLIGHT: "#ffb3ba",
  GREENLIGHT: "#baffc9",
  BLUELIGHT: "#bae1ff",
  YELLOWLIGHT: "#ffffba",
  PINKLIGHT: "#ffb3ff",
};

//Ball.group.push(new Ball(colors.RED, 0, 16, 32, 32, 5, 5));

Ball.group.push(new Ball(colors.RED, 0, 16, 32, 32, 5, 5));

Player.group.push(new Player(colors.BLUE, cnv.width / 2 - 32, 64, 96, 32, 0, 0));

Player.group.push(new Player(colors.GREEN, cnv.width / 2 - 32, cnv.height - 64, 96, 32, 0, 0));

Dividion.group.push(new Dividion(
  colors.WHITE,
  0,
  ((cnv.height / 2) - (2 / 2)),
  cnv.width,
  4,
  0,
  0));

function loop(now) {
  ctx.clearRect(0, 0, cnv.width, cnv.height);
  
  drawText("P1: " + Player.group[0].pontos, 10, 10)
  drawText("P2: " + Player.group[1].pontos, 10, 420)
  
  Ball.group.forEach((ball) => {
    ball.update();
    ball.draw(ctx);
  })
  
  Player.group.forEach((player) => {
    player.update();
    player.draw(ctx);
  })
  
  Dividion.group.forEach((dividion) => {
    dividion.update();
    dividion.draw(ctx);
  })
  
  frames++;
  if (now - lastTime >= 1000) {
    framesOld = frames;
    frames = 0;
    lastTime = now;
  }
  
  drawText(`FPS: ${framesOld}`, 320, 8)
  window.requestAnimationFrame(loop)
}
loop();

cnv.addEventListener("touchmove", (evt) => {
  const rect = evt.target.getBoundingClientRect();
  
  const touches = evt.touches;
  
  for (let touch of evt.touches) {
    
    if (touch.clientY - rect.y < gv.cnv.height / 2) {
      gv.touchs1.px = touch.clientX - rect.x;
      gv.touchs1.py = touch.clientY - rect.y;
      Player.group[0].px = gv.touchs1.px - Player.group[0].w / 2;
      //Player.group[0].py = gv.touchs1.py;
    } else {
      gv.touchs2.px = touch.clientX - rect.x;
      gv.touchs2.py = touch.clientY - rect.y;
      Player.group[1].px = gv.touchs2.px - Player.group[1].w / 2;
      //Player.group[1].py = gv.touchs2.py;
    }
    /*
    for (let touch of touches) {
      consoleLog(`
    clientX:${touch.clientX - rect.x} 
    clientY:${touch.clientY - rect.y}
    `);
    }*/
  }
}, true);

/*
consoleVisibleBtn.addEventListener("click", (evt) => {
  gv.console.classList.contains("invisible") ? evt.target.innerHTML = "ON" : evt.target.innerHTML = "OFF";
  gv.console.classList.toggle("invisible");
  //console.log(gv.console)
  
})*/

function consoleLog(text = "") {
  gv.console.innerHTML += text;
  gv.console.scrollTop = gv.console.scrollHeight;
}

function drawText(text = "", px = 0, py = 0) {
  gv.ctx.textBaseline = 'top';
  gv.ctx.font = '24px Arial';
  gv.ctx.strokeStyle = "#ff0000";
  gv.ctx.fillSyle = "#ff0000";
  gv.ctx.strokeText(text, px, py);
  gv.ctx.fillText(text, px, py);
  ctx.lineWidth = 1;
}