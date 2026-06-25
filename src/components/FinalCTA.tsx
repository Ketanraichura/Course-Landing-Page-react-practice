import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Heart, Sparkles } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-primary-tint relative overflow-hidden text-center">
      {/* Decorative floating blur spheres */}
      <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-48 h-48 bg-orange-400/5 rounded-full blur-[60px] pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto px-6 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-8"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary-tint flex items-center justify-center text-primary border border-primary/10 shadow-sm">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>

          {/* Headline */}
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-tight max-w-2xl">
            Stop Winging It. <br />
            <span className="bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
              Start Leading With Authority.
            </span>
          </h2>

          <p className="font-sans text-[16px] md:text-lg text-slate-600 max-w-xl leading-relaxed">
            Join over 500 facilitators, coaches, and managers who have built repeatable agenda templates, interactive exercises, and room-control confidence.
          </p>

          {/* Action CTA Button */}
          <div className="w-full sm:w-auto">
            <motion.a
              href="#pricing"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white px-10 py-5 rounded-2xl font-sans font-extrabold text-lg shadow-xl hover:shadow-2xl transition-all duration-200 group"
            >
              <span>Get Full Access Now</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>

          {/* Horizontal trust badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-4 font-sans text-[13px] md:text-[14px] font-semibold text-slate-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-success flex-shrink-0" />
              <span>30-Day Refund Guarantee</span>
            </div>
            <span className="hidden sm:inline text-slate-350">|</span>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-success flex-shrink-0" />
              <span>Lifetime Course Updates</span>
            </div>
            <span className="hidden sm:inline text-slate-350">|</span>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-success flex-shrink-0" />
              <span>No Hidden Fees</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
