import { motion } from "framer-motion";
import { Quote, Sparkles, Award } from "lucide-react";

export default function Founder() {
  const stats = [
    { value: "15+", label: "Years Lead Facilitating" },
    { value: "10,000+", label: "Hours in the Room Center" },
    { value: "Fortune 50", label: "Executive Teams Trained" },
  ];

  return (
    <section id="founder" className="py-20 md:py-28 bg-slate-900 border-b border-slate-950 relative overflow-hidden text-white">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Founder Portrait (Masterclass Style) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Ambient gold glow behind portrait */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent rounded-3xl blur-xl pointer-events-none" />

            <div className="relative w-full max-w-[380px] aspect-[3/4] lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border border-slate-700/60 bg-slate-950">
              <img
                src="/founder_profile.jpg"
                alt="Founder & Instructor Gillian Drake"
                className="w-full h-full object-cover grayscale brightness-95 contrast-105 hover:grayscale-0 hover:brightness-100 transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none" />
              
              {/* Floating Instructor Tag */}
              <div className="absolute bottom-5 left-5 right-5 bg-slate-900/80 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-white text-[15px]">Gillian Drake</p>
                  <p className="font-sans text-[11px] text-slate-400">Founder & Head Instructor</p>
                </div>
                <Award className="w-5 h-5 text-rose-300" />
              </div>
            </div>
          </motion.div>

          {/* Right: Authority Copy & Storytelling */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-rose-300 border border-slate-700 font-sans font-semibold text-[13px] tracking-wide mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE LEAD INSTRUCTOR</span>
            </div>

            {/* Title */}
            <h2 className="font-display font-extrabold text-3xl md:text-[44px] text-white leading-tight mb-6">
              "Most group leaders are trained to speak. We train you to listen."
            </h2>

            {/* Narrative Story */}
            <div className="font-sans text-slate-350 leading-relaxed space-y-4 text-[15px] sm:text-base max-w-2xl mb-8">
              <p>
                Gillian Drake has spent 15 years facilitating groups where traditional leadership fails. Her systems are built on one key insight: the most powerful person in the room is not the one who talks the most, but the one who creates structure for others to coordinate cleanly.
              </p>
              <p>
                From facilitating conflict de-escalation for local community boards to structuring innovation circles for Fortune 50 tech executives, Gillian refined a system that eliminates stage-acting performance anxiety and replaces it with concrete room-management scaffolding.
              </p>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-slate-800 mb-8" />

            {/* Stats list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mb-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col items-start border-l-2 border-primary/40 pl-4">
                  <span className="font-display font-black text-2xl md:text-3xl text-white tracking-tight">
                    {stat.value}
                  </span>
                  <span className="font-sans text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Quote block */}
            <div className="flex gap-4 p-5 rounded-2xl bg-slate-850 border border-slate-800 max-w-xl">
              <Quote className="w-8 h-8 text-primary flex-shrink-0 rotate-180" />
              <p className="font-sans text-[13px] sm:text-[14px] text-slate-400 italic leading-relaxed">
                "Great facilitation is not a performative talent—it is a structure. Once you establish the container boundaries, the room leads itself."
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
