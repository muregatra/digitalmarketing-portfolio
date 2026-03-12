import { motion } from 'motion/react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'Anti-Aging Skincare Campaign',
    category: 'Meta Ads & Google Ads',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=2000&auto=format&fit=crop',
    metrics: ['ROAS 15-20x', 'CTR 1-3%', 'High Ticket'],
    description: 'Scaled an anti-aging skincare product (± Rp1M/box) using a full-funnel strategy on Meta Ads and targeted Search & YouTube campaigns on Google Ads.',
    link: '/portfolio/skincare',
  },
  {
    id: 2,
    title: 'Kidney & Liver Supplement Campaign',
    category: 'Meta Ads',
    image: 'https://images.unsplash.com/photo-1624454002302-36b824d7bd0a?q=80&w=2000&auto=format&fit=crop',
    metrics: ['ROAS 5-12x', 'CTR 1-2%', 'Health Niche'],
    description: 'Scaled a health supplement product (± Rp500k/box) targeting all genders 30+ using a full-funnel strategy on Meta Ads.',
    link: '/portfolio/supplement',
  },
  {
    id: 3,
    title: 'Premium Mosque Carpet Campaign',
    category: 'Google Ads',
    image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?q=80&w=2000&auto=format&fit=crop',
    metrics: ['98M IDR Revenue', 'CPL 30k-50k', 'CTR 1-2%'],
    description: 'Scaled a mosque carpet business using a comprehensive Google Ads strategy including Search, Maps, and Demand Gen campaigns.',
    link: '/portfolio/carpet',
  },
  {
    id: 4,
    title: 'Aromatherapy E-commerce Scaling',
    category: 'Meta Ads & Google Ads',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=2000&auto=format&fit=crop',
    metrics: ['ROAS up to 8x', 'AU Market', 'Shopify'],
    description: 'Scaled an aromatherapy brand in the Australian market using Meta Ads (Instagram focus) and Google Ads (Search & PMax), driving direct sales to Shopify.',
    link: '/portfolio/aromatherapy',
  },
  {
    id: 5,
    title: 'Local Market Puzzle E-commerce',
    category: 'Meta Ads & Google Ads',
    image: 'https://raw.githubusercontent.com/muregatra/image/refs/heads/main/jigsaw-puzzle-with-missing-piece-missing-puzzle-pieces.jpg',
    metrics: ['ROAS up to 6x', 'Shopify', 'Local Market'],
    description: 'Scaled a puzzle brand in the local market using Meta Ads (LTV/Lookalike) and Google Ads (Search, PMax, Demand Gen), driving direct sales to Shopify.',
    link: '/portfolio/puzzle',
  },
  {
    id: 6,
    title: 'Social Media Strategy & Content Execution',
    category: 'YouTube & Instagram',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2000&auto=format&fit=crop',
    metrics: ['+8K Subs', '490K+ Views', '17 Pilgrims Acquired'],
    description: 'End-to-end content management and strategy for a Business/Motivation YouTube channel and an Umrah Travel Instagram account, driving significant organic and paid growth.',
    link: '/portfolio/social-media',
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 relative bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Selected Works</h2>
            <p className="text-zinc-400 max-w-2xl">A showcase of successful campaigns, highlighting strategy, execution, and measurable results.</p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-mono text-sm uppercase tracking-wider transition-colors">
            View All Projects <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-3xl overflow-hidden glass-panel border-white/10 hover:border-emerald-500/50 transition-colors duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Metrics Overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap gap-2">
                  {project.metrics.map((metric, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-mono font-medium bg-zinc-950/80 backdrop-blur-md text-emerald-400 rounded-full border border-white/10">
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-8">
                <div className="text-sm font-mono text-zinc-500 mb-3 uppercase tracking-wider">{project.category}</div>
                
                {project.link ? (
                  <Link to={project.link}>
                    <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors cursor-pointer">
                      {project.title}
                    </h3>
                  </Link>
                ) : (
                  <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                )}
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                
                {project.link ? (
                  <Link to={project.link} className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-emerald-400 transition-colors">
                    Read Case Study <ExternalLink className="w-4 h-4" />
                  </Link>
                ) : (
                  <button className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-emerald-400 transition-colors">
                    Read Case Study <ExternalLink className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
