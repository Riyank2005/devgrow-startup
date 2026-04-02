import { Link } from "react-router-dom";
import { Instagram, Linkedin, Twitter, Facebook, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="pt-32 pb-12 bg-background border-t border-surface-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Info */}
          <div className="lg:col-span-2 flex flex-col gap-8 max-w-md">
             <Link to="/" className="flex items-center gap-2 group">
              <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center font-bold text-2xl group-hover:rotate-12 transition-transform duration-300">
                D
              </div>
              <span className="text-3xl font-display font-bold tracking-tight text-white">
                DevGrow
              </span>
            </Link>
            <p className="text-surface-500 text-lg leading-relaxed">
              We empower local businesses with world-class digital solutions. Scale your business, boost your sales, and grow your brand with DevGrow.
            </p>

          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:col-span-2 gap-12">
             <div className="space-y-6">
                <h4 className="font-bold text-white uppercase tracking-widest text-xs">Pages</h4>
                <ul className="space-y-4">
                  {["Home", "About", "Services", "Portfolio", "Pricing", "Contact"].map((link) => (
                    <li key={link}>
                      <Link to={link === "Home" ? "/" : `/${link.toLowerCase()}`} className="text-surface-500 hover:text-brand-500 transition-colors">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
             </div>

             <div className="space-y-6 col-span-2 md:col-span-1 lg:col-span-2">
                <h4 className="font-bold text-white uppercase tracking-widest text-xs">Stay Updated</h4>
                <p className="text-sm text-surface-500 mb-6">Join our newsletter to get digital growth tips for your local business.</p>
                <p className="text-surface-500 text-sm leading-relaxed max-w-[240px]">
                  Mehsana, Gujarat, India<br />
                  <a href="mailto:riyank05@gmail.com" className="hover:text-brand-500 transition-colors">riyank05@gmail.com</a>
                </p>
                <div className="pt-2">
                  <a href="tel:+919104931797" className="text-white font-bold text-lg hover:text-brand-500 transition-colors">+91 91049 31797</a>
                </div>
                <form className="relative group max-w-sm">
                   <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-surface-900 border border-surface-800 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-brand-500 transition-all duration-300 text-sm"
                  />
                  <button className="absolute right-2 top-2 h-10 w-10 bg-brand-600 rounded-lg flex items-center justify-center hover:bg-brand-500 transition-colors">
                     <ArrowRight size={18} />
                  </button>
                </form>
             </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-surface-800/30 gap-8">
           <p className="text-sm text-surface-600 font-medium">© 2024 DevGrow Digital Solutions. Built with passion for local startups.</p>
           <div className="flex gap-8 text-xs font-bold text-surface-600 uppercase tracking-widest">
              <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
