import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

export function CarpetCaseStudy() {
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-sm font-mono text-red-400 mb-6">
              Case Study
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
              Premium Mosque Carpet Campaign
            </h1>
            <p className="text-xl text-zinc-400 leading-relaxed mb-12">
              A highly targeted Google Ads strategy leveraging Search, Maps, and Demand Gen to drive qualified leads for a premium mosque carpet business, generating 98 Million IDR in total revenue.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Strategy & Results */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Google Ads Strategy */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-3xl border-t border-red-500/20 md:col-span-2 max-w-2xl mx-auto w-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold">Google Ads Strategy</h3>
              </div>
              
              <ul className="space-y-4 text-zinc-400 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Campaigns:</strong> Search, Google Maps, and Demand Gen / YouTube</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Objective:</strong> High-intent lead generation for B2B/B2C mosque committees</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Efficiency:</strong> Maintained a highly efficient Cost per Lead (CPL) of Rp 30k – 50k</span>
                </li>
              </ul>
              
              <div className="bg-zinc-900/50 rounded-2xl p-6 border border-white/5">
                <div className="text-sm font-mono text-zinc-500 mb-2 uppercase tracking-wider">Results</div>
                <div className="flex items-end gap-4 flex-wrap">
                  <div>
                    <div className="text-3xl font-bold text-white">1-2%</div>
                    <div className="text-sm text-zinc-400">CTR</div>
                  </div>
                  <div className="w-px h-10 bg-white/10 hidden sm:block" />
                  <div>
                    <div className="text-3xl font-bold text-white">30k-50k</div>
                    <div className="text-sm text-zinc-400">CPL (IDR)</div>
                  </div>
                  <div className="w-px h-10 bg-white/10 hidden sm:block" />
                  <div>
                    <div className="text-3xl font-bold text-emerald-400">98M</div>
                    <div className="text-sm text-zinc-400">Total Revenue</div>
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
            <p className="text-zinc-400">Click on the image to zoom in and view the detailed metrics.</p>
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
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/kmq.png" 
                  alt="Google Ads Campaign Performance showing conversions and cost per lead" 
                  className="w-full rounded-2xl object-cover bg-zinc-900 aspect-video"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                Google Ads Dashboard: Demonstrating efficient Cost per Lead (30k-50k) and overall campaign performance leading to 98M IDR in revenue.
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
