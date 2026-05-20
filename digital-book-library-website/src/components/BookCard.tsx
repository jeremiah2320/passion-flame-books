import type { Book } from "../data/books";

interface Props {
  book: Book;
  onDownload: (book: Book) => void;
  downloadCount?: number;
}

export function BookCard({ book, onDownload, downloadCount = 0 }: Props) {
  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-slate-200 hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300">
      <div className={`relative h-72 bg-gradient-to-br ${book.cover.bg} overflow-hidden`}>
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, rgba(212,164,55,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.15) 0%, transparent 50%)",
          }}
        />
        <div className="relative h-full flex flex-col justify-between p-6 text-white">
          <div>
            <div className="text-xs tracking-widest uppercase text-white/70 mb-3">
              {book.category}
            </div>
            <div
              className="text-5xl mb-3"
              style={{ color: book.cover.accent }}
            >
              {book.cover.icon}
            </div>
          </div>
          <div>
            <h3 className="font-serif font-bold text-2xl leading-tight mb-1">
              {book.title}
            </h3>
            <div className="text-sm text-white/80">by {book.author}</div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <p className="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-3">
          {book.shortDescription}
        </p>

        <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
            {book.pages} pages
          </span>
          <span>{book.publishedYear}</span>
          {downloadCount > 0 && (
            <span className="flex items-center gap-1 text-[#D4A437]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
              {downloadCount.toLocaleString()}
            </span>
          )}
        </div>

        <button
          onClick={() => onDownload(book)}
          className="w-full group/btn relative overflow-hidden py-3 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#0B1E3F] to-[#1e3a8a] hover:shadow-lg hover:shadow-[#0B1E3F]/20 transition flex items-center justify-center gap-2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
          Download Free PDF
        </button>
      </div>
    </article>
  );
}
