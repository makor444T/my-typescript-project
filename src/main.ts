import { initScroll } from './modules/header/header.js';
import { initModal } from './modules/modal/modal.js';
import { initFetch } from './modules/api/api.js';

// Ініціалізація всіх модулів
document.addEventListener('DOMContentLoaded', (): void => {
    initScroll();
    initModal();
    initFetch();
    console.log('Modules loaded successfully');
});