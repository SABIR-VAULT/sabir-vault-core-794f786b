import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { LocalizedLink } from "@/components/LocalizedLink";
import { bi, useLang } from "@/lib/i18n";
import { preCheckCopy } from "@/lib/local-pre-check";
import { preCheckPayload, validPreCheckRequest } from "@/lib/pre-check-request";

export function PreCheckForm() {
  const { t, lang } = useLang();
  const [form, setForm] = useState({ name: "", contact: "", task: "" });
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validPreCheckRequest(form) || state === "sending") return;
    setState("sending");
    try {
      const accessKey = import.meta.env.VITE_WEB3_API_KEY;
      if (!accessKey) throw new Error("Contact form not configured");
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: accessKey, ...preCheckPayload(form, lang) }),
      });
      const result = await response.json() as { success?: boolean };
      if (!response.ok || result.success !== true) throw new Error("Submission failed");
      setState("success");
      setForm({ name: "", contact: "", task: "" });
    } catch { setState("error"); }
  }
  if (state === "success") return <div role="status" className="mt-8 flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/5 p-6 text-primary"><CheckCircle2 className="shrink-0"/><p>{t(bi("Thank you. Your consultation request has been sent.", "Дякуємо. Запит на консультацію надіслано."))}</p></div>;
  return <form onSubmit={submit} className="mx-auto mt-8 max-w-xl space-y-5 text-center">
    <div className="grid gap-5">{([ ["name", bi("Name", "Ім'я"), "name"], ["contact", bi("Telegram or Email", "Telegram / Email"), "off"] ] as const).map(([key,label,autoComplete]) => <div key={key} className="space-y-2"><Label className="justify-center" htmlFor={`pre-check-${key}`}>{t(label)}</Label><Input id={`pre-check-${key}`} name={key} autoComplete={autoComplete} required maxLength={200} value={form[key]} disabled={state === "sending"} onChange={e => setForm({ ...form, [key]: e.target.value })} className="h-12 bg-background/50 text-center"/></div>)}</div>
    <div className="space-y-2"><Label className="justify-center" htmlFor="pre-check-task">{t(bi("Brief note about task/volume", "Коротко про задачу"))}</Label><Textarea id="pre-check-task" name="task" required maxLength={2000} value={form.task} disabled={state === "sending"} onChange={e => setForm({ ...form, task: e.target.value })} className="min-h-28 bg-background/50 text-center"/></div>
    {state === "error" && <p role="alert" className="text-sm text-primary">{t(bi("Your request could not be sent. Please retry or contact us via Telegram or email.", "Не вдалося надіслати запит. Спробуйте ще раз або напишіть у Telegram чи на пошту."))}</p>}
    <Button size="lg" type="submit" disabled={state === "sending"} className="h-auto min-h-12 w-full whitespace-normal rounded-full px-7 py-3 sm:w-auto">{state === "sending" ? <><LoaderCircle className="motion-safe:animate-spin"/>{t(bi("Sending…", "Надсилання…"))}</> : <>{t(preCheckCopy.primary)}<ArrowRight/></>}</Button>
    <p className="text-center text-xs text-muted-foreground">{t(bi("By submitting, you agree to our", "Надсилаючи запит, ви погоджуєтеся з нашою"))} <LocalizedLink to="/privacy" className="text-primary underline-offset-4 hover:underline">{t(bi("Privacy Policy", "Політикою конфіденційності"))}</LocalizedLink>.</p>
  </form>;
}
