import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Anchor, Trees, Eye, Zap, Cpu, Scale, Home } from "lucide-react";

interface CounterProps {
  from: number;
  to: number;
  suffix?: string;
}

function Counter({ from, to, suffix = "" }: CounterProps) {
  const [count, setCount] = useState(from);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 2000; // 2 seconds

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      setCount(Math.floor(easeProgress * (to - from) + from));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isInView, from, to]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function SocialProof() {
  const logos = [
    { name: "Pick a Pier", icon: <Anchor className="w-5 h-5 text-current" /> },
    { name: "The Farm", icon: <Trees className="w-5 h-5 text-current" /> },
    { name: "Foresight", icon: <Eye className="w-5 h-5 text-current" /> },
    { name: "Powtoon", icon: <Zap className="w-5 h-5 text-current" /> },
    { name: "ORT Sci-Tech", icon: <Cpu className="w-5 h-5 text-current" /> },
    { name: "Balance Assoc.", icon: <Scale className="w-5 h-5 text-current" /> },
    { name: "Villa Balance", icon: <Home className="w-5 h-5 text-current" /> },
  ];

  return (
    <section className="bg-slate-900 py-16 md:py-24 border-y border-slate-800 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        {/* Counter Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <span className="font-display font-bold text-5xl md:text-6xl text-rose-300 tracking-tight mb-2">
              <Counter from={0} to={500} suffix="+" />
            </span>
            <span className="font-sans font-semibold text-[13px] tracking-widest text-slate-400 uppercase">
              Facilitators Trained
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <span className="font-display font-bold text-5xl md:text-6xl text-rose-300 tracking-tight mb-2">
              <Counter from={0} to={7} />
            </span>
            <span className="font-sans font-semibold text-[13px] tracking-widest text-slate-400 uppercase">
              Countries Reached
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <span className="font-display font-bold text-5xl md:text-6xl text-rose-300 tracking-tight mb-2">
              <Counter from={0} to={6} />
            </span>
            <span className="font-sans font-semibold text-[13px] tracking-widest text-slate-400 uppercase">
              Industries Served
            </span>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-slate-800 mb-12" />

        {/* Trust Label */}
        <p className="font-sans text-xs font-semibold tracking-widest text-slate-500 uppercase text-center mb-10">
          TRUSTED BY FACILITATORS WORLDWIDE
        </p>

        {/* Logo Grid - Marquee style for mobile/desktop infinite loop */}
        <div className="relative w-full overflow-hidden mask-gradient">
          {/* Custom CSS gradient masks for smooth fade edges */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />

          {/* Scrolling Container */}
          <div className="flex w-[200%] md:w-[150%] animate-infinite-scroll gap-12 md:gap-20 items-center py-2">
            {/* Render logos list twice to support seamless marquee loop */}
            {[...logos, ...logos, ...logos].map((logo, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors duration-300 cursor-default opacity-40 hover:opacity-100 flex-shrink-0"
              >
                {logo.icon}
                <span className="font-display font-bold text-base md:text-lg tracking-tight select-none">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
