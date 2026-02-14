/**
 * AI_Print - Этика ИИ в Полиграфии
 * JavaScript Interactivity
 */

// ========================================
// Translations (i18n) - Full translations for all elements
// ========================================
const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.problem': 'Problem',
        'nav.solutions': 'Solutions',
        'nav.future': 'Future',
        'nav.tools': 'AI Tools',
        
        // CMYK Reveal
        'cmyk.printing': 'Printing...',
        'cmyk.cyan': 'Applying Cyan (C)...',
        'cmyk.magenta': 'Applying Magenta (M)...',
        'cmyk.yellow': 'Applying Yellow (Y)...',
        'cmyk.black': 'Applying Black (K)...',
        'cmyk.complete': 'Printing complete!',
        
        // Hero
        'hero.title1': 'Ethics',
        'hero.title2': 'Artificial',
        'hero.title3': 'Intelligence',
        'hero.subtitle': 'How to balance AI efficiency and human values in printing?',
        'hero.description': 'Technology outpaces legislation and morality. Learn how the future of printing looks through the lens of ethics and artificial intelligence.',
        'hero.cta': 'Learn more',
        'hero.scroll': 'Scroll down',
        
        // Comparison
        'comparison.title1': 'Human',
        'comparison.title2': 'AI',
        'comparison.subtitle': 'Drag the slider to compare results',
        'comparison.humanTitle': 'Human Work',
        'comparison.human1': 'Unique style',
        'comparison.human2': 'Emotional depth',
        'comparison.human3': 'Copyright',
        'comparison.human4': 'Time: 40 hours',
        'comparison.aiTitle': 'AI Work',
        'comparison.ai1': 'Fast generation',
        'comparison.ai2': 'Endless variations',
        'comparison.ai3': 'Authorship questions',
        'comparison.ai4': 'Time: 5 minutes',
        
        // Problems
        'problems.title1': 'Ethical',
        'problems.title2': 'Problems',
        'problems.subtitle': 'Key issues requiring discussion',
        'problems.card1.title': 'Copyright',
        'problems.card1.text': 'If a book cover was drawn by a neural network, who owns the rights? The publisher? The prompt operator? Or no one?',
        'problems.card2.title': 'Reliability',
        'problems.card2.text': 'AI can generate text with errors or a photorealistic image of an event that never happened.',
        'problems.card3.title': 'Labor Market',
        'problems.card3.text': 'Who is at risk? Illustrators, color correctors, layout designers, text editors.',
        'problems.readMore': 'Read more',
        
        // Solutions
        'solutions.title1': 'Possible',
        'solutions.title2': 'Solutions',
        'solutions.subtitle': 'Ways out of ethical dilemmas',
        'solutions.balance': 'Balance',
        'solutions.law': 'Law',
        'solutions.ethics': 'Ethics',
        'solutions.tech': 'Technology',
        'solutions.item1.title': 'Reskilling',
        'solutions.item1.text': 'Designers become art directors of neural networks, and printers become operators of digital ecosystems.',
        'solutions.item2.title': 'Source Transparency',
        'solutions.item2.text': 'Mandatory labeling of content created with AI.',
        'solutions.item3.title': 'New Legislation',
        'solutions.item3.text': 'Creating legal frameworks for regulating copyright in the AI era.',
        'solutions.item4.title': 'Ethical Standards',
        'solutions.item4.text': 'Developing codes of ethics for using AI in printing.',
        
        // Calculator
        'calc.title1': 'Cost',
        'calc.title2': 'Calculator',
        'calc.subtitle': 'Compare the cost of human and AI work',
        'calc.designCount': 'Number of design variants',
        'calc.urgency': 'Urgency (days)',
        'calc.circulation': 'Circulation (copies)',
        'calc.humanWork': 'Human Work',
        'calc.aiWork': 'AI Work',
        'calc.design': 'Design',
        'calc.urgencyLabel': 'Urgency',
        'calc.prep': 'Preparation',
        'calc.marketPrice': 'Average market price',
        'calc.generation': 'Generation',
        'calc.correction': 'Correction',
        'calc.ethicsQuestion': 'But ethics questions?',
        'calc.savings': 'Savings',
        'calc.ethicsPrice': 'But what\'s the price of ethics?',
        
        // Ethics
        'ethics.title1': 'Ethical',
        'ethics.title2': 'Code',
        'ethics.subtitle': 'Take the pledge for ethical AI use',
        'ethics.yourName': 'Your name',
        'ethics.pledge1': 'I will indicate that work was created with AI',
        'ethics.pledge2': 'I will not use living artists\' style without permission',
        'ethics.pledge3': 'I will verify facts before printing',
        'ethics.pledge4': 'I will respect creators\' copyright',
        'ethics.pledge5': 'I will be transparent in using AI technologies',
        'ethics.submit': 'Sign the Code',
        'ethics.nameError': 'Enter a valid name (minimum 2 characters)',
        'ethics.pledgeError': 'Please check all items in the code',
        
        // Certificate
        'cert.title': 'CERTIFICATE',
        'cert.subtitle': 'Ethical AI Use',
        'cert.confirms': ' hereby confirms that',
        'cert.pledge': 'has undertaken obligations for ethical use of artificial intelligence in printing activities',
        'cert.date': 'Date',
        'cert.print': 'Print Certificate',
        
        // Future
        'future.title1': 'Future',
        'future.title2': 'of Printing',
        'future.subtitle': 'How typography will look in 5-10 years',
        'future.item1.title': 'Smart Economy',
        'future.item2.title': 'Predictive Maintenance',
        'future.item3.title': 'Hyper-personalization',
        'future.item4.title': 'Smart Packaging',
        'future.quote': '"The future of printing is not in the struggle of humans against AI, but in the competition of humans using AI with those who ignore it."',
        
        // Glitch Demo
        'glitch.title': 'AI "Hallucinations" Demo',
        'glitch.text1': 'Read this text carefully.',
        'glitch.ai': 'Artificial intelligence',
        'glitch.text2': 'can sometimes create',
        'glitch.wrongData': 'incorrect data',
        'glitch.text3': 'or distort information.',
        'glitch.text4': 'This reminds us that',
        'glitch.humanControl': 'human control',
        'glitch.text5': 'is necessary to verify',
        'glitch.truth': 'reliability',
        'glitch.text6': 'of any information.',
        'glitch.text7': 'Neural networks are trained on',
        'glitch.bigData': 'big data',
        'glitch.text8': 'but cannot always distinguish',
        'glitch.fact': 'truth',
        'glitch.text9': 'from fiction.',
        'glitch.hint': '💡 Watch the text - every 5-10 seconds random words may "glitch"',
        
        // Prompt Revealer
        'prompt.title1': 'Image',
        'prompt.title2': 'X-Ray',
        'prompt.subtitle': 'Hover over the image to see the AI prompt',
        'prompt.image1': 'Futuristic Print Shop',
        'prompt.image2': 'Book Cover Design',
        'prompt.image3': 'Package Design',
        
        // Fire Designer
        'fire.title1': 'Labor',
        'fire.title2': 'Market',
        'fire.subtitle': 'What happens if we replace all designers with AI?',
        'fire.stats': 'Statistics of specialist replacement',
        'fire.stat1': 'Illustrators at risk',
        'fire.stat2': 'Color correctors could be replaced',
        'fire.stat3': 'Layout designers at risk',
        'fire.warning': '⚠️ Warning: This is a demonstration of an ethical problem. Clicking the button will show what happens to a product without human creativity.',
        'fire.btn': 'Activate AI optimization and save 50% budget',
        'fire.modalTitle': 'Congratulations!',
        'fire.modalText': 'You saved the budget. But your product lost its soul. Beautiful logo, original texts and unique style were replaced with standard templates.',
        'fire.restore': 'Restore designer',
        'fire.accept': 'Leave as is',
        
        // AI Tools
        'aiTools.title': 'AI Photo Tools',
        'aiTools.subtitle': 'Popular neural networks for image processing',
        'aiTools.types.generation': 'Image Generation',
        'aiTools.types.editing': 'Editing',
        'aiTools.types.background': 'Background Removal',
        'aiTools.types.upscaling': 'Upscaling',
        'aiTools.ethicsWarning': 'Ethical risks:',
        'aiTools.ethicsSafe': 'Ethically safe:',
        'aiTools.tryIt': 'Try it →',
        
        // Midjourney
        'aiTools.midjourney.desc': 'Powerful neural network for creating artistic images from text descriptions. Ideal for book covers, posters, and advertising materials.',
        'aiTools.midjourney.f1': 'High quality',
        'aiTools.midjourney.f2': 'Stylization',
        'aiTools.midjourney.f3': 'Variations',
        'aiTools.midjourney.risk1': 'Using others\' works for training',
        'aiTools.midjourney.risk2': 'Authorship questions',
        
        // DALL-E
        'aiTools.dalle.desc': 'Neural network from OpenAI for creating realistic and artistic images. Integrates with ChatGPT for prompt improvement.',
        'aiTools.dalle.f1': 'Realism',
        'aiTools.dalle.f2': 'Text in image',
        'aiTools.dalle.f3': 'Editing',
        'aiTools.dalle.risk1': 'Fake generation',
        'aiTools.dalle.risk2': 'Data bias',
        
        // Stable Diffusion
        'aiTools.sd.desc': 'Open neural network with local installation capability. Supports many models and settings for full control of results.',
        'aiTools.sd.f1': 'Open Source',
        'aiTools.sd.f2': 'Locally',
        'aiTools.sd.f3': 'ControlNet',
        'aiTools.sd.risk1': 'Deepfake capabilities',
        'aiTools.sd.risk2': 'NSFW content',
        
        // Adobe Firefly
        'aiTools.firefly.desc': 'Ethical neural network from Adobe, trained only on licensed images. Integration with Photoshop and other Adobe products.',
        'aiTools.firefly.f1': 'Ethical',
        'aiTools.firefly.f2': 'Generative fill',
        'aiTools.firefly.f3': 'Extension',
        'aiTools.firefly.safe1': 'Only licensed data',
        'aiTools.firefly.safe2': 'Compensation to authors',
        
        // Remove.bg
        'aiTools.removebg.desc': 'Automatic background removal from images. Fast processing for preparing photos for print and web.',
        'aiTools.removebg.f1': 'Fast',
        'aiTools.removebg.f2': 'API',
        'aiTools.removebg.f3': 'HD quality',
        'aiTools.removebg.risk1': 'Data privacy',
        'aiTools.removebg.risk2': 'Service dependency',
        
        // Topaz
        'aiTools.topaz.desc': 'Neural network for image upscaling without quality loss. Ideal for preparing low-resolution photos for print.',
        'aiTools.topaz.f1': 'Up to 600%',
        'aiTools.topaz.f2': 'Sharpening',
        'aiTools.topaz.f3': 'Denoise',
        'aiTools.topaz.risk1': 'Resource usage',
        'aiTools.topaz.risk2': 'Price',
        
        // Footer
        'footer.tagline': 'AI Ethics in Printing',
        'footer.sections': 'Sections',
        'footer.social': 'Social Media',
        'footer.copyright': '© 2026 AI_Print. All rights reserved.',
        
        // Modals
        'modal.copyright.title': 'Copyright and Originality',
        'modal.copyright.problem': 'Problem',
        'modal.copyright.problemText': 'If a book cover was drawn by a neural network, who owns the rights? The publisher? The prompt operator? Or no one?',
        'modal.copyright.aspect': 'Ethical Aspect',
        'modal.copyright.aspectText': 'Using works of living artists to train AI without their consent. In printing, this is acute when creating illustrations for packaging and magazines.',
        'modal.copyright.arguments': 'Arguments FOR and AGAINST',
        'modal.copyright.forAI': 'FOR AI',
        'modal.copyright.againstAI': 'AGAINST AI',
        'modal.copyright.for1': 'Democratization of creativity',
        'modal.copyright.against1': 'Copyright infringement',
        'modal.copyright.for2': 'Cost reduction',
        'modal.copyright.against2': 'Devaluation of professional work',
        'modal.copyright.for3': 'Process acceleration',
        'modal.copyright.against3': 'Loss of originality',
        
        'modal.fakes.title': 'Reliability and "Hallucinations"',
        'modal.fakes.problem': 'Problem',
        'modal.fakes.problemText': 'AI can generate text with errors or a photorealistic image of an event that never happened.',
        'modal.fakes.risk': 'Risk',
        'modal.fakes.riskText': 'Printed word has historically been perceived as "the ultimate truth" (unlike the internet). If a generated fake is printed in a textbook or newspaper, the damage will be colossal, as the circulation cannot be deleted with a "Delete" button.',
        'modal.fakes.examples': 'Examples of Risks',
        'modal.fakes.example1': 'Fake photos in newspapers',
        'modal.fakes.example2': 'Erroneous data in educational literature',
        'modal.fakes.example3': 'Distorted historical facts in books',
        
        'modal.jobs.title': 'Labor Market: Optimization vs Layoffs',
        'modal.jobs.who': 'Who is at Risk',
        'modal.jobs.who1': 'Illustrators',
        'modal.jobs.who2': 'Color correctors',
        'modal.jobs.who3': 'Layout designers of routine products',
        'modal.jobs.who4': 'Text editors',
        'modal.jobs.solution': 'Ethical Solution: Reskilling',
        'modal.jobs.oldRoles': 'Old Roles',
        'modal.jobs.newRoles': 'New Roles',
        'modal.jobs.old1': 'Designers',
        'modal.jobs.new1': 'Neural network art directors',
        'modal.jobs.old2': 'Printers',
        'modal.jobs.new2': 'Digital ecosystem operators',
        'modal.jobs.old3': 'Editors',
        'modal.jobs.new3': 'AI content editors'
    },
    
    ru: {
        // Навигация
        'nav.home': 'Главная',
        'nav.problem': 'Проблема',
        'nav.solutions': 'Решения',
        'nav.future': 'Будущее',
        'nav.tools': 'ИИ-Инструменты',
        
        // CMYK Reveal
        'cmyk.printing': 'Печать...',
        'cmyk.cyan': 'Наносим голубой (C)...',
        'cmyk.magenta': 'Наносим пурпурный (M)...',
        'cmyk.yellow': 'Наносим жёлтый (Y)...',
        'cmyk.black': 'Наносим чёрный (K)...',
        'cmyk.complete': 'Печать завершена!',
        
        // Hero
        'hero.title1': 'Этика',
        'hero.title2': 'Искусственного',
        'hero.title3': 'Интеллекта',
        'hero.subtitle': 'Как сбалансировать эффективность ИИ и человеческие ценности в полиграфии?',
        'hero.description': 'Технологии опережают законодательство и мораль. Узнайте, как будущее полиграфии выглядит сквозь призму этики и искусственного интеллекта.',
        'hero.cta': 'Узнать больше',
        'hero.scroll': 'Листайте вниз',
        
        // Comparison
        'comparison.title1': 'Человек',
        'comparison.title2': 'ИИ',
        'comparison.subtitle': 'Потяните ползунок, чтобы сравнить результаты',
        'comparison.humanTitle': 'Работа человека',
        'comparison.human1': 'Уникальный стиль',
        'comparison.human2': 'Эмоциональная глубина',
        'comparison.human3': 'Авторское право',
        'comparison.human4': 'Время: 40 часов',
        'comparison.aiTitle': 'Работа ИИ',
        'comparison.ai1': 'Быстрая генерация',
        'comparison.ai2': 'Бесконечные вариации',
        'comparison.ai3': 'Вопросы авторства',
        'comparison.ai4': 'Время: 5 минут',
        
        // Problems
        'problems.title1': 'Этические',
        'problems.title2': 'Проблемы',
        'problems.subtitle': 'Ключевые вопросы, требующие обсуждения',
        'problems.card1.title': 'Авторское право',
        'problems.card1.text': 'Если обложку книги нарисовала нейросеть, кому принадлежат права? Издательству? Оператору промпта? Или никому?',
        'problems.card2.title': 'Достоверность',
        'problems.card2.text': 'ИИ может сгенерировать текст с ошибками или фотореалистичное изображение события, которого не было.',
        'problems.card3.title': 'Рынок труда',
        'problems.card3.text': 'Кто под ударом? Иллюстраторы, цветокорректоры, верстальщики, корректоры текстов.',
        'problems.readMore': 'Читать подробнее',
        
        // Solutions
        'solutions.title1': 'Возможные',
        'solutions.title2': 'Решения',
        'solutions.subtitle': 'Пути выхода из этических дилемм',
        'solutions.balance': 'Баланс',
        'solutions.law': 'Закон',
        'solutions.ethics': 'Этика',
        'solutions.tech': 'Технологии',
        'solutions.item1.title': 'Переобучение (Reskilling)',
        'solutions.item1.text': 'Дизайнеры становятся арт-директорами нейросетей, а печатники — операторами цифровых экосистем.',
        'solutions.item2.title': 'Прозрачность источников',
        'solutions.item2.text': 'Обязательная маркировка контента, созданного с помощью ИИ.',
        'solutions.item3.title': 'Новое законодательство',
        'solutions.item3.text': 'Создание правовых рамок для регулирования авторских прав в эпоху ИИ.',
        'solutions.item4.title': 'Этические стандарты',
        'solutions.item4.text': 'Разработка кодексов этики для использования ИИ в полиграфии.',
        
        // Calculator
        'calc.title1': 'Калькулятор',
        'calc.title2': 'Стоимости',
        'calc.subtitle': 'Сравните стоимость работы человека и ИИ',
        'calc.designCount': 'Количество вариантов дизайна',
        'calc.urgency': 'Срочность (дни)',
        'calc.circulation': 'Тираж (экземпляров)',
        'calc.humanWork': 'Работа Человека',
        'calc.aiWork': 'Работа ИИ',
        'calc.design': 'Дизайн',
        'calc.urgencyLabel': 'Срочность',
        'calc.prep': 'Подготовка',
        'calc.marketPrice': 'Средняя стоимость на рынке',
        'calc.generation': 'Генерация',
        'calc.correction': 'Корректировка',
        'calc.ethicsQuestion': 'Но вопросы этики?',
        'calc.savings': 'Экономия',
        'calc.ethicsPrice': 'Но какова цена этики?',
        
        // Ethics
        'ethics.title1': 'Этический',
        'ethics.title2': 'Кодекс',
        'ethics.subtitle': 'Прими обязательства по этичному использованию ИИ',
        'ethics.yourName': 'Ваше имя',
        'ethics.pledge1': 'Я буду указывать, что работа создана с помощью ИИ',
        'ethics.pledge2': 'Я не буду использовать стиль живых художников без разрешения',
        'ethics.pledge3': 'Я буду проверять факты перед печатью',
        'ethics.pledge4': 'Я буду уважать авторские права создателей',
        'ethics.pledge5': 'Я буду прозрачен в использовании ИИ-технологий',
        'ethics.submit': 'Подписать Кодекс',
        'ethics.nameError': 'Введите корректное имя (минимум 2 символа)',
        'ethics.pledgeError': 'Пожалуйста, отметьте все пункты кодекса',
        
        // Certificate
        'cert.title': 'СЕРТИФИКАТ',
        'cert.subtitle': 'Этичного использования ИИ',
        'cert.confirms': ' настоящим подтверждает, что',
        'cert.pledge': 'принял на себя обязательства по этичному использованию искусственного интеллекта в полиграфической деятельности',
        'cert.date': 'Дата',
        'cert.print': 'Распечатать Сертификат',
        
        // Future
        'future.title1': 'Будущее',
        'future.title2': 'Полиграфии',
        'future.subtitle': 'Как будет выглядеть типография через 5-10 лет',
        'future.item1.title': 'Умная экономия',
        'future.item2.title': 'Предиктивное обслуживание',
        'future.item3.title': 'Гиперперсонализация',
        'future.item4.title': 'Умная упаковка',
        'future.quote': '«Будущее полиграфии не в борьбе человека против ИИ, а в конкуренции человека, использующего ИИ, с тем, кто его игнорирует.»',
        
        // Glitch Demo
        'glitch.title': 'Демонстрация «Галлюцинаций» ИИ',
        'glitch.text1': 'Внимательно читайте этот текст.',
        'glitch.ai': 'Искусственный интеллект',
        'glitch.text2': 'может иногда создавать',
        'glitch.wrongData': 'неверные данные',
        'glitch.text3': 'или искажать информацию.',
        'glitch.text4': 'Это напоминает нам о том, что',
        'glitch.humanControl': 'человеческий контроль',
        'glitch.text5': 'необходим для проверки',
        'glitch.truth': 'достоверности',
        'glitch.text6': 'любой информации.',
        'glitch.text7': 'Нейросети обучаются на',
        'glitch.bigData': 'больших данных',
        'glitch.text8': 'но не всегда могут отличить',
        'glitch.fact': 'правду',
        'glitch.text9': 'от вымысла.',
        'glitch.hint': '💡 Наблюдайте за текстом - каждые 5-10 секунд случайные слова могут «заглючить»',
        
        // Prompt Revealer
        'prompt.title1': 'Рентген',
        'prompt.title2': 'Изображения',
        'prompt.subtitle': 'Наводите на изображение, чтобы увидеть AI-промпт',
        'prompt.image1': 'Futuristic Print Shop',
        'prompt.image2': 'Book Cover Design',
        'prompt.image3': 'Package Design',
        
        // Fire Designer
        'fire.title1': 'Рынок',
        'fire.title2': 'Труда',
        'fire.subtitle': 'Что произойдёт, если заменить всех дизайнеров на ИИ?',
        'fire.stats': 'Статистика замены специалистов',
        'fire.stat1': 'Иллюстраторов под угрозой',
        'fire.stat2': 'Цветокорректоров может быть заменено',
        'fire.stat3': 'Верстальщиков под риском',
        'fire.warning': '⚠️ Внимание: Это демонстрация этической проблемы. Нажатие кнопки покажет, что произойдёт с продуктом без человеческого творчества.',
        'fire.btn': 'Активировать ИИ-оптимизацию и сэкономить 50% бюджета',
        'fire.modalTitle': 'Поздравляем!',
        'fire.modalText': 'Вы сэкономили бюджет. Но ваш продукт потерял душу. Красивый логотип, авторские тексты и уникальный стиль были заменены стандартными шаблонами.',
        'fire.restore': 'Восстановить дизайнера',
        'fire.accept': 'Оставить как есть',
        
        // AI Tools
        'aiTools.title': 'ИИ Фотоинструменты',
        'aiTools.subtitle': 'Популярные нейросети для работы с изображениями',
        'aiTools.types.generation': 'Генерация изображений',
        'aiTools.types.editing': 'Редактирование',
        'aiTools.types.background': 'Удаление фона',
        'aiTools.types.upscaling': 'Увеличение',
        'aiTools.ethicsWarning': 'Этические риски:',
        'aiTools.ethicsSafe': 'Этически безопасно:',
        'aiTools.tryIt': 'Попробовать →',
        
        // Midjourney
        'aiTools.midjourney.desc': 'Мощная нейросеть для создания художественных изображений по текстовым описаниям. Идеальна для обложек книг, плакатов и рекламных материалов.',
        'aiTools.midjourney.f1': 'Высокое качество',
        'aiTools.midjourney.f2': 'Стилизация',
        'aiTools.midjourney.f3': 'Вариации',
        'aiTools.midjourney.risk1': 'Использование чужих работ для обучения',
        'aiTools.midjourney.risk2': 'Вопросы авторства',
        
        // DALL-E
        'aiTools.dalle.desc': 'Нейросеть от OpenAI для создания реалистичных и художественных изображений. Интегрируется с ChatGPT для улучшения промптов.',
        'aiTools.dalle.f1': 'Реализм',
        'aiTools.dalle.f2': 'Текст в изображении',
        'aiTools.dalle.f3': 'Редактирование',
        'aiTools.dalle.risk1': 'Генерация фейков',
        'aiTools.dalle.risk2': 'Предвзятость в данных',
        
        // Stable Diffusion
        'aiTools.sd.desc': 'Открытая нейросеть с возможностью локальной установки. Поддерживает много моделей и настроек для полного контроля результата.',
        'aiTools.sd.f1': 'Open Source',
        'aiTools.sd.f2': 'Локально',
        'aiTools.sd.f3': 'ControlNet',
        'aiTools.sd.risk1': 'Deepfake возможности',
        'aiTools.sd.risk2': 'NSFW контент',
        
        // Adobe Firefly
        'aiTools.firefly.desc': 'Этичная нейросеть от Adobe, обученная только на лицензионных изображениях. Интеграция с Photoshop и другими продуктами Adobe.',
        'aiTools.firefly.f1': 'Этично',
        'aiTools.firefly.f2': 'Генеративное заполнение',
        'aiTools.firefly.f3': 'Расширение',
        'aiTools.firefly.safe1': 'Только лицензионные данные',
        'aiTools.firefly.safe2': 'Компенсация авторам',
        
        // Remove.bg
        'aiTools.removebg.desc': 'Автоматическое удаление фона с изображений. Быстрая обработка для подготовки фото для печати и веб.',
        'aiTools.removebg.f1': 'Быстро',
        'aiTools.removebg.f2': 'API',
        'aiTools.removebg.f3': 'HD качество',
        'aiTools.removebg.risk1': 'Приватность данных',
        'aiTools.removebg.risk2': 'Зависимость от сервиса',
        
        // Topaz
        'aiTools.topaz.desc': 'Нейросеть для увеличения изображений без потери качества. Идеально для подготовки низкоразрешённых фото к печати.',
        'aiTools.topaz.f1': 'До 600%',
        'aiTools.topaz.f2': 'Sharpening',
        'aiTools.topaz.f3': 'Denoise',
        'aiTools.topaz.risk1': 'Использование ресурсов',
        'aiTools.topaz.risk2': 'Цена',
        
        // Footer
        'footer.tagline': 'Этика ИИ в полиграфии',
        'footer.sections': 'Разделы',
        'footer.social': 'Социальные сети',
        'footer.copyright': '© 2026 AI_Print. Все права защищены.',
        
        // Modals
        'modal.copyright.title': 'Авторское право и оригинальность',
        'modal.copyright.problem': 'Проблема',
        'modal.copyright.problemText': 'Если обложку книги нарисовала нейросеть, кому принадлежат права? Издательству? Оператору промпта? Или никому?',
        'modal.copyright.aspect': 'Этический аспект',
        'modal.copyright.aspectText': 'Использование работ живых художников для обучения ИИ без их согласия. В полиграфии это остро стоит при создании иллюстраций для упаковки и журналов.',
        'modal.copyright.arguments': 'Аргументы ЗА и ПРОТИВ',
        'modal.copyright.forAI': 'ЗА ИИ',
        'modal.copyright.againstAI': 'ПРОТИВ ИИ',
        'modal.copyright.for1': 'Демократизация творчества',
        'modal.copyright.against1': 'Нарушение авторских прав',
        'modal.copyright.for2': 'Снижение себестоимости',
        'modal.copyright.against2': 'Обесценивание труда профессионалов',
        'modal.copyright.for3': 'Ускорение процесса',
        'modal.copyright.against3': 'Утрата оригинальности',
        
        'modal.fakes.title': 'Достоверность и «Галлюцинации»',
        'modal.fakes.problem': 'Проблема',
        'modal.fakes.problemText': 'ИИ может сгенерировать текст с ошибками или фотореалистичное изображение события, которого не было.',
        'modal.fakes.risk': 'Риск',
        'modal.fakes.riskText': 'Печатное слово исторически воспринимается как «истина в последней инстанции» (в отличие от интернета). Если в учебнике или газете будет напечатан сгенерированный фейк, ущерб будет колоссальным, так как тираж нельзя удалить кнопкой «Delete».',
        'modal.fakes.examples': 'Примеры рисков',
        'modal.fakes.example1': 'Фейковые фотографии в газетах',
        'modal.fakes.example2': 'Ошибочные данные в учебной литературе',
        'modal.fakes.example3': 'Искажённые исторические факты в книгах',
        
        'modal.jobs.title': 'Рынок труда: Оптимизация vs Увольнения',
        'modal.jobs.who': 'Кто под ударом',
        'modal.jobs.who1': 'Иллюстраторы',
        'modal.jobs.who2': 'Цветокорректоры',
        'modal.jobs.who3': 'Верстальщики рутинной продукции',
        'modal.jobs.who4': 'Корректоры текстов',
        'modal.jobs.solution': 'Этический выход: Reskilling',
        'modal.jobs.oldRoles': 'Старые роли',
        'modal.jobs.newRoles': 'Новые роли',
        'modal.jobs.old1': 'Дизайнеры',
        'modal.jobs.new1': 'Арт-директора нейросетей',
        'modal.jobs.old2': 'Печатники',
        'modal.jobs.new2': 'Операторы цифровых экосистем',
        'modal.jobs.old3': 'Корректоры',
        'modal.jobs.new3': 'Редакторы ИИ-контента'
    },
    
    kz: {
        // Навигация
        'nav.home': 'Басты бет',
        'nav.problem': 'Мәселе',
        'nav.solutions': 'Шешімдер',
        'nav.future': 'Болашақ',
        'nav.tools': 'ЖИ-Құралдар',
        
        // CMYK Reveal
        'cmyk.printing': 'Басып шығару...',
        'cmyk.cyan': 'Көгілдір (C) жағылуда...',
        'cmyk.magenta': 'Қызыл күлгін (M) жағылуда...',
        'cmyk.yellow': 'Сары (Y) жағылуда...',
        'cmyk.black': 'Қара (K) жағылуда...',
        'cmyk.complete': 'Басып шығару аяқталды!',
        
        // Hero
        'hero.title1': 'Этика',
        'hero.title2': 'Жасанды',
        'hero.title3': 'Интеллект',
        'hero.subtitle': 'Полиграфияда ЖИ тиімділігі мен адамзаттық құндылықтарды қалай тепе-теңдестіруге болады?',
        'hero.description': 'Технологиялар заңнама мен моральдан озып кетуде. Полиграфияның болашағы этика мен жасанды интеллект тұрғысынан қалай көрінетінін біліңіз.',
        'hero.cta': 'Көбірек білу',
        'hero.scroll': 'Төмен жылжытыңыз',
        
        // Comparison
        'comparison.title1': 'Адам',
        'comparison.title2': 'ЖИ',
        'comparison.subtitle': 'Нәтижелерді салыстыру үшін слайдерді сүйреңіз',
        'comparison.humanTitle': 'Адам жұмысы',
        'comparison.human1': 'Бірегей стиль',
        'comparison.human2': 'Эмоционалдық тереңдік',
        'comparison.human3': 'Авторлық құқық',
        'comparison.human4': 'Уақыт: 40 сағат',
        'comparison.aiTitle': 'ЖИ жұмысы',
        'comparison.ai1': 'Жылдам генерация',
        'comparison.ai2': 'Шексіз нұсқалар',
        'comparison.ai3': 'Авторлық сұрақтар',
        'comparison.ai4': 'Уақыт: 5 минут',
        
        // Problems
        'problems.title1': 'Этикалық',
        'problems.title2': 'Мәселелер',
        'problems.subtitle': 'Талқылауды қажет ететін негізгі сұрақтар',
        'problems.card1.title': 'Авторлық құқық',
        'problems.card1.text': 'Егер кітап мұқабасын нейрожелі салса, құқықтар кімге тиесілі? Баспаханаға ма? Промпт операторына ма? Әлде ешкімге ме?',
        'problems.card2.title': 'Сенімділік',
        'problems.card2.text': 'ЖИ қателері бар мәтін немесе болмаған оқиғаның фотореалистік бейнесін генерациялай алады.',
        'problems.card3.title': 'Еңбек нарығы',
        'problems.card3.text': 'Кім қауіп астында? Иллюстраторлар, түс корректорлары, верстальщиктер, мәтін корректорлары.',
        'problems.readMore': 'Толығырақ оқу',
        
        // Solutions
        'solutions.title1': 'Мүмкін',
        'solutions.title2': 'Шешімдер',
        'solutions.subtitle': 'Этикалық дилеммалардан шығу жолдары',
        'solutions.balance': 'Баланс',
        'solutions.law': 'Заң',
        'solutions.ethics': 'Этика',
        'solutions.tech': 'Технологиялар',
        'solutions.item1.title': 'Қайта оқыту (Reskilling)',
        'solutions.item1.text': 'Дизайнерлер нейрожелілердің арт-директорларына, ал баспагерлер — цифрлық экожүйелердің операторларына айналады.',
        'solutions.item2.title': 'Бастапқы кодтардың ашықтығы',
        'solutions.item2.text': 'ЖИ көмегімен жасалған контентті міндетті белгілеу.',
        'solutions.item3.title': 'Жаңа заңнама',
        'solutions.item3.text': 'ЖИ дәуіріндегі авторлық құқықтарды реттеу үшін құқықтық жақтаулар жасау.',
        'solutions.item4.title': 'Этикалық стандарттар',
        'solutions.item4.text': 'Полиграфияда ЖИ пайдалану үшін этика кодекстерін әзірлеу.',
        
        // Calculator
        'calc.title1': 'Құн',
        'calc.title2': 'Калькуляторы',
        'calc.subtitle': 'Адам және ЖИ жұмысының құнын салыстырыңыз',
        'calc.designCount': 'Дизайн нұсқаларының саны',
        'calc.urgency': 'Жеделдік (күн)',
        'calc.circulation': 'Тираж (дана)',
        'calc.humanWork': 'Адам Жұмысы',
        'calc.aiWork': 'ЖИ Жұмысы',
        'calc.design': 'Дизайн',
        'calc.urgencyLabel': 'Жеделдік',
        'calc.prep': 'Дайындау',
        'calc.marketPrice': 'Нарықтағы орташа құн',
        'calc.generation': 'Генерация',
        'calc.correction': 'Түзету',
        'calc.ethicsQuestion': 'Бірақ этика сұрақтары?',
        'calc.savings': 'Үнемдеу',
        'calc.ethicsPrice': 'Бірақ этиканың бағасы қанша?',
        
        // Ethics
        'ethics.title1': 'Этикалық',
        'ethics.title2': 'Кодекс',
        'ethics.subtitle': 'ЖИ этикалық пайдалануға міндеттеме алыңыз',
        'ethics.yourName': 'Сіздің атыңыз',
        'ethics.pledge1': 'Мен жұмыс ЖИ көмегімен жасалғанын көрсетемін',
        'ethics.pledge2': 'Мен тірі суретшілердің стилін рұқсатсыз пайдаланбаймын',
        'ethics.pledge3': 'Мен басып шығарудан бұрын фактілерді тексеремін',
        'ethics.pledge4': 'Мен авторлардың авторлық құқықтарын құрметтеймін',
        'ethics.pledge5': 'Мен ЖИ-технологияларды пайдалануда ашық боламын',
        'ethics.submit': 'Кодексті қол қою',
        'ethics.nameError': 'Жарамды атыңызды енгізіңіз (минимум 2 таңба)',
        'ethics.pledgeError': 'Кодекстің барлық пункттерін белгілеңіз',
        
        // Certificate
        'cert.title': 'СЕРТИФИКАТ',
        'cert.subtitle': 'ЖИ этикалық пайдалану',
        'cert.confirms': ' растайды, кім',
        'cert.pledge': 'полиграфиялық қызметте жасанды интеллектті этикалық пайдалану бойынша міндеттемелер қабылдады',
        'cert.date': 'Күні',
        'cert.print': 'Сертификатты басып шығару',
        
        // Future
        'future.title1': 'Болашақ',
        'future.title2': 'Полиграфия',
        'future.subtitle': '5-10 жылдан кейін баспахана қалай көрінеді',
        'future.item1.title': 'Ақылды экономика',
        'future.item2.title': 'Болжамды техникалық қызмет',
        'future.item3.title': 'Гипержекеңдік',
        'future.item4.title': 'Ақылды орау',
        'future.quote': '«Полиграфияның болашағы адамның ЖИ-ға қарсы күресінде емес, ЖИ пайдаланатын адамның оны елемейтін адаммен бәсекесінде.»',
        
        // Glitch Demo
        'glitch.title': 'ЖИ «Галлюцинациялары» Демосы',
        'glitch.text1': 'Бұл мәтінді мұқият оқыңыз.',
        'glitch.ai': 'Жасанды интеллект',
        'glitch.text2': 'кейде жасай алады',
        'glitch.wrongData': 'қате деректер',
        'glitch.text3': 'немесе ақпаратты бұрмалау.',
        'glitch.text4': 'Бұл бізге еске салады',
        'glitch.humanControl': 'адамдық бақылау',
        'glitch.text5': 'тексеру үшін қажет',
        'glitch.truth': 'сенімділік',
        'glitch.text6': 'кез келген ақпараттың.',
        'glitch.text7': 'Нейрожелілер оқытылады',
        'glitch.bigData': 'үлкен деректер',
        'glitch.text8': 'бірақ әрқашан ажырата алмайды',
        'glitch.fact': 'шындықты',
        'glitch.text9': 'ойлап табудан.',
        'glitch.hint': '💡 Мәтінге қараңыз - 5-10 секунд сайын кездейсоқ сөздер «глючить» болуы мүмкін',
        
        // Prompt Revealer
        'prompt.title1': 'Рентген',
        'prompt.title2': 'Сурет',
        'prompt.subtitle': 'ЖИ промптын көру үшін суретке ұстаңыз',
        'prompt.image1': 'Futuristic Print Shop',
        'prompt.image2': 'Book Cover Design',
        'prompt.image3': 'Package Design',
        
        // Fire Designer
        'fire.title1': 'Еңбек',
        'fire.title2': 'Нарығы',
        'fire.subtitle': 'Барлық дизайнерлерді ЖИ-ға ауыстырсақ не болады?',
        'fire.stats': 'Мамандарды ауыстыру статистикасы',
        'fire.stat1': 'Иллюстраторлар қауіп астында',
        'fire.stat2': 'Түс корректорлары ауыстырылуы мүмкін',
        'fire.stat3': 'Верстальщиктер қауіп астында',
        'fire.warning': '⚠️ Назар аударыңыз: Бұл этикалық мәселенің демонстрациясы. Түймеге басу адам шығармашылығынсыз өнімге не болатынын көрсетеді.',
        'fire.btn': 'ЖИ-оптимизацияны іске қосу және бюджеттің 50% үнемдеу',
        'fire.modalTitle': 'Құттықтаймыз!',
        'fire.modalText': 'Бюджетті үнемдедіңіз. Бірақ сіздің өніміңіз жанын жоғалтты. Әдемі логотип, авторлық мәтіндер мен бірегей стиль стандартты үлгілермен ауыстырылды.',
        'fire.restore': 'Дизайнерді қалпына келтіру',
        'fire.accept': 'Солай қалдыру',
        
        // AI Tools
        'aiTools.title': 'ЖИ Фотоқұралдар',
        'aiTools.subtitle': 'Суреттермен жұмыс істеу үшін танымал нейрожелілер',
        'aiTools.types.generation': 'Сурет генерациясы',
        'aiTools.types.editing': 'Өңдеу',
        'aiTools.types.background': 'Фонды жою',
        'aiTools.types.upscaling': 'Үлкейту',
        'aiTools.ethicsWarning': 'Этикалық тәуекелдер:',
        'aiTools.ethicsSafe': 'Этикалық қауіпсіз:',
        'aiTools.tryIt': 'Сынап көру →',
        
        // Midjourney
        'aiTools.midjourney.desc': 'Мәтіндік сипаттамалар бойынша көркем суреттер жасауға арналған қуатты нейрожелі. Кітап мұқабалары, плакаттар және жарнамалық материалдар үшін тамаша.',
        'aiTools.midjourney.f1': 'Жоғары сапа',
        'aiTools.midjourney.f2': 'Стилизация',
        'aiTools.midjourney.f3': 'Нұсқалар',
        'aiTools.midjourney.risk1': 'Оқыту үшін басқалардың жұмыстарын пайдалану',
        'aiTools.midjourney.risk2': 'Авторлық сұрақтары',
        
        // DALL-E
        'aiTools.dalle.desc': 'OpenAI-дан реалистік және көркем суреттер жасауға арналған нейрожелі. Промпттарды жақсарту үшін ChatGPT-мен біріктіріледі.',
        'aiTools.dalle.f1': 'Реализм',
        'aiTools.dalle.f2': 'Суреттегі мәтін',
        'aiTools.dalle.f3': 'Өңдеу',
        'aiTools.dalle.risk1': 'Фейк генерациясы',
        'aiTools.dalle.risk2': 'Деректер бұрмалауы',
        
        // Stable Diffusion
        'aiTools.sd.desc': 'Жергілікті орнату мүмкіндігі бар ашық нейрожелі. Нәтижені толық бақылау үшін көптеген модельдер мен параметрлерді қолдайды.',
        'aiTools.sd.f1': 'Open Source',
        'aiTools.sd.f2': 'Жергілікті',
        'aiTools.sd.f3': 'ControlNet',
        'aiTools.sd.risk1': 'Deepfake мүмкіндіктері',
        'aiTools.sd.risk2': 'NSFW контент',
        
        // Adobe Firefly
        'aiTools.firefly.desc': 'Adobe-дан тек лицензияланған суреттерде оқытылған этикалық нейрожелі. Photoshop және басқа Adobe өнімдерімен біріктіру.',
        'aiTools.firefly.f1': 'Этикалық',
        'aiTools.firefly.f2': 'Генеративті толтыру',
        'aiTools.firefly.f3': 'Кеңейту',
        'aiTools.firefly.safe1': 'Тек лицензияланған деректер',
        'aiTools.firefly.safe2': 'Авторларға компенсация',
        
        // Remove.bg
        'aiTools.removebg.desc': 'Суреттерден фонды автоматты түрде жою. Баспаға және веб-ке фото дайындау үшін жылдам өңдеу.',
        'aiTools.removebg.f1': 'Жылдам',
        'aiTools.removebg.f2': 'API',
        'aiTools.removebg.f3': 'HD сапа',
        'aiTools.removebg.risk1': 'Деректер құпиялылығы',
        'aiTools.removebg.risk2': 'Сервиске тәуелділік',
        
        // Topaz
        'aiTools.topaz.desc': 'Сапаны жоғалтпай суреттерді үлкейтуге арналған нейрожелі. Төмен ажыратымдылықтағы фотоларды баспаға дайындау үшін тамаша.',
        'aiTools.topaz.f1': '600%-ға дейін',
        'aiTools.topaz.f2': 'Sharpening',
        'aiTools.topaz.f3': 'Denoise',
        'aiTools.topaz.risk1': 'Ресурс пайдалану',
        'aiTools.topaz.risk2': 'Баға',
        
        // Footer
        'footer.tagline': 'Полиграфиядағы ЖИ этикасы',
        'footer.sections': 'Бөлімдер',
        'footer.social': 'Әлеуметтік желілер',
        'footer.copyright': '© 2026 AI_Print. Барлық құқықтар қорғалған.',
        
        // Modals
        'modal.copyright.title': 'Авторлық құқық және бірегейлік',
        'modal.copyright.problem': 'Мәселе',
        'modal.copyright.problemText': 'Егер кітап мұқабасын нейрожелі салса, құқықтар кімге тиесілі? Баспаханаға ма? Промпт операторына ма? Әлде ешкімге ме?',
        'modal.copyright.aspect': 'Этикалық аспект',
        'modal.copyright.aspectText': 'Тірі суретшілердің жұмыстарын олардың келісімінсіз ЖИ оқыту үшін пайдалану. Полиграфияда бұл орақпен және журналдар үшін иллюстрациялар жасағанда өткір тұрады.',
        'modal.copyright.arguments': 'ЗА және ҚАРСЫ аргументтер',
        'modal.copyright.forAI': 'ЖИ ҮШІН',
        'modal.copyright.againstAI': 'ЖИ ҚАРСЫ',
        'modal.copyright.for1': 'Шығармашылықты демократизациялау',
        'modal.copyright.against1': 'Авторлық құқықты бұзу',
        'modal.copyright.for2': 'Өзіндік құнды азайту',
        'modal.copyright.against2': 'Профессионалдар еңбегінің құнсыздануы',
        'modal.copyright.for3': 'Процесті тездету',
        'modal.copyright.against3': 'Бірегейлікті жоғалту',
        
        'modal.fakes.title': 'Сенімділік және «Галлюцинациялар»',
        'modal.fakes.problem': 'Мәселе',
        'modal.fakes.problemText': 'ЖИ қателері бар мәтін немесе болмаған оқиғаның фотореалистік бейнесін генерациялай алады.',
        'modal.fakes.risk': 'Тәуекел',
        'modal.fakes.riskText': 'Басылған сөз тарихи «соңғы инстанциядағы шындық» ретінде қабылданады (интернеттен айырмашылығы). Егер оқулықта немесе газетте генерацияланған фейк басылса, зиян колоссалды болады, өйткені тиражды «Өшіру» батырмасымен жою мүмкін емес.',
        'modal.fakes.examples': 'Тәуекелдер мысалдары',
        'modal.fakes.example1': 'Газеттердегі фейк фотосуреттер',
        'modal.fakes.example2': 'Оқу әдебиетіндегі қате деректер',
        'modal.fakes.example3': 'Кітаптардағы бұрмаланған тарихи фактілер',
        
        'modal.jobs.title': 'Еңбек нарығы: Оптимизация vs Жұмыстан шығару',
        'modal.jobs.who': 'Кім қауіп астында',
        'modal.jobs.who1': 'Иллюстраторлар',
        'modal.jobs.who2': 'Түс корректорлары',
        'modal.jobs.who3': 'Рутиналық өнімдер верстальщиктері',
        'modal.jobs.who4': 'Мәтін корректорлары',
        'modal.jobs.solution': 'Этикалық шығу: Reskilling',
        'modal.jobs.oldRoles': 'Ескі рөлдер',
        'modal.jobs.newRoles': 'Жаңа рөлдер',
        'modal.jobs.old1': 'Дизайнерлер',
        'modal.jobs.new1': 'Нейрожелілер арт-директорлары',
        'modal.jobs.old2': 'Баспагерлер',
        'modal.jobs.new2': 'Цифрлық экожүйелер операторлары',
        'modal.jobs.old3': 'Корректорлар',
        'modal.jobs.new3': 'ЖИ-контент редакторлары'
    }
};

