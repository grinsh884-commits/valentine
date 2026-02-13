// Функция для создания летающего сердечка
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    
    // Разные вариации сердечек
    const hearts = ['❤️', '💖', '💝', '💕', '💗', '💓', '💘', '💞'];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    
    // Случайное положение и размер
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 40 + 15) + 'px';
    
    // Разная скорость и вращение
    const duration = Math.random() * 3 + 3; // 3-6 секунд
    heart.style.animationDuration = duration + 's';
    
    heart.style.opacity = Math.random() * 0.7 + 0.3;
    document.body.appendChild(heart);
    
    // Удаляем через время
    setTimeout(() => {
        if (heart.parentNode) {
            heart.remove();
        }
    }, duration * 1000);
}

// Функция для создания искорок
function createSparkle() {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + 'vw';
    sparkle.style.top = Math.random() * 100 + 'vh';
    sparkle.style.animationDelay = Math.random() * 3 + 's';
    sparkle.style.background = ['#ffd700', '#ff69b4', '#ff1493'][Math.floor(Math.random() * 3)];
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.remove();
        }
    }, 5000);
}

// Функция для запуска фейерверка
function startFireworks() {
    // Если уже идет фейерверк, не запускаем новый
    if (fireworksInterval) {
        return;
    }
    
    // Анимация кнопки
    button.classList.add('fireworks-active');
    button.textContent = '❤️ Фейерверк запущен! ❤️';
    
    // Создаем много сердечек в течение 4-7 секунд
    const duration = Math.random() * 3000 + 4000; // 4-7 секунд
    
    // Функция для создания волны сердечек
    function createWave() {
        // МНОГО сердечек во время фейерверка: 15-30 за раз
        const count = Math.floor(Math.random() * 15) + 15;
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                createFloatingHeart();
            }, i * 30);
        }
    }
    
    // Запускаем волны каждые 200 мс
    fireworksInterval = setInterval(() => {
        createWave();
        
        // Добавляем искорки для эффекта
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createSparkle();
            }, Math.random() * 200);
        }
    }, 200);
    
    // Останавливаем фейерверк через random время
    fireworksTimeout = setTimeout(() => {
        clearInterval(fireworksInterval);
        fireworksInterval = null;
        button.classList.remove('fireworks-active');
        button.textContent = 'Запустить фейерверк сердечек ✨';
        
        // Финальный аккорд - 50 сердечек
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                createFloatingHeart();
            }, i * 20);
        }
    }, duration);
}

// Запускаем фоновые анимации
let fireworksInterval = null;
let fireworksTimeout = null;
const button = document.querySelector('.button');

// Фоновые анимации (работают постоянно)
setInterval(createSparkle, 600);  // Искорки раз в 0.6 секунды
setInterval(createFloatingHeart, 1500);  // Фоновые сердечки раз в 1.5 секунды

// Создаем начальные сердечки при загрузке - всего 5 штук
for (let i = 0; i < 5; i++) {
    setTimeout(() => {
        createFloatingHeart();
    }, i * 400);
}