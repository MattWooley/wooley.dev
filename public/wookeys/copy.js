(() => {
  const button = document.getElementById('copy-setup');
  const commands = document.getElementById('commands');
  if (!button || !commands || !navigator.clipboard) return;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(commands.textContent);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Select the commands to copy';
    }
    setTimeout(() => { button.textContent = 'Copy commands'; }, 3000);
  });
})();
