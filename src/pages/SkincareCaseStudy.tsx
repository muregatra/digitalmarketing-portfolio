import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, TrendingUp, Target, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

export function SkincareCaseStudy() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/', { state: { scrollTo: 'portfolio' } });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 pb-24">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
          <a href="/" onClick={handleBack} className="inline-flex items-center gap-2 text-zinc-400 hover:text-emerald-400 transition-colors font-medium cursor-pointer">
            <ArrowLeft className="w-5 h-5" />
            Back to Portfolio
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-sm font-mono text-emerald-400 mb-6">
              Case Study
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
              Scaling High-Ticket Anti-Aging Skincare
            </h1>
            <p className="text-xl text-zinc-400 leading-relaxed mb-12">
              A comprehensive digital marketing strategy utilizing Meta Ads and Google Ads to drive high-quality leads and sales for a premium skincare product (± Rp1M/box), closing via WhatsApp.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Strategy & Results */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Meta Ads Strategy */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-3xl border-t border-emerald-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold">Meta Ads Strategy</h3>
              </div>
              
              <ul className="space-y-4 text-zinc-400 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Targeting:</strong> Women aged 30+</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Funnel:</strong> TOFU – MOFU – BOFU approach</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Budget:</strong> Rp 500k – 2M / day</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Flow:</strong> Meta Ads → Landing Page → WA Closing</span>
                </li>
              </ul>
              
              <div className="bg-zinc-900/50 rounded-2xl p-6 border border-white/5">
                <div className="text-sm font-mono text-zinc-500 mb-2 uppercase tracking-wider">Results</div>
                <div className="flex items-end gap-4">
                  <div>
                    <div className="text-3xl font-bold text-white">1-3%</div>
                    <div className="text-sm text-zinc-400">CTR</div>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div>
                    <div className="text-3xl font-bold text-emerald-400">7-12x</div>
                    <div className="text-sm text-zinc-400">ROAS</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Google Ads Strategy */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel p-8 rounded-3xl border-t border-emerald-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold">Google Ads Strategy</h3>
              </div>
              
              <ul className="space-y-4 text-zinc-400 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Campaigns:</strong> Search & YouTube (Landscape & Shorts)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Targeting:</strong> High-intent keyword combinations</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Budget:</strong> Rp 700k – 2.5M / day</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Flow:</strong> Google Ads → Landing Page → WA Closing</span>
                </li>
              </ul>
              
              <div className="bg-zinc-900/50 rounded-2xl p-6 border border-white/5">
                <div className="text-sm font-mono text-zinc-500 mb-2 uppercase tracking-wider">Results</div>
                <div className="flex items-end gap-4">
                  <div>
                    <div className="text-3xl font-bold text-white">1-2%</div>
                    <div className="text-sm text-zinc-400">CTR</div>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div>
                    <div className="text-3xl font-bold text-emerald-400">15-20x</div>
                    <div className="text-sm text-zinc-400">ROAS</div>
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
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/skincare%20(3).png" 
                  alt="Meta Ads Campaign Performance showing multiple campaigns and purchases" 
                  className="w-full rounded-2xl object-cover bg-zinc-900 aspect-video"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                Meta Ads Dashboard: Demonstrating consistent website purchases across multiple ad sets and creatives.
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
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/skincare%20(2).png" 
                  alt="Meta Ads Detailed Metrics showing Cost per Result and ROAS" 
                  className="w-full rounded-2xl object-cover bg-zinc-900 aspect-video"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                Meta Ads Detailed Metrics: Highlighting efficient Cost per Purchase and high ROAS for the skincare product.
              </div>
            </motion.div>

            {/* Screenshot 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-4 rounded-3xl"
            >
              <Zoom>
                <img 
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/skincare.png" 
                  alt="Meta Ads Lead Generation and Cost per Lead" 
                  className="w-full rounded-2xl object-cover bg-zinc-900 aspect-video"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                Meta Ads Lead Generation: Showing optimized Cost per Lead and high volume of incoming contacts.
              </div>
            </motion.div>

            {/* Screenshot 4 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-4 rounded-3xl"
            >
              <Zoom>
                <img 
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/skincare%20(4).png" 
                  alt="Meta Ads Checkout Initiated and Adds to Cart" 
                  className="w-full rounded-2xl object-cover bg-zinc-900 aspect-video"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                Meta Ads Funnel Metrics: Tracking Adds to Cart and Checkouts Initiated to ensure a healthy conversion funnel.
              </div>
            </motion.div>

            {/* Screenshot 5 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-4 rounded-3xl"
            >
              <Zoom>
                <img 
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/Desain%20tanpa%20judul%20(1).png" 
                  alt="Google Ads Overview showing Rp458M spent and 57.6K conversions" 
                  className="w-full rounded-2xl object-cover bg-zinc-900 aspect-video"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                Google Ads Overview: Scaling aggressively with nearly half a billion Rupiah spent, generating 57.6K conversions.
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
