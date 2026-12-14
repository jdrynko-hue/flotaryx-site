const demoImage = document.getElementById('report-image');
const demoOpen = document.getElementById('report-open');
const options = [...document.querySelectorAll('[data-report]')];
const altText = {
  overview: 'Podgląd gotowości floty na danych demo',
  costs: 'Podgląd wydatków i szacowanego kosztu przestoju na danych demo',
  efficiency: 'Podgląd kosztu na zweryfikowany kilometr na danych demo',
  deadlines: 'Podgląd terminów serwisowych na danych demo',
};
for (const button of options) {
  button.addEventListener('click', () => {
    const selected = button.dataset.report;
    for (const option of options) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    demoImage.src = '/proto/fleet-' + selected + '.webp';
    demoImage.alt = altText[selected];
    demoOpen.href = '/fleet.html?view=' + selected;
  });
}
