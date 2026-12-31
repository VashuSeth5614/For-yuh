
function showSurprise() {
  document.querySelector('.hero').style.display = 'none';

  const surprise = document.getElementById('surprise');
  surprise.classList.remove('hidden');

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}
