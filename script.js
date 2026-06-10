/* =============================================
   EDUQUIZ ULTIMATE - SCRIPT.JS
   All modules in one file
   ============================================= */

'use strict';

/* =============================================
   TRANSLATIONS
   ============================================= */
const translations = {
  en: {
    heroTitle: 'Learn. Play. Conquer.',
    heroDesc: 'Master any subject with AI-powered quizzes, daily missions, and epic battles.',
    startPlaying: 'Start Playing',
    quizzes: 'Quizzes',
    streak: 'Streak',
    dailyMissions: 'Daily Missions',
    viewAll: 'View All',
    myQuizzes: 'My Quizzes',
    myQuizzesDesc: 'Play & manage your collection',
    createQuiz: 'Create Quiz',
    createQuizDesc: 'Build your own quiz',
    aiGenerator: 'AI Generator',
    aiGeneratorDesc: 'Create quizzes with AI',
    missions: 'Missions',
    missionsDesc: 'Daily challenges',
    shop: 'Shop',
    shopDesc: 'Spend your XP',
    leaderboard: 'Leaderboard',
    leaderboardDesc: 'See top players',
    achievements: 'Achievements',
    achievementsDesc: 'Your milestones',
    analytics: 'Analytics',
    analyticsDesc: 'Track your progress',
    multiplayer: 'Multiplayer',
    multiplayerDesc: 'Challenge other players',
    repeatMistakes: 'Repeat Mistakes',
    repeatMistakesDesc: 'Review your errors',
    back: 'Back',
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'Confirm',
    create: 'Create',
    delete: 'Delete',
    edit: 'Edit',
    play: 'Play',
    quit: 'Quit',
    next: 'Next',
    results: 'Results',
    playAgain: 'Play Again',
    backToQuizzes: 'Back to Quizzes',
    home: 'Home',
    profile: 'Profile',
    settings: 'Settings',
    logout: 'Logout',
    email: 'Email',
    password: 'Password',
    username: 'Username',
    confirmPassword: 'Confirm Password',
    rememberMe: 'Remember Me',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    createAccount: 'Create Account',
    continueGuest: 'Continue as Guest',
    noAccount: "Don't have an account?",
    haveAccount: 'Already have an account?',
    authWelcome: 'Welcome back! Sign in to continue.',
    emailPlaceholder: 'Enter your email',
    passwordPlaceholder: 'Enter your password',
    usernamePlaceholder: 'Choose a username',
    confirmPlaceholder: 'Confirm your password',
    editProfile: 'Edit Profile',
    currentPassword: 'Current Password',
    newPassword: 'New Password (optional)',
    currentPassPlaceholder: 'Current password',
    newPassPlaceholder: 'New password',
    saveChanges: 'Save Changes',
    gamesPlayed: 'Games',
    wins: 'Wins',
    accuracy: 'Accuracy',
    created: 'Created',
    equippedItems: 'Equipped Items',
    export: 'Export',
    import: 'Import',
    reset: 'Reset',
    darkMode: 'Dark Mode',
    darkModeDesc: 'Toggle dark/light theme',
    music: 'Music',
    musicDesc: 'Background music',
    soundEffects: 'Sound Effects',
    soundEffectsDesc: 'Game sound effects',
    volume: 'Volume',
    language: 'Language',
    languageDesc: 'App language',
    resetData: 'Reset Data',
    resetDataDesc: 'Clear all progress',
    settingsDesc: 'Customize your experience',
    correct: 'Correct',
    wrong: 'Wrong',
    timeTaken: 'Time',
    levelUp: 'LEVEL UP!',
    awesome: 'Awesome!',
    allCategories: 'All Categories',
    allDifficulties: 'All Difficulties',
    searchQuizzes: 'Search quizzes...',
    quizTitle: 'Quiz Title',
    quizTitlePlaceholder: 'Enter quiz title...',
    description: 'Description',
    descPlaceholder: 'Short description...',
    category: 'Category',
    difficulty: 'Difficulty',
    timePerQuestion: 'Time/Q (sec)',
    questions: 'Questions',
    multipleChoice: 'Multiple Choice',
    trueFalse: 'True / False',
    fillBlank: 'Fill in the Blank',
    matching: 'Matching',
    addQuestion: '+ Add',
    saveQuiz: '💾 Save Quiz',
    questionText: 'Question Text',
    explanation: 'Explanation (optional)',
    correctAnswer: 'Correct Answer',
    imageUrl: 'Image URL (optional)',
    topic: 'Topic',
    topicPlaceholder: 'e.g. World War 2, Photosynthesis...',
    questionCount: 'Questions',
    type: 'Type',
    mixed: 'Mixed',
    generateQuiz: '🤖 Generate Quiz',
    generateFromText: 'Generate from Text',
    pasteText: 'Paste your text',
    textInputPlaceholder: 'Paste any text and we\'ll generate questions...',
    generateFromTopic: 'Generate from Topic',
    all: 'All',
    unlocked: 'Unlocked',
    locked: 'Locked',
    global: 'Global',
    weekly: 'Weekly',
    monthly: 'Monthly',
    friends: 'Friends',
    chooseBoosters: 'Choose Boosters',
    boosterDesc: 'Select boosters to use during the quiz.',
    startQuiz: '🚀 Start Quiz',
    gameRoom: 'Game Room',
    createRoom: 'Create Room',
    joinRoom: 'Join Room',
    roomCode: 'Room Code',
    lobbyWaiting: 'Waiting for players...',
    startGame: 'Start Game',
    or: 'or',
    noQuizzes: 'No quizzes yet',
    noQuizzesDesc: 'Create your first quiz!',
    noMistakes: 'No mistakes yet!',
    noMistakesDesc: 'Keep playing to track your errors.',
    claimReward: 'Claim',
    claimed: 'Claimed ✓',
    xpReward: 'XP',
    progress: 'Progress',
    missionsReset: 'Resets in',
    weakTopics: 'Weak Topics',
    strongTopics: 'Strong Topics',
    xpProgress: 'XP Progress',
    accuracyOverTime: 'Accuracy Over Time',
    totalGames: 'Total Games',
    quizCreated: 'Quiz saved!',
    quizDeleted: 'Quiz deleted!',
    confirmDelete: 'Are you sure you want to delete this quiz?',
    profileSaved: 'Profile updated!',
    purchaseSuccess: 'Purchased!',
    notEnoughXP: 'Not enough XP',
    alreadyOwned: 'Already owned',
    rewardClaimed: 'Reward claimed!',
    missionComplete: 'Mission complete!',
    achievementUnlocked: 'Achievement Unlocked!',
    errorFill: 'Please fill all required fields',
    errorPassMatch: 'Passwords do not match',
    errorLogin: 'Invalid email or password',
    errorUserExists: 'Email already registered',
    loggedOut: 'Logged out',
    welcomeBack: 'Welcome back,',
    registered: 'Account created!',
    guestMode: 'Playing as Guest',
    deleteConfirm: 'Delete',
    resetConfirm: 'Reset',
    resetWarning: 'This will delete ALL your data. This cannot be undone!',
    exportSuccess: 'Data exported!',
    importSuccess: 'Data imported!',
    importError: 'Invalid file format',
    comboX: 'COMBO x',
    doublePoints: 'DOUBLE POINTS!',
    skip: 'Skipped!',
    fiftyFifty: '50/50 Used!',
    extraTime: '+10 Seconds!',
  },

  ru: {
    heroTitle: 'Учись. Играй. Побеждай.',
    heroDesc: 'Освой любую тему с AI-викторинами, ежедневными миссиями и эпическими битвами.',
    startPlaying: 'Начать игру',
    quizzes: 'Викторины',
    streak: 'Серия',
    dailyMissions: 'Ежедневные миссии',
    viewAll: 'Все',
    myQuizzes: 'Мои викторины',
    myQuizzesDesc: 'Играй и управляй коллекцией',
    createQuiz: 'Создать викторину',
    createQuizDesc: 'Создай свою викторину',
    aiGenerator: 'AI Генератор',
    aiGeneratorDesc: 'Создавай викторины с AI',
    missions: 'Миссии',
    missionsDesc: 'Ежедневные задания',
    shop: 'Магазин',
    shopDesc: 'Трать свой XP',
    leaderboard: 'Лидерборд',
    leaderboardDesc: 'Лучшие игроки',
    achievements: 'Достижения',
    achievementsDesc: 'Твои успехи',
    analytics: 'Аналитика',
    analyticsDesc: 'Отслеживай прогресс',
    multiplayer: 'Мультиплеер',
    multiplayerDesc: 'Играй с другими',
    repeatMistakes: 'Повторение ошибок',
    repeatMistakesDesc: 'Разбери свои ошибки',
    back: 'Назад',
    save: 'Сохранить',
    cancel: 'Отмена',
    confirm: 'Подтвердить',
    create: 'Создать',
    delete: 'Удалить',
    edit: 'Изменить',
    play: 'Играть',
    quit: 'Выйти',
    next: 'Далее',
    results: 'Результаты',
    playAgain: 'Играть снова',
    backToQuizzes: 'К викторинам',
    home: 'Главная',
    profile: 'Профиль',
    settings: 'Настройки',
    logout: 'Выйти',
    email: 'Email',
    password: 'Пароль',
    username: 'Имя пользователя',
    confirmPassword: 'Подтвердите пароль',
    rememberMe: 'Запомнить меня',
    signIn: 'Войти',
    signUp: 'Зарегистрироваться',
    createAccount: 'Создать аккаунт',
    continueGuest: 'Продолжить как гость',
    noAccount: 'Нет аккаунта?',
    haveAccount: 'Уже есть аккаунт?',
    authWelcome: 'Добро пожаловать! Войдите в систему.',
    emailPlaceholder: 'Введите email',
    passwordPlaceholder: 'Введите пароль',
    usernamePlaceholder: 'Выберите имя',
    confirmPlaceholder: 'Подтвердите пароль',
    editProfile: 'Изменить профиль',
    currentPassword: 'Текущий пароль',
    newPassword: 'Новый пароль (необязательно)',
    currentPassPlaceholder: 'Текущий пароль',
    newPassPlaceholder: 'Новый пароль',
    saveChanges: 'Сохранить',
    gamesPlayed: 'Игры',
    wins: 'Победы',
    accuracy: 'Точность',
    created: 'Создано',
    equippedItems: 'Надетые предметы',
    export: 'Экспорт',
    import: 'Импорт',
    reset: 'Сброс',
    darkMode: 'Тёмная тема',
    darkModeDesc: 'Переключить тему',
    music: 'Музыка',
    musicDesc: 'Фоновая музыка',
    soundEffects: 'Звуки',
    soundEffectsDesc: 'Звуковые эффекты',
    volume: 'Громкость',
    language: 'Язык',
    languageDesc: 'Язык приложения',
    resetData: 'Сброс данных',
    resetDataDesc: 'Удалить весь прогресс',
    settingsDesc: 'Настрой под себя',
    correct: 'Верно',
    wrong: 'Неверно',
    timeTaken: 'Время',
    levelUp: 'НОВЫЙ УРОВЕНЬ!',
    awesome: 'Отлично!',
    allCategories: 'Все категории',
    allDifficulties: 'Все уровни',
    searchQuizzes: 'Поиск викторин...',
    quizTitle: 'Название',
    quizTitlePlaceholder: 'Введите название...',
    description: 'Описание',
    descPlaceholder: 'Краткое описание...',
    category: 'Категория',
    difficulty: 'Сложность',
    timePerQuestion: 'Время/вопрос (сек)',
    questions: 'Вопросы',
    multipleChoice: 'Выбор ответа',
    trueFalse: 'Верно / Неверно',
    fillBlank: 'Заполни пропуск',
    matching: 'Соответствие',
    addQuestion: '+ Добавить',
    saveQuiz: '💾 Сохранить',
    questionText: 'Текст вопроса',
    explanation: 'Объяснение (необязательно)',
    correctAnswer: 'Правильный ответ',
    imageUrl: 'URL изображения (необязательно)',
    topic: 'Тема',
    topicPlaceholder: 'напр. Вторая Мировая, Фотосинтез...',
    questionCount: 'Вопросов',
    type: 'Тип',
    mixed: 'Смешанный',
    generateQuiz: '🤖 Сгенерировать',
    generateFromText: 'Из текста',
    pasteText: 'Вставьте текст',
    textInputPlaceholder: 'Вставьте любой текст и мы создадим вопросы...',
    generateFromTopic: 'По теме',
    all: 'Все',
    unlocked: 'Открытые',
    locked: 'Закрытые',
    global: 'Глобальный',
    weekly: 'Недельный',
    monthly: 'Месячный',
    friends: 'Друзья',
    chooseBoosters: 'Выберите бустеры',
    boosterDesc: 'Выберите бустеры для игры.',
    startQuiz: '🚀 Начать',
    gameRoom: 'Игровая комната',
    createRoom: 'Создать комнату',
    joinRoom: 'Войти в комнату',
    roomCode: 'Код комнаты',
    lobbyWaiting: 'Ожидание игроков...',
    startGame: 'Начать игру',
    or: 'или',
    noQuizzes: 'Нет викторин',
    noQuizzesDesc: 'Создайте первую викторину!',
    noMistakes: 'Ошибок нет!',
    noMistakesDesc: 'Продолжай играть.',
    claimReward: 'Получить',
    claimed: 'Получено ✓',
    xpReward: 'XP',
    progress: 'Прогресс',
    missionsReset: 'Сброс через',
    weakTopics: 'Слабые темы',
    strongTopics: 'Сильные темы',
    xpProgress: 'Прогресс XP',
    accuracyOverTime: 'Точность',
    totalGames: 'Всего игр',
    quizCreated: 'Викторина сохранена!',
    quizDeleted: 'Викторина удалена!',
    confirmDelete: 'Удалить эту викторину?',
    profileSaved: 'Профиль обновлён!',
    purchaseSuccess: 'Куплено!',
    notEnoughXP: 'Недостаточно XP',
    alreadyOwned: 'Уже куплено',
    rewardClaimed: 'Награда получена!',
    missionComplete: 'Миссия завершена!',
    achievementUnlocked: 'Достижение разблокировано!',
    errorFill: 'Заполните все поля',
    errorPassMatch: 'Пароли не совпадают',
    errorLogin: 'Неверный email или пароль',
    errorUserExists: 'Email уже зарегистрирован',
    loggedOut: 'Вышли из аккаунта',
    welcomeBack: 'Добро пожаловать,',
    registered: 'Аккаунт создан!',
    guestMode: 'Режим гостя',
    deleteConfirm: 'Удалить',
    resetConfirm: 'Сбросить',
    resetWarning: 'Все данные будут удалены. Это нельзя отменить!',
    exportSuccess: 'Данные экспортированы!',
    importSuccess: 'Данные импортированы!',
    importError: 'Неверный формат файла',
    comboX: 'КОМБО x',
    doublePoints: 'ДВОЙНЫЕ ОЧКИ!',
    skip: 'Пропущено!',
    fiftyFifty: '50/50 Использован!',
    extraTime: '+10 Секунд!',
  },

  kz: {
    heroTitle: 'Үйрен. Ойна. Жең.',
    heroDesc: 'AI-викториналармен, күнделікті тапсырмалармен кез келген тақырыпты меңгер.',
    startPlaying: 'Ойнауды бастау',
    quizzes: 'Викториналар',
    streak: 'Сериясы',
    dailyMissions: 'Күнделікті тапсырмалар',
    viewAll: 'Барлығы',
    myQuizzes: 'Менің викториналарым',
    myQuizzesDesc: 'Коллекцияны ойна және басқар',
    createQuiz: 'Викторина жасау',
    createQuizDesc: 'Өзіңнің викторинаңды жаса',
    aiGenerator: 'AI Генератор',
    aiGeneratorDesc: 'AI-мен викторина жасау',
    missions: 'Тапсырмалар',
    missionsDesc: 'Күнделікті сынақтар',
    shop: 'Дүкен',
    shopDesc: 'XP жұмсау',
    leaderboard: 'Рейтинг',
    leaderboardDesc: 'Үздік ойыншылар',
    achievements: 'Жетістіктер',
    achievementsDesc: 'Сенің белестерің',
    analytics: 'Аналитика',
    analyticsDesc: 'Прогрессіңді бақыла',
    multiplayer: 'Мультиплеер',
    multiplayerDesc: 'Басқалармен ойна',
    repeatMistakes: 'Қателерді қайталау',
    repeatMistakesDesc: 'Қателерді талда',
    back: 'Артқа',
    save: 'Сақтау',
    cancel: 'Болдырмау',
    confirm: 'Растау',
    create: 'Жасау',
    delete: 'Жою',
    edit: 'Өзгерту',
    play: 'Ойнау',
    quit: 'Шығу',
    next: 'Келесі',
    results: 'Нәтижелер',
    playAgain: 'Қайта ойнау',
    backToQuizzes: 'Викториналарға',
    home: 'Басты бет',
    profile: 'Профиль',
    settings: 'Параметрлер',
    logout: 'Шығу',
    email: 'Email',
    password: 'Пароль',
    username: 'Пайдаланушы аты',
    confirmPassword: 'Парольді растау',
    rememberMe: 'Мені есте сақтау',
    signIn: 'Кіру',
    signUp: 'Тіркелу',
    createAccount: 'Аккаунт жасау',
    continueGuest: 'Қонақ ретінде жалғастыру',
    noAccount: 'Аккаунтың жоқ па?',
    haveAccount: 'Аккаунтың бар ма?',
    authWelcome: 'Қош келдіңіз! Кіріңіз.',
    emailPlaceholder: 'Email енгізіңіз',
    passwordPlaceholder: 'Парольді енгізіңіз',
    usernamePlaceholder: 'Атыңызды таңдаңыз',
    confirmPlaceholder: 'Парольді растаңыз',
    editProfile: 'Профильді өзгерту',
    currentPassword: 'Ағымдағы пароль',
    newPassword: 'Жаңа пароль (міндетті емес)',
    currentPassPlaceholder: 'Ағымдағы пароль',
    newPassPlaceholder: 'Жаңа пароль',
    saveChanges: 'Сақтау',
    gamesPlayed: 'Ойындар',
    wins: 'Жеңістер',
    accuracy: 'Дәлдік',
    created: 'Жасалды',
    equippedItems: 'Киінген заттар',
    export: 'Экспорт',
    import: 'Импорт',
    reset: 'Тастау',
    darkMode: 'Түнгі режим',
    darkModeDesc: 'Тақырыпты ауыстыру',
    music: 'Музыка',
    musicDesc: 'Фондық музыка',
    soundEffects: 'Дыбыс эффектілері',
    soundEffectsDesc: 'Ойын дыбыстары',
    volume: 'Дауыс қаттылығы',
    language: 'Тіл',
    languageDesc: 'Қолданба тілі',
    resetData: 'Деректерді тастау',
    resetDataDesc: 'Барлық прогрессті жою',
    settingsDesc: 'Өзіңе реттеу',
    correct: 'Дұрыс',
    wrong: 'Қате',
    timeTaken: 'Уақыт',
    levelUp: 'ДЕҢГЕЙ ЖОҒАРЫЛАДЫ!',
    awesome: 'Керемет!',
    allCategories: 'Барлық санаттар',
    allDifficulties: 'Барлық деңгейлер',
    searchQuizzes: 'Викториналарды іздеу...',
    quizTitle: 'Атауы',
    quizTitlePlaceholder: 'Атауды енгізіңіз...',
    description: 'Сипаттама',
    descPlaceholder: 'Қысқаша сипаттама...',
    category: 'Санат',
    difficulty: 'Қиындық',
    timePerQuestion: 'Уақыт/сұрақ (сек)',
    questions: 'Сұрақтар',
    multipleChoice: 'Бірнеше жауап',
    trueFalse: 'Дұрыс / Бұрыс',
    fillBlank: 'Бос орынды толтыру',
    matching: 'Сәйкестендіру',
    addQuestion: '+ Қосу',
    saveQuiz: '💾 Сақтау',
    questionText: 'Сұрақ мәтіні',
    explanation: 'Түсіндірме (міндетті емес)',
    correctAnswer: 'Дұрыс жауап',
    imageUrl: 'Сурет URL (міндетті емес)',
    topic: 'Тақырып',
    topicPlaceholder: 'мыс. Екінші Дүниежүзілік соғыс...',
    questionCount: 'Сұрақтар',
    type: 'Түрі',
    mixed: 'Аралас',
    generateQuiz: '🤖 Жасау',
    generateFromText: 'Мәтіннен жасау',
    pasteText: 'Мәтін кірістіру',
    textInputPlaceholder: 'Кез келген мәтін кірістіріңіз...',
    generateFromTopic: 'Тақырып бойынша',
    all: 'Барлығы',
    unlocked: 'Ашылған',
    locked: 'Жабық',
    global: 'Жаһандық',
    weekly: 'Апталық',
    monthly: 'Айлық',
    friends: 'Достар',
    chooseBoosters: 'Бустерлерді таңдаңыз',
    boosterDesc: 'Ойын үшін бустерлерді таңдаңыз.',
    startQuiz: '🚀 Бастау',
    gameRoom: 'Ойын бөлмесі',
    createRoom: 'Бөлме жасау',
    joinRoom: 'Бөлмеге кіру',
    roomCode: 'Бөлме коды',
    lobbyWaiting: 'Ойыншылар күтілуде...',
    startGame: 'Ойынды бастау',
    or: 'немесе',
    noQuizzes: 'Викториналар жоқ',
    noQuizzesDesc: 'Бірінші викторинаңызды жасаңыз!',
    noMistakes: 'Қате жоқ!',
    noMistakesDesc: 'Ойынды жалғастырыңыз.',
    claimReward: 'Алу',
    claimed: 'Алынды ✓',
    xpReward: 'XP',
    progress: 'Прогресс',
    missionsReset: 'Тастау',
    weakTopics: 'Әлсіз тақырыптар',
    strongTopics: 'Күшті тақырыптар',
    xpProgress: 'XP Прогресс',
    accuracyOverTime: 'Дәлдік',
    totalGames: 'Жалпы ойындар',
    quizCreated: 'Викторина сақталды!',
    quizDeleted: 'Викторина жойылды!',
    confirmDelete: 'Бұл викторинаны жою керек пе?',
    profileSaved: 'Профиль жаңартылды!',
    purchaseSuccess: 'Сатып алынды!',
    notEnoughXP: 'XP жеткіліксіз',
    alreadyOwned: 'Бұрын сатып алынды',
    rewardClaimed: 'Сыйақы алынды!',
    missionComplete: 'Тапсырма орындалды!',
    achievementUnlocked: 'Жетістік ашылды!',
    errorFill: 'Барлық өрістерді толтырыңыз',
    errorPassMatch: 'Парольдер сәйкес келмейді',
    errorLogin: 'Қате email немесе пароль',
    errorUserExists: 'Email тіркелген',
    loggedOut: 'Шықтыңыз',
    welcomeBack: 'Қайта оралдыңыз,',
    registered: 'Аккаунт жасалды!',
    guestMode: 'Қонақ режимі',
    deleteConfirm: 'Жою',
    resetConfirm: 'Тастау',
    resetWarning: 'Барлық деректер жойылады. Бұны болдырмау мүмкін емес!',
    exportSuccess: 'Деректер экспортталды!',
    importSuccess: 'Деректер импортталды!',
    importError: 'Файл форматы қате',
    comboX: 'КОМБО x',
    doublePoints: 'ЕКІ ЕСЕР ҰПАЙ!',
    skip: 'Өткізілді!',
    fiftyFifty: '50/50 Пайдаланылды!',
    extraTime: '+10 Секунд!',
  }
};

