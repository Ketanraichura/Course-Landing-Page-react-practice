import { ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const courseLinks = [
    { name: "Core Curriculum", href: "#curriculum" },
    { name: "Course Features", href: "#features" },
    { name: "Student Reviews", href: "#testimonials" },
    { name: "Access Pricing", href: "#pricing" },
  ];

  const resourceLinks = [
    { name: "Facilitator Agendas", href: "#features" },
    { name: "Zoom Templates", href: "#curriculum" },
    { name: "De-escalation Scripts", href: "#curriculum" },
    { name: "Free Guides", href: "#" },
  ];

  const complianceLinks = [
    { name: "Terms of Use", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Guarantee Details", href: "#faq" },
    { name: "Contact Support", href: "mailto:support@ignitetheroom.com" },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12 text-left">
          
          {/* Brand Left Column */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <a
              href="#"
              className="font-display font-bold text-xl text-white tracking-tight flex items-center gap-2"
            >
              <span className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white text-sm font-extrabold">
                I
              </span>
              <span>
                IGNITE<span className="text-primary font-normal">THE</span>ROOM
              </span>
            </a>
            <p className="font-sans text-[13px] md:text-[14px] leading-relaxed text-slate-400 max-w-sm mt-2">
              Master the group facilitation system that helps coaches, therapists, educators, and facilitators lead powerful groups—even when things go unpredictable.
            </p>
            <p className="font-sans text-[12px] text-slate-500 mt-2">
              Inspired by B-School conversion systems. Trusted by 500+ leaders.
            </p>
          </div>

          {/* Directory Columns */}
          <div className="md:col-span-2 flex flex-col items-start">
            <h4 className="font-sans font-semibold text-[13px] uppercase tracking-wider text-white mb-4">
              The Course
            </h4>
            <ul className="flex flex-col gap-2.5">
              {courseLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="font-sans text-[13px] hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col items-start">
            <h4 className="font-sans font-semibold text-[13px] uppercase tracking-wider text-white mb-4">
              Resources
            </h4>
            <ul className="flex flex-col gap-2.5">
              {resourceLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="font-sans text-[13px] hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col items-start">
            <h4 className="font-sans font-semibold text-[13px] uppercase tracking-wider text-white mb-4">
              Compliance & Help
            </h4>
            <ul className="flex flex-col gap-2.5">
              {complianceLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="font-sans text-[13px] hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider bar */}
        <div className="w-full h-px bg-slate-900 mb-8" />

        {/* Footer Bottom Block */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[12px] text-slate-500 text-left">
            © {new Date().getFullYear()} Ignite The Room. All rights reserved. B-School conversion framework copy conceptually designed for client validation demo.
          </p>
          
          {/* Scroll to top button */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 font-sans text-xs font-semibold select-none cursor-pointer transition-all"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
