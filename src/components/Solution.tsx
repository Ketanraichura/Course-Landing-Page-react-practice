import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Solution() {
  return (
    <section id="solution" className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative gradient blur in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-5xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl md:rounded-[40px] px-8 py-14 md:py-20 bg-gradient-to-br from-primary to-primary-dark text-white text-center shadow-xl overflow-hidden"
        >
          {/* Subtle grid patterns */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-6">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white mb-2">
              <Sparkles className="w-5 h-5 fill-white/20" />
            </div>

            {/* Main Quote Block */}
            <blockquote className="font-display font-medium text-2xl sm:text-[32px] md:text-[38px] leading-snug md:leading-relaxed text-rose-55 px-2 md:px-6">
              "Most facilitators don't struggle because they lack <span className="font-bold text-white uppercase italic">passion</span>. <br className="hidden md:inline" />
              They struggle because they lack {" "}
              <span className="inline-block mt-2 md:mt-0 px-4 py-1.5 rounded-xl bg-white text-primary font-display font-extrabold text-[24px] sm:text-[28px] md:text-[34px] tracking-wide shadow-md">
                STRUCTURE.
              </span>
              "
            </blockquote>

            {/* Underline decorative bar */}
            <div className="w-16 h-1 bg-white/25 rounded-full mt-4" />
            
            <p className="font-sans text-white/80 text-[14px] md:text-[15px] max-w-md mt-2 font-medium tracking-wide">
              Great group leading is not a talent—it is a repeatable system. Once you build the scaffolding, the confidence follows.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
