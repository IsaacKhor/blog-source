const search = document.querySelector('.search');
const button = search.querySelector('button');
const input = search.querySelector('input');
const results = search.querySelector('#results');
const matches = Array.from(results.querySelectorAll('a'), link => ({
  link,
  text: `${link.textContent} ${link.dataset.keywords}`.toLowerCase()
}));

function filter() {
  const query = input.value.trim().toLowerCase();
  results.hidden = !query;
  if (!query) return;
  const terms = query.split(/\s+/);
  let count = 0;
  for (const {link, text} of matches) {
    link.hidden = !terms.every(term => text.includes(term));
    if (!link.hidden) count++;
  }
  results.querySelector('p').hidden = count !== 0;
}

function closeSearch() {
  search.classList.remove('open');
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'Open search');
  results.hidden = true;
}

const mobile = matchMedia('(max-width: 1023px)');
function syncButton() {
  closeSearch();
  button.tabIndex = mobile.matches ? 0 : -1;
  button.setAttribute('aria-hidden', String(!mobile.matches));
}
syncButton();
mobile.addEventListener('change', syncButton);
button.addEventListener('click', () => {
  if (!mobile.matches) {
    input.focus();
    return;
  }
  if (search.classList.contains('open')) {
    input.value = '';
    closeSearch();
    return;
  }
  search.classList.add('open');
  button.setAttribute('aria-label', 'Close search');
  button.setAttribute('aria-expanded', 'true');
  input.focus();
});
input.addEventListener('input', filter);
input.addEventListener('focus', filter);
search.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    input.value = '';
    closeSearch();
    if (mobile.matches) button.focus();
    else input.blur();
    return;
  }
  if (results.hidden) return;
  const links = [...results.querySelectorAll('a:not([hidden])')];
  const index = links.indexOf(event.target);
  if (event.key === 'Enter' && event.target === input) links[0]?.click();
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const target = links[index + (event.key === 'ArrowDown' ? 1 : -1)];
    (target || input).focus();
  }
});
results.addEventListener('click', () => {
  input.value = '';
  closeSearch();
});
search.addEventListener('focusout', event => {
  if (!search.contains(event.relatedTarget) && (!mobile.matches || event.relatedTarget)) closeSearch();
});
search.hidden = false;