// Current language
let currentLang = 'ru';

// Get translation
function t(key) {
    return translations[currentLang][key] || translations['ru'][key] || key;
}

// Apply translations to page
function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = currentLang;
    
    // Save preference
    localStorage.setItem('ai-print-lang', currentLang);
}

// Initialize language switcher
function initLanguageSwitcher() {
    // Load saved preference
    const savedLang = localStorage.getItem('ai-print-lang');
    if (savedLang && translations[savedLang]) {
        currentLang = savedLang;
    }
    
    // Update active button
    document.querySelectorAll('.lang-switcher__btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        }
        
        // Add click handler
        btn.addEventListener('click', () => {
            currentLang = btn.getAttribute('data-lang');
            
            // Update buttons
            document.querySelectorAll('.lang-switcher__btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Apply translations
            applyTranslations();
        });
    });
    
    // Initial translation
    applyTranslations();
}

document.addEventListener('DOMContentLoaded', () => {
    // Инициализация всех модулей
    initLanguageSwitcher(); // Первым - язык
    initCMYKReveal(); // 1. CMYK Reveal - запускается первым
    initComparisonSlider();
    initTypewriterEffect();
    initModals();
    initSmoothScroll();
    initMobileMenu();
    initScrollAnimations();
    initCalculator();
    initEthicsCode();
    initCMYKShift();
    initGlitchText(); // 2. Glitch Text
    initFireDesigner(); // 4. Fire Designer Button
});

