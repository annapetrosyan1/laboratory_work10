document.getElementById('pizzaOrderForm').addEventListener('submit', function(event) {
    alert("Форма отправлена!");
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('mail').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const deliveryTime = document.getElementById('deliveryTime').value;
    const pizza = document.getElementById('pizza').value;

    // Проверка на пустые поля
    if (!name || !email || !phone || !address || !deliveryTime || !pizza) {
        alert("Пожалуйста, заполните все поля");
        return;
    }

    const phonePattern = /^[+]?[ds-()]+$/;
    if (!phonePattern.test(phone)) {
        alert("Пожалуйста, введите корректный номер телефона");
        return;
    }

    const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+.[a-z]{2,}$/i;
    if (!emailPattern.test(email)) {
        alert("Пожалуйста, введите корректный email");
        return;
    }

    const message = `Ваш заказ:\nИмя: ${name}\nEmail: ${email}\nТелефон: ${phone}\nАдрес: ${address}\nВремя доставки: ${deliveryTime}\nПицца: ${pizza}`;

    alert("Форма успешно отправлена!");
    alert(message);
});