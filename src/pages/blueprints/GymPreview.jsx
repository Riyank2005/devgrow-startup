import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, Activity, CreditCard, Calendar, ArrowLeft, 
  Search, Bell, Settings, MoreVertical, Plus, 
  TrendingUp, ArrowUpRight, ArrowDownRight, LayoutDashboard,
  UserPlus, UserCheck, ShieldCheck, X, Filter, Download
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

const GymPreview = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Mock Members Data
  const membersData = [
    { id: 1, name: "Arjun Sharma", plan: "Black", status: "Active", joined: "2024-01-10", email: "arjun@gmail.com" },
    { id: 2, name: "Priya Patel", plan: "Gold", status: "Expired", joined: "2023-11-25", email: "priya@gmail.com" },
    { id: 3, name: "Rajesh Kumar", plan: "Standard", status: "Active", joined: "2024-02-15", email: "rajesh@gmail.com" },
    { id: 4, name: "Sunita Singh", plan: "Black", status: "Active", joined: "2024-03-01", email: "sunita@gmail.com" },
    { id: 5, name: "Anil Kapoor", plan: "Gold", status: "Active", joined: "2024-03-05", email: "anil@gmail.com" },
  ];

  // Filtering Logic
  const filteredMembers = useMemo(() => {
    return membersData.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  const stats = [
    { label: "Total Members", value: "1,248", icon: Users, change: "+12.5%", trending: "up", color: "text-blue-500", bg: "bg-blue-600/10" },
    { label: "Daily Check-ins", value: "342", icon: UserCheck, change: "+5.2%", trending: "up", color: "text-emerald-500", bg: "bg-emerald-600/10" },
    { label: "Monthly Revenue", value: "₹84,250", icon: CreditCard, change: "-2.1%", trending: "down", color: "text-rose-500", bg: "bg-rose-600/10" },
    { label: "Staff on Duty", value: "8", icon: ShieldCheck, change: "0%", trending: "flat", color: "text-purple-500", bg: "bg-purple-600/10" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex overflow-hidden font-sans">
      
      {/* 🧭 SIDEBAR - Fully Interactive */}
      <aside className="hidden lg:flex flex-col w-72 h-screen border-r border-surface-800/30 bg-surface-950/20 backdrop-blur-xl p-8 gap-12 pt-12">
         <Link to="/" className="flex items-center gap-2 group mb-4">
              <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center font-bold text-xl group-hover:rotate-12 transition-transform duration-300">D</div>
              <span className="text-2xl font-display font-bold tracking-tight text-white">DevGrow</span>
         </Link>

         <nav className="flex flex-col gap-2">
            {[
              { id: "overview", icon: LayoutDashboard, label: "Overview" },
              { id: "members", icon: Users, label: "Members Management" },
              { id: "analytics", icon: Activity, label: "Deep Analytics" },
              { id: "billing", icon: CreditCard, label: "Payments" },
              { id: "settings", icon: Settings, label: "Dashboard Settings" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-400 font-medium",
                  activeTab === item.id ? "bg-brand-600 text-white shadow-lg shadow-brand-500/20" : "text-surface-500 hover:text-white hover:bg-surface-900"
                )}
              >
                <item.icon size={20} />
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
         </nav>

         <div className="mt-auto bg-surface-950/50 rounded-2xl p-6 border border-surface-800/50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-20 h-20 bg-brand-600/10 blur-3xl -z-10 group-hover:scale-150 transition-transform duration-700"></div>
            <h4 className="text-sm font-bold text-white mb-2">Upgrade to Enterprise</h4>
            <p className="text-xs text-surface-600 mb-4 leading-relaxed">Access biometric data & full-staff CRM.</p>
            <button className="w-full py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-lg text-xs font-bold transition-all">Go Pro</button>
         </div>
      </aside>

      {/* 🚀 MAIN CONTENT AREA */}
      <main className="flex-1 h-screen overflow-y-auto w-full dark-scrollbar relative">
         
         {/* 🔎 TOP NAVIGATION */}
         <header className="h-20 border-b border-surface-800/30 flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-40 w-full">
            <div className="flex items-center gap-4">
               <Link to="/portfolio" className="lg:hidden text-surface-500 hover:text-white transition-colors">
                  <ArrowLeft size={24} />
               </Link>
               <h1 className="text-lg font-bold font-display text-white uppercase tracking-widest hidden sm:block">FitLife Gym Dashboard</h1>
            </div>

            <div className="flex items-center gap-6">
               {/* Workable Search Filter */}
               <div className="relative group hidden md:block">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-600 group-focus-within:text-brand-500 transition-colors" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by member name..."
                    className="bg-surface-950 border border-surface-800 rounded-full py-2.5 pl-12 pr-6 text-sm focus:outline-none focus:border-brand-500 transition-all w-64 lg:w-80 placeholder:text-surface-800 text-white"
                  />
               </div>
               
               <div className="relative">
                  <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2.5 bg-surface-900 rounded-xl text-surface-400 hover:text-brand-500 border border-surface-800 transition-all active:scale-95"
                  >
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-brand-500 rounded-full ring-2 ring-background"></span>
                  </button>
                  <AnimatePresence>
                     {showNotifications && (
                       <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute right-0 mt-4 w-72 bg-surface-900 border border-surface-800 rounded-2xl shadow-2xl p-6 z-50">
                          <h4 className="text-sm font-bold text-white mb-4">Unread Alerts</h4>
                          <div className="space-y-4">
                             <div className="flex gap-3 text-xs">
                                <div className="w-1.5 h-1.5 bg-brand-500 rounded-full mt-1"></div>
                                <p className="text-surface-400 leading-normal"><span className="text-white font-bold">Arjun Sharma</span> plan expires in 2 days.</p>
                             </div>
                             <div className="flex gap-3 text-xs">
                                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1"></div>
                                <p className="text-surface-400 leading-normal">System backup successful.</p>
                             </div>
                          </div>
                       </motion.div>
                     )}
                  </AnimatePresence>
               </div>
               
               <div className="flex items-center gap-3 pl-6 border-l border-surface-800/50">
                  <div className="text-right hidden sm:block">
                     <p className="text-[10px] font-bold text-surface-500 uppercase tracking-widest">Master Admin</p>
                     <p className="text-xs text-white font-bold">John Doe</p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-brand-600 font-bold flex items-center justify-center text-white ring-4 ring-brand-600/10">JD</div>
               </div>
            </div>
         </header>

         {/* 💎 TAB CONTENT - Overview */}
         <AnimatePresence mode="wait">
           {activeTab === "overview" && (
             <motion.div key="overview" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-8 space-y-10">
                {/* Header Actions */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                   <div>
                      <h2 className="text-3xl font-bold font-display text-white mb-1">Morning Overview</h2>
                      <p className="text-surface-500 text-sm italic tracking-widest">Real-time gym performance matrix.</p>
                   </div>
                   <div className="flex gap-4 w-full md:w-auto">
                      <button className="flex-1 md:flex-none btn-secondary !py-3 flex items-center gap-2">
                         <Filter size={18} /> Filters
                      </button>
                      <button onClick={() => setShowModal(true)} className="flex-1 md:flex-none btn-primary !py-3 !px-6 flex items-center gap-2 group">
                         <UserPlus size={18} className="group-hover:rotate-12 transition-transform" /> 
                         <span>New Member</span>
                      </button>
                   </div>
                </div>

                {/* Metric Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                   {stats.map((stat, i) => (
                     <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card hover:bg-surface-950/40 p-10 flex flex-col justify-between group cursor-pointer border-brand-500/0 hover:border-brand-500/20">
                        <div className="flex justify-between items-center mb-10">
                           <div className={cn("p-4 rounded-2xl border border-surface-800 transition-transform group-hover:scale-110 duration-500", stat.bg, stat.color)}>
                              <stat.icon size={28} />
                           </div>
                           <div className={cn("px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1", stat.trending === "up" ? "text-emerald-400 bg-emerald-400/10" : stat.trending === "down" ? "text-rose-400 bg-rose-400/10" : "text-surface-400 bg-surface-400/10")}>
                              {stat.trending === "up" ? <ArrowUpRight size={12} /> : stat.trending === "down" ? <ArrowDownRight size={12} /> : null}
                              {stat.change}
                           </div>
                        </div>
                        <div>
                           <p className="text-4xl font-display font-bold text-white mb-1">{stat.value}</p>
                           <p className="text-xs text-surface-600 font-bold uppercase tracking-[0.2em]">{stat.label}</p>
                        </div>
                     </motion.div>
                   ))}
                </div>

                {/* Dashboard Main Visuals */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                   
                   {/* 📋 Member Management Table */}
                   <div className="xl:col-span-2 glass-card !p-0 overflow-hidden flex flex-col bg-surface-950/20 backdrop-blur-md">
                      <div className="p-8 border-b border-surface-800/50 flex justify-between items-center bg-surface-950/40">
                         <h3 className="text-xl font-bold font-display text-white">Live Member List</h3>
                         <div className="flex gap-4">
                            <button className="p-2 border border-surface-800 rounded-lg text-surface-500 hover:text-white transition-colors"><Download size={16} /></button>
                            <button className="p-2 border border-surface-800 rounded-lg text-surface-500 hover:text-white transition-colors"><Filter size={16} /></button>
                         </div>
                      </div>
                      <div className="overflow-x-auto">
                         <table className="w-full text-left">
                            <thead className="bg-surface-900/30">
                               <tr className="border-b border-surface-800">
                                 <th className="px-8 py-5 text-xs font-bold text-surface-600 uppercase tracking-widest">Identity</th>
                                 <th className="px-8 py-5 text-xs font-bold text-surface-600 uppercase tracking-widest">Plan Tier</th>
                                 <th className="px-8 py-5 text-xs font-bold text-surface-600 uppercase tracking-widest">Status</th>
                                 <th className="px-8 py-5 text-xs font-bold text-surface-600 uppercase tracking-widest">Join Date</th>
                                 <th className="px-8 py-5"></th>
                               </tr>
                            </thead>
                            <tbody>
                               {filteredMembers.map((member) => (
                                 <motion.tr layout key={member.id} className="border-b border-surface-800/30 hover:bg-brand-500/5 transition-colors group">
                                   <td className="px-8 py-6">
                                     <div className="flex items-center gap-4">
                                       <div className="w-10 h-10 rounded-xl bg-surface-900 border border-surface-800 flex items-center justify-center text-brand-500 font-bold">
                                          {member.name.charAt(0)}
                                       </div>
                                       <div>
                                          <p className="text-sm font-bold text-white group-hover:text-brand-500 transition-colors">{member.name}</p>
                                          <p className="text-[10px] text-surface-600 font-medium">{member.email}</p>
                                       </div>
                                     </div>
                                   </td>
                                   <td className="px-8 py-6">
                                      <span className={cn("px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ring-1", member.plan === "Black" ? "ring-purple-500/30 text-purple-400 bg-purple-500/5" : member.plan === "Gold" ? "ring-yellow-500/30 text-yellow-500 bg-yellow-500/5" : "ring-surface-500/30 text-surface-400 bg-surface-500/5")}>
                                         {member.plan}
                                      </span>
                                   </td>
                                   <td className="px-8 py-6">
                                      <div className="flex items-center gap-2.5">
                                         <div className={cn("w-2 h-2 rounded-full", member.status === "Active" ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : "bg-rose-500 shadow-[0_0_8px_#f43f5e]")}></div>
                                         <span className={cn("text-[10px] font-bold uppercase", member.status === "Active" ? "text-emerald-500" : "text-rose-500")}>{member.status}</span>
                                      </div>
                                   </td>
                                   <td className="px-8 py-6 text-xs font-bold text-surface-500">{member.joined}</td>
                                   <td className="px-8 py-6 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                                      <button className="text-surface-600 hover:text-white"><MoreVertical size={20} /></button>
                                    </td>
                                 </motion.tr>
                               ))}
                               {filteredMembers.length === 0 && (
                                 <tr><td colSpan="5" className="px-8 py-20 text-center text-surface-600 italic">No search results for &quot;{searchQuery}&quot;</td></tr>
                               )}
                            </tbody>
                         </table>
                      </div>
                   </div>

                   {/* 📈 Sidebar Stats Dashboard */}
                   <div className="space-y-8">
                      <div className="glass-card !p-8 bg-surface-950/40 relative group overflow-hidden">
                         <div className="absolute top-0 right-0 p-10 text-brand-600/5 group-hover:rotate-12 transition-transform duration-700"><TrendingUp size={140} /></div>
                         <h3 className="text-lg font-bold font-display text-white mb-8 border-b border-surface-800 pb-4">Live Performance</h3>
                         <div className="space-y-10">
                            <div className="space-y-4">
                               <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-surface-500">
                                  <span>Peak Activity</span>
                                  <span className="text-brand-500">89.4% Capacity</span>
                               </div>
                               <div className="h-2.5 w-full bg-surface-900/50 rounded-full overflow-hidden border border-surface-800">
                                  <motion.div initial={{ width: 0 }} animate={{ width: "89.4%" }} transition={{ duration: 2 }} className="h-full bg-brand-600 shadow-[0_0_20px_rgba(139,92,246,0.3)]"></motion.div>
                               </div>
                            </div>
                            <div className="space-y-4">
                               <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-surface-500">
                                  <span>New Sales Lead</span>
                                  <span className="text-emerald-500">+12% Target</span>
                               </div>
                               <div className="h-2.5 w-full bg-surface-900/50 rounded-full overflow-hidden border border-surface-800">
                                  <motion.div initial={{ width: 0 }} animate={{ width: "72%" }} transition={{ duration: 2, delay: 0.5 }} className="h-full bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.3)]"></motion.div>
                               </div>
                            </div>
                         </div>
                      </div>

                      <div className="glass-card bg-brand-600 !p-10 border-none relative group cursor-pointer shadow-2xl shadow-brand-500/20">
                          <div className="absolute inset-0 bg-gradient-to-br from-brand-500 to-brand-700 opacity-90"></div>
                          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-duration-700"></div>
                          <div className="relative">
                             <h4 className="text-2xl font-bold font-display text-white mb-3 tracking-tight">Need Enterprise Access?</h4>
                             <p className="text-brand-100 text-sm mb-10 leading-relaxed max-w-[200px]">Unlock global gym network sync and staff management APIs.</p>
                             <button className="w-full py-4 bg-white text-brand-600 text-sm font-bold rounded-xl transition-all active:scale-95 shadow-xl shadow-brand-700/50">Contact Sales Team</button>
                          </div>
                      </div>
                   </div>
                </div>
             </motion.div>
           )}
           
           {activeTab !== "overview" && (
              <motion.div key="fallback" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-[calc(100vh-80px)] flex flex-col items-center justify-center p-20 text-center">
                  <div className="w-24 h-24 bg-surface-900 rounded-3xl flex items-center justify-center text-surface-700 border border-surface-800 mb-8"><Activity size={48} /></div>
                  <h2 className="text-4xl font-display font-bold text-white mb-4">Module: <span className="capitalize text-brand-500 italic">{activeTab}</span></h2>
                  <p className="max-w-md text-surface-500 text-lg">Detailed {activeTab} analytics and management tools are 100% customizable based on your startup&apos;s specific backend complexity.</p>
                  <button onClick={() => setActiveTab("overview")} className="mt-10 btn-secondary flex items-center gap-2"><ArrowLeft size={18} /> Return to Home</button>
              </motion.div>
           )}
         </AnimatePresence>

         {/* 🔔 WORKABLE MODAL SYSTEM */}
         <AnimatePresence>
            {showModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)} className="absolute inset-0 bg-background/80 backdrop-blur-xl"></motion.div>
                 <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="relative bg-surface-950 border border-surface-800 rounded-[2.5rem] p-12 max-w-xl w-full shadow-2xl">
                    <button onClick={() => setShowModal(false)} className="absolute top-8 right-8 text-surface-500 hover:text-white"><X size={24} /></button>
                    <h3 className="text-3xl font-bold font-display text-white mb-2">Register <span className="gradient-text italic">New Member</span></h3>
                    <p className="text-surface-500 mb-10 text-sm">Fill in the identity details to register a new gym membership.</p>
                    
                    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setShowModal(false); }}>
                       <div className="space-y-2">
                          <label className="text-[10px] font-bold text-surface-500 uppercase tracking-widest pl-1">Full Member Name</label>
                          <input type="text" placeholder="e.g. Michael Smith" className="w-full bg-surface-900 border border-surface-800 rounded-xl p-4 text-white focus:border-brand-500 transition-all outline-none" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-bold text-surface-500 uppercase tracking-widest pl-1">Email Address</label>
                          <input type="email" placeholder="client@example.com" className="w-full bg-surface-900 border border-surface-800 rounded-xl p-4 text-white focus:border-brand-500 transition-all outline-none" />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                             <label className="text-[10px] font-bold text-surface-500 uppercase tracking-widest pl-1">Select Plan</label>
                             <select className="w-full bg-surface-900 border border-surface-800 rounded-xl p-4 text-white focus:border-brand-500 transition-all outline-none">
                                <option>Gold Plan</option>
                                <option>Black Plan</option>
                                <option>Standard</option>
                             </select>
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-bold text-surface-500 uppercase tracking-widest pl-1">Gender</label>
                             <select className="w-full bg-surface-900 border border-surface-800 rounded-xl p-4 text-white focus:border-brand-500 transition-all outline-none">
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                             </select>
                          </div>
                       </div>
                       <button className="w-full btn-primary !py-5 text-lg font-bold mt-4 shadow-2xl shadow-brand-500/20">Finalize Registration</button>
                    </form>
                 </motion.div>
              </div>
            )}
         </AnimatePresence>

      </main>
    </div>
  );
};

export default GymPreview;
