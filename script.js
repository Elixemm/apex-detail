document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const successMsg = document.getElementById('successMsg');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Предотвращаем перезагрузку страницы

        // Показываем сообщение и скрываем форму
        form.style.display = 'none';
        successMsg.style.display = 'block';
    });
});