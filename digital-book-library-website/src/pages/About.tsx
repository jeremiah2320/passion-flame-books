import { useState } from "react";

export const AUTHOR_PHOTO_URL = "https://i.imgur.com/SYpQkDT.jpeg";

interface Props {
  onNavigate: (page: string) => void;
}

export function About({ onNavigate }: Props) {
  const [photoErrored, setPhotoErrored] = useState(false);

  return (
    <div>
      <section className="bg-gradient-to-br from-[#0B1E3F] to-[#1e3a8a] text-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-24 text-center">
          {/* Author portrait */}
          <div className="mx-auto mb-7 w-40 h-40 sm:w-48 sm:h-48 rounded-full p-1 bg-gradient-to-br from-[#D4A437] via-[#E6B84A] to-[#D4A437] shadow-2xl shadow-black/30">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#0B1E3F] flex items-center justify-center">
              {photoErrored ? (
                <span className="font-serif font-bold text-5xl text-[#D4A437]">TO</span>
              ) : (
                <img
                  src={AUTHOR_PHOTO_URL}
                  alt="Apostle Tobiloba Olagbiyi"
                  onError={() => setPhotoErrored(true)}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              )}
            </div>
          </div>
          <div className="text-xs uppercase tracking-widest text-[#D4A437] font-semibold mb-3">
            About the Author
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-5 leading-tight">
            Apostle Tobiloba Olagbiyi
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Founder of Passionflame Global Ministries — an apostle, teacher, and author
            igniting hearts with truth, purpose, and the fire of God.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="prose prose-lg max-w-none text-slate-700 leading-relaxed space-y-5">
          <p>
            <span className="font-semibold text-[#0B1E3F]">Apostle Tobiloba Olagbiyi</span> is the
            founder and visionary behind <span className="font-semibold text-[#0B1E3F]">Passionflame Global
            Ministries</span>. For over six years, he has been writing, teaching, and
            mentoring believers and leaders across nations—stirring hearts to burn
            afresh for God and His purposes.
          </p>
          <p>
            His writings center around four pillars: <span className="font-semibold text-[#0B1E3F]">Intimacy with God, unwavering Faith, divine Purpose, and Kingdom Leadership</span>—drawing
            on timeless biblical principles and translating them into practical
            frameworks for modern life. Through Passionflame Global Ministries,
            his books have reached many countries in the world.
          </p>
          <p>
            Every book in this library is offered freely because Apostle Tobiloba
            believes that the right book at the right time can change the
            direction of a life. Whether you're a student, a leader, a
            ministry worker, or simply someone hungry for growth—there's
            something here for you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-12">
          {[
            { i: "🎯", t: "Mission", d: "To equip readers with wisdom that transforms lives, families, and communities." },
            { i: "📖", t: "Vision", d: "A world where every person has access to life-changing content, regardless of background or budget." },
            { i: "💛", t: "Values", d: "Integrity, generosity, excellence, and a deep commitment to timeless truth." },
          ].map((c) => (
            <div key={c.t} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="text-3xl mb-3">{c.i}</div>
              <h3 className="font-serif font-bold text-lg text-[#0B1E3F] mb-2">{c.t}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 p-8 rounded-2xl bg-[#0B1E3F] text-white text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-3">
            Want to stay connected?
          </h2>
          <p className="text-slate-300 mb-6 max-w-xl mx-auto">
            Download any book and join our growing community of readers. You'll
            be the first to know when new titles are released.
          </p>
          <button
            onClick={() => onNavigate("books")}
            className="px-7 py-3.5 rounded-xl font-semibold text-[#0B1E3F] bg-[#D4A437] hover:bg-[#E6B84A] transition"
          >
            Browse the Library →
          </button>
        </div>
      </section>
    </div>
  );
}
