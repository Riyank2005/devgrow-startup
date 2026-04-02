import { motion } from "framer-motion";
import { ArrowRight, Star, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden bg-background">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-20 blur-[150px] -z-10 bg-brand-600/30 mask-fade"></div>
      <div className="absolute top-1/4 -right-20 w-96 h-96 opacity-10 blur-[100px] -z-10 bg-brand-400/50 rounded-full animate-subtle-float"></div>

      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="px-4 py-1.5 rounded-full border border-surface-800 bg-surface-950/50 backdrop-blur-sm flex items-center gap-2 mb-8"
        >
          <Star size={16} className="text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-semibold uppercase tracking-widest text-surface-400">
            Trusted by 50+ local businesses
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-7xl font-display font-bold leading-tight mb-8 max-w-4xl tracking-tighter"
        >
          Scale Your <span className="gradient-text italic">Business</span> with <br /> High-Growth Digital Solutions.
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg md:text-xl text-surface-400 max-w-2xl mb-12 leading-relaxed"
        >
          Expertly crafted websites and digital marketing strategies for local shops, gyms, and coaching classes. Let&apos;s grow your brand, faster.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <Link to="/contact" className="btn-primary w-full sm:w-auto px-10 py-5 text-lg shadow-2xl shadow-brand-500/40">
            Scale Your Business Now
            <ArrowRight size={22} />
          </Link>
          <Link to="/portfolio" className="btn-secondary w-full sm:w-auto px-10 py-5 text-lg">
            Explore Our Work
          </Link>
        </motion.div>

        {/* Features list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 text-sm md:text-md text-surface-500"
        >
          <div className="flex items-center gap-2">
             <CheckCircle size={18} className="text-brand-500" /> Professional Design
          </div>
          <div className="flex items-center gap-2">
             <CheckCircle size={18} className="text-brand-500" /> Fast Delivery
          </div>
           <div className="flex items-center gap-2">
             <CheckCircle size={18} className="text-brand-500" /> Client Focused
          </div>
           <div className="flex items-center gap-2">
             <CheckCircle size={18} className="text-brand-500" /> Result Oriented
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
