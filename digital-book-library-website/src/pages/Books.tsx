import { useMemo, useState } from "react";
import type { Book } from "../data/books";
import { BOOKS, CATEGORIES } from "../data/books";
import { BookCard } from "../components/BookCard";
import { getDownloadCounts, isUnlocked } from "../lib/storage";

interface Props {
  onDownload: (book: Book) => void;
}

export function Books({ onDownload }: Props) {
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const counts = getDownloadCounts();

  const filtered = useMemo(() => {
    return BOOKS.filter((b) => {
      const matchCat = category === "All" || b.category === category;
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.shortDescription.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [category, search]);

  return (
    <div className="bg-slate-50/40 min-h-screen">
      <section className="bg-gradient-to-br from-[#0B1E3F] to-[#1e3a8a] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="text-xs uppercase tracking-widest text-[#D4A437] font-semibold mb-3">
            The Library
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4 leading-tight">
            Every book. Free to download.
          </h1>
          <p className="text-slate-300 max-w-2xl mb-8 text-lg">
            Browse the full collection. Click any book to download your PDF copy in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="relative flex-1">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, author, or topic..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A437]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                category === c
                  ? "bg-[#0B1E3F] text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-[#0B1E3F]/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📚</div>
            <p className="text-slate-600 text-lg">No books match your search.</p>
            <button
              onClick={() => { setSearch(""); setCategory("All"); }}
              className="mt-4 text-[#0B1E3F] font-semibold"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-500 mb-6">
              Showing <span className="font-semibold text-[#0B1E3F]">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "book" : "books"}
              {category !== "All" && (
                <> in <span className="font-semibold">{category}</span></>
              )}
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((b) => (
                <BookCard
                  key={b.id}
                  book={b}
                  onDownload={onDownload}
                  downloadCount={counts[b.id] ?? 0}
                />
              ))}
            </div>
          </>
        )}

        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0B1E3F] to-[#1e3a8a] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <div className="font-serif text-xl font-bold mb-1">
              Already downloaded a book?
            </div>
            <p className="text-sm text-slate-300">
              Your unlocked books stay accessible—download again anytime without re-filling the form.
            </p>
          </div>
          <div className="text-sm text-[#D4A437]">
            {BOOKS.filter((b) => isUnlocked(b.id)).length} unlocked
          </div>
        </div>
      </section>
    </div>
  );
}
