export function initModal() {
    const openBtn = document.getElementById('modal-btn');
    const closeBtn = document.getElementById('close-modal');
    const modal = document.getElementById('my-modal');
    if (!openBtn || !closeBtn || !modal)
        return;
    // Відкриття
    openBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
    });
    // Закриття
    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
        modal.style.display = 'none';
    });
    // Закриття по кліку на фон
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.add('hidden');
            modal.style.display = 'none';
        }
    });
}
