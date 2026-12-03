import { Fragment } from "react";
import { AlertTriangle, ArrowDown, ArrowLeft, ArrowRight, BarChart3, FileSpreadsheet, ShieldCheck } from "lucide-react";
import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { ArticleBody, inline } from "@/components/ArticleBody";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { useContactDialog } from "@/components/ContactDialog";
import { bi, useLang } from "@/lib/i18n";
import { deathOfDashboardsBody } from "@/lib/insights-death-of-dashboards";

const icons = [FileSpreadsheet, BarChart3, ShieldCheck];
const related = [
  {
    to: "/insights/claude-erp-retail-illusion",
    title: bi('The "Claude Agent for ERP" Illusion: Why Cloud AI Breaks on Real Inventory Data', "«ШІ-агент на Claude для 1С»: чому це небезпечна ілюзія і як насправді витягнути гроші зі звітів ритейлу"),
  },
  {
    to: "/insights/barcode-scanner-warehouse-illusion",
    title: bi("Why a $500 Barcode Scanner Won't Fix Warehouse Shrinkage", "Чому ТЗД за 20 000 грн не зупинить недостачі на складі"),
  },
] as const;

function EvolutionFlow() {
  const { lang, t } = useLang();
  const eras = deathOfDashboardsBody[lang].eras;
  return <figure aria-label={t(bi("Evolution of analytics", "Еволюція аналітики"))} className="mt-8">
    <ol className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
      {eras.map((era, i) => {
        const Icon = icons[i];
        const last = i === eras.length - 1;
        return <Fragment key={era.title}>
          {i > 0 && <li aria-hidden="true" className="flex shrink-0 justify-center text-primary"><ArrowDown size={20} strokeWidth={1.5} className="md:hidden"/><ArrowRight size={20} strokeWidth={1.5} className="hidden md:block"/></li>}
          <li className={`min-w-0 flex-1 rounded-xl border bg-card p-5 md:self-stretch ${last ? "border-primary/60 shadow-[0_0_24px_rgba(0,240,255,0.18)]" : "border-border"}`}>
            {Icon && <span className="grid size-10 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary"><Icon size={20} strokeWidth={1.5}/></span>}
            <p className="mt-4 font-display text-sm font-semibold text-foreground">{era.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{era.text}</p>
          </li>
        </Fragment>;
      })}
    </ol>
  </figure>;
}

function LayersTable() {
  const { lang } = useLang();
  const { layers, layerHeads } = deathOfDashboardsBody[lang];
  return <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
    <div className="hidden grid-cols-3 gap-4 border-b border-border px-5 py-3 text-xs font-semibold uppercase text-primary md:grid">{layerHeads.map(h => <span key={h}>{h}</span>)}</div>
    <ul className="divide-y divide-border">
      {layers.map(l => <li key={l.name} className="grid gap-2 px-5 py-4 text-sm leading-relaxed md:grid-cols-3 md:gap-4">
        <strong className="font-semibold text-foreground">{l.name}</strong>
        <span className="text-muted-foreground">{l.how}</span>
        <span className="text-muted-foreground">{l.value}</span>
      </li>)}
    </ul>
  </div>;
}

export default function DeathOfDashboardsPage() {
  const { lang, t } = useLang();
  const { open } = useContactDialog();
  const pilot = () => open({ model: "pilot" });
  const body = deathOfDashboardsBody[lang];
  return <div className="warehouse-article min-h-screen bg-background text-foreground">
    <SiteHeader onPilot={pilot}/>
    <main>
      <article className="mx-auto max-w-3xl px-6 py-20 md:py-24">
        <Link to="/insights" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft size={16} strokeWidth={1.5}/>{t(bi("Back to Insights", "Назад до аналітики"))}</Link>
        <p className="mt-10"><span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase text-primary">{t(bi("BI & Executive Strategy", "BI та стратегія управління"))}</span></p>
        <p className="mt-6 text-xs font-semibold uppercase leading-relaxed text-muted-foreground">{t(bi("Sabir Dushayev · Lead Systems Architect · December 3, 2026 · 6 min read", "Сабір Душаєв · Головний системний архітектор · 3 грудня 2026 · 6 хв читання"))}</p>
        <h1 className="mt-5 font-display text-3xl font-semibold leading-tight md:text-5xl">{t(bi("The Death of Dashboards: Why PowerBI Is Being Replaced in an AI-First Era", "Смерть дашбордів: чому ера PowerBI закінчується і що приходить їй на зміну в AI-майбутньому"))}</h1>
        <p className="mt-8 text-lg leading-relaxed text-foreground/90 md:text-xl">{body.lead}</p>
        <div className="mt-10 border-t border-border pt-4">
          <ArticleBody source={body.pre}/>
          <EvolutionFlow/>
          <ArticleBody source={body.mid}/>
          <LayersTable/>
          <ArticleBody source={body.mid2}/>
          <aside aria-label={body.alertTitle} className="mt-8 overflow-hidden rounded-2xl border border-border border-l-4 border-l-primary bg-card">
            <div className="flex items-start gap-3 border-b border-border px-5 py-4">
              <AlertTriangle size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-primary"/>
              <h2 className="min-w-0 text-sm font-semibold leading-relaxed text-foreground">{body.alertTitle}</h2>
            </div>
            <ol className="list-decimal space-y-4 py-5 pl-10 pr-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
              {body.alert.map(item => <li key={item}>{inline(item)}</li>)}
            </ol>
          </aside>
          <ArticleBody source={body.post}/>
        </div>
      </article>
      <section aria-label={t(bi("Related Reading", "Читайте також"))} className="mx-auto grid max-w-3xl gap-6 px-6 pb-12 md:grid-cols-2">
        {related.map(item => <Link key={item.to} to={item.to} className="group glass glass-hover block rounded-2xl p-7">
          <p className="text-xs font-semibold uppercase text-primary">{t(bi("Related Reading", "Читайте також"))}</p>
          <h2 className="mt-4 font-display text-xl font-semibold text-foreground">{t(item.title)}</h2>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t(bi("Read Article", "Читати статтю"))}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></span>
        </Link>)}
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="glass rounded-2xl border-primary/30 p-8 md:p-12">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">{t(bi("Replace Static Charts With Verified Answers", "Замініть статичні графіки на перевірені факти"))}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{t(bi("Run a 48-hour on-premise pre-audit on your primary archive with zero cloud data leakage.", "Запустіть локальний пре-аудит вашого архіву за 48 годин із нульовим витоком даних у хмару."))}</p>
          <Button onClick={pilot} size="lg" className="mt-8 h-auto min-h-12 whitespace-normal px-5 py-3">{t(bi("Launch Pre-Audit", "Запустити Пре-аудит"))}<ArrowRight className="shrink-0"/></Button>
        </div>
      </section>
    </main>
    <SiteFooter/>
  </div>;
}
