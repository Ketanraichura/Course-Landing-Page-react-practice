import { Check, ShieldAlert } from "lucide-react";

interface ProgramOption {
  name: string;
  badge?: string;
  ctaText: string;
  ctaHref: string;
  description: string;
  highlights: string[];
  featured: boolean;
}

export default function Pricing() {
  const options: ProgramOption[] = [
    {
      name: "Self-Study Framework",
      ctaText: "Join The Waitlist",
      ctaHref: "#waitlist",
      description: "Get immediate access to the full recorded system and templates to study at your own pace.",
      highlights: [
        "40+ Complete video lessons (Modules 1-6)",
        "agenda blueprints & templates",
        "The Silence Shifter scripts library",
        "Lifetime access to study updates",
        "Self-evaluation drills checklists",
      ],
      featured: false,
    },
    {
      name: "Live Accelerator Cohort",
      badge: "Apply For September 2026 Cohort",
      ctaText: "Apply For Admission",
      ctaHref: "#apply",
      description: "Our flagship interactive cohort. Master group leading through direct practice and feedback.",
      highlights: [
        "Everything in Self-Study Framework",
        "6 Weeks of live interactive drills",
        "Live hot-seat coaching with Gillian",
        "Peer facilitation evaluation circles",
        "Advanced Zoom Breakout room exercises",
        "Professional Certificate of Leadership",
      ],
      featured: true,
    },
    {
      name: "Corporate & Enterprise",
      ctaText: "Book Discovery Call",
      ctaHref: "mailto:enterprise@ignitetheroom.com?subject=Corporate%2520Facilitation%2520Training",
      description: "Customized group facilitation training designed for organizational teams and executive divisions.",
      highlights: [
        "Custom workshop agenda structures",
        "Private group cohorts for your staff",
        "Real de-escalation drills tailored to your field",
        "1-on-1 executive facilitation consulting",
        "Ongoing team performance evaluations",
      ],
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 md:py-28 bg-slate-900 border-b border-slate-950 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-rose-300 border border-slate-700 font-sans font-semibold text-[13px] tracking-wide mb-4">
            <span>PROGRAM ADMISSION</span>
          </div>
          
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-white leading-tight mb-4">
            How to Join Ignite the Room
          </h2>
          <p className="font-sans text-[16px] text-slate-400">
            We limit enrollment to ensure direct coaching feedback and high peer standards. Choose your path below.
          </p>
        </div>

        {/* Admission Options Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {options.map((opt) => (
            <div
              key={opt.name}
              className={`flex flex-col relative rounded-3xl p-8 transition-all duration-300 ${
                opt.featured
                  ? "bg-white border-2 border-primary shadow-2xl scale-100 lg:scale-[1.03] z-10 text-slate-900 animate-subtle-glow"
                  : "bg-slate-800/80 border border-slate-700 shadow-lg text-white"
              }`}
            >
              {/* Highlight Badge */}
              {opt.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white font-sans font-extrabold text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md whitespace-nowrap">
                  {opt.badge}
                </span>
              )}

              {/* Title */}
              <div className="text-left mb-6">
                <h3 className={`font-display font-bold text-xl uppercase tracking-wider ${
                  opt.featured ? "text-primary" : "text-rose-300"
                }`}>
                  {opt.name}
                </h3>
                <p className={`font-sans text-[14px] mt-2 leading-relaxed ${
                  opt.featured ? "text-slate-500" : "text-slate-400"
                }`}>
                  {opt.description}
                </p>
              </div>

              {/* Divider */}
              <div className={`w-full h-px mb-8 ${
                opt.featured ? "bg-slate-100" : "bg-slate-700/60"
              }`} />

              {/* Highlights list */}
              <ul className="flex flex-col gap-4 text-left flex-grow mb-8">
                {opt.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-3 text-[14px]">
                    <span className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-success" />
                    </span>
                    <span className={opt.featured ? "text-slate-600" : "text-slate-350"}>
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Action Button */}
              <a
                href={opt.ctaHref}
                className={`w-full py-4 px-6 rounded-xl font-sans font-bold text-[15px] text-center shadow-md hover:shadow-lg active:scale-98 transition-all duration-200 cursor-pointer ${
                  opt.featured
                    ? "bg-primary hover:bg-primary-hover text-white"
                    : "bg-slate-700 hover:bg-slate-650 text-white"
                }`}
              >
                {opt.ctaText}
              </a>
            </div>
          ))}
        </div>

        {/* Dynamic Admission Banner */}
        <div className="mt-16 text-center max-w-3xl mx-auto p-5 rounded-2xl bg-slate-800/40 border border-slate-800/80 flex flex-col sm:flex-row items-center justify-center gap-4 text-slate-400 font-sans text-xs">
          <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 flex-shrink-0">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <p className="text-left leading-relaxed">
            <span className="text-white font-semibold">Admission Standard Note:</span> Live cohorts are limited to 35 applicants to protect peer facilitation feedback environments. Applications are audited within 48 hours of submission.
          </p>
        </div>

      </div>
    </section>
  );
}
