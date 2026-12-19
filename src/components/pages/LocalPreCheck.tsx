import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowRightLeft, BriefcaseBusiness, Check, CircleHelp, ClipboardList, CreditCard, FileCheck2, FileText, Handshake, History, LockKeyhole, Mail, Scale, Send, ShieldCheck, Waypoints, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader, SiteFooter } from "@/components/SiteHeader";
import { PreCheckForm } from "@/components/PreCheckForm";
import { bi, useLang } from "@/lib/i18n";
import { preCheckCopy as copy } from "@/lib/local-pre-check";

const needIcons: LucideIcon[] = [Handshake, BriefcaseBusiness, Scale, LockKeyhole];
const stepIcons: LucideIcon[] = [ShieldCheck, History, ClipboardList];
const coreIcons: LucideIcon[] = [Waypoints, FileCheck2, Scale];
const sampleIcons: LucideIcon[] = [History, CreditCard, ArrowRightLeft];
function Section({ number, title, children, id }: { number: string; title: string; children: ReactNode; id?: string }) {
  return <section id={id} className="mx-auto max-w-7xl scroll-mt-24 px-6 py-14 md:py-20"><div className="flex items-center gap-3"><span className="font-mono text-xs text-primary">{number}</span><span className="h-px w-12 bg-primary/40"/></div><h2 className="mt-4 max-w-4xl font-display text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>{children}</section>;
}
function NeutralPill({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-medium leading-relaxed text-primary">{children}</span>;
}
export default function LocalPreCheck() {
  const { t, lang } = useLang();
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  const contact = () => scrollTo("request-check");
  return <div className="min-h-screen bg-background text-foreground">
    <SiteHeader onPilot={contact}/>
    <main>
      <section className="relative isolate overflow-hidden border-b border-border grid-bg">
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-10 -z-10 size-96 rounded-full bg-primary/10 blur-3xl"/>
        <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:pb-16 md:pt-24">
          <NeutralPill><LockKeyhole size={14} className="shrink-0"/>{t(copy.badge)}</NeutralPill>
          <h1 className="mt-8 max-w-5xl font-display text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">{t(copy.headlineStart)}<span className="text-primary">{t(copy.headlineAccent)}</span></h1>
          <p className="mt-7 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">{t(copy.subheadline)}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button size="lg" onClick={contact} className="h-auto min-h-12 whitespace-normal rounded-full px-7 py-3">{t(copy.primary)}<ArrowRight/></Button><Button size="lg" variant="outline" onClick={() => scrollTo("sample-output")} className="h-auto min-h-12 whitespace-normal rounded-full bg-background/60 px-7 py-3">{t(copy.secondary)}<ArrowDown size={16}/></Button></div>
          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6">{t(copy.micro).split(" · ").map(item => <span key={item} className="inline-flex items-center gap-2 font-mono text-[10px] tracking-wider text-muted-foreground"><Check size={13} className="text-primary"/>{item}</span>)}</div>
        </div>
      </section>
      <Section number="01" title={t(copy.headings.needs)}><div className="mt-9 grid gap-5 md:grid-cols-2">{copy.needs.map((card,index) => { const Icon = needIcons[index] ?? ShieldCheck; return <article key={card.title.en} className="glass glass-hover rounded-2xl p-7 md:p-8"><div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-xl border border-primary/15 bg-primary/5 text-primary"><Icon size={24} strokeWidth={1.5}/></span><span className="font-mono text-xs text-muted-foreground">0{index+1}</span></div><h3 className="mt-6 font-display text-xl font-semibold">{t(card.title)}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(card.body)}</p></article>; })}</div></Section>
      <div className="border-y border-border bg-card/20"><Section number="02" title={t(copy.headings.gets)}><ol className="mt-10 grid gap-6 md:grid-cols-3">{copy.steps.map((step,index) => {const Icon = stepIcons[index] ?? ClipboardList; return <li key={step.title.en} className="relative rounded-2xl border border-border bg-background/50 p-7"><div className="flex items-center justify-between"><Icon size={28} strokeWidth={1.5} className="text-primary"/><span className="font-mono text-sm text-muted-foreground">0{index+1}</span></div><h3 className="mt-6 font-display text-lg font-semibold">{t(step.title)}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(step.body)}</p>{index<2 && <ArrowRight aria-hidden="true" size={20} className="absolute -right-6 top-10 z-10 hidden text-primary md:block"/>}</li>;})}</ol></Section></div>
      <Section number="03" title={t(copy.headings.baseline)}><div className="mt-9 grid gap-5 md:grid-cols-2">{copy.baseline.map((column,index) => <article key={column.title.en} className="rounded-2xl border border-border bg-card/50 p-7 md:p-8">{index===0 ? <FileText size={26} strokeWidth={1.5} className="text-primary"/> : <CreditCard size={26} strokeWidth={1.5} className="text-primary"/>}<h3 className="mt-5 font-display text-xl font-semibold">{t(column.title)}</h3><ul className="mt-6 space-y-4">{column.bullets[lang].map(text => <li key={text} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"><Check size={17} className="mt-0.5 shrink-0 text-primary"/><span>{text}</span></li>)}</ul></article>)}</div></Section>
      <div className="border-y border-border bg-card/20"><Section number="04" title={t(copy.headings.core)}><div className="mt-6"><NeutralPill><ShieldCheck size={14}/>{t(copy.coreBadge)}</NeutralPill></div><p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">{t(copy.coreIntro)}</p><div className="mt-8 grid gap-5 md:grid-cols-3">{copy.core.map((card,index) => {const Icon = coreIcons[index] ?? FileCheck2; return <article key={card.title.en} className="glass rounded-2xl p-7"><Icon size={26} strokeWidth={1.5} className="text-primary"/><h3 className="mt-5 font-display text-lg font-semibold">{t(card.title)}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(card.body)}</p></article>;})}</div></Section></div>
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20"><div className="rounded-2xl border border-primary/20 bg-linear-to-br from-primary/5 to-card/50 p-7 md:p-10"><div className="flex items-start gap-4"><ShieldCheck size={28} strokeWidth={1.5} className="mt-1 shrink-0 text-primary"/><div><h2 className="font-display text-2xl font-semibold md:text-3xl">{t(copy.headings.honest)}</h2><p className="mt-5 max-w-5xl text-sm leading-loose text-muted-foreground md:text-base">{t(copy.honest)}</p></div></div></div></section>
      <Section number="05" title={t(copy.headings.samples)} id="sample-output"><div className="mt-9 grid gap-5 md:grid-cols-3">{copy.samples.map((sample,index) => {const Icon=sampleIcons[index] ?? CircleHelp; return <article key={sample.tag.en} className="glass rounded-2xl p-7"><div className="flex items-center justify-between gap-2"><NeutralPill>{t(sample.tag)}</NeutralPill><Icon size={20} strokeWidth={1.5} className="shrink-0 text-muted-foreground"/></div><p className="mt-6 text-sm leading-loose">{t(sample.body)}</p></article>;})}</div><p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground"><CircleHelp size={14}/>{t(copy.synthetic)}</p></Section>
      <div className="border-t border-border bg-card/20"><Section number="06" title={t(copy.primary)} id="request-check"><div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.3fr]"><div><p className="max-w-lg leading-relaxed text-muted-foreground">{t(copy.contactText)}</p><div className="mt-7 flex items-center gap-3 text-sm text-primary"><LockKeyhole size={18}/>{t(bi("Local preliminary reconciliation", "Попередня локальна звірка"))}</div></div><div className="rounded-2xl border border-border bg-card/40 p-6 md:p-8"><PreCheckForm/><div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6 text-sm"><a href="https://t.me/sabirvault" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline"><Send size={16}/>@sabirvault</a><a href="mailto:contact@sabirvault.com" className="inline-flex items-center gap-2 break-all text-muted-foreground hover:text-primary"><Mail size={16}/>contact@sabirvault.com</a></div></div></div></Section></div>
      <div className="mx-auto max-w-7xl px-6 py-8"><p className="max-w-4xl text-xs leading-relaxed text-muted-foreground">{t(copy.disclaimer)}</p></div>
    </main><SiteFooter/>
  </div>;
}
