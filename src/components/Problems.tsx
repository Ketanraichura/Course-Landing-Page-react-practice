import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";

export default function Problems() {
  const problems = [
    {
      num: "01",
      title: "You Over-Prepare But Still Feel Unprepared",
      description:
        "You spend hours scripting presentations and crafting perfect slides, yet the moment you stand in front of the group, a wave of performance anxiety makes you feel like you are just winging it.",
    },
    {
      num: "02",
      title: "Silence, Conflict & Resistance Throw You Off",
      description:
        "When group dynamics shift—whether it is an awkward wall of silence, a hostile participant questioning your authority, or side-chatter—you lose your flow and struggle to regain control.",
    },
    {
      num: "03",
      title: "You're Performing Confidence, Not Feeling It",
      description:
        "You have read the books and know the theories, but inside, you feel like an impostor. You are acting confident while constantly worrying that someone will realize you are stressed.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="problems" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-primary border border-rose-100 font-sans font-semibold text-[13px] tracking-wide mb-4"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>THE CHALLENGE</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl md:text-[40px] text-slate-900 leading-tight mb-6"
          >
            Why Leading Groups Feels So Exhausting
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="font-sans text-[16px] md:text-[18px] text-slate-500 leading-relaxed"
          >
            Facilitation is not just public speaking—it is managing unpredictable human energy in real-time. Without a system, you are vulnerable to fatigue, anxiety, and self-doubt.
          </motion.p>
        </div>

        {/* 3-Column Problem Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6"
        >
          {problems.map((prob) => (
            <motion.div
              key={prob.num}
              variants={cardVariants}
              whileHover={{
                y: -6,
                borderColor: "rgba(225, 29, 72, 0.2)",
                boxShadow: "0 20px 25px -5px rgba(15, 23, 42, 0.05), 0 8px 10px -6px rgba(15, 23, 42, 0.05)",
              }}
              className="relative p-8 rounded-2xl bg-slate-50 border border-slate-100/80 transition-all duration-300 flex flex-col items-start text-left group overflow-hidden"
            >
              {/* Backdrop Big Number */}
              <span className="font-display font-black text-7xl md:text-8xl text-primary/5 absolute right-6 top-4 select-none group-hover:scale-105 group-hover:text-primary/10 transition-all duration-300">
                {prob.num}
              </span>

              {/* Index indicator */}
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary-tint text-primary font-display font-bold text-sm mb-6">
                {prob.num}
              </span>

              {/* Title */}
              <h3 className="font-display font-semibold text-xl text-slate-800 leading-snug mb-4 group-hover:text-slate-900 transition-colors">
                {prob.title}
              </h3>

              {/* Body */}
              <p className="font-sans text-[15px] text-slate-500 leading-relaxed mt-auto">
                {prob.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
