export function initScroll() {
    const header = document.getElementById('main-header');
    if (!header)
        return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
            header.style.background = '#2980b9';
        }
        else {
            header.classList.remove('scrolled');
            header.style.background = '#333';
        }
    });
}
