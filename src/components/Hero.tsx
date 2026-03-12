import { motion } from 'motion/react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { MouseEvent } from 'react';

export function Hero() {
  const handleScroll = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('portfolio');
    if (target) {
      const targetPosition = target.getBoundingClientRect().top + window.scrollY;
      const startPosition = window.scrollY;
      const distance = targetPosition - startPosition;
      const duration = 1500; // 1.5 seconds for a slow, smooth scroll
      let start: number | null = null;

      const easeInOutQuart = (time: number, begin: number, change: number, duration: number) => {
        if ((time /= duration / 2) < 1) return change / 2 * time * time * time * time + begin;
        return -change / 2 * ((time -= 2) * time * time * time - 2) + begin;
      };

      const animation = (currentTime: number) => {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const run = easeInOutQuart(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
      };

      requestAnimationFrame(animation);
    }
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center relative overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full -z-20 bg-zinc-950">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-20"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-network-connection-background-27898-large.mp4" type="video/mp4" />
        </video>
        {/* Gradient Overlay to blend the video with the dark theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/80 to-zinc-950" />
      </div>

      {/* Background Glow Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 w-full pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl relative z-10"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-sm font-mono text-emerald-400 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Muhammad Reza Aga
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6 leading-[1.1]">
            Digital Marketing <br />
            <span className="neon-text">Specialist.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed">
            6+ years of experience managing paid traffic campaigns (Facebook Ads, TikTok Ads, Google Ads). Skilled in driving sales growth, optimizing ad performance, and achieving ROI improvements of 70%+.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <a href="#portfolio" onClick={handleScroll} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-zinc-950 font-medium hover:bg-emerald-400 transition-colors">
              View Portfolio
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="https://wa.me/6285717461407" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-panel font-medium hover:bg-white/10 transition-colors">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/10 pt-10 relative z-10"
        >
          {[
            { label: 'Years Experience', value: '6+' },
            { label: 'ROI Improvement', value: '70%+' },
            { label: 'Budget Spent', value: 'IDR 1.5B+' },
            { label: 'Core Platforms', value: 'Meta, Tiktok, Google' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-zinc-500 font-mono uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
