// Игровые данные
const gameData = {
    money: 100,
    energy: 100,
    xp: 0,
    level: 1,
    nextLevelXp: 100,
    currentCountry: 'china',
    skills: {
        speed: 1,
        efficiency: 1,
        stamina: 1
    },
    upgrades: [],
    achievements: [],
    completedJobs: 0,
    lastPlayed: Date.now()
};

// Данные о работах
const jobs = {
    china: [
        {
            id: 'china_electronics',
            name: 'Сборка электроники',
            description: 'Сборка smartphones и планшетов',
            baseIncome: 15,
            energyCost: 10,
            time: 5000,
            xpReward: 10
        },
        {
            id: 'china_textile',
            name: 'Текстильная фабрика',
            description: 'Пошив одежды и аксессуаров',
            baseIncome: 10,
            energyCost: 8,
            time: 4000,
            xpReward: 8
        },
        {
            id: 'china_toys',
            name: 'Производство игрушек',
            description: 'Сборка и упаковка игрушек',
            baseIncome: 8,
            energyCost: 6,
            time: 3000,
            xpReward: 6
        },
        {
            id: 'china_components',
            name: 'Производство компонентов',
            description: 'Изготовление электронных компонентов',
            baseIncome: 20,
            energyCost: 15,
            time: 7000,
            xpReward: 15,
            requiredLevel: 3
        }
    ],
    korea: [
        {
            id: 'korea_electronics',
            name: 'Производство чипов',
            description: 'Сборка полупроводников и микросхем',
            baseIncome: 25,
            energyCost: 15,
            time: 6000,
            xpReward: 15
        },
        {
            id: 'korea_car',
            name: 'Автомобильный завод',
            description: 'Сборка автомобилей',
            baseIncome: 20,
            energyCost: 12,
            time: 5000,
            xpReward: 12
        },
        {
            id: 'korea_ship',
            name: 'Судостроение',
            description: 'Работа на верфи',
            baseIncome: 30,
            energyCost: 20,
            time: 8000,
            xpReward: 20
        },
        {
            id: 'korea_robotics',
            name: 'Робототехника',
            description: 'Сборка промышленных роботов',
            baseIncome: 35,
            energyCost: 25,
            time: 10000,
            xpReward: 25,
            requiredLevel: 5
        }
    ]
};

// Данные об улучшениях
const upgrades = [
    {
        id: 'speed_1',
        name: 'Ускорение работы',
        description: '+20% к скорости работы',
        cost: 200,
        effect: { speed: 0.2 },
        country: 'both',
        icon: 'fas fa-bolt'
    },
    {
        id: 'efficiency_1',
        name: 'Повышение эффективности',
        description: '+15% к доходу',
        cost: 300,
        effect: { efficiency: 0.15 },
        country: 'both',
        icon: 'fas fa-chart-line'
    },
    {
        id: 'stamina_1',
        name: 'Улучшение выносливости',
        description: '-20% к затратам энергии',
        cost: 250,
        effect: { stamina: 0.2 },
        country: 'both',
        icon: 'fas fa-heart'
    },
    {
        id: 'china_special',
        name: 'Китайская специализация',
        description: '+30% к доходу в Китае',
        cost: 500,
        effect: { efficiency: 0.3 },
        country: 'china',
        icon: 'fas fa-dragon'
    },
    {
        id: 'korea_special',
        name: 'Корейская специализация',
        description: '+25% к скорости в Корее',
        cost: 600,
        effect: { speed: 0.25 },
        country: 'korea',
        icon: 'fas fa-compass'
    },
    {
        id: 'energy_boost',
        name: 'Повышение энергии',
        description: 'Максимум энергии +20',
        cost: 400,
        effect: { maxEnergy: 20 },
        country: 'both',
        icon: 'fas fa-battery-full'
    },
    {
        id: 'xp_boost',
        name: 'Ускорение обучения',
        description: '+25% получаемого опыта',
        cost: 450,
        effect: { xpBoost: 0.25 },
        country: 'both',
        icon: 'fas fa-graduation-cap'
    }
];

