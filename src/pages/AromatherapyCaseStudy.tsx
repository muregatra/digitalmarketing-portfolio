import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Target, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

export function AromatherapyCaseStudy() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/', { state: { scrollTo: 'portfolio' } });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-violet-500/30 selection:text-violet-200 pb-24">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center">
          <a href="/" onClick={handleBack} className="inline-flex items-center gap-2 text-zinc-400 hover:text-violet-400 transition-colors font-medium cursor-pointer">
            <ArrowLeft className="w-5 h-5" />
            Back to Portfolio
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-500/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
        
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-sm font-mono text-violet-400 mb-6">
              Case Study
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
              Aromatherapy E-commerce Scaling (AU Market)
            </h1>
            <p className="text-xl text-zinc-400 leading-relaxed mb-12">
              A comprehensive cross-channel digital marketing strategy utilizing Meta Ads and Google Ads to drive direct sales for an Aromatherapy brand on Shopify, specifically targeting the Australian market.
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
              className="glass-panel p-8 rounded-3xl border-t border-violet-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold">Meta Ads Strategy</h3>
              </div>
              
              <ul className="space-y-4 text-zinc-400 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                  <span><strong>Targeting:</strong> Australia market with a strong focus on Instagram placements</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                  <span><strong>Audience:</strong> Leveraged LTV (Lifetime Value) and Lookalike Audiences</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                  <span><strong>Flow:</strong> Direct response campaigns leading straight to the Shopify store</span>
                </li>
              </ul>
              
              <div className="bg-zinc-900/50 rounded-2xl p-6 border border-white/5">
                <div className="text-sm font-mono text-zinc-500 mb-2 uppercase tracking-wider">Results</div>
                <div className="flex items-end gap-4">
                  <div>
                    <div className="text-3xl font-bold text-violet-400">3.5x</div>
                    <div className="text-sm text-zinc-400">Consistent ROAS</div>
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
              className="glass-panel p-8 rounded-3xl border-t border-violet-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold">Google Ads Strategy</h3>
              </div>
              
              <ul className="space-y-4 text-zinc-400 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                  <span><strong>Campaigns:</strong> Search and Performance Max (PMax)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                  <span><strong>Keywords:</strong> Strategic combination of product-specific and brand keywords</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                  <span><strong>Budget:</strong> $250 – $350 / day</span>
                </li>
              </ul>
              
              <div className="bg-zinc-900/50 rounded-2xl p-6 border border-white/5">
                <div className="text-sm font-mono text-zinc-500 mb-2 uppercase tracking-wider">Results</div>
                <div className="flex items-end gap-4">
                  <div>
                    <div className="text-3xl font-bold text-violet-400">5-8x</div>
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
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/aus%20fb.png" 
                  alt="Meta Ads Campaign Performance showing 3.5x ROAS" 
                  className="w-full rounded-2xl object-cover bg-zinc-900"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                Meta Ads Dashboard: Achieving a solid 3.5x ROAS targeting the Australian market with a focus on Instagram placements and LTV/Lookalike audiences.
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
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/AUS.png" 
                  alt="Google Ads Overview showing strong conversion value" 
                  className="w-full rounded-2xl object-cover bg-zinc-900"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                Google Ads Overview: Highlighting efficient spending and strong conversion value across Search and Performance Max campaigns.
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
                  src="https://raw.githubusercontent.com/muregatra/image/refs/heads/main/AUS%202.png" 
                  alt="Google Ads Detailed Metrics showing 5-8x ROAS" 
                  className="w-full rounded-2xl object-cover bg-zinc-900"
                />
              </Zoom>
              <div className="p-4 text-center text-zinc-400 text-sm">
                Google Ads Detailed Metrics: Demonstrating an outstanding 5-8x ROAS utilizing a combination of product and brand keywords with a $250-$350 daily budget.
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
