var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export function initFetch() {
    const loadBtn = document.getElementById('load-data-btn');
    const container = document.getElementById('data-container');
    if (!loadBtn || !container)
        return;
    loadBtn.addEventListener('click', () => __awaiter(this, void 0, void 0, function* () {
        try {
            container.innerHTML = '<p>Завантаження...</p>';
            const response = yield fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
            if (!response.ok)
                throw new Error('Помилка мережі');
            const data = yield response.json();
            renderPosts(data, container);
        }
        catch (error) {
            console.error(error);
            container.innerHTML = '<p style="color:red">Помилка отримання даних</p>';
        }
    }));
}
// Приватна функція модуля
function renderPosts(posts, container) {
    container.innerHTML = '';
    posts.forEach((post) => {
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