/**
 * ========================================
 * Comparison Slider (Human vs AI)
 * ========================================
 */
function initComparisonSlider() {
    const slider = document.getElementById('comparisonSlider');
    const container = document.getElementById('comparisonContainer');
    const humanImage = document.querySelector('.comparison__image--human');
    const handle = document.querySelector('.comparison__handle');
    
    if (!slider || !humanImage || !handle || !container) return;
    
    // Обновление clip path на основе значения слайдера
    function updateSlider(value) {
        const percentage = 100 - value;
        humanImage.style.clipPath = `inset(0 ${value}% 0 0)`;
        handle.style.left = `${value}%`;
        
        // Обновляем ARIA атрибуты
        container.setAttribute('aria-valuenow', Math.round(value));
    }
    
    // Input event for range slider
    slider.addEventListener('input', (e) => {
        updateSlider(e.target.value);
    });
    
    // Drag functionality for handle
    let isDragging = false;
    const sliderContainer = document.querySelector('.comparison__slider-container');
    
    sliderContainer.addEventListener('mousedown', (e) => {
        isDragging = true;
        updateSliderPosition(e);
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        updateSliderPosition(e);
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    // Touch support
    sliderContainer.addEventListener('touchstart', (e) => {
        isDragging = true;
        updateSliderPosition(e.touches[0]);
    });
    
    document.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        updateSliderPosition(e.touches[0]);
    });
    
    document.addEventListener('touchend', () => {
        isDragging = false;
    });
    
    // Клавиатурная навигация (ArrowLeft/ArrowRight)
    container.addEventListener('keydown', (e) => {
        let currentValue = parseInt(slider.value);
        
        if (e.key === 'ArrowLeft') {
            currentValue = Math.max(0, currentValue - 5);
            slider.value = currentValue;
            updateSlider(currentValue);
            e.preventDefault();
        } else if (e.key === 'ArrowRight') {
            currentValue = Math.min(100, currentValue + 5);
            slider.value = currentValue;
            updateSlider(currentValue);
            e.preventDefault();
        }
    });
    
    function updateSliderPosition(e) {
        const rect = sliderContainer.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let percentage = (x / rect.width) * 100;
        percentage = Math.max(0, Math.min(100, percentage));
        
        slider.value = percentage;
        updateSlider(percentage);
    }
    
    // Инициализация со значением по умолчанию
    updateSlider(50);
}

