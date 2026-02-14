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
        'nav.slot': 'Slot Machine',
        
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
        
        // Mockup Generator
        'mockup.title1': 'AI Mockup',
        'mockup.title2': 'Generator',
        'mockup.subtitle': 'Preview your design on real products',
        'mockup.book': 'Book',
        'mockup.package': 'Package',
        'mockup.banner': 'Banner',
        'mockup.uploadHint': 'Upload design or generate AI',
        'mockup.upload': 'Upload file',
        'mockup.generate': 'Generate AI Design',
        'mockup.ready': 'Ready to generate',
        'mockup.analyzing': 'Analyzing composition...',
        'mockup.colors': 'Selecting colors...',
        'mockup.rendering': 'Rendering design...',
        'mockup.complete': 'Generation complete!',
        'mockup.gallery': 'AI design variants:',
        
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
        
        // AI Scanner
        'scanner.title1': 'Smart',
        'scanner.title2': 'Preflight',
        'scanner.subtitle': '',
        'scanner.check1': 'Resolution',
        'scanner.check2': 'Color Profile',
        'scanner.check3': 'Bleed Marks',
        'scanner.scanBtn': 'Start Check',
        'scanner.fixBtn': 'Fix with AI',
        'scanner.scanning': 'Scanning...',
        'scanner.fixing': 'Fixing...',
        'scanner.ready': 'Layout ready for printing!',
        'scanner.errorResolution': 'Error: Low resolution (72 DPI)',
        'scanner.errorColor': 'Error: RGB color profile',
        'scanner.errorBleed': 'Error: No bleed marks',
        'scanner.fixResolution': 'Fixed: Upscaled to 300 DPI',
        'scanner.fixColor': 'Fixed: Converted to CMYK ISO Coated v2',
        'scanner.fixBleed': 'Fixed: 3mm bleed added',
        
        // Concept Generator
        'concept.title1': 'Idea',
        'concept.title2': 'Generator',
        'concept.subtitle': 'Get an idea for your design',
        'concept.press': 'Click',
        'concept.formatLabel': 'Format',
        'concept.styleLabel': 'Style',
        'concept.elementLabel': 'Element',
        'concept.generate': 'Generate',
        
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
        
        // Slot Machine
        'slot.title1': 'Slot Machine',
        'slot.title2': 'Ideas',
        'slot.subtitle': 'Click the button to get a design idea',
        'slot.style': 'Style',
        'slot.product': 'Product',
        'slot.color': 'Color',
        'slot.spin': 'Try Your Luck',
        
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
        'modal.jobs.new3': 'AI content editors',
        
        // AI Scanner Modal
        'modal.scanner.title': 'AI-Technologist: Layout Check',
        'modal.scanner.desc': 'AI is not the enemy, but a helper that saves from defects. Try smart preflight check before printing.',
    },
    
    ru: {
        // Навигация
        'nav.home': 'Главная',
        'nav.problem': 'Проблема',
        'nav.solutions': 'Решения',
        'nav.future': 'Будущее',
        'nav.tools': 'ИИ-Инструменты',
        'nav.slot': 'Слот-машина',
        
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
        
        // Mockup Generator
        'mockup.title1': 'ИИ-Визуализатор',
        'mockup.title2': 'Тиража',
        'mockup.subtitle': 'Примерите ваш дизайн на реальный продукт',
        'mockup.book': 'Книга',
        'mockup.package': 'Упаковка',
        'mockup.banner': 'Баннер',
        'mockup.uploadHint': 'Загрузите дизайн или сгенерируйте ИИ',
        'mockup.upload': 'Загрузить файл',
        'mockup.generate': 'Сгенерировать ИИ-дизайн',
        'mockup.ready': 'Готов к генерации',
        'mockup.analyzing': 'Анализ композиции...',
        'mockup.colors': 'Подбор цветов...',
        'mockup.rendering': 'Рендеринг дизайна...',
        'mockup.complete': 'Генерация завершена!',
        'mockup.gallery': 'ИИ-варианты дизайна:',
        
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
        
        // AI Scanner
        'scanner.title1': 'Интеллектуальная',
        'scanner.title2': 'Проверка',
        'scanner.subtitle': '',
        'scanner.check1': 'Разрешение',
        'scanner.check2': 'Цветовой профиль',
        'scanner.check3': 'Вылеты под обрез',
        'scanner.scanBtn': 'Запустить проверку',
        'scanner.fixBtn': 'Исправить с AI',
        'scanner.scanning': 'Сканирование...',
        'scanner.fixing': 'Исправление...',
        'scanner.ready': 'Макет готов к печати!',
        'scanner.errorResolution': 'Ошибка: Низкое разрешение (72 DPI)',
        'scanner.errorColor': 'Ошибка: Цветовая модель RGB',
        'scanner.errorBleed': 'Ошибка: Нет вылетов под обрез',
        'scanner.fixResolution': 'Исправлено: Улучшено до 300 DPI',
        'scanner.fixColor': 'Исправлено: Конвертировано в CMYK ISO Coated v2',
        'scanner.fixBleed': 'Исправлено: Добавлены вылеты 3мм',
        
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
        
        // Slot Machine
        'slot.title1': 'Слот-машина',
        'slot.title2': 'Идей',
        'slot.subtitle': 'Нажми кнопку и получи идею для дизайна',
        'slot.style': 'Стиль',
        'slot.product': 'Продукт',
        'slot.color': 'Цвет',
        'slot.spin': 'Испытать удачу',
        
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
        'modal.jobs.new3': 'Редакторы ИИ-контента',
        
        // AI Scanner Modal
        'modal.scanner.title': 'AI-Технолог: Проверка макета',
        'modal.scanner.desc': 'ИИ не враг, а помощник, который спасает от брака. Попробуйте умную проверку макета перед печатью.',
    },
    
    kz: {
        // Навигация
        'nav.home': 'Басты бет',
        'nav.problem': 'Мәселе',
        'nav.solutions': 'Шешімдер',
        'nav.future': 'Болашақ',
        'nav.tools': 'ЖИ-Құралдар',
        'nav.slot': 'Слот-машина',
        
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
        
        // Mockup Generator
        'mockup.title1': 'ЖИ-Визуализатор',
        'mockup.title2': 'Тираж',
        'mockup.subtitle': 'Дизайныңызды нақты өнімге көріңіз',
        'mockup.book': 'Кітап',
        'mockup.package': 'Орау',
        'mockup.banner': 'Баннер',
        'mockup.uploadHint': 'Дизайнды жүктеңіз немесе ЖИ генерациялаңыз',
        'mockup.upload': 'Файл жүктеу',
        'mockup.generate': 'ЖИ-дизайн генерациялау',
        'mockup.ready': 'Генерацияға дайын',
        'mockup.analyzing': 'Композицияны талдау...',
        'mockup.colors': 'Түстерді таңдау...',
        'mockup.rendering': 'Дизайнды рендерлеу...',
        'mockup.complete': 'Генерация аяқталды!',
        'mockup.gallery': 'ЖИ-дизайн нұсқалары:',
        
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
        
        // AI Scanner
        'scanner.title1': 'Интеллектуалды',
        'scanner.title2': 'Тексеру',
        'scanner.subtitle': '',
        'scanner.check1': 'Ажыратымдылық',
        'scanner.check2': 'Түс профилі',
        'scanner.check3': 'Бұру белгілері',
        'scanner.scanBtn': 'Тексеруді бастау',
        'scanner.fixBtn': 'ЖИ-мен түзету',
        'scanner.scanning': 'Сканерлеу...',
        'scanner.fixing': 'Түзету...',
        'scanner.ready': 'Макет басып шығаруға дайын!',
        'scanner.errorResolution': 'Қате: Төмен ажыратымдылық (72 DPI)',
        'scanner.errorColor': 'Қате: RGB түс моделі',
        'scanner.errorBleed': 'Қате: Бұру белгілері жоқ',
        'scanner.fixResolution': 'Түзетілді: 300 DPI-ге дейін жақсартылды',
        'scanner.fixColor': 'Түзетілді: CMYK ISO Coated v2-ге конверттелді',
        'scanner.fixBleed': 'Түзетілді: 3мм бұру қосылды',
        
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
        'modal.jobs.new3': 'ЖИ-контент редакторлары',
        
        // AI Scanner Modal
        'modal.scanner.title': 'ЖИ-Технолог: Макет Тексеру',
        'modal.scanner.desc': 'ЖИ қасар емес, ақаудан құтқаратын көмекші. Басып шығару алдында ақылды тексеруді сынап көріңіз.',
        
        // Slot Machine
        'slot.title1': 'Слот-машина',
        'slot.title2': 'Идеялар',
        'slot.subtitle': 'Түймені басып дизайн идеясын алыңыз',
        'slot.style': 'Стиль',
        'slot.product': 'Өнім',
        'slot.color': 'Түс',
        'slot.spin': 'Сыйлықты аш'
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
    initCMYKShift();
    initGlitchText(); // 2. Glitch Text
    initCustomCursor(); // 6. Custom Cursor
    initCursorLens(); // 7. Cursor Lens (Inverted Spot)
    initSlotMachine(); // 8. Slot Machine (Prompt Generator)
    initMagneticButtons(); // 9. Magnetic Buttons
    initCMYKParallax(); // 10. CMYK Scroll Parallax
    initSoundEffects(); // 11. Sound Effects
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
        
        // Расчёт цены человека (в тенге)
        const humanDesignCost = designs * 50000; // 50,000 ₸ за дизайн
        const humanUrgencyCost = Math.max(0, (7 - days) * 25000); // Множитель срочности
        const humanPrepCost = Math.ceil(copies / 1000) * 10000; // 10,000 ₸ за 1000 экземпляров
        const humanTotal = humanDesignCost + humanUrgencyCost + humanPrepCost;
        
        // Расчёт цены ИИ (в тенге)
        const aiDesignCost = designs * 1000; // 1,000 ₸ за генерацию
        const aiPrepCost = Math.ceil(copies / 1000) * 2500; // 2,500 ₸ за 1000 экземпляров
        const aiCorrectionCost = designs * 500; // 500 ₸ за корректировку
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
        savings.textContent = formatNumber(savingsAmount) + ' ₸';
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
 * 4. Concept Generator (Slot Machine for Ideas)
 * REMOVED - Section was deleted from HTML
 * ========================================
 */
function initConceptGenerator() {
    // Function removed - concept-generator section no longer exists in HTML
    return;
    const generateBtn = document.getElementById('generateBtn');
    if (!generateBtn) return;
    
    // Arrays for concept generation
    const formats = [
        'Постер', 'Логотип', 'Визитка', 'Упаковка', 'Баннер', 'Обложка', 'Буклет', 'Каталог'
    ];
    
    const styles = [
        'Киберпанк', 'Ретро', 'Минимализм', 'Гранж', 'Винтаж', 'Поп-арт', 'Техно', 'Ар-деко'
    ];
    
    const elements = [
        'Неон', '3D', 'Глитч', 'Металл', 'Дерево', 'Стекло', 'Пластик', 'Бетон'
    ];
    
    const slotFormat = document.getElementById('slot-format');
    const slotStyle = document.getElementById('slot-style');
    const slotElement = document.getElementById('slot-element');
    const resultContainer = document.getElementById('conceptResult');
    
    let isGenerating = false;
    
    generateBtn.addEventListener('click', () => {
        if (isGenerating) return;
        isGenerating = true;
        generateBtn.disabled = true;
        
        // Clear previous result
        if (resultContainer) {
            resultContainer.innerHTML = '';
        }
        
        // Start spinning animation
        slotFormat.classList.add('spinning');
        slotStyle.classList.add('spinning');
        slotElement.classList.add('spinning');
        
        // Spin each slot with delay
        spinSlot(slotFormat, formats, 0);
        spinSlot(slotStyle, styles, 1000);
        spinSlot(slotElement, elements, 1500);
        
        // Stop first slot
        setTimeout(() => {
            slotFormat.classList.remove('spinning');
            slotFormat.classList.add('stopped');
            setTimeout(() => slotFormat.classList.remove('stopped'), 300);
        }, 1000);
        
        // Stop second slot
        setTimeout(() => {
            slotStyle.classList.remove('spinning');
            slotStyle.classList.add('stopped');
            setTimeout(() => slotStyle.classList.remove('stopped'), 300);
        }, 1500);
        
        // Stop third slot and finish
        setTimeout(() => {
            slotElement.classList.remove('spinning');
            slotElement.classList.add('stopped');
            setTimeout(() => slotElement.classList.remove('stopped'), 300);
            
            isGenerating = false;
            generateBtn.disabled = false;
            
            // Show final result
            showResult();
        }, 2000);
    });
    
    function spinSlot(slot, values, delay) {
        const valueEl = slot.querySelector('.concept-slot__value');
        
        // Rapidly change values during spin
        const spinInterval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * values.length);
            valueEl.textContent = values[randomIndex];
        }, 80);
        
        // Stop spinning and set final value
        setTimeout(() => {
            clearInterval(spinInterval);
            const finalIndex = Math.floor(Math.random() * values.length);
            valueEl.textContent = values[finalIndex];
        }, delay + 800);
    }
    
    function showResult() {
        if (!resultContainer) return;
        
        const format = slotFormat.querySelector('.concept-slot__value').textContent;
        const style = slotStyle.querySelector('.concept-slot__value').textContent;
        const element = slotElement.querySelector('.concept-slot__value').textContent;
        
        const resultText = document.createElement('div');
        resultText.className = 'concept-generator__result-text';
        resultText.innerHTML = `
            <div>${format} + ${style} + ${element}</div>
            <div style="color: var(--cyan); margin-top: 0.5rem;">✨ Идеальное сочетание!</div>
        `;
        
        resultContainer.appendChild(resultText);
    }
}

