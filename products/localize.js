/* The default homepage can switch language without navigating to /{lang}/.
   Static localized routes and pre-rendered links work without JavaScript. */
document.addEventListener('DOMContentLoaded', () => {
  const language = document.documentElement.lang;
  for (const link of document.querySelectorAll('[data-product-link]')) {
    if (!link.querySelector('span').hasAttribute('data-' + language)) continue;
    const url = new URL(link.href);
    url.pathname = url.pathname.replace(/\/en\/(fleet|garage)\/$/, '/' + language + '/$1/');
    link.href = url.href;
  }
  const picker = document.querySelector('details.locale');
  if (!picker) return;
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      picker.querySelector('summary').focus();
    }
  });
  document.addEventListener('click', event => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  picker.addEventListener('focusout', event => {
    if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false;
  });
});
