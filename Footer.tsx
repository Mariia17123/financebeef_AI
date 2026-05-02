import { useState } from "react";
import {
  Bot,
  BarChart3,
  Cog,
  FileText,
  Megaphone,
  Users,
  DollarSign,
  Shield,
  Truck,
  PenTool,
  Calendar,
  Microscope,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const SERVICES = [
  { id: "chatbots", icon: Bot, label: "AI Chatbots & Customer Support", desc: "Automated customer service, live chat bots, virtual agents" },
  { id: "analytics", icon: BarChart3, label: "Predictive Analytics & BI", desc: "Data-driven forecasting, dashboards, business intelligence" },
  { id: "rpa", icon: Cog, label: "Intelligent Process Automation (RPA)", desc: "Workflow automation, repetitive task elimination" },
  { id: "document", icon: FileText, label: "Document AI & OCR", desc: "Invoice processing, contract analysis, data extraction" },
  { id: "marketing", icon: Megaphone, label: "Marketing Campaign Automation", desc: "Personalized email, ad targeting, campaign optimization" },
  { id: "hr", icon: Users, label: "HR & Talent Acquisition AI", desc: "Resume screening, onboarding automation, workforce analytics" },
  { id: "finance", icon: DollarSign, label: "Financial Forecasting & Fraud Detection", desc: "Cash flow prediction, anomaly detection, compliance" },
  { id: "cybersecurity", icon: Shield, label: "Cybersecurity AI", desc: "Threat detection, incident response, risk assessment" },
  { id: "supply", icon: Truck, label: "Supply Chain Optimization", desc: "Inventory management, demand forecasting, logistics AI" },
  { id: "content", icon: PenTool, label: "AI Content Generation", desc: "Automated copywriting, product descriptions, reports" },
  { id: "scheduling", icon: Calendar, label: "Scheduling & Productivity Tools", desc: "Meeting AI, calendar optimization, task management" },
  { id: "quality", icon: Microscope, label: "Quality Control & Defect Detection", desc: "Computer vision inspection, testing automation" },
];

const COMPANY_SIZES = [
  { id: "startup", label: "1–10 employees", desc: "Startup / Solo" },
  { id: "small", label: "11–50 employees", desc: "Small Business" },
  { id: "sme", label: "51–200 employees", desc: "SME" },
  { id: "midmarket", label: "201–1,000 employees", desc: "Mid-Market" },
  { id: "enterprise", label: "1,000+ employees", desc: "Enterprise" },
];

const INDUSTRIES = [
  "Technology & Software", "Finance & Banking", "Healthcare & Life Sciences",
  "Retail & E-Commerce", "Manufacturing", "Real Estate & PropTech",
  "Education & EdTech", "Legal & Compliance", "Logistics & Supply Chain",
  "Marketing & Advertising", "Energy & Utilities", "Other",
];

const URGENCY = [
  { id: "now", label: "Immediately (within 3 months)" },
  { id: "soon", label: "This year (within 12 months)" },
  { id: "planning", label: "Planning for 2026–2027" },
  { id: "exploring", label: "Just exploring options" },
];

type Step = 1 | 2 | 3 | 4;

export function SurveyForm() {
  const [step, setStep] = useState<Step>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [companySize, setCompanySize] = useState("");
  const [industry, setIndustry] = useState("");
  const [urgency, setUrgency] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const validateStep = (): boolean => {
    const errs: Record<string, string> = {};
    if (step === 1 && selectedServices.length === 0) {
      errs.services = "Please select at least one AI service.";
    }
    if (step === 2) {
      if (!companySize) errs.size = "Please select your company size.";
      if (!industry) errs.industry = "Please select your industry.";
      if (!urgency) errs.urgency = "Please select a timeline.";
    }
    if (step === 3) {
      if (!name.trim()) errs.name = "Name is required.";
      if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errs.email = "Valid email is required.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step < 4) setStep((s) => (s + 1) as Step);
  };

  const back = () => {
    if (step > 1) setStep((s) => (s - 1) as Step);
  };

  const submit = () => {
    if (!validateStep()) return;
    setSubmitted(true);
  };

  const progress = ((step - 1) / 3) * 100;

  if (submitted) {
    return (
      <section id="survey" className="py-24 px-6" style={{ backgroundColor: "#0A0A0A" }}>
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <div
              className="w-20 h-20 flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: "#E8B52A" }}
            >
              <CheckCircle2 className="w-10 h-10 text-[#0A0A0A]" />
            </div>
            <h2 className="text-white mb-4" style={{ fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
              Thank you, {name || "there"}! 🎉
            </h2>
            <p className="text-white/50 mb-8" style={{ lineHeight: 1.7 }}>
              Your response has been recorded. You'll receive the full{" "}
              <strong className="text-white">2026 AI Automation Demand Report</strong> as soon as it's published,
              straight to your inbox.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { label: "Services selected", value: selectedServices.length },
                { label: "Industry", value: industry || "Not selected" },
                { label: "Company size", value: COMPANY_SIZES.find(s => s.id === companySize)?.desc || "Not selected" },
              ].map((item, i) => (
                <div key={i} className="border p-4" style={{ backgroundColor: "#111111", borderColor: "rgba(255,255,255,0.06)" }}>
                  <p className="text-white/35 text-xs mb-1">{item.label}</p>
                  <p className="text-white text-sm" style={{ fontWeight: 600 }}>{item.value}</p>
                </div>
              ))}
            </div>
            <a
              href="#trending"
              className="inline-flex items-center gap-2 px-6 py-3 text-[#0A0A0A] hover:opacity-90 transition-opacity"
              style={{ fontWeight: 700, backgroundColor: "#E8B52A" }}
            >
              <Sparkles className="w-4 h-4" />
              View Live Results
            </a>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="survey" className="py-24 px-6" style={{ backgroundColor: "#0A0A0A" }}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 border mb-4"
            style={{ borderColor: "rgba(232,181,42,0.3)", backgroundColor: "rgba(232,181,42,0.07)" }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: "#E8B52A" }} />
            <span className="text-sm" style={{ fontWeight: 500, color: "#E8B52A" }}>
              2-Minute Survey · Free Industry Report Included
            </span>
          </div>
          <h2 className="text-white mb-3" style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
            Tell Us What Your Business Needs
          </h2>
          <p className="text-white/40 max-w-xl mx-auto" style={{ lineHeight: 1.7 }}>
            Help shape the future of AI automation. Your insights contribute to the most comprehensive
            business AI demand study of 2026.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-10">
          <div className="flex justify-between items-center mb-3">
            {["AI Services", "Your Business", "Contact", "Review"].map((label, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <div
                  className="w-6 h-6 flex items-center justify-center text-xs transition-all"
                  style={{
                    fontWeight: 700,
                    backgroundColor: step > i + 1 ? "#E8B52A" : step === i + 1 ? "#E8B52A" : "rgba(255,255,255,0.08)",
                    color: step >= i + 1 ? "#0A0A0A" : "rgba(255,255,255,0.3)",
                  }}
                >
                  {step > i + 1 ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span
                  className="hidden sm:block text-xs transition-colors"
                  style={{
                    fontWeight: step === i + 1 ? 600 : 400,
                    color: step === i + 1 ? "#fff" : "rgba(255,255,255,0.3)",
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="w-full rounded-full h-1" style={{ backgroundColor: "rgba(255,255,255,0.05)" }}>
            <motion.div
              className="h-1 rounded-full"
              style={{ backgroundColor: "#E8B52A" }}
              initial={false}
              animate={{ width: `${Math.max(progress, 5)}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {/* Card */}
        <div
          className="border p-8 md:p-10"
          style={{ backgroundColor: "#111111", borderColor: "rgba(255,255,255,0.07)" }}
        >
          <AnimatePresence mode="wait">
            {/* Step 1: Services */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-white mb-2" style={{ fontSize: "1.15rem", fontWeight: 700 }}>
                  Which AI automation services are most important to you?
                </h3>
                <p className="text-white/35 text-sm mb-6">Select all that apply. Choose as many as you'd like.</p>

                {errors.services && (
                  <p className="text-red-400 text-sm mb-4">{errors.services}</p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICES.map(({ id, icon: Icon, label, desc }) => {
                    const selected = selectedServices.includes(id);
                    return (
                      <button
                        key={id}
                        onClick={() => toggleService(id)}
                        className="flex items-start gap-3 p-4 border text-left transition-all"
                        style={{
                          borderColor: selected ? "rgba(232,181,42,0.4)" : "rgba(255,255,255,0.07)",
                          backgroundColor: selected ? "rgba(232,181,42,0.07)" : "rgba(255,255,255,0.02)",
                        }}
                        onMouseEnter={(e) => {
                          if (!selected) {
                            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.15)";
                            (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(255,255,255,0.04)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!selected) {
                            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.07)";
                            (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(255,255,255,0.02)";
                          }
                        }}
                      >
                        <div
                          className="w-9 h-9 flex items-center justify-center shrink-0 transition-all"
                          style={{
                            backgroundColor: selected ? "#E8B52A" : "rgba(255,255,255,0.05)",
                          }}
                        >
                          <Icon className="w-4 h-4" style={{ color: selected ? "#0A0A0A" : "rgba(255,255,255,0.35)" }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm transition-colors" style={{ fontWeight: 600, color: selected ? "#fff" : "rgba(255,255,255,0.65)" }}>
                            {label}
                          </p>
                          <p className="text-white/25 text-xs mt-0.5 leading-relaxed">{desc}</p>
                        </div>
                        {selected && (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#E8B52A" }} />
                        )}
                      </button>
                    );
                  })}
                </div>

                <p className="text-white/25 text-xs mt-4">
                  {selectedServices.length} service{selectedServices.length !== 1 ? "s" : ""} selected
                </p>
              </motion.div>
            )}

            {/* Step 2: Business Info */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-white mb-6" style={{ fontSize: "1.15rem", fontWeight: 700 }}>
                  Tell us about your business
                </h3>

                {/* Company Size */}
                <div className="mb-6">
                  <label className="text-white/60 text-sm mb-3 block" style={{ fontWeight: 500 }}>
                    Company size *
                  </label>
                  {errors.size && <p className="text-red-400 text-xs mb-2">{errors.size}</p>}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {COMPANY_SIZES.map(({ id, label, desc }) => (
                      <button
                        key={id}
                        onClick={() => setCompanySize(id)}
                        className="p-4 border text-left transition-all"
                        style={{
                          borderColor: companySize === id ? "rgba(232,181,42,0.4)" : "rgba(255,255,255,0.07)",
                          backgroundColor: companySize === id ? "rgba(232,181,42,0.07)" : "transparent",
                        }}
                      >
                        <p className="text-sm" style={{ fontWeight: 600, color: companySize === id ? "#fff" : "rgba(255,255,255,0.55)" }}>
                          {desc}
                        </p>
                        <p className="text-white/25 text-xs mt-0.5">{label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Industry */}
                <div className="mb-6">
                  <label className="text-white/60 text-sm mb-3 block" style={{ fontWeight: 500 }}>
                    Industry *
                  </label>
                  {errors.industry && <p className="text-red-400 text-xs mb-2">{errors.industry}</p>}
                  <div className="flex flex-wrap gap-2">
                    {INDUSTRIES.map((ind) => (
                      <button
                        key={ind}
                        onClick={() => setIndustry(ind)}
                        className="px-4 py-2 border text-sm transition-all"
                        style={{
                          borderColor: industry === ind ? "rgba(232,181,42,0.4)" : "rgba(255,255,255,0.07)",
                          backgroundColor: industry === ind ? "rgba(232,181,42,0.07)" : "transparent",
                          color: industry === ind ? "#fff" : "rgba(255,255,255,0.45)",
                          fontWeight: industry === ind ? 600 : 400,
                        }}
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Urgency */}
                <div>
                  <label className="text-white/60 text-sm mb-3 block" style={{ fontWeight: 500 }}>
                    When are you looking to implement AI automation? *
                  </label>
                  {errors.urgency && <p className="text-red-400 text-xs mb-2">{errors.urgency}</p>}
                  <div className="flex flex-col gap-2">
                    {URGENCY.map(({ id, label }) => (
                      <button
                        key={id}
                        onClick={() => setUrgency(id)}
                        className="flex items-center gap-3 px-4 py-3 border text-left transition-all"
                        style={{
                          borderColor: urgency === id ? "rgba(232,181,42,0.4)" : "rgba(255,255,255,0.07)",
                          backgroundColor: urgency === id ? "rgba(232,181,42,0.07)" : "transparent",
                        }}
                      >
                        <div
                          className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all"
                          style={{
                            borderColor: urgency === id ? "#E8B52A" : "rgba(255,255,255,0.2)",
                            backgroundColor: urgency === id ? "#E8B52A" : "transparent",
                          }}
                        >
                          {urgency === id && <div className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A]" />}
                        </div>
                        <span className="text-sm" style={{ fontWeight: urgency === id ? 600 : 400, color: urgency === id ? "#fff" : "rgba(255,255,255,0.55)" }}>
                          {label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Contact */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-white mb-2" style={{ fontSize: "1.15rem", fontWeight: 700 }}>
                  Where should we send your free report?
                </h3>
                <p className="text-white/35 text-sm mb-8">
                  No spam, ever. Your data is used solely for research purposes.
                </p>

                <div className="flex flex-col gap-5">
                  <div>
                    <label className="text-white/55 text-sm mb-2 block" style={{ fontWeight: 500 }}>
                      Full name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Smith"
                      className="w-full border px-4 py-3 text-white placeholder:text-white/20 focus:outline-none transition-colors"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.03)",
                        borderColor: "rgba(255,255,255,0.1)",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,181,42,0.4)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-white/55 text-sm mb-2 block" style={{ fontWeight: 500 }}>
                      Work email *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@company.com"
                      className="w-full border px-4 py-3 text-white placeholder:text-white/20 focus:outline-none transition-colors"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.03)",
                        borderColor: "rgba(255,255,255,0.1)",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,181,42,0.4)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="text-white/55 text-sm mb-2 block" style={{ fontWeight: 500 }}>
                      Company name <span className="text-white/25">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Corp"
                      className="w-full border px-4 py-3 text-white placeholder:text-white/20 focus:outline-none transition-colors"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.03)",
                        borderColor: "rgba(255,255,255,0.1)",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(232,181,42,0.4)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                    />
                  </div>
                </div>

                <div
                  className="mt-6 flex items-start gap-3 p-4 border"
                  style={{ backgroundColor: "rgba(232,181,42,0.04)", borderColor: "rgba(232,181,42,0.15)" }}
                >
                  <Shield className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#E8B52A" }} />
                  <p className="text-white/35 text-xs" style={{ lineHeight: 1.6 }}>
                    We respect your privacy. Your information will never be sold or shared with third parties.
                    By submitting, you agree to receive the industry report and occasional relevant updates.
                  </p>
                </div>
              </motion.div>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-white mb-6" style={{ fontSize: "1.15rem", fontWeight: 700 }}>
                  Review your submission
                </h3>

                <div className="flex flex-col gap-4">
                  <div className="p-5 border" style={{ backgroundColor: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.07)" }}>
                    <p className="text-xs uppercase tracking-wider mb-3" style={{ fontWeight: 600, color: "rgba(255,255,255,0.3)" }}>
                      Selected AI Services ({selectedServices.length})
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.filter((s) => selectedServices.includes(s.id)).map((s) => (
                        <span
                          key={s.id}
                          className="px-3 py-1 border text-xs"
                          style={{ fontWeight: 500, color: "#E8B52A", borderColor: "rgba(232,181,42,0.25)", backgroundColor: "rgba(232,181,42,0.07)" }}
                        >
                          {s.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      {
                        label: "Company Size",
                        value: COMPANY_SIZES.find((s) => s.id === companySize)?.desc || "Not selected",
                      },
                      { label: "Industry", value: industry || "Not selected" },
                      {
                        label: "Timeline",
                        value: URGENCY.find((u) => u.id === urgency)?.label.split("(")[0].trim() || "Not selected",
                      },
                    ].map((item, i) => (
                      <div key={i} className="p-4 border" style={{ backgroundColor: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.07)" }}>
                        <p className="text-white/25 text-xs mb-1">{item.label}</p>
                        <p className="text-white text-sm" style={{ fontWeight: 600 }}>{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="p-5 border" style={{ backgroundColor: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.07)" }}>
                    <p className="text-xs uppercase tracking-wider mb-3" style={{ fontWeight: 600, color: "rgba(255,255,255,0.3)" }}>
                      Contact Info
                    </p>
                    <p className="text-white text-sm" style={{ fontWeight: 600 }}>{name}</p>
                    <p className="text-white/45 text-sm">{email}</p>
                    {company && <p className="text-white/45 text-sm">{company}</p>}
                  </div>
                </div>

                <div
                  className="mt-6 p-4 border flex items-center gap-3"
                  style={{ backgroundColor: "rgba(232,181,42,0.05)", borderColor: "rgba(232,181,42,0.2)" }}
                >
                  <Sparkles className="w-5 h-5 shrink-0" style={{ color: "#E8B52A" }} />
                  <p className="text-white/60 text-sm">
                    You'll receive the <strong className="text-white">2026 AI Automation Demand Report</strong> (a $299 value) completely free.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
            <button
              onClick={back}
              className={`flex items-center gap-2 px-5 py-2.5 border text-sm transition-all ${
                step === 1 ? "invisible" : ""
              }`}
              style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)" }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            {step < 4 ? (
              <button
                onClick={next}
                className="flex items-center gap-2 px-7 py-3 text-[#0A0A0A] hover:opacity-90 transition-all hover:scale-105 text-sm"
                style={{ fontWeight: 700, backgroundColor: "#E8B52A" }}
              >
                Continue
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={submit}
                className="flex items-center gap-2 px-7 py-3 text-[#0A0A0A] hover:opacity-90 transition-all hover:scale-105 text-sm"
                style={{ fontWeight: 700, backgroundColor: "#E8B52A" }}
              >
                Submit Survey
                <Sparkles className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}