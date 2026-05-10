const searchBox = document.getElementById('searchBox');
const themeBtn = document.getElementById('themeBtn');
const printBtn = document.getElementById('printBtn');

function applyTheme(mode) {
  document.body.classList.toggle('night', mode === 'night');
  localStorage.setItem('guideTheme', mode);
  themeBtn.textContent = mode === 'night' ? 'لايت' : 'دارك';
}

applyTheme(localStorage.getItem('guideTheme') || 'day');

themeBtn.addEventListener('click', () => {
  applyTheme(document.body.classList.contains('night') ? 'day' : 'night');
});

printBtn.addEventListener('click', () => window.print());

searchBox.addEventListener('input', () => {
  const value = searchBox.value.trim().toLowerCase();
  document.querySelectorAll('.pagecard').forEach(card => {
    card.classList.toggle('hide', value && !card.dataset.search.includes(value));
  });
});

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const code = btn.parentElement.querySelector('code').innerText;
  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = 'Copied';
    setTimeout(() => btn.textContent = 'Copy', 900);
  });
});
