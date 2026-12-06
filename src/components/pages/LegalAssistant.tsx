import type { ReactNode } from "react";
import { AlertTriangle, ArrowDown, ArrowRight, CheckCircle2, FileCheck2, FileSearch, Globe, Lock, Mail, Scale, Send, ShieldCheck, XCircle, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";
import { LegalDemoForm } from "@/components/LegalDemoForm";
import { legalCopy as copy } from "@/lib/legal-assistant";
import { useLang } from "@/lib/i18n";

// File extensions and official source domains use the same semantic inline badge.
function LegalText({ text }: { text: string }) {
  return <>{text.split(/(\.docx|zakon\.rada\.gov\.ua)/g).map((part, index) => part === ".docx" || part === "zakon.rada.gov.ua" ? <code key={index} className="rounded bg-border px-1.5 py-0.5 font-mono text-sm text-primary">{part}</code> : part)}</>;
}
function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return <section id={id} className="mx-auto max-w-7xl scroll-mt-24 px-6 py-14 md:py-20"><h2 className="max-w-4xl font-display text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>{children}</section>;
}
const features: LucideIcon[] = [FileSearch, Lock, Globe, FileCheck2];
const statusIcons = [CheckCircle2, AlertTriangle, XCircle, Scale];
const statusColors = ["text-success", "text-gold", "text-destructive", "text-primary"];
const steps: LucideIcon[] = [FileSearch, ShieldCheck, FileCheck2];

export default function LegalAssistant() {
  const { t, lang } = useLang();
  const contact = () => document.getElementById("legal-contact")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const table = copy.table[lang];
  return <div className="legal-product min-h-screen bg-background text-foreground">
    <SiteHeader onPilot={contact} />
    <main>
      <section className="border-b border-border"><div className="mx-auto max-w-7xl px-6 pb-14 pt-14 md:pb-16 md:pt-20">
        <p className="flex max-w-4xl items-start gap-2 text-xs font-semibold leading-relaxed text-primary"><ShieldCheck size={17} strokeWidth={1.5} className="shrink-0" /><span>{t(copy.badge)}</span></p>
        <h1 className="mt-7 max-w-6xl font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{t(copy.headline)}</h1>
        <p className="mt-6 max-w-4xl text-lg leading-relaxed text-muted-foreground">{t(copy.subheadline)}</p>
        <ul className="mt-8 grid max-w-5xl gap-4 md:grid-cols-2">{copy.checks[lang].map(text => <li key={text} className="flex items-start gap-3 text-sm leading-relaxed"><CheckCircle2 size={19} strokeWidth={1.5} className="mt-0.5 shrink-0 text-primary" /><span>{text}</span></li>)}</ul>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Button size="lg" onClick={contact} className="h-auto min-h-12 whitespace-normal px-6 py-3">{t(copy.primary)}<ArrowRight /></Button><Button size="lg" variant="outline" asChild className="h-auto min-h-12 whitespace-normal px-6 py-3"><a href="https://t.me/sabirvault" target="_blank" rel="noopener noreferrer"><Send />{t(copy.secondary)}</a></Button></div>
      </div></section>
      <Section title={t(copy.painsHeading)}><div className="mt-9 grid gap-5 md:grid-cols-3">{copy.pains.map(pain => <article key={pain.title.en} className="rounded-lg border border-border bg-card p-6 md:p-7"><AlertTriangle size={24} strokeWidth={1.5} className="text-gold" /><h3 className="mt-5 font-display text-lg font-semibold">{t(pain.title)}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(pain.body)}</p></article>)}</div></Section>
      <div className="border-y border-border"><Section title={t(copy.featuresHeading)}><div className="mt-10 grid gap-5 md:grid-cols-2">{copy.features.map((feature, index) => {
        const Icon = features[index] ?? FileSearch;
        return <article key={feature.title.en} className="rounded-lg border border-border bg-card p-6 md:p-8"><Icon size={28} strokeWidth={1.5} className="text-primary" /><h3 className="mt-5 font-display text-xl font-semibold leading-snug">{t(feature.title)}</h3><p className="mt-4 text-sm leading-relaxed text-muted-foreground"><LegalText text={t("intro" in feature ? feature.intro : feature.body)} /></p>
          {"bullets" in feature && <ul className="mt-5 space-y-3">{feature.bullets[lang].map((text, bulletIndex) => {
            const StatusIcon = index === 0 ? statusIcons[bulletIndex] ?? CheckCircle2 : CheckCircle2;
            return <li key={text} className="flex items-start gap-3 text-sm leading-relaxed"><StatusIcon size={18} strokeWidth={1.5} className={`mt-0.5 shrink-0 ${index === 0 ? statusColors[bulletIndex] ?? "text-primary" : "text-primary"}`} /><span><LegalText text={text} /></span></li>;
          })}</ul>}
          {"note" in feature && <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-primary">{t(feature.note)}</p>}
        </article>;
      })}</div></Section></div>
      <Section title={t(copy.comparisonHeading)}><div className="mt-9 overflow-hidden rounded-lg border border-border"><table className="w-full table-fixed text-left text-xs sm:text-sm"><thead className="bg-card"><tr>{table.headers.map((heading, index) => <th key={heading} scope="col" className={`px-3 py-5 align-top font-semibold sm:px-6 ${index === 2 ? "text-primary" : "text-foreground"}`}>{heading}</th>)}</tr></thead><tbody>{table.rows.map(row => <tr key={row[0]} className="border-t border-border">{row.map((cell, index) => index === 0 ? <th key={index} scope="row" className="px-3 py-5 align-top font-medium leading-relaxed sm:px-6"><LegalText text={cell} /></th> : <td key={index} className={`px-3 py-5 align-top leading-relaxed sm:px-6 ${index === 2 ? "bg-primary/5 text-foreground" : "text-muted-foreground"}`}><LegalText text={cell} /></td>)}</tr>)}</tbody></table></div></Section>
      <div className="border-y border-border"><Section title={t(copy.workflowHeading)}><p className="mt-7 max-w-4xl border-l-2 border-primary pl-5 text-base leading-relaxed text-muted-foreground">{t(copy.scenario)}</p><ol className="mt-9 grid gap-5 md:grid-cols-3">{copy.steps.map((step, index) => {
        const Icon = steps[index] ?? FileSearch;
        return <li key={step.en} className="relative rounded-lg border border-border bg-card p-6"><div className="flex items-center justify-between"><Icon size={26} strokeWidth={1.5} className="text-primary" /><span className="font-mono text-sm text-muted-foreground">0{index + 1}</span></div><p className="mt-5 text-sm leading-relaxed"><LegalText text={t(step).replace(/^\d\. /, "")} /></p>{index < 2 && <><ArrowRight size={22} className="absolute -right-6 top-7 z-10 hidden text-primary md:block" /><ArrowDown size={20} className="absolute -bottom-6 left-6 text-primary md:hidden" /></>}</li>;
      })}</ol></Section></div>
      <Section title={t(copy.contactHeading)} id="legal-contact"><p className="mt-5 max-w-4xl text-base leading-relaxed text-muted-foreground">{t(copy.contactText)}</p><div className="mt-7 flex flex-wrap gap-3"><Button variant="outline" asChild><a href="https://t.me/sabirvault" target="_blank" rel="noopener noreferrer"><Send />@sabirvault</a></Button><Button variant="outline" asChild><a href="mailto:contact@sabirvault.com"><Mail />contact@sabirvault.com</a></Button></div><LegalDemoForm /></Section>
    </main>
    <SiteFooter />
  </div>;
}
