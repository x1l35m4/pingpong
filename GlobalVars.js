const GlobalVars = {
    dt: 1,
    dtDefault: 1,
    pontos: document.querySelector('#pontos'),
    cnv: document.querySelector('#cnv'),
    ctx: null, // Inicialmente nulo, será atribuído depois
    stageWidth: 0,
    stageHeight: 0,
    touchs1:{px:0, py:0},
    touchs2:{px:0, py:0},
   /* console: document.querySelector("#console"),*/
}

// Inicializa as propriedades dependentes do DOM
if (GlobalVars.cnv) {
  GlobalVars.ctx = GlobalVars.cnv.getContext('2d');
  GlobalVars.stageWidth = GlobalVars.cnv.width;
  GlobalVars.stageHeight = GlobalVars.cnv.height;
}

export default GlobalVars;