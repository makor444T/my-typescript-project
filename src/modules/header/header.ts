export function initScroll(): void {
    const header = document.getElementById('main-header') as HTMLElement;

    if (!header) return;

    window.addEventListener('scroll', (): void => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
            header.style.background = '#2980b9';
        } else {
            header.classList.remove('scrolled');
            header.style.background = '#333';
        }
    });
}