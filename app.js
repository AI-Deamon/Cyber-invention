// Repeater panel: show the response for the chosen request.
const tabs = document.querySelectorAll('[data-tab]');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.setAttribute('aria-pressed', t === tab));
  document.querySelectorAll('[data-panel]').forEach(p =>
    p.classList.toggle('on', p.dataset.panel === tab.dataset.tab));
}));

const copy = document.getElementById('copy');
const copied = document.getElementById('copied');
copy.addEventListener('click', async () => {
  const email = document.getElementById('email');
  try {
    await navigator.clipboard.writeText(email.textContent);
    copied.textContent = 'Email copied';
  } catch {
    getSelection().selectAllChildren(email);
    copied.textContent = 'Press Ctrl+C to copy';
  }
});
