import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LocalizedLink } from "@/components/LocalizedLink";
import { bi, useLang } from "@/lib/i18n";
import { legalCopy } from "@/lib/legal-assistant";
import { validLegalDemoRequest } from "@/lib/legal-demo";

export function LegalDemoForm() {
  const { t, lang } = useLang();
  const [form, setForm] = useState({ name: "", contact: "", practice: "" });
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validLegalDemoRequest(form) || state === "sending") return;
    setState("sending");
    try {
      const accessKey = import.meta.env.VITE_WEB3_API_KEY;
      if (!accessKey) throw new Error("Contact form not configured");
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: accessKey, subject: "SABIR VAULT Legal Engine Demo Request",
          from_name: "SABIR VAULT Website", name: form.name.trim(),
          ...(form.contact.includes("@") && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact.trim()) ? { email: form.contact.trim() } : {}),
          contact: form.contact.trim(), practice_area_or_jurisdiction: form.practice.trim(), language: lang,
          message: `Contact: ${form.contact.trim()}\nPractice area / Jurisdiction: ${form.practice.trim()}`,
        }),
      });
      const result = await response.json() as { success?: boolean };
      if (!response.ok || result.success !== true) throw new Error("Submission failed");
      setState("success");
      setForm({ name: "", contact: "", practice: "" });
    } catch { setState("error"); }
  }
  if (state === "success") return <div role="status" className="flex items-start gap-3 border-t border-success/30 py-8 text-success"><CheckCircle2 className="shrink-0" /><p>{t(bi("Thank you! Your demo request has been sent. We’ll contact you to arrange a time.", "Дякуємо! Запит на демонстрацію надіслано. Ми зв’яжемося з вами, щоб узгодити час."))}</p></div>;
  return <form onSubmit={submit} className="mt-8 space-y-5">
    <div className="grid gap-5 md:grid-cols-3">{([
      ["name", bi("Name", "Ім’я"), "name"],
      ["contact", bi("Telegram / Phone or Email", "Telegram / Телефон або пошта"), "off"],
      ["practice", bi("Practice Area / Jurisdiction", "Спеціалізація / Юрисдикція"), "off"],
    ] as const).map(([key, label, autoComplete]) => <div key={key} className="space-y-2"><Label htmlFor={`legal-demo-${key}`}>{t(label)}</Label><Input id={`legal-demo-${key}`} name={key} autoComplete={autoComplete} required maxLength={200} value={form[key]} disabled={state === "sending"} onChange={e => setForm({ ...form, [key]: e.target.value })} className="h-12 bg-card" /></div>)}</div>
    {state === "error" && <p role="alert" className="text-sm text-destructive">{t(bi("Your request could not be sent. Please retry or contact us via Telegram or email.", "Не вдалося надіслати запит. Спробуйте ще раз або напишіть у Telegram чи на пошту."))}</p>}
    <Button size="lg" type="submit" disabled={state === "sending"} className="h-auto min-h-12 whitespace-normal px-6 py-3">{state === "sending" ? <><LoaderCircle className="motion-safe:animate-spin" />{t(bi("Sending…", "Надсилання…"))}</> : <>{t(legalCopy.submit)}<ArrowRight /></>}</Button>
    <p className="text-xs text-muted-foreground">{t(bi("By submitting, you agree to our", "Надсилаючи запит, ви погоджуєтеся з нашою"))} <LocalizedLink to="/privacy" className="text-primary underline-offset-4 hover:underline">{t(bi("Privacy Policy", "Політикою конфіденційності"))}</LocalizedLink>.</p>
  </form>;
}
