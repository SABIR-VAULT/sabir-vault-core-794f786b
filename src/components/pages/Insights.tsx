import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { useContactDialog } from "@/components/ContactDialog";
import { bi, useLang } from "@/lib/i18n";

const URL = "https://sabirvault.com/insights";

export default function InsightsPage() {
  const { t } = useLang(); const { open } = useContactDialog();
  return <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
    <SiteHeader onPilot={() => open({ model: "pilot" })} />
    <main>
      <section className="relative overflow-hidden border-b border-border"><div className="absolute inset-0 grid-bg opacity-40"/><div className="relative mx-auto max-w-7xl px-6 py-24 md:py-28"><div className="max-w-4xl animate-rise">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary"><BookOpen size={14} strokeWidth={1.5}/>{t(bi("Research & Perspectives","Аналітика та дослідження"))}</p>
        <h1 className="mt-8 text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl" style={{fontFamily:'"Plus Jakarta Sans", Inter, sans-serif'}}>{t(bi("Engineering Truth. ","Інженерія фактів. "))}<span className="text-primary">{t(bi("Operational Clarity.","Операційна чіткість."))}</span></h1>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">{t(bi("In-depth articles on corporate data forensics, process mining, and sovereign operational risk architecture.","Глибинні матеріали про корпоративний аудит, процеси та архітектуру суверенних даних."))}</p>
      </div></div></section>
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 lg:grid-cols-2">
        <Link to="/insights/death-of-dashboards" className="group glass glass-hover block rounded-2xl p-8 md:p-10 lg:col-span-2">
          <article>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-primary">{t(bi("BI & Executive Strategy","BI та стратегія управління"))}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} strokeWidth={1.5}/>{t(bi("6 min read","6 хв читання"))}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar size={14} strokeWidth={1.5}/>{t(bi("December 2026","Грудень 2026"))}</span>
            </div>
            <h2 className="mt-6 max-w-4xl font-display text-2xl font-semibold leading-snug text-foreground">{t(bi("The Death of Dashboards: Why PowerBI Is Being Replaced in an AI-First Era","Смерть дашбордів: чому ера PowerBI закінчується і що приходить їй на зміну в AI-майбутньому"))}</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">{t(bi("Traditional BI dashboards drown executives in charts while hiding financial fraud. How event-driven exception management replaces static reports.","Класичні BI-дашборди перевантажують керівників графіками та маскують фінансові аномалії. Як подієве управління відхиленнями замінює пасивні звіти."))}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t(bi("Read Article","Читати статтю"))}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></span>
          </article>
        </Link>
        <Link to="/insights/why-ai-agents-hit-corporate-wall" className="group glass glass-hover block rounded-2xl p-8 md:p-10 lg:col-span-2">
          <article>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-primary">{t(bi("Enterprise Architecture","Корпоративна архітектура"))}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} strokeWidth={1.5}/>{t(bi("5 min read","5 хв читання"))}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar size={14} strokeWidth={1.5}/>{t(bi("November 2026","Листопад 2026"))}</span>
            </div>
            <h2 className="mt-6 max-w-4xl font-display text-2xl font-semibold leading-snug text-foreground">{t(bi("The Enterprise AI Agent Dead End: Why Bots Stall on Legacy IT (and the Zero-Integration Way Out)","Тупик ШІ-агентів у бізнесі: чому нейромережі ламаються об реальну ІТ-інфраструктуру і як це обійти"))}</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">{t(bi("Most corporate AI agent pilots die over write-access fears and missing APIs. How Read-Only document vision and deterministic checks deliver safe executive decisions without rebuilding your ERP.","Більшість корпоративних пілотів із ШІ-агентами застрягають через страх прав запису та відсутність API. Як запустити безпечний аудит у режимі Read-Only без перебудови 1С та ERP."))}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t(bi("Read Article","Читати статтю"))}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></span>
          </article>
        </Link>
        <Link to="/insights/barcode-scanner-warehouse-illusion" className="group glass glass-hover block rounded-2xl p-8 md:p-10 lg:col-span-2">
          <article>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-primary">{t(bi("Warehouse & Logistics","Склад та логістика"))}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} strokeWidth={1.5}/>{t(bi("5 min read","5 хв читання"))}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar size={14} strokeWidth={1.5}/>{t(bi("November 2026","Листопад 2026"))}</span>
            </div>
            <h2 className="mt-6 max-w-4xl font-display text-2xl font-semibold leading-snug text-foreground">{t(bi("Why a $500 Barcode Scanner Won't Fix Warehouse Shrinkage","Чому ТЗД за 20 000 грн не зупинить недостачі на складі"))}</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">{t(bi("Handheld scanners stop accidental picking mix-ups, not dock receiving gaps, single-label scanning, or pre-audit write-offs. How to control the full chain from invoice to stocktake.","Сканер штрихкодів прибирає випадковий пересорт на збірці, але не бачить недовозів на прийманні, фіктивного пікання та списань на бій перед ревізією."))}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t(bi("Read Article","Читати статтю"))}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></span>
          </article>
        </Link>
        <Link to="/insights/claude-erp-retail-illusion" className="group glass glass-hover block rounded-2xl p-8 md:p-10 lg:col-span-2">
          <article>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-primary">{t(bi("Retail Forensics & AI","Ритейл-форензик та AI"))}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} strokeWidth={1.5}/>{t(bi("6 min read","6 хв читання"))}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar size={14} strokeWidth={1.5}/>{t(bi("November 2026","Листопад 2026"))}</span>
            </div>
            <h2 className="mt-6 max-w-4xl text-2xl font-semibold leading-snug text-foreground md:text-2xl" style={{fontFamily:'"Plus Jakarta Sans", Inter, sans-serif'}}>{t(bi("The \"Claude Agent for ERP\" Illusion: Why Connecting Cloud LLMs to 1C Breaks Retail Math — and How to Actually Recover Trapped Cash","«ШІ-агент на Claude для 1С»: чому це небезпечна ілюзія і як насправді витягнути гроші зі звітів ритейлу"))}</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">{t(bi("Retailers want to plug Claude directly into 1C or ERP exports to analyze inventory. Why probabilistic models fail on 5,000+ SKUs, leak margins to the cloud, and how a Deterministic Shield + Local VLM recovers frozen capital.","Бізнес хоче підключити Claude до вивантажень 1С для аналізу залишків та маржі. Чому хмарні LLM галюцинують на тисячах SKU і як зв'язка Deterministic Shield + Local VLM повертає заморожений капітал."))}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t(bi("Read Article","Читати статтю"))}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></span>
          </article>
        </Link>
        <Link to="/insights/taming-local-ai" className="group glass glass-hover block rounded-2xl p-8 md:p-10">
          <article>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-primary">{t(bi("Local AI & Sovereignty","Локальний AI та суверенітет"))}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} strokeWidth={1.5}/>{t(bi("6 min read","6 хв читання"))}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar size={14} strokeWidth={1.5}/>{t(bi("October 2026","Жовтень 2026"))}</span>
            </div>
            <h2 className="mt-6 max-w-4xl text-2xl font-semibold leading-snug text-foreground md:text-2xl" style={{fontFamily:'"Plus Jakarta Sans", Inter, sans-serif'}}>{t(bi("How to Tame Local AI in an Air-Gapped Environment: Why LLMs Cannot Be Trusted Without a Deterministic Skeleton","Як приборкати штучний інтелект у закритому контурі: чому мовній моделі не можна вірити без жорсткого математичного каркасу"))}</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">{t(bi("Why public AI models fail in corporate audits. How we constrain local LLMs on Apple Silicon using 26 deterministic behavioral transistors and a strict relational SQLite engine.","Чому публічні моделі не придатні для корпоративного аудиту. Як ми затисли локальну нейромережу на Apple Silicon у рамки 26 детермінованих транзисторів ризику."))}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t(bi("Read Article","Читати статтю"))}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></span>
          </article>
        </Link>
        <Link to="/insights/frankenstein-syndrome" className="group glass glass-hover block rounded-2xl p-8 md:p-10">
          <article>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-primary">{t(bi("Business Operations","Бізнес-операції"))}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} strokeWidth={1.5}/>{t(bi("5 min read","5 хв читання"))}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar size={14} strokeWidth={1.5}/>{t(bi("October 2026","Жовтень 2026"))}</span>
            </div>
            <h2 className="mt-6 max-w-4xl text-2xl font-semibold leading-snug text-foreground md:text-2xl" style={{fontFamily:'"Plus Jakarta Sans", Inter, sans-serif'}}>{t(bi("The Frankenstein Syndrome: Why Company Growth Breaks Operations — and How to Fix Spreadsheet Chaos Without a $20,000 Custom ERP","Синдром Франкенштейна: чому ріст компанії вбиває операційку і як розібрати хаос у таблицях без ERP за $20 000"))}</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">{t(bi("At 20+ employees, standard CRMs break down. Teams spawn dozens of Google Sheets, creating margin leaks, blind manual audits, and operational silos. Here is how to regain control without burning a year building custom software.","Коли штат перевищує 20 людей, CRM тріщить по швах. Відділи плодять десятки Google-таблиць, втрачаючи маржу на стиках. Як розібрати цей хаос без року розробки софту."))}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t(bi("Read Article","Читати статтю"))}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></span>
          </article>
        </Link>
        </div>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
