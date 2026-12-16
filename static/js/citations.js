{
  const dialog = document.querySelector('.lab-citation');
  const citation = dialog.querySelector('pre');
  const status = dialog.querySelector('[role="status"]');

  document.querySelector('.lab-archive').addEventListener('click', (event) => {
    const button = event.target.closest('[data-citation]');
    if (!button) return;
    citation.textContent = button.dataset.citation;
    status.textContent = '';
    dialog.showModal();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.querySelector('[data-citation-copy]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      status.textContent = 'BibTeX copied.';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(citation);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'BibTeX selected. Use your device’s copy command.';
    }
  });
}
