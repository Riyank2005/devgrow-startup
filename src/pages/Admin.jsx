import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Calendar, MessageSquare, RefreshCw } from "lucide-react";

const Admin = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSubmissions = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/submissions");
      if (!response.ok) throw new Error("Failed to fetch leads");
      const data = await response.json();
      setSubmissions(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Could not connect to the backend server. Make sure it's running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 tracking-tight">Admin <span className="gradient-text italic">Dashboard</span></h1>
            <p className="text-surface-400 text-lg">Manage and view all your incoming startup leads.</p>
          </div>
          <button 
            onClick={fetchSubmissions}
            className="btn-secondary !py-3 flex items-center gap-2"
          >
            <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
            Refresh Leads
          </button>
        </div>

        {error && (
          <div className="glass-card border-red-500/30 bg-red-500/5 p-8 text-center mb-12">
            <p className="text-red-400 font-bold">{error}</p>
          </div>
        )}

        {loading && submissions.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-card h-64 animate-pulse bg-surface-900/50"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {submissions.map((lead, i) => (
              <motion.div
                key={lead._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card hover:border-brand-500/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6 pt-2">
                   <div className="w-12 h-12 rounded-xl bg-brand-600/10 flex items-center justify-center text-brand-500">
                     <User size={24} />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold font-display text-white">{lead.name}</h3>
                     <p className="text-xs text-surface-500 uppercase tracking-widest font-bold flex items-center gap-2">
                       <Calendar size={12} />
                       {new Date(lead.createdAt).toLocaleDateString()}
                     </p>
                   </div>
                </div>

                <div className="space-y-4 mb-8">
                   <div className="flex items-center gap-3 text-surface-400 text-sm">
                      <Mail size={16} className="text-brand-500" />
                      {lead.email}
                   </div>
                   <div className="flex items-center gap-3 text-surface-400 text-sm">
                      <Phone size={16} className="text-brand-500" />
                      {lead.phone}
                   </div>
                </div>

                <div className="pt-6 border-t border-surface-800">
                   <p className="text-xs text-surface-500 uppercase font-bold mb-3 flex items-center gap-2">
                     <MessageSquare size={12} />
                     Project Description
                   </p>
                   <p className="text-surface-300 text-sm leading-relaxed italic line-clamp-3">
                     &quot;{lead.message}&quot;
                   </p>
                </div>
              </motion.div>
            ))}
            {submissions.length === 0 && !loading && (
              <div className="col-span-full py-20 text-center glass-card">
                 <p className="text-surface-500 text-lg italic">No leads found yet. Keep marketing your startup!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
