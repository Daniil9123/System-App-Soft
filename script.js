document.addEventListener('DOMContentLoaded', () => {

    const softwareData = [
        { name: 'Windows 11', type: 'System Software' },
        { name: 'Microsoft Word', type: 'Application Software' },
        { name: 'Linux', type: 'System Software' },
        { name: 'Photoshop', type: 'Application Software' },
        { name: 'BIOS', type: 'System Software' },
        { name: 'Google Chrome', type: 'Application Software' },
        { name: 'macOS', type: 'System Software' },
        { name: 'Slack', type: 'Application Software' },
        { name: 'Ubuntu', type: 'System Software' },
        { name: 'Visual Studio Code', type: 'Application Software' },
        { name: 'Android OS', type: 'System Software' },
        { name: 'Spotify', type: 'Application Software' },
        { name: 'iOS', type: 'System Software' },
        { name: 'Zoom', type: 'Application Software' },
        { name: 'Fedora', type: 'System Software' },
        { name: 'Dropbox', type: 'Application Software' },
        { name: 'Chrome OS', type: 'System Software' },
        { name: 'Skype', type: 'Application Software' },
        { name: 'Debian', type: 'System Software' },
        { name: 'Notepad++', type: 'Application Software' },
        { name: 'Red Hat Enterprise Linux', type: 'System Software' },
        { name: 'Adobe Illustrator', type: 'Application Software' },
        { name: 'Solaris', type: 'System Software' },
        { name: 'Trello', type: 'Application Software' },
        { name: 'FreeBSD', type: 'System Software' },
        { name: 'Evernote', type: 'Application Software' },
        { name: 'OpenSUSE', type: 'System Software' },
        { name: 'Skype for Business', type: 'Application Software' },
        { name: 'CentOS', type: 'System Software' },
        { name: 'AutoCAD', type: 'Application Software' },
        { name: 'Arch Linux', type: 'System Software' },
        { name: 'Microsoft Teams', type: 'Application Software' },
        { name: 'Gentoo Linux', type: 'System Software' },
        { name: 'Final Cut Pro', type: 'Application Software' },
        { name: 'Manjaro Linux', type: 'System Software' },
        { name: 'Slack', type: 'Application Software' },
        { name: 'Kali Linux', type: 'System Software' },
        { name: 'Premiere Pro', type: 'Application Software' },
        { name: 'Mageia', type: 'System Software' },
        { name: 'Asana', type: 'Application Software' },
        { name: 'Zorin OS', type: 'System Software' },
        { name: 'GIMP', type: 'Application Software' },
        { name: 'elementary OS', type: 'System Software' },
        { name: 'Blender', type: 'Application Software' },
        { name: 'Deepin', type: 'System Software' },
        { name: 'Audacity', type: 'Application Software' },
        { name: 'Discord', type: 'Application Software' },
        { name: 'VLC Media Player', type: 'Application Software' },
        { name: '7-Zip', type: 'Application Software' },
        { name: 'FileZilla', type: 'Application Software' }
    ];

    // --- ЭЛЕМЕНТЫ DOM ---
    const learnContainer = document.getElementById('card-container');
    const startTestBtn = document.getElementById('start-test-btn');
    const testArea = document.getElementById('test-area');
    const sourceCardsContainer = document.getElementById('source-cards');
    const dropZones = document.querySelectorAll('.drop-zone');
    const checkBtn = document.getElementById('check-btn');
    const resultsContainer = document.getElementById('results');
    const shuffleBtn = document.getElementById('shuffleBtn');
    let learnedSet = new Set();



    shuffleBtn.addEventListener('click', () => {
        reshuffleLearningCards();
    });
    function reshuffleLearningCards() {
        learnContainer.innerHTML = '';   // очистить старые карточки
        createLearningCards();           // создать снова, уже перемешанные
    }
    
    /**
     * Создает начальный набор переворачиваемых карточек для обучения.
     */
    function createLearningCards() {
    const shuffledData = [...softwareData].sort(() => Math.random() - 0.5);

    shuffledData.forEach(item => {

        // Если карточка изучена — пропускаем
        if (learnedSet.has(item.name)) return;

        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <div class="card-face card-front">
                ${item.name}
                <button class="learned-btn">X</button>
            </div>
            <div class="card-face card-back">
                <h3>${item.type}</h3>
            </div>
        `;

        // Переворот при клике
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('learned-btn')) {
                card.classList.toggle('is-flipped');
            }
        });

        // Кнопка "Изучено"
        card.querySelector('.learned-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            learnedSet.add(item.name);
            card.remove();
        });

        learnContainer.appendChild(card);
    });
}


    function initializeTest() {
    // Скрыть область обучения и показать область теста
    learnContainer.classList.add('hidden');
    startTestBtn.classList.add('hidden');
    testArea.classList.remove('hidden');

    // Сбросить предыдущее состояние теста
    sourceCardsContainer.innerHTML = '';
    resultsContainer.innerHTML = '';
    checkBtn.classList.add('hidden');
    dropZones.forEach(zone => {
        zone.innerHTML = `<h3>${zone.dataset.type}</h3>`; // Сбросить содержимое, но сохранить заголовок
    });

    // Создать перетаскиваемые карточки
    const shuffledData = [...softwareData]
    .sort(() => Math.random() - 0.5)
    .slice(0, 20);
    shuffledData.forEach((item, index) => {
        const card = document.createElement('div');
        card.id = `card-${index}`;
        card.classList.add('card'); // Повторное использование стиля .card, но он будет вести себя по-другому
        card.draggable = true;
        card.textContent = item.name;
        card.dataset.type = item.type;
        sourceCardsContainer.appendChild(card);
    });

    addDragAndDropListeners();
}

/**
 * Добавляет все необходимые слушатели событий для функциональности перетаскивания.
 */
function addDragAndDropListeners() {
    const draggableCards = document.querySelectorAll('#source-cards .card');

    draggableCards.forEach(card => {
        card.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', e.target.id);
            setTimeout(() => card.classList.add('hidden'), 0); // Скрыть во время перетаскивания
        });

        card.addEventListener('dragend', () => {
            // Это событие не является строго необходимым здесь, но хорошо для очистки
            card.classList.remove('hidden');
        });
    });

    dropZones.forEach(zone => {
        zone.addEventListener('dragover', e => {
            e.preventDefault();
            zone.classList.add('drag-over');
        });
        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });
        zone.addEventListener('drop', e => {
            e.preventDefault();
            zone.classList.remove('drag-over');
            const id = e.dataTransfer.getData('text/plain');
            const draggable = document.getElementById(id);
            if (draggable) {
                zone.appendChild(draggable);
            }
            checkTestCompletion();
        });
    });
}

/**
 * Проверяет, перемещены ли все карточки в зоны сброса, и показывает кнопку проверки.
 */
function checkTestCompletion() {
    if (sourceCardsContainer.children.length === 0) {
        checkBtn.classList.remove('hidden');
    }
}

/**
 * Вычисляет и отображает результаты теста.
 */
function calculateResults() {
    let correctAnswers = 0;
    let incorrectAnswers = 0;

    dropZones.forEach(zone => {
        const zoneType = zone.dataset.type;
        const cardsInZone = zone.querySelectorAll('.card');

        cardsInZone.forEach(card => {
            card.draggable = false; // Отключить дальнейшее перетаскивание
            card.style.cursor = 'default';
            if (card.dataset.type === zoneType) {
                correctAnswers++;
                card.classList.add('correct');
            } else {
                incorrectAnswers++;
                card.classList.add('incorrect');
            }
        });
    });

    resultsContainer.textContent = `Правильно: ${correctAnswers}, Ошибочно: ${incorrectAnswers}`;
    checkBtn.classList.add('hidden');
}

// --- ИНИЦИАЛИЗАЦИЯ ---
createLearningCards();
startTestBtn.addEventListener('click', initializeTest);
checkBtn.addEventListener('click', calculateResults);
});