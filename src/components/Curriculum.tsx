import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, PlayCircle, BookOpen, Clock } from "lucide-react";

interface ModuleData {
  num: string;
  title: string;
  duration: string;
  lessonsCount: number;
  description: string;
  lessons: string[];
}

export default function Curriculum() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const modules: ModuleData[] = [
    {
      num: "01",
      title: "Room Psychology & Foundations",
      duration: "1.5 hours",
      lessonsCount: 4,
      description: "Establish your facilitation persona and learn how to read room dynamics instantly, even in hostile environments.",
      lessons: [
        "Facilitation vs. Teaching: The Mindset Shift",
        "The Trust Arc: How to Enroll Your Audience in the First 5 Minutes",
        "Reading Non-Verbal Cues & Body Language Signals",
        "Setting Airtight Group Norms That Prevent Resistance",
      ],
    },
    {
      num: "02",
      title: "Structural Scaffolding & Agenda Design",
      duration: "2 hours",
      lessonsCount: 6,
      description: "Design structured, high-energy sessions using our B-School templates. Never run out of time or let discussions derail.",
      lessons: [
        "The 4-Part Session Structure Blueprint",
        "Designing Icebreakers That Work (No Cringey Games)",
        "Timing Hacks: How to Allocate Buffer without Alerting the Room",
        "The Exit Plan: Closing with Commitments & Action Steps",
        "Customizing Templates for 1-Hour vs. Multi-Day Workshops",
        "Creating High-Engagement Facilitation Slides & Handouts",
      ],
    },
    {
      num: "03",
      title: "Managing Energy & Quiet Rooms",
      duration: "1.8 hours",
      lessonsCount: 5,
      description: "Learn how to get introverts speaking, break the ice, and shift energy when a room becomes flat.",
      lessons: [
        "Breaking the Silence: 3 Safe Prompts for Silent Rooms",
        "The Interactive Prompt Library (30+ Exercises)",
        "Kinesthetic Shifters: Simple Physical Triggers for Energy",
        "Structured Dialogue: Small Group Work Flows That Work",
        "Maintaining Momentum During Long Presentations",
      ],
    },
    {
      num: "04",
      title: "Conflict, Resistance & Live Intervention",
      duration: "2.2 hours",
      lessonsCount: 6,
      description: "Defuse difficult behaviors, side-chatter, and skepticism without sounding defensive or losing authority.",
      lessons: [
        "De-escalation Scripts: Real Word-for-Word Templates",
        "Managing the Room Hijacker: Reclaiming the Spotlight",
        "Diffusing Skeptics & Cynical Participants",
        "The Respect Framework: Setting Healthy Boundaries",
        "How to Handle Mistakes Live without Breaking Flow",
        "Facilitating Emotional Conversations with Safety",
      ],
    },
    {
      num: "05",
      title: "Virtual Facilitation & Zoom Mastery",
      duration: "1.5 hours",
      lessonsCount: 5,
      description: "Translate in-person authority to digital spaces. Keep online audiences highly focused and active.",
      lessons: [
        "Virtual Engagement Tools: Chat, Polls, and Whiteboards",
        "The Breakout Room Playbook: Instructions, Timing, Roles",
        "Hybrid Coordination: Balancing In-Person and Zoom",
        "Camera Dynamics: Eye Contact and Presence Online",
        "Dealing with Technical Glitches without Panic",
      ],
    },
    {
      num: "06",
      title: "Business Scalability & Scaling Facilitation",
      duration: "1.2 hours",
      lessonsCount: 4,
      description: "Learn how to package, sell, and deliver premium facilitation packages to schools, corporates, and communities.",
      lessons: [
        "Packaging Facilitation: How to Charge for Outcomes",
        "Corporate vs. Community Intake Playbooks",
        "Post-Session Reporting: Retain Clients with ROI Data",
        "Scaling Your Business: Training Other Facilitators",
      ],
    },
  ];

  return (
    <section id="curriculum" className="py-20 md:py-28 bg-slate-50 border-b border-slate-200">
      <div className="w-full max-w-4xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-tint text-primary border border-primary/10 font-sans font-semibold text-[13px] tracking-wide mb-4">
            <span>CURRICULUM FLOW</span>
          </div>
          
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-slate-900 leading-tight mb-4">
            Inside the Facilitation System
          </h2>
          <p className="font-sans text-[16px] text-slate-500">
            A comprehensive, modular structure mapping your growth from foundations to professional scaling. Click each module to explore.
          </p>
        </div>

        {/* Accordion Group */}
        <div className="flex flex-col gap-4">
          {modules.map((mod, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={mod.num}
                className={`rounded-2xl border transition-all duration-300 bg-white ${
                  isOpen
                    ? "border-primary/20 shadow-md ring-1 ring-primary/5"
                    : "border-slate-200 shadow-sm hover:border-slate-300"
                }`}
              >
                {/* Trigger Row */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none select-none cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    {/* Module Num Indicator */}
                    <span
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-display font-bold text-sm transition-colors duration-200 ${
                        isOpen ? "bg-primary text-white" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                      }`}
                    >
                      {mod.num}
                    </span>
                    
                    {/* Title */}
                    <h3
                      className={`font-display font-semibold text-base sm:text-lg transition-colors duration-200 ${
                        isOpen ? "text-primary" : "text-slate-800"
                      }`}
                    >
                      {mod.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
                      <BookOpen className="w-3.5 h-3.5" />
                      {mod.lessonsCount} lessons
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-primary" : "group-hover:text-slate-600"
                      }`}
                    />
                  </div>
                </button>

                {/* Content Panel (Animated Height) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden border-t border-slate-100 bg-slate-50/30"
                    >
                      <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                        {/* Left: Summary */}
                        <div className="md:col-span-5 text-left">
                          <h4 className="font-sans font-semibold text-[11px] tracking-wider text-slate-400 uppercase mb-2">
                            Module Focus
                          </h4>
                          <p className="font-sans text-[14px] text-slate-600 leading-relaxed mb-4">
                            {mod.description}
                          </p>
                          <div className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-slate-100 px-2.5 py-1.5 rounded-md">
                            <Clock className="w-3.5 h-3.5" />
                            <span>Estimated study: {mod.duration}</span>
                          </div>
                        </div>

                        {/* Right: Lessons List */}
                        <div className="md:col-span-7 text-left">
                          <h4 className="font-sans font-semibold text-[11px] tracking-wider text-slate-400 uppercase mb-3">
                            Video Lessons ({mod.lessonsCount})
                          </h4>
                          <ul className="flex flex-col gap-2.5">
                            {mod.lessons.map((lesson, lIdx) => (
                              <li key={lIdx} className="flex items-start gap-2.5 text-[14px] text-slate-600">
                                <PlayCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                                <span>{lesson}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
