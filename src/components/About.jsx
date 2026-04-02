import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Users, ShieldCheck } from "lucide-react";

const stats = [
  { label: "Founded In", value: "2024" },
  { label: "Successful Projects", value: "50+" },
  { label: "Happy Clients", value: "35+" },
  { label: "Client Retention", value: "98%" },
];

const About = () => {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           {/* Visual Content */}
           <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="relative pt-10"
           >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/20 blur-[100px] -z-10 rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-400/10 blur-[80px] -z-10 rounded-full"></div>
              
              <div className="glass-card !p-0 overflow-hidden relative group">
                  <div className="aspect-video w-full bg-surface-900 flex items-center justify-center p-8 group-hover:scale-105 transition-all duration-700">
                    {/* Abstract design for startup vibe */}
                    <div className="flex flex-col items-center gap-6">
                       <div className="w-24 h-24 rounded-3xl bg-brand-600 flex items-center justify-center text-white ring-8 ring-brand-600/10 mb-2">
                         <TrendingUp size={48} />
                       </div>
                       <div className="text-center">
                          <h4 className="text-2xl font-bold font-display text-white">Scale With Precision</h4>
                          <p className="text-surface-500 text-sm mt-1 uppercase tracking-widest font-bold">DevGrow Mission</p>
                       </div>
                    </div>
                  </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                 {stats.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass-card !p-8 text-center"
                    >
                       <p className="text-4xl font-bold font-display text-brand-500 mb-2">{stat.value}</p>
                       <p className="text-xs text-surface-500 uppercase tracking-widest font-bold">{stat.label}</p>
                    </motion.div>
                 ))}
              </div>
           </motion.div>

           {/* Text Content */}
           <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight tracking-tight">Our Mission is to <br /> <span className="gradient-text italic">Digitize Every Local Business</span></h2>
                <p className="text-lg text-surface-400 leading-relaxed">
                  We believe that every small shop, local gym, and coaching center deserves a premium digital presence that is as powerful as major corporations. DevGrow was founded to bridge this gap.
                </p>
              </div>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-600/10 flex items-center justify-center text-brand-500 flex-shrink-0">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-display text-white mb-2">Client-Centric Philosophy</h4>
                    <p className="text-surface-500 text-sm leading-relaxed">We don&apos;t just build websites; we build business growth engines focused on your specific goals.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-600/10 flex items-center justify-center text-brand-500 flex-shrink-0">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-display text-white mb-2">Expert Team</h4>
                    <p className="text-surface-500 text-sm leading-relaxed">Our designers and developers have years of experience in creating modern, minimalist experiences.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-600/10 flex items-center justify-center text-brand-500 flex-shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-display text-white mb-2">Proven Results</h4>
                    <p className="text-surface-500 text-sm leading-relaxed">We track everything. From traffic to leads, we ensure your investment translates to real business value.</p>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default About;
