import { motion } from "framer-motion";
import { Video, Award, HardHat, FileCode, Clock, Users } from "lucide-react";

export default function WhatYouGet() {
  const features = [
    {
      title: "Video Training",
      meta: "40+ Video Lessons",
      description: "Step-by-step masterclasses breaking down group facilitation psychology, room setups, and timing control.",
      icon: <Video className="w-5 h-5 text-primary" />,
    },
    {
      title: "Ready-to-Use Tools",
      meta: "30+ Exercises",
      description: "Ready templates, fill-in-the-blank agendas, and checklists to design your workshops in minutes.",
      icon: <Award className="w-5 h-5 text-primary" />,
    },
    {
      title: "Real-World Skills",
      meta: "Interactive Drills",
      description: "Scripts and techniques to manage difficult participants, quiet groups, side conversations, and conflicts.",
      icon: <HardHat className="w-5 h-5 text-primary" />,
    },
    {
      title: "Case Studies",
      meta: "8 Scenarios",
      description: "Deconstruct real facilitator workshop recordings to see exactly how concepts are applied live.",
      icon: <FileCode className="w-5 h-5 text-primary" />,
    },
    {
      title: "Lifetime Access",
      meta: "Forever Value",
      description: "Enroll once and receive all future course updates, new templates, and worksheets completely free.",
      icon: <Clock className="w-5 h-5 text-primary" />,
    },
    {
      title: "Community Support",
      meta: "Peer Networks",
      description: "Connect with coaches, therapists, and facilitators around the globe to share ideas and gather feedback.",
      icon: <Users className="w-5 h-5 text-primary" />,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="features" className="py-20 md:py-28 bg-white border-b border-slate-100">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-tint text-primary border border-primary/10 font-sans font-semibold text-[13px] tracking-wide mb-4"
          >
            <span>WHAT YOU GET</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-3xl md:text-[40px] text-slate-900 leading-tight mb-6"
          >
            Everything You Need to Master the Room
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-sans text-[16px] md:text-[18px] text-slate-500 leading-relaxed"
          >
            This course is built to get you out of your head and into action. No fluff, no endless theory—just practical structures that convert.
          </motion.p>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{
                y: -6,
                borderColor: "rgba(226, 232, 240, 1)",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -4px rgba(0, 0, 0, 0.05)",
              }}
              className="flex flex-row md:flex-col items-start gap-5 p-6 md:p-8 rounded-2xl bg-white border border-slate-200/60 shadow-sm transition-all duration-300 group"
            >
              {/* Icon Container (elastic bounce on parent hover) */}
              <div className="w-12 h-12 rounded-xl bg-primary-tint flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]">
                {feat.icon}
              </div>

              {/* Content Wrapper */}
              <div className="text-left flex flex-col items-start">
                {/* Meta count */}
                <span className="font-sans font-semibold text-[11px] md:text-xs tracking-wider text-primary uppercase mb-1">
                  {feat.meta}
                </span>
                
                {/* Title */}
                <h3 className="font-display font-semibold text-lg md:text-xl text-slate-800 mb-2 leading-snug">
                  {feat.title}
                </h3>
                
                {/* Description */}
                <p className="font-sans text-[14px] text-slate-500 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