/**
 * ========================================
 * 5. Mockup Generator (AI Visualizer)
 * ========================================
 */
function initMockupGenerator() {
    const mockup3D = document.getElementById('mockup3D');
    const generateBtn = document.getElementById('generateBtn');
    const progressFill = document.getElementById('progressFill');
    const progressStatus = document.getElementById('progressStatus');
    const gallery = document.getElementById('mockupGallery');
    const galleryGrid = document.getElementById('galleryGrid');
    const designUpload = document.getElementById('designUpload');
    const mockupDesign = document.getElementById('mockupDesign');
    const typeButtons = document.querySelectorAll('.mockup-type-btn');
    
    if (!mockup3D || !generateBtn) return;
    
    // AI-generated design patterns (gradients for demo)
    const aiDesigns = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
        'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
        'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
        'linear-gradient(135deg, #cd9cf2 0%, #f6f3ff 100%)'
    ];
    
    let currentType = 'book';
    let isGenerating = false;
    
    // Type selector
    typeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            typeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentType = btn.dataset.type;
            
            // Update 3D mockup class
            mockup3D.className = 'mockup-3d';
            if (currentType === 'package') {
                mockup3D.classList.add('mockup-3d--package');
            } else if (currentType === 'banner') {
                mockup3D.classList.add('mockup-3d--banner');
            }
        });
    });
    
    // File upload
    if (designUpload) {
        designUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    applyDesign(event.target.result);
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Generate AI design
    generateBtn.addEventListener('click', async () => {
        if (isGenerating) return;
        isGenerating = true;
        
        // Progress animation
        const steps = [
            { progress: 25, status: 'mockup.analyzing' },
            { progress: 50, status: 'mockup.colors' },
            { progress: 75, status: 'mockup.rendering' },
            { progress: 100, status: 'mockup.complete' }
        ];
        
        for (const step of steps) {
            progressFill.style.width = step.progress + '%';
            progressStatus.textContent = t(step.status);
            await sleep(800);
        }
        
        // Generate random designs
        const selectedDesigns = [];
        for (let i = 0; i < 4; i++) {
            const randomIndex = Math.floor(Math.random() * aiDesigns.length);
            selectedDesigns.push(aiDesigns[randomIndex]);
        }
        
        // Apply first design
        applyDesign(selectedDesigns[0]);
        
        // Show gallery
        gallery.classList.add('active');
        galleryGrid.innerHTML = '';
        
        selectedDesigns.forEach((design, index) => {
            const item = document.createElement('div');
            item.className = 'mockup-gallery__item';
            item.style.background = design;
            item.addEventListener('click', () => {
                applyDesign(design);
            });
            galleryGrid.appendChild(item);
        });
        
        // Reset progress after delay
        setTimeout(() => {
            progressFill.style.width = '0%';
            progressStatus.textContent = t('mockup.ready');
            isGenerating = false;
        }, 2000);
    });
    
    // Apply design to mockup
    function applyDesign(design) {
        if (design.startsWith('data:')) {
            mockupDesign.style.background = `url(${design}) center/cover`;
        } else {
            mockupDesign.style.background = design;
        }
        mockupDesign.innerHTML = '';
    }
    
    // Sleep helper
    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    // 3D rotation on mouse move
    mockup3D.addEventListener('mousemove', (e) => {
        if (isGenerating) return;
        
        const rect = mockup3D.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateY = ((x - centerX) / centerX) * 20;
        const rotateX = ((centerY - y) / centerY) * 10;
        
        const inner = mockup3D.querySelector('.mockup-3d__inner');
        if (inner) {
            inner.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
        }
    });
    
    mockup3D.addEventListener('mouseleave', () => {
        const inner = mockup3D.querySelector('.mockup-3d__inner');
        if (inner) {
            inner.style.transform = '';
        }
    });
}

