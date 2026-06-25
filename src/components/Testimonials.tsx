import { motion } from "framer-motion";
import { Star, ShieldCheck } from "lucide-react";

interface Testimonial {
  stars: number;
  title: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  gradient: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      stars: 5,
      title: "Pure gold for experienced facilitators",
      quote: "Even after a decade of leading corporate training, this system blew me away. The de-escalation scripts and structural scaffolding are practical tools that I now implement every single day.",
      name: "Marcus T.",
      role: "Lead Agile Facilitator, Spotify",
      initials: "MT",
      gradient: "from-violet-500 to-indigo-500",
    },
    {
      stars: 5,
      title: "I save 5 hours per week in preparation",
      quote: "I used to spend hours scripting presentations and slide decks. The 4-Part blueprint allows me to map out high-impact workshops in 20 minutes. The confidence shift is absolute.",
      name: "Sarah C.",
      role: "Founder, Chen Consulting Group",
      initials: "SC",
      gradient: "from-rose-400 to-orange-400",
    },
    {
      stars: 5,
      title: "De-escalation scripts work immediately",
      quote: "A participant hijacked my meeting last week. I used the Redirect Script from Module 4 and defused the resistance in seconds without breaking my presentation flow or sounding defensive.",
      name: "David K.",
      role: "Corporate Training Director",
      initials: "DK",
      gradient: "from-emerald-400 to-teal-500",
    },
    {
      stars: 5,
      title: "My favorite tool for managing quiet rooms",
      quote: "The wall of silence used to trigger intense public speaking anxiety. The Silence Shifter prompts transformed that silence into a highly engaging active discussion tool.",
      name: "Dr. Elena R.",
      role: "Clinical Psychologist & Circle Lead",
      initials: "ER",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      stars: 5,
      title: "Reclaimed our Zoom meeting energy",
      quote: "Virtual sessions were a wall of dark screens and zero response. Applying the Virtual breakout rulebook from Module 5 boosted our team engagement scores by 80%.",
      name: "Claire M.",
      role: "VP of People, EduTech Global",
      initials: "CM",
      gradient: "from-amber-400 to-rose-400",
    },
    {
      stars: 5,
      title: "Best investment in facilitation training",
      quote: "No fluff, no abstract theories. Just practical, direct structures that get results. This course pays for itself in the first facilitation circle you run.",
      name: "Jonathan V.",
      role: "Director of HR, MedTech Inc.",
      initials: "JV",
      gradient: "from-cyan-400 to-blue-500",
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-slate-50 overflow-hidden border-b border-slate-200">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-sans font-semibold text-[13px] tracking-wide mb-4">
            <span>REAL USER EVIDENCE</span>
          </div>
          
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-slate-900 leading-tight mb-4">
            Transformations In the Center
          </h2>
          <p className="font-sans text-[16px] md:text-[18px] text-slate-500">
            Read evaluations from directors, psychologists, and facilitators who upgraded their structures.
          </p>
        </div>

        {/* Testimonials Grid (Desktop: Apple Review style) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -4, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.06)" }}
              className="flex flex-col p-7 rounded-2xl bg-white border border-slate-200/80 transition-all duration-350 text-left relative overflow-hidden"
            >
              {/* Stars & Verification */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-0.5">
                  {[...Array(test.stars)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-warning text-warning" />
                  ))}
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 tracking-wider uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-success" />
                  <span>Verified Practitioner</span>
                </div>
              </div>

              {/* Review Title */}
              <h3 className="font-display font-bold text-slate-900 text-base mb-2">
                "{test.title}"
              </h3>

              {/* Quote Body */}
              <blockquote className="font-sans text-[14px] text-slate-500 leading-relaxed mb-6 flex-grow">
                {test.quote}
              </blockquote>

              {/* User details */}
              <div className="flex items-center gap-3 border-t border-slate-100 pt-4 mt-auto">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${test.gradient} flex items-center justify-center text-white font-display font-bold text-xs tracking-wider shadow-sm`}>
                  {test.initials}
                </div>
                <div>
                  <h4 className="font-display font-semibold text-[13px] text-slate-800">
                    {test.name}
                  </h4>
                  <p className="font-sans text-[11px] text-slate-400">
                    {test.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile Swipe Container (Pure CSS Snap) */}
        <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-6 scrollbar-none pb-4 select-none">
          {testimonials.map((test, idx) => (
            <div
              key={idx}
              className="snap-start flex-shrink-0 w-[88%] p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex flex-col text-left"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-0.5">
                  {[...Array(test.stars)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4.5 h-4.5 fill-warning text-warning" />
                  ))}
                </div>
              </div>

              <h3 className="font-display font-bold text-slate-900 text-base mb-2">
                "{test.title}"
              </h3>

              <blockquote className="font-sans text-[13px] text-slate-500 leading-relaxed mb-5 flex-grow">
                {test.quote}
              </blockquote>

              <div className="flex items-center gap-3 border-t border-slate-100 pt-3 mt-auto">
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${test.gradient} flex items-center justify-center text-white font-display font-bold text-xs tracking-wider shadow-sm`}>
                  {test.initials}
                </div>
                <div>
                  <h4 className="font-display font-semibold text-xs text-slate-800">
                    {test.name}
                  </h4>
                  <p className="font-sans text-[10px] text-slate-400">
                    {test.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Swipe helper for mobile */}
        <div className="md:hidden mt-4 text-slate-450 font-sans text-xs flex items-center justify-center gap-1.5 animate-pulse">
          <span>Swipe to read reviews</span>
        </div>
      </div>
    </section>
  );
}
