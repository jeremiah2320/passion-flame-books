import { useMemo, useState } from "react";
import { BOOKS } from "../data/books";
import {
  clearLeads,
  deleteLead,
  downloadCsv,
  getDownloadCounts,
  getLeads,
  leadsToCsv,
  type Lead,
} from "../lib/storage";

const ADMIN_PASSWORD = "admin123";

export function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const [tick, setTick] = useState(0);

  if (!authed) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-5 py-20">
        <div className="w-full max-w-md p-8 rounded-2xl bg-white border border-slate-100 shadow-lg">
          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#0B1E3F] text-[#D4A437] flex items-center justify-center text-2xl mb-4">
              🔒
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#0B1E3F]">Admin Access</h2>
            <p className="text-sm text-slate-500 mt-1">Enter the password to manage the dashboard.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pwd === ADMIN_PASSWORD) {
                setAuthed(true);
                setErr("");
              } else {
                setErr("Incorrect password.");
              }
            }}
            className="space-y-4"
          >
            <input
              type="password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              placeholder="Password"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1E3F]/20 focus:border-[#0B1E3F]"
              autoFocus
            />
            {err && <p className="text-xs text-red-600">{err}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-lg font-semibold text-white bg-[#0B1E3F] hover:bg-[#0f2a5c] transition"
            >
              Log in
            </button>
            <p className="text-xs text-center text-slate-500">
              Demo password: <code className="px-1.5 py-0.5 bg-slate-100 rounded text-[#0B1E3F] font-mono">admin123</code>
            </p>
          </form>
        </div>
      </div>
    );
  }

  return <Dashboard key={tick} onRefresh={() => setTick((t) => t + 1)} />;
}

