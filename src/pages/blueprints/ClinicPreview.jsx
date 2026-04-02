import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Calendar, Check, Stethoscope, Heart, ArrowLeft, Star, Plus } from "lucide-react";
import { Link } from "react-router-dom";

const ClinicPreview = () => {
  const services = [
    { title: "General Dentistry", desc: "Routine check-ups, cleaning, and preventative care.", icon: Stethoscope },
    { title: "Cosmetic Surgery", desc: "Advanced aesthetic procedures for a perfect smile.", icon: Heart },
    { title: "Orthodontics", desc: "Modern teeth alignment and bracing solutions.", icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-rose-100 selection:text-rose-900">
      
      {/* 🧭 Standalone Clinic Navbar */}
      <nav className="h-24 bg-white/90 backdrop-blur-xl border-b border-slate-100 flex items-center justify-between px-8 lg:px-20 sticky top-0 z-50">
        <Link to="/portfolio" className="text-slate-400 hover:text-rose-600 flex items-center gap-2 text-sm font-bold group">
           <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
           Back to Agency
        </Link>
        <div className="flex items-center gap-3">
           <div className="w-12 h-12 bg-rose-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-rose-600/20">
              <Plus size={28} />
           </div>
           <span className="text-2xl font-bold tracking-tight text-slate-900">DentalCare.</span>
        </div>
        <div className="hidden lg:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
           <a href="#" className="hover:text-rose-600 transition-colors">Services</a>
           <a href="#" className="hover:text-rose-600 transition-colors">Specialists</a>
           <a href="#" className="px-8 py-4 bg-rose-600 text-white rounded-xl shadow-xl shadow-rose-600/30 hover:bg-rose-500 transition-all active:scale-95">Book Priority Visit</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="py-24 lg:py-40 px-8 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
         <div className="space-y-10">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="inline-flex items-center gap-3 py-2.5 px-5 rounded-full border border-rose-100 bg-rose-50 text-rose-600 text-[10px] font-bold uppercase tracking-[0.25em]">
               <Star size={14} className="fill-rose-600" /> Rated 4.9/5 by 1,200+ Patients
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl lg:text-8xl font-bold leading-tight tracking-tighter">Advanced Care <br /> for Your <span className="text-rose-600 italic">Smile.</span></motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-slate-500 leading-relaxed max-w-xl">
               Experience the gold standard in dental healthcare with our state-of-the-art clinic and a team of internationally certified specialists.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-6">
               <button className="px-12 py-5 bg-rose-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-rose-600/40 hover:scale-105 transition-all active:scale-95">Schedule Appointment</button>
               <button className="px-10 py-5 border border-slate-200 text-slate-900 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center gap-3 active:scale-95">
                  <Phone size={20} className="text-rose-600" /> +91 91049 31797
               </button>
            </motion.div>
         </div>
         <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="relative group">
            <div className="absolute -inset-4 bg-rose-600/10 rounded-[3.5rem] blur-3xl group-hover:scale-110 transition-transform duration-1000 -z-10"></div>
            <div className="aspect-[4/5] lg:aspect-auto overflow-hidden rounded-[3rem] shadow-2xl relative border border-white/20">
               <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
                  alt="Modern Clinic Interior"
               />
               <div className="absolute bottom-10 left-10 p-8 bg-white/70 backdrop-blur-xl rounded-[2rem] border border-white/50 shadow-2xl max-w-xs">
                  <div className="flex gap-2 mb-3">
                     {[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-rose-500 text-rose-500" />)}
                  </div>
                  <p className="text-sm font-bold text-slate-900 mb-1 italic">&quot;Best dental experience ever!&quot;</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">— Sarah J., Mumbai</p>
               </div>
            </div>
         </motion.div>
      </header>

      {/* Information Cards */}
      <section className="bg-slate-50 py-32 px-8 lg:px-20 overflow-hidden">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {[
              { icon: MapPin, title: "Our Location", detail: "Sector 14, Navi Mumbai, MH" },
              { icon: Clock, title: "Working Hours", detail: "Mon-Sat: 09:00 - 21:00" },
              { icon: Calendar, title: "Open Booking", detail: "24/7 Online Appointments" },
            ].map((card, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-12 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-500 border border-white"
              >
                <div className="w-20 h-20 bg-rose-50 text-rose-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-rose-600 group-hover:text-white transition-all duration-500 shadow-xl shadow-rose-100">
                   <card.icon size={36} />
                </div>
                <h4 className="text-xl font-bold mb-3 tracking-tight">{card.title}</h4>
                <p className="text-slate-500 font-medium">{card.detail}</p>
              </motion.div>
            ))}
         </div>

         {/* Services Showcase */}
         <div className="mt-40 max-w-7xl mx-auto">
            <h3 className="text-4xl lg:text-6xl font-bold text-center mb-24 leading-tight tracking-tight">Expert Services <br /><span className="text-rose-600 italic">Personalized</span> for You.</h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
               {services.map((service, i) => (
                 <motion.div 
                   key={i} 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="bg-white p-12 rounded-[3.5rem] border border-slate-100 group relative overflow-hidden shadow-2xl shadow-slate-200/20"
                 >
                    <div className="absolute top-0 right-0 p-16 opacity-[0.03] text-rose-600 scale-[2.5] group-hover:rotate-45 transition-transform duration-1000 grayscale">
                       <service.icon size={120} />
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 mb-10 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                       <service.icon size={24} />
                    </div>
                    <h4 className="text-2xl font-bold mb-6 tracking-tight">
                       {service.title}
                    </h4>
                    <p className="text-slate-500 leading-relaxed mb-10 text-sm">{service.desc}</p>
                    <div className="space-y-4">
                       {["Certified Experts", "Latest Technology", "Follow-up Care"].map((item, j) => (
                         <div key={j} className="flex gap-4 text-xs font-bold text-slate-800 items-center">
                            <div className="w-6 h-6 bg-emerald-50 text-emerald-500 rounded-lg flex items-center justify-center shadow-sm"><Check size={14} /></div>
                            {item}
                         </div>
                       ))}
                    </div>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Mock Footer for Clinic */}
      <footer className="py-20 px-8 text-center border-t border-slate-100 flex flex-col items-center gap-8">
         <div className="flex gap-3 items-center opacity-50">
            <span className="text-xl font-bold text-slate-900 tracking-tight">DentalCare.</span>
         </div>
         <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <a href="#" className="hover:text-rose-600">Privacy</a>
            <a href="#" className="hover:text-rose-600">Patient Rights</a>
            <a href="#" className="hover:text-rose-600">Emergency</a>
         </div>
         <p className="text-[10px] uppercase font-bold text-slate-300 tracking-[0.5em] leading-loose max-w-sm">
            High-Performance Healthcare Experience Architecture • DevGrow Agency Blueprint Experience • 2026
         </p>
      </footer>

    </div>
  );
};

export default ClinicPreview;