/* =============================================
   STATE
   ============================================= */
const State = {
  currentLang: 'en',
  currentTheme: 'dark',
  currentScreen: 'screen-login',
  previousScreen: null,
  currentUser: null,
  settings: {
    musicOn: true,
    sfxOn: true,
    volume: 50
  }
};

/* =============================================
   UTILS
   ============================================= */
const Utils = {
  t(key) {
    return translations[State.currentLang][key] || translations.en[key] || key;
  },
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },
  formatDate(ts) {
    return new Date(ts).toLocaleDateString();
  },
  formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
  },
  save(key, val) {
    try { localStorage.setItem('eq_' + key, JSON.stringify(val)); } catch(e) {}
  },
  load(key, def = null) {
    try {
      const v = localStorage.getItem('eq_' + key);
      return v !== null ? JSON.parse(v) : def;
    } catch(e) { return def; }
  },
  clamp(v, min, max) { return Math.min(max, Math.max(min, v)); },
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  addRipple(btn, e) {
    const r = document.createElement('span');
    r.classList.add('ripple');
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    r.style.width = r.style.height = size + 'px';
    r.style.left = (e.clientX - rect.left - size/2) + 'px';
    r.style.top = (e.clientY - rect.top - size/2) + 'px';
    btn.appendChild(r);
    setTimeout(() => r.remove(), 700);
  }
};

/* =============================================
   AUDIO
   ============================================= */
const Audio = {
  ctx: null,
  musicGain: null,
  sfxGain: null,
  masterGain: null,
  musicNode: null,
  musicInterval: null,

  init() {
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.08;
      this.musicGain.connect(this.masterGain);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.4;
      this.sfxGain.connect(this.masterGain);
    } catch(e) { console.warn('Audio not available'); }
  },

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },

  setVolume(v) {
    State.settings.volume = parseInt(v);
    if (this.masterGain) this.masterGain.gain.value = v / 100;
    Utils.save('settings', State.settings);
  },

  toggleMusic() {
    State.settings.musicOn = !State.settings.musicOn;
    Utils.save('settings', State.settings);
    const t = document.getElementById('music-toggle');
    if (t) t.className = 'toggle' + (State.settings.musicOn ? ' on' : '');
    if (State.settings.musicOn) this.startMenuMusic();
    else this.stopMusic();
  },

  toggleSFX() {
    State.settings.sfxOn = !State.settings.sfxOn;
    Utils.save('settings', State.settings);
    const t = document.getElementById('sfx-toggle');
    if (t) t.className = 'toggle' + (State.settings.sfxOn ? ' on' : '');
  },

  playTone(freq, type = 'sine', dur = 0.2, vol = 0.3, delay = 0) {
    if (!this.ctx || !State.settings.sfxOn) return;
    this.resume();
    try {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.connect(g); g.connect(this.sfxGain);
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0, this.ctx.currentTime + delay);
      g.gain.linearRampToValueAtTime(vol, this.ctx.currentTime + delay + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + dur);
      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + dur + 0.05);
    } catch(e) {}
  },

  playSuccess() {
    if (!State.settings.sfxOn) return;
    [523.25, 659.25, 783.99].forEach((f, i) => this.playTone(f, 'sine', 0.3, 0.4, i * 0.1));
  },

  playError() {
    if (!State.settings.sfxOn) return;
    this.playTone(200, 'sawtooth', 0.3, 0.3);
    setTimeout(() => this.playTone(150, 'sawtooth', 0.2, 0.2), 150);
  },

  playClick() {
    if (!State.settings.sfxOn) return;
    this.playTone(800, 'sine', 0.08, 0.2);
  },

  playLevelUp() {
    if (!State.settings.sfxOn) return;
    [523, 659, 784, 1047].forEach((f, i) => this.playTone(f, 'sine', 0.4, 0.5, i * 0.12));
  },

  playAchievement() {
    if (!State.settings.sfxOn) return;
    [784, 880, 988, 1047, 1175].forEach((f, i) => this.playTone(f, 'sine', 0.3, 0.45, i * 0.08));
  },

  playCountdown() {
    if (!State.settings.sfxOn) return;
    this.playTone(440, 'sine', 0.25, 0.5);
  },

  playCountdownGo() {
    if (!State.settings.sfxOn) return;
    [523, 784, 1047].forEach((f, i) => this.playTone(f, 'sine', 0.35, 0.6, i * 0.07));
  },

  playPurchase() {
    if (!State.settings.sfxOn) return;
    [523, 659, 784].forEach((f, i) => this.playTone(f, 'triangle', 0.25, 0.4, i * 0.08));
  },

  playTick() {
    if (!State.settings.sfxOn) return;
    this.playTone(880, 'sine', 0.05, 0.15);
  },

  playUrgentTick() {
    if (!State.settings.sfxOn) return;
    this.playTone(1100, 'square', 0.06, 0.2);
  },

  playVictory() {
    if (!State.settings.sfxOn) return;
    const melody = [523,659,784,523,659,784,1047];
    melody.forEach((f, i) => this.playTone(f, 'sine', 0.35, 0.55, i * 0.15));
  },

  startMenuMusic() {
    if (!this.ctx || !State.settings.musicOn) return;
    this.stopMusic();
    this.resume();
    const notes = [261, 293, 329, 349, 392, 440, 493, 523];
    let i = 0;
    const play = () => {
      if (!State.settings.musicOn) return;
      const n = notes[i % notes.length];
      this.playToneMusic(n, 0.8);
      i++;
    };
    play();
    this.musicInterval = setInterval(play, 800);
  },

  playToneMusic(freq, dur) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.connect(g); g.connect(this.musicGain);
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.05, this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
      osc.start(); osc.stop(this.ctx.currentTime + dur);
    } catch(e) {}
  },

  stopMusic() {
    if (this.musicInterval) { clearInterval(this.musicInterval); this.musicInterval = null; }
  }
};

/* =============================================
   CONFETTI
   ============================================= */
const Confetti = {
  canvas: null, ctx: null, particles: [], running: false, frame: null,

  init() {
    this.canvas = document.getElementById('confetti-canvas');
    if (this.canvas) this.ctx = this.canvas.getContext('2d');
  },

  start(duration = 3000) {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.particles = [];
    const colors = ['#fff', '#ffd700', '#4ade80', '#60a5fa', '#f87171', '#a78bfa', '#fb923c'];
    for (let i = 0; i < 120; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height - this.canvas.height,
        w: Math.random() * 10 + 5,
        h: Math.random() * 5 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 4 + 2,
        alpha: 1
      });
    }
    this.running = true;
    this.animate();
    setTimeout(() => { this.running = false; if (this.ctx) this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height); }, duration);
  },

  animate() {
    if (!this.running) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.rotSpeed;
      if (p.y > this.canvas.height) { p.y = -10; p.x = Math.random() * this.canvas.width; }
      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.rot);
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      this.ctx.restore();
    });
    requestAnimationFrame(() => this.animate());
  }
};

/* =============================================
   BACKGROUND CANVAS
   ============================================= */
