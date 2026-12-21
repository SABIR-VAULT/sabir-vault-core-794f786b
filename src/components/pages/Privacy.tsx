import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { ShieldCheck, Mail, Database, Lock, Users, Scale, FileText, ArrowLeft } from "lucide-react";
import { useLang, bi, type Bi } from "@/lib/i18n";


type Section = { icon: any; title: Bi; body: Bi; providers?: boolean };

const SECTIONS: Section[] = [
  {
    icon: ShieldCheck,
    title: bi("1. Overview & Data Controller", "1. Огляд та контролер даних"),
    body: bi(
      "SABIR VAULT (\"we\", \"us\") operates this website on its main domain, its subdomains, and related inquiry channels, including direct contact via email at contact@sabirvault.com, Telegram at @sabirvault, or other communication channels you initiate. The data controller responsible for personal data collected through this site is SABIR VAULT, reachable at contact@sabirvault.com. This policy explains what we collect, why, and the rights you retain over your information.",
      "SABIR VAULT (\"ми\") керує цим вебсайтом на основному домені, його піддоменами та пов’язаними каналами запитів, зокрема електронною поштою contact@sabirvault.com, у Telegram @sabirvault або через інші канали зв’язку, які ви обираєте. Контролером персональних даних, зібраних через цей сайт, є SABIR VAULT (contact@sabirvault.com). Ця політика пояснює, які дані ми збираємо, з якою метою, та які права ви зберігаєте щодо своєї інформації."
    ),
  },
  {
    icon: Database,
    title: bi("2. Information We Collect", "2. Які дані ми збираємо"),
    body: bi(
      "Through our consultation, pilot request, and other website forms—or when you contact us directly via email, Telegram, or other messaging channels—we collect only the information you voluntarily provide, such as your Name, Telegram handle, Work Email, Phone Number, Company Name, selected engagement model or jurisdiction, and any message or volume note you send. Please do not submit confidential client documents or unredacted banking archives via public website forms or open messenger chats before a secure transfer or local deployment perimeter is agreed. We do not use tracking cookies or third-party advertising pixels on this website. We also record site usage through Lovable analytics: pages visited, referrers, country, browser, operating system, device type, time on page, page speed, errors, and clicks on buttons and links. It uses no cookies, stores nothing on your device, does not keep IP addresses, and does not identify visitors. Detailed data is kept for 90 days and daily summaries for a year. We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and does not identify you. Cloudflare Web Analytics also records page views, referrers, and performance metrics without cookies or local storage and without fingerprinting individuals. Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.",
      "Через форми консультацій, заявки на пілот та інші форми сайту — або коли ви звертаєтеся безпосередньо електронною поштою, у Telegram чи інших месенджерах — ми збираємо лише добровільно надані відомості: ім’я, нік у Telegram, робочу пошту, номер телефону, назву компанії, обрану модель співпраці чи юрисдикцію, повідомлення або примітку про обсяг. Не надсилайте конфіденційні клієнтські документи або незаретушовані банківські архіви через публічні форми сайту чи відкриті чати до погодження захищеної передачі або локального периметра розгортання. Ми не використовуємо трекінгові cookie або сторонні рекламні пікселі. Ми також збираємо статистику через аналітику Lovable: відвідані сторінки, джерела переходів, країну, браузер, операційну систему, тип пристрою, час на сторінці, швидкість завантаження, помилки та натискання кнопок і посилань. Вона не використовує cookie, нічого не зберігає на вашому пристрої, не зберігає IP-адреси й не ідентифікує відвідувачів. Детальні дані зберігаються 90 днів, щоденні зведення — рік. Ми записуємо натискання та інші дії для всіх відвідувачів, якщо браузер не надсилає сигнал Global Privacy Control. Базова статистика відвідувань збирається для всіх: відвідані сторінки, час на сторінці, швидкість завантаження та помилки. Це не використовує cookie й не ідентифікує вас. Cloudflare Web Analytics також збирає перегляди сторінок, джерела переходів і показники швидкодії без cookie, локального сховища та цифрових відбитків відвідувачів. Наш постачальник хостингу встановлює один суворо необхідний cookie, щоб усі завантажені сторінки належали до тієї самої версії сайту. Він не містить інформації про вас і діє не довше 7 днів."
    ),
  },
  {
    icon: FileText,
    title: bi("3. Purpose & Legal Basis", "3. Мета та правові підстави"),
    body: bi(
      "Personal data is processed exclusively to (a) respond to your inquiry, (b) coordinate pilot projects and enterprise consulting engagements, (c) send contract or onboarding materials once you request them, and (d) satisfy legal and regulatory obligations. Legal basis: your consent, pre-contractual steps at your request, and legitimate business interest under GDPR Art. 6(1)(a), (b), and (f). Inquiry records are retained only as long as needed to respond or coordinate a pilot (and for up to 12 months if no engagement follows), unless earlier deletion is requested.",
      "Персональні дані обробляються виключно для: (a) відповіді на ваш запит, (b) координації пілотних проєктів і корпоративного консалтингу, (c) надсилання договірних або онбординг-матеріалів на ваш запит, (d) виконання правових та регуляторних зобов'язань. Правові підстави: ваша згода, переддоговірні дії на ваш запит та законний інтерес бізнесу згідно зі ст. 6(1)(a), (b) та (f) GDPR. Записи запитів зберігаються лише стільки, скільки потрібно для відповіді або координації пілоту (до 12 місяців, якщо співпраця не розпочалася), якщо ви не попросите видалити їх раніше."
    ),
  },
  {
    icon: Lock,
    title: bi("4. Data Security & Local Perimeter", "4. Безпека даних та локальний периметр"),
    body: bi(
      "All website form submissions are transmitted over TLS 1.2+, with access restricted to authorized personnel. Client document archives processed during a pilot or engagement remain strictly within the agreed local or on-premise deployment perimeter (with AES-256 vault encryption available for stored local databases) and are never uploaded to public cloud AI services.",
      "Усі форми сайту передаються через TLS 1.2+, а доступ обмежений уповноваженим персоналом. Клієнтські архіви документів, оброблені під час пілоту або співпраці, залишаються суворо в погодженому локальному чи on-premise периметрі (для збережених локальних баз доступне шифрування сховища AES-256) і ніколи не завантажуються до публічних хмарних ШІ-сервісів."
    ),
  },
  {
    providers: true,
    icon: Users,
    title: bi("5. Third-Party Sharing", "5. Передача третім сторонам"),
    body: bi(
      "We do NOT sell, rent, or otherwise commercialize personal data. Limited technical providers (such as form intake via Web3Forms, email delivery, and messaging platforms like Telegram if you choose to contact us there) process your inquiry details strictly to deliver communications under their respective security and privacy terms. Data may be disclosed only when required by binding law, regulatory order, or to protect the rights and safety of SABIR VAULT and its clients. Web3Forms receives the details submitted through our forms to deliver them to us; email and messaging providers receive the communications you send through their services. Google Fonts receives your IP address, requested font URL, browser headers, and referring page when fonts load; its API does not set cookies or use this data for targeted advertising.",
      "Ми НЕ продаємо, не здаємо в оренду та не комерціалізуємо персональні дані. Обмежене коло технічних постачальників (зокрема прийом форм через Web3Forms, доставка email і месенджери на кшталт Telegram, якщо ви обираєте цей канал) обробляє відомості вашого запиту для доставки повідомлень відповідно до власних умов безпеки та конфіденційності. Розкриття можливе лише на вимогу закону, регуляторного припису або для захисту прав і безпеки SABIR VAULT та його клієнтів."
    ),
  },
  {
    icon: Scale,
    title: bi("6. GDPR & User Rights", "6. GDPR та ваші права"),
    body: bi(
      "You have the right to request access to your personal data, correction of inaccuracies, deletion (\"right to be forgotten\"), restriction or objection to processing, and data portability. Requests are honored within 30 days. To exercise any right, email contact@sabirvault.com. You may also lodge a complaint with your local supervisory authority.",
      "Ви маєте право запитати доступ до своїх персональних даних, виправлення неточностей, видалення (\"право бути забутим\"), обмеження або заперечення обробки та перенесення даних. Запити виконуються протягом 30 днів. Для реалізації прав напишіть на contact@sabirvault.com. Ви також можете подати скаргу до наглядового органу."
    ),
  },
  {
    icon: Mail,
    title: bi("7. Contact Information", "7. Контактна інформація"),
    body: bi(
      "Questions about this policy or requests to exercise your rights should be directed to contact@sabirvault.com. We aim to acknowledge every request within 2 business days.",
      "Питання щодо цієї політики або запити на реалізацію прав надсилайте на contact@sabirvault.com. Ми прагнемо відповісти на кожен запит протягом 2 робочих днів."
    ),
  },
];

