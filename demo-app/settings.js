// The three profile sections. Each one has a list, an add button and a form.
requireSignIn();

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="add"]');
  if (!button) return;
  const form = document.querySelector(`.entry-form[data-section="${button.dataset.section}"]`);
  form.hidden = false;
  form.querySelector('input').focus();
});

document.addEventListener('submit', (event) => {
  const form = event.target.closest('.entry-form');
  if (!form) return;
  event.preventDefault();

  const inputs = Array.from(form.querySelectorAll('input'));
  const values = inputs.map((input) => input.value.trim());
  const error = form.querySelector('.error');

  // TC-018 to TC-020: an entry with empty fields is not saved.
  if (values.some((value) => value === '')) {
    error.textContent = 'Fill in every field before adding this entry.';
    error.hidden = false;
    return;
  }

  error.hidden = true;
  const list = document.querySelector(`[data-testid="${form.dataset.section}-list"]`);
  const item = document.createElement('li');
  item.textContent = values[0];
  list.appendChild(item);
  inputs.forEach((input) => (input.value = ''));
});
