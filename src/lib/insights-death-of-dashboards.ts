type Body = {
  lead: string; pre: string; eras: { title: string; text: string }[]; mid: string;
  layers: { name: string; how: string; value: string }[]; layerHeads: [string, string, string];
  mid2: string; alertTitle: string; alert: string[]; post: string;
};

export const deathOfDashboardsBody: Record<"en" | "ua", Body> = {
  en: {
    lead: "Every morning, thousands of executives, CFOs, and operations leaders open interactive dashboards in PowerBI, Tableau, or Looker and hit the exact same wall: dozens of colorful charts, yet zero clarity on what requires immediate action right now.",
    pre: `Traditional Business Intelligence has reached its evolutionary ceiling. In a world where any manager can generate a chart from a voice prompt in three seconds, the value of manual report layout has dropped to zero. Passive chart-watching is giving way to a new operational paradigm: Event-Driven Exception Management, or the Zero-Dashboard approach.

### 1. Three Structural Flaws of Classic Dashboards

#### A. Cognitive Overload (The Chart Graveyard)
A typical corporate dashboard packs 15 to 30 widgets onto a single screen: sales velocity, branch margins, warehouse turnover, and expense breakdowns. The human brain cannot track dozens of shifting metrics simultaneously. Subtle, critical anomalies disappear inside a sea of green and blue bars. Over time, dashboards become decorative control panels that decision-makers open once a month before a board meeting.

#### B. Passive Reporting Without Actionability
A dashboard records a historical fact, yet remains silent on root causes and next steps. PowerBI tells a CFO that gross margin in Region 3 dropped by 14%. It does not reveal whether that drop happened because of unauthorized supplier price hikes, missing warehouse stock, or duplicate invoice approvals. Executives are forced to launch manual investigations, pulling analysts and accountants away from core operations.

#### C. The Illusion of Control in Averaged Data
Dashboards rely on aggregated averages. When 98% of company transactions run smoothly, the top-level curve looks healthy. Financial leakage hides inside the remaining 2%: duplicate vendor payments, split purchase orders designed to bypass tender thresholds, and altered bills of lading. Classic BI smooths out the numbers and inadvertently masks operational fraud.

### 2. The Evolution of Analytics: From Reports to Exceptions`,
    eras: [
      { title: "Era 1.0: Excel & Paper", text: "Manual data gathering. Humans collect, reconcile, and calculate totals by hand." },
      { title: "Era 2.0: BI & Dashboards", text: "Passive chart monitoring. Humans stare at screens trying to spot anomalies manually." },
      { title: "Era 3.0: Post-Dashboard", text: "Event-driven traffic light. The system isolates anomalies automatically and points to proof." },
    ],
    mid: `In an AI-first enterprise, routine operations should never clutter an executive screen. When business processes run within normal parameters, the management interface stays quiet. The system interrupts leadership only when a measurable delta, financial risk, or compliance breach occurs.

### 3. Zero-Dashboard Architecture: Four Autonomous Layers`,
    layerHeads: ["Layer", "How it works", "Executive value"],
    layers: [
      { name: "Layer 1: Deterministic Verification Core", how: "Mathematical cross-checking of records inside an isolated local database", value: "Computes exact anomaly signals without neural network hallucinations." },
      { name: "Layer 2: Event-Driven Interface", how: "Minimalist anomaly traffic light with prioritized event cards", value: "Filters out 98% of operational noise so only verified exceptions reach leadership." },
      { name: "Layer 3: Cryptographic Evidence Chain", how: "Direct graph linking to primary source files (PDFs, scans, ERP entries)", value: "One-click jump from an alert straight to the original contract or invoice line." },
      { name: "Layer 4: Air-Gapped Local Co-Pilot", how: "Sovereign on-premise language model running inside the company perimeter", value: "Translates risk signals into plain executive briefs with zero cloud exposure." },
    ],
    mid2: `### 4. Practical Implementation: SABIR VAULT
The Zero-Dashboard model is not a theoretical concept. It is the core architecture powering SABIR VAULT, an autonomous On-Premise forensic platform deployed on local hardware with zero internet dependency.

Instead of forcing executives to build more charts, SABIR VAULT ingests raw primary documents directly: scanned invoices, bills of lading, contracts, bank statements, and ERP exports across 30+ languages. Its deterministic core performs continuous 3-way matching between contracts, invoices, and delivery acts, uncovers split procurement patterns, flags retroactive document signatures, and maps hidden links between counterparties into a unified entity graph.

### 5. The Executive Experience: From Tables to Decisions`,
    alertTitle: "MORNING EXCEPTION BRIEF · CRITICAL RISK DETECTED",
    alert: [
      "**Unit Price Overcharge (Procurement):** Invoice #402 from Zhejiang Components bills $14.20 per unit against $12.50 locked in Contract #88 specification. Batch overpayment: `$17,000`.",
      "**Split Procurement Pattern:** Vendor KAZ-Services issued 3 separate invoices of $9,500 within 48 hours, bypassing the $10,000 mandatory tender threshold.",
      "**Missing Supporting Evidence:** Outgoing wire transfer #881 lacks a matching customs declaration (SAD/T1) in the archive.",
    ],
    post: `### 6. The New Role of the BI Engineer: Architect of Meaning
The end of static dashboards does not eliminate data professionals. It elevates their work from visual layout to business logic design: defining domain verification rules, unifying fragmented ERP and document streams into a single clean registry, and calibrating risk thresholds to eliminate false positives.

### Conclusion
Market leaders in the AI-first era will not be the companies with the prettiest charts. They will be the organizations that eliminate visual noise fastest. Moving from passive BI dashboards to deterministic exception management protects capital, cuts investigation time from weeks to seconds, and keeps sensitive corporate data completely inside your walls.`,
  },
  ua: {
    lead: "Щоранку тисячі власників бізнесу, фінансових директорів та аналітиків відкривають звичні звіти у PowerBI, Tableau чи Looker і впираються в одну й ту саму стіну: графіків багато, а відповіді на запитання «Що робити просто зараз?» немає.",
    pre: `Традиційна Business Intelligence аналітика досягла своєї еволюційної стелі. В епоху, коли будь-який менеджер може згенерувати діаграму за голосовим запитом за три секунди, сама цінність ручної верстки звітів знецінилася. На зміну пасивному роздивлянню гістограм приходить нова парадигма: подієве управління відхиленнями (Event-Driven Exception Management) або концепція Zero-Dashboard.

### 1. Три фундаментальні вади класичних дашбордів

#### А. Когнітивне перевантаження (Синдром кладовища графіків)
Типовий корпоративний дашборд вміщує від 15 до 30 показників: динаміку виторгу, маржинальність за філіями, оборотність складів і структуру витрат. Людський мозок фізично не здатен відстежувати десятки метрик одночасно. У морі зелених і синіх стовпчиків губляться тонкі, але критичні аномалії. У результаті дашборди перетворюються на красиву декорацію контролю, куди керівники заходять раз на місяць перед підсумковою нарадою.

#### Б. Пасивність замість конкретної дії
Дашборд фіксує факт, що вже відбувся, але мовчить про причини та наступні кроки. PowerBI показує фінансовому директору, що виторг у філії №3 впав на 14%. Проте звіт не пояснює, чому це сталося: через несанкціоноване завищення закупівельних цін, нестачу ходових позицій на складі чи помилки під час оприбуткування первинки. Керівнику доводиться запускати ручне розслідування і відволікати бухгалтерію та аналітиків від поточної роботи.

#### В. Ілюзія контролю та сліпі зони
Дашборд будується на усереднених агрегованих цифрах. Коли 98% операцій компанії проходять штатно, загальний графік виглядає бездоганно. Проте саме у решті 2% ховаються повторні оплати рахунків, штучне дроблення закупівель під тендерні пороги та фіктивні ТТН. Класичний BI згладжує показники і тим самим надійно маскує фінансові зловживання.

### 2. Еволюція аналітики: від звітів до подій`,
    eras: [
      { title: "Ера 1.0: Excel та папір", text: "Ручний збір даних. Людина сама зводить таблиці та рахує підсумки." },
      { title: "Ера 2.0: BI та дашборди", text: "Пасивне спостереження за графіками. Людина сама шукає аномалії на екрані." },
      { title: "Ера 3.0: Post-Dashboard", text: "Подієвий світлофор. Система сама знаходить відхилення і показує першоджерело." },
    ],
    mid: `У сучасному управлінні штатні процеси взагалі не повинні захаращувати екран керівника. Якщо бізнес працює в межах норми, інтерфейс управління мовчить. Система привертає увагу людини лише тоді, коли в даних виникає фінансовий ризик, розбіжність у первинці або порушення регламенту.

### 3. Архітектура Zero-Dashboard: чотири автономні рівні`,
    layerHeads: ["Рівень", "Як працює", "Цінність для керівника"],
    layers: [
      { name: "1. Детерміноване ядро перевірки", how: "Математична звірка документів у локальній базі даних", value: "Розрахунок точних сигналів ризику без галюцинацій нейромереж." },
      { name: "2. Подієвий інтерфейс", how: "Мінімалістичний світлофор із картками критичних подій", value: "Відсіює 98% операційного шуму, залишаючи на столі лише реальні відхилення." },
      { name: "3. Доказовий ланцюг (Evidence Chain)", how: "Пряма графова прив'язка до першоджерела (PDF, скан, запис 1С / BAS)", value: "Миттєвий перехід від сповіщення до оригіналу договору чи накладної в один клік." },
      { name: "4. Локальний Co-Pilot (Air-Gap)", how: "Суверенна мовна модель всередині периметра компанії", value: "Перекладає виявлені аномалії зрозумілою мовою керівника без виходу в хмару." },
    ],
    mid2: `### 4. Практична реалізація: платформа SABIR VAULT
Концепція Zero-Dashboard втілена в автономній On-Premise платформі SABIR VAULT, яка розгортається на локальному обладнанні клієнта без підключення до зовнішніх хмарних сервісів.

Замість побудови чергових вітрин із графіками система напряму опрацьовує первинні документи: скани накладних, ТТН, договори, банківські виписки та вивантаження з облікових систем понад 30 мовами. Детерміноване ядро виконує наскрізну звірку між договором, рахунком та актом виконаних робіт, виявляє дроблення платежів, фіксує підписання документів заднім числом і будує єдиний граф зв'язків між контрагентами.

### 5. Результат для керівника: від таблиць до рішень`,
    alertTitle: "РАНКОВЕ ЗВЕДЕННЯ ВІДХИЛЕНЬ · ВИЯВЛЕНО КРИТИЧНІ РИЗИКИ",
    alert: [
      "**Завищення ціни закупівлі:** В інвойсі №402 від постачальника Zhejiang Components ціна становить $14.20 за одиницю проти $12.50 у специфікації Контракту №88. Переплата за партією: `$17 000`.",
      "**Дроблення закупівель:** Контрагент KAZ-Services виставив 3 окремі рахунки по $9 500 протягом 48 годин, обійшовши обов'язковий тендерний поріг у $10 000.",
      "**Розрив підтвердних документів:** До валютного платежу №881 в архіві відсутня митна декларація.",
    ],
    post: `### 6. Нова роль BI-інженера: архітектор бізнес-логіки
Завершення ери статичних дашбордів не скасовує професію аналітика даних, а піднімає її на вищий рівень: проєктування правил контролю під специфіку галузі, об'єднання розрізнених потоків з облікових систем і сканів первинки в єдиний реєстр та налаштування точності сповіщень без хибних спрацьовувань.

### Висновок
У конкурентній боротьбі перемагають не ті компанії, які малюють найбільше графіків, а ті, хто швидше позбувається візуального шуму. Перехід від пасивного BI до детермінованого управління відхиленнями захищає оборотний капітал, скорочує час внутрішніх перевірок із тижнів до секунд і залишає всі комерційні дані виключно всередині вашого офісу.`,
  },
};