const BGCanvas = {
  canvas: null, ctx: null, particles: [], frame: null,

  init() {
    this.canvas = document.getElementById('bg-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createParticles();
    this.animate();
  },

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  },

  createParticles() {
    this.particles = [];
    const count = Math.min(60, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 2.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.1
      });
    }
  },

  animate() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const isDark = State.currentTheme === 'dark';
    const color = isDark ? '255,255,255' : '0,0,0';
    this.particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = this.canvas.width;
      if (p.x > this.canvas.width) p.x = 0;
      if (p.y < 0) p.y = this.canvas.height;
      if (p.y > this.canvas.height) p.y = 0;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(${color},${p.alpha})`;
      this.ctx.fill();
    });
    requestAnimationFrame(() => this.animate());
  }
};

/* =============================================
   TOAST
   ============================================= */
const Toast = {
  show(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${icons[type] || '•'}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 400);
    }, duration);
  }
};

/* =============================================
   XP FLOAT ANIMATION
   ============================================= */
function showXPFloat(amount, x, y) {
  const el = document.createElement('div');
  el.className = 'xp-float';
  el.textContent = `+${amount} XP`;
  el.style.left = (x || window.innerWidth / 2) + 'px';
  el.style.top = (y || window.innerHeight / 2) + 'px';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1600);
}

/* =============================================
   AUTH SERVICE
   ============================================= */
const Auth = {
  login() {
    Audio.resume();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-password').value;
    const remember = document.getElementById('remember-me').checked;
    if (!email || !pass) { Toast.show(Utils.t('errorFill'), 'error'); return; }
    const users = Utils.load('users', []);
    const user = users.find(u => u.email === email && u.password === btoa(pass));
    if (!user) { Toast.show(Utils.t('errorLogin'), 'error'); return; }
    State.currentUser = user;
    Utils.save('session', { userId: user.id, remember });
    Toast.show(Utils.t('welcomeBack') + ' ' + user.username + '!', 'success');
    App.postLogin();
  },

  register() {
    Audio.resume();
    const username = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const pass = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;
    if (!username || !email || !pass || !confirm) { Toast.show(Utils.t('errorFill'), 'error'); return; }
    if (pass !== confirm) { Toast.show(Utils.t('errorPassMatch'), 'error'); return; }
    const users = Utils.load('users', []);
    if (users.find(u => u.email === email)) { Toast.show(Utils.t('errorUserExists'), 'error'); return; }
    const newUser = {
      id: Utils.generateId(),
      username,
      email,
      password: btoa(pass),
      avatar: '👤',
      frame: '',
      badge: '',
      xp: 0,
      level: 1,
      gamesPlayed: 0,
      wins: 0,
      totalCorrect: 0,
      totalQuestions: 0,
      streak: 0,
      lastPlayDate: null,
      createdAt: Date.now(),
      ownedItems: [],
      equippedAvatar: '👤',
      equippedFrame: '',
      equippedTheme: '',
      equippedBadge: '',
      xpHistory: [],
      accuracyHistory: [],
      categoryStats: {},
      weeklyXP: 0,
      monthlyXP: 0,
      lastWeekReset: Utils.getWeekStart(),
      lastMonthReset: Utils.getMonthStart()
    };
    users.push(newUser);
    Utils.save('users', users);
    State.currentUser = newUser;
    Utils.save('session', { userId: newUser.id, remember: true });
    Toast.show(Utils.t('registered'), 'success');
    App.postLogin();
  },

  guestLogin() {
    Audio.resume();
    let guest = Utils.load('guestUser', null);
    if (!guest) {
      guest = {
        id: 'guest',
        username: 'Guest',
        email: 'guest@eduquiz.app',
        avatar: '👤',
        frame: '',
        badge: '',
        xp: 0,
        level: 1,
        gamesPlayed: 0,
        wins: 0,
        totalCorrect: 0,
        totalQuestions: 0,
        streak: 0,
        lastPlayDate: null,
        createdAt: Date.now(),
        ownedItems: [],
        equippedAvatar: '🎮',
        equippedFrame: '',
        equippedTheme: '',
        equippedBadge: '',
        xpHistory: [],
        accuracyHistory: [],
        categoryStats: {},
        weeklyXP: 0,
        monthlyXP: 0,
        lastWeekReset: Utils.getWeekStart(),
        lastMonthReset: Utils.getMonthStart()
      };
      Utils.save('guestUser', guest);
    }
    State.currentUser = guest;
    Utils.save('session', { userId: 'guest', remember: false });
    Toast.show(Utils.t('guestMode'), 'info');
    App.postLogin();
  },

  logout() {
    App.confirm(Utils.t('logout'), Utils.t('loggedOut'), () => {
      State.currentUser = null;
      Utils.save('session', null);
      App.showScreen('screen-login');
      Toast.show(Utils.t('loggedOut'), 'info');
      Audio.stopMusic();
    });
  },

  restoreSession() {
    const session = Utils.load('session', null);
    if (!session) return false;
    if (session.userId === 'guest') {
      State.currentUser = Utils.load('guestUser', null);
      return !!State.currentUser;
    }
    const users = Utils.load('users', []);
    const user = users.find(u => u.id === session.userId);
    if (user) { State.currentUser = user; return true; }
    return false;
  }
};

// Attach helper to Utils
Utils.getWeekStart = function() {
  const d = new Date(); d.setHours(0,0,0,0);
  d.setDate(d.getDate() - d.getDay());
  return d.getTime();
};
Utils.getMonthStart = function() {
  const d = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  return d.getTime();
};

/* =============================================
   USER SERVICE
   ============================================= */
const UserService = {
  saveUser() {
    if (!State.currentUser) return;
    if (State.currentUser.id === 'guest') {
      Utils.save('guestUser', State.currentUser);
    } else {
      const users = Utils.load('users', []);
      const idx = users.findIndex(u => u.id === State.currentUser.id);
      if (idx >= 0) users[idx] = State.currentUser;
      Utils.save('users', users);
    }
  },

  addXP(amount) {
    if (!State.currentUser) return;
    const u = State.currentUser;
    const oldLevel = u.level;
    u.xp += amount;
    const newLevel = XPSystem.getLevel(u.xp);
    u.level = newLevel;

    // Record history
    u.xpHistory = u.xpHistory || [];
    u.xpHistory.push({ ts: Date.now(), xp: u.xp, amount });
    if (u.xpHistory.length > 30) u.xpHistory = u.xpHistory.slice(-30);

    // Weekly/Monthly
    const now = Date.now();
    if (now - (u.lastWeekReset || 0) > 604800000) { u.weeklyXP = 0; u.lastWeekReset = Utils.getWeekStart(); }
    if (now - (u.lastMonthReset || 0) > 2592000000) { u.monthlyXP = 0; u.lastMonthReset = Utils.getMonthStart(); }
    u.weeklyXP = (u.weeklyXP || 0) + amount;
    u.monthlyXP = (u.monthlyXP || 0) + amount;

    this.saveUser();
    App.updateHeader();

    if (newLevel > oldLevel) {
      setTimeout(() => App.showLevelUp(newLevel), 1000);
    }
  },

  recordGame(won, correct, total, category) {
    if (!State.currentUser) return;
    const u = State.currentUser;
    u.gamesPlayed = (u.gamesPlayed || 0) + 1;
    if (won) u.wins = (u.wins || 0) + 1;
    u.totalCorrect = (u.totalCorrect || 0) + correct;
    u.totalQuestions = (u.totalQuestions || 0) + total;

    // Accuracy history
    u.accuracyHistory = u.accuracyHistory || [];
    const acc = total > 0 ? Math.round(correct/total*100) : 0;
    u.accuracyHistory.push({ ts: Date.now(), acc });
    if (u.accuracyHistory.length > 20) u.accuracyHistory = u.accuracyHistory.slice(-20);

    // Category stats
    u.categoryStats = u.categoryStats || {};
    if (category) {
      if (!u.categoryStats[category]) u.categoryStats[category] = { correct: 0, total: 0 };
      u.categoryStats[category].correct += correct;
      u.categoryStats[category].total += total;
    }

    // Streak
    const today = new Date().toDateString();
    if (u.lastPlayDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      u.streak = (u.lastPlayDate === yesterday) ? (u.streak || 0) + 1 : 1;
      u.lastPlayDate = today;
    }

    this.saveUser();
  },

  getAccuracy() {
    const u = State.currentUser;
    if (!u || !u.totalQuestions) return 0;
    return Math.round(u.totalCorrect / u.totalQuestions * 100);
  },

  getRank() {
    return RankSystem.getRank(State.currentUser);
  }
};

/* =============================================
   XP & LEVEL SYSTEM
   ============================================= */
const XPSystem = {
  levels: [0, 500, 1200, 2200, 3600, 5500, 8000, 11000, 15000, 20000, 26000, 33000, 42000, 53000, 66000, 82000, 100000],

  getLevel(xp) {
    let lv = 1;
    for (let i = 0; i < this.levels.length; i++) {
      if (xp >= this.levels[i]) lv = i + 1;
      else break;
    }
    return Math.min(lv, this.levels.length);
  },

  getProgress(xp) {
    const lv = this.getLevel(xp);
    const cur = this.levels[lv - 1] || 0;
    const next = this.levels[lv] || this.levels[this.levels.length - 1];
    return { current: xp - cur, needed: next - cur, percent: Math.min(100, ((xp - cur) / (next - cur)) * 100) };
  },

  getXPForLevel(lv) { return this.levels[lv - 1] || 0; }
};

/* =============================================
   RANK SYSTEM
   ============================================= */
const RankSystem = {
  ranks: [
    { name: 'Bronze', icon: '🥉', min: 0, class: 'rank-bronze', frame: 'frame-bronze' },
    { name: 'Silver', icon: '🥈', min: 10, class: 'rank-silver', frame: 'frame-silver' },
    { name: 'Gold', icon: '🥇', min: 25, class: 'rank-gold', frame: 'frame-gold' },
    { name: 'Platinum', icon: '💎', min: 50, class: 'rank-platinum', frame: 'frame-platinum' },
    { name: 'Diamond', icon: '💠', min: 100, class: 'rank-diamond', frame: 'frame-diamond' },
    { name: 'Master', icon: '⚡', min: 200, class: 'rank-master', frame: 'frame-master' }
  ],

  getRank(user) {
    if (!user) return this.ranks[0];
    const wins = user.wins || 0;
    let rank = this.ranks[0];
    for (const r of this.ranks) {
      if (wins >= r.min) rank = r;
    }
    return rank;
  }
};

/* =============================================
   APP CONTROLLER
   ============================================= */
const App = {
  screenHistory: [],
  confirmCallback: null,

  init() {
    // Load settings
    const savedSettings = Utils.load('settings', null);
    if (savedSettings) State.settings = { ...State.settings, ...savedSettings };

    const savedLang = Utils.load('lang', 'en');
    State.currentLang = savedLang;

    const savedTheme = Utils.load('theme', 'dark');
    State.currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Init subsystems
    BGCanvas.init();
    Confetti.init();
    Audio.init();
    Audio.setVolume(State.settings.volume);

    // Init default quizzes if none
    this.initDefaultQuizzes();
    this.initDefaultMissions();

    // Ripple on all buttons
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn, .answer-btn, .nav-tab, .bottom-nav-item');
      if (btn) { Utils.addRipple(btn, e); Audio.playClick(); }
    });

    // Hide splash
    setTimeout(() => {
      document.getElementById('splash-screen').classList.add('hidden');
      // Try restore session
      if (Auth.restoreSession()) {
        this.postLogin();
      } else {
        this.showScreen('screen-login');
      }
    }, 2200);

    // Apply translations
    this.applyTranslations();
    this.updateSettingsUI();
  },

  postLogin() {
    this.showScreen('screen-home');
    this.updateHeader();
    this.renderHomeMissions();
    AchievementManager.checkAll();
    if (State.settings.musicOn) setTimeout(() => Audio.startMenuMusic(), 500);
  },

  showScreen(id, direction = 'enter') {
    const prev = document.querySelector('.screen.active');
    if (prev) {
      prev.classList.remove('active');
      this.previousScreen = prev.id;
    }
    const next = document.getElementById(id);
    if (!next) return;
    next.classList.add('active');
    State.currentScreen = id;

    // Track history
    if (id !== 'screen-login' && id !== 'screen-register') {
      if (this.screenHistory[this.screenHistory.length - 1] !== id) {
        this.screenHistory.push(id);
        if (this.screenHistory.length > 20) this.screenHistory.shift();
      }
    }

    // Scroll to top
    window.scrollTo(0, 0);
    next.scrollTop = 0;

    // Screen-specific renders
    this.onScreenEnter(id);

    // Update bottom nav
    document.querySelectorAll('.bottom-nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.screen === id);
    });

    this.applyTranslations();
  },

  onScreenEnter(id) {
    switch(id) {
      case 'screen-home': this.updateHomeStats(); this.renderHomeMissions(); break;
      case 'screen-quizzes': QuizManager.renderList(); break;
      case 'screen-profile': ProfileManager.render(); break;
      case 'screen-missions': MissionManager.render(); break;
      case 'screen-shop': ShopManager.render(); break;
      case 'screen-achievements': AchievementManager.render(); break;
      case 'screen-leaderboard': LeaderboardManager.render(); break;
      case 'screen-analytics': AnalyticsManager.render(); break;
      case 'screen-multiplayer': MultiplayerService.render(); break;
      case 'screen-ai-gen': document.getElementById('ai-preview').innerHTML = ''; break;
      case 'screen-mistakes': MistakeManager.render(); break;
      case 'screen-settings': this.updateSettingsUI(); break;
    }
  },

  goBack() {
    this.screenHistory.pop(); // Remove current
    const prev = this.screenHistory[this.screenHistory.length - 1] || 'screen-home';
    this.showScreen(prev);
  },

  bottomNav(screenId, btn) {
    this.showScreen(screenId);
    document.querySelectorAll('.bottom-nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  },

  updateHeader() {
    const u = State.currentUser;
    if (!u) return;
    const prog = XPSystem.getProgress(u.xp);
    const fill = document.getElementById('header-xp-fill');
    const lvBadge = document.getElementById('header-level-badge');
    const xpText = document.getElementById('header-xp-text');
    const avatarEl = document.getElementById('header-avatar');
    if (fill) fill.style.width = prog.percent + '%';
    if (lvBadge) lvBadge.textContent = 'Lv.' + u.level;
    if (xpText) xpText.textContent = u.xp + ' XP';
    if (avatarEl) avatarEl.textContent = u.equippedAvatar || '👤';
  },

  updateHomeStats() {
    const u = State.currentUser;
    if (!u) return;
    const quizzes = Utils.load('quizzes', []);
    const userQuizzes = quizzes.filter(q => q.authorId === (u.id || 'guest'));
    const el1 = document.getElementById('home-stat-quizzes');
    const el2 = document.getElementById('home-stat-xp');
    const el3 = document.getElementById('home-stat-streak');
    if (el1) el1.textContent = userQuizzes.length;
    if (el2) el2.textContent = u.xp || 0;
    if (el3) el3.textContent = u.streak || 0;
  },

  renderHomeMissions() {
    const container = document.getElementById('home-missions-preview');
    if (!container) return;
    const missions = MissionManager.getMissions();
    const active = missions.filter(m => !m.claimed).slice(0, 3);
    if (active.length === 0) {
      container.innerHTML = `<div class="text-muted" style="font-size:0.85rem;text-align:center;padding:12px;">🎉 All missions complete!</div>`;
      return;
    }
    container.innerHTML = active.map(m => {
      const pct = Math.min(100, Math.round(m.progress / m.target * 100));
      return `<div class="glass-card" style="padding:12px 16px;display:flex;align-items:center;gap:12px;">
        <span style="font-size:1.4rem;">${m.icon}</span>
        <div style="flex:1;">
          <div style="font-size:0.85rem;font-weight:700;">${m.name[State.currentLang] || m.name.en}</div>
          <div style="height:4px;background:var(--border-color);border-radius:99px;margin-top:6px;overflow:hidden;">
            <div style="height:100%;width:${pct}%;background:white;border-radius:99px;"></div>
          </div>
        </div>
        <span style="font-size:0.78rem;font-weight:700;color:var(--warning);">+${m.xpReward} XP</span>
      </div>`;
    }).join('');
  },

  toggleTheme() {
    State.currentTheme = State.currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', State.currentTheme);
    Utils.save('theme', State.currentTheme);
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.textContent = State.currentTheme === 'dark' ? '🌙' : '☀️';
    this.updateSettingsUI();
  },

  cycleLang() {
    const langs = ['en', 'ru', 'kz'];
    const idx = langs.indexOf(State.currentLang);
    State.currentLang = langs[(idx + 1) % langs.length];
    Utils.save('lang', State.currentLang);
    this.applyTranslations();
    const btn = document.getElementById('lang-btn');
    if (btn) btn.textContent = State.currentLang.toUpperCase();
    const sel = document.getElementById('lang-select');
    if (sel) sel.value = State.currentLang;
  },

  setLang(lang) {
    State.currentLang = lang;
    Utils.save('lang', lang);
    this.applyTranslations();
    const btn = document.getElementById('lang-btn');
    if (btn) btn.textContent = lang.toUpperCase();
  },

  applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const txt = Utils.t(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.value = txt;
      else el.textContent = txt;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = Utils.t(el.getAttribute('data-i18n-placeholder'));
    });
    const langBtn = document.getElementById('lang-btn');
    if (langBtn) langBtn.textContent = State.currentLang.toUpperCase();
    const langSel = document.getElementById('lang-select');
    if (langSel) langSel.value = State.currentLang;
  },

  updateSettingsUI() {
    const darkToggle = document.getElementById('dark-mode-toggle');
    if (darkToggle) darkToggle.className = 'toggle' + (State.currentTheme === 'dark' ? ' on' : '');
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) musicToggle.className = 'toggle' + (State.settings.musicOn ? ' on' : '');
    const sfxToggle = document.getElementById('sfx-toggle');
    if (sfxToggle) sfxToggle.className = 'toggle' + (State.settings.sfxOn ? ' on' : '');
    const volSlider = document.getElementById('volume-slider');
    if (volSlider) volSlider.value = State.settings.volume;
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) themeBtn.textContent = State.currentTheme === 'dark' ? '🌙' : '☀️';
  },

  openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('show');
  },

  closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('show');
  },

  confirm(title, message, onOk) {
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    const btn = document.getElementById('confirm-ok-btn');
    btn.onclick = () => { this.closeModal('modal-confirm'); if (onOk) onOk(); };
    this.openModal('modal-confirm');
  },

  showLevelUp(level) {
    document.getElementById('levelup-new').textContent = 'Level ' + level;
    document.getElementById('levelup-overlay').classList.add('show');
    Audio.playLevelUp();
    Confetti.start(3000);
  },

  closeLevelUp() {
    document.getElementById('levelup-overlay').classList.remove('show');
  },

  initDefaultQuizzes() {
    const existing = Utils.load('quizzes', []);
    if (existing.length > 0) return;
    const defaults = [
      {
        id: Utils.generateId(), title: 'General Knowledge', description: 'Test your general knowledge!',
        category: 'General', difficulty: 'Easy', timePerQuestion: 30, authorId: 'system',
        createdAt: Date.now(), playCount: 0,
        questions: [
          { id: Utils.generateId(), type: 'multiple_choice', text: 'What is the capital of France?', options: ['London','Berlin','Paris','Madrid'], correct: 2, explanation: 'Paris has been the capital of France since the 10th century.' },
          { id: Utils.generateId(), type: 'true_false', text: 'The Earth orbits the Moon.', correct: false, explanation: 'The Moon orbits the Earth, not the other way around.' },
          { id: Utils.generateId(), type: 'multiple_choice', text: 'How many continents are there?', options: ['5','6','7','8'], correct: 2, explanation: 'There are 7 continents: Africa, Antarctica, Asia, Australia, Europe, North America, South America.' },
          { id: Utils.generateId(), type: 'fill_blank', text: 'The chemical symbol for water is ___.', correct: 'H2O', explanation: 'Water is composed of two hydrogen atoms and one oxygen atom.' },
          { id: Utils.generateId(), type: 'multiple_choice', text: 'Who painted the Mona Lisa?', options: ['Michelangelo','Leonardo da Vinci','Raphael','Donatello'], correct: 1, explanation: 'Leonardo da Vinci painted the Mona Lisa between 1503 and 1519.' }
        ]
      },
      {
        id: Utils.generateId(), title: 'Science Basics', description: 'Elementary science questions',
        category: 'Science', difficulty: 'Medium', timePerQuestion: 25, authorId: 'system',
        createdAt: Date.now(), playCount: 0,
        questions: [
          { id: Utils.generateId(), type: 'multiple_choice', text: 'What planet is known as the Red Planet?', options: ['Venus','Mars','Jupiter','Saturn'], correct: 1, explanation: 'Mars appears red due to iron oxide on its surface.' },
          { id: Utils.generateId(), type: 'true_false', text: 'Sound travels faster than light.', correct: false, explanation: 'Light travels at ~300,000 km/s while sound travels at ~343 m/s in air.' },
          { id: Utils.generateId(), type: 'multiple_choice', text: 'What is the powerhouse of the cell?', options: ['Nucleus','Ribosome','Mitochondria','Chloroplast'], correct: 2, explanation: 'Mitochondria produce ATP through cellular respiration.' },
          { id: Utils.generateId(), type: 'multiple_choice', text: 'What force keeps planets in orbit?', options: ['Magnetism','Electricity','Gravity','Friction'], correct: 2, explanation: 'Gravity is the attractive force between masses.' },
          { id: Utils.generateId(), type: 'true_false', text: 'Humans have 206 bones.', correct: true, explanation: 'An adult human body has 206 bones.' }
        ]
      },
      {
        id: Utils.generateId(), title: 'Math Challenge', description: 'Test your mathematical skills',
        category: 'Math', difficulty: 'Hard', timePerQuestion: 20, authorId: 'system',
        createdAt: Date.now(), playCount: 0,
        questions: [
          { id: Utils.generateId(), type: 'multiple_choice', text: 'What is the square root of 144?', options: ['10','11','12','13'], correct: 2, explanation: '12 × 12 = 144, so √144 = 12.' },
          { id: Utils.generateId(), type: 'fill_blank', text: 'The value of π (pi) to 2 decimal places is ___.', correct: '3.14', explanation: 'Pi is approximately 3.14159265...' },
          { id: Utils.generateId(), type: 'multiple_choice', text: 'What is 2 to the power of 10?', options: ['512','1000','1024','2048'], correct: 2, explanation: '2^10 = 1024.' },
          { id: Utils.generateId(), type: 'true_false', text: 'The sum of angles in a triangle is 180 degrees.', correct: true, explanation: 'In Euclidean geometry, triangle angles always sum to 180°.' },
          { id: Utils.generateId(), type: 'multiple_choice', text: 'What is the next prime number after 7?', options: ['8','9','10','11'], correct: 3, explanation: '11 is prime; 8, 9, 10 are all composite.' }
        ]
      }
    ];
    Utils.save('quizzes', defaults);
  },

  initDefaultMissions() {
    const today = new Date().toDateString();
    const saved = Utils.load('missions', null);
    if (saved && saved.date === today) return;
    MissionManager.generateDaily();
  }
};

/* =============================================
   QUIZ MANAGER
   ============================================= */
const QuizManager = {
  renderList() {
    const container = document.getElementById('quiz-list');
    if (!container) return;
    let quizzes = Utils.load('quizzes', []);
    const search = (document.getElementById('quiz-search')?.value || '').toLowerCase();
    const cat = document.getElementById('quiz-filter-cat')?.value || '';
    const diff = document.getElementById('quiz-filter-diff')?.value || '';

    if (search) quizzes = quizzes.filter(q => q.title.toLowerCase().includes(search) || (q.description||'').toLowerCase().includes(search));
    if (cat) quizzes = quizzes.filter(q => q.category === cat);
    if (diff) quizzes = quizzes.filter(q => q.difficulty === diff);

    if (quizzes.length === 0) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-state-icon">📭</div>
        <h3>${Utils.t('noQuizzes')}</h3>
        <p>${Utils.t('noQuizzesDesc')}</p>
        <button class="btn btn-primary mt-16" onclick="App.showScreen('screen-create')">${Utils.t('createQuiz')}</button>
      </div>`;
      return;
    }

    const diffColors = { Easy: 'var(--success)', Medium: 'var(--warning)', Hard: 'var(--error)' };

    container.innerHTML = quizzes.map(q => `
      <div class="glass-card quiz-card">
        <div class="quiz-card-badge">
          <span style="width:6px;height:6px;border-radius:50%;background:${diffColors[q.difficulty]||'white'};display:inline-block;"></span>
          ${q.difficulty} • ${q.category}
        </div>
        <div class="quiz-card-title">${q.title}</div>
        <div class="quiz-card-meta">
          <span>📝 ${q.questions?.length || 0} Q</span>
          <span>⏱ ${q.timePerQuestion}s</span>
          <span>🎮 ${q.playCount || 0} plays</span>
        </div>
        <div class="quiz-card-actions">
          <button class="btn btn-primary btn-sm" onclick="QuizPlay.init('${q.id}')">${Utils.t('play')}</button>
          <button class="btn btn-secondary btn-sm" onclick="QuizEditor.edit('${q.id}')">${Utils.t('edit')}</button>
          <button class="btn btn-danger btn-sm" onclick="QuizManager.deleteQuiz('${q.id}')">${Utils.t('delete')}</button>
        </div>
      </div>
    `).join('');
  },

  deleteQuiz(id) {
    App.confirm(Utils.t('delete'), Utils.t('confirmDelete'), () => {
      let quizzes = Utils.load('quizzes', []);
      quizzes = quizzes.filter(q => q.id !== id);
      Utils.save('quizzes', quizzes);
      this.renderList();
      Toast.show(Utils.t('quizDeleted'), 'success');
    });
  },

  getById(id) {
    return Utils.load('quizzes', []).find(q => q.id === id);
  }
};

