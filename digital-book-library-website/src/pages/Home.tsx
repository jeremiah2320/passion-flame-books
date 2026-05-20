import type { Book } from "../data/books";
import { BOOKS, CATEGORIES } from "../data/books";
import { BookCard } from "../components/BookCard";
import { getDownloadCounts } from "../lib/storage";

interface Props {
  onNavigate: (page: string) => void;
  onDownload: (book: Book) => void;
}

export function Home({ onNavigate, onDownload }: Props) {
  const counts = getDownloadCounts();
  // One featured book per pillar — showcases all 4 themes
  const featured = CATEGORIES.filter((c) => c !== "All")
    .map((cat) => BOOKS.find((b) => b.category === cat))
    .filter((b): b is Book => !!b);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1E3F] via-[#0F2A5C] to-[#1e3a8a] text-white">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: "radial-gradient(circle at 15% 20%, rgba(212,164,55,0.25) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(212,164,55,0.15) 0%, transparent 50%)"
        }} />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A437] animate-pulse" />
              Free Digital Library • New releases monthly
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] mb-6">
              Books centered on{" "}
              <span className="text-[#D4A437]">Intimacy, Faith</span>,
              <br />Purpose & Leadership.
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-lg leading-relaxed">
              A curated library from Passionflame Global Ministries—built around four
              timeless pillars. Download any book instantly, completely free.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate("books")}
                className="px-6 py-3.5 rounded-xl font-semibold text-[#0B1E3F] bg-[#D4A437] hover:bg-[#E6B84A] transition shadow-lg shadow-[#D4A437]/20"
              >
                Browse Library →
              </button>
              <button
                onClick={() => onNavigate("about")}
                className="px-6 py-3.5 rounded-xl font-semibold text-white border border-white/30 hover:bg-white/10 transition"
              >
                Meet the Author
              </button>
            </div>
          </div>

          {/* Visual book stack */}
          <div className="relative h-[420px] hidden md:block">
            <div className="absolute top-10 left-10 w-56 h-72 rounded-lg shadow-2xl rotate-[-8deg] bg-gradient-to-br from-[#D4A437] to-[#E6B84A] p-5 text-[#0B1E3F]">
              <div className="text-3xl mb-2">✦</div>
              <div className="text-[10px] uppercase tracking-widest opacity-70">Faith</div>
              <div className="font-serif font-bold text-xl leading-tight mt-1">Walking in Purpose</div>
              <div className="text-xs mt-2 opacity-70">Apostle Tobiloba Olagbiyi</div>
            </div>
            <div className="absolute top-24 left-32 w-56 h-72 rounded-lg shadow-2xl rotate-[3deg] bg-white p-5 text-[#0B1E3F]">
              <div className="text-3xl mb-2 text-[#D4A437]">♛</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500">Leadership</div>
              <div className="font-serif font-bold text-xl leading-tight mt-1">Kingdom Leadership</div>
              <div className="text-xs mt-2 text-slate-500">Apostle Tobiloba Olagbiyi</div>
            </div>
            <div className="absolute top-40 left-16 w-56 h-72 rounded-lg shadow-2xl rotate-[-2deg] bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-5 text-white">
              <div className="text-3xl mb-2 text-[#D4A437]">✧</div>
              <div className="text-[10px] uppercase tracking-widest opacity-70">Growth</div>
              <div className="font-serif font-bold text-xl leading-tight mt-1">Renewing the Mind</div>
              <div className="text-xs mt-2 opacity-70">Apostle Tobiloba Olagbiyi</div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO / AUTHOR */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#D4A437] font-semibold mb-3">
              About the author
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1E3F] mb-5 leading-tight">
              Igniting hearts through the written word.
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              <span className="font-semibold text-[#0B1E3F]">Apostle Tobiloba Olagbiyi</span>, founder
              of Passionflame Global Ministries, has spent years teaching, mentoring,
              and writing on Intimacy, faith, purpose, leadership, and personal growth.
              His books have touched readers across many countries, equipping them to
              live purposeful lives rooted in timeless principles. Every book in this
              library is offered freely.
            </p>
            <button
              onClick={() => onNavigate("about")}
              className="text-[#0B1E3F] font-semibold hover:text-[#D4A437] transition inline-flex items-center gap-2"
            >
              Read the full story →
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { n: "6+", t: "Years Writing" },
              { n: "21+", t: "Published Books" },
              { n: "∞", t: "Lives Impacted" },
            ].map((s) => (
              <div key={s.t} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="font-serif text-3xl font-bold text-[#0B1E3F]">{s.n}</div>
                <div className="text-sm text-slate-500 mt-1">{s.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED BOOKS */}
      <section className="bg-slate-50/60 py-16 sm:py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#D4A437] font-semibold mb-2">
                Featured
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1E3F]">
                Popular reads this season
              </h2>
            </div>
            <button
              onClick={() => onNavigate("books")}
              className="text-sm font-semibold text-[#0B1E3F] hover:text-[#D4A437]"
            >
              View full library →
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((b) => (
              <BookCard
                key={b.id}
                book={b}
                onDownload={onDownload}
                downloadCount={counts[b.id] ?? 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-widest text-[#D4A437] font-semibold mb-2">
            Why read with us
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1E3F] mb-4">
            Built for readers who want more
          </h2>
          <p className="text-slate-600">
            Every book is crafted with care—rich in content, clean in design, and
            completely free to download.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              i: "📖",
              t: "Timeless wisdom",
              d: "Content rooted in proven principles that have shaped generations of leaders and believers.",
            },
            {
              i: "⚡",
              t: "Instant download",
              d: "Fill a quick form and get your PDF in seconds. Read on any device, anywhere.",
            },
            {
              i: "💛",
              t: "Always free",
              d: "We believe transformation should be accessible. Every book in our library is free to download.",
            },
          ].map((b) => (
            <div key={b.t} className="p-7 rounded-2xl bg-white border border-slate-100 hover:border-[#D4A437]/30 hover:shadow-lg transition">
              <div className="text-3xl mb-4">{b.i}</div>
              <h3 className="font-serif font-bold text-xl text-[#0B1E3F] mb-2">{b.t}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center">
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0B1E3F] mb-5 leading-tight">
          Ready for your next great read?
        </h2>
        <p className="text-slate-600 mb-8 max-w-xl mx-auto">
          Browse the library, pick a book, and download it in under a minute.
          No payment. No subscription. Just life-changing content.
        </p>
        <button
          onClick={() => onNavigate("books")}
          className="px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-[#0B1E3F] to-[#1e3a8a] hover:shadow-xl hover:shadow-[#0B1E3F]/30 transition text-lg"
        >
          Explore the Library →
        </button>
      </section>
    </div>
  );
}
