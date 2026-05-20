import type { Book } from "../data/books";

export interface Lead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  state: string;
  country: string;
  occupation?: string;
  gender?: string;
  organization?: string;
  referral?: string;
  downloadedBookTitle: string;
  downloadedBookId: string;
  downloadedAt: string; // ISO string
}

const LEADS_KEY = "bdlc_leads_v1";
const DOWNLOADS_KEY = "bdlc_downloads_v1";
const ALLOWED_KEY = "bdlc_unlocked_v1";

// ---------- Leads ----------

export function getLeads(): Lead[] {
  try {
    const raw = localStorage.getItem(LEADS_KEY);
    return raw ? (JSON.parse(raw) as Lead[]) : [];
  } catch {
    return [];
  }
}

export function saveLead(lead: Lead) {
  const leads = getLeads();
  leads.unshift(lead);
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  trackDownload(lead.downloadedBookId);
}

export function deleteLead(id: string) {
  const leads = getLeads().filter((l) => l.id !== id);
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
}

export function clearLeads() {
  localStorage.setItem(LEADS_KEY, JSON.stringify([]));
}

// ---------- Downloads counter ----------

export function trackDownload(bookId: string) {
  const raw = localStorage.getItem(DOWNLOADS_KEY);
  const counts: Record<string, number> = raw ? JSON.parse(raw) : {};
  counts[bookId] = (counts[bookId] ?? 0) + 1;
  localStorage.setItem(DOWNLOADS_KEY, JSON.stringify(counts));
}

export function getDownloadCounts(): Record<string, number> {
  try {
    const raw = localStorage.getItem(DOWNLOADS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

// ---------- Unlock (remember which books a user already unlocked this session) ----------

export function markUnlocked(bookId: string) {
  const raw = localStorage.getItem(ALLOWED_KEY);
  const arr: string[] = raw ? JSON.parse(raw) : [];
  if (!arr.includes(bookId)) arr.push(bookId);
  localStorage.setItem(ALLOWED_KEY, JSON.stringify(arr));
}

export function isUnlocked(bookId: string): boolean {
  try {
    const raw = localStorage.getItem(ALLOWED_KEY);
    const arr: string[] = raw ? JSON.parse(raw) : [];
    return arr.includes(bookId);
  } catch {
    return false;
  }
}

// ---------- CSV export ----------

export function leadsToCsv(leads: Lead[]): string {
  const headers = [
    "Name",
    "Email",
    "Phone",
    "State",
    "Country",
    "Occupation",
    "Gender",
    "Organization",
    "Referral",
    "Downloaded Book",
    "Download Date",
  ];
  const escape = (v: string | undefined) => {
    const s = (v ?? "").replace(/"/g, '""');
    return `"${s}"`;
  };
  const rows = leads.map((l) =>
    [
      escape(l.fullName),
      escape(l.email),
      escape(l.phone),
      escape(l.state),
      escape(l.country),
      escape(l.occupation),
      escape(l.gender),
      escape(l.organization),
      escape(l.referral),
      escape(l.downloadedBookTitle),
      escape(new Date(l.downloadedAt).toLocaleString()),
    ].join(","),
  );
  return [headers.join(","), ...rows].join("\n");
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ---------- Lead ID ----------

export function newId(): string {
  return `ld_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

// Type helper re-export
export type { Book };
