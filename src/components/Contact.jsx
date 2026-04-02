import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone, Mail, MapPin, Send, MessageCircle, 
  CheckCircle2, Star, Zap, Globe, Cpu 
} from "lucide-react";
import { cn } from "../lib/utils";

const Contact = () => {
  const location = useLocation();
  const [activeService, setActiveService] = useState("Web Development");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const services = [
    { label: "Web Development", icon: Globe },
    { label: "AI Automation", icon: Cpu },
    { label: "Local SEO", icon: Zap },
    { label: "SaaS Design", icon: Star },
  ];

  useEffect(() => {
    if (location.state?.plan) {
      setActiveService(location.state.plan);
      setFormData(prev => ({
        ...prev,
        message: `I'm interested in the ${location.state.plan} package. Let's talk!`
      }));
    }
  }, [location.state]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, service: activeService }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Submission failed. Please check your internet.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden" id="contact">
      {/* 🔮 Background Atmospheric Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-600/10 blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-emerald-600/5 blur-[100px] -z-10"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">
          
          {/* 📋 Left Side: Branding and Info (2 Columns) */}
          <div className="lg:col-span-2 space-y-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
               <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                 <CheckCircle2 size={12} /> Available for new projects
               </div>
               <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
                 Let&apos;s Build <span className="gradient-text italic">Together.</span>
               </h2>
               <p className="text-surface-400 text-lg leading-relaxed">
                 Turn your local business into a digital powerhouse. We response to all inquiries within **2 hours**.
               </p>
            </motion.div>

            {/* Interactive Cards */}
            <div className="flex flex-col gap-6">
               <a href="tel:+919104931797" className="glass-card flex items-center gap-6 group hover:border-brand-500/40 transition-all p-6">
                  <div className="p-4 bg-brand-600/10 rounded-2xl text-brand-500 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 shadow-xl shadow-brand-500/10">
                     <Phone size={24} />
                  </div>
                  <div>
                     <p className="text-[10px] font-bold text-surface-500 uppercase tracking-widest mb-1">Call for Free Quote</p>
                     <p className="text-white font-bold text-lg">+91 91049 31797</p>
                  </div>
               </a>
               
               <a href="mailto:riyank05@gmail.com" className="glass-card flex items-center gap-6 group hover:border-brand-500/40 transition-all p-6 text-left">
                  <div className="p-4 bg-brand-600/10 rounded-2xl text-brand-500 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all duration-500 shadow-xl shadow-brand-500/10">
                     <Mail size={24} />
                  </div>
                  <div>
                     <p className="text-[10px] font-bold text-surface-500 uppercase tracking-widest mb-1">Send a Message</p>
                     <p className="text-white font-bold text-lg">riyank05@gmail.com</p>
                  </div>
               </a>

               <div className="flex items-center gap-6 p-6">
                  <div className="w-14 h-14 bg-surface-900 rounded-2xl flex items-center justify-center text-surface-400 border border-surface-800">
                     <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-0.5">Mehsana, Gujarat</h4>
                    <p className="text-xs text-surface-600 font-bold uppercase tracking-widest">Office HQ • India</p>
                  </div>
               </div>
            </div>

            {/* Social Trust */}
            <div className="pt-8 border-t border-surface-800/50 flex items-center gap-4">
               <div className="flex -space-x-4">
                  {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full bg-surface-800 border-4 border-background flex items-center justify-center font-bold text-xs text-surface-400 font-mono">U{i}</div>)}
               </div>
               <p className="text-xs text-surface-500 font-medium">Join 50+ local businesses scaling with DevGrow.</p>
            </div>
          </div>

          {/* 🚀 Right Side: High-Performance Form (3 Columns) */}
          <div className="lg:col-span-3 relative">
             <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-emerald-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-100 transition-opacity"></div>
             <div className="glass-card !p-8 md:!p-16 relative overflow-hidden bg-background/50">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} key="success" className="py-24 text-center space-y-8">
                       <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 mx-auto shadow-2xl shadow-emerald-500/20"><CheckCircle2 size={48} /></div>
                       <h3 className="text-4xl font-display font-bold text-white italic">Message Received.</h3>
                       <p className="text-surface-400 max-w-sm mx-auto leading-relaxed">Riyank will personally reach out to you within the next 24 hours. Check your inbox!</p>
                       <button onClick={() => setSubmitted(false)} className="text-brand-500 font-bold text-xs uppercase tracking-[0.3em] hover:text-white transition-colors">Start Another Project</button>
                    </motion.div>
                  ) : (
                    <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit} className="space-y-10">
                       
                       {/* Service Selection Chips */}
                       <div className="space-y-4">
                          <label className="text-[10px] font-bold text-surface-600 uppercase tracking-[0.3em] ml-1">What can we help you with?</label>
                          <div className="flex flex-wrap gap-3">
                             {services.map((service) => (
                               <button 
                                 key={service.label} 
                                 type="button" 
                                 onClick={() => setActiveService(service.label)}
                                 className={cn(
                                   "px-5 py-3 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 active:scale-95",
                                   activeService === service.label ? "bg-brand-600 border-brand-500 text-white shadow-xl shadow-brand-500/20" : "bg-surface-900/50 border-surface-800 text-surface-500 hover:text-white"
                                 )}
                               >
                                 <service.icon size={16} />
                                 {service.label}
                               </button>
                             ))}
                          </div>
                       </div>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="group space-y-2">
                             <label className="text-[10px] font-bold text-surface-600 uppercase tracking-[0.3em] ml-1 group-focus-within:text-brand-500 transition-colors">Full Identity</label>
                             <input 
                                required
                                type="text" 
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full bg-surface-900/50 border border-surface-800 rounded-2xl p-5 text-white focus:outline-none focus:border-brand-500 focus:bg-surface-950 transition-all placeholder:text-surface-800"
                             />
                          </div>
                          <div className="group space-y-2">
                             <label className="text-[10px] font-bold text-surface-600 uppercase tracking-[0.3em] ml-1 group-focus-within:text-brand-500 transition-colors">Digital Mail</label>
                             <input 
                                required
                                type="email" 
                                placeholder="email@address.com"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="w-full bg-surface-900/50 border border-surface-800 rounded-2xl p-5 text-white focus:outline-none focus:border-brand-500 focus:bg-surface-950 transition-all placeholder:text-surface-800"
                             />
                          </div>
                       </div>

                       <div className="group space-y-2">
                          <label className="text-[10px] font-bold text-surface-600 uppercase tracking-[0.3em] ml-1 group-focus-within:text-brand-500 transition-colors">Project Visions</label>
                          <textarea 
                             required
                             placeholder="Briefly describe your business goals..."
                             value={formData.message}
                             onChange={(e) => setFormData({...formData, message: e.target.value})}
                             className="w-full bg-surface-900/50 border border-surface-800 rounded-2xl p-5 text-white focus:outline-none focus:border-brand-500 focus:bg-surface-950 transition-all min-h-[160px] resize-none placeholder:text-surface-800"
                          ></textarea>
                       </div>

                       <button 
                         type="submit" 
                         disabled={isSubmitting}
                         className="btn-primary w-full !py-6 text-xl tracking-tighter shadow-2xl shadow-brand-500/20 active:scale-95 transition-all relative overflow-hidden group"
                       >
                          <span className="relative z-10 flex items-center justify-center gap-3 italic">
                             {isSubmitting ? "Finalizing Connection..." : "Ignite My Growth Now"}
                             {!isSubmitting && <Send size={22} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                          </span>
                       </button>

                       <p className="text-center text-[10px] text-surface-700 font-bold uppercase tracking-widest leading-loose">
                          Privacy Guaranteed • SSL Encrypted • 2H Response Hub
                       </p>
                    </motion.form>
                  )}
                </AnimatePresence>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
