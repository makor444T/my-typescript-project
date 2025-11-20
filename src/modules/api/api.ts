import { Post } from '../../types/index.js';

export function initFetch(): void {
    const loadBtn = document.getElementById('load-data-btn') as HTMLButtonElement;
    const container = document.getElementById('data-container') as HTMLElement;

    if (!loadBtn || !container) return;

    loadBtn.addEventListener('click', async (): Promise<void> => {
        try {
            container.innerHTML = '<p>Завантаження...</p>';
            
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
            
            if (!response.ok) throw new Error('Помилка мережі');
            
            const data: Post[] = await response.json();
            renderPosts(data, container);

        } catch (error) {
            console.error(error);
            container.innerHTML = '<p style="color:red">Помилка отримання даних</p>';
        }
    });
}

// Приватна функція модуля
function renderPosts(posts: Post[], container: HTMLElement): void {
    container.innerHTML = '';
    
    posts.forEach((post: Post) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <small>ID: ${post.id}</small>
        `;
        container.appendChild(card);
    });
}