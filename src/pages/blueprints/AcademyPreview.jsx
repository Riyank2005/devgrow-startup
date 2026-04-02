import { useState } from "react";
import { motion } from "framer-motion";
import { 
  BookOpen, Video, FileText, Settings, User, 
  Search, Bell, ArrowLeft, Play, Globe, CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";

const AcademyPreview = () => {
  const courses = [
    { title: "Advanced React Mastery", duration: "12 Hours", instructor: "Dr. Smith", progress: "85%" },
    { title: "Full Stack Development", duration: "45 Hours", instructor: "Emily Chen", progress: "12%" },
    { title: "UI Architecture for Pros", duration: "8 Hours", instructor: "Jane Doe", progress: "99%" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans">
      
      {/* 🧭 Standalone Academy Navbar */}
      <nav className="h-20 bg-slate-50 border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-12">
            <Link to="/portfolio" className="text-slate-500 hover:text-slate-800 flex items-center gap-2 text-sm font-bold group">
               <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
               Exit Dashboard
            </Link>
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white text-xl">S</div>
               <span className="text-xl font-bold tracking-tight text-slate-900">Success Academy</span>
            </div>
        </div>

        <div className="flex items-center gap-8">
           <div className="hidden md:flex items-center bg-white border border-slate-200 px-4 py-2 rounded-lg gap-3">
              <Search size={18} className="text-slate-400" />
              <input type="text" placeholder="Search your courses..." className="bg-transparent outline-none text-sm w-48" />
           </div>
           <button className="p-3 bg-white border border-slate-200 rounded-full text-slate-500 relative">
              <Bell size={20} />
              <div className="absolute top-0 right-0 w-3 h-3 bg-indigo-500 border-2 border-white rounded-full"></div>
           </button>
           <div className="flex items-center gap-3 border-l border-slate-200 pl-8">
               <div className="text-right">
                  <p className="text-xs text-slate-400 font-bold uppercase">Student ID: 4521</p>
                  <p className="text-sm font-bold text-slate-900">Johnathan Doe</p>
               </div>
               <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">JD</div>
           </div>
        </div>
      </nav>

      {/* Main Study Area */}
      <main className="flex-1 container mx-auto px-8 py-12 flex flex-col gap-12">
         
         {/* Welcome & Continue Jumbotron */}
         <header className="bg-indigo-600 rounded-[2rem] p-12 text-white relative overflow-hidden group">
            <motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} transition={{ duration: 0.8 }} className="absolute bottom-0 left-0 h-1.5 bg-indigo-400"></motion.div>
            <div className="relative z-10">
               <p className="text-indigo-200 text-sm font-bold uppercase tracking-widest mb-4">Welcome back, Johnathan!</p>
               <h2 className="text-4xl font-bold mb-8 max-w-xl">You were studying: <span className="italic">Advanced React Mastery.</span></h2>
               <div className="flex gap-6">
                  <button className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-bold flex items-center gap-3 shadow-xl hover:scale-105 active:scale-95 transition-all">
                     <Play size={20} fill="currentColor" /> Continue Learning
                  </button>
                  <button className="px-8 py-4 bg-indigo-500 text-white rounded-xl font-bold flex items-center gap-3 border border-indigo-400 hover:bg-indigo-400 active:scale-95 transition-all">
                     View Schedule
                  </button>
               </div>
            </div>
            <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-1000">
               <BookOpen size={240} />
            </div>
         </header>

         {/* Course Grid */}
         <section>
            <div className="flex justify-between items-end mb-10">
               <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">My Enrolled Courses</h3>
                  <p className="text-slate-500">You have 3 active courses currently in progress.</p>
               </div>
               <button className="text-indigo-600 font-bold flex items-center gap-2 hover:underline">Browse All Catalog <ArrowLeft size={16} className="rotate-180" /></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {courses.map((course, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-2xl hover:border-indigo-100 transition-all group"
                  >
                     <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-500 mb-8 font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-indigo-100 transition-colors">
                        {i === 0 ? <Video /> : i === 1 ? <FileText /> : <Globe />}
                     </div>
                     <h4 className="text-xl font-bold mb-2 group-hover:text-indigo-600 transition-colors">{course.title}</h4>
                     <p className="text-slate-500 text-sm mb-6 flex items-center gap-5">
                        <span className="font-bold">{course.duration}</span> • <span className="opacity-60">{course.instructor}</span>
                     </p>
                     
                     <div className="space-y-4">
                        <div className="flex justify-between text-xs font-bold font-mono">
                           <span className="text-slate-400 uppercase tracking-widest">Progress</span>
                           <span className="text-indigo-600 italic">Course Completion: {course.progress}</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                           <div className="h-full bg-indigo-600" style={{ width: course.progress }}></div>
                        </div>
                     </div>
                  </motion.div>
                ))}
            </div>
         </section>

         {/* System Info Sidebar Section Overlay Mockup */}
         <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex gap-8 items-center">
               <div className="w-14 h-14 bg-white border border-emerald-100 rounded-2xl flex items-center justify-center text-emerald-500 shadow-xl shadow-emerald-500/10">
                  <CheckCircle size={32} />
               </div>
               <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-1">System Certified.</h4>
                  <p className="text-sm text-slate-500 italic uppercase tracking-widest font-bold">LMS Core Architecture Approved • DEV-2026</p>
               </div>
            </div>
            <p className="text-sm text-slate-500 max-w-sm text-center md:text-right">A high-performance student portal prototype built and customizable by DevGrow Agency for professional academies.</p>
         </div>

      </main>

      {/* Mock Footer for Academy */}
      <footer className="py-12 bg-slate-900 text-slate-400 text-center px-8 border-t border-slate-800">
         <p className="text-xs uppercase tracking-[0.4em] font-bold text-white mb-4">Success Academy Portal</p>
         <p className="text-[10px] uppercase font-bold italic tracking-widest leading-loose">DevGrow Blueprint Experience • Professional Learning Architecture • 2026</p>
      </footer>
    </div>
  );
};

export default AcademyPreview;