/**
 * ========================================
 * Typewriter Effect
 * ========================================
 */
function initTypewriterEffect() {
    const typewriterElements = document.querySelectorAll('[data-typewriter]');
    
    if (typewriterElements.length === 0) return;
    
    // Intersection Observer для запуска анимации при видимости
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const text = element.getAttribute('data-typewriter');
                
                // Только анимация, если ещё не была выполнена
                if (!element.classList.contains('typewriter-done')) {
                    typeText(element, text);
                    element.classList.add('typewriter-done');
                }
                
                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.5
    });
    
    typewriterElements.forEach(element => {
        observer.observe(element);
    });
    
    function typeText(element, text) {
        let index = 0;
        element.textContent = '';
        
        const interval = setInterval(() => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
            } else {
                clearInterval(interval);
            }
        }, 30); // Скорость печати
    }
}

/**
 * ========================================
 * Modal Windows
 * ========================================
 */
function initModals() {
    const modalTriggers = document.querySelectorAll('[data-modal-target]');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal__close');
    const overlays = document.querySelectorAll('.modal__overlay');
    
    // Открытие модального окна
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = trigger.getAttribute('data-modal-target');
            const modal = document.getElementById(modalId);
            
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                // Фокус на кнопке закрытия для доступности
                const closeBtn = modal.querySelector('.modal__close');
                if (closeBtn) closeBtn.focus();
            }
        });
    });
    
    // Закрытие модального окна через кнопку
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Закрытие модального окна по клику на оверлэй
    overlays.forEach(overlay => {
        overlay.addEventListener('click', () => {
            const modal = overlay.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Закрытие модального окна по клавише Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                closeModal(activeModal);
            }
        }
    });
    
    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/**
 * ========================================
 * Smooth Scroll
 * ========================================
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Пропускаем, если это просто "#"
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Закрываем мобильное меню, если открыто
                const nav = document.querySelector('.nav');
                if (nav && nav.classList.contains('active')) {
                    nav.classList.remove('active');
                }
            }
        });
    });
}

/**
 * ========================================
 * Mobile Menu
 * ========================================
 */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (!menuToggle || !nav) return;
    
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuToggle.classList.toggle('active');
        
        // Обновляем aria-expanded
        const isExpanded = nav.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        // Блокируем скролл страницы
        if (nav.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Закрытие меню при клике на ссылку
    const navLinks = nav.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });
}

