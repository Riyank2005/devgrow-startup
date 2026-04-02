import { Check, Zap, Sparkles, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "9,999",
    description: "Ideal for small local shops and personal websites.",
    features: [
      "Custom 5-page Website",
      "Mobile Responsive Design",
      "Basic SEO Setup",
      "Free Domain (1 Year)",
      "SSL Certificate",
      "3-Day Support",
    ],
    icon: Zap,
    cta: "Start Small",
    popular: false,
  },
  {
    name: "Business",
    price: "24,999",
    description: "The complete digital setup for growing businesses.",
    features: [
      "Custom 10-page Website",
      "E-commerce (Up to 20 Products)",
      "High-Level SEO Strategy",
      "Google Business Profile Setup",
      "Free Domain & Hosting (1 Year)",
      "Priority Email Support",
    ],
    icon: Sparkles,
    cta: "Choose Best Seller",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "49,999",
    description: "Premium digital experience for maximum results.",
    features: [
      "Unlimited Custom Pages",
      "Full E-commerce Solution",
      "Advanced Lead Gen Dashboard",
      "Content Strategy Training",
      "Dedicated Project Manager",
      "Lifetime 24/7 Hosting Support",
    ],
    icon: Building2,
    cta: "Go Elite",
    popular: false,
  }
];

const Pricing = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight">Our <span className="gradient-text italic">Pricing Plans</span></h2>
          <p className="text-surface-400 text-lg md:text-xl max-w-2xl mx-auto">
            Transparent and value-driven pricing for every stage of your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-10 flex flex-col relative ${plan.popular ? "border-brand-500/50 shadow-2xl shadow-brand-500/10" : ""}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 py-2 px-6 bg-brand-600 font-bold text-xs uppercase tracking-widest text-white rounded-bl-3xl">
                  Best Value
                </div>
              )}
              
              <div className="mb-6">
                <plan.icon size={42} className={plan.popular ? "text-brand-500" : "text-surface-400"} />
              </div>
              <h3 className="text-2xl font-bold font-display text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold text-white tracking-tighter">₹{plan.price}</span>
                <span className="text-surface-500 text-sm">/one-time</span>
              </div>
              <p className="text-surface-400 text-sm mb-8">{plan.description}</p>
              
              <ul className="flex-1 space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-surface-200">
                    <Check size={18} className="text-brand-500 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link
                to="/contact"
                state={{ plan: plan.name }}
                className={`py-3.5 flex items-center justify-center rounded-xl font-bold transition-all duration-300 ${
                  plan.popular ? "bg-brand-600 hover:bg-brand-500 text-white shadow-lg active:scale-95" : "bg-surface-900 border border-surface-800 hover:bg-surface-800 text-white active:scale-95"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