function Dashboard({ onRefresh }: { onRefresh: () => void }) {
  const [query, setQuery] = useState("");
  const [bookFilter, setBookFilter] = useState<string>("All");
  const leads = getLeads();
  const counts = getDownloadCounts();

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return leads.filter((l) => {
      const matchBook = bookFilter === "All" || l.downloadedBookId === bookFilter;
      const matchQ =
        !q ||
        l.fullName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.phone.includes(q) ||
        l.country.toLowerCase().includes(q) ||
        l.state.toLowerCase().includes(q);
      return matchBook && matchQ;
    });
  }, [leads, query, bookFilter]);

  const uniqueReaders = new Set(leads.map((l) => l.email.toLowerCase())).size;
  const topBook = BOOKS.reduce<{ id: string; title: string; count: number } | null>(
    (best, b) => {
      const c = counts[b.id] ?? 0;
      if (!best || c > best.count) return { id: b.id, title: b.title, count: c };
      return best;
    },
    null,
  );

  const countryCounts = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.country] = (acc[l.country] ?? 0) + 1;
    return acc;
  }, {});
  const topCountries = Object.entries(countryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#D4A437] font-semibold mb-2">
            Admin Dashboard
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1E3F]">
            Leads & Downloads
          </h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              if (confirm("Clear all leads? This cannot be undone.")) {
                clearLeads();
                onRefresh();
              }
            }}
            className="px-4 py-2 rounded-lg text-sm font-medium text-red-600 border border-red-200 hover:bg-red-50"
          >
            Clear all
          </button>
          <button
            onClick={() => {
              if (leads.length === 0) return alert("No leads to export yet.");
              downloadCsv(`leads-${new Date().toISOString().slice(0, 10)}.csv`, leadsToCsv(leads));
            }}
            className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#0B1E3F] hover:bg-[#0f2a5c] inline-flex items-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Stat label="Total leads" value={leads.length.toLocaleString()} />
        <Stat label="Unique readers" value={uniqueReaders.toLocaleString()} />
        <Stat
          label="Total downloads"
          value={Object.values(counts).reduce((a, b) => a + b, 0).toLocaleString()}
        />
        <Stat label="Books in library" value={BOOKS.length.toString()} />
      </div>

      {/* Analytics */}
      <div className="grid lg:grid-cols-2 gap-4 mb-8">
        <div className="p-6 rounded-2xl bg-white border border-slate-100">
          <h3 className="font-serif font-bold text-[#0B1E3F] mb-4">Downloads by book</h3>
          <div className="space-y-3">
            {BOOKS.map((b) => {
              const c = counts[b.id] ?? 0;
              const max = Math.max(...Object.values(counts), 1);
              return (
                <div key={b.id}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-700 font-medium truncate">{b.title}</span>
                    <span className="text-slate-500">{c}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0B1E3F] to-[#D4A437]"
                      style={{ width: `${(c / max) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="p-6 rounded-2xl bg-white border border-slate-100">
          <h3 className="font-serif font-bold text-[#0B1E3F] mb-4">Reader locations</h3>
          {topCountries.length === 0 ? (
            <p className="text-sm text-slate-500">No data yet.</p>
          ) : (
            <ul className="space-y-3">
              {topCountries.map(([c, n]) => (
                <li key={c} className="flex justify-between text-sm">
                  <span className="text-slate-700">{c}</span>
                  <span className="font-semibold text-[#0B1E3F]">{n}</span>
                </li>
              ))}
            </ul>
          )}
          {topBook && topBook.count > 0 && (
            <div className="mt-6 pt-4 border-t border-slate-100">
              <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                Most downloaded
              </div>
              <div className="font-serif font-bold text-[#0B1E3F] mt-1">{topBook.title}</div>
            </div>
          )}
        </div>
      </div>

      {/* Leads table */}
      <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-100">
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <input
            type="text"
            placeholder="Search leads..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1E3F]/20 focus:border-[#0B1E3F]"
          />
          <select
            value={bookFilter}
            onChange={(e) => setBookFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B1E3F]/20 focus:border-[#0B1E3F]"
          >
            <option value="All">All books</option>
            {BOOKS.map((b) => (
              <option key={b.id} value={b.id}>{b.title}</option>
            ))}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-sm">
              {leads.length === 0 ? "No leads captured yet." : "No leads match your filters."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-100">
                  <th className="py-3 pr-4 font-semibold">Name</th>
                  <th className="py-3 pr-4 font-semibold">Email</th>
                  <th className="py-3 pr-4 font-semibold hidden md:table-cell">Phone</th>
                  <th className="py-3 pr-4 font-semibold hidden lg:table-cell">Location</th>
                  <th className="py-3 pr-4 font-semibold">Book</th>
                  <th className="py-3 pr-4 font-semibold hidden sm:table-cell">When</th>
                  <th className="py-3 font-semibold"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 100).map((l) => (
                  <LeadRow key={l.id} lead={l} onDelete={() => onRefresh()} />
                ))}
              </tbody>
            </table>
            {filtered.length > 100 && (
              <p className="text-xs text-slate-500 mt-3">
                Showing first 100 of {filtered.length}. Export CSV to see all.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function LeadRow({ lead, onDelete }: { lead: Lead; onDelete: () => void }) {
  return (
    <tr className="border-b border-slate-50 hover:bg-slate-50/50">
      <td className="py-3 pr-4 font-medium text-[#0B1E3F]">{lead.fullName}</td>
      <td className="py-3 pr-4 text-slate-600">{lead.email}</td>
      <td className="py-3 pr-4 text-slate-600 hidden md:table-cell">{lead.phone}</td>
      <td className="py-3 pr-4 text-slate-600 hidden lg:table-cell">
        {lead.state}, {lead.country}
      </td>
      <td className="py-3 pr-4">
        <span className="inline-block px-2 py-1 rounded-md bg-slate-100 text-xs text-slate-700 font-medium max-w-[140px] truncate">
          {lead.downloadedBookTitle}
        </span>
      </td>
      <td className="py-3 pr-4 text-xs text-slate-500 hidden sm:table-cell">
        {new Date(lead.downloadedAt).toLocaleDateString()}
      </td>
      <td className="py-3">
        <button
          onClick={() => {
            if (confirm(`Delete lead for ${lead.fullName}?`)) {
              deleteLead(lead.id);
              onDelete();
            }
          }}
          className="text-slate-400 hover:text-red-600 p-1"
          aria-label="Delete"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/></svg>
        </button>
      </td>
    </tr>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-5 rounded-2xl bg-white border border-slate-100">
      <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold">{label}</div>
      <div className="font-serif text-3xl font-bold text-[#0B1E3F] mt-1">{value}</div>
    </div>
  );
}
