import { motion } from 'motion/react';
import { Mail, Linkedin, MessageCircle } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="pt-12 pb-24 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[100px] -z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel rounded-3xl p-8 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
          
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Ready to scale your business?</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto mb-12 text-lg">
            I'm currently open for new opportunities, freelance projects, or consulting roles. Let's discuss how data-driven marketing can help you achieve your goals.
          </p>
          
          {/* Animated Line pointing to CTA */}
          <div className="flex justify-center mb-12">
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              whileInView={{ height: 60, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="w-px bg-gradient-to-b from-emerald-500/0 via-emerald-500/50 to-emerald-500 relative"
            >
              <motion.div 
                animate={{ y: [0, 60, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
              />
            </motion.div>
          </div>
          
          <div className="relative flex justify-center gap-6">
            {/* Pulsing background behind icons */}
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-24 bg-emerald-500/20 rounded-full blur-2xl -z-10"
            />
            
            {[
              { icon: Mail, href: 'mailto:rezaagaputra@gmail.com', label: 'Email' },
              { icon: MessageCircle, href: 'https://wa.me/6285717461407', label: 'WhatsApp' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/muhammad-reza-aga-putra-7638171a0/', label: 'LinkedIn' },
            ].map((social, i) => (
              <motion.a 
                key={i} 
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -8, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 rounded-full glass-panel flex items-center justify-center text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-colors shadow-lg relative group"
                aria-label={social.label}
              >
                <social.icon className="w-7 h-7 relative z-10" />
                <div className="absolute inset-0 rounded-full bg-emerald-500/0 group-hover:bg-emerald-500/20 blur-md transition-colors" />
              </motion.a>
            ))}
          </div>
        </motion.div>
        
        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500 font-mono">
          <div>&copy; {new Date().getFullYear()} Digital Marketing Portfolio.</div>
          <div>Designed with precision & data.</div>
        </div>
      </div>
    </section>
  );
}
