export const aiAgentsWallBody = {
  "en": {
    "pre": "Every board wants the same thing right now: an autonomous AI agent that pulls financial data, reconciles supplier invoices, flags compliance risks, and pushes clean updates across company software.\n\nIn slide decks, it looks effortless. Inside real companies, roughly 90% of these agent pilots never make it past testing.\n\nThe bottleneck is rarely the intelligence of the language model. The real wall is the corporate IT reality underneath: legacy accounting systems, undocumented workflows, scattered spreadsheets, and processes that only exist in people's heads.\n\n### 3 Barriers That Kill Corporate AI Agent Pilots\n\n#### 1. The Write-Access Barrier\nAsk any Chief Information Security Officer or CFO to give a probabilistic language model direct write permissions in an ERP, accounting ledger, or corporate banking portal. The answer is an immediate no. One hallucinated figure, prompt injection, or misread tax code is enough to trigger an unauthorized payment or corrupt months of financial reporting. Legally and operationally, an AI cannot hold the keys to the ledger.\n\n#### 2. Integration Hell and Two-Year Budgets\nMost legacy ERP systems and older 1C or local accounting setups were never built for autonomous bots. Before an API-based agent can even read or update workflows, internal IT teams have to build, document, and secure dozens of custom endpoints. A \"quick AI pilot\" silently turns into a two-year infrastructure rewrite that costs more than the efficiency gains it promised.\n\n#### 3. Messy Primary Records With No Common Schema\nReal operational truth does not live inside neat database tables. It lives inside multi-language PDF invoices, scanned waybills with handwritten stamps, bank statements, and half-filled spreadsheets. Feeding raw, unstructured files directly to a standard LLM agent guarantees broken math and invented totals.\n\n### The Zero-Integration Approach: Read-Only Verification\nTo get value from AI today without rewriting company infrastructure, teams need to drop the fantasy of an \"AI employee with admin rights.\"\n\nInstead of forcing bots to crawl through fragile internal APIs, the system should connect at the source of truth: primary documents and standard read-only exports.\n\nIn **SABIR VAULT**, this runs as a sovereign three-layer flow with zero interference in live accounting software:",
    "steps": [
      {
        "label": "1. Existing Landscape (Read-Only)",
        "parts": [
          "Legacy ERP / 1C Exports, Scanned Invoices, PDF Contracts, Bank Statements"
        ]
      },
      {
        "label": "2. SABIR VAULT On-Premise Engine",
        "parts": [
          "Document Vision (reads scans without APIs)",
          "Deterministic Risk Core (verifies math in code)",
          "Evidence Graph (links findings to source pages)"
        ]
      },
      {
        "label": "3. Human-in-the-Loop Decision",
        "parts": [
          "CFO / Security Lead reviews verified drafts and approves action in one click"
        ]
      }
    ],
    "mid": "### How Zero-Integration Works in Practice\n1. **Computer Vision Instead of Custom APIs:** Local vision models read incoming scans, waybills, and invoices across 30+ languages directly from files. The system sees documents the same way an experienced auditor does, without waiting two years for IT endpoints.\n2. **Zero Write Risk:** All cross-matching, duplicate invoice checks, and threshold verification run inside an isolated, read-only local core. Production ERP and banking databases stay untouched.\n3. **Drafts With Proof Instead of Blind Actions:** Rather than editing records automatically, the engine prepares a ready-to-sign financial or legal brief backed by an exact evidence chain: document number, page, line item, and timestamp.\n4. **100% Air-Gapped Control:** Every file stays inside the company's physical perimeter on dedicated local hardware. Zero trade secrets ever touch external cloud servers.\n\n### What Leadership Actually Receives\nInstead of worrying about what an autonomous bot might accidentally alter in the ledger, the CFO or General Counsel sees a verified exception card ready for sign-off:",
    "alertTitle": "EXECUTIVE APPROVAL BRIEF: Vendor Audit | Read-Only Mode",
    "alert": [
      "**Blocked Duplicate Payment:** Invoice #884 duplicates a settled payment from October 14 under a slightly altered vendor reference (`$18,400` held prior to bank release).",
      "**Split-Order Pattern:** Three separate sub-threshold purchase orders from the same supplier landed within 48 hours, crossing the mandatory tender limit.",
      "**Evidence Attached:** Direct links to 4 source PDF scans, bank ledger export rows, and contract clause 7.2. Status: Awaiting CFO Sign-Off."
    ],
    "post": "### A Practical Checklist for 2026\n1. **Never start with write permissions.** Begin with read-only auditing and decision drafting.\n2. **Do not wait for perfect APIs.** Use document vision to turn raw paper and PDFs into structured facts right away.\n3. **Separate math from language.** Let deterministic code calculate every figure while neural models handle reading and summarizing.\n4. **Demand on-premise execution.** True corporate security means sensitive records never leave your local network."
  },
  "ua": {
    "pre": "Майже кожен власник і топменеджер сьогодні хоче одного: запустити автономного ШІ-агента, який сам збиратиме дані, звірятиме рахунки, проводитиме аудит і розноситиме задачі між корпоративними програмами.\n\nНа презентаціях це виглядає красиво. У реальному бізнесі близько 90% таких пілотів не доходять навіть до робочої експлуатації.\n\nПричина рідко полягає в тому, що модель «недостатньо розумна». Головна стіна криється в самому ІТ-ландшафті компанії: застарілих облікових системах, відсутності нормальних API, клаптиках таблиць Excel та процесах, які існують лише в головах співробітників.\n\n### 3 бар’єри, об які ламаються корпоративні ШІ-агенти\n\n#### 1. Страх прав на запис (Write-Access Barrier)\nСпробуйте попросити директора з безпеки або фіндиректора видати мовній моделі прямі права на зміну даних в ERP, 1С чи клієнт-банку. Відповідь буде миттєвою і жорсткою. Одна галюцинація, помилка в сумі або збій контексту загрожують реальним помилковим платежем чи зламаним обліком. Юридично і технічно ШІ не можна підпускати до кнопки «Провести документ».\n\n#### 2. Колапс інтеграцій і дворічні бюджети\nБільшість корпоративних баз і старих конфігурацій 1С створювалися не для автономних ботів. Щоб агент міг безпечно працювати всередині системи, ІТ-відділ мусить спочатку написати, задокументувати і захистити десятки API. Проєкт «швидкого впровадження ШІ» миттєво перетворюється на дорогу дворічну перебудову інфраструктури.\n\n#### 3. Брудна первинка без єдиної структури\nСправжні дані бізнесу живуть не в ідеальних таблицях. Вони розкидані по багатомовних PDF-інвойсах, сканах накладних із печатками, банківських виписках і напівзаповнених файлах. Згодувати цей хаос стандартному агенту напряму означає гарантовано отримати вигадані цифри.\n\n### Підхід Zero-Integration: аудит у режимі читання\nЩоб ШІ приносив гроші вже зараз, а не через два роки інтеграцій, варто відмовитися від фантазії про «бота з правами адміністратора».\n\nЗамість того щоб змушувати нейромережу продиратися крізь закриті бази, систему потрібно підключати до першоджерел правди: первинних документів і стандартних вивантажень у режимі тільки читання (Read-Only).\n\nУ платформі **SABIR VAULT** це працює як автономний трирівневий контур без втручання в робочі бази клієнта:",
    "steps": [
      {
        "label": "1. Поточний ландшафт (Read-Only)",
        "parts": [
          "Вивантаження 1С / ERP, скани накладних, PDF-контракти, банківські виписки"
        ]
      },
      {
        "label": "2. Локальне ядро SABIR VAULT",
        "parts": [
          "Комп’ютерний зір (читає первинку без API)",
          "Детерміноване ядро (перевіряє математику кодом)",
          "Граф доказів (в’яже факти зі сканами)"
        ]
      },
      {
        "label": "3. Рішення за людиною (Human-in-the-Loop)",
        "parts": [
          "CFO або керівник перевіряє готове зведення та схвалює дію в один клік"
        ]
      }
    ],
    "mid": "### Як Zero-Integration працює на практиці\n1. **Зір замість дорогих API:** локальні візуальні моделі зчитують вхідні скани, ТТН, CMR та інвойси на 30+ мовах напряму з файлів. Система бачить документ так само, як досвідчений аудитор, без очікування доробок від ІТ-відділу.\n2. **Нульовий ризик для робочих баз:** уся звірка сум, пошук дублів рахунків і контроль порушень проходять в ізольованому локальному середовищі. Основні бази 1С та банківські клієнти залишаються недоторканними.\n3. **Готові чернетки з доказами замість сліпих дій:** система нічого не змінює в обліку самостійно. Вона готує фінансове або юридичне зведення з точним посиланням на номер документа, сторінку, рядок і дату. Людині залишається перевірити факт і натиснути «Погодити».\n4. **100% Air-Gap безпека:** усе працює всередині закритого периметра компанії на власному локальному сервері. Жоден байт комерційної таємниці не потрапляє у зовнішні хмари.\n\n### Що в результаті бачить керівник\nЗамість тривоги, що бот випадково зіпсує проводку в базі, фіндиректор чи власник отримує перевірену картку рішення перед оплатою:",
    "alertTitle": "КАРТКА ПОГОДЖЕННЯ: Аудит постачальників | Режим Read-Only",
    "alert": [
      "**Зупинено повторну оплату:** Рахунок №884 дублює вже сплачений інвойс від 14 жовтня зі зміненим номером призначення платежу (`$18 400` заблоковано до відправки в банк).",
      "**Ознака дроблення закупівлі:** Три окремі замовлення від одного підрядника нижче тендерного порогу зайшли протягом 48 годин, перевищивши ліміт у сумі.",
      "**Доказова база:** Прямі посилання на 4 PDF-скани, рядки банківської виписки та пункт 7.2 договору. Статус: Очікує рішення CFO."
    ],
    "post": "### Короткий чекліст для керівництва на 2026 рік\n1. **Не давайте ШІ права на запис на першому етапі.** Починайте з режиму Read-Only та підготовки рішень.\n2. **Не чекайте ідеальних API.** Використовуйте комп’ютерний зір, щоб перетворювати скани та PDF на чіткі дані одразу.\n3. **Розділяйте математику й мовну модель.** Розрахунки має робити детермінований код, а ШІ лише зчитувати документи та формулювати висновки.\n4. **Вимагайте локального запуску (On-Premise).** Справжній захист корпоративних даних можливий лише тоді, коли файли фізично не виходять у публічний інтернет."
  }
} as const;
