let gameState = {
    hp: 100,
    diamonds: 0,
    inventory: [],
    currentLocation: "start"
};

let storyData = {};

// Загружаем сюжет из JSON файла
async function loadStory() {
    try {
        const response = await fetch('story.json');
        storyData = await response.json();
        updateScreen();
    } catch (error) {
        document.getElementById('story_text').innerText = "❌ Ошибка загрузки story.json! Проверьте файл на GitHub.";
    }
}

function updateScreen() {
    // Обновляем панель параметров
    document.getElementById('hp').innerText = gameState.hp;
    document.getElementById('diamonds').innerText = gameState.diamonds;
    document.getElementById('inventory').innerText = gameState.inventory.length > 0 ? gameState.inventory.join(', ') : "Пусто";

    // Проверка на смерть
    if (gameState.hp <= 0) {
        document.getElementById('story_text').innerHTML = "💀 <b>Вы умерли!</b>\nНезеритовый характер локаций оказался сильнее. Нажмите кнопку респавна ниже.";
        hideChoiceButtons();
        return;
    }

    let location = storyData[gameState.currentLocation];
    if (!location) return;

    // Выводим текст сюжета
    document.getElementById('story_text').innerText = location.text;

    // Выводим кнопки действий
    if (location.choices.length > 0) {
        document.getElementById('btn_restart').style.display = "none";
        for (let i = 0; i < 3; i++) {
            let btn = document.getElementById(`btn_${i + 1}`);
            if (location.choices[i]) {
                btn.style.display = "block";
                btn.innerText = location.choices[i].text;
            } else {
                btn.style.display = "none";
            }
        }
    } else {
        // Если концовка (нет выбора) — показываем кнопку рестарта
        hideChoiceButtons();
    }
}

function selectChoice(index) {
    let location = storyData[gameState.currentLocation];
    let choice = location.choices[index];

    if (!choice) return;

    // Применяем изменения параметров, если они прописаны в выборе
    if (choice.hp_change) gameState.hp += choice.hp_change;
    if (choice.diamonds_change) gameState.diamonds += choice.diamonds_change;
    if (choice.item_get) gameState.inventory.push(choice.item_get);

    // Переходим на следующую локацию
    gameState.currentLocation = choice.next;
    updateScreen();
}

function hideChoiceButtons() {
    for (let i = 1; i <= 3; i++) {
        document.getElementById(`btn_${i}`).style.display = "none";
    }
    document.getElementById('btn_restart').style.display = "block";
}

function restartGame() {
    gameState.hp = 100;
    gameState.diamonds = 0;
    gameState.inventory = [];
    gameState.currentLocation = "start";
    updateScreen();
}

// Погнали!
loadStory();
