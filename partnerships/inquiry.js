// Use the same template in a mail app or in webmail. No information is submitted here.
const draft = document.querySelector('#draft');
const copy = document.querySelector('#copy');
const message = document.querySelector('#status');
const template = document.querySelector('#template');
const inquiry = new URL(draft.href);
if (new URLSearchParams(location.search).get('from') === 'instagram') {
  // Keep the source visible to the sender. Never include arbitrary URL values in a mail link.
  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.href = link.href.replace('inquiry', 'inquiry%20via%20Instagram');
  });
}
copy.hidden = false;
copy.addEventListener('click', async () => {
  const body = inquiry.searchParams.get('body');
  try {
    await navigator.clipboard.writeText(body);
    template.hidden = true;
    message.textContent = 'Template copied. Paste it into an email to ericzhongmmm@gmail.com.';
  } catch {
    template.value = body;
    template.hidden = false;
    template.focus();
    template.select();
    message.textContent = 'Copy the selected text and email it to ericzhongmmm@gmail.com.';
  }
});
