
// MENU HAMBURGUER AVANÇADO
const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        menu.classList.toggle('active');
        this.classList.toggle('active');
        // Muda o texto do botão entre ☰ e ✕
        this.textContent = menu.classList.contains('active') ? '✕' : '☰';
    });
}