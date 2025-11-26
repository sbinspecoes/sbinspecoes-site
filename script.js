function toggleMenu() {
  const menu = document.querySelector('.menu');
  if (menu) {
    menu.classList.toggle('open');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const spanAno = document.getElementById('ano');
  if (spanAno) {
    spanAno.textContent = new Date().getFullYear();
  }
});