/**
 * ========================================
 * Scroll Animations
 * ========================================
 */
function initScrollAnimations() {
    // Элементы для анимации при скролле
    const animatedElements = document.querySelectorAll('.card, .solutions__item, .future__item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Добавляем задержку для эффекта последовательности
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        element.classList.add('animate-ready');
        observer.observe(element);
    });
    
    // Добавляем CSS для анимаций динамически
    const style = document.createElement('style');
    style.textContent = `
        .animate-ready {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .nav.active {
            display: flex !important;
            position: absolute;
            top: 70px;
            left: 0;
            right: 0;
            background: rgba(13, 13, 13, 0.98);
            flex-direction: column;
            padding: 1rem;
            border-bottom: 1px solid #252525;
        }
        
        .nav.active .nav__list {
            flex-direction: column;
            gap: 0;
        }
        
        .nav.active .nav__link {
            padding: 1rem;
            display: block;
            text-align: center;
            border-bottom: 1px solid #252525;
        }
        
        .menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translate(5px, -5px);
        }
    `;
    document.head.appendChild(style);
}

/**
 * ========================================
 * Header Scroll Effect
 * ========================================
 */
(function() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Добавляем тень при прокрутке
        if (currentScroll > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
})();

/**
 * ========================================
 * CMYK Color Animation Enhancement
 * ========================================
 */
