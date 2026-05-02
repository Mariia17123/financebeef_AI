import { TrendingUp, Flame } from "lucide-react";

const data = [
  { service: "AI Chatbots & Support", demand: 87, hot: true },
  { service: "Predictive Analytics", demand: 83, hot: true },
  { service: "Process Automation (RPA)", demand: 79, hot: true },
  { service: "Document AI & OCR", demand: 72, hot: false },
  { service: "Sales Intelligence", demand: 68, hot: false },
  { service: "HR & Talent AI", demand: 61, hot: false },
  { service: "Financial Forecasting", demand: 58, hot: false },
  { service: "Marketing Automation", demand: 55, hot: false },
  { service: "Supply Chain AI", demand: 51, hot: false },
  { service: "Cybersecurity AI", demand: 48, hot: false },
];

export function TrendingServices() {
  const max = data[0].demand;

  return (
    <section id="trending" className="py-24 px-6" style={{ backgroundColor: "#0A0A0A" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4" style={{ color: "#E8B52A" }} />
              <span className="text-xs uppercase tracking-wider" style={{ fontWeight: 600, color: "#E8B52A" }}>
                Live Demand Index
              </span>
            </div>
            <h2 className="text-white" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
              Most Sought-After AI Services
            </h2>
            <p className="text-white/40 mt-2 max-w-lg" style={{ lineHeight: 1.7 }}>
              Based on submissions from 4,200+ business leaders across 60+ countries.
              Updated in real-time as new responses come in.
            </p>
          </div>
          <div
            className="flex items-center gap-2 px-4 py-2 border self-start md:self-auto"
            style={{ backgroundColor: "rgba(232,181,42,0.07)", borderColor: "rgba(232,181,42,0.2)" }}
          >
            <Flame className="w-4 h-4" style={{ color: "#E8B52A" }} />
            <span className="text-sm" style={{ fontWeight: 500, color: "#E8B52A" }}>
              +312 responses this week
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Custom Bar Chart */}
          <div
            className="lg:col-span-2 p-6 border"
            style={{ backgroundColor: "#111111", borderColor: "rgba(255,255,255,0.06)" }}
          >
            <div className="flex flex-col gap-4">
              {data.map((item, index) => (
                <div key={item.service} className="flex items-center gap-4">
                  <div className="w-40 shrink-0 text-right">
                    <span className="text-white/50 text-xs" style={{ lineHeight: 1.3 }}>
                      {item.service}
                    </span>
                  </div>
                  <div className="flex-1 flex items-center gap-3">
                    <div className="flex-1 rounded-full h-3 overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
                      <div
                        className="h-3 rounded-full transition-all duration-700"
                        style={{
                          width: `${(item.demand / max) * 100}%`,
                          background: index < 3
                            ? `linear-gradient(to right, #E8B52A, #F5C840)`
                            : `linear-gradient(to right, rgba(232,181,42,0.7), rgba(232,181,42,0.4))`,
                        }}
                      />
                    </div>
                    <span className="text-white/40 text-xs w-8 shrink-0">{item.demand}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top 3 cards */}
          <div className="flex flex-col gap-4">
            <p className="text-xs uppercase tracking-widest" style={{ fontWeight: 600, color: "rgba(255,255,255,0.3)" }}>
              🔥 Top Trending Right Now
            </p>
            {data.slice(0, 3).map((item, i) => (
              <div
                key={item.service}
                className="p-5 border transition-all hover:border-[#E8B52A]/30"
                style={{ backgroundColor: "#111111", borderColor: "rgba(255,255,255,0.06)" }}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div
                    className="w-8 h-8 flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "#E8B52A" }}
                  >
                    <span className="text-[#0A0A0A] text-sm" style={{ fontWeight: 800 }}>#{i + 1}</span>
                  </div>
                  <span
                    className="text-xs px-2 py-1 border"
                    style={{ color: "#E8B52A", borderColor: "rgba(232,181,42,0.25)", backgroundColor: "rgba(232,181,42,0.07)" }}
                  >
                    Hot
                  </span>
                </div>
                <p className="text-white text-sm mb-2" style={{ fontWeight: 600 }}>{item.service}</p>
                <div className="w-full rounded-full h-1" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
                  <div
                    className="h-1 rounded-full"
                    style={{ width: `${item.demand}%`, backgroundColor: "#E8B52A" }}
                  />
                </div>
                <p className="text-white/30 text-xs mt-1.5">{item.demand}% demand score</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
