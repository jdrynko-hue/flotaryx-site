const demoImage = document.getElementById('report-image');
const demoOpen = document.getElementById('report-open');
const options = [...document.querySelectorAll('[data-report]')];
let demoCurrency = '';

function showReport(button) {
  const selected = button.dataset.report;
  const lang = document.documentElement.lang || 'en';
  const us = lang === 'en' && demoCurrency === 'usd';
  const variant = us && ['costs', 'efficiency'].includes(selected) ? 'en-us' : lang;
  const region = lang === 'en' && ['usd', 'gbp'].includes(demoCurrency)
    ? '&currency=' + demoCurrency : '';
  demoImage.src = '/proto/fleet-' + selected + '-' + variant + '.webp';
  demoImage.alt = button.getAttribute('data-alt-' + lang) || button.getAttribute('data-alt-en');
  demoOpen.href = '/fleet.html?view=' + selected + '&lang=' + lang + region;
}

// Use the same region as the price selector, including on the initial page load.
document.addEventListener('flotaryx:currency', ({ detail }) => {
  demoCurrency = detail;
  for (const image of document.querySelectorAll('img[data-us-src]')) {
    image.src = demoCurrency === 'usd' ? image.dataset.usSrc : image.dataset.srcEn;
  }
  const active = options.find(option => option.getAttribute('aria-pressed') === 'true');
  if (active) showReport(active);
});

for (const button of options) {
  button.addEventListener('click', () => {
    for (const option of options) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    showReport(button);
  });
}