// Данные о достижениях
const achievements = [
    {
        id: 'first_money',
        name: 'Первая заработка',
        description: 'Заработайте первые 500 ¥/₩',
        condition: (game) => game.money >= 500,
        reward: 100,
        icon: 'fas fa-coins'
    },
    {
        id: 'china_expert',
        name: 'Эксперт по Китаю',
        description: 'Выполните 10 работ в Китае',
        condition: (game) => game.achievements.filter(a => a.includes('china_work')).length >= 10,
        reward: 200,
        icon: 'fas fa-dragon'
    },
    {
        id: 'korea_expert',
        name: 'Эксперт по Корее',
        description: 'Выполните 10 работ в Корее',
        condition: (game) => game.achievements.filter(a => a.includes('korea_work')).length >= 10,
        reward: 250,
        icon: 'fas fa-compass'
    },
    {
        id: 'upgrade_master',
        name: 'Мастер улучшений',
        description: 'Приобретите 5 улучшений',
        condition: (game) => game.upgrades.length >= 5,
        reward: 300,
        icon: 'fas fa-cogs'
    },
    {
        id: 'level_5',
        name: 'Опытный работник',
        description: 'Достигните 5 уровня',
        condition: (game) => game.level >= 5,
        reward: 400,
        icon: 'fas fa-star'
    },
    {
        id: 'rich_worker',
        name: 'Богатый работник',
        description: 'Накопите 2000 ¥/₩',
        condition: (game) => game.money >= 2000,
        reward: 500,
        icon: 'fas fa-money-bill-wave'
    }
];

// Случайные события
const randomEvents = [
    {
        id: 'overtime',
        name: 'Сверхурочная работа',
        description: 'Предлагают поработать сверхурочно за дополнительную плату!',
        effect: (game) => {
            const bonus = Math.floor(game.money * 0.2);
            game.money += bonus;
            showEventNotification(`Вы получили бонус за сверхурочную работу: +${bonus} ¥/₩`);
        },
        chance: 0.1
    },
    {
        id: 'energy_drink',
        name: 'Энергетический напиток',
        description: 'Коллега угостил вас энергетическим напитком!',
        effect: (game) => {
            game.energy = Math.min(100, game.energy + 20);
            showEventNotification('Энергетический напиток восстановил 20 энергии!');
        },
        chance: 0.15
    },
    {
        id: 'manager_bonus',
        name: 'Бонус от менеджера',
        description: 'Менеджер доволен вашей работой и выдает премию!',
        effect: (game) => {
            const bonus = 50 + game.level * 10;
            game.money += bonus;
            showEventNotification(`Вы получили премию от менеджера: +${bonus} ¥/₩`);
        },
        chance: 0.08
    }
];

// Инициализация игры
function initGame() {
    // Загрузка сохраненных данных, если они есть
    loadGameData();
    
    updateStats();
    loadCountryJobs('china');
    loadUpgrades();
    loadAchievements();
    updateBackground('china');
    createWorkers();
    
    // Назначение обработчиков событий
    document.querySelectorAll('.country-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const country = e.target.dataset.country;
            switchCountry(country);
        });
    });
    
    // Восстановление энергии с течением времени
    setInterval(() => {
        if (gameData.energy < 100) {
            gameData.energy = Math.min(100, gameData.energy + 1);
            updateStats();
        }
    }, 10000);
    
    // Случайные события
    setInterval(() => {
        if (Math.random() < 0.05) {
            triggerRandomEvent();
        }
    }, 60000);
    
    // Автосохранение
    setInterval(saveGameData, 30000);
}

// Загрузка сохраненных данных
function loadGameData() {
    const savedData = localStorage.getItem('factoryGameData');
    if (savedData) {
        const parsedData = JSON.parse(savedData);
        Object.assign(gameData, parsedData);
        
        // Рассчитать восстановление энергии за время отсутствия
        const now = Date.now();
        const timePassed = now - gameData.lastPlayed;
        const energyToRestore = Math.floor(timePassed / 10000); // 1 энергия каждые 10 секунд
        gameData.energy = Math.min(100, gameData.energy + energyToRestore);
        gameData.lastPlayed = now;
        
        showEventNotification(`Добро пожаловать назад! Восстановлено ${energyToRestore} энергии за время отсутствия.`);
    }
}

