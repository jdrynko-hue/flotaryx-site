'use strict';

const search = document.querySelector('#help-search');
const query = document.querySelector('#help-query');
const status = document.querySelector('#help-search-status');
const cards = [...document.querySelectorAll('[data-topic]')];

function normalize(value) {
  return value.toLocaleLowerCase(document.documentElement.lang)
    .normalize('NFKD').replace(/\p{M}/gu, '').replaceAll('ł', 'l');
}

async function enableSearch() {
  search.hidden = false;
  query.disabled = true;
  try {
    const response = await fetch(search.dataset.index, {credentials: 'same-origin'});
    if (!response.ok) throw new Error(`Help index HTTP ${response.status}`);
    const entries = await response.json();
    const index = new Map(entries.map(({id, title, summary, body}) => [id, normalize(`${title} ${summary} ${body}`)]));

    function filter() {
      const words = normalize(query.value).trim().split(/\s+/).filter(Boolean);
      let visible = 0;
      for (const card of cards) {
        const article = index.get(card.dataset.topic) || '';
        card.hidden = !words.every((word) => article.includes(word));
        if (!card.hidden) visible++;
      }
      status.textContent = visible === 0 ? search.dataset.empty : '';
    }

    query.disabled = false;
    query.addEventListener('input', filter);
    query.addEventListener('search', filter);
    filter();
  } catch {
    status.textContent = search.dataset.error;
  }
}

enableSearch();
