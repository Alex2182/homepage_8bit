/* ==========================================================================
   АЛЕКСЕЙ БОНИН // 8-BIT HOMEPAGE — RU / EN localization
   ========================================================================== */
(() => {
  'use strict';

  const STORAGE_KEY = 'bonin-lang';
  const SUPPORTED = ['ru', 'en'];

  const translations = {
    ru: {
      'meta.title': 'Алексей Бонин // Data Engineer · DWH · Linux',
      'meta.description': 'Алексей Бонин — инженер данных из Твери. Проектирую DWH на ClickHouse и PostgreSQL, строю ETL/ELT-потоки в Airflow, отвечаю за Data Quality и Linux-инфраструктуру. 20+ лет в IT.',

      'lang.group': 'Язык сайта',
      'nav.about': 'ОБО МНЕ',
      'nav.skills': 'НАВЫКИ',
      'nav.mentoring': 'МЕНТОРСТВО',
      'nav.experience': 'ОПЫТ',
      'nav.contact': 'КОНТАКТЫ',
      'a11y.logo': 'Алексей Бонин — наверх',
      'a11y.menuOpen': 'Открыть меню',
      'a11y.menuClose': 'Закрыть меню',
      'a11y.nav': 'Основная навигация',

      'hero.eyebrow': 'PLAYER 1 READY // ОТКРЫТ К ПРЕДЛОЖЕНИЯМ',
      'hero.first': 'АЛЕКСЕЙ',
      'hero.last': 'БОНИН',
      'hero.roleAria': 'Data Engineer, инженер DWH, ETL/ELT инженер, Linux-администратор, наставник',
      'hero.lead': 'Проектирую <strong>хранилища данных</strong> на ClickHouse и PostgreSQL, строю ETL/ELT-потоки в Airflow и поддерживаю <strong>Linux-инфраструктуру</strong>, на которой всё это работает. 20+ лет в IT — от защиты информации и телекома до инженерии данных.',
      'hero.ctaStart': 'НАЧАТЬ ИГРУ',
      'hero.ctaWrite': 'НАПИСАТЬ',
      'hero.tagsAria': 'Ключевые технологии',
      'hero.avatarAria': 'Пиксельный портрет Алексея Бонина в синей толстовке и неоновых очках',
      'hero.plateName': 'АЛЕКСЕЙ БОНИН',
      'hero.plateRole': 'DATA ENGINEER · ТВЕРЬ',

      'stats.aria': 'Кратко в цифрах',
      'stats.yearsIt': 'ЛЕТ В IT',
      'stats.yearsData': 'ЛЕТ В ДАННЫХ',
      'stats.lead': 'ГОДА НА LEAD-РОЛЯХ',
      'stats.remote': 'УДАЛЁННО',

      'about.title': 'ОБО МНЕ',
      'sheet.name': 'Алексей Бонин',
      'sheet.guild': 'Тверь · удалённо',
      'sheet.languages': 'Русский · English B1',
      'sheet.status': 'ОТКРЫТ К ПРЕДЛОЖЕНИЯМ',
      'about.p1': 'Меня зовут <strong>Алексей Бонин</strong>, я инженер данных из Твери. В IT — 20+ лет: начинал с защиты информации, Linux и телекома, затем прошёл через аналитику и BI, а последние годы проектирую хранилища данных и ETL/ELT-потоки.',
      'about.p2': 'Сейчас работаю в <strong>«ГлобалДрайв»</strong>: проектирую DWH на кластере ClickHouse, строю инкрементальные загрузки в Airflow из 1С, Bitrix, Odoo, Яндекс Метрики и Директа, Google Analytics, слежу за качеством данных и документацией, парсинг без API — Python + Selenium. До этого в <strong>«Технологиях Доверия»</strong> руководил направлением data engineering, мигрировал SAP ERP в ClickHouse, строил EDW на Data Vault 2.0 и подсистему Data Quality.',
      'about.p3': 'Люблю объяснять сложное просто и делиться опытом: был наставником инженеров данных, проводил собеседования на дата-инженеров и DevOps, создал профиль на getmentor.dev. Вне работы — Python, Linux, умный дом на Home Assistant, ESP/Arduino и Kaggle.',
      'about.playing1': 'ПРОЕКТИРУЮ DWH',
      'about.playing2': 'СТРОЮ ETL/ELT',
      'about.playing3': 'ДЕЛЮСЬ ОПЫТОМ',

      'what.title': 'ЧЕМ Я ЗАНИМАЮСЬ',
      'card.difficulty': 'Сложность 4 из 5',
      'c1.tag': 'КЛАСС: DATA ENGINEER',
      'c1.p': 'Проектирую хранилища и потоки данных, которым можно доверять.',
      'c1.b1': 'DWH на ClickHouse, PostgreSQL и MS SQL: слои, модели, документация',
      'c1.b2': 'ETL/ELT в Apache Airflow и NiFi: Python, SQL, инкрементальные загрузки',
      'c1.b3': 'Data Vault 2.0, dbt-модели и тесты, миграции SAP ERP → DWH',
      'c2.tag': 'КЛАСС: DATA QUALITY',
      'c2.p': 'Слежу, чтобы цифры совпадали с реальностью, а отчёты отвечали на вопросы бизнеса.',
      'c2.b1': 'Контроль качества: dbt tests, Great Expectations, сверки с источниками',
      'c2.b2': 'BI и дашборды: Metabase, Apache Superset, Power BI + DAX, Grafana',
      'c2.b3': 'Отчётность для финансов, производства и клиентов; Jira- и KPI-отчёты',
      'c3.tag': 'КЛАСС: LINUX / DEVOPS',
      'c3.p': 'Фундамент, на котором всё работает: серверы, контейнеры и мониторинг.',
      'c3.b1': 'Linux (Astra Linux SE и др.), Bash, права доступа, безопасность',
      'c3.b2': 'Docker, Git, S3 / MinIO, резервное копирование и восстановление',
      'c3.b3': 'Мониторинг и логи: Prometheus, Loki, Promtail, Grafana, Zabbix',

      'skills.title': 'НАВЫКИ',
      'skills.note': 'Уровни — как в резюме: продвинутый, средний и базовый. Прогресс-бары показывают, где я чувствую себя уверенно, а что только изучаю и тестирую.',
      'skills.advanced': 'ПРОДВИНУТЫЙ',
      'skills.midData': 'СРЕДНИЙ // DATA',
      'skills.midTools': 'СРЕДНИЙ // TOOLS',
      'skills.english': 'АНГЛИЙСКИЙ (B1)',
      'skills.ariaDwh': 'Проектирование DWH',
      'skills.ariaS3': 'S3 и MinIO',
      'skills.ariaR': 'Язык R',
      'skills.ariaEnglish': 'Английский язык, уровень B1',
      'skills.basicTitle': 'БАЗОВЫЙ УРОВЕНЬ // ИЗУЧАЮ И ТЕСТИРУЮ',
      'skills.basicAria': 'Навыки базового уровня',
      'skills.toolsTitle': 'ИНСТРУМЕНТЫ ИЗ ПРАКТИКИ // ОПЫТ ПРОЕКТОВ',
      'skills.toolsAria': 'Инструменты из проектов',
      'skills.chip1c': '1С:ERP',

      'mentoring.title': 'МЕНТОРСТВО',
      'mentor.kicker': 'GUILD HALL // ДЕЛЮСЬ ОПЫТОМ',
      'mentor.heading': 'ПОМОГАЮ РАСТИ',
      'mentor.copy': 'Мне нравится делиться опытом и объяснять сложное просто. В «Технологиях Доверия» я был наставником инженеров данных и проводил собеседования на дата-инженеров и DevOps, а сейчас развиваю профиль на <strong>getmentor.dev</strong>.',
      'mentor.metaAria': 'Форматы менторства',
      'mentor.m1': '1:1 СЕССИИ',
      'mentor.m2': 'РАЗБОР ПРОЕКТОВ',
      'mentor.m3': 'ПЛАН РАЗВИТИЯ',
      'mentor.m4': 'ПОДГОТОВКА К ИНТЕРВЬЮ',
      'mentor.cta': 'ЗАПРОСИТЬ МЕНТОРСТВО',
      'mentor.t1a': 'С чего начать: SQL, Python, Linux и базы данных',
      'mentor.t1b': 'Разбор проектов: DWH, Airflow, dbt, ClickHouse, Python',
      'mentor.t1c': 'Подготовка к собеседованию на дата-инженера',
      'mentor.t2a': 'Основы Linux: права, процессы, systemd, сеть',
      'mentor.t2b': 'Администрирование серверов: SSH, безопасность, бэкапы',
      'mentor.t2c': 'Docker, Git, мониторинг и базовые практики эксплуатации',

      'quests.title': 'ОПЫТ РАБОТЫ',
      'quests.note': '20 лет 5 месяцев в IT. Ниже — ключевые роли и проекты последних лет, а ранние годы собраны в одном ретро-блоке.',
      'q1.when': 'МАЙ 2025 — СЕЙЧАС · ГЛОБАЛДРАЙВ · МОСКВА',
      'q1.title': 'MIDDLE DATA ENGINEER // DWH НА CLICKHOUSE',
      'q1.p': 'Проектирую хранилище данных на кластере ClickHouse и отвечаю за его слои и наполнение.',
      'q1.b1': 'ETL/ELT-потоки в Airflow (Python): 1С, Bitrix, Odoo, Яндекс Метрика и Директ, Google Analytics, Metricool',
      'q1.b2': 'Инкрементальные загрузки, контроль качества данных и оповещения об инцидентах',
      'q1.b3': 'Документация DWH в Confluence; тестовая среда ClickHouse + Airflow на Docker и Linux',
      'q1.b4': 'Парсинг данных из источников без API (Python + Selenium) и разбор PDF (Python); мониторинг стека в Grafana',
      'q2.when': 'СЕН 2024 — МАЙ 2025 · ТЕХНОЛОГИИ ДОВЕРИЯ · МОСКВА',
      'q2.title': 'ВЕДУЩИЙ ИНЖЕНЕР ДАННЫХ // ЛИД НАПРАВЛЕНИЯ',
      'q2.p': 'Лидировал направление data engineering: оценивал проекты, вёл команду, был наставником, проектировал DWH и ETL-концепции, проводил собеседования дата-инженеров и DevOps.',
      'q2.b1': 'Миграция SAP ERP → DWH: ClickHouse + Apache NiFi',
      'q2.b2': 'EDW для ритейла: Data Vault 2.0, PostgreSQL + Apache Airflow',
      'q2.b3': 'DWH финансовой отчётности: MS SQL + dbt + Git',
      'q2.b4': 'Data Quality-подсистема: PostgreSQL + Great Expectations + FastAPI + n8n',
      'q3.when': 'АВГ 2023 — СЕН 2024 · ТЕХНОЛОГИИ ДОВЕРИЯ · МОСКВА',
      'q3.title': 'СТАРШИЙ ИНЖЕНЕР ДАННЫХ // ОТ SAP ДО BI',
      'q3.p': 'Проектировал DWH на PostgreSQL и ClickHouse, строил ETL в NiFi и Airflow, модели dbt и BI-отчётность, разворачивал мониторинг.',
      'q3.b1': 'Миграция данных SAP в DWH на bare metal и в облаке; финансовая отчётность в Metabase',
      'q3.b2': 'API на FastAPI для настройки Metabase; Python-скрипт анализа пользователей и привилегий',
      'q3.b3': 'Мониторинг ETL и БД: Prometheus, Promtail, Loki, Grafana; объектное хранилище S3 / MinIO',
      'q3.b4': 'Концепция выгрузки SAP → ClickHouse на Airflow, S3 и clickhouse-local',
      'q4.when': 'МАЙ 2023 — СЕН 2023 · ЛОГЛАБ · МОСКВА',
      'q4.title': 'ДАТА-ИНЖЕНЕР // ПЕРВЫЙ ПРОДАКШН DWH',
      'q4.p': 'Организовал хранилище данных, настроил ELT-пайплайны и отчётность для внутренних и внешних клиентов компании.',
      'q4.stack': 'СТЕК: MYSQL · ORACLE · POSTGRESQL · APACHE AIRFLOW · SSRS · METABASE',
      'q5.when': 'СЕН 2021 — МАЙ 2023 · КЛЮЧЕВЫЕ СИСТЕМЫ И КОМПОНЕНТЫ · ТВЕРЬ',
      'q5.title': 'РУКОВОДИТЕЛЬ СИТУАЦИОННО-АНАЛИТИЧЕСКОГО ЦЕНТРА',
      'q5.p': 'Строил аналитику и отчётность для металлургического производства: PostgreSQL, ClickHouse, Power BI + DAX, Superset, Grafana, ETL из 1С ERP на Jenkins + pandas + SQLAlchemy.',
      'q5.b1': 'Импортозамещение: перевёл отчётность с PostgreSQL + Power BI на ClickHouse + Apache Superset (deb-пакеты + Docker)',
      'q5.b2': 'Отчёты по Jira (REST API + pandas + PostgreSQL + Power BI + smtplib) и по качеству продукции',
      'q5.b3': 'Веб-интерфейс разузлования продукции: SQLAlchemy + рекурсивный SQL + pandas + Bottle',
      'q5.b4': 'Telegram-бот с KPI-графиками (python-telegram-bot + pandas + plotly); утилита поиска по номенклатуре',
      'q6.when': 'ИЮН 2006 — СЕН 2021 · РАННИЕ ГОДЫ',
      'q6.title': '20 ЛЕТ В IT: ТЕЛЕКОМ, ИБ, LINUX И ПРОИЗВОДСТВО',
      'q6.p': 'До данных — 15 лет в телекоме, информационной безопасности, Linux-администрировании и на производстве.',
      'q6.b1': '2020–2021 · КСК, руководитель проекта: внедрение 1С ERP на производстве',
      'q6.b2': '2017–2020 · Ahlstrom-Munksjö, ИТ-специалист: сети, VMware, Cisco, Zabbix, автоматизация',
      'q6.b3': '2013–2017 · НПО «РусБИТех», начальник сектора сопровождения НИОКР + специалист по защите информации: Linux, Astra Linux SE, PHP + PostgreSQL',
      'q6.b4': '2009–2013 · Tele2-Тверь, инженер по эксплуатации коммутаторов: NSN DX200 (HLR, MGW, MSS, BSC)',
      'q6.b5': '2006–2009 · ФГУП «НИИИТ», ведущий инженер по защите информации: Linux, SQL, PHP, C++ / VB',

      'education.title': 'ОБРАЗОВАНИЕ',
      'edu.formalTitle': 'ОБРАЗОВАНИЕ',
      'edu.university': 'Тверской государственный технический университет',
      'edu.degree': 'Информатик-экономист · диплом специалиста',
      'edu.meta': 'Тверь · 2006',
      'edu.outsideTitle': 'ВНЕ РАБОТЫ',
      'edu.outsideText': 'Python, Linux, умный дом на Home Assistant, программирование ESP и Arduino. В свободное время — Kaggle и машинное обучение.',
      'edu.coursesTitle': 'КУРСЫ И ПОВЫШЕНИЕ КВАЛИФИКАЦИИ',
      'course.1': '<strong>Docker</strong> — karpov.courses',
      'course.2': '<strong>Поколение Python: курс для продвинутых</strong> — Stepik, с отличием',
      'course.3': '<strong>Основы статистики. Часть 2</strong> — Bioinformatics Institute (Stepik), с отличием',
      'course.4': '<strong>GPDE: GreenPlum для инженеров данных и аналитиков данных</strong> — Школа больших данных',
      'course.5': '<strong>Интерактивный тренажёр по SQL</strong> — ДВФУ (Stepik), с отличием',
      'course.6': '<strong>Основы статистики</strong> — Bioinformatics Institute (Stepik), с отличием',
      'course.7': '<strong>Основы программирования на R</strong> — Bioinformatics Institute (Stepik), с отличием',
      'course.8': '<strong>КЛИК: развитие антикризисных лидеров и команд цифровой экономики</strong> — Университет Иннополис',
      'course.9': '<strong>BSC Troubleshooting</strong> — Nokia Siemens Networks',
      'course.10': '<strong>Аттестация объектов информатизации по требованиям безопасности информации</strong> — УЦ ЦБИ',

      'contact.title': 'КОНТАКТЫ',
      'contact.eyebrow': 'READY PLAYER TWO? // ОТКРЫТ К ПРЕДЛОЖЕНИЯМ',
      'contact.heading': 'ДАВАЙТЕ ПОСТРОИМ ЧТО-ТО НАДЁЖНОЕ',
      'contact.lead': 'Ищу позицию Data Engineer: полная или частичная занятость, удалённо. Открыт к проектам по DWH, ETL/ELT, Data Quality, BI и Linux-инфраструктуре, а также к менторским сессиям.',
      'contact.write': 'НАПИСАТЬ EMAIL',
      'contact.copy': 'СКОПИРОВАТЬ EMAIL',
      'contact.socialsAria': 'Контакты и профили',
      'contact.note': 'ТВЕРЬ · УДАЛЁННО · ГОТОВ К РЕДКИМ КОМАНДИРОВКАМ<br>ПРЕДПОЧИТАЕМЫЙ СПОСОБ СВЯЗИ — EMAIL · <a href="tel:+79961344643">+7 996 134-46-43</a>',

      'footer.copyright': 'АЛЕКСЕЙ БОНИН · ALL PIXELS RESERVED',
      'footer.made': 'СДЕЛАНО С ♥, КОФЕ И ЧИСТЫМ КОДОМ',
      'footer.top': '▲ НАВЕРХ',

      'roles': [
        'DATA ENGINEER',
        'DWH НА CLICKHOUSE',
        'ETL / ELT ИНЖЕНЕР',
        'LINUX-АДМИНИСТРАТОР',
        'НАСТАВНИК'
      ],

      'toast.copied': 'EMAIL СКОПИРОВАН В БУФЕР!',
      'toast.cheatOn': 'ЧИТ-КОД АКТИВИРОВАН: РАДУЖНЫЙ РЕЖИМ',
      'toast.cheatOff': 'ЧИТ-КОД ВЫКЛЮЧЕН'
    },

    en: {
      'meta.title': 'Alexey Bonin // Data Engineer · DWH · Linux',
      'meta.description': 'Alexey Bonin — data engineer from Tver. I design DWHs on ClickHouse and PostgreSQL, build ETL/ELT pipelines in Airflow, and take care of Data Quality and Linux infrastructure. 20+ years in IT.',

      'lang.group': 'Site language',
      'nav.about': 'ABOUT ME',
      'nav.skills': 'SKILLS',
      'nav.mentoring': 'MENTORING',
      'nav.experience': 'EXPERIENCE',
      'nav.contact': 'CONTACT',
      'a11y.logo': 'Alexey Bonin — back to top',
      'a11y.menuOpen': 'Open menu',
      'a11y.menuClose': 'Close menu',
      'a11y.nav': 'Main navigation',

      'hero.eyebrow': 'PLAYER 1 READY // OPEN TO OFFERS',
      'hero.first': 'ALEXEY',
      'hero.last': 'BONIN',
      'hero.roleAria': 'Data Engineer, DWH engineer, ETL/ELT engineer, Linux administrator, mentor',
      'hero.lead': 'I design <strong>data warehouses</strong> on ClickHouse and PostgreSQL, build ETL/ELT pipelines in Airflow and maintain the <strong>Linux infrastructure</strong> that keeps it all running. 20+ years in IT — from information security and telecom to data engineering.',
      'hero.ctaStart': 'START GAME',
      'hero.ctaWrite': 'GET IN TOUCH',
      'hero.tagsAria': 'Key technologies',
      'hero.avatarAria': 'Pixel portrait of Alexey Bonin in a blue hoodie and neon glasses',
      'hero.plateName': 'ALEXEY BONIN',
      'hero.plateRole': 'DATA ENGINEER · TVER',

      'stats.aria': 'Key numbers',
      'stats.yearsIt': 'YEARS IN IT',
      'stats.yearsData': 'YEARS IN DATA',
      'stats.lead': 'YEARS IN LEAD ROLES',
      'stats.remote': 'REMOTE',

      'about.title': 'ABOUT ME',
      'sheet.name': 'Alexey Bonin',
      'sheet.guild': 'Tver · remote',
      'sheet.languages': 'Russian · English B1',
      'sheet.status': 'OPEN TO OFFERS',
      'about.p1': 'My name is <strong>Alexey Bonin</strong>, I am a data engineer from Tver. 20+ years in IT: I started with information security, Linux and telecom, then moved through analytics and BI, and in recent years I have been designing data warehouses and ETL/ELT pipelines.',
      'about.p2': 'Currently I work at <strong>GlobalDrive</strong>: I design a DWH on a ClickHouse cluster, build incremental Airflow loads from 1C, Bitrix, Odoo, Yandex Metrica and Direct, Google Analytics, look after data quality and documentation, and scrape sources without APIs using Python + Selenium. Before that, at <strong>Technologies of Trust</strong>, I led the data engineering practice, migrated SAP ERP to ClickHouse, and built an EDW on Data Vault 2.0 and a Data Quality subsystem.',
      'about.p3': 'I like explaining complex things simply and sharing what I know: I have mentored data engineers, interviewed data engineers and DevOps, and created a profile on getmentor.dev. Outside work — Python, Linux, a Home Assistant smart home, ESP/Arduino and Kaggle.',
      'about.playing1': 'DESIGNING DWH',
      'about.playing2': 'BUILDING ETL/ELT',
      'about.playing3': 'SHARING EXPERIENCE',

      'what.title': 'WHAT I DO',
      'card.difficulty': 'Difficulty 4 out of 5',
      'c1.tag': 'CLASS: DATA ENGINEER',
      'c1.p': 'I design data warehouses and data pipelines you can trust.',
      'c1.b1': 'DWH on ClickHouse, PostgreSQL and MS SQL: layers, models, documentation',
      'c1.b2': 'ETL/ELT in Apache Airflow and NiFi: Python, SQL, incremental loads',
      'c1.b3': 'Data Vault 2.0, dbt models and tests, SAP ERP → DWH migrations',
      'c2.tag': 'CLASS: DATA QUALITY',
      'c2.p': 'I make sure the numbers match reality and reports answer the business questions.',
      'c2.b1': 'Data quality: dbt tests, Great Expectations, reconciliation with sources',
      'c2.b2': 'BI and dashboards: Metabase, Apache Superset, Power BI + DAX, Grafana',
      'c2.b3': 'Reporting for finance, manufacturing and clients; Jira and KPI reports',
      'c3.tag': 'CLASS: LINUX / DEVOPS',
      'c3.p': 'The foundation everything runs on: servers, containers and monitoring.',
      'c3.b1': 'Linux (Astra Linux SE and others), Bash, access control, security',
      'c3.b2': 'Docker, Git, S3 / MinIO, backup and recovery',
      'c3.b3': 'Monitoring and logs: Prometheus, Loki, Promtail, Grafana, Zabbix',

      'skills.title': 'SKILLS',
      'skills.note': 'Levels match my resume: advanced, intermediate and basic. The progress bars show where I feel confident and what I am still learning and testing.',
      'skills.advanced': 'ADVANCED',
      'skills.midData': 'INTERMEDIATE // DATA',
      'skills.midTools': 'INTERMEDIATE // TOOLS',
      'skills.english': 'ENGLISH (B1)',
      'skills.ariaDwh': 'DWH design',
      'skills.ariaS3': 'S3 and MinIO',
      'skills.ariaR': 'R language',
      'skills.ariaEnglish': 'English language, level B1',
      'skills.basicTitle': 'BASIC LEVEL // LEARNING & TESTING',
      'skills.basicAria': 'Basic-level skills',
      'skills.toolsTitle': 'TOOLS IN PRACTICE // PROJECT EXPERIENCE',
      'skills.toolsAria': 'Tools from projects',
      'skills.chip1c': '1C:ERP',

      'mentoring.title': 'MENTORING',
      'mentor.kicker': 'GUILD HALL // SHARING EXPERIENCE',
      'mentor.heading': 'HELPING OTHERS GROW',
      'mentor.copy': 'I enjoy sharing experience and explaining complex things simply. At Technologies of Trust I mentored data engineers and interviewed data engineers and DevOps, and now I am growing my profile on <strong>getmentor.dev</strong>.',
      'mentor.metaAria': 'Mentoring formats',
      'mentor.m1': '1:1 SESSIONS',
      'mentor.m2': 'PROJECT REVIEWS',
      'mentor.m3': 'GROWTH PLAN',
      'mentor.m4': 'INTERVIEW PREP',
      'mentor.cta': 'REQUEST MENTORING',
      'mentor.t1a': 'Where to start: SQL, Python, Linux and databases',
      'mentor.t1b': 'Project reviews: DWH, Airflow, dbt, ClickHouse, Python',
      'mentor.t1c': 'Interview preparation for data engineer roles',
      'mentor.t2a': 'Linux fundamentals: permissions, processes, systemd, networking',
      'mentor.t2b': 'Server administration: SSH, security, backups',
      'mentor.t2c': 'Docker, Git, monitoring and basic operations practices',

      'quests.title': 'EXPERIENCE',
      'quests.note': '20 years and 5 months in IT. Below are the key roles and projects of recent years, with the early years gathered in one retro block.',
      'q1.when': 'MAY 2025 — PRESENT · GLOBALDRIVE · MOSCOW',
      'q1.title': 'MIDDLE DATA ENGINEER // DWH ON CLICKHOUSE',
      'q1.p': 'I design a data warehouse on a ClickHouse cluster and own its layers and data flows.',
      'q1.b1': 'ETL/ELT pipelines in Airflow (Python): 1C, Bitrix, Odoo, Yandex Metrica and Direct, Google Analytics, Metricool',
      'q1.b2': 'Incremental loads, data quality checks and incident alerts',
      'q1.b3': 'DWH documentation in Confluence; a ClickHouse + Airflow test environment on Docker and Linux',
      'q1.b4': 'Scraping sources without APIs (Python + Selenium) and parsing PDFs (Python); stack monitoring in Grafana',
      'q2.when': 'SEP 2024 — MAY 2025 · TECHNOLOGIES OF TRUST · MOSCOW',
      'q2.title': 'LEAD DATA ENGINEER // PRACTICE LEAD',
      'q2.p': 'Led the data engineering practice: estimated projects, ran the team, mentored engineers, designed DWH and ETL concepts, and interviewed data engineers and DevOps.',
      'q2.b1': 'SAP ERP → DWH migration: ClickHouse + Apache NiFi',
      'q2.b2': 'EDW for retail: Data Vault 2.0, PostgreSQL + Apache Airflow',
      'q2.b3': 'Financial reporting DWH: MS SQL + dbt + Git',
      'q2.b4': 'Data Quality subsystem: PostgreSQL + Great Expectations + FastAPI + n8n',
      'q3.when': 'AUG 2023 — SEP 2024 · TECHNOLOGIES OF TRUST · MOSCOW',
      'q3.title': 'SENIOR DATA ENGINEER // FROM SAP TO BI',
      'q3.p': 'Designed DWHs on PostgreSQL and ClickHouse, built ETL in NiFi and Airflow, dbt models and BI reporting, and set up monitoring.',
      'q3.b1': 'SAP data migration to DWH on bare metal and in the cloud; financial reporting in Metabase',
      'q3.b2': 'FastAPI service for Metabase configuration; Python script for user and privilege analysis',
      'q3.b3': 'ETL and database monitoring: Prometheus, Promtail, Loki, Grafana; object storage S3 / MinIO',
      'q3.b4': 'Concept for SAP → ClickHouse extraction using Airflow, S3 and clickhouse-local',
      'q4.when': 'MAY 2023 — SEP 2023 · LOGLAB · MOSCOW',
      'q4.title': 'DATA ENGINEER // FIRST PRODUCTION DWH',
      'q4.p': 'Set up a data warehouse, built ELT pipelines and reporting for the internal and external clients of the company.',
      'q4.stack': 'STACK: MYSQL · ORACLE · POSTGRESQL · APACHE AIRFLOW · SSRS · METABASE',
      'q5.when': 'SEP 2021 — MAY 2023 · KEY SYSTEMS AND COMPONENTS · TVER',
      'q5.title': 'HEAD OF SITUATIONAL ANALYTICS CENTER',
      'q5.p': 'Built analytics and reporting for metallurgical production: PostgreSQL, ClickHouse, Power BI + DAX, Superset, Grafana, and ETL from 1C ERP using Jenkins + pandas + SQLAlchemy.',
      'q5.b1': 'Import substitution: migrated reporting from PostgreSQL + Power BI to ClickHouse + Apache Superset (deb packages + Docker)',
      'q5.b2': 'Jira reports (REST API + pandas + PostgreSQL + Power BI + smtplib) and product quality reports',
      'q5.b3': 'Product BOM web interface: SQLAlchemy + recursive SQL + pandas + Bottle',
      'q5.b4': 'Telegram bot with KPI charts (python-telegram-bot + pandas + plotly); item catalogue search utility',
      'q6.when': 'JUN 2006 — SEP 2021 · EARLY YEARS',
      'q6.title': '20 YEARS IN IT: TELECOM, SECURITY, LINUX AND MANUFACTURING',
      'q6.p': 'Before data — 15 years in telecom, information security, Linux administration and manufacturing.',
      'q6.b1': '2020–2021 · KSK, project manager: 1C ERP rollout in manufacturing',
      'q6.b2': '2017–2020 · Ahlstrom-Munksjö, IT specialist: networks, VMware, Cisco, Zabbix, automation',
      'q6.b3': '2013–2017 · NPO RusBITech, head of R&D support unit + information security specialist: Linux, Astra Linux SE, PHP + PostgreSQL',
      'q6.b4': '2009–2013 · Tele2-Tver, switch operations engineer: NSN DX200 (HLR, MGW, MSS, BSC)',
      'q6.b5': '2006–2009 · FSUE NIIIT, lead information security engineer: Linux, SQL, PHP, C++ / VB',

      'education.title': 'EDUCATION',
      'edu.formalTitle': 'EDUCATION',
      'edu.university': 'Tver State Technical University',
      'edu.degree': 'Informatics economist · specialist diploma',
      'edu.meta': 'Tver · 2006',
      'edu.outsideTitle': 'OUTSIDE WORK',
      'edu.outsideText': 'Python, Linux, a Home Assistant smart home, ESP and Arduino programming. In my spare time — Kaggle and machine learning.',
      'edu.coursesTitle': 'COURSES & PROFESSIONAL DEVELOPMENT',
      'course.1': '<strong>Docker</strong> — karpov.courses',
      'course.2': '<strong>Generation Python: Advanced Course</strong> — Stepik, with honors',
      'course.3': '<strong>Statistics Fundamentals. Part 2</strong> — Bioinformatics Institute (Stepik), with honors',
      'course.4': '<strong>GPDE: GreenPlum for Data Engineers and Data Analysts</strong> — Big Data School',
      'course.5': '<strong>Interactive SQL Trainer</strong> — FEFU (Stepik), with honors',
      'course.6': '<strong>Statistics Fundamentals</strong> — Bioinformatics Institute (Stepik), with honors',
      'course.7': '<strong>R Programming Fundamentals</strong> — Bioinformatics Institute (Stepik), with honors',
      'course.8': '<strong>CLICK: Developing Anti-Crisis Leaders and Teams for the Digital Economy</strong> — Innopolis University',
      'course.9': '<strong>BSC Troubleshooting</strong> — Nokia Siemens Networks',
      'course.10': '<strong>Certification of Information Systems for Information Security Requirements</strong> — CBI Training Center',

      'contact.title': 'CONTACT',
      'contact.eyebrow': 'READY PLAYER TWO? // OPEN TO OFFERS',
      'contact.heading': "LET'S BUILD SOMETHING RELIABLE",
      'contact.lead': 'Looking for a Data Engineer role: full-time or part-time, remote. Open to projects in DWH, ETL/ELT, Data Quality, BI and Linux infrastructure, as well as mentoring sessions.',
      'contact.write': 'WRITE EMAIL',
      'contact.copy': 'COPY EMAIL',
      'contact.socialsAria': 'Contacts and profiles',
      'contact.note': 'TVER · REMOTE · OPEN TO OCCASIONAL BUSINESS TRIPS<br>PREFERRED CONTACT — EMAIL · <a href="tel:+79961344643">+7 996 134-46-43</a>',

      'footer.copyright': 'ALEXEY BONIN · ALL PIXELS RESERVED',
      'footer.made': 'MADE WITH ♥, COFFEE AND CLEAN CODE',
      'footer.top': '▲ BACK TO TOP',

      'roles': [
        'DATA ENGINEER',
        'DWH ON CLICKHOUSE',
        'ETL / ELT ENGINEER',
        'LINUX ADMINISTRATOR',
        'MENTOR'
      ],

      'toast.copied': 'EMAIL COPIED TO CLIPBOARD!',
      'toast.cheatOn': 'CHEAT ACTIVATED: RAINBOW MODE',
      'toast.cheatOff': 'CHEAT DEACTIVATED'
    }
  };

  const normalize = (value) => {
    if (!value) return null;
    const code = String(value).trim().toLowerCase();
    if (!code) return null;
    const ru = code.match(/^ru(?:[-_]|$)/);
    if (ru) return 'ru';
    const en = code.match(/^en(?:[-_]|$)/);
    if (en) return 'en';
    return SUPPORTED.includes(code) ? code : null;
  };

  const readStored = () => {
    try {
      return normalize(window.localStorage.getItem(STORAGE_KEY));
    } catch (err) {
      return null;
    }
  };

  const store = (lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* Storage may be unavailable (private mode, file://) — ignore. */
    }
  };

  const detectLanguage = () => {
    try {
      const queryLang = normalize(new URLSearchParams(window.location.search).get('lang'));
      if (queryLang) return queryLang;
    } catch (err) {
      /* Ignore malformed URLs. */
    }

    const stored = readStored();
    if (stored) return stored;

    const candidates =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ''];

    for (const candidate of candidates) {
      const lang = normalize(candidate);
      if (lang) return lang;
    }

    return 'en';
  };

  let currentLang = 'ru';

  const t = (key) => {
    const dict = translations[currentLang] || translations.ru;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (Object.prototype.hasOwnProperty.call(translations.ru, key)) return translations.ru[key];
    return key;
  };

  const applyLanguage = (lang, options = {}) => {
    const next = normalize(lang) || 'ru';
    const dict = translations[next] || translations.ru;
    currentLang = next;

    document.documentElement.lang = next;
    if (dict['meta.title']) document.title = dict['meta.title'];

    const description = document.querySelector('meta[name="description"]');
    if (description && dict['meta.description']) {
      description.setAttribute('content', dict['meta.description']);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    document.querySelectorAll('#langSwitch [data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === next));
    });

    if (options.persist) store(next);

    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: next } }));
  };

  const langSwitch = document.getElementById('langSwitch');
  if (langSwitch) {
    langSwitch.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-lang]');
      if (!btn) return;
      const lang = normalize(btn.getAttribute('data-lang'));
      if (!lang || lang === currentLang) return;
      applyLanguage(lang, { persist: true });
    });
  }

  window.SiteI18n = {
    get lang() {
      return currentLang;
    },
    t,
    apply: applyLanguage,
    detect: detectLanguage
  };

  applyLanguage(detectLanguage());
})();
