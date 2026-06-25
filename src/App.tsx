import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SocialProof from "./components/SocialProof";
import Problems from "./components/Problems";
import Solution from "./components/Solution";
import Founder from "./components/Founder";
import WhatYouGet from "./components/WhatYouGet";
import Curriculum from "./components/Curriculum";
import Showcase from "./components/Showcase";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Pricing from "./components/Pricing";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 font-sans text-slate-700">
      {/* 1. Sticky Navbar */}
      <Navbar />

      {/* Main Single Page Content */}
      <main>
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Social Proof Section */}
        <SocialProof />

        {/* 4. Problem Section */}
        <Problems />

        {/* 5. Solution Reframer Section */}
        <Solution />

        {/* 6. Founder Authority Section */}
        <Founder />

        {/* 7. What You Get Section */}
        <WhatYouGet />

        {/* 8. Curriculum Section */}
        <Curriculum />

        {/* 9. Video Showcase Section */}
        <Showcase />

        {/* 10. Testimonials Section */}
        <Testimonials />

        {/* 11. FAQ Section */}
        <FAQ />

        {/* 12. Admission / Pricing Section */}
        <Pricing />

        {/* 13. Final CTA Section */}
        <FinalCTA />
      </main>

      {/* 14. Footer Section */}
      <Footer />
    </div>
  );
}
