import { motion } from "framer-motion";
import profileImage from "../assets/Dixit.png";

export default function AboutUs() {
  return (
    <main className="min-h-screen pt-40 pb-24 px-6 overflow-hidden relative bg-white">
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-indigo-500/5 rounded-full blur-[140px] -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-violet-500/5 rounded-full blur-[140px] -z-10" />

      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="glass-card rounded-[3.5rem] overflow-hidden flex flex-col lg:flex-row border-white/50"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Left Side - Profile Image Section */}
          <div className="lg:w-2/5 relative p-8 lg:p-14">
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-slate-50 shadow-xl shadow-indigo-500/10 p-4 group">
              <img
                src={profileImage}
                alt="Dixit Desai"
                className="w-full h-full object-cover rounded-[2rem] grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 right-8 p-4 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 transform translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                <p className="text-white text-[10px] font-extrabold uppercase tracking-widest text-center">Software Engineer</p>
              </div>
            </div>

            {/* Stats Overlay */}
            <div className="mt-12 flex flex-wrap gap-6">
              {[
                { label: "Years Exp", value: "1.5+", color: "text-indigo-600", bg: "bg-indigo-50" },
                { label: "Projects", value: "15+", color: "text-violet-600", bg: "bg-violet-50" }
              ].map((stat, i) => (
                <div key={i} className={`${stat.bg} border border-white p-6 rounded-3xl flex-1 text-center shadow-lg shadow-slate-200/50`}>
                  <span className={`block text-3xl font-black ${stat.color} mb-1 tracking-tight`}>{stat.value}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-extrabold">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - About Content */}
          <div className="lg:w-3/5 p-10 lg:p-20 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <span className="text-indigo-600 font-extrabold tracking-[0.2em] text-xs uppercase mb-6 block">My Journey</span>
              <h2 className="text-4xl lg:text-6xl font-extrabold mb-10 leading-tight text-slate-900 tracking-tight">
                The Story of <br /><span className="text-gradient">Dixit Desai</span>
              </h2>

              <div className="space-y-8 text-slate-500 text-lg leading-relaxed font-medium">
                <p>
                  A dedicated <span className="text-slate-900 font-extrabold underline underline-offset-8 decoration-indigo-500/30">Software Engineer</span> focused on creating high-impact digital products. I specialize in turning complex requirements into elegant, high-performance web applications.
                </p>
                <p>
                  From mastering the <span className="text-slate-900 font-extrabold">MERN Stack</span> to architecting robust <span className="text-slate-900 font-extrabold">Python/Django</span> solutions, I approach every project with a commitment to visual excellence and technical rigor.
                </p>

                <div className="pt-10 border-t border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-px bg-indigo-600" />
                    <h3 className="text-slate-900 font-extrabold text-sm uppercase tracking-[0.2em]">The Vision</h3>
                  </div>
                  <p className="pl-8 border-l-4 border-indigo-500/20 italic text-slate-700 font-bold text-xl leading-relaxed">
                    &quot;I bridge the gap between complex engineering and human-centric design, building tools that empower and inspire.&quot;
                  </p>
                </div>

                <div className="pt-12">
                  <motion.a
                    href="/projects"
                    className="btn-premium-grad py-4 px-12 text-sm"
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Explore Portfolio
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