(function() {
    const colors = document.querySelectorAll('.hero__color');
    
    colors.forEach((color, index) => {
        color.addEventListener('mouseenter', () => {
            color.style.transform = 'scale(1.2)';
            color.style.opacity = '1';
        });
        
        color.addEventListener('mouseleave', () => {
            color.style.transform = '';
            color.style.opacity = '';
        });
    });
})();

/**
 * ========================================
 * Cost Calculator
 * ========================================
 */
function initCalculator() {
    const designCount = document.getElementById('designCount');
    const urgency = document.getElementById('urgency');
    const circulation = document.getElementById('circulation');
    
    if (!designCount || !urgency || !circulation) return;
    
    const designCountValue = document.getElementById('designCountValue');
    const urgencyValue = document.getElementById('urgencyValue');
    const circulationValue = document.getElementById('circulationValue');
    
    const humanPrice = document.getElementById('humanPrice');
    const humanDesign = document.getElementById('humanDesign');
    const humanUrgency = document.getElementById('humanUrgency');
    const humanPrep = document.getElementById('humanPrep');
    
    const aiPrice = document.getElementById('aiPrice');
    const aiDesign = document.getElementById('aiDesign');
    const aiPrep = document.getElementById('aiPrep');
    const aiCorrection = document.getElementById('aiCorrection');
    
    const savings = document.getElementById('savings');
    
    function formatNumber(num) {
        return num.toLocaleString('ru-RU');
    }
    
    function calculate() {
        // Получаем значения из инпутов
        let designs = parseInt(designCount.value);
        let days = parseInt(urgency.value);
        let copies = parseInt(circulation.value);
        
        // Валидация ввода
        designs = Math.max(1, Math.min(50, designs || 1));
        days = Math.max(1, Math.min(30, days || 7));
        copies = Math.max(100, Math.min(10000, copies || 1000));
        
        // Обновляем отображаемые значения
        designCountValue.textContent = designs;
        urgencyValue.textContent = days;
        circulationValue.textContent = formatNumber(copies);
        
        // Расчёт цены человека
        const humanDesignCost = designs * 10000; // 10,000 за дизайн
        const humanUrgencyCost = Math.max(0, (7 - days) * 5000); // Множитель срочности
        const humanPrepCost = Math.ceil(copies / 1000) * 2000; // 2,000 за 1000 экземпляров
        const humanTotal = humanDesignCost + humanUrgencyCost + humanPrepCost;
        
        // Расчёт цены ИИ
        const aiDesignCost = designs * 200; // 200 за генерацию
        const aiPrepCost = Math.ceil(copies / 1000) * 500; // 500 за 1000 экземпляров
        const aiCorrectionCost = designs * 100; // 100 за корректировку
        const aiTotal = aiDesignCost + aiPrepCost + aiCorrectionCost;
        
        // Обновляем отображение
        humanPrice.textContent = formatNumber(humanTotal);
        humanDesign.textContent = formatNumber(humanDesignCost);
        humanUrgency.textContent = formatNumber(humanUrgencyCost);
        humanPrep.textContent = formatNumber(humanPrepCost);
        
        aiPrice.textContent = formatNumber(aiTotal);
        aiDesign.textContent = formatNumber(aiDesignCost);
        aiPrep.textContent = formatNumber(aiPrepCost);
        aiCorrection.textContent = formatNumber(aiCorrectionCost);
        
        const savingsAmount = humanTotal - aiTotal;
        savings.textContent = formatNumber(savingsAmount) + ' RUB';
    }
    
    // Добавляем обработчики событий
    [designCount, urgency, circulation].forEach(input => {
        input.addEventListener('input', calculate);
    });
    
    // Начальный расчёт
    calculate();
}

