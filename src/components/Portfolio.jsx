import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Code, Layout, ShoppingBag, Stethoscope, Heart, Plus } from "lucide-react";

const projects = [
  {
    title: "FitLife Gym Dashboard",
    category: "Web Application",
    desc: "A custom membership portal for a local gym chain with automated billing and workout tracking.",
    icon: Code,
    color: "bg-blue-600",
  },
  {
    title: "EcoStore Boutique",
    category: "E-Commerce",
    desc: "A high-end minimalist store for a local jewelry shop with a custom checkout experience.",
    icon: ShoppingBag,
    color: "bg-emerald-600",
  },
  {
    title: "Success Academy Portal",
    category: "Education Platform",
    desc: "An interactive learning management system for a coaching class with online test features.",
    icon: Layout,
    color: "bg-purple-600",
  },
  {
    title: "DentalCare Portfolio",
    category: "Business Site",
    desc: "Premium website for a local dental clinic with an integrated appointment booking system.",
    icon: Heart,
    color: "bg-rose-600",
  }
];

const Portfolio = ({ limit = 0 }) => {
  const displayedProjects = limit > 0 ? projects.slice(0, limit) : projects;

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight">Project <span className="gradient-text italic">Blueprints</span></h2>
            <p className="text-surface-400 text-lg md:text-xl">
              Don't have a vision yet? Choose from our curated high-end blueprints and we'll customize them for your brand.
            </p>
          </div>
          <Link
            to="/portfolio"
            className="flex items-center gap-2 text-brand-500 font-bold group motion-safe:hover:translate-x-2 transition-transform duration-300"
          >
            Explore All Concepts
            <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform duration-300" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {displayedProjects.map((project, i) => {
            let blueprintRoute = "/portfolio";
            if (project.title.includes("FitLife")) blueprintRoute = "/blueprints/gym";
            if (project.title.includes("EcoStore")) blueprintRoute = "/blueprints/store";
            if (project.title.includes("Success Academy")) blueprintRoute = "/blueprints/academy";
            if (project.title.includes("DentalCare")) blueprintRoute = "/blueprints/clinic";

            return (
              <Link
                key={project.title}
                to={blueprintRoute}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card !p-0 group relative cursor-pointer h-full overflow-hidden"
                >
                  <div className="aspect-[16/10] bg-surface-900 flex items-center justify-center p-12 transition-transform duration-700 group-hover:scale-105">
                     <div className={`w-28 h-28 rounded-[2rem] ${project.color} flex items-center justify-center text-white shadow-2xl group-hover:rotate-12 transition-all duration-500`}>
                        <project.icon size={48} />
                     </div>
                  </div>
                  <div className="p-8 space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-xs uppercase tracking-[0.2em] font-bold text-brand-500">{project.category}</span>
                      <div className="w-10 h-10 rounded-full bg-surface-900 flex items-center justify-center group-hover:bg-brand-600 transition-colors">
                         <ArrowUpRight size={18} />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold font-display text-white">{project.title}</h3>
                    <p className="text-surface-500 text-sm leading-relaxed">{project.desc}</p>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
