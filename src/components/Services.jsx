import { motion } from "framer-motion";
import { Laptop, Phone, Database, Terminal, BarChart3, Cloud } from "lucide-react";

const services = [
  {
    title: "Web Development",
    desc: "Modern, high-performance websites built with the latest technologies. SEO-friendly and fully responsive.",
    icon: Laptop,
    color: "text-blue-500",
  },
  {
    title: "Mobile Optimization",
    desc: "We ensure your website looks stunning on every device, especially for local customers on mobile.",
    icon: Phone,
    color: "text-purple-500",
  },
  {
    title: "E-Commerce Solutions",
    desc: "Sell products online with smooth checkout and secure payments. Custom storefronts for your business.",
    icon: Database,
    color: "text-pink-500",
  },
  {
    title: "Local SEO strategy",
    desc: "Rank higher on Google for local searches. We help you attract clients in your area, faster.",
    icon: BarChart3,
    color: "text-emerald-500",
  },
  {
    title: "Domain & Hosting",
    desc: "Worry-free maintenance, hosting, and domain management. One-stop solution for all your tech needs.",
    icon: Cloud,
    color: "text-orange-500",
  },
  {
    title: "Custom Web Apps",
    desc: "Have a unique idea? We build specialized web applications tailored to your business needs.",
    icon: Terminal,
    color: "text-indigo-500",
  }
];

const Services = ({ showTitle = true }) => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        {showTitle && (
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight">Our <span className="gradient-text italic">Services</span></h2>
            <p className="text-surface-400 text-lg md:text-xl max-w-2xl mx-auto">
              We offer comprehensive digital solutions designed to help your startup grow and attract more clients.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-surface-900 border border-surface-800 flex items-center justify-center mb-8 transition-transform duration-500 group-hover:rotate-12 group-hover:bg-brand-600/20 group-hover:border-brand-500/30`}>
                <service.icon size={32} className={`${service.color} group-hover:text-white transition-colors duration-300`} />
              </div>
              <h3 className="text-2xl font-bold font-display mb-4 text-white">{service.title}</h3>
              <p className="text-surface-400 line-clamp-3 leading-relaxed mb-6">{service.desc}</p>
              <motion.div className="h-1 w-0 bg-brand-500 group-hover:w-full transition-all duration-500"></motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
