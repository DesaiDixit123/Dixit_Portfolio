import { useState } from "react";
import personal_info from "../assets/personal-infothumb.png";
import { FaLinkedin, FaInstagram, FaGithub, FaFacebook, FaArrowRight, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function ExtraInfo() {
    const [activeSection, setActiveSection] = useState("about");

    const sectionContent = {
        about: (
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
            >
                <div className="space-y-4">
                    <h2 className="text-3xl font-extrabold text-slate-900">About <span className="text-blue-600">Me</span></h2>
                    <p className="text-slate-600 text-lg leading-relaxed font-medium">
                        I am Dixit Desai, a passionate Full Stack Developer with over 1+ year of experience. I specialize in crafting high-performance, dynamic web applications.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                        { label: "Email", value: "dixitdesai809@gmail.com", icon: <FaEnvelope /> },
                        { label: "Phone", value: "+91 9737080195", icon: <FaPhoneAlt /> },
                        { label: "Address", value: "Ahmedabad, Gujarat", icon: <FaMapMarkerAlt /> }
                    ].map((item, i) => (
                        <div key={i} className="glass p-6 rounded-2xl border border-slate-200 shadow-xl shadow-blue-500/5 hover:border-blue-500/30 transition-all">
                            <div className="flex items-center gap-3 text-blue-600 mb-2">
                                {item.icon}
                                <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
                            </div>
                            <p className="text-slate-900 font-bold break-words">{item.value}</p>
                        </div>
                    ))}
                    <div className="glass p-6 rounded-2xl border border-slate-200 shadow-xl shadow-blue-500/5 flex flex-col justify-center">
                        <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Follow Me</span>
                        <div className="flex gap-4">
                            {[
                                { icon: <FaLinkedin />, url: "https://www.linkedin.com/in/dixit-desai-b636072a5/", color: "text-blue-600" },
                                { icon: <FaInstagram />, url: "https://www.instagram.com/dixit_official_0503/", color: "text-pink-600" },
                                { icon: <FaGithub />, url: "https://github.com/DesaiDixit123/", color: "text-slate-900" },
                                { icon: <FaFacebook />, url: "https://www.facebook.com/dixit.desai.9822?mibextid=rS40aB7S9Ucbxw6v", color: "text-blue-700" }
                            ].map((social, i) => (
                                <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className={`${social.color} text-xl hover:scale-110 transition-transform`}>
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        ),
        experience: (
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
            >
                <div className="space-y-4">
                    <h2 className="text-3xl font-extrabold text-slate-900">Experience</h2>
                    <p className="text-slate-600 font-medium">Currently bridging the gap between design and scalable backend systems.</p>
                </div>

                <div className="space-y-6">
                    {[
                        { title: "Cybernet IT Solution", role: "Web Developer Intern", date: "Aug 2024 - Present", desc: "Enhancing skills in MERN stack and developing complex web applications." },
                        { title: "Coding Cloud", role: "Internship", date: "Jan 2024 - Jul 2024", desc: "Worked on full-stack MERN projects and REST API development." }
                    ].map((exp, i) => (
                        <div key={i} className="glass p-8 rounded-3xl border border-slate-200 relative overflow-hidden group shadow-xl shadow-blue-500/5">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full -mr-8 -mt-8 group-hover:bg-blue-500/10 transition-colors" />
                            <span className="text-blue-600 text-sm font-bold">{exp.date}</span>
                            <h3 className="text-xl font-bold text-slate-900 mt-2">{exp.role}</h3>
                            <p className="text-slate-700 font-bold mb-3">{exp.title}</p>
                            <p className="text-slate-600 text-sm leading-relaxed font-medium">{exp.desc}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        ),
        education: (
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
            >
                <h2 className="text-3xl font-extrabold text-slate-900">Education</h2>
                <div className="grid grid-cols-1 gap-4">
                    {[
                        { level: "BCA", inst: "GTU (Gujarat Technological University)", year: "2021 - 2024", result: "CGPA: 7.20" },
                        { level: "12th (GHSEB)", inst: "Gujarat Higher Secondary Board", year: "2020 - 2021", result: "Marks: 63%" },
                        { level: "10th (GHSEB)", inst: "Gujarat Secondary Board", year: "2018 - 2019", result: "Marks: 63%" }
                    ].map((edu, i) => (
                        <div key={i} className="glass p-6 rounded-2xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl shadow-blue-500/5">
                            <div>
                                <h4 className="text-lg font-bold text-slate-900">{edu.level}</h4>
                                <p className="text-slate-600 text-sm font-medium">{edu.inst}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-blue-600 font-extrabold">{edu.year}</p>
                                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{edu.result}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        ),
        skills: (
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
            >
                <h2 className="text-3xl font-extrabold text-slate-900">Skills & <span className="text-blue-600">Expertise</span></h2>
                <div className="space-y-6">
                    {[
                        "Proficient in JavaScript, React, and Node.js for creating dynamic, responsive applications.",
                        "Experienced with MongoDB, Express.js, and building RESTful APIs.",
                        "Versatile with Tailwind CSS, Bootstrap, and cloud services like AWS and Cloudinary.",
                        "Continuous learner keeping up with the latest industry trends and best practices."
                    ].map((text, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="mt-1.5 w-6 h-6 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                                <FaArrowRight className="text-[10px] text-blue-600" />
                            </div>
                            <p className="text-slate-700 text-lg leading-relaxed font-medium">{text}</p>
                        </div>
                    ))}
                </div>
            </motion.div>
        )
    };

    return (
        <section className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden bg-white">
            {/* Background Accent */}
            <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-500/5 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto max-w-7xl">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    {/* Left Side: Illustration & Navigation */}
                    <div className="lg:w-1/3 space-y-12">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
                            <motion.img
                                src={personal_info}
                                alt="Personal Info"
                                className="relative rounded-[2.5rem] grayscale hover:grayscale-0 transition-all duration-700 w-full shadow-2xl shadow-blue-500/10"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                            />
                        </div>

                        <div className="flex flex-col gap-3">
                            {['about', 'experience', 'education', 'skills'].map((section) => (
                                <button
                                    key={section}
                                    onClick={() => setActiveSection(section)}
                                    className={`px-8 py-5 rounded-2xl flex items-center justify-between text-lg font-bold transition-all duration-300 border ${activeSection === section
                                        ? "bg-blue-600 border-blue-500 text-white shadow-xl shadow-blue-500/20"
                                        : "bg-white border-slate-200 text-slate-500 hover:border-blue-500/30 shadow-sm"
                                        }`}
                                >
                                    {section.toUpperCase()}
                                    <FaArrowRight className={`text-sm transition-transform ${activeSection === section ? "translate-x-1" : "opacity-0"}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Tab Content */}
                    <div className="lg:w-2/3 glass p-8 md:p-16 rounded-[3rem] border border-slate-200/60 shadow-2xl relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-bl-[100%]" />
                        <AnimatePresence mode="wait">
                            {sectionContent[activeSection]}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
