const botao = document.getElementById('comecar');
const susto = document.getElementById('susto');
const grito = document.getElementById('grito');

botao.addEventListener('click', () => {
  // Susto imediato ao clicar em jogar
  susto.classList.remove('escondido');
  grito.currentTime = 0;
  grito.play();
});