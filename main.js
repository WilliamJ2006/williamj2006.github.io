import { postForm } from './fetch-helpers.js';

const form = document.querySelector('form');
const submitButton = document.querySelector('.submit-button');
const submitLabel = submitButton.textContent;

form.addEventListener('input', () => {
  submitButton.textContent = submitLabel;
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const formValues = {
    name: formData.get(`name`),
    email: formData.get(`email`),
    inquiry: formData.get('inquiry'),
  };
  submitButton.disabled = true;
  const data = await postForm(formValues);
  submitButton.disabled = false;
  if (data.error) {
    submitButton.textContent = 'Failed to submit.';
    return;
  }
  submitButton.textContent = 'Thank You for Submitting!';
  form.reset();
});