/**
 * ========================================
 * 6. Custom Cursor (Print Mark)
 * ========================================
 */
function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    if (!cursor) return;
    
    // Check if device has hover capability
    if (window.matchMedia('(hover: none)').matches) {
        return;
    }
    
    let isVisible = false;
    
    document.addEventListener('mousemove', (e) => {
        if (!isVisible) {
            cursor.classList.add('visible');
            isVisible = true;
        }
        
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .card, .ai-tool-card, input, .mockup-type-btn, .mockup-gallery__item');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.classList.remove('visible');
        isVisible = false;
    });
}

/**
 * ========================================
 * 7. CMYK Scroll Parallax Effect
 * ========================================
 */
function initCMYKParallax() {
    const titles = document.querySelectorAll('.section-title, .hero__title');
    
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let scrollTimeout;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        scrollVelocity = Math.abs(currentScrollY - lastScrollY);
        lastScrollY = currentScrollY;
        
        // Add parallax effect when scrolling fast
        if (scrollVelocity > 10) {
            titles.forEach(title => {
                title.classList.add('cmky-parallax', 'scrolling-fast');
            });
        }
        
        // Clear previous timeout
        clearTimeout(scrollTimeout);
        
        // Remove effect when scrolling stops
        scrollTimeout = setTimeout(() => {
            titles.forEach(title => {
                title.classList.remove('scrolling-fast');
            });
        }, 100);
    });
}

