import { useEffect, useState } from "react";
import { Logo } from "./Logo";

interface Props {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "books", label: "Books" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ currentPage, onNavigate }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (p: string) => {
    onNavigate(p);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all ${
        scrolled
          ? "bg-white/95 backdrop-blur shadow-sm border-b border-slate-100"
          : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <button
          onClick={() => go("home")}
          className="flex items-center gap-2.5 group"
        >
          <Logo size={40} inTile variant="light" />
          <div className="text-left leading-tight">
            <div className="font-serif font-bold text-[#0B1E3F] text-base sm:text-lg">
              Passion<span className="text-[#D4A437]">flame</span>
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-500 tracking-widest uppercase">
              Global Ministries
            </div>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                currentPage === l.id
                  ? "text-[#0B1E3F] bg-slate-100"
                  : "text-slate-600 hover:text-[#0B1E3F] hover:bg-slate-50"
              }`}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("books")}
            className="ml-2 px-5 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#0B1E3F] to-[#1e3a8a] hover:shadow-lg hover:shadow-[#0B1E3F]/20 transition"
          >
            Download a Book
          </button>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700"
          aria-label="Toggle menu"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
          )}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white">
          <div className="px-5 py-3 space-y-1">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium ${
                  currentPage === l.id
                    ? "bg-slate-100 text-[#0B1E3F]"
                    : "text-slate-600"
                }`}
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => go("books")}
              className="w-full mt-2 px-4 py-3 rounded-lg text-sm font-semibold text-white bg-[#0B1E3F]"
            >
              Download a Book
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
