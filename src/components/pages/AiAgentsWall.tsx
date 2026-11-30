import { Fragment } from "react";
import { AlertTriangle, ArrowDown, ArrowLeft, ArrowRight, ChevronRight, Cpu, Database, UserCheck } from "lucide-react";
import { LocalizedLink as Link } from "@/components/LocalizedLink";
import { ArticleBody, inline } from "@/components/ArticleBody";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { useContactDialog } from "@/components/ContactDialog";
import { bi, useLang } from "@/lib/i18n";
import { aiAgentsWallBody } from "@/lib/insights-ai-agents-wall";

const icons = [Database, Cpu, UserCheck];
const related = [
  {
    to: "/insights/taming-local-ai",
    title: bi("How to Tame Local AI in an Air-Gapped Environment", "Як приборкати штучний інтелект у закритому контурі"),
    text: bi("Why LLMs cannot be trusted without a deterministic skeleton and grounded document citations.", "Чому мовній моделі не можна вірити без жорсткого математичного каркасу та доказів у первинці."),
  },
  {
    to: "/insights/barcode-scanner-warehouse-illusion",
    title: bi("Why a $500 Barcode Scanner Won't Fix Warehouse Shrinkage", "Чому ТЗД за 20 000 грн не зупинить недостачі на складі"),
    text: bi("How cross-checking invoices, scan logs, and accounting ledgers eliminates blind spots without replacing your ERP.", "Як звірка накладних, логів сканувань і обліку закриває сліпі зони без заміни 1С."),
  },
] as const;

function ZeroIntegrationFlow() {
  const { lang, t } = useLang();
  return <figure aria-label={t(bi("Zero-Integration architecture", "Архітектура Zero-Integration"))} className="mt-8">
    <ol>
      {aiAgentsWallBody[lang].steps.map((step, index) => {
        const Icon = icons[index];
        return <Fragment key={step.label}>
          {index > 0 && <li aria-hidden="true" className="flex justify-center py-3 text-primary"><ArrowDown size={20} strokeWidth={1.5}/></li>}
          <li className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 md:p-6">
            {Icon && <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-primary/20 bg-primary/10 text-primary"><Icon size={20} strokeWidth={1.5}/></span>}
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold text-foreground">{step.label}</p>
              {step.parts.length > 1
                ? <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">{step.parts.map((part, k) => <Fragment key={part}>
                    {k > 0 && <ChevronRight aria-hidden="true" size={16} strokeWidth={1.5} className="hidden shrink-0 text-primary sm:block"/>}
                    <span className="rounded-lg border border-border bg-background px-3 py-2 text-xs leading-relaxed text-muted-foreground">{part}</span>
                  </Fragment>)}</div>
                : <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.parts[0]}</p>}
            </div>
          </li>
        </Fragment>;
      })}
    </ol>
  </figure>;
}

export default function AiAgentsWallPage() {
  const { lang, t } = useLang();
  const { open } = useContactDialog();
  const pilot = () => open({ model: "pilot" });
  const body = aiAgentsWallBody[lang];
  return <div className="warehouse-article min-h-screen bg-background text-foreground">
    <SiteHeader onPilot={pilot}/>
    <main>
      <article className="mx-auto max-w-3xl px-6 py-20 md:py-24">
        <Link to="/insights" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"><ArrowLeft size={16} strokeWidth={1.5}/>{t(bi("Back to Insights", "Назад до аналітики"))}</Link>
        <p className="mt-10 text-xs font-semibold uppercase leading-relaxed text-primary">{t(bi("Published by Sabir Dushayev · Lead Systems Architect · November 2026", "Автор: Сабір Душаєв · Головний системний архітектор · Листопад 2026"))}</p>
        <h1 className="mt-5 font-display text-3xl font-semibold leading-tight md:text-5xl">{t(bi("The Enterprise AI Agent Dead End: Why Bots Stall on Legacy IT (and the Zero-Integration Way Out)", "Тупик ШІ-агентів у бізнесі: чому нейромережі ламаються об реальну ІТ-інфраструктуру і як це обійти"))}</h1>
        <div className="mt-10 border-t border-border pt-4">
          <ArticleBody source={body.pre}/>
          <ZeroIntegrationFlow/>
          <ArticleBody source={body.mid}/>
          <aside aria-label={body.alertTitle} className="mt-8 overflow-hidden rounded-2xl border border-gold/40 bg-card font-mono">
            <div className="flex items-start gap-3 border-b border-border px-5 py-4">
              <AlertTriangle size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold"/>
              <h2 className="text-sm font-semibold leading-relaxed text-foreground">{body.alertTitle}</h2>
              <span aria-hidden="true" className="ml-auto mt-1.5 size-2 shrink-0 rounded-full bg-gold motion-safe:animate-pulse"/>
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
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(item.text)}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t(bi("Read Article", "Читати статтю"))}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></span>
        </Link>)}
      </section>
      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="glass rounded-2xl border-primary/30 p-8 md:p-12">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">{t(bi("Deploy AI Decisions Without Touching Your Core ERP.", "Запустіть ШІ-аудит без втручання у вашу 1С та ERP."))}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{t(bi("Run a 100% air-gapped Read-Only pre-audit on up to 5,000 primary documents in 48 hours with zero API integration.", "Проведіть 100% автономний Read-Only аудит до 5 000 первинних документів за 48 годин без жодної API-інтеграції."))}</p>
          <Button onClick={pilot} size="lg" className="mt-8 h-auto min-h-12 whitespace-normal px-5 py-3">{t(bi("Start 14-Day Free Evaluation", "Замовити 14-денний безкоштовний тест"))}<ArrowRight className="shrink-0"/></Button>
        </div>
      </section>
    </main>
    <SiteFooter/>
  </div>;
}