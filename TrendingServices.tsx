import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-white" style={{ fontWeight: 800, fontSize: "1.2rem", letterSpacing: "-0.02em" }}>
            Automate<span style={{ color: "#E8B52A" }}>IQ</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Services", href: "#ai-integration" },
            { label: "Who We Serve", href: "#who-we-serve" },
            { label: "Results", href: "#trending" },
            { label: "About", href: "#about" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white/50 hover:text-white transition-colors text-sm"
              style={{ fontWeight: 500 }}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#survey"
            className="px-5 py-2 rounded-sm text-[#0A0A0A] text-sm transition-all hover:opacity-90"
            style={{ fontWeight: 700, backgroundColor: "#E8B52A" }}
          >
            Take the Survey
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0A0A0A] border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {[
            { label: "Services", href: "#ai-integration" },
            { label: "Who We Serve", href: "#who-we-serve" },
            { label: "Results", href: "#trending" },
            { label: "About", href: "#about" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white/50 hover:text-white transition-colors text-sm"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#survey"
            className="px-5 py-2.5 text-[#0A0A0A] text-sm text-center rounded-sm"
            style={{ fontWeight: 700, backgroundColor: "#E8B52A" }}
            onClick={() => setOpen(false)}
          >
            Take the Survey
          </a>
        </div>
      )}
    </nav>
  );
}