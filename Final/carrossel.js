let indexAtual = 0;

function mudarSlide(direcao) {
  const slides = document.querySelectorAll('.slide');
  const totalSlides = slides.length;
  const container = document.querySelector('.carrossel-container');

  // Atualiza o índice do slide atual
  indexAtual += direcao;

  // Se passar do último, volta pro primeiro
  if (indexAtual >= totalSlides) {
    indexAtual = 0;
  }
  // Se for antes do primeiro, vai pro último
  if (indexAtual < 0) {
    indexAtual = totalSlides - 1;
  }

  // Move o container horizontalmente baseado no índice
  container.style.transform = `translateX(${-indexAtual * 100}%)`;
}