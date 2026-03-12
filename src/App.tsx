/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { SkincareCaseStudy } from './pages/SkincareCaseStudy';
import { SupplementCaseStudy } from './pages/SupplementCaseStudy';
import { CarpetCaseStudy } from './pages/CarpetCaseStudy';
import { AromatherapyCaseStudy } from './pages/AromatherapyCaseStudy';
import { PuzzleCaseStudy } from './pages/PuzzleCaseStudy';
import { SocialMediaCaseStudy } from './pages/SocialMediaCaseStudy';

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo === 'portfolio') {
      setTimeout(() => {
        const element = document.getElementById('portfolio');
        if (element) {
          const targetPosition = element.getBoundingClientRect().top + window.scrollY;
          const startPosition = window.scrollY;
          const distance = targetPosition - startPosition;
          const duration = 600; // 0.6 seconds for fast but smooth scroll
          let start: number | null = null;

          const easeOutCubic = (time: number, begin: number, change: number, duration: number) => {
            return change * ((time = time / duration - 1) * time * time + 1) + begin;
          };

          const animation = (currentTime: number) => {
            if (start === null) start = currentTime;
            const timeElapsed = currentTime - start;
            const run = easeOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
          };

          requestAnimationFrame(animation);
        }
      }, 100);
    } else if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <main>
        <Hero />
        <Experience />
        <Portfolio />
        <Contact />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio/skincare" element={<SkincareCaseStudy />} />
        <Route path="/portfolio/supplement" element={<SupplementCaseStudy />} />
        <Route path="/portfolio/carpet" element={<CarpetCaseStudy />} />
        <Route path="/portfolio/aromatherapy" element={<AromatherapyCaseStudy />} />
        <Route path="/portfolio/puzzle" element={<PuzzleCaseStudy />} />
        <Route path="/portfolio/social-media" element={<SocialMediaCaseStudy />} />
      </Routes>
    </BrowserRouter>
  );
}
