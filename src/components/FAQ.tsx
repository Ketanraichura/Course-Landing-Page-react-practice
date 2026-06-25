import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, Plus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Is this course friendly for absolute beginners?",
      answer: "Yes, absolutely. We do not assume you have any prior facilitation experience. The curriculum starts with the core psychology of group work and building simple scaffolding, giving you a safe and structured entry point to lead your very first group.",
    },
    {
      question: "I have years of experience. Is this too basic for me?",
      answer: "No. Many of our students are experienced coaches and trainers who want to polish their skills. We move quickly past public speaking basics and drill into advanced group dynamics, intervention scripts, virtual breakouts, and scaling facilitation businesses.",
    },
    {
      question: "What if I am terrified of public speaking or have high anxiety?",
      answer: "Facilitation is actually the secret cure for public speaking anxiety. Unlike traditional presentations where all eyes are on you to perform, facilitation structures shift the activity to the room. We show you how to set up processes where the group does the work, taking the spotlight and pressure off you.",
    },
    {
      question: "Who exactly is this facilitation system designed for?",
      answer: "Our system is designed for coaches, consultants, therapists, corporate team leaders, educators, community builders, and anyone who needs to design or guide group meetings, circles, workshops, or training sessions.",
    },
    {
      question: "Does this cover online facilitation on Zoom or Microsoft Teams?",
      answer: "Yes. Module 5 is dedicated entirely to virtual environments. We show you how to manage breakout rooms, maintain engagement without awkward silences, keep participant cameras active, and use digital whiteboard tools smoothly.",
    },
    {
      question: "How is the course delivered, and when do I get access?",
      answer: "The course is 100% digital and self-paced. You get immediate access to all 40+ video lessons, templates, checklists, and scripts the moment you complete checkout. You can study on your computer, tablet, or phone at any time.",
    },
    {
      question: "Is this a monthly subscription or a one-time fee?",
      answer: "It is a one-time enrollment fee. There are no recurring subscription charges, hidden fees, or maintenance payments. Once you purchase, you own the material—including all future course updates—for life.",
    },
    {
      question: "What if the facilitation system doesn't work for me?",
      answer: "We offer a 30-Day Money-Back Guarantee. If you enroll, review the lessons, try the worksheets, and feel the system doesn't help you lead groups with more structure and confidence, simply send us an email. We will refund 100% of your investment—no questions asked.",
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-50 border-b border-slate-200">
      <div className="w-full max-w-3xl mx-auto px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-tint text-primary border border-primary/10 font-sans font-semibold text-[13px] tracking-wide mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>OBJECTIONS RESOLVED</span>
          </div>
          
          <h2 className="font-display font-bold text-3xl md:text-[40px] text-slate-900 leading-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-[16px] text-slate-500">
            Got questions? We have compiled the answers to the most common inquiries below.
          </p>
        </div>

        {/* FAQ Accordion Stack */}
        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border transition-all duration-300 bg-white ${
                  isOpen
                    ? "border-primary/20 shadow-sm"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                {/* Question Trigger */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left focus:outline-none select-none cursor-pointer group"
                >
                  <span className="font-display font-semibold text-[15px] sm:text-base md:text-lg text-slate-800 group-hover:text-primary transition-colors pr-4">
                    {faq.question}
                  </span>
                  
                  {/* Plus Icon rotates to X when active */}
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center bg-slate-50 text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-600 transition-all duration-300 ${
                    isOpen ? "rotate-45 text-primary bg-primary-tint!" : ""
                  }`}>
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                {/* Answer panel (height animation) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden border-t border-slate-100/50 bg-slate-50/10"
                    >
                      <div className="p-4 sm:p-5 pt-0 text-left">
                        <p className="font-sans text-[14px] sm:text-[15px] text-slate-500 leading-relaxed">
                          {faq.answer}
                        </p>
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
