// JS para o funcionamento do carrossel.
let indexAtual = 0;

function mudarSlide(direcao) {
  const slides = document.querySelectorAll('.slide');
  const totalSlides = slides.length;
  const container = document.querySelector('.carrossel-container');

  // Atualiza o índice do slide atual
  indexAtual += direcao;

  // Retorno ao pirmeiro slide caso o usuário chege no último
  if (indexAtual >= totalSlides) {
    indexAtual = 0;
  }
  // Avanço ao último slide caso o usuário volte um índice no primeiro slide
  if (indexAtual < 0) {
    indexAtual = totalSlides - 1;
  }

  // Move o container horizontalmente multiplos de 100%
  container.style.transform = `translateX(${-indexAtual * 100}%)`;
}
