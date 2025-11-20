export function initModal(): void {
    const openBtn = document.getElementById('modal-btn') as HTMLButtonElement;
    const closeBtn = document.getElementById('close-modal') as HTMLElement;
    const modal = document.getElementById('my-modal') as HTMLElement;

    if (!openBtn || !closeBtn || !modal) return;

    // Відкриття
    openBtn.addEventListener('click', (): void => {
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
    });

    // Закриття
    closeBtn.addEventListener('click', (): void => {
        modal.classList.add('hidden');
        modal.style.display = 'none';
    });

    // Закриття по кліку на фон
    window.addEventListener('click', (event: MouseEvent): void => {
        if (event.target === modal) {
            modal.classList.add('hidden');
            modal.style.display = 'none';
        }
    });
}