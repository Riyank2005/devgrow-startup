import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Search, Menu, Heart, ArrowLeft, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

const EcoStorePreview = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const products = [
    { title: "Organic Cotton Tee", price: "₹1,299", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400" },
    { title: "Recycled Denim", price: "₹3,499", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=400" },
    { title: "Hemp Canvas Tote", price: "₹899", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400" },
    { title: "Bamboo Sunglasses", price: "₹2,100", image: "https://images.unsplash.com/photo-1511499767390-91f99f73948c?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] font-sans selection:bg-black selection:text-white">
      {/* 🛍️ Minimalist Shop Navbar */}
      <nav className="h-20 px-8 lg:px-16 flex items-center justify-between border-b border-black/5 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-8">
           <Menu size={24} className="cursor-pointer" />
           <Link to="/portfolio" className="text-xs uppercase tracking-widest font-bold hover:text-indigo-600 flex items-center gap-2 group">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Exit Shop
           </Link>
        </div>
        
        <h1 className="text-2xl font-serif italic font-bold tracking-tight">EcoStore.</h1>

        <div className="flex items-center gap-6">
           <Search size={20} className="cursor-pointer" />
           <div className="relative">
              <ShoppingBag size={20} className="cursor-pointer" />
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-black text-white text-[8px] flex items-center justify-center rounded-full font-bold">2</span>
           </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-[80vh] overflow-hidden">
         <img 
           src="https://images.unsplash.com/photo-1534653299134-96a171b61581?auto=format&fit=crop&q=80&w=2000" 
           className="w-full h-full object-cover"
           alt="Hero"
         />
         <div className="absolute inset-0 bg-black/10"></div>
         <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-white text-xs uppercase tracking-[0.4em] mb-6">Summer Collection 2026</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-8xl font-serif text-white mb-10 italic">Purely Organic.</motion.h2>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
               <button className="px-10 py-4 bg-white text-black text-xs uppercase font-bold tracking-widest hover:bg-black hover:text-white transition-all shadow-2xl">Shop The Edit</button>
            </motion.div>
         </div>
      </header>

      {/* Shop Category Filter */}
      <section className="py-24 px-8 lg:px-16">
         <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
               <h3 className="text-3xl font-serif mb-6">Curated Essentials</h3>
               <div className="flex gap-8">
                  {["All", "Apparel", "Accessories", "Living"].map(cat => (
                    <button 
                      key={cat} 
                      onClick={() => setActiveCategory(cat)}
                      className={cn("text-[10px] uppercase tracking-[0.2em] pb-2 border-b-2 transition-all block", activeCategory === cat ? "border-black font-bold text-black" : "border-transparent text-gray-400")}
                    >
                      {cat}
                    </button>
                  ))}
               </div>
            </div>
            <p className="text-gray-400 text-sm max-w-xs italic leading-relaxed text-right md:text-left">Sustainable craftsmanship meeting contemporary minimalist aesthetics for the modern home.</p>
         </div>

         {/* Product Grid */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {products.map((product, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden mb-6 relative bg-gray-100">
                   <img src={product.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={product.title} />
                   <div className="absolute top-4 right-4 p-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm"><Heart size={16} /></div>
                   <button className="absolute bottom-0 left-0 right-0 py-5 bg-black text-white text-[10px] uppercase font-bold tracking-[0.2em] translate-y-full group-hover:translate-y-0 transition-transform duration-500">Quick Add +</button>
                </div>
                <div className="flex justify-between items-start pt-2">
                   <div>
                      <h4 className="text-sm font-medium mb-1 group-hover:text-gray-600 transition-colors">{product.title}</h4>
                      <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{product.price}</p>
                   </div>
                </div>
              </motion.div>
            ))}
         </div>
      </section>

      {/* Section Divider Concept */}
      <section className="bg-black py-40 px-8 text-center text-white">
         <motion.h4 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-4xl lg:text-7xl font-serif italic mb-10 max-w-4xl mx-auto leading-tight">Committed to <span className="text-gray-400">Environmentally</span> conscious production.</motion.h4>
         <button className="text-xs uppercase tracking-[0.5em] pb-2 border-b border-white hover:text-gray-300 transition-colors">Our Sustainability Manifesto</button>
      </section>

      {/* Mock Footer for Shop */}
      <footer className="py-24 px-8 bg-[#faf9f6] flex flex-col items-center gap-12">
         <div className="flex gap-12 text-[10px] uppercase tracking-[0.3em] font-bold">
            <a href="#" className="hover:text-gray-500">Collection</a>
            <a href="#" className="hover:text-gray-500">Sustainability</a>
            <a href="#" className="hover:text-gray-500">Contact</a>
         </div>
         <div className="flex flex-col items-center gap-4">
            <span className="text-3xl font-serif italic font-bold">EcoStore.</span>
         </div>
         <p className="text-[10px] text-gray-400 uppercase tracking-widest text-center leading-loose">DevGrow Blueprint Experience • Professional E-commerce Architecture • 2026</p>
      </footer>
    </div>
  );
};

export default EcoStorePreview;
