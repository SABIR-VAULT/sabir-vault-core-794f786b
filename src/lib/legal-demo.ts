export type LegalDemoRequest = { name: string; contact: string; practice: string };

export function validLegalDemoRequest(request: LegalDemoRequest): boolean {
  return Boolean(request.name.trim() && request.contact.trim() && request.practice.trim());
}