/**
 * ========================================
 * 8. Sound Effects (Audio UI)
 * ========================================
 */
function initSoundEffects() {
    const soundToggle = document.getElementById('soundToggle');
    let isMuted = true;
    let audioContext = null;
    
    // Create audio context on first user interaction
    function initAudio() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }
    
    // Generate simple sound effects using Web Audio API
    function playSound(type) {
        if (isMuted || !audioContext) return;
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch(type) {
            case 'hover':
                oscillator.frequency.value = 800;
                oscillator.type = 'sine';
                gainNode.gain.value = 0.05;
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.05);
                break;
            case 'click':
                oscillator.frequency.value = 400;
                oscillator.type = 'square';
                gainNode.gain.value = 0.1;
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
            case 'print':
                // Printing press sound simulation
                oscillator.frequency.value = 100;
                oscillator.type = 'sawtooth';
                gainNode.gain.value = 0.1;
                oscillator.start();
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                oscillator.stop(audioContext.currentTime + 0.3);
                break;
        }
    }
    
    // Sound toggle button
    if (soundToggle) {
        soundToggle.addEventListener('click', () => {
            initAudio();
            isMuted = !isMuted;
            soundToggle.classList.toggle('muted', isMuted);
            soundToggle.querySelector('.sound-toggle__icon').textContent = isMuted ? '🔇' : '🔊';
            
            if (!isMuted) {
                playSound('click');
            }
        });
    }
    
    // Add sounds to interactive elements
    const cards = document.querySelectorAll('.card, .ai-tool-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            playSound('hover');
        });
    });
    
    const buttons = document.querySelectorAll('.btn, .fire-designer-btn, .mockup-generator__generate');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            playSound('click');
        });
    });
    
    // Print sound for primary buttons
    const printButtons = document.querySelectorAll('.btn--primary');
    printButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            playSound('print');
        });
    });
}

