import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaGithub, FaFacebookF, FaLinkedinIn, FaPaperPlane } from 'react-icons/fa';

const ContactMe = () => {
  return (
    <main className="min-h-screen pt-40 pb-24 px-6 relative overflow-hidden bg-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-500/5 rounded-full blur-[140px] -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-violet-500/5 rounded-full blur-[140px] -z-10" />

      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="flex flex-col items-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-indigo-600 font-extrabold tracking-[0.2em] text-xs uppercase mb-4">Contact</span>
          <h1 className="text-4xl md:text-7xl font-extrabold text-slate-900 text-center tracking-tight mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          <div className="w-20 h-1.5 bg-slate-900 rounded-full mb-10" />
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl text-center font-medium leading-relaxed mb-6">
            Have a project in mind or just want to say hi? I&apos;m always open to discussing new opportunities and creative ideas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side - Contact Info cards */}
          <motion.div
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {[
              { icon: <FaPhoneAlt />, label: "Call Me", value: "+91 9737080195", color: "text-indigo-600", bg: "bg-indigo-50" },
              { icon: <FaEnvelope />, label: "Email Me", value: "dixitdesai809@gmail.com", color: "text-violet-600", bg: "bg-violet-50" },
              { icon: <FaMapMarkerAlt />, label: "Location", value: "Ahmedabad, Gujarat, India", color: "text-rose-600", bg: "bg-rose-50" }
            ].map((item, i) => (
              <div key={i} className="glass-card p-10 rounded-[2.5rem] flex items-start gap-8 group">
                <div className={`p-5 rounded-2xl ${item.bg} ${item.color} text-xl group-hover:scale-110 transition-all duration-500 shadow-sm`}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-slate-400 text-[10px] font-extrabold uppercase tracking-[0.2em] mb-2">{item.label}</h3>
                  <p className="text-slate-900 text-lg font-extrabold tracking-tight">{item.value}</p>
                </div>
              </div>
            ))}

            {/* Social Links Card */}
            <div className="glass-card p-10 rounded-[2.5rem]">
              <h3 className="text-slate-900 font-extrabold text-xl mb-8 tracking-tight">Stay Connected</h3>
              <div className="flex gap-4">
                {[
                  { icon: <FaLinkedinIn />, url: "https://www.linkedin.com/in/dixit-desai-b636072a5/", color: "hover:bg-indigo-600 hover:text-white" },
                  { icon: <FaGithub />, url: "https://github.com/DesaiDixit123/", color: "hover:bg-slate-900 hover:text-white" },
                  { icon: <FaInstagram />, url: "https://www.instagram.com/dixit_official_0503/", color: "hover:bg-pink-600 hover:text-white" },
                  { icon: <FaFacebookF />, url: "https://www.facebook.com/dixit.desai.9822?mibextid=rS40aB7S9Ucbxw6v", color: "hover:bg-indigo-700 hover:text-white" }
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 text-xl ${social.color} transition-all duration-300 shadow-sm`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="glass-card p-10 md:p-14 rounded-[3rem] h-full">
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-slate-400 text-[10px] font-extrabold ml-1 uppercase tracking-[0.2em]">Your Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-8 py-5 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all font-bold"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-slate-400 text-[10px] font-extrabold ml-1 uppercase tracking-[0.2em]">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-8 py-5 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all font-bold"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-slate-400 text-[10px] font-extrabold ml-1 uppercase tracking-[0.2em]">Subject</label>
                  <input
                    type="text"
                    placeholder="How can I help you?"
                    className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-8 py-5 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all font-bold"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-slate-400 text-[10px] font-extrabold ml-1 uppercase tracking-[0.2em]">Message</label>
                  <textarea
                    rows="6"
                    placeholder="Write your message here..."
                    className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-8 py-5 text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all resize-none font-bold"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn-premium-grad w-full py-5 text-lg font-black"
                >
                  <FaPaperPlane className="text-sm" />
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default ContactMe;