// Сохранение игры
function saveGameData() {
    gameData.lastPlayed = Date.now();
    localStorage.setItem('factoryGameData', JSON.stringify(gameData));
    showEventNotification('Игра сохранена!');
}

// Обновление фона
function updateBackground(country) {
    const background = document.getElementById('location-background');
    background.className = `location-background ${country}`;
}

// Создание рабочих на фоне
function createWorkers() {
    const container = document.getElementById('workers-container');
    container.innerHTML = '';
    
    for (let i = 0; i < 5; i++) {
        const worker = document.createElement('div');
        worker.className = 'worker';
        worker.style.animationDelay = `${i * 0.3}s`;
        container.appendChild(worker);
    }
}

// Переключение страны
function switchCountry(country) {
    gameData.currentCountry = country;
    
    // Обновление активной кнопки
    document.querySelectorAll('.country-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.country === country) {
            btn.classList.add('active');
        }
    });
    
    // Обновление валюты
    document.getElementById('currency').textContent = country === 'china' ? '¥' : '₩';
    
    // Загрузка работ для выбранной страны
    loadCountryJobs(country);
    loadUpgrades();
    updateBackground(country);
}

// Загрузка работ для выбранной страны
function loadCountryJobs(country) {
    const jobsContainer = document.getElementById('jobs');
    jobsContainer.innerHTML = '';
    
    jobs[country].forEach(job => {
        // Проверка уровня для доступа к работе
        const isLocked = job.requiredLevel && gameData.level < job.requiredLevel;
        
        const jobElement = document.createElement('div');
        jobElement.className = `job ${country} ${isLocked ? 'unavailable' : ''}`;
        jobElement.innerHTML = `
            <h3>${job.name} ${isLocked ? '(Требуется уровень ' + job.requiredLevel + ')' : ''}</h3>
            <p>${job.description}</p>
            <p class="reward">Доход: ${calculateIncome(job)} ${country === 'china' ? '¥' : '₩'}</p>
            <p class="energy-cost">Энергия: ${calculateEnergyCost(job)}</p>
            <p>Опыт: ${calculateXpReward(job)}</p>
            <button onclick="startWork('${job.id}')" ${isLocked ? 'disabled' : ''}>Работать</button>
        `;
        jobsContainer.appendChild(jobElement);
    });
}

// Загрузка улучшений
function loadUpgrades() {
    const upgradesContainer = document.getElementById('upgrades');
    upgradesContainer.innerHTML = '';
    
    upgrades.forEach(upgrade => {
        if (upgrade.country === 'both' || upgrade.country === gameData.currentCountry) {
            const isPurchased = gameData.upgrades.includes(upgrade.id);
            const canAfford = gameData.money >= upgrade.cost;
            
            const upgradeElement = document.createElement('div');
            upgradeElement.className = `upgrade ${!canAfford && !isPurchased ? 'unavailable' : ''}`;
            upgradeElement.innerHTML = `
                <h3><i class="${upgrade.icon}"></i> ${upgrade.name}</h3>
                <p>${upgrade.description}</p>
                <p>Стоимость: ${upgrade.cost} ${gameData.currentCountry === 'china' ? '¥' : '₩'}</p>
                ${isPurchased ? 
                    '<p><i class="fas fa-check"></i> Куплено</p>' : 
                    `<button onclick="buyUpgrade('${upgrade.id}')" ${!canAfford ? 'disabled' : ''}>Купить</button>`
                }
            `;
            
            upgradesContainer.appendChild(upgradeElement);
        }
    });
}

// Загрузка достижений
function loadAchievements() {
    const achievementsContainer = document.getElementById('achievements');
    achievementsContainer.innerHTML = '';
    
    achievements.forEach(achievement => {
        const isUnlocked = gameData.achievements.includes(achievement.id);
        const isConditionMet = achievement.condition(gameData);
        
        const achievementElement = document.createElement('div');
        achievementElement.className = `achievement ${isUnlocked ? 'unlocked' : 'locked'}`;
        achievementElement.innerHTML = `
            <h3><i class="${achievement.icon}"></i> ${achievement.name}</h3>
            <p>${achievement.description}</p>
            ${isUnlocked ? `<p>Награда получена: +${achievement.reward} ${gameData.currentCountry === 'china' ? '¥' : '₩'}</p>` : ''}
        `;
        
        // Если достижение выполнено, но еще не получено
        if (isConditionMet && !isUnlocked) {
            unlockAchievement(achievement.id);
        }
        
        achievementsContainer.appendChild(achievementElement);
    });
}