/**
 * ========================================
 * 7. Cursor Lens (Inverted Spot Effect)
 * ========================================
 */
function initCursorLens() {
    const cursorLens = document.getElementById('cursorLens');
    if (!cursorLens) return;
    
    // Check if device has hover capability
    if (window.matchMedia('(hover: none)').matches) {
        return;
    }
    
    let isVisible = false;
    
    document.addEventListener('mousemove', (e) => {
        if (!isVisible) {
            cursorLens.classList.add('active');
            isVisible = true;
        }
        
        cursorLens.style.left = e.clientX + 'px';
        cursorLens.style.top = e.clientY + 'px';
    });
    
    // Hover effect on links - enlarge cursor lens
    const interactiveElements = document.querySelectorAll('a, button, .card, .ai-tool-card, .nav__link, .mockup-type-btn, .slot-machine__spin-btn');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorLens.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursorLens.classList.remove('hover');
        });
    });
    
    // Hide cursor lens when leaving window
    document.addEventListener('mouseleave', () => {
        cursorLens.classList.remove('active');
        isVisible = false;
    });
}

/**
 * ========================================
 * 8. Slot Machine (Prompt Generator)
 * ========================================
 */
function initSlotMachine() {
    const spinBtn = document.getElementById('spinBtn');
    if (!spinBtn) return;
    
    // Arrays for slot machine
    const styles = ['Минимализм', 'Ретро', 'Гранж', '3D', 'Киберпанк', 'Винтаж'];
    const products = ['Лого', 'Баннер', 'Мерч', 'Постер', 'Визитка', 'Упаковка'];
    const colors = ['Пастель', 'ЧБ', 'Кислотный', 'Золото', 'Неон', 'Минимал'];
    
    const reel1 = document.getElementById('reel1');
    const reel2 = document.getElementById('reel2');
    const reel3 = document.getElementById('reel3');
    
    let isSpinning = false;
    
    spinBtn.addEventListener('click', () => {
        if (isSpinning) return;
        isSpinning = true;
        spinBtn.disabled = true;
        
        // Start spinning animation
        reel1.classList.add('spinning');
        reel2.classList.add('spinning');
        reel3.classList.add('spinning');
        
        // Spin each reel with delay
        spinReel(reel1, styles, 0);
        spinReel(reel2, products, 500);
        spinReel(reel3, colors, 1000);
        
        // Stop after 2 seconds
        setTimeout(() => {
            reel1.classList.remove('spinning');
        }, 1500);
        
        setTimeout(() => {
            reel2.classList.remove('spinning');
        }, 2000);
        
        setTimeout(() => {
            reel3.classList.remove('spinning');
            isSpinning = false;
            spinBtn.disabled = false;
        }, 2500);
    });
    
    function spinReel(reel, values, delay) {
        const valueEl = reel.querySelector('.slot-reel__value');
        
        // Rapidly change values during spin
        const spinInterval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * values.length);
            valueEl.textContent = values[randomIndex];
        }, 100);
        
        // Stop spinning and set final value
        setTimeout(() => {
            clearInterval(spinInterval);
            const finalIndex = Math.floor(Math.random() * values.length);
            valueEl.textContent = values[finalIndex];
        }, delay + 1000);
    }
}

