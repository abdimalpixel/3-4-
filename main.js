
const nameInput = document.getElementById('nameInput');
const priceInput = document.getElementById('priceInput');
const addButton = document.getElementById('addButton');
const clearButton = document.getElementById('clearButton');
const cartList = document.getElementById('cartList');
const countText = document.getElementById('countText');
const totalText = document.getElementById('totalText');
const messageText = document.getElementById('messageText');
const prices = [];

function updateCartSummary() {
    let total = 0;

    for (let i = 0; i < prices.length; i++) {
        total += prices[i];
    }

    countText.textContent = `Количество товаров: ${prices.length}`;
    totalText.textContent = `Общая стоимость: ${total.toFixed(2)} сом`;
    messageText.textContent = '';
    messageText.classList.remove('success', 'error');

    if (total >= 5000) {
        const discountedTotal = total * 0.9;
        messageText.textContent = `Скидка 10% применена. К оплате: ${discountedTotal.toFixed(2)} сом`;
        messageText.classList.add('success');
    }
}

addButton.onclick = () => {
    const name = nameInput.value.trim();
    const priceValue = priceInput.value.trim();
    const price = Number(priceValue);

    if (name === '' || priceValue === '' || isNaN(price) || price <= 0) {
        messageText.textContent = 'Введите корректные данные';
        messageText.classList.remove('success');
        messageText.classList.add('error');
        return;
    }

    prices.push(price);

    const item = document.createElement('li');
    item.textContent = `${name} — ${price.toFixed(2)} сом`;
    cartList.append(item);

    nameInput.value = '';
    priceInput.value = '';
    updateCartSummary();
    nameInput.focus();
};

clearButton.onclick = () => {
    prices.length = 0;
    cartList.innerHTML = '';
    nameInput.value = '';
    priceInput.value = '';
    countText.textContent = 'Количество товаров: 0';
    totalText.textContent = 'Общая стоимость: 0.00 сом';
    messageText.textContent = '';
    messageText.classList.remove('success', 'error');
};