// Расчет дохода с учетом улучшений
function calculateIncome(job) {
    let income = job.baseIncome;
    
    // Базовая эффективность
    income *= gameData.skills.efficiency;
    
    // Специализация по стране
    if (gameData.currentCountry === 'china' && gameData.upgrades.includes('china_special')) {
        income *= 1.3;
    }
    if (gameData.currentCountry === 'korea' && gameData.upgrades.includes('korea_special')) {
        income *= 1.15;
    }
    
    // Улучшение эффективности
    if (gameData.upgrades.includes('efficiency_1')) {
        income *= 1.15;
    }
    
    // Бонус за уровень
    income *= (1 + (gameData.level - 1) * 0.05);
    
    return Math.round(income);
}

// Расчет затрат энергии с учетом улучшений
function calculateEnergyCost(job) {
    let cost = job.energyCost;
    
    // Базовая выносливость
    cost /= gameData.skills.stamina;
    
    // Улучшение выносливости
    if (gameData.upgrades.includes('stamina_1')) {
        cost *= 0.8;
    }
    
    // Бонус за уровень
    cost /= (1 + (gameData.level - 1) * 0.03);
    
    return Math.round(cost);
}

// Расчет награды опыта
function calculateXpReward(job) {
    let xp = job.xpReward;
    
    // Ускорение обучения
    if (gameData.upgrades.includes('xp_boost')) {
        xp *= 1.25;
    }
    
    return Math.round(xp);
}

// Начать работу
function startWork(jobId) {
    const country = gameData.currentCountry;
    const job = jobs[country].find(j => j.id === jobId);
    
    if (gameData.energy < calculateEnergyCost(job)) {
        showEventNotification('Недостаточно энергии! Подождите, пока энергия восстановится.');
        return;
    }
    
    // Показать анимацию работы
    const animation = document.getElementById('work-animation');
    const animationContent = document.getElementById('animation-content');
    
    animationContent.innerHTML = `
        <h2>Работа: ${job.name}</h2>
        <p>${job.description}</p>
        <div class="progress-bar">
            <div class="progress" id="work-progress"></div>
        </div>
        <p>Осталось: <span id="work-time">${job.time/1000}</span> сек.</p>
        <button onclick="cancelWork()">Отмена</button>
    `;
    
    animation.style.display = 'flex';
    
    // Запустить таймер работы
    let timeLeft = job.time / 1000;
    const progressBar = document.getElementById('work-progress');
    const timeDisplay = document.getElementById('work-time');
    
    const workInterval = setInterval(() => {
        timeLeft -= 0.1;
        const progress = 100 - (timeLeft / (job.time / 1000)) * 100;
        progressBar.style.width = `${progress}%`;
        timeDisplay.textContent = timeLeft.toFixed(1);
        
        if (timeLeft <= 0) {
            clearInterval(workInterval);
            finishWork(job);
        }
    }, 100);
    
    // Сохранить ID интервала для возможности отмены
    animation.dataset.intervalId = workInterval;
}

// Отменить работу
function cancelWork() {
    const animation = document.getElementById('work-animation');
    clearInterval(parseInt(animation.dataset.intervalId));
    animation.style.display = 'none';
}

