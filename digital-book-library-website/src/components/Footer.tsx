import { Logo } from "./Logo";

interface Props {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: Props) {
  const go = (p: string) => {
    onNavigate(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <footer className="bg-[#0B1E3F] text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <Logo size={44} inTile variant="dark" />
            <div className="font-serif font-bold text-white text-lg">
              Passion<span className="text-[#D4A437]">flame</span>
            </div>
          </div>
          <p className="text-sm leading-relaxed max-w-md text-slate-400 mb-2">
            <span className="text-white font-semibold">Passionflame Global Ministries</span> —
            igniting hearts with truth through the written word. A digital library
            by Apostle Tobiloba Olagbiyi, centered on <span className="text-white">Intimacy, Faith, Purpose, and Leadership</span>.
          </p>
          <p className="text-sm leading-relaxed max-w-md text-slate-500">
            Free to download—share your details to stay connected and receive
            more life-changing resources.
          </p>
          <div className="flex gap-3 mt-5">
            {[
              {
                name: "facebook",
                url: "https://web.facebook.com/oluwatobi.loba.733",
                label: "Facebook",
              },
              {
                name: "instagram",
                url: "https://www.instagram.com/tobilobaolagbiyi/",
                label: "Instagram",
              },
              {
                name: "youtube",
                url: "https://www.youtube.com/channel/UCPWfZAdiRsTuF0Lx8t477ug",
                label: "YouTube",
              },
            ].map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow us on ${s.label}`}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#D4A437] hover:text-[#0B1E3F] flex items-center justify-center transition"
              >
                <SocialIcon name={s.name} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Explore
          </h4>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => go("home")} className="hover:text-[#D4A437]">Home</button></li>
            <li><button onClick={() => go("books")} className="hover:text-[#D4A437]">Book Library</button></li>
            <li><button onClick={() => go("about")} className="hover:text-[#D4A437]">About the Author</button></li>
            <li><button onClick={() => go("contact")} className="hover:text-[#D4A437]">Contact</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Legal
          </h4>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => go("privacy")} className="hover:text-[#D4A437]">Privacy Policy</button></li>
            <li><button onClick={() => go("terms")} className="hover:text-[#D4A437]">Terms & Conditions</button></li>
            <li><button onClick={() => go("admin")} className="hover:text-[#D4A437] text-slate-500">Admin</button></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} Passionflame Global Ministries. All rights reserved.</div>
          <div>Built with ♥ for readers and leaders.</div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    facebook: "M13 22v-8h3l1-4h-4V7.5c0-1 .5-2 2-2h2V2h-3c-3 0-5 1.8-5 5v3H6v4h3v8h4z",
    twitter: "M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1-1.5-1.6-4-1.7-5.6-.2-1 1-1.5 2.4-1.2 3.8C8.9 8.7 5.7 7.2 3.5 4.5c-1 1.8-.5 4 1.1 5.2-.6 0-1.3-.2-1.8-.5 0 1.9 1.3 3.5 3.2 3.9-.6.2-1.2.2-1.8.1.5 1.6 2 2.7 3.7 2.8-1.4 1.1-3.2 1.7-5 1.7-.3 0-.7 0-1-.1C3.8 19 6 19.7 8.3 19.7c6.6 0 10.2-5.5 10.2-10.2v-.5c.7-.5 1.3-1.1 1.8-1.8z",
    instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.2-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1M12 0C8.7 0 8.3 0 7.1.1 5.8.1 5 .3 4.2.6c-.8.3-1.5.7-2.2 1.4C1.3 2.7.9 3.4.6 4.2.3 5 .1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.1.6 2.9.3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.6.5 2.9.6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.1-.3 2.9-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.6.6-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.3-2.1-.6-2.9-.3-.8-.7-1.5-1.4-2.2C21.3 1.3 20.6.9 19.8.6 19 .3 18.2.1 16.9.1 15.7 0 15.3 0 12 0zm0 5.8c-3.4 0-6.2 2.8-6.2 6.2s2.8 6.2 6.2 6.2 6.2-2.8 6.2-6.2S15.4 5.8 12 5.8zm0 10.2c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm6.4-11.8c-.8 0-1.4.6-1.4 1.4s.6 1.4 1.4 1.4 1.4-.6 1.4-1.4-.6-1.4-1.4-1.4z",
    youtube: "M23 7.2s-.2-1.6-.9-2.3c-.9-.9-1.8-.9-2.3-1C16.5 3.6 12 3.6 12 3.6s-4.5 0-7.8.3c-.5.1-1.4.1-2.3 1C1.2 5.6 1 7.2 1 7.2S.8 9 .8 10.9v1.8C.8 14.6 1 16.4 1 16.4s.2 1.6.9 2.3c.9.9 2.1.9 2.6 1 1.9.2 8.5.3 8.5.3s4.5 0 7.8-.3c.5-.1 1.4-.1 2.3-1 .7-.7.9-2.3.9-2.3s.2-1.8.2-3.7v-1.8C23.2 9 23 7.2 23 7.2zM9.7 14.4V8l6.3 3.2-6.3 3.2z",
  };
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d={paths[name]} />
    </svg>
  );
}