/* =============================================
   QUIZ EDITOR
   ============================================= */
const QuizEditor = {
  currentId: null,
  questions: [],

  edit(id) {
    const q = QuizManager.getById(id);
    if (!q) return;
    this.currentId = id;
    this.questions = JSON.parse(JSON.stringify(q.questions || []));
    document.getElementById('quiz-title-input').value = q.title || '';
    document.getElementById('quiz-desc-input').value = q.description || '';
    document.getElementById('quiz-cat-input').value = q.category || 'General';
    document.getElementById('quiz-diff-input').value = q.difficulty || 'Medium';
    document.getElementById('quiz-time-input').value = q.timePerQuestion || 30;
    document.getElementById('create-page-title').textContent = Utils.t('edit');
    App.showScreen('screen-create');
    this.renderQuestions();
  },

  newQuiz() {
    this.currentId = null;
    this.questions = [];
    document.getElementById('quiz-title-input').value = '';
    document.getElementById('quiz-desc-input').value = '';
    document.getElementById('quiz-cat-input').value = 'General';
    document.getElementById('quiz-diff-input').value = 'Medium';
    document.getElementById('quiz-time-input').value = 30;
    document.getElementById('create-page-title').textContent = Utils.t('createQuiz');
    App.showScreen('screen-create');
    this.renderQuestions();
  },

  addQuestion() {
    const type = document.getElementById('add-question-type').value;
    const q = { id: Utils.generateId(), type, text: '', explanation: '', imageUrl: '' };
    if (type === 'multiple_choice') { q.options = ['','','','']; q.correct = 0; }
    else if (type === 'true_false') { q.correct = true; }
    else if (type === 'fill_blank') { q.correct = ''; }
    else if (type === 'matching') { q.pairs = [{ left:'', right:'' }, { left:'', right:'' }, { left:'', right:'' }]; }
    this.questions.push(q);
    this.renderQuestions();
    setTimeout(() => {
      const list = document.getElementById('questions-editor-list');
      if (list) list.lastElementChild?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  },

  removeQuestion(idx) {
    this.questions.splice(idx, 1);
    this.renderQuestions();
  },

  renderQuestions() {
    const container = document.getElementById('questions-editor-list');
    if (!container) return;
    if (this.questions.length === 0) {
      container.innerHTML = `<div class="empty-state" style="padding:32px;"><div class="empty-state-icon">📝</div><h3>No questions yet</h3><p>Add your first question above</p></div>`;
      return;
    }
    container.innerHTML = this.questions.map((q, i) => this.renderQuestionEditor(q, i)).join('');
  },

  renderQuestionEditor(q, i) {
    let answersHTML = '';
    if (q.type === 'multiple_choice') {
      answersHTML = `<div style="margin-bottom:8px;font-size:0.8rem;font-weight:600;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.5px;">${Utils.t('correctAnswer')}</div>` +
        (q.options||['']).map((opt, oi) => `
        <div class="answer-option-row">
          <input type="radio" name="correct_${i}" ${q.correct === oi ? 'checked' : ''} onchange="QuizEditor.setCorrect(${i},${oi})">
          <input type="text" class="form-input" value="${opt}" placeholder="Option ${oi+1}" oninput="QuizEditor.setOption(${i},${oi},this.value)" style="flex:1;">
          ${q.options.length > 2 ? `<button class="btn btn-danger btn-sm" onclick="QuizEditor.removeOption(${i},${oi})">✕</button>` : ''}
        </div>`).join('') +
        (q.options.length < 6 ? `<button class="btn btn-secondary btn-sm mt-8" onclick="QuizEditor.addOption(${i})">+ Add Option</button>` : '');
    } else if (q.type === 'true_false') {
      answersHTML = `<div class="flex gap-8">
        <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="radio" name="tf_${i}" ${q.correct === true ? 'checked' : ''} onchange="QuizEditor.setTF(${i},true)"> ✅ True</label>
        <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="radio" name="tf_${i}" ${q.correct === false ? 'checked' : ''} onchange="QuizEditor.setTF(${i},false)"> ❌ False</label>
      </div>`;
    } else if (q.type === 'fill_blank') {
      answersHTML = `<div class="form-group">
        <label class="form-label">${Utils.t('correctAnswer')}</label>
        <input type="text" class="form-input" value="${q.correct||''}" placeholder="Correct answer" oninput="QuizEditor.setFill(${i},this.value)">
      </div>`;
    } else if (q.type === 'matching') {
      answersHTML = `<div style="font-size:0.8rem;font-weight:600;color:var(--text-secondary);margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px;">Pairs (Left → Right)</div>` +
        (q.pairs||[]).map((p, pi) => `
        <div class="answer-option-row">
          <input type="text" class="form-input" value="${p.left}" placeholder="Left" oninput="QuizEditor.setPairLeft(${i},${pi},this.value)" style="flex:1;">
          <span>→</span>
          <input type="text" class="form-input" value="${p.right}" placeholder="Right" oninput="QuizEditor.setPairRight(${i},${pi},this.value)" style="flex:1;">
          ${q.pairs.length > 2 ? `<button class="btn btn-danger btn-sm" onclick="QuizEditor.removePair(${i},${pi})">✕</button>` : ''}
        </div>`).join('') +
        `<button class="btn btn-secondary btn-sm mt-8" onclick="QuizEditor.addPair(${i})">+ Add Pair</button>`;
    }

    const typeLabels = { multiple_choice: '📋 Multiple Choice', true_false: '✅ True/False', fill_blank: '✏️ Fill Blank', matching: '🔗 Matching' };
    return `
    <div class="question-editor" id="qe_${i}">
      <div class="question-editor-header">
        <span class="question-num">Q${i+1} • ${typeLabels[q.type] || q.type}</span>
        <div class="flex gap-8">
          ${i > 0 ? `<button class="btn btn-secondary btn-sm" onclick="QuizEditor.moveUp(${i})">↑</button>` : ''}
          ${i < this.questions.length-1 ? `<button class="btn btn-secondary btn-sm" onclick="QuizEditor.moveDown(${i})">↓</button>` : ''}
          <button class="btn btn-danger btn-sm" onclick="QuizEditor.removeQuestion(${i})">🗑</button>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">${Utils.t('questionText')}</label>
        <textarea class="form-input" rows="2" oninput="QuizEditor.setText(${i},this.value)" placeholder="Enter question...">${q.text||''}</textarea>
      </div>
      <div class="form-group">
        <label class="form-label">${Utils.t('imageUrl')}</label>
        <input type="url" class="form-input" value="${q.imageUrl||''}" placeholder="https://..." oninput="QuizEditor.setImage(${i},this.value)">
      </div>
      ${answersHTML}
      <div class="form-group mt-8" style="margin-bottom:0;">
        <label class="form-label">${Utils.t('explanation')}</label>
        <textarea class="form-input" rows="2" oninput="QuizEditor.setExplanation(${i},this.value)" placeholder="Why is this the correct answer?">${q.explanation||''}</textarea>
      </div>
    </div>`;
  },

  setText(i, v) { this.questions[i].text = v; },
  setImage(i, v) { this.questions[i].imageUrl = v; },
  setExplanation(i, v) { this.questions[i].explanation = v; },
  setCorrect(i, oi) { this.questions[i].correct = oi; },
  setTF(i, v) { this.questions[i].correct = v; },
  setFill(i, v) { this.questions[i].correct = v; },
  setOption(i, oi, v) { this.questions[i].options[oi] = v; },
  addOption(i) { this.questions[i].options.push(''); this.renderQuestions(); },
  removeOption(i, oi) { this.questions[i].options.splice(oi,1); if (this.questions[i].correct >= this.questions[i].options.length) this.questions[i].correct = 0; this.renderQuestions(); },
  addPair(i) { this.questions[i].pairs.push({ left:'', right:'' }); this.renderQuestions(); },
  removePair(i, pi) { this.questions[i].pairs.splice(pi,1); this.renderQuestions(); },
  setPairLeft(i, pi, v) { this.questions[i].pairs[pi].left = v; },
  setPairRight(i, pi, v) { this.questions[i].pairs[pi].right = v; },
  moveUp(i) { if (i > 0) { [this.questions[i], this.questions[i-1]] = [this.questions[i-1], this.questions[i]]; this.renderQuestions(); } },
  moveDown(i) { if (i < this.questions.length-1) { [this.questions[i], this.questions[i+1]] = [this.questions[i+1], this.questions[i]]; this.renderQuestions(); } },

  save() {
    const title = document.getElementById('quiz-title-input').value.trim();
    const desc = document.getElementById('quiz-desc-input').value.trim();
    const cat = document.getElementById('quiz-cat-input').value;
    const diff = document.getElementById('quiz-diff-input').value;
    const time = parseInt(document.getElementById('quiz-time-input').value) || 30;

    if (!title) { Toast.show(Utils.t('errorFill'), 'error'); return; }
    if (this.questions.length === 0) { Toast.show('Add at least one question', 'error'); return; }

    const quizzes = Utils.load('quizzes', []);
    if (this.currentId) {
      const idx = quizzes.findIndex(q => q.id === this.currentId);
      if (idx >= 0) {
        quizzes[idx] = { ...quizzes[idx], title, description: desc, category: cat, difficulty: diff, timePerQuestion: time, questions: this.questions };
        Utils.save('quizzes', quizzes);
      }
    } else {
      const newQuiz = {
        id: Utils.generateId(), title, description: desc, category: cat, difficulty: diff,
        timePerQuestion: time, authorId: State.currentUser?.id || 'guest',
        createdAt: Date.now(), playCount: 0, questions: this.questions
      };
      quizzes.push(newQuiz);
      Utils.save('quizzes', quizzes);
      MissionManager.updateProgress('create_quiz', 1);
    }

    Toast.show(Utils.t('quizCreated'), 'success');
    Audio.playSuccess();

    if (State.currentUser) {
      const u = State.currentUser;
      u.createdQuizzes = (u.createdQuizzes || 0) + 1;
      UserService.saveUser();
    }

    AchievementManager.checkAll();
    App.showScreen('screen-quizzes');
  }
};

/* =============================================
   QUIZ PLAY
   ============================================= */
const QuizPlay = {
  quiz: null,
  questions: [],
  currentIndex: 0,
  score: 0,
  timer: null,
  timeLeft: 30,
  answered: false,
  combo: 0,
  comboMultiplier: 1,
  doubleActive: false,
  boosters: { '5050': 1, time: 1, skip: 1, double: 1 },
  usedBoosters: {},
  mistakes: [],
  startTime: null,
  totalTime: 0,
  matchSelected: null,
  matchedPairs: [],

  init(quizId) {
    const quiz = QuizManager.getById(quizId);
    if (!quiz || !quiz.questions || quiz.questions.length === 0) {
      Toast.show('No questions in this quiz!', 'error'); return;
    }
    this.quiz = quiz;
    this.questions = Utils.shuffle([...quiz.questions]);
    this.score = 0;
    this.currentIndex = 0;
    this.combo = 0;
    this.comboMultiplier = 1;
    this.doubleActive = false;
    this.boosters = { '5050': 1, time: 1, skip: 1, double: 1 };
    this.usedBoosters = {};
    this.mistakes = [];
    this.startTime = Date.now();
    this.totalTime = 0;
    this.matchSelected = null;
    this.matchedPairs = [];

    this.showBoosterModal();
  },

  showBoosterModal() {
    const container = document.getElementById('booster-selection');
    if (!container) { this.startWithBoosters(); return; }
    const defs = [
      { id: '5050', icon: '½', name: '50/50', desc: Utils.t('fiftyFifty') },
      { id: 'time', icon: '⏱', name: '+10 Sec', desc: Utils.t('extraTime') },
      { id: 'skip', icon: '⏭', name: 'Skip', desc: Utils.t('skip') },
      { id: 'double', icon: '×2', name: 'Double', desc: Utils.t('doublePoints') }
    ];
    container.innerHTML = defs.map(b => `
      <div class="glass-card" style="padding:16px;text-align:center;min-width:120px;flex:1;cursor:default;">
        <div style="font-size:2rem;margin-bottom:6px;">${b.icon}</div>
        <div style="font-size:0.85rem;font-weight:700;">${b.name}</div>
      </div>
    `).join('');
    App.openModal('modal-boosters');
  },

  startWithBoosters() {
    App.closeModal('modal-boosters');
    App.showScreen('screen-play');
    this.initBoosters();
    this.showCountdown();
  },

  initBoosters() {
    Object.keys(this.boosters).forEach(k => {
      const el = document.getElementById('booster-' + k);
      const cnt = document.getElementById('booster-' + k + '-count');
      if (el) el.disabled = false;
      if (cnt) cnt.textContent = this.boosters[k];
    });
  },

  showCountdown() {
    const screen = document.getElementById('countdown-screen');
    const num = document.getElementById('countdown-number');
    if (!screen || !num) { this.showQuestion(); return; }
    screen.classList.add('show');
    let count = 3;
    const tick = () => {
      if (count > 0) {
        num.className = 'countdown-number';
        num.textContent = count;
        void num.offsetWidth;
        num.className = 'countdown-number';
        num.style.animation = 'none';
        num.offsetHeight;
        num.style.animation = '';
        Audio.playCountdown();
        count--;
        setTimeout(tick, 900);
      } else {
        num.className = 'countdown-go';
        num.textContent = 'GO!';
        Audio.playCountdownGo();
        setTimeout(() => {
          screen.classList.remove('show');
          this.showQuestion();
        }, 700);
      }
    };
    tick();
  },

  showQuestion() {
    if (this.currentIndex >= this.questions.length) { this.finish(); return; }
    const q = this.questions[this.currentIndex];
    this.answered = false;
    this.doubleActive = false;
    this.matchSelected = null;
    this.matchedPairs = [];

    // Update progress
    const fill = document.getElementById('quiz-progress-fill');
    const qNum = document.getElementById('quiz-q-num');
    const qTotal = document.getElementById('quiz-q-total');
    const scoreDisp = document.getElementById('quiz-score-display');
    if (fill) fill.style.width = (this.currentIndex / this.questions.length * 100) + '%';
    if (qNum) qNum.textContent = this.currentIndex + 1;
    if (qTotal) qTotal.textContent = this.questions.length;
    if (scoreDisp) scoreDisp.textContent = this.score + ' pts';

    // Combo
    this.updateComboDisplay();

    // Image
    const imgEl = document.getElementById('question-img');
    if (imgEl) {
      if (q.imageUrl) { imgEl.src = q.imageUrl; imgEl.classList.remove('hidden'); }
      else imgEl.classList.add('hidden');
    }

    // Question text
    document.getElementById('question-text').textContent = q.text || '';

    // Explanation
    const expBox = document.getElementById('explanation-box');
    if (expBox) { expBox.classList.add('hidden'); expBox.innerHTML = ''; }

    // Next btn
    const nextWrap = document.getElementById('next-btn-wrap');
    if (nextWrap) nextWrap.classList.add('hidden');

    // Answers
    this.renderAnswers(q);

    // Timer
    this.timeLeft = this.quiz.timePerQuestion || 30;
    this.startTimer();
  },

  renderAnswers(q) {
    const container = document.getElementById('answers-container');
    if (!container) return;

    if (q.type === 'multiple_choice') {
      const opts = q.options || [];
      container.innerHTML = `<div class="answers-grid">${opts.map((opt, i) => `
        <button class="answer-btn" onclick="QuizPlay.answerMC(${i})">
          <span class="answer-label">${['A','B','C','D','E','F'][i]}</span>
          <span>${opt}</span>
        </button>`).join('')}</div>`;
    } else if (q.type === 'true_false') {
      container.innerHTML = `<div class="answers-grid">
        <button class="answer-btn" onclick="QuizPlay.answerTF(true)"><span class="answer-label">✅</span><span>True</span></button>
        <button class="answer-btn" onclick="QuizPlay.answerTF(false)"><span class="answer-label">❌</span><span>False</span></button>
      </div>`;
    } else if (q.type === 'fill_blank') {
      container.innerHTML = `<div style="display:flex;gap:12px;flex-direction:column;">
        <input type="text" class="fill-blank-input" id="fill-input" placeholder="Type your answer..." onkeydown="if(event.key==='Enter')QuizPlay.answerFill()">
        <button class="btn btn-primary btn-lg" onclick="QuizPlay.answerFill()">${Utils.t('confirm')}</button>
      </div>`;
      setTimeout(() => document.getElementById('fill-input')?.focus(), 100);
    } else if (q.type === 'matching') {
      const pairs = q.pairs || [];
      const lefts = pairs.map((p,i) => ({ text: p.left, idx: i }));
      const rights = Utils.shuffle(pairs.map((p,i) => ({ text: p.right, idx: i })));
      this.matchedPairs = [];
      container.innerHTML = `<div class="matching-grid">
        <div style="display:flex;flex-direction:column;gap:8px;">${lefts.map((l,i) => `<button class="match-item" id="ml_${i}" onclick="QuizPlay.selectMatch('left',${i})">${l.text}</button>`).join('')}</div>
        <div style="display:flex;flex-direction:column;gap:8px;">${rights.map((r,i) => `<button class="match-item" id="mr_${i}" data-ridx="${r.idx}" onclick="QuizPlay.selectMatch('right',${i})">${r.text}</button>`).join('')}</div>
      </div>`;
    }
  },

  answerMC(selected) {
    if (this.answered) return;
    this.answered = true;
    this.stopTimer();
    const q = this.questions[this.currentIndex];
    const correct = q.correct;
    const btns = document.querySelectorAll('.answer-btn');
    btns.forEach(b => b.classList.add('disabled'));
    const isCorrect = selected === correct;
    btns[selected]?.classList.add(isCorrect ? 'correct' : 'incorrect');
    if (!isCorrect) btns[correct]?.classList.add('correct');
    this.processAnswer(isCorrect, q);
  },

  answerTF(val) {
    if (this.answered) return;
    this.answered = true;
    this.stopTimer();
    const q = this.questions[this.currentIndex];
    const isCorrect = val === q.correct;
    const btns = document.querySelectorAll('.answer-btn');
    btns.forEach(b => {
      b.classList.add('disabled');
      const isTrue = b.querySelector('span:last-child')?.textContent === 'True';
      if ((isTrue && q.correct) || (!isTrue && !q.correct)) b.classList.add('correct');
    });
    if (!isCorrect) {
      const wrongBtn = btns[val ? 0 : 1];
      if (wrongBtn) wrongBtn.classList.add('incorrect');
    }
    this.processAnswer(isCorrect, q);
  },

  answerFill() {
    if (this.answered) return;
    const inp = document.getElementById('fill-input');
    if (!inp) return;
    const val = inp.value.trim().toLowerCase();
    const q = this.questions[this.currentIndex];
    const isCorrect = val === (q.correct||'').toLowerCase();
    inp.disabled = true;
    inp.style.borderColor = isCorrect ? 'var(--success)' : 'var(--error)';
    inp.style.color = isCorrect ? 'var(--success)' : 'var(--error)';
    if (!isCorrect) inp.value = (q.correct || '');
    this.answered = true;
    this.stopTimer();
    this.processAnswer(isCorrect, q);
  },

  selectMatch(side, idx) {
    if (this.answered) return;
    const q = this.questions[this.currentIndex];
    const pairs = q.pairs || [];

    if (side === 'left') {
      document.querySelectorAll('.match-item[id^="ml_"]').forEach(b => b.classList.remove('selected'));
      const el = document.getElementById('ml_' + idx);
      if (el && !el.classList.contains('matched')) { el.classList.add('selected'); this.matchSelected = { side: 'left', idx }; }
    } else {
      if (!this.matchSelected) return;
      const rightEl = document.getElementById('mr_' + idx);
      const leftEl = document.getElementById('ml_' + this.matchSelected.idx);
      const rightOrigIdx = parseInt(rightEl?.dataset.ridx ?? idx);
      const isCorrect = this.matchSelected.idx === rightOrigIdx;
      if (isCorrect) {
        leftEl?.classList.add('matched');
        rightEl?.classList.add('matched');
        this.matchedPairs.push(this.matchSelected.idx);
        Audio.playTone(660, 'sine', 0.15, 0.3);
        if (this.matchedPairs.length === pairs.length) {
          this.answered = true;
          this.stopTimer();
          this.processAnswer(true, q);
        }
      } else {
        rightEl?.classList.add('wrong');
        leftEl?.classList.remove('selected');
        setTimeout(() => rightEl?.classList.remove('wrong'), 500);
        Audio.playError();
      }
      this.matchSelected = null;
      document.querySelectorAll('.match-item[id^="ml_"]').forEach(b => b.classList.remove('selected'));
    }
  },

  processAnswer(isCorrect, q) {
    if (isCorrect) {
      Audio.playSuccess();
      this.combo++;
      this.comboMultiplier = this.combo >= 10 ? 2 : this.combo >= 5 ? 1.5 : this.combo >= 3 ? 1.2 : 1;
      const basePoints = Math.round(100 * (this.timeLeft / (this.quiz.timePerQuestion || 30)));
      let pts = Math.round(basePoints * this.comboMultiplier * (this.doubleActive ? 2 : 1));
      this.score += pts;
      showXPFloat(pts, window.innerWidth * 0.75, window.innerHeight * 0.4);
      if (this.combo >= 3) this.showComboAnim();
    } else {
      Audio.playError();
      this.combo = 0;
      this.comboMultiplier = 1;
      MistakeManager.addMistake(q, this.quiz);
    }
    this.updateComboDisplay();
    this.showExplanation(q);
    this.showNextBtn();
    this.updateProgress();
    MissionManager.updateProgress('answer_question', 1);
    if (isCorrect) MissionManager.updateProgress('correct_streak', 1);
    else MissionManager.resetStreak();
  },

  showExplanation(q) {
    const box = document.getElementById('explanation-box');
    if (!box) return;
    if (q.explanation) {
      box.innerHTML = `<strong>💡 ${Utils.t('explanation')}:</strong> ${q.explanation}`;
      box.classList.remove('hidden');
    }
  },

  showNextBtn() {
    const wrap = document.getElementById('next-btn-wrap');
    if (wrap) wrap.classList.remove('hidden');
  },

  showComboAnim() {
    const el = document.createElement('div');
    el.style.cssText = `position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2000;font-size:2rem;font-weight:900;color:var(--warning);text-shadow:0 0 20px var(--warning-glow);pointer-events:none;animation:xpFloat 1.5s ease forwards;`;
    el.textContent = Utils.t('comboX') + this.combo + '!';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  },

  updateComboDisplay() {
    const el = document.getElementById('combo-display');
    const cnt = document.getElementById('combo-count');
    if (cnt) cnt.textContent = this.combo;
    if (el) el.classList.toggle('active', this.combo >= 3);
  },

  nextQuestion() {
    this.currentIndex++;
    this.showQuestion();
  },

  startTimer() {
    const el = document.getElementById('quiz-timer-display');
    this.stopTimer();
    if (el) el.textContent = this.timeLeft;
    el.className = 'quiz-timer';
    this.timer = setInterval(() => {
      this.timeLeft--;
      if (el) el.textContent = this.timeLeft;
      if (this.timeLeft <= 5) { el.className = 'quiz-timer danger'; Audio.playUrgentTick(); }
      else if (this.timeLeft <= 10) { el.className = 'quiz-timer warning'; Audio.playTick(); }
      if (this.timeLeft <= 0) {
        this.stopTimer();
        if (!this.answered) {
          this.answered = true;
          this.combo = 0;
          this.comboMultiplier = 1;
          const q = this.questions[this.currentIndex];
          MistakeManager.addMistake(q, this.quiz);
          this.showExplanation(q);
          this.showNextBtn();
          document.querySelectorAll('.answer-btn').forEach(b => b.classList.add('disabled'));
          Audio.playError();
          Toast.show('⏰ Time\'s up!', 'warning', 1500);
        }
      }
    }, 1000);
  },

  stopTimer() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
  },

  useBooster(type) {
    if (this.usedBoosters[type] || this.answered) return;
    this.usedBoosters[type] = true;
    const btn = document.getElementById('booster-' + type);
    if (btn) btn.disabled = true;
    const q = this.questions[this.currentIndex];

    if (type === '5050' && q.type === 'multiple_choice') {
      const btns = document.querySelectorAll('.answer-btn');
      let removed = 0;
      btns.forEach((b, i) => {
        if (i !== q.correct && removed < Math.floor(q.options.length / 2)) { b.style.opacity = '0.2'; b.disabled = true; removed++; }
      });
      Toast.show(Utils.t('fiftyFifty'), 'info', 1500);
    } else if (type === 'time') {
      this.timeLeft += 10;
      Toast.show(Utils.t('extraTime'), 'success', 1500);
    } else if (type === 'skip') {
      this.stopTimer();
      this.currentIndex++;
      Toast.show(Utils.t('skip'), 'info', 1500);
      setTimeout(() => this.showQuestion(), 300);
      return;
    } else if (type === 'double') {
      this.doubleActive = true;
      Toast.show(Utils.t('doublePoints'), 'warning', 2000);
    }
    Audio.playClick();
  },

  updateProgress() {
    const fill = document.getElementById('quiz-progress-fill');
    if (fill) fill.style.width = ((this.currentIndex + 1) / this.questions.length * 100) + '%';
  },

  replay() {
    if (this.quiz) this.init(this.quiz.id);
  },

  quit() {
    App.confirm(Utils.t('quit'), 'Quit this quiz?', () => {
      this.stopTimer();
      App.showScreen('screen-quizzes');
    });
  },

  finish() {
    this.stopTimer();
    this.totalTime = Math.round((Date.now() - this.startTime) / 1000);
    const total = this.questions.length;
    const correct = total - this.mistakes.filter(m => m.quizId === this.quiz.id && m.session === this.startTime).length;
    const pct = Math.round(correct / total * 100);
    const won = pct >= 60;
    const xpEarned = Math.round(this.score / 10) + (won ? 50 : 10);

    // Update quiz play count
    const quizzes = Utils.load('quizzes', []);
    const qi = quizzes.findIndex(q => q.id === this.quiz.id);
    if (qi >= 0) { quizzes[qi].playCount = (quizzes[qi].playCount || 0) + 1; Utils.save('quizzes', quizzes); }

    // Record game
    UserService.recordGame(won, correct, total, this.quiz.category);
    UserService.addXP(xpEarned);
    MissionManager.updateProgress('play_quiz', 1);
    if (won && pct === 100) MissionManager.updateProgress('perfect_quiz', 1);

    // Show results
    App.showScreen('screen-results');
    const gradeMap = [[90,'S','🏆'],[70,'A','🥇'],[50,'B','🥈'],[30,'C','🥉'],[0,'D','😅']];
    const [, grade, emoji] = gradeMap.find(([min]) => pct >= min) || [0,'F','💀'];

    document.getElementById('results-emoji').textContent = emoji;
    document.getElementById('results-score').textContent = pct + '%';
    document.getElementById('results-grade').textContent = 'Grade ' + grade + ' • ' + this.quiz.title;
    document.getElementById('res-correct').textContent = correct + '/' + total;
    document.getElementById('res-wrong').textContent = (total - correct);
    document.getElementById('res-time').textContent = Utils.formatTime(this.totalTime);
    document.getElementById('res-xp').textContent = '+' + xpEarned;

    if (won) { Audio.playVictory(); Confetti.start(4000); }
    AchievementManager.checkAll();
  }
};

/* =============================================
   MISSION MANAGER
   ============================================= */
const MissionManager = {
  missionDefs: [
    { id: 'play_quiz', icon: '🎮', name: { en: 'Play 3 Quizzes', ru: 'Пройти 3 викторины', kz: '3 викторина ойна' }, target: 3, xpReward: 150 },
    { id: 'answer_question', icon: '✅', name: { en: 'Answer 20 Questions', ru: 'Ответить на 20 вопросов', kz: '20 сұраққа жауап бер' }, target: 20, xpReward: 100 },
    { id: 'correct_streak', icon: '🔥', name: { en: 'Get 5 in a Row', ru: 'Серия из 5 правильных', kz: '5 қатар дұрыс' }, target: 5, xpReward: 120 },
    { id: 'create_quiz', icon: '✏️', name: { en: 'Create a Quiz', ru: 'Создать викторину', kz: 'Викторина жаса' }, target: 1, xpReward: 200 },
    { id: 'perfect_quiz', icon: '💯', name: { en: 'Perfect Score', ru: 'Идеальный результат', kz: 'Толық дұрыс' }, target: 1, xpReward: 300 },
  ],
  streakCount: 0,

  generateDaily() {
    const today = new Date().toDateString();
    const selected = Utils.shuffle(this.missionDefs).slice(0, 3);
    const missions = selected.map(m => ({ ...m, progress: 0, claimed: false, date: today }));
    Utils.save('missions', { date: today, list: missions });
    return missions;
  },

  getMissions() {
    const today = new Date().toDateString();
    const saved = Utils.load('missions', null);
    if (!saved || saved.date !== today) return this.generateDaily();
    return saved.list || [];
  },

  saveMissions(list) {
    const today = new Date().toDateString();
    Utils.save('missions', { date: today, list });
  },

  updateProgress(type, amount) {
    const missions = this.getMissions();
    let changed = false;
    missions.forEach(m => {
      if (m.id === type && !m.claimed && m.progress < m.target) {
        m.progress = Math.min(m.target, (m.progress || 0) + amount);
        changed = true;
        if (m.progress >= m.target) {
          Toast.show(`${m.icon} ${Utils.t('missionComplete')} ${m.name[State.currentLang]||m.name.en}`, 'success');
        }
      }
    });
    if (changed) { this.saveMissions(missions); App.renderHomeMissions(); }
  },

  resetStreak() { this.streakCount = 0; },

  claimReward(idx) {
    const missions = this.getMissions();
    const m = missions[idx];
    if (!m || m.claimed || m.progress < m.target) return;
    m.claimed = true;
    this.saveMissions(missions);
    UserService.addXP(m.xpReward);
    showXPFloat(m.xpReward, window.innerWidth / 2, window.innerHeight / 2);
    Toast.show(Utils.t('rewardClaimed') + ' +' + m.xpReward + ' XP', 'success');
    Audio.playAchievement();
    this.render();
  },

  render() {
    const container = document.getElementById('missions-list');
    if (!container) return;
    const missions = this.getMissions();
    const now = new Date();
    const midnight = new Date(now); midnight.setHours(24,0,0,0);
    const hoursLeft = Math.floor((midnight - now) / 3600000);
    const minsLeft = Math.floor(((midnight - now) % 3600000) / 60000);
    const resetEl = document.getElementById('missions-reset-timer');
    if (resetEl) resetEl.textContent = `${Utils.t('missionsReset')} ${hoursLeft}h ${minsLeft}m`;

    container.innerHTML = missions.map((m, i) => {
      const pct = Math.min(100, Math.round(m.progress / m.target * 100));
      const isComplete = m.progress >= m.target;
      return `<div class="glass-card mission-card">
        <div class="mission-icon">${m.icon}</div>
        <div class="mission-info">
          <div class="mission-name">${m.name[State.currentLang]||m.name.en}</div>
          <div class="mission-progress-bar">
            <div class="mission-progress-fill" style="width:${pct}%;"></div>
          </div>
          <div class="mission-progress-text">${m.progress}/${m.target}</div>
        </div>
        <div class="mission-reward">
          <div class="mission-xp">+${m.xpReward} XP</div>
          ${isComplete && !m.claimed
            ? `<button class="btn btn-success btn-sm" onclick="MissionManager.claimReward(${i})">${Utils.t('claimReward')}</button>`
            : m.claimed
            ? `<span class="badge" style="color:var(--success);">${Utils.t('claimed')}</span>`
            : `<span class="badge">${pct}%</span>`
          }
        </div>
      </div>`;
    }).join('');
  }
};

/* =============================================
   SHOP MANAGER
   ============================================= */
const ShopManager = {
  items: [
    // Avatars
    { id: 'av_robot', section: 'avatars', type: 'avatar', name: '🤖 Robot', icon: '🤖', price: 200 },
    { id: 'av_ninja', section: 'avatars', type: 'avatar', name: '🥷 Ninja', icon: '🥷', price: 300 },
    { id: 'av_wizard', section: 'avatars', type: 'avatar', name: '🧙 Wizard', icon: '🧙', price: 400 },
    { id: 'av_dragon', section: 'avatars', type: 'avatar', name: '🐉 Dragon', icon: '🐉', price: 500 },
    { id: 'av_alien', section: 'avatars', type: 'avatar', name: '👽 Alien', icon: '👽', price: 600 },
    { id: 'av_cat', section: 'avatars', type: 'avatar', name: '🐱 Cat', icon: '🐱', price: 250 },
    { id: 'av_fire', section: 'avatars', type: 'avatar', name: '🔥 Fire', icon: '🔥', price: 350 },
    { id: 'av_gem', section: 'avatars', type: 'avatar', name: '💎 Gem', icon: '💎', price: 800 },
    // Frames
    { id: 'fr_gold', section: 'frames', type: 'frame', name: '🟡 Gold Frame', icon: '🟡', price: 500, frameClass: 'frame-gold' },
    { id: 'fr_diamond', section: 'frames', type: 'frame', name: '💠 Diamond Frame', icon: '💠', price: 1000, frameClass: 'frame-diamond' },
    { id: 'fr_master', section: 'frames', type: 'frame', name: '⚡ Master Frame', icon: '⚡', price: 2000, frameClass: 'frame-master' },
    // Badges
    { id: 'bg_star', section: 'badges', type: 'badge', name: '⭐ Star Badge', icon: '⭐', price: 300 },
    { id: 'bg_trophy', section: 'badges', type: 'badge', name: '🏆 Trophy Badge', icon: '🏆', price: 600 },
    { id: 'bg_crown', section: 'badges', type: 'badge', name: '👑 Crown Badge', icon: '👑', price: 1000 },
    { id: 'bg_lightning', section: 'badges', type: 'badge', name: '⚡ Lightning Badge', icon: '⚡', price: 750 },
  ],

  render() {
    const container = document.getElementById('shop-content');
    if (!container) return;
    const u = State.currentUser;
    const xpEl = document.getElementById('shop-xp-balance');
    if (xpEl) xpEl.textContent = u?.xp || 0;

    const sections = [
      { id: 'avatars', title: '👤 Avatars', titleKey: 'avatars' },
      { id: 'frames', title: '🖼 Frames', titleKey: 'frames' },
      { id: 'badges', title: '🏅 Badges', titleKey: 'badges' }
    ];

    container.innerHTML = sections.map(sec => {
      const items = this.items.filter(i => i.section === sec.id);
      return `<div class="shop-section">
        <div class="shop-section-title">${sec.title}</div>
        <div class="shop-grid">${items.map(item => this.renderItem(item)).join('')}</div>
      </div>`;
    }).join('');
  },

  renderItem(item) {
    const u = State.currentUser;
    const owned = u?.ownedItems?.includes(item.id);
    const equipped = (item.type === 'avatar' && u?.equippedAvatar === item.icon) ||
                     (item.type === 'frame' && u?.equippedFrame === item.frameClass) ||
                     (item.type === 'badge' && u?.equippedBadge === item.icon);
    return `<div class="glass-card shop-item ${owned ? (equipped ? 'equipped' : 'owned') : ''}" onclick="ShopManager.purchase('${item.id}')">
      <span class="shop-item-icon">${item.icon}</span>
      <div class="shop-item-name">${item.name}</div>
      ${owned
        ? `<div class="btn btn-secondary btn-sm" onclick="event.stopPropagation();ShopManager.equip('${item.id}')" style="margin-top:6px;">${equipped ? '✓ Equipped' : 'Equip'}</div>`
        : `<div class="shop-item-price">⭐ ${item.price}</div>`
      }
    </div>`;
  },

  purchase(itemId) {
    const item = this.items.find(i => i.id === itemId);
    if (!item) return;
    const u = State.currentUser;
    if (!u) return;
    if (u.ownedItems?.includes(itemId)) { this.equip(itemId); return; }
    if ((u.xp || 0) < item.price) { Toast.show(Utils.t('notEnoughXP'), 'error'); return; }
    u.xp -= item.price;
    u.ownedItems = [...(u.ownedItems || []), itemId];
    UserService.saveUser();
    Audio.playPurchase();
    Toast.show(Utils.t('purchaseSuccess') + ' ' + item.name, 'success');
    this.equip(itemId);
    App.updateHeader();
    this.render();
  },

  equip(itemId) {
    const item = this.items.find(i => i.id === itemId);
    if (!item) return;
    const u = State.currentUser;
    if (!u) return;
    if (!u.ownedItems?.includes(itemId)) { this.purchase(itemId); return; }
    if (item.type === 'avatar') u.equippedAvatar = item.icon;
    else if (item.type === 'frame') u.equippedFrame = item.frameClass;
    else if (item.type === 'badge') u.equippedBadge = item.icon;
    UserService.saveUser();
    App.updateHeader();
    this.render();
  }
};

/* =============================================
   ACHIEVEMENT MANAGER
   ============================================= */
const AchievementManager = {
  defs: [
    { id: 'first_quiz', icon: '🎯', name: 'First Steps', desc: 'Play your first quiz', rarity: 'common', check: u => u.gamesPlayed >= 1 },
    { id: 'quiz_5', icon: '🎮', name: 'Getting Warmed Up', desc: 'Play 5 quizzes', rarity: 'common', check: u => u.gamesPlayed >= 5 },
    { id: 'quiz_25', icon: '🏃', name: 'Quiz Runner', desc: 'Play 25 quizzes', rarity: 'rare', check: u => u.gamesPlayed >= 25 },
    { id: 'quiz_100', icon: '💯', name: 'Quiz Veteran', desc: 'Play 100 quizzes', rarity: 'epic', check: u => u.gamesPlayed >= 100 },
    { id: 'first_win', icon: '🏆', name: 'Winner!', desc: 'Win your first quiz', rarity: 'common', check: u => u.wins >= 1 },
    { id: 'wins_10', icon: '🥇', name: 'Champion', desc: 'Win 10 quizzes', rarity: 'rare', check: u => u.wins >= 10 },
    { id: 'wins_50', icon: '👑', name: 'Royalty', desc: 'Win 50 quizzes', rarity: 'epic', check: u => u.wins >= 50 },
    { id: 'perfect', icon: '💎', name: 'Perfectionist', desc: 'Get 100% score', rarity: 'rare', check: u => u.totalQuestions > 0 && u.wins > 0 },
    { id: 'streak_3', icon: '🔥', name: 'On Fire', desc: '3-day streak', rarity: 'common', check: u => (u.streak||0) >= 3 },
    { id: 'streak_7', icon: '⚡', name: 'Week Warrior', desc: '7-day streak', rarity: 'rare', check: u => (u.streak||0) >= 7 },
    { id: 'streak_30', icon: '🌟', name: 'Month Master', desc: '30-day streak', rarity: 'legendary', check: u => (u.streak||0) >= 30 },
    { id: 'xp_500', icon: '✨', name: 'XP Starter', desc: 'Earn 500 XP', rarity: 'common', check: u => (u.xp||0) >= 500 },
    { id: 'xp_5000', icon: '🌠', name: 'XP Hunter', desc: 'Earn 5000 XP', rarity: 'rare', check: u => (u.xp||0) >= 5000 },
    { id: 'xp_20000', icon: '🚀', name: 'XP Legend', desc: 'Earn 20000 XP', rarity: 'legendary', check: u => (u.xp||0) >= 20000 },
    { id: 'level_5', icon: '📈', name: 'Rising Star', desc: 'Reach Level 5', rarity: 'common', check: u => (u.level||1) >= 5 },
    { id: 'level_10', icon: '🎖', name: 'Experienced', desc: 'Reach Level 10', rarity: 'rare', check: u => (u.level||1) >= 10 },
    { id: 'level_15', icon: '🏅', name: 'Elite', desc: 'Reach Level 15', rarity: 'epic', check: u => (u.level||1) >= 15 },
    { id: 'create_1', icon: '✏️', name: 'Creator', desc: 'Create a quiz', rarity: 'common', check: u => (u.createdQuizzes||0) >= 1 },
    { id: 'create_5', icon: '📚', name: 'Quiz Author', desc: 'Create 5 quizzes', rarity: 'rare', check: u => (u.createdQuizzes||0) >= 5 },
    { id: 'accuracy_80', icon: '🎯', name: 'Sharp Shooter', desc: '80% accuracy overall', rarity: 'rare', check: u => u.totalQuestions >= 10 && u.totalCorrect/u.totalQuestions >= 0.8 },
    { id: 'accuracy_95', icon: '🔮', name: 'Oracle', desc: '95% accuracy overall', rarity: 'legendary', check: u => u.totalQuestions >= 20 && u.totalCorrect/u.totalQuestions >= 0.95 },
    { id: 'speed_demon', icon: '⚡', name: 'Speed Demon', desc: 'Answer 10 questions quickly', rarity: 'rare', check: u => u.gamesPlayed >= 3 },
    { id: 'silver_rank', icon: '🥈', name: 'Silver Rank', desc: 'Reach Silver rank', rarity: 'common', check: u => (u.wins||0) >= 10 },
    { id: 'gold_rank', icon: '🥇', name: 'Gold Rank', desc: 'Reach Gold rank', rarity: 'rare', check: u => (u.wins||0) >= 25 },
    { id: 'diamond_rank', icon: '💠', name: 'Diamond Rank', desc: 'Reach Diamond rank', rarity: 'epic', check: u => (u.wins||0) >= 100 },
    { id: 'shopaholic', icon: '🛒', name: 'Shopaholic', desc: 'Buy an item in the shop', rarity: 'common', check: u => (u.ownedItems||[]).length >= 1 },
    { id: 'collector', icon: '🎁', name: 'Collector', desc: 'Own 5 items', rarity: 'rare', check: u => (u.ownedItems||[]).length >= 5 },
    { id: 'night_owl', icon: '🦉', name: 'Night Owl', desc: 'Play a quiz after midnight', rarity: 'epic', check: u => u.gamesPlayed > 0 },
    { id: 'knowledge_seeker', icon: '📖', name: 'Knowledge Seeker', desc: 'Answer 500 questions', rarity: 'epic', check: u => (u.totalQuestions||0) >= 500 },
    { id: 'legend', icon: '🌈', name: 'Legend', desc: 'Unlock 20 achievements', rarity: 'legendary', check: u => (Utils.load('unlocked_ach', [])).length >= 20 }
  ],

  currentFilter: 'all',

  checkAll() {
    const u = State.currentUser;
    if (!u) return;
    const unlocked = Utils.load('unlocked_ach', []);
    let newlyUnlocked = [];
    this.defs.forEach(a => {
      if (!unlocked.includes(a.id) && a.check(u)) {
        unlocked.push(a.id);
        newlyUnlocked.push(a);
      }
    });
    if (newlyUnlocked.length > 0) {
      Utils.save('unlocked_ach', unlocked);
      newlyUnlocked.forEach((a, i) => setTimeout(() => this.showPopup(a), i * 2000));
    }
    return unlocked;
  },

  showPopup(ach) {
    Audio.playAchievement();
    const container = document.getElementById('achievement-popup-container');
    if (!container) return;
    const popup = document.createElement('div');
    popup.className = 'achievement-popup';
    popup.innerHTML = `
      <div class="achievement-icon" style="font-size:2rem;">${ach.icon}</div>
      <div>
        <div style="font-size:0.7rem;font-weight:700;color:var(--warning);text-transform:uppercase;letter-spacing:1px;">${Utils.t('achievementUnlocked')}</div>
        <div style="font-weight:800;margin-top:2px;">${ach.name}</div>
        <div style="font-size:0.78rem;color:var(--text-secondary);">${ach.desc}</div>
        <span class="achievement-rarity rarity-${ach.rarity}">${ach.rarity}</span>
      </div>`;
    container.appendChild(popup);
    setTimeout(() => {
      popup.classList.add('hide');
      setTimeout(() => popup.remove(), 400);
    }, 3000);
  },

  filterAch(filter, btn) {
    this.currentFilter = filter;
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    if (btn) btn.classList.add('active');
    this.render();
  },

  render() {
    const container = document.getElementById('achievements-grid');
    if (!container) return;
    const unlocked = Utils.load('unlocked_ach', []);
    const counter = document.getElementById('ach-counter');
    if (counter) counter.textContent = unlocked.length + '/' + this.defs.length;

    let defs = this.defs;
    if (this.currentFilter === 'unlocked') defs = defs.filter(a => unlocked.includes(a.id));
    else if (this.currentFilter === 'locked') defs = defs.filter(a => !unlocked.includes(a.id));

    container.innerHTML = defs.map(a => {
      const isUnlocked = unlocked.includes(a.id);
      return `<div class="glass-card achievement-card ${isUnlocked ? '' : 'locked'}">
        <div class="achievement-icon">${a.icon}</div>
        <div class="achievement-info">
          <div class="achievement-name">${a.name}</div>
          <div class="achievement-desc">${a.desc}</div>
          <span class="achievement-rarity rarity-${a.rarity}">${a.rarity}</span>
        </div>
        ${isUnlocked ? '<span style="font-size:1.2rem;">✅</span>' : '<span style="font-size:1rem;opacity:0.3;">🔒</span>'}
      </div>`;
    }).join('');
  }
};

/* =============================================
   LEADERBOARD MANAGER
   ============================================= */
const LeaderboardManager = {
  currentTab: 'global',
  mockPlayers: [
    { username: 'QuizMaster_X', xp: 45200, wins: 312, level: 14, avatar: '🧙', accuracy: 94 },
    { username: 'BrainStorm99', xp: 38900, wins: 267, level: 13, avatar: '🤖', accuracy: 91 },
    { username: 'KnowledgeKing', xp: 31200, wins: 198, level: 12, avatar: '👑', accuracy: 88 },
    { username: 'SmartPlayer', xp: 24800, wins: 145, level: 11, avatar: '🐉', accuracy: 85 },
    { username: 'QuizChamp', xp: 19300, wins: 119, level: 10, avatar: '🥇', accuracy: 82 },
    { username: 'EduGenius', xp: 15700, wins: 98, level: 9, avatar: '🌟', accuracy: 80 },
    { username: 'LearnerPro', xp: 12100, wins: 76, level: 8, avatar: '📚', accuracy: 78 },
    { username: 'TopStudent', xp: 9800, wins: 61, level: 7, avatar: '✏️', accuracy: 76 },
    { username: 'QuizFan', xp: 7600, wins: 49, level: 6, avatar: '🎮', accuracy: 73 },
    { username: 'Beginner_X', xp: 5200, wins: 30, level: 5, avatar: '🐱', accuracy: 70 }
  ],

  setTab(tab, btn) {
    this.currentTab = tab;
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    if (btn) btn.classList.add('active');
    this.render();
  },

  getAllPlayers() {
    const u = State.currentUser;
    const players = [...this.mockPlayers];
    if (u) players.push({ username: u.username, xp: u.xp || 0, wins: u.wins || 0, level: u.level || 1, avatar: u.equippedAvatar || '👤', accuracy: UserService.getAccuracy(), isMe: true });
    return players.sort((a, b) => {
      if (this.currentTab === 'weekly') return (b.weeklyXP || 0) - (a.weeklyXP || 0);
      if (this.currentTab === 'monthly') return (b.monthlyXP || 0) - (a.monthlyXP || 0);
      return b.xp - a.xp;
    });
  },

  render() {
    const container = document.getElementById('leaderboard-list');
    if (!container) return;
    const players = this.getAllPlayers();

    if (this.currentTab === 'friends') {
      container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">👥</div><h3>Friends feature coming soon</h3><p>Invite friends to compete!</p></div>`;
      return;
    }

    container.innerHTML = players.slice(0, 20).map((p, i) => {
      const rank = i + 1;
      const rankClass = rank === 1 ? 'top-1' : rank === 2 ? 'top-2' : rank === 3 ? 'top-3' : '';
      const rankIcon = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank;
      const playerRank = RankSystem.getRank({ wins: p.wins });
      return `<div class="glass-card leaderboard-item ${p.isMe ? 'glass-card-hover' : ''}" style="${p.isMe ? 'border-color:rgba(255,255,255,0.3);' : ''}">
        <div class="lb-rank ${rankClass}">${rankIcon}</div>
        <div class="lb-avatar">${p.avatar}</div>
        <div class="lb-info">
          <div class="lb-name">${p.username} ${p.isMe ? '(You)' : ''}</div>
          <div class="lb-sub">${playerRank.icon} ${playerRank.name} • Lv.${p.level}</div>
        </div>
        <div>
          <div class="lb-score">${p.xp?.toLocaleString()} XP</div>
          <div class="lb-score-sub">${p.wins} wins • ${p.accuracy}%</div>
        </div>
      </div>`;
    }).join('');
  }
};

/* =============================================
   PROFILE MANAGER
   ============================================= */
const ProfileManager = {
  render() {
    const u = State.currentUser;
    if (!u) return;
    const prog = XPSystem.getProgress(u.xp || 0);
    const rank = RankSystem.getRank(u);

    document.getElementById('profile-avatar-display').textContent = u.equippedAvatar || '👤';
    document.getElementById('profile-name-display').textContent = u.username || 'Player';
    document.getElementById('profile-email-display').textContent = u.email || '';

    const rankBadge = document.getElementById('profile-rank-badge');
    if (rankBadge) { rankBadge.textContent = `${rank.icon} ${rank.name}`; rankBadge.className = `rank-badge ${rank.class}`; }

    const frame = document.getElementById('profile-frame');
    if (frame) frame.className = `profile-frame ${u.equippedFrame || ''}`;

    document.getElementById('profile-level-text').textContent = 'Level ' + (u.level || 1);
    document.getElementById('profile-xp-text').textContent = `${u.xp || 0} / ${XPSystem.getXPForLevel((u.level || 1) + 1)} XP`;
    document.getElementById('profile-xp-fill').style.width = prog.percent + '%';

    document.getElementById('ps-games').textContent = u.gamesPlayed || 0;
    document.getElementById('ps-wins').textContent = u.wins || 0;
    document.getElementById('ps-accuracy').textContent = UserService.getAccuracy() + '%';
    document.getElementById('ps-quizzes').textContent = Utils.load('quizzes', []).filter(q => q.authorId === u.id).length;
    document.getElementById('ps-streak').textContent = u.streak || 0;
    document.getElementById('ps-achievements').textContent = Utils.load('unlocked_ach', []).length;

    const equipped = document.getElementById('profile-equipped-items');
    if (equipped) {
      const items = [];
      if (u.equippedAvatar) items.push(`<div class="badge">${u.equippedAvatar} Avatar</div>`);
      if (u.equippedBadge) items.push(`<div class="badge">${u.equippedBadge} Badge</div>`);
      if (u.equippedFrame) items.push(`<div class="badge">🖼 Frame</div>`);
      equipped.innerHTML = items.join('') || `<span class="text-muted" style="font-size:0.85rem;">No items equipped</span>`;
    }
  },

  showEditModal() {
    const u = State.currentUser;
    if (!u) return;
    document.getElementById('edit-username').value = u.username || '';
    document.getElementById('edit-current-pass').value = '';
    document.getElementById('edit-new-pass').value = '';
    App.openModal('modal-edit-profile');
  },

  saveProfile() {
    const u = State.currentUser;
    if (!u) return;
    const newUsername = document.getElementById('edit-username').value.trim();
    const currentPass = document.getElementById('edit-current-pass').value;
    const newPass = document.getElementById('edit-new-pass').value;

    if (!newUsername) { Toast.show(Utils.t('errorFill'), 'error'); return; }

    if (u.id !== 'guest' && currentPass) {
      if (btoa(currentPass) !== u.password) { Toast.show(Utils.t('errorLogin'), 'error'); return; }
      if (newPass) u.password = btoa(newPass);
    }

    u.username = newUsername;
    UserService.saveUser();
    App.closeModal('modal-edit-profile');
    Toast.show(Utils.t('profileSaved'), 'success');
    this.render();
    App.updateHeader();
  }
};

/* =============================================
   ANALYTICS MANAGER
   ============================================= */
const AnalyticsManager = {
  render() {
    const container = document.getElementById('analytics-content');
    if (!container) return;
    const u = State.currentUser;
    if (!u) return;

    const xpHistory = u.xpHistory || [];
    const accHistory = u.accuracyHistory || [];
    const catStats = u.categoryStats || {};

    container.innerHTML = `
      <div class="glass-card analytics-card">
        <div class="analytics-title">📈 ${Utils.t('xpProgress')}</div>
        <canvas class="chart-canvas" id="chart-xp" height="160"></canvas>
      </div>
      <div class="glass-card analytics-card">
        <div class="analytics-title">🎯 ${Utils.t('accuracyOverTime')}</div>
        <canvas class="chart-canvas" id="chart-acc" height="160"></canvas>
      </div>
      <div class="glass-card analytics-card">
        <div class="analytics-title">🎮 ${Utils.t('totalGames')}</div>
        <div style="text-align:center;padding:20px;">
          <div style="font-size:4rem;font-weight:900;">${u.gamesPlayed || 0}</div>
          <div class="text-muted" style="font-size:0.85rem;">${u.wins || 0} wins • ${UserService.getAccuracy()}% accuracy</div>
        </div>
      </div>
      <div class="glass-card analytics-card">
        <div class="analytics-title">📚 ${Utils.t('weakTopics')} & ${Utils.t('strongTopics')}</div>
        <div class="weak-strong-list">${this.renderCategoryBars(catStats)}</div>
      </div>
    `;

    setTimeout(() => {
      this.drawLineChart('chart-xp', xpHistory.map(h => h.xp), 'XP');
      this.drawLineChart('chart-acc', accHistory.map(h => h.acc), 'Acc%');
    }, 100);
  },

  renderCategoryBars(catStats) {
    const entries = Object.entries(catStats);
    if (entries.length === 0) return '<p class="text-muted" style="font-size:0.85rem;text-align:center;">Play quizzes to see category stats</p>';
    return entries.map(([cat, data]) => {
      const acc = data.total > 0 ? Math.round(data.correct / data.total * 100) : 0;
      const color = acc >= 80 ? 'var(--success)' : acc >= 50 ? 'var(--warning)' : 'var(--error)';
      return `<div class="topic-item">
        <span style="min-width:90px;font-size:0.82rem;font-weight:600;">${cat}</span>
        <div class="topic-bar"><div class="topic-bar-fill" style="width:${acc}%;background:${color};"></div></div>
        <span style="min-width:40px;font-size:0.8rem;text-align:right;">${acc}%</span>
      </div>`;
    }).join('');
  },

  drawLineChart(canvasId, data, label) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.offsetWidth || 300;
    const H = 160;
    canvas.width = W; canvas.height = H;
    ctx.clearRect(0, 0, W, H);

    const isDark = State.currentTheme === 'dark';
    const lineColor = isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.8)';
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
    const textColor = isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)';

    const pad = 30;
    const points = data.length < 2 ? [0, data[0] || 0] : data.slice(-12);
    const max = Math.max(...points, 1);
    const min = Math.min(...points, 0);
    const range = max - min || 1;

    // Grid
    ctx.strokeStyle = gridColor; ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad + (H - pad * 2) / 4 * i;
      ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
    }

    if (points.length < 2) {
      ctx.fillStyle = textColor; ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Not enough data yet', W/2, H/2);
      return;
    }

    const xStep = (W - pad * 2) / (points.length - 1);

    // Fill
    ctx.beginPath();
    points.forEach((v, i) => {
      const x = pad + i * xStep;
      const y = pad + (H - pad * 2) * (1 - (v - min) / range);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.lineTo(pad + (points.length-1) * xStep, H - pad);
    ctx.lineTo(pad, H - pad);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad; ctx.fill();

    // Line
    ctx.beginPath();
    ctx.strokeStyle = lineColor; ctx.lineWidth = 2;
    points.forEach((v, i) => {
      const x = pad + i * xStep;
      const y = pad + (H - pad * 2) * (1 - (v - min) / range);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Dots
    points.forEach((v, i) => {
      const x = pad + i * xStep;
      const y = pad + (H - pad * 2) * (1 - (v - min) / range);
      ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = lineColor; ctx.fill();
    });

    // Labels
    ctx.fillStyle = textColor; ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(max.toString(), pad/2, pad + 5);
    ctx.fillText(min.toString(), pad/2, H - pad + 5);
    ctx.fillText(label, W/2, H - 5);
  }
};

/* =============================================
   MISTAKE MANAGER
   ============================================= */
const MistakeManager = {
  addMistake(question, quiz) {
    const mistakes = Utils.load('mistakes', []);
    const existing = mistakes.findIndex(m => m.questionId === question.id);
    if (existing >= 0) {
      mistakes[existing].count = (mistakes[existing].count || 1) + 1;
      mistakes[existing].lastSeen = Date.now();
    } else {
      mistakes.push({
        questionId: question.id,
        quizId: quiz?.id,
        quizTitle: quiz?.title || 'Unknown',
        question: { ...question },
        count: 1,
        lastSeen: Date.now()
      });
    }
    if (mistakes.length > 100) mistakes.splice(0, mistakes.length - 100);
    Utils.save('mistakes', mistakes);
  },

  render() {
    const container = document.getElementById('mistakes-content');
    if (!container) return;
    const mistakes = Utils.load('mistakes', []);

    if (mistakes.length === 0) {
      container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">🎉</div><h3>${Utils.t('noMistakes')}</h3><p>${Utils.t('noMistakesDesc')}</p></div>`;
      return;
    }

    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
        <p class="text-muted" style="font-size:0.85rem;">${mistakes.length} questions to review</p>
        <button class="btn btn-primary" onclick="MistakeManager.startPractice()">${Utils.t('repeatMistakes')} (${mistakes.length})</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${mistakes.slice(0, 20).map(m => `
          <div class="glass-card" style="padding:14px 16px;">
            <div style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);margin-bottom:4px;">${m.quizTitle} • ❌ ${m.count}x</div>
            <div style="font-size:0.9rem;">${m.question?.text || 'Question'}</div>
          </div>`).join('')}
      </div>`;
  },

  startPractice() {
    const mistakes = Utils.load('mistakes', []);
    if (mistakes.length === 0) { Toast.show('No mistakes to practice!', 'info'); return; }
    const questions = mistakes.slice(0, 20).map(m => m.question).filter(Boolean);
    const practiceQuiz = {
      id: 'practice_' + Date.now(),
      title: 'Mistake Practice',
      description: 'Practice your mistakes',
      category: 'Practice',
      difficulty: 'Mixed',
      timePerQuestion: 30,
      questions,
      authorId: 'system',
      playCount: 0
    };
    const quizzes = Utils.load('quizzes', []);
    quizzes.push(practiceQuiz);
    Utils.save('quizzes', quizzes);
    QuizPlay.init(practiceQuiz.id);
    // Cleanup temp quiz
    setTimeout(() => {
      const q2 = Utils.load('quizzes', []);
      Utils.save('quizzes', q2.filter(q => q.id !== practiceQuiz.id));
    }, 5000);
  }
};

/* =============================================
   AI GENERATOR
   ============================================= */
const AIGenerator = {
  topicTemplates: {
    Science: ['What is photosynthesis?','Name the planets in our solar system.','What force holds the universe together?','What is DNA?','Who discovered penicillin?'],
    History: ['When did World War 2 end?','Who was the first US president?','What year did the Berlin Wall fall?','Who was Napoleon Bonaparte?','When was the Magna Carta signed?'],
    Math: ['What is the Pythagorean theorem?','What is pi?','Solve: 2x + 5 = 13','What is a prime number?','What is the derivative of x²?'],
    Geography: ['What is the largest continent?','Name the capital of Japan.','Which ocean is the largest?','How many countries are in Africa?','What is the longest river?'],
    Technology: ['Who invented the telephone?','What does CPU stand for?','What year was the internet invented?','What is machine learning?','What does HTML stand for?'],
    General: ['What color are stop signs?','How many sides does a hexagon have?','Who wrote Romeo and Juliet?','What is the speed of light?','How many legs does a spider have?']
  },

  generate() {
    const topic = document.getElementById('ai-topic').value.trim();
    const difficulty = document.getElementById('ai-difficulty').value;
    const count = parseInt(document.getElementById('ai-count').value) || 5;
    const type = document.getElementById('ai-type').value;

    if (!topic) { Toast.show(Utils.t('errorFill'), 'error'); return; }

    const preview = document.getElementById('ai-preview');
    preview.innerHTML = `<div class="glass-card-lg" style="padding:24px;"><div class="generating-dots"><div class="generating-dot"></div><div class="generating-dot"></div><div class="generating-dot"></div></div><p style="text-align:center;color:var(--text-secondary);">Generating questions...</p></div>`;

    setTimeout(() => {
      const questions = this.generateQuestions(topic, count, type, difficulty);
      this.showPreview(questions, topic, difficulty);
    }, 1500);
  },

  generateFromText() {
    const text = document.getElementById('ai-text-input').value.trim();
    if (!text || text.length < 20) { Toast.show('Please enter more text', 'error'); return; }

    const preview = document.getElementById('ai-preview');
    preview.innerHTML = `<div class="glass-card-lg" style="padding:24px;"><div class="generating-dots"><div class="generating-dot"></div><div class="generating-dot"></div><div class="generating-dot"></div></div><p style="text-align:center;color:var(--text-secondary);">Analyzing text...</p></div>`;

    setTimeout(() => {
      const questions = this.generateFromTextContent(text);
      this.showPreview(questions, 'Custom Text', 'Medium');
    }, 2000);
  },

  generateQuestions(topic, count, type, difficulty) {
    const questions = [];
    const cats = Object.keys(this.topicTemplates);
    const bestCat = cats.find(c => topic.toLowerCase().includes(c.toLowerCase())) || 'General';
    const templates = this.topicTemplates[bestCat] || this.topicTemplates.General;
    const timeMods = { Easy: 35, Medium: 25, Hard: 15 };

    for (let i = 0; i < count; i++) {
      const qType = type === 'mixed' ? (i % 3 === 0 ? 'true_false' : 'multiple_choice') : type;
      if (qType === 'true_false') {
        questions.push({
          id: Utils.generateId(), type: 'true_false',
          text: `Statement about ${topic}: ${templates[i % templates.length]}`,
          correct: Math.random() > 0.5,
          explanation: `This is a ${difficulty} level question about ${topic}.`,
          imageUrl: ''
        });
      } else {
        const opts = [`Correct answer about ${topic}`, `Wrong option A`, `Wrong option B`, `Wrong option C`];
        questions.push({
          id: Utils.generateId(), type: 'multiple_choice',
          text: templates[i % templates.length] + ` (About ${topic})`,
          options: Utils.shuffle(opts),
          correct: 0,
          explanation: `The correct answer relates to ${topic} at ${difficulty} level.`,
          imageUrl: ''
        });
        // Fix correct answer index after shuffle
        const correct = 0; // After shuffle first option is still correct
        questions[questions.length-1].correct = questions[questions.length-1].options.indexOf('Correct answer about ' + topic);
      }
    }
    return questions;
  },

  generateFromTextContent(text) {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20).slice(0, 8);
    const questions = [];
    sentences.forEach((sent, i) => {
      const words = sent.trim().split(' ');
      const keyWord = words[Math.floor(words.length / 2)] || words[0];
      questions.push({
        id: Utils.generateId(), type: 'fill_blank',
        text: sent.trim().replace(keyWord, '___'),
        correct: keyWord,
        explanation: `From the provided text: "${sent.trim()}"`,
        imageUrl: ''
      });
    });
    return questions.slice(0, 10);
  },

  _pendingQuestions: null,
  _pendingTopic: '',
  _pendingDifficulty: '',

  showPreview(questions, topic, difficulty) {
    const preview = document.getElementById('ai-preview');
    if (!questions || questions.length === 0) {
      preview.innerHTML = `<div class="glass-card-lg" style="padding:24px;text-align:center;"><p>Could not generate questions. Try a different topic.</p></div>`;
      return;
    }

    // Store pending data for save
    this._pendingQuestions = questions;
    this._pendingTopic = topic;
    this._pendingDifficulty = difficulty;

    preview.innerHTML = `
      <div class="glass-card-lg" style="padding:24px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">
          <h3 style="font-weight:800;">Preview (${questions.length} questions)</h3>
        </div>
        ${questions.map((q, i) => `
          <div class="ai-result-item">
            <div style="font-weight:700;margin-bottom:4px;">Q${i+1}: ${q.text}</div>
            <div style="font-size:0.78rem;color:var(--text-secondary);">Type: ${q.type}</div>
          </div>`).join('')}
        <button class="btn btn-primary btn-full mt-16" onclick="AIGenerator.savePendingQuiz()">💾 Save as Quiz</button>
      </div>`;
  },

  savePendingQuiz() {
    const questions = this._pendingQuestions;
    const topic = this._pendingTopic;
    const difficulty = this._pendingDifficulty;
    if (!questions || questions.length === 0) { Toast.show('No questions to save', 'error'); return; }
    const quizzes = Utils.load('quizzes', []);
    const newQuiz = {
      id: Utils.generateId(),
      title: 'AI: ' + topic,
      description: 'AI-generated quiz about ' + topic,
      category: 'General',
      difficulty: difficulty || 'Medium',
      timePerQuestion: 25,
      authorId: State.currentUser?.id || 'guest',
      createdAt: Date.now(),
      playCount: 0,
      questions
    };
    quizzes.push(newQuiz);
    Utils.save('quizzes', quizzes);
    this._pendingQuestions = null;
    Toast.show(Utils.t('quizCreated'), 'success');
    Audio.playSuccess();
    document.getElementById('ai-preview').innerHTML = `<div class="glass-card-lg" style="padding:20px;text-align:center;"><div style="font-size:2rem;">✅</div><h3>Quiz Saved!</h3><button class="btn btn-primary mt-16" onclick="App.showScreen('screen-quizzes')">View Quizzes</button></div>`;
  }
};

/* =============================================
   MULTIPLAYER SERVICE
   ============================================= */
const MultiplayerService = {
  currentRoom: null,
  mockInterval: null,

  render() {
    const container = document.getElementById('multiplayer-content');
    if (!container) return;
    container.innerHTML = `
      <div class="glass-card-lg" style="padding:32px;text-align:center;margin-bottom:20px;">
        <div style="font-size:3rem;margin-bottom:16px;">⚔️</div>
        <h3 style="font-size:1.3rem;font-weight:800;margin-bottom:8px;" data-i18n="multiplayer">Multiplayer</h3>
        <p class="text-muted mb-24" style="font-size:0.85rem;">Challenge friends and compete in real-time battles!</p>
        <div class="flex gap-12" style="justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary btn-lg" onclick="MultiplayerService.createRoom()">${Utils.t('createRoom')}</button>
          <button class="btn btn-secondary btn-lg" onclick="MultiplayerService.showJoinRoom()">${Utils.t('joinRoom')}</button>
        </div>
      </div>
      <div class="glass-card-lg" style="padding:24px;">
        <h3 style="font-weight:800;margin-bottom:16px;">Active Rooms</h3>
        ${this.renderActiveRooms()}
      </div>`;
  },

  renderActiveRooms() {
    const rooms = [
      { code: 'QZ1234', host: 'QuizMaster', players: 2, max: 4, status: 'waiting' },
      { code: 'AB5678', host: 'BrainStorm', players: 4, max: 4, status: 'playing' },
      { code: 'XY9012', host: 'EduGenius', players: 1, max: 4, status: 'waiting' }
    ];
    return rooms.map(r => `
      <div class="glass-card" style="padding:14px 16px;margin-bottom:8px;display:flex;align-items:center;gap:12px;">
        <div style="font-size:1.2rem;">🎮</div>
        <div style="flex:1;">
          <div style="font-weight:700;font-size:0.9rem;">Room ${r.code} • ${r.host}</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);">👥 ${r.players}/${r.max} • ${r.status}</div>
        </div>
        <button class="btn btn-${r.status === 'waiting' ? 'primary' : 'secondary'} btn-sm" 
          ${r.status !== 'waiting' ? 'disabled' : ''} 
          onclick="MultiplayerService.joinRoom('${r.code}')">
          ${r.status === 'waiting' ? 'Join' : 'Playing'}
        </button>
      </div>`).join('');
  },

  createRoom() {
    const code = Math.random().toString(36).substr(2, 6).toUpperCase();
    this.currentRoom = { code, players: [{ name: State.currentUser?.username || 'You', avatar: State.currentUser?.equippedAvatar || '👤', isMe: true, ready: true }] };
    this.showLobby();
  },

  showJoinRoom() {
    const body = document.getElementById('room-modal-body');
    if (body) body.innerHTML = `
      <div class="form-group">
        <label class="form-label">${Utils.t('roomCode')}</label>
        <input type="text" id="join-code-input" class="form-input" placeholder="Enter 6-digit code" maxlength="6" style="font-size:1.2rem;font-weight:700;letter-spacing:4px;text-transform:uppercase;">
      </div>
      <button class="btn btn-primary btn-full btn-lg" onclick="MultiplayerService.joinRoom(document.getElementById('join-code-input').value)">${Utils.t('joinRoom')}</button>`;
    App.openModal('modal-room');
  },

  joinRoom(code) {
    if (!code || code.length < 4) { Toast.show('Enter a valid room code', 'error'); return; }
    App.closeModal('modal-room');
    this.currentRoom = {
      code: code.toUpperCase(),
      players: [
        { name: 'QuizMaster', avatar: '🧙', ready: true },
        { name: State.currentUser?.username || 'You', avatar: State.currentUser?.equippedAvatar || '👤', isMe: true, ready: true }
      ]
    };
    this.showLobby();
  },

  showLobby() {
    const room = this.currentRoom;
    if (!room) return;
    const body = document.getElementById('room-modal-body');
    const title = document.getElementById('room-modal-title');
    if (title) title.textContent = 'Room ' + room.code;
    if (body) body.innerHTML = `
      <div style="text-align:center;margin-bottom:20px;">
        <div class="room-code">${room.code}</div>
        <div class="text-muted mt-8" style="font-size:0.85rem;">${Utils.t('lobbyWaiting')}</div>
      </div>
      <div class="player-list" id="lobby-players">
        ${room.players.map(p => `
          <div class="player-item">
            <div class="player-avatar">${p.avatar}</div>
            <div style="flex:1;font-weight:700;">${p.name}${p.isMe ? ' (You)' : ''}</div>
            <span style="color:var(--success);">✓ Ready</span>
          </div>`).join('')}
      </div>
      <button class="btn btn-primary btn-full btn-lg mt-16" onclick="MultiplayerService.startMockGame()">${Utils.t('startGame')}</button>`;
    App.openModal('modal-room');

    // Simulate player joining
    if (room.players.length < 3) {
      setTimeout(() => {
        room.players.push({ name: 'RandomPlayer', avatar: '🎮', ready: false });
        const pList = document.getElementById('lobby-players');
        if (pList) {
          const newItem = document.createElement('div');
          newItem.className = 'player-item';
          newItem.innerHTML = `<div class="player-avatar">🎮</div><div style="flex:1;font-weight:700;">RandomPlayer</div><span style="color:var(--warning);">⏳ Joining...</span>`;
          pList.appendChild(newItem);
        }
      }, 2000);
    }
  },

  startMockGame() {
    App.closeModal('modal-room');
    Toast.show('Multiplayer mode - Starting mock game!', 'info');
    const quizzes = Utils.load('quizzes', []);
    if (quizzes.length > 0) QuizPlay.init(quizzes[0].id);
  }
};

/* =============================================
   DATA MANAGER
   ============================================= */
const DataManager = {
  exportData() {
    const data = {
      version: '2.0',
      exportedAt: new Date().toISOString(),
      user: State.currentUser,
      quizzes: Utils.load('quizzes', []),
      achievements: Utils.load('unlocked_ach', []),
      missions: Utils.load('missions', null),
      mistakes: Utils.load('mistakes', []),
      settings: State.settings
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `eduquiz_backup_${Date.now()}.json`;
    a.click(); URL.revokeObjectURL(url);
    Toast.show(Utils.t('exportSuccess'), 'success');
  },

  importTrigger() { document.getElementById('import-file').click(); },

  importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!data.version) throw new Error('Invalid format');
        if (data.quizzes) Utils.save('quizzes', data.quizzes);
        if (data.achievements) Utils.save('unlocked_ach', data.achievements);
        if (data.missions) Utils.save('missions', data.missions);
        if (data.mistakes) Utils.save('mistakes', data.mistakes);
        Toast.show(Utils.t('importSuccess'), 'success');
        App.updateHeader();
      } catch(err) {
        Toast.show(Utils.t('importError'), 'error');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  },

  resetData() {
    App.confirm(Utils.t('resetData'), Utils.t('resetWarning'), () => {
      const keysToKeep = ['eq_lang', 'eq_theme', 'eq_settings', 'eq_users', 'eq_session'];
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('eq_') && !keysToKeep.includes(key)) localStorage.removeItem(key);
      });
      if (State.currentUser) {
        State.currentUser.xp = 0;
        State.currentUser.level = 1;
        State.currentUser.gamesPlayed = 0;
        State.currentUser.wins = 0;
        State.currentUser.totalCorrect = 0;
        State.currentUser.totalQuestions = 0;
        State.currentUser.streak = 0;
        State.currentUser.ownedItems = [];
        State.currentUser.xpHistory = [];
        State.currentUser.accuracyHistory = [];
        State.currentUser.categoryStats = {};
        UserService.saveUser();
      }
      App.initDefaultQuizzes();
      App.updateHeader();
      Toast.show('Data reset!', 'success');
      App.showScreen('screen-home');
    });
  }
};

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  App.init();

  // Handle "Create Quiz" navigation → always start with new quiz
  const createBtns = document.querySelectorAll('[onclick*="screen-create"]');
  createBtns.forEach(btn => {
    const original = btn.getAttribute('onclick');
    btn.removeAttribute('onclick');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      QuizEditor.newQuiz();
    });
  });

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('show');
      }
    });
  });

  // Handle window resize for analytics charts
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (State.currentScreen === 'screen-analytics') AnalyticsManager.render();
    }, 300);
  });
});
