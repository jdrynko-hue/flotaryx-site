const demoImage = document.getElementById('report-image');
const demoOpen = document.getElementById('report-open');
const options = [...document.querySelectorAll('[data-report]')];
const language = () => document.documentElement.lang || 'en';
for (const button of options) {
  button.addEventListener('click', () => {
    const selected = button.dataset.report;
    const lang = language();
    for (const option of options) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    demoImage.src = '/proto/fleet-' + selected + '-' + lang + '.webp';
    demoImage.alt = button.getAttribute('data-alt-' + lang) || button.getAttribute('data-alt-en');
    demoOpen.href = '/fleet.html?view=' + selected + '&lang=' + lang;
  });
}
