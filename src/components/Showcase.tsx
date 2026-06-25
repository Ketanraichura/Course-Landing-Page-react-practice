import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Sparkles, Volume2, VolumeX } from "lucide-react";

export default function Showcase() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayToggle = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleMuteToggle = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section id="showcase" className="py-20 md:py-28 bg-slate-950 border-b border-slate-900 relative overflow-hidden text-white">
      {/* Visual gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-5xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-rose-300 font-sans font-semibold text-[13px] tracking-wide mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>SESSION SHOWCASE</span>
          </div>
          
          <h2 className="font-display font-extrabold text-3xl md:text-[40px] text-white leading-tight mb-4">
            See the System in Action
          </h2>
          <p className="font-sans text-[16px] md:text-[18px] text-slate-400">
            Watch a live session segment deconstructing room resistance, group dynamics, and structural facilitation scaffolding.
          </p>
        </div>

        {/* Cinematic Video Player Container */}
        <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] border border-slate-800 bg-slate-950 group">
          
          {/* Main Video Element */}
          <video
            ref={videoRef}
            src="/hero_video.mp4"
            playsInline
            loop
            onClick={handlePlayToggle}
            className="w-full aspect-video object-cover cursor-pointer"
          />

          {/* Overlay Grid Patterns (Visible when paused) */}
          {!isPlaying && (
            <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] pointer-events-none transition-all duration-300" />
          )}

          {/* Play/Pause Center Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePlayToggle}
              className="w-20 h-20 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-2xl border border-white/20 pointer-events-auto cursor-pointer focus:outline-none transition-all duration-300 hover:bg-rose-50"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 fill-slate-950 text-slate-950 ml-0" />
              ) : (
                <Play className="w-8 h-8 fill-slate-950 text-slate-950 ml-1" />
              )}
            </motion.button>
          </div>

          {/* Video Control Bar overlay (Bottom) */}
          <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            <div className="flex items-center gap-4 pointer-events-auto">
              <button
                onClick={handlePlayToggle}
                className="text-white hover:text-primary transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              
              <span className="font-sans text-xs font-semibold text-slate-350 tracking-wider">
                {isPlaying ? "PLAYING IN HIGH DEFINITION" : "SESSION TRAILER"}
              </span>
            </div>

            <div className="flex items-center gap-4 pointer-events-auto">
              <button
                onClick={handleMuteToggle}
                className="text-white hover:text-primary transition-colors cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Video Callout Text Info */}
        <div className="mt-8 text-center sm:text-left max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl bg-slate-900 border border-slate-850">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
            <Sparkles className="w-6 h-6 text-violet-300" />
          </div>
          <div>
            <p className="font-display font-bold text-white text-base">Interactive Session Deconstruction</p>
            <p className="font-sans text-sm text-slate-450 mt-1 leading-relaxed">
              Every video lesson in the system deconstructs real facilitation footage, showing you the exact transition moment, scripting, and physical stance adjustments required for command.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
