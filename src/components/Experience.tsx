import { motion } from 'motion/react';
import { Briefcase, TrendingUp, Users, Target } from 'lucide-react';

const experiences = [
  {
    id: 0,
    role: 'Freelance Digital Marketer',
    company: 'Self-Employed',
    period: 'Oct 2025 – Present',
    description: 'Managing digital marketing campaigns for domestic and Asian markets, including puzzle products and aromatherapy in Australia. Serving as a Digital Marketing Instructor on a leading educational platform.',
    icon: Users,
  },
  {
    id: 1,
    role: 'Ads Strategic Leader',
    company: 'CG Link',
    period: 'Jul 2025 – Present',
    description: 'Develop and implement ad strategies across Google Ads and Meta Ads to meet company KPIs. Manage advertising for diverse industries: Umrah, YouTube Personal Branding, Construction, and Carpets. Conduct ongoing performance analysis to maximize ROI and reduce costs.',
    icon: TrendingUp,
  },
  {
    id: 2,
    role: 'Owner',
    company: 'Retail Online',
    period: 'Jul 2020 – Present',
    description: 'Built and grew online retail business selling beauty and health products locally and internationally. Managed end-to-end digital campaigns on Facebook Ads, TikTok Ads, and Google Ads. Recruited, trained, and led a team of 15 employees.',
    icon: Briefcase,
  },
  {
    id: 3,
    role: 'Digital Marketer',
    company: 'PT Asahan Jaya Berkah',
    period: 'Jan 2020 – Jun 2020',
    description: 'Executed ad campaigns for health and supplement products, significantly increasing sales revenue.',
    icon: Target,
  },
  {
    id: 4,
    role: 'Facebook Ads Specialist',
    company: 'PT Faruq Adi Sejahtera',
    period: 'Jan 2019 – Apr 2020',
    description: 'Created targeting strategies using audience demographics, interests, and behaviors. Applied advanced pixel tracking and retargeting using lookalike audiences. Oversaw ad budgets exceeding IDR 1 billion per day, ensuring optimized spending and performance.',
    icon: Users,
  },
  {
    id: 5,
    role: 'Digital Marketing Consultant',
    company: 'Snapy Digital Printing',
    period: 'Dec 2019 – Feb 2020',
    description: 'Delivered training to owners and IT teams on improving sales through Facebook and Instagram Ads.',
    icon: Target,
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Career Journey</h2>
          <p className="text-zinc-400 max-w-2xl">A timeline of my professional experience in scaling businesses through digital marketing.</p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-12 h-12 -translate-x-1/2 rounded-full glass-panel flex items-center justify-center z-10 hidden md:flex">
                  <exp.icon className="w-5 h-5 text-emerald-400" />
                </div>

                <div className="md:w-1/2 flex flex-col justify-start">
                  <div className={`glass-panel p-8 rounded-2xl hover:neon-border transition-all duration-300 ${
                    index % 2 === 0 ? 'md:ml-12' : 'md:mr-12'
                  }`}>
                    <div className="flex items-center gap-3 mb-4 md:hidden">
                      <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center">
                        <exp.icon className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                    <div className="text-sm font-mono text-emerald-400 mb-2">{exp.period}</div>
                    <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                    <div className="text-zinc-400 font-medium mb-4">{exp.company}</div>
                    <p className="text-zinc-500 leading-relaxed text-sm">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
