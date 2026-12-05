const dictionary = document.querySelector('#dictionary');
const controls = dictionary.querySelector('.dictionary-controls');
const search = dictionary.querySelector('#dictionary-search');
const filters = [...dictionary.querySelectorAll('button[data-category]')];
const entries = [...dictionary.querySelectorAll('[data-entry]')];
const status = dictionary.querySelector('#dictionary-status');
let category = 'すべて';

function normalize(text) {
  return text.normalize('NFKC').toLocaleLowerCase('ja');
}

function filterEntries() {
  const words = normalize(search.value).trim().split(/\s+/u);
  let visible = 0;

  for (const entry of entries) {
    const matchesCategory = category === 'すべて' || entry.dataset.entry === category;
    const text = normalize(entry.textContent);
    entry.hidden = !matchesCategory || !words.every(word => text.includes(word));
    if (!entry.hidden) visible += 1;
  }

  status.textContent = visible ? `${visible}件` : '該当する用語がありません。';
}

for (const button of filters) {
  button.addEventListener('click', () => {
    category = button.dataset.category;
    for (const filter of filters) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }
    filterEntries();
  });
}

search.addEventListener('input', filterEntries);
controls.hidden = false;
filterEntries();
