// 1. Находим главный контейнер из HTML
const app = document.querySelector('#app');

// 2. Сами создаем форму, поле ввода и кнопку как переменные
const form = document.createElement('form');

const input = document.createElement('input');
input.type = 'text';
input.name = 'name';
input.placeholder = 'Введите имя';
input.required = true;

const button = document.createElement('button');
button.type = 'submit';
button.textContent = 'Отправить';

// 3. Складываем инпут и кнопку внутрь формы, а форму — в #app
form.append(input, button);
app?.append(form);

// 4. Вешаем обработчик напрямую на нашу переменную form (даже querySelector для формы не нужен!)
form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name');

    const response = await fetch('https://typicode.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
    });

    if (response.ok) {
        const resultDiv = document.createElement('div');
        resultDiv.textContent = `Пользователь ${name} сохранен!`;
        form.after(resultDiv);

        form.reset();
    }
});