export default function PrivacyPage() {
  const { t, lang } = useLang();

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">
      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#38bdf8]/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-[#f59e0b]/5 blur-3xl" />
      </div>

      <header className="border-b border-white/5 bg-[#0a0e18]/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-[#38bdf8] to-[#f59e0b]">
              <div className="h-2.5 w-2.5 rounded-sm bg-[#090d16]" />
            </div>
            <span className="text-xs font-semibold tracking-[0.25em] text-white">SABIR VAULT</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t(bi("Back to Home", "На головну"))}
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <div className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#38bdf8]">
          {t(bi("Legal", "Юридична інформація"))}
        </div>
        <h1
          className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl"
          style={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif' }}
        >
          {t(bi("Privacy Policy", "Політика конфіденційності"))}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {t(
            bi(
              "This policy covers personal data handled on our main domain and subdomains, through all website forms, and through direct email, Telegram, or other messaging inquiries.",
              "Ця політика охоплює персональні дані на основному домені та піддоменах, у всіх формах сайту та в прямих зверненнях електронною поштою, у Telegram чи інших месенджерах."
            )
          )}
        </p>
        <div className="mt-2 text-xs text-muted-foreground/70">
          {t(bi("Last updated:", "Останнє оновлення:"))}{" "}
          {new Date().toLocaleDateString(lang === "ua" ? "uk-UA" : "en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>

        <div className="mt-12 space-y-4">
          {SECTIONS.map((s, i) => {
            const Icon = s.icon;
            return (
              <section
                key={i}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm transition hover:border-[#38bdf8]/30 hover:bg-white/[0.03] md:p-8"
              >
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#38bdf8]/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="flex items-start gap-4">
                  <div
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#38bdf8]/20 bg-[#38bdf8]/10 text-[#38bdf8]"
                    style={{ boxShadow: "0 0 30px -10px rgba(56,189,248,0.5)" }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold tracking-tight text-white md:text-xl">
                      {t(s.title)}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {t(s.body)}
                      {s.providers && <> {t(bi("Lovable collects this data for us. ", "Lovable збирає ці дані для нас. "))}<a href="https://lovable.dev/privacy" className="text-[#38bdf8] hover:underline">{t(bi("Lovable’s privacy policy", "Політика конфіденційності Lovable"))}</a>{t(bi(" explains how it handles it. Provider documentation: ", " пояснює, як ці дані обробляються. Документація постачальників: "))}{[
                        ["Web3Forms", "https://web3forms.com/privacy"], ["Telegram", "https://telegram.org/privacy?lang=en"], ["Cloudflare", "https://www.cloudflare.com/web-analytics/"], ["Google Fonts", "https://developers.google.com/fonts/faq/privacy"],
                      ].map(([name, href]) => <a key={name} href={href} className="mr-2 text-[#38bdf8] hover:underline">{name}</a>)}</>}
                    </p>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-12 rounded-xl border border-[#38bdf8]/20 bg-gradient-to-br from-[#38bdf8]/[0.06] to-transparent p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#38bdf8]">
                {t(bi("Privacy Requests", "Запити щодо конфіденційності"))}
              </div>
              <div className="mt-2 text-base font-semibold text-white">
                {t(bi("Contact our data team", "Зв'яжіться з нашою командою"))}
              </div>
            </div>
            <a
              href="mailto:contact@sabirvault.com"
              className="inline-flex items-center gap-2 rounded-md bg-[#38bdf8] px-5 py-2.5 text-sm font-semibold text-[#090d16] shadow-[0_0_40px_-8px_rgba(56,189,248,0.6)] transition hover:bg-[#7dd3fc]"
            >
              <Mail className="h-4 w-4" />
              contact@sabirvault.com
            </a>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/5 bg-[#0b0f19]">
        <div className="mx-auto max-w-5xl px-6 py-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} SABIR VAULT — {t(bi("All rights reserved.", "Усі права захищені."))}
        </div>
      </footer>
    </div>
  );
}
