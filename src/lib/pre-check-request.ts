export type PreCheckRequest = { name: string; contact: string; task: string };

export function validPreCheckRequest(request: PreCheckRequest): boolean {
  return [request.name, request.contact, request.task].every(value => Boolean(value.trim()) && value.length <= 2000)
    && request.name.length <= 200 && request.contact.length <= 200;
}

export function preCheckPayload(request: PreCheckRequest, language: "en" | "ua") {
  const contact = request.contact.trim();
  return {
    subject: "SABIR VAULT Local Pre-Check Consultation",
    from_name: "SABIR VAULT Website",
    name: request.name.trim(), contact, task: request.task.trim(), language,
    ...( /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? { email: contact } : {}),
    message: `Contact: ${contact}\nTask / Volume: ${request.task.trim()}`,
  };
}
