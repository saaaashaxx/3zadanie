let dark = false;

const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', function() {
    dark = !dark;

    document.body.classList.toggle('dark-theme');

    if (dark) {
        themeBtn.textContent = 'Светлая тема';
    } else {
        themeBtn.textContent = 'Тёмная тема';
    }
});



const textInput = document.getElementById('textInput');
const counter = document.getElementById('counter');

textInput.addEventListener('input', function() {
    let length = textInput.value.length;

    counter.textContent = 'Введено: ' + length + ' / 100';

    if (length > 100) {
        counter.classList.add('red');
    } else {
        counter.classList.remove('red');
    }
});



const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

addBtn.addEventListener('click', function() {
    let text = todoInput.value.trim();

    if (text === '') {
        return;
    }

    const li = document.createElement('li');
    li.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';

    deleteBtn.addEventListener('click', function() {
        li.remove();
    });

    li.append(deleteBtn);
    todoList.append(li);

    todoInput.value = '';
});



const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.card');

searchInput.addEventListener('input', function() {
    let search = searchInput.value.toLowerCase();

    cards.forEach(function(card) {
        let name = card.textContent.toLowerCase();

        if (name.includes(search)) {
            card.hidden = false;
        } else {
            card.hidden = true;
        }
    });
});



const thumbnails = document.querySelectorAll('.thumbnail');
const bigImage = document.getElementById('bigImage');

thumbnails.forEach(function(image) {
    image.addEventListener('click', function() {
        bigImage.src = image.src;

        thumbnails.forEach(function(img) {
            img.classList.remove('active');
        });

        image.classList.add('active');
    });
});


/* ЗАДАЧА 6. Форма с валидацией */

const myForm = document.getElementById('myForm');
const nameInput = document.getElementById('nameInput');
const emailInput = document.getElementById('emailInput');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const success = document.getElementById('success');

myForm.addEventListener('submit', function(event) {
    event.preventDefault();

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();

    nameError.textContent = '';
    emailError.textContent = '';
    success.textContent = '';

    let valid = true;

    if (name === '') {
        nameError.textContent = 'Введите имя';
        valid = false;
    }

    if (!email.includes('@') || !email.includes('.')) {
        emailError.textContent = 'Введите правильный Email';
        valid = false;
    }

    if (valid) {
        success.textContent = 'Успешно!';
        myForm.reset();
    }
});
