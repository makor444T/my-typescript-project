"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const modal = document.getElementById('my-modal');
const openModalBtn = document.getElementById('modal-btn');
const closeModalSpan = document.getElementById('close-modal');
const loadDataBtn = document.getElementById('load-data-btn');
const dataContainer = document.getElementById('data-container');
const header = document.getElementById('main-header');
openModalBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
});
closeModalSpan.addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.style.display = 'none';
});
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.add('hidden');
        modal.style.display = 'none';
    }
});
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    }
    else {
        header.classList.remove('scrolled');
    }
});
function fetchPosts() {
    return __awaiter(this, void 0, void 0, function* () {
        const url = 'https://jsonplaceholder.typicode.com/posts?_limit=5';
        try {
            dataContainer.innerHTML = '<p>Завантаження даних...</p>';
            const response = yield fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            const data = yield response.json();
            renderPosts(data);
        }
        catch (error) {
            console.error('Помилка при завантаженні:', error);
            dataContainer.innerHTML = '<p style="color:red">Не вдалося завантажити дані.</p>';
        }
    });
}
function renderPosts(posts) {
    dataContainer.innerHTML = '';
    posts.forEach((post) => {
        const postElement = document.createElement('div');
        postElement.classList.add('card');
        postElement.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <small>ID: ${post.id}</small>
        `;
        dataContainer.appendChild(postElement);
    });
}
loadDataBtn.addEventListener('click', fetchPosts);
