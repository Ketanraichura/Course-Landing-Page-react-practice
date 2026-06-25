import { motion } from "framer-motion";
import { Play, Sparkles, CheckCircle, ShieldCheck, Heart } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section className="relative min-h-screen pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden flex items-center bg-slate-900">
      {/* Background gradients and visual texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.08)_0%,rgba(10,9,16,0)_50%)] pointer-events-none" />
      <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-violet-900/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Ambient background particles/grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Column: Aspirational Headline & Action */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Category tag */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-rose-300 font-sans font-semibold text-[13px] tracking-wide mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>THE ART OF GROUP LEADERSHIP</span>
            </motion.div>

            {/* Cinematic Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-display font-extrabold text-[42px] sm:text-[60px] lg:text-[68px] text-white leading-[1.05] tracking-tight mb-6"
            >
              Stop Winging It. <br />
              <span className="bg-gradient-to-r from-violet-400 via-primary to-rose-300 bg-clip-text text-transparent">
                Start Leading With Confidence.
              </span>
            </motion.h1>

            {/* Cinematic Subheading */}
            <motion.p
              variants={itemVariants}
              className="font-sans text-[18px] md:text-[21px] text-slate-350 leading-relaxed max-w-xl mb-8"
            >
              Master the group facilitation system that helps coaches, therapists, educators, 
              and facilitators lead powerful groups—even when things go unpredictable. 
              <span className="text-white font-semibold"> 40+ video lessons</span> + ready-to-use tools.
            </motion.p>

            {/* Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8"
            >
              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-primary-dark text-white px-8 py-4.5 rounded-xl font-sans font-bold text-base shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group"
              >
                <span>Apply For Access Now</span>
                <Play className="w-4 h-4 fill-white group-hover:scale-115 transition-transform" />
              </a>

              <a
                href="#showcase"
                className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700/80 text-white border border-slate-700/60 px-8 py-4.5 rounded-xl font-sans font-bold text-base shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>Watch The Trailer</span>
              </a>
            </motion.div>

            {/* Trust Guarantee display */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 font-sans font-semibold text-[13px] text-slate-400"
            >
              <div className="flex items-center gap-1.5 text-success">
                <ShieldCheck className="w-4 h-4" />
                <span>30-Day Money-Back Guarantee</span>
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-slate-700" />
              <div className="flex items-center gap-1.5 text-rose-300">
                <Heart className="w-4 h-4" />
                <span>100% Risk-Free Application</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: High-end beveled video frame + Floating elements */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Beveled video loop container */}
            <div className="relative w-full max-w-[460px] aspect-[4/5] lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border border-slate-700/60 bg-slate-900 group">
              
              {/* Autoplay silent video loop */}
              <video
                src="/hero_video.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover scale-[1.02] group-hover:scale-[1.05] transition-transform duration-700 ease-out"
              />

              {/* Cinematic Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/30 pointer-events-none" />

              {/* Custom play status indicator bottom left */}
              <div className="absolute bottom-5 left-5 bg-slate-900/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 border border-slate-800 text-[11px] font-semibold text-slate-300 tracking-wider uppercase select-none">
                <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                <span>LIVE PREVIEW LOOP</span>
              </div>
            </div>

            {/* Floating Glass Card 1: Facilitator Stat */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -left-6 md:-left-8 bg-slate-900/80 backdrop-blur-md border border-slate-850 p-4 rounded-2xl shadow-xl flex items-center gap-3 pointer-events-none max-w-[190px]"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <Sparkles className="w-5 h-5 text-violet-300 animate-pulse" />
              </div>
              <div className="text-left">
                <p className="font-display font-bold text-white text-base">Real Control</p>
                <p className="font-sans text-[11px] text-slate-400">Not stage acting</p>
              </div>
            </motion.div>

            {/* Floating Glass Card 2: Guarantee */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-8 -right-4 md:-right-6 bg-slate-900/80 backdrop-blur-md border border-slate-850 p-4 rounded-2xl shadow-xl flex items-center gap-3 pointer-events-none"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-950/40 flex items-center justify-center text-emerald-400">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-display font-bold text-white text-base">B-School Proven</p>
                <p className="font-sans text-[11px] text-slate-400">80k+ students system</p>
              </div>
            </motion.div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
