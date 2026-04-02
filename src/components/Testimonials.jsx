import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Owner, FitLife Gym Mumbai",
    content: "DevGrow transformed our local gym's booking process. Our online memberships increased by 40% in just two months. The design is stunning and truly world-class.",
    rating: 5,
  },
  {
    name: "Sunita Verma",
    role: "Founder, Success Coaching Academy",
    content: "We needed a website that looked premium for our high-end coaching. DevGrow delivered exactly that. Highly professional and always available for support.",
    rating: 5,
  },
  {
    name: "Arjun Singh",
    role: "CEO, EcoStore Boutique",
    content: "I've worked with many agencies, but none have the eye for detail like DevGrow. Our e-commerce sales have reached new heights since the launch.",
    rating: 5,
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight">Our <span className="gradient-text italic">Happy Clients</span></h2>
          <p className="text-surface-400 text-lg md:text-xl max-w-2xl mx-auto">
            Real stories from business owners who scaled their brands with DevGrow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card flex flex-col items-center text-center p-12"
            >
              <div className="mb-6 text-brand-600/30">
                <Quote size={48} fill="currentColor" />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                   <Star key={i} size={18} className="text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              <p className="text-lg text-surface-200 leading-relaxed italic mb-8">
                &quot;{testimonial.content}&quot;
              </p>

              <div className="space-y-1">
                <p className="font-bold font-display text-white text-xl">{testimonial.name}</p>
                <p className="text-brand-500 text-sm font-semibold uppercase tracking-widest">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
