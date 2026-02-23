import { motion } from "framer-motion";
import { FaCalendarAlt, FaCode, FaLightbulb } from "react-icons/fa";
import mernJourney from "../assets/MERN-Stack-Journy.jpg";
import pythonJourney from "../assets/python-django.jpg";

export default function SuccessStory() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden bg-white">
      {/* Background Blurs */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-violet-500/5 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="flex flex-col items-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-indigo-600 font-extrabold tracking-[0.2em] text-xs uppercase mb-4">Milestones</span>
          <h1 className="text-4xl md:text-7xl font-extrabold mb-6 text-slate-900 text-center tracking-tight">
            My <span className="text-gradient">Success Story</span>
          </h1>
          <div className="w-20 h-1.5 bg-slate-900 rounded-full mb-10" />
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl text-center font-medium leading-relaxed">
            A chronicle of growth, challenges, and the continuous pursuit of excellence in software development.
          </p>
        </motion.div>

        <div className="space-y-32">
          {/* MERN Section */}
          <section className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div
              className="lg:w-1/2 space-y-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
                  <FaCode size={28} />
                </div>
                <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">The MERN Odyssey</h2>
              </div>
              <p className="text-slate-500 text-xl font-medium leading-relaxed">
                In <span className="text-indigo-600 font-extrabold underline underline-offset-8 decoration-indigo-500/20">January 2024</span>, I embarked on a transformative journey with the MERN stack. What started as daunting backend concepts evolved into a mastery of full-stack architecture.
              </p>
              <div className="glass-card p-10 rounded-[2.5rem] border-white/50">
                <p className="text-slate-700 italic font-bold text-lg leading-relaxed">&quot;Debugging was initially a hurdle, but it became the catalyst for deep learning. Building real-world projects turned frustration into expertise.&quot;</p>
              </div>
            </motion.div>
            <motion.div
              className="lg:w-1/2 relative group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-slate-50 shadow-2xl shadow-indigo-500/10 p-4 rounded-[3rem] border border-white">
                <img
                  src={mernJourney}
                  alt="MERN Stack Journey"
                  className="w-full h-[450px] object-cover rounded-[2.2rem] grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
              </div>
            </motion.div>
          </section>

          {/* Python Section */}
          <section className="flex flex-col lg:flex-row-reverse items-center gap-20">
            <motion.div
              className="lg:w-1/2 space-y-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-violet-50 flex items-center justify-center text-violet-600 shadow-sm border border-violet-100">
                  <FaLightbulb size={28} />
                </div>
                <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Python Horizon</h2>
              </div>
              <p className="text-slate-500 text-xl font-medium leading-relaxed">
                By <span className="text-violet-600 font-extrabold underline underline-offset-8 decoration-violet-500/20">August 2024</span>, I expanded my technical horizon to Python and Django. Navigating through CRM patterns and complex ORM relationships deepened my understanding of scalable backend ecosystems.
              </p>
              <div className="glass-card p-10 rounded-[2.5rem] border-white/50">
                <p className="text-slate-700 italic font-bold text-lg leading-relaxed">&quot;Integrating diverse technologies allowed me to see the bigger picture of software engineering—where logic meets scalability.&quot;</p>
              </div>
            </motion.div>
            <motion.div
              className="lg:w-1/2 relative group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="bg-slate-50 shadow-2xl shadow-violet-500/10 p-4 rounded-[3rem] border border-white">
                <img
                  src={pythonJourney}
                  alt="Python Django Journey"
                  className="w-full h-[450px] object-cover rounded-[2.2rem] grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
              </div>
            </motion.div>
          </section>

          {/* New Timeline Section */}
          <section className="pt-20">
            <div className="flex flex-col items-center mb-16">
              <span className="text-rose-600 font-extrabold tracking-[0.2em] text-xs uppercase mb-4">Timeline</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Key Milestones</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { date: "Jan 2024", task: "Began MERN Journey", color: "indigo" },
                { date: "Jun 2024", task: "Fullstack Deployment", color: "emerald" },
                { date: "Aug 2024", task: "Django Core Architecture", color: "violet" },
                { date: "Present", task: "Scaling Digital Products", color: "rose" }
              ].map((milestone, i) => (
                <motion.div
                  key={i}
                  className="glass-card p-10 rounded-[2.5rem] group relative overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-${milestone.color}-500/5 rounded-bl-[4rem] group-hover:scale-110 transition-transform duration-500`} />
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.2em]">{milestone.date}</span>
                  <h4 className="text-xl font-extrabold mt-4 text-slate-900 tracking-tight">{milestone.task}</h4>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