/**
 * ========================================
 * 9. Magnetic Buttons Effect
 * ========================================
 */
function initMagneticButtons() {
    const magneticElements = document.querySelectorAll('.btn, .nav__link, .card, .ai-tool-card, .mockup-type-btn, .slot-machine__spin-btn');
    
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Move element towards cursor (limited range)
            const moveX = x * 0.15;
            const moveY = y * 0.15;
            
            el.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
        
        el.addEventListener('mouseleave', () => {
            // Return to original position
            el.style.transform = '';
        });
    });
}

/**
 * ========================================
 * 12. AI Scanner (Smart Preflight Checker)
 * ========================================
 */
function initAiScanner() {
    // Main section scanner
    const scanBtn = document.getElementById('scanBtn');
    const scannerLine = document.getElementById('scannerLine');
    const checklist = document.getElementById('checklist');
    const scanResult = document.getElementById('scanResult');
    
    if (!scanBtn) return;
    
    let isScanning = false;
    let isFixed = false;
    
    scanBtn.addEventListener('click', () => {
        if (isScanning) return;
        
        if (!isScanning && !isFixed) {
            // Phase 1: Scanning - directly show success
            startScanning();
        } else {
            // Reset
            resetScanner();
        }
    });
    
    function startScanning() {
        isScanning = true;
        
        // Start scanner line animation
        scannerLine.classList.add('scanning');
        scanBtn.textContent = t('scanner.scanning');
        scanBtn.disabled = true;
        
        // Simulate scanning - show success after delay
        setTimeout(() => {
            showSuccess();
        }, 2000);
    }
    
    function showSuccess() {
        scannerLine.classList.remove('scanning');
        
        // Update checklist items to show success
        const items = checklist.querySelectorAll('.checklist__item');
        
        // Resolution success
        const resolutionItem = checklist.querySelector('[data-check="resolution"]');
        if (resolutionItem) {
            resolutionItem.classList.add('success');
            resolutionItem.querySelector('.checklist__icon').textContent = '✅';
            resolutionItem.querySelector('.checklist__text').textContent = t('scanner.fixResolution');
        }
        
        // Color success
        const colorItem = checklist.querySelector('[data-check="color"]');
        if (colorItem) {
            colorItem.classList.add('success');
            colorItem.querySelector('.checklist__icon').textContent = '✅';
            colorItem.querySelector('.checklist__text').textContent = t('scanner.fixColor');
        }
        
        // Bleed success
        const bleedItem = checklist.querySelector('[data-check="bleed"]');
        if (bleedItem) {
            bleedItem.classList.add('success');
            bleedItem.querySelector('.checklist__icon').textContent = '✅';
            bleedItem.querySelector('.checklist__text').textContent = t('scanner.fixBleed');
        }
        
        // Show success result
        scanResult.textContent = '✅ ' + t('scanner.ready');
        scanResult.className = 'ai-scanner__result success';
        
        // Change button to reset
        scanBtn.disabled = false;
        scanBtn.textContent = '🔄 ' + t('scanner.scanBtn');
        isFixed = true;
    }
    
    function showErrors() {
        scannerLine.classList.remove('scanning');
        
        // Update checklist items to show errors
        const items = checklist.querySelectorAll('.checklist__item');
        
        // Resolution error
        const resolutionItem = checklist.querySelector('[data-check="resolution"]');
        if (resolutionItem) {
            resolutionItem.classList.add('error');
            resolutionItem.querySelector('.checklist__icon').textContent = '❌';
            resolutionItem.querySelector('.checklist__text').textContent = t('scanner.errorResolution');
        }
        
        // Color error
        const colorItem = checklist.querySelector('[data-check="color"]');
        if (colorItem) {
            colorItem.classList.add('error');
            colorItem.querySelector('.checklist__icon').textContent = '❌';
            colorItem.querySelector('.checklist__text').textContent = t('scanner.errorColor');
        }
        
        // Bleed error
        const bleedItem = checklist.querySelector('[data-check="bleed"]');
        if (bleedItem) {
            bleedItem.classList.add('error');
            bleedItem.querySelector('.checklist__icon').textContent = '❌';
            bleedItem.querySelector('.checklist__text').textContent = t('scanner.errorBleed');
        }
        
        // Change button to Fix
        scanBtn.disabled = false;
        scanBtn.textContent = t('scanner.fixBtn');
        
        // Show error result
        scanResult.textContent = '⚠️ ' + t('scanner.errorResolution');
        scanResult.className = 'ai-scanner__result error';
    }
    
    function fixErrors() {
        scanBtn.textContent = t('scanner.fixing');
        scanBtn.disabled = true;
        
        // Simulate AI fixing
        setTimeout(() => {
            // Update checklist items to show success
            const resolutionItem = checklist.querySelector('[data-check="resolution"]');
            if (resolutionItem) {
                resolutionItem.classList.remove('error');
                resolutionItem.classList.add('success');
                resolutionItem.querySelector('.checklist__icon').textContent = '✅';
                resolutionItem.querySelector('.checklist__text').textContent = t('scanner.fixResolution');
            }
            
            const colorItem = checklist.querySelector('[data-check="color"]');
            if (colorItem) {
                colorItem.classList.remove('error');
                colorItem.classList.add('success');
                colorItem.querySelector('.checklist__icon').textContent = '✅';
                colorItem.querySelector('.checklist__text').textContent = t('scanner.fixColor');
            }
            
            const bleedItem = checklist.querySelector('[data-check="bleed"]');
            if (bleedItem) {
                bleedItem.classList.remove('error');
                bleedItem.classList.add('success');
                bleedItem.querySelector('.checklist__icon').textContent = '✅';
                bleedItem.querySelector('.checklist__text').textContent = t('scanner.fixBleed');
            }
            
            // Show success result
            scanResult.textContent = '✅ ' + t('scanner.ready');
            scanResult.className = 'ai-scanner__result success';
            
            // Change button to reset
            scanBtn.disabled = false;
            scanBtn.textContent = '🔄 ' + t('scanner.scanBtn');
            isFixed = true;
        }, 1500);
    }
    
    function resetScanner() {
        isScanning = false;
        isFixed = false;
        
        // Reset checklist
        const items = checklist.querySelectorAll('.checklist__item');
        items.forEach(item => {
            item.classList.remove('error', 'success');
            item.querySelector('.checklist__icon').textContent = '⏳';
        });
        
        // Reset resolution text
        const resolutionItem = checklist.querySelector('[data-check="resolution"]');
        if (resolutionItem) {
            resolutionItem.querySelector('.checklist__text').textContent = t('scanner.check1');
        }
        
        const colorItem = checklist.querySelector('[data-check="color"]');
        if (colorItem) {
            colorItem.querySelector('.checklist__text').textContent = t('scanner.check2');
        }
        
        const bleedItem = checklist.querySelector('[data-check="bleed"]');
        if (bleedItem) {
            bleedItem.querySelector('.checklist__text').textContent = t('scanner.check3');
        }
        
        // Reset result
        scanResult.className = 'ai-scanner__result';
        scanResult.textContent = '';
        
        // Reset button
        scanBtn.textContent = t('scanner.scanBtn');
    }
    
    // Modal scanner functionality
    const modalScannerBtns = document.querySelectorAll('.modal-scanner__btn');
    
    modalScannerBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalScanner = btn.closest('.modal-scanner');
            if (!modalScanner) return;
            
            const modalLine = modalScanner.querySelector('.modal-scanner__line');
            const modalChecks = modalScanner.querySelectorAll('.modal-check-item');
            
            // Start scanning
            modalLine.classList.add('scanning');
            btn.disabled = true;
            btn.textContent = t('scanner.scanning');
            
            setTimeout(() => {
                modalLine.classList.remove('scanning');
                
                // Show errors
                modalChecks.forEach(item => {
                    item.classList.add('error');
                    item.querySelector('.modal-check-item__icon').textContent = '❌';
                });
                
                // Change to fix button
                btn.disabled = false;
                btn.textContent = t('scanner.fixBtn');
                
                // Change click handler
                btn.onclick = () => {
                    btn.textContent = t('scanner.fixing');
                    btn.disabled = true;
                    
                    setTimeout(() => {
                        // Show success
                        modalChecks.forEach(item => {
                            item.classList.remove('error');
                            item.classList.add('success');
                            item.querySelector('.modal-check-item__icon').textContent = '✅';
                        });
                        
                        btn.disabled = false;
                        btn.textContent = '✅ ' + t('scanner.ready');
                    }, 1500);
                };
            }, 2000);
        });
    });
}
