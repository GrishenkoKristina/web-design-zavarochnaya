
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            telegram: document.getElementById('telegram').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        
        console.log('Форма отправлена:', formData);
        alert('Спасибо за сообщение! Мы свяжемся с вами скоро.');
        
        form.reset();
    });
});