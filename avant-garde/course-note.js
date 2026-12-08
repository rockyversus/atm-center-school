(() => {
  const section = document.querySelector('.approval-note');
  const letter = section.querySelector('[data-course-note]');
  const button = section.querySelector('[data-copy-note]');
  const status = section.querySelector('[data-copy-status]');
  button.parentElement.hidden = false;

  button.addEventListener('click', async () => {
    const text = Array.from(letter.querySelectorAll('p'), p => p.textContent.trim()).join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Текст письма скопирован.';
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(letter);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = 'Скопируйте письмо через меню браузера или сочетанием клавиш.';
    }
  });
})();