// Завершить работу
function finishWork(job) {
    // Скрыть анимацию
    document.getElementById('work-animation').style.display = 'none';
    
    // Начислить доход
    const income = calculateIncome(job);
    gameData.money += income;
    
    // Вычесть энергию
    const energyCost = calculateEnergyCost(job);
    gameData.energy -= energyCost;
    
    // Начислить опыт
    const xpReward = calculateXpReward(job);
    gameData.xp += xpReward;
    
    // Проверить повышение уровня
    checkLevelUp();
    
    // Зарегистрировать выполнение работы
    gameData.completedJobs++;
    gameData.achievements.push(`${gameData.currentCountry}_work`);
    
    // Обновить статистику
    updateStats();
    
    // Проверить достижения
    loadAchievements();
    
    // Показать уведомление
    showEventNotification(`Работа завершена! Вы заработали ${income} ${gameData.currentCountry === 'china' ? '¥' : '₩'} и ${xpReward} опыта.`);
    
    // Случайный бонус
    if (Math.random() < 0.1) {
        const bonus = Math.round(income * 0.5);
        gameData.money += bonus;
        showEventNotification(`Бонус за качественную работу: +${bonus} ${gameData.currentCountry === 'china' ? '¥' : '₩'}!`);
        updateStats();
    }
}

// Проверка повышения уровня
function checkLevelUp() {
    if (gameData.xp >= gameData.nextLevelXp) {
        gameData.level++;
        gameData.xp -= gameData.nextLevelXp;
        gameData.nextLevelXp = Math.floor(gameData.nextLevelXp * 1.5);
        
        showEventNotification(`Поздравляем! Вы достигли ${gameData.level} уровня!`);
        updateStats();
        
        // Проверить еще раз на случай, если опыта хватило на несколько уровней
        checkLevelUp();
    }
}

// Покупка улучшения
function buyUpgrade(upgradeId) {
    const upgrade = upgrades.find(u => u.id === upgradeId);
    
    if (gameData.money >= upgrade.cost && !gameData.upgrades.includes(upgradeId)) {
        gameData.money -= upgrade.cost;
        gameData.upgrades.push(upgradeId);
        
        // Применить эффект улучшения
        if (upgrade.effect.speed) {
            gameData.skills.speed += upgrade.effect.speed;
        }
        if (upgrade.effect.efficiency) {
            gameData.skills.efficiency += upgrade.effect.efficiency;
        }
        if (upgrade.effect.stamina) {
            gameData.skills.stamina += upgrade.effect.stamina;
        }
        if (upgrade.effect.maxEnergy) {
            // Увеличиваем максимальную энергию
            gameData.energy = Math.min(100 + (gameData.upgrades.filter(id => id === 'energy_boost').length * 20), gameData.energy);
        }
        
        // Обновить интерфейс
        updateStats();
        loadUpgrades();
        loadCountryJobs(gameData.currentCountry);
        
        showEventNotification(`Улучшение "${upgrade.name}" приобретено!`);
    }
}

// Разблокировка достижения
function unlockAchievement(achievementId) {
    const achievement = achievements.find(a => a.id === achievementId);
    
    if (achievement && !gameData.achievements.includes(achievementId)) {
        gameData.achievements.push(achievementId);
        gameData.money += achievement.reward;
        
        updateStats();
        loadAchievements();
        
        showEventNotification(`Достижение разблокировано: ${achievement.name}! Награда: ${achievement.reward} ${gameData.currentCountry === 'china' ? '¥' : '₩'}`);
    }
}

// Обновление статистики
function updateStats() {
    document.getElementById('money').textContent = gameData.money;
    document.getElementById('energy').textContent = gameData.energy;
    document.getElementById('level').textContent = gameData.level;
    document.getElementById('xp').textContent = gameData.xp;
    document.getElementById('nextLevelXp').textContent = gameData.nextLevelXp;
    
    // Обновить прогресс-бар опыта
    const xpPercent = (gameData.xp / gameData.nextLevelXp) * 100;
    document.documentElement.style.setProperty('--xp-progress', `${xpPercent}%`);
}

// Показать уведомление о событии
function showEventNotification(message) {
    const notification = document.getElementById('event-notification');
    const content = document.getElementById('event-content');
    
    content.textContent = message;
    notification.style.display = 'block';
    
    // Автоматически скрыть через 5 секунд
    setTimeout(() => {
        notification.style.display = 'none';
    }, 5000);
}

// Случайное событие
function triggerRandomEvent() {
    const event = randomEvents[Math.floor(Math.random() * randomEvents.length)];
    if (Math.random() < event.chance) {
        event.effect(gameData);
        updateStats();
    }
}

// Запуск игры при загрузке страницы
window.onload = initGame;

// Обработчик перед закрытием страницы
window.addEventListener('beforeunload', saveGameData);