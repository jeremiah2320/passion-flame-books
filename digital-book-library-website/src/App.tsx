import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LeadModal } from "./components/LeadModal";
import { Home } from "./pages/Home";
import { Books } from "./pages/Books";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Admin } from "./pages/Admin";
import { Privacy, Terms } from "./pages/Legal";
import type { Book } from "./data/books";
import { isUnlocked } from "./lib/storage";
import { downloadBookPdf } from "./lib/pdf";

export default function App() {
  const [page, setPage] = useState<string>("home");
  const [pendingBook, setPendingBook] = useState<Book | null>(null);

  // Hash-based routing so deep links work
  useEffect(() => {
    const readHash = () => {
      const h = window.location.hash.replace("#/", "").replace("#", "");
      if (h) setPage(h);
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  const navigate = (p: string) => {
    window.location.hash = `#/${p}`;
    setPage(p);
  };

  const handleDownload = (book: Book) => {
    // If the user already unlocked this book, skip the form and download directly
    if (isUnlocked(book.id)) {
      downloadBookPdf(book);
      return;
    }
    setPendingBook(book);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans antialiased">
      <Navbar currentPage={page} onNavigate={navigate} />
      <main className="flex-1">
        {page === "home" && <Home onNavigate={navigate} onDownload={handleDownload} />}
        {page === "books" && <Books onDownload={handleDownload} />}
        {page === "about" && <About onNavigate={navigate} />}
        {page === "contact" && <Contact />}
        {page === "admin" && <Admin />}
        {page === "privacy" && <Privacy />}
        {page === "terms" && <Terms />}
        {!["home", "books", "about", "contact", "admin", "privacy", "terms"].includes(page) && (
          <div className="max-w-3xl mx-auto px-5 sm:px-8 py-24 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h1 className="font-serif text-4xl font-bold text-[#0B1E3F] mb-3">Page not found</h1>
            <p className="text-slate-600 mb-6">The page you're looking for doesn't exist.</p>
            <button
              onClick={() => navigate("home")}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-[#0B1E3F] hover:bg-[#0f2a5c] transition"
            >
              Go home
            </button>
          </div>
        )}
      </main>
      <Footer onNavigate={navigate} />
      <LeadModal book={pendingBook} onClose={() => setPendingBook(null)} />

      {/* Floating WhatsApp button */}
      <a
        href="https://wa.me/2348157869684"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-30 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 hover:scale-105 shadow-xl shadow-green-500/30 flex items-center justify-center text-white transition"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.5 3.5A11.8 11.8 0 0012 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0012 24c6.6 0 12-5.4 12-12 0-3.2-1.3-6.2-3.5-8.5zM12 22c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A10 10 0 1122 12c0 5.5-4.5 10-10 10zm5.5-7.5c-.3-.2-1.8-.9-2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7 0-1.8-.9-3-1.6-4.2-3.7-.3-.5.3-.5.9-1.7.1-.2 0-.4 0-.5 0-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.5.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z"/>
        </svg>
      </a>
    </div>
  );
}
