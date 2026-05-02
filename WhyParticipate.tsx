const logos = [
  "McKinsey & Co",
  "Deloitte Digital",
  "PwC Advisory",
  "KPMG Innovate",
  "Accenture AI",
  "IBM Consulting",
  "Gartner Research",
  "BCG Gamma",
];

export function TrustedBy() {
  return (
    <section className="py-10 border-y" style={{ backgroundColor: "#0D0D0D", borderColor: "rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs uppercase tracking-widest mb-8" style={{ color: "rgba(255,255,255,0.2)", fontWeight: 600 }}>
          Trusted by research partners & industry leaders
        </p>
        <div className="overflow-hidden relative">
          <div
            className="flex gap-12 items-center"
            style={{ animation: "marquee 22s linear infinite", width: "max-content" }}
          >
            {[...logos, ...logos].map((logo, i) => (
              <span
                key={i}
                className="whitespace-nowrap"
                style={{ fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.08em", color: "rgba(255,255,255,0.2)" }}
              >
                {logo}
              </span>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-16 pointer-events-none" style={{ background: "linear-gradient(to right, #0D0D0D, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-16 pointer-events-none" style={{ background: "linear-gradient(to left, #0D0D0D, transparent)" }} />
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
