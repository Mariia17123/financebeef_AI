import { FileBarChart2, Globe2, Lightbulb, Award } from "lucide-react";

const BENEFITS = [
  {
    icon: FileBarChart2,
    title: "Free Industry Report",
    desc: "Receive the full 2026 AI Automation Demand Report, valued at $299, completely free for participating.",
  },
  {
    icon: Globe2,
    title: "Global Benchmarking",
    desc: "See how your business compares to competitors in your industry and region in adopting AI automation.",
  },
  {
    icon: Lightbulb,
    title: "Shape the Market",
    desc: "Your input directly influences which AI services vendors will prioritize developing in 2026–2027.",
  },
  {
    icon: Award,
    title: "Early Access",
    desc: "Survey participants get priority access to beta AI tools and exclusive early-bird pricing from top vendors.",
  },
];

const TESTIMONIALS = [
  {
    quote: "This survey helped us realize we were behind on predictive analytics. We acted on it and tripled our forecast accuracy.",
    name: "Sarah K.",
    role: "COO, FinTech Startup",
    avatar: "SK",
  },
  {
    quote: "The benchmarking data from AutomateIQ was more useful than any consulting report we'd purchased. Highly recommend.",
    name: "Marcus D.",
    role: "VP Operations, Retail Chain",
    avatar: "MD",
  },
  {
    quote: "We identified three automation gaps we didn't know existed. ROI was visible within 6 months of implementation.",
    name: "Priya N.",
    role: "Head of Digital, Healthcare Group",
    avatar: "PN",
  },
];

export function WhyParticipate() {
  return (
    <section id="who-we-serve" className="py-24 px-6" style={{ backgroundColor: "#0D0D0D" }}>
      <div className="max-w-7xl mx-auto">
        {/* Why Participate */}
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-widest mb-3" style={{ fontWeight: 600, color: "#E8B52A" }}>
            Why participate?
          </p>
          <h2 className="text-white mb-4" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
            What You Get in Return
          </h2>
          <p className="text-white/40 max-w-xl mx-auto" style={{ lineHeight: 1.7 }}>
            This isn't just a survey. It's a free intelligence briefing for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
          {BENEFITS.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={i}
              className="p-6 border hover:border-[#E8B52A]/25 transition-all group"
              style={{ backgroundColor: "#111111", borderColor: "rgba(255,255,255,0.06)" }}
            >
              <div
                className="w-10 h-10 flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                style={{ backgroundColor: "#E8B52A" }}
              >
                <Icon className="w-5 h-5 text-[#0A0A0A]" />
              </div>
              <h3 className="text-white mb-2" style={{ fontSize: "0.95rem", fontWeight: 700 }}>
                {title}
              </h3>
              <p className="text-white/40 text-sm" style={{ lineHeight: 1.7 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-widest" style={{ fontWeight: 600, color: "rgba(255,255,255,0.25)" }}>
            What past participants say
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map(({ quote, name, role, avatar }, i) => (
            <div
              key={i}
              className="p-6 border flex flex-col gap-4"
              style={{ backgroundColor: "#111111", borderColor: "rgba(255,255,255,0.06)" }}
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-sm" style={{ color: "#E8B52A" }}>★</span>
                ))}
              </div>
              <p className="text-white/60 text-sm italic" style={{ lineHeight: 1.75 }}>
                "{quote}"
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <div
                  className="w-9 h-9 flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "#E8B52A" }}
                >
                  <span className="text-[#0A0A0A] text-xs" style={{ fontWeight: 800 }}>{avatar}</span>
                </div>
                <div>
                  <p className="text-white text-sm" style={{ fontWeight: 600 }}>{name}</p>
                  <p className="text-white/35 text-xs">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}