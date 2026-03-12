import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Youtube, Instagram, PenTool } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

export function SocialMediaCaseStudy() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/', { state: { scrollTo: 'portfolio' } });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-blue-500/30 selection:text-blue-200 pb-24">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
          <a href="/" onClick={handleBack} className="inline-flex items-center gap-2 text-zinc-400 hover:text-blue-400 transition-colors font-medium cursor-pointer">
            <ArrowLeft className="w-5 h-5" />
            Back to Portfolio
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-sm font-mono text-blue-400 mb-6">
              Case Study
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
              Social Media Strategy & Content Execution
            </h1>
            <p className="text-xl text-zinc-400 leading-relaxed mb-8">
              A comprehensive social media management project driving significant organic and paid growth across YouTube and Instagram. Served as both strategist and content executor—handling planning, ideation, copywriting, and performance analysis.
            </p>
            <div className="flex items-center gap-2 text-sm font-mono text-zinc-500 uppercase tracking-wider">
              <PenTool className="w-4 h-4" />
              <span>End-to-End Content Management</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Strategy & Results */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* YouTube Strategy */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-3xl border-t border-red-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                  <Youtube className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold">YouTube Strategy</h3>
                  <p className="text-sm text-zinc-400">Niche: Business & Motivation</p>
                </div>
              </div>
              
              <ul className="space-y-4 text-zinc-400 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>SEO Optimization:</strong> Crafted storytelling titles combined with trending keywords.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Discoverability:</strong> Optimized descriptions and relevant tags to maximize YouTube recommendations.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Conversion:</strong> Conducted A/B testing on thumbnails to achieve higher Click-Through Rates (CTR).</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Distribution:</strong> Repurposed content across platforms like Instagram Reels and TikTok.</span>
                </li>
              </ul>
              
              <div className="bg-zinc-900/50 rounded-2xl p-6 border border-white/5">
                <div className="text-sm font-mono text-zinc-500 mb-4 uppercase tracking-wider">Results (3 Months)</div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-3xl font-bold text-red-400">+8K</div>
                    <div className="text-sm text-zinc-400">Subscribers</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">490K+</div>
                    <div className="text-sm text-zinc-400">Total Views</div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-3xl font-bold text-white">27K</div>
                    <div className="text-sm text-zinc-400">Watch Hours</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Instagram Strategy */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-8 rounded-3xl border-t border-pink-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold">Instagram Strategy</h3>
                  <p className="text-sm text-zinc-400">Niche: Umrah Travel</p>
                </div>
              </div>
              
              <ul className="space-y-4 text-zinc-400 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                  <span><strong>Content Funnel:</strong> Structured content from Awareness (education & pilgrim stories) to Consideration (facilities & testimonials) and Conversion.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                  <span><strong>Organic Growth:</strong> Maintained upload consistency, emotional storytelling, and human-centered branding.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                  <span><strong>Paid Ads (Meta):</strong> Targeted specific interests (business, Islamic motivation) using short-form reels and video testimonials.</span>
                </li>
              </ul>
              
              <div className="bg-zinc-900/50 rounded-2xl p-6 border border-white/5">
                <div className="text-sm font-mono text-zinc-500 mb-4 uppercase tracking-wider">Results</div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-3xl font-bold text-pink-400">13</div>
                    <div className="text-sm text-zinc-400">Organic Pilgrims</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">4</div>
                    <div className="text-sm text-zinc-400">Paid Pilgrims</div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-lg font-bold text-white">IDR 12M</div>
                    <div className="text-sm text-zinc-400">Meta Ads Spend</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Performance Proofs (Screenshots) */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">Performance Proofs</h2>
            <p className="text-zinc-400">Click on any image to zoom in and view the detailed metrics.</p>
          </div>

          <div className="space-y-12">
            {/* Screenshot 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-4 rounded-3xl"
            >
              <Zoom>
                <img 
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/Screen%20Shot%202026-03-11%20at%2010.31.09.png" 
                  alt="YouTube Analytics Performance" 
                  className="w-full rounded-2xl object-cover bg-zinc-900"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                YouTube Analytics: Showcasing rapid channel growth with +8,000 subscribers and 490,000+ views achieved within 3 months through SEO and content optimization.
              </div>
            </motion.div>

            {/* Screenshot 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-4 rounded-3xl"
            >
              <Zoom>
                <img 
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/Screen%20Shot%202026-03-12%20at%2009.29.41.png" 
                  alt="Instagram and Meta Ads Performance" 
                  className="w-full rounded-2xl object-cover bg-zinc-900"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                Meta Ads & Content Performance: Demonstrating successful lead generation for Umrah travel packages through a combination of organic content funnels and targeted paid advertising.
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