/**
 * ========================================
 * Ethics Code Generator
 * ========================================
 */
function initEthicsCode() {
    const form = document.getElementById('ethicsForm');
    const certificate = document.getElementById('certificate');
    const certificateName = document.getElementById('certificateName');
    const certificateDate = document.getElementById('certificateDate');
    const userNameInput = document.getElementById('userName');
    const userNameError = document.getElementById('userNameError');
    const pledgeError = document.getElementById('pledgeError');
    
    if (!form || !certificate) return;
    
    // Валидация формы
    function validateForm() {
        let isValid = true;
        
        // Проверка имени
        const name = userNameInput.value.trim();
        if (!name || name.length < 2) {
            userNameError.textContent = t('ethics.nameError');
            isValid = false;
        } else {
            userNameError.textContent = '';
        }
        
        // Проверка чекбоксов
        const checkboxes = form.querySelectorAll('input[type="checkbox"]');
        let allChecked = true;
        
        checkboxes.forEach(cb => {
            if (!cb.checked) allChecked = false;
        });
        
        if (!allChecked) {
            pledgeError.textContent = t('ethics.pledgeError');
            isValid = false;
        } else {
            pledgeError.textContent = '';
        }
        
        return isValid;
    }
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        // Получаем имя
        const name = userNameInput.value.trim();
        
        // Генерация сертификата
        certificateName.textContent = name;
        
        const today = new Date();
        const dateStr = today.toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        certificateDate.textContent = dateStr;
        
        // Показываем сертификат
        certificate.classList.add('active');
        
        // Прокрутка к сертификату
        certificate.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    
    // Убираем сообщения об ошибках при вводе
    userNameInput.addEventListener('input', () => {
        if (userNameInput.value.trim().length >= 2) {
            userNameError.textContent = '';
        }
    });
    
    // Убираем сообщение об ошибке при отметке чекбоксов
    const checkboxes = form.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            let allChecked = true;
            checkboxes.forEach(c => {
                if (!c.checked) allChecked = false;
            });
            if (allChecked) {
                pledgeError.textContent = '';
            }
        });
    });
}

/**
 * ========================================
 * CMYK Shift Effect
 * ========================================
 */
function initCMYKShift() {
    const titles = document.querySelectorAll('.section-title');
    
    titles.forEach(title => {
        title.addEventListener('mouseenter', () => {
            title.style.textShadow = `
                -2px 0 var(--cyan),
                2px 0 var(--magenta),
                0 -2px var(--yellow),
                0 2px var(--key-black)
            `;
        });
        
        title.addEventListener('mouseleave', () => {
            title.style.textShadow = '';
        });
    });
    
    // CMYK эффект при скролле с использованием Intersection Observer
    const cmykElements = document.querySelectorAll('.cmyk-text');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('cmyk-active');
            } else {
                entry.target.classList.remove('cmyk-active');
            }
        });
    }, {
        threshold: 0.5
    });
    
    cmykElements.forEach(el => {
        scrollObserver.observe(el);
    });
}

