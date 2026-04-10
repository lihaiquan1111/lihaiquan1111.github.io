const tabButtons = document.querySelectorAll('.tab-btn');
const pages = document.querySelectorAll('.page');

function switchPage(targetId) {
  pages.forEach((page) => {
    page.classList.toggle('active', page.id === targetId);
  });

  tabButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === targetId);
  });
}

tabButtons.forEach((button) => {
  button.addEventListener('click', () => switchPage(button.dataset.target));
});
