import { ArrowRight, TrendingUp, Building2, Users } from "lucide-react";
import { motion } from "motion/react";

const HERO_IMAGE = "https://images.unsplash.com/photo-1762968274962-20c12e6e8ecd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHRlY2hub2xvZ3klMjBidXNpbmVzcyUyMGNvcnBvcmF0ZSUyMGRpZ2l0YWx8ZW58MXx8fHwxNzc3NjEwMDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const stats = [
  { icon: TrendingUp, value: "78%", label: "of companies plan AI adoption by 2026" },
  { icon: Building2, value: "4,200+", label: "enterprises already surveyed" },
  { icon: Users, value: "92%", label: "report measurable ROI within 12 months" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0A0A]">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="AI Technology"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/70 via-[#0A0A0A]/85 to-[#0A0A0A]" />
      </div>

      {/* Subtle gold glow orbs */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(232,181,42,0.06) 0%, transparent 70%)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, rgba(232,181,42,0.04) 0%, transparent 70%)" }} />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border mb-6" style={{ borderColor: "rgba(232,181,42,0.3)", backgroundColor: "rgba(232,181,42,0.07)" }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: "#E8B52A" }} />
            <span className="text-sm" style={{ fontWeight: 500, color: "#E8B52A" }}>
              Global AI Automation Research 2026
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-white mb-6 max-w-4xl mx-auto"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4.2rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em" }}
          >
            What AI Automation{" "}
            <span style={{ color: "#E8B52A" }}>
              Do Businesses
            </span>{" "}
            Need Most?
          </h1>

          {/* Subheading */}
          <p
            className="text-white/50 max-w-2xl mx-auto mb-10"
            style={{ fontSize: "1.125rem", lineHeight: 1.7 }}
          >
            Help us map the most in-demand AI automation services for SMEs and enterprises.
            Your 2-minute input shapes the future of intelligent business solutions,
            and you'll get the full industry report for free.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#survey"
              className="group flex items-center gap-2 px-8 py-4 text-[#0A0A0A] hover:opacity-90 transition-all hover:scale-105"
              style={{ fontWeight: 700, fontSize: "1rem", backgroundColor: "#E8B52A" }}
            >
              Take the Free Survey
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#trending"
              className="flex items-center gap-2 px-8 py-4 border text-white/70 hover:text-white hover:border-white/30 transition-colors"
              style={{ fontWeight: 500, fontSize: "1rem", borderColor: "rgba(255,255,255,0.15)" }}
            >
              See Live Results
            </a>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
            {stats.map(({ icon: Icon, value, label }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex flex-col items-center gap-2 p-5 border backdrop-blur-sm"
                style={{ backgroundColor: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)" }}
              >
                <Icon className="w-5 h-5" style={{ color: "#E8B52A" }} />
                <span className="text-white" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
                  {value}
                </span>
                <span className="text-white/40 text-sm text-center" style={{ lineHeight: 1.4 }}>
                  {label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}