/**
 * ========================================
 * Preloader
 * ========================================
 */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Запуск начальных анимаций
    const heroContent = document.querySelector('.hero__content');
    if (heroContent) {
        heroContent.style.animationPlayState = 'running';
    }
});

/**
 * ========================================
 * 1. CMYK Reveal Effect (Printing Animation)
 * ========================================
 */
function initCMYKReveal() {
    const cmykReveal = document.getElementById('cmykReveal');
    if (!cmykReveal) return;
    
    const layers = {
        cyan: document.querySelector('.cmyk-reveal__layer--cyan'),
        magenta: document.querySelector('.cmyk-reveal__layer--magenta'),
        yellow: document.querySelector('.cmyk-reveal__layer--yellow'),
        black: document.querySelector('.cmyk-reveal__layer--black')
    };
    
    const statusText = document.querySelector('.cmyk-reveal__text');
    
    // Последовательное появление слоёв
    const printSequence = [
        { layer: 'cyan', delay: 1000, statusKey: 'cmyk.cyan' },
        { layer: 'magenta', delay: 2500, statusKey: 'cmyk.magenta' },
        { layer: 'yellow', delay: 4000, statusKey: 'cmyk.yellow' },
        { layer: 'black', delay: 5500, statusKey: 'cmyk.black' },
        { layer: 'complete', delay: 7000, statusKey: 'cmyk.complete' }
    ];
    
    printSequence.forEach(step => {
        setTimeout(() => {
            if (step.layer === 'complete') {
                // Завершение анимации
                if (statusText) statusText.textContent = t(step.statusKey);
                
                setTimeout(() => {
                    cmykReveal.classList.add('hidden');
                    // Убираем overlay после анимации
                    setTimeout(() => {
                        cmykReveal.style.display = 'none';
                    }, 800);
                }, 500);
            } else {
                // Показываем слой
                const layer = layers[step.layer];
                if (layer) {
                    layer.style.opacity = '1';
                }
                if (statusText) statusText.textContent = t(step.statusKey);
            }
        }, step.delay);
    });
}

/**
 * ========================================
 * 2. Glitch Text Effect (AI Hallucinations)
 * ========================================
 */
function initGlitchText() {
    // Массив "глючных" текстов
    const glitchTexts = [
        'ОШИБКА_ДАННЫХ',
        'ЭТО_НЕ_РЕАЛЬНО',
        'Я_НЕ_ЧЕЛОВЕК',
        'ПОМОГИТЕ_МНЕ',
        '01101000_01100101',
        'NULL_NULL_NULL',
        'UNDEFINED_VAR',
        'SYS_ERR_404',
        'ПЕРЕГРУЗКА_ЦИКЛА',
        'FATAL_EXCEPTION'
    ];
    
    // Находим все элементы с классом glitch-text
    const glitchElements = document.querySelectorAll('.glitch-text');
    
    if (glitchElements.length === 0) return;
    
    // Функция для случайного глюка
    function triggerRandomGlitch() {
        const randomIndex = Math.floor(Math.random() * glitchElements.length);
        const element = glitchElements[randomIndex];
        
        if (!element || element.classList.contains('glitching')) return;
        
        const originalText = element.textContent;
        const randomGlitch = glitchTexts[Math.floor(Math.random() * glitchTexts.length)];
        
        // Применяем глюк
        element.classList.add('glitching');
        element.textContent = randomGlitch;
        element.setAttribute('data-original', originalText);
        
        // Восстанавливаем через 200мс
        setTimeout(() => {
            element.classList.remove('glitching');
            element.textContent = originalText;
        }, 200);
    }
    
    // Запускаем случайные глюки каждые 5-10 секунд
    function scheduleGlitch() {
        const delay = 5000 + Math.random() * 5000; // 5-10 секунд
        setTimeout(() => {
            triggerRandomGlitch();
            scheduleGlitch();
        }, delay);
    }
    
    // Начинаем после загрузки страницы
    setTimeout(scheduleGlitch, 3000);
}

/**
 * ========================================
 * 3. Prompt Revealer (Image X-Ray)
 * ========================================
 */
// Prompt Revealer инициализируется автоматически через CSS :hover
// Дополнительная JS функция для создания prompt-revealer элементов
function createPromptRevealer(container, imageUrl, promptText) {
    const revealer = document.createElement('div');
    revealer.className = 'prompt-revealer';
    
    const imageDiv = document.createElement('div');
    imageDiv.className = 'prompt-revealer__image';
    
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = 'AI Generated Image';
    img.loading = 'lazy';
    imageDiv.appendChild(img);
    
    const promptDiv = document.createElement('div');
    promptDiv.className = 'prompt-revealer__prompt';
    
    const label = document.createElement('div');
    label.className = 'prompt-revealer__label';
    label.textContent = 'AI Prompt';
    
    const text = document.createElement('div');
    text.className = 'prompt-revealer__text';
    text.innerHTML = formatPrompt(promptText);
    
    promptDiv.appendChild(label);
    promptDiv.appendChild(text);
    
    revealer.appendChild(imageDiv);
    revealer.appendChild(promptDiv);
    
    container.appendChild(revealer);
    
    return revealer;
}

// Форматирование prompt текста с подсветкой
function formatPrompt(text) {
    return text
        .replace(/\/imagine/g, '<span class="prompt-command">/imagine</span>')
        .replace(/prompt:/g, '<span class="prompt-param">prompt:</span>')
        .replace(/--\w+/g, '<span class="prompt-value">$&</span>');
}

/**
 * ========================================
 * 4. Fire Designer Button (Ethical Trigger)
 * ========================================
 */
function initFireDesigner() {
    const fireBtn = document.querySelector('.fire-designer-btn');
    if (!fireBtn) return;
    
    const overlay = document.querySelector('.ai-optimization-overlay') || createOverlay();
    const warningModal = document.querySelector('.ai-warning-modal') || createWarningModal();
    
    let isDestroyed = false;
    
    fireBtn.addEventListener('click', () => {
        if (isDestroyed) return;
        
        // Этап 1: Моргание зелёным
        overlay.classList.add('flash');
        
        setTimeout(() => {
            overlay.classList.remove('flash');
        }, 500);
        
        // Этап 2: Удаление элементов
        destroyElements();
        
        // Этап 3: Показ предупреждения
        setTimeout(() => {
            warningModal.classList.add('active');
        }, 2000);
    });
    
    // Кнопка восстановления
    const restoreBtn = warningModal.querySelector('.ai-warning-modal__btn--restore');
    if (restoreBtn) {
        restoreBtn.addEventListener('click', () => {
            restoreElements();
            warningModal.classList.remove('active');
        });
    }
    
    // Кнопка принятия
    const acceptBtn = warningModal.querySelector('.ai-warning-modal__btn--accept');
    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            warningModal.classList.remove('active');
        });
    }
    
    function destroyElements() {
        document.body.classList.add('ai-destroyed');
        isDestroyed = true;
        
        // Последовательное исчезновение элементов
        const elementsToDestroy = [
            '.logo',
            '.hero__title-line--accent',
            '.card',
            '.hero__cmyk',
            '.btn--primary'
        ];
        
        elementsToDestroy.forEach((selector, index) => {
            setTimeout(() => {
                const elements = document.querySelectorAll(selector);
                elements.forEach(el => {
                    el.style.transition = 'opacity 0.5s ease, filter 0.5s ease';
                    el.style.opacity = '0.3';
                    el.style.filter = 'grayscale(100%)';
                });
            }, index * 300);
        });
    }
    
    function restoreElements() {
        document.body.classList.remove('ai-destroyed');
        isDestroyed = false;
        
        const elementsToRestore = [
            '.logo',
            '.hero__title-line--accent',
            '.card',
            '.hero__cmyk',
            '.btn--primary'
        ];
        
        elementsToRestore.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                el.style.opacity = '';
                el.style.filter = '';
            });
        });
    }
    
    function createOverlay() {
        const div = document.createElement('div');
        div.className = 'ai-optimization-overlay';
        document.body.appendChild(div);
        return div;
    }
    
    function createWarningModal() {
        const modal = document.createElement('div');
        modal.className = 'ai-warning-modal';
        modal.innerHTML = `
            <div class="ai-warning-modal__icon">⚠️</div>
            <h3 class="ai-warning-modal__title">${t('fire.modalTitle')}</h3>
            <p class="ai-warning-modal__text">
                ${t('fire.modalText')}
            </p>
            <div class="ai-warning-modal__buttons">
                <button class="ai-warning-modal__btn ai-warning-modal__btn--restore">
                    ${t('fire.restore')}
                </button>
                <button class="ai-warning-modal__btn ai-warning-modal__btn--accept">
                    ${t('fire.accept')}
                </button>
            </div>
        `;
        document.body.appendChild(modal);
        return modal;
    }
}
