import { useState, useEffect } from "react";
import bg_img from "../assets/Dixit.png";
import { motion, AnimatePresence } from "framer-motion";
import Projects from "./Projects";
import { LuContactRound, LuArrowRight } from "react-icons/lu";
import { RxResume } from "react-icons/rx";
import Skills from "./Skills";
import ServicesSection from "./Services";
import ServicesProvider from "./ServiceProvider";
import ExtraInfo from "./ExtraInfo";
import { NavLink } from "react-router-dom";

export default function Home() {
    return (
        <main className="min-h-screen bg-white">
            <BackgroundHome />

            <section className="py-20 px-8">
                <motion.div
                    className="projects-section max-w-7xl mx-auto"
                    whileInView={{ opacity: [0, 1], y: [50, 0] }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <Projects />
                </motion.div>
            </section>

            <section className="py-20 bg-slate-50/50">
                <motion.div
                    className="skills-section max-w-7xl mx-auto"
                    whileInView={{ opacity: [0, 1], y: [50, 0] }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <Skills />
                </motion.div>
            </section>

            <section className="py-20">
                <motion.div
                    className="services-provider-section max-w-7xl mx-auto"
                    whileInView={{ opacity: [0, 1], y: [50, 0] }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <ServicesProvider />
                </motion.div>
            </section>

            <section className="py-20 bg-slate-50/50">
                <motion.div
                    className="services-section max-w-7xl mx-auto"
                    whileInView={{ opacity: [0, 1], y: [50, 0] }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <ServicesSection />
                </motion.div>
            </section>

            <ExtraInfo />
        </main>
    )
}

export const BackgroundHome = () => {
    const [titleIndex, setTitleIndex] = useState(0);

    const titles = [
        "MERN Stack Developer",
        "Python Django Developer",
        "React JS Developer",
        "Full Stack Developer",
    ];

    const descriptions = [
        "Crafting high-performance, scalable web applications with the MERN stack. Turning complex requirements into seamless digital experiences.",
        "Developing robust backend architectures and sleek frontends using Python and Django. Focused on clean code and rapid delivery.",
        "Specializing in modern, interactive user interfaces with React.js. Bringing designs to life with pixel-perfect precision.",
        "Architecting complete digital solutions from concept to deployment. Bridging the gap between design and functionality.",
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-white">
            {/* Ambient Background Glows */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-500/10 rounded-full blur-[120px] animate-pulse" />

            {/* Animated Grid Pattern */}
            <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />

            <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-16 z-10">
                {/* Text Content */}
                <motion.div
                    className="flex flex-col items-start w-full lg:w-3/5 space-y-8"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-bold text-xs uppercase tracking-widest"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Available for New Projects
                    </motion.div>

                    <div className="space-y-4">
                        <h2 className="text-xl md:text-2xl font-bold text-slate-500">
                            Hi, I'm Dixit Desai
                        </h2>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.1] tracking-tight text-slate-900">
                            Crafting <span className="text-gradient">Exceptional</span> <br />
                            Digital Solutions.
                        </h1>
                    </div>

                    <div className="h-32 md:h-28">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={titleIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4 }}
                                className="space-y-4"
                            >
                                <h3 className="text-2xl md:text-3xl font-bold text-indigo-600">
                                    {titles[titleIndex]}
                                </h3>
                                <p className="text-slate-500 text-lg md:text-xl max-w-xl leading-relaxed">
                                    {descriptions[titleIndex]}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="flex flex-wrap gap-5 pt-8">
                        <NavLink to="/contact">
                            <button className="btn-premium-grad px-10 py-4 shadow-xl shadow-indigo-500/20">
                                <LuContactRound size={20} />
                                Start a Conversation
                            </button>
                        </NavLink>

                        <a href="/Dixit_Resume.pdf" target="_blank" rel="noopener noreferrer">
                            <button className="btn-outline px-10 py-4 group">
                                <RxResume size={20} />
                                View Resume
                                <LuArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </a>
                    </div>
                </motion.div>

                {/* Hero Image / Visual Element */}
                <motion.div
                    className="w-full lg:w-2/5 relative flex justify-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="relative z-10 animate-float">
                        {/* Main Image Container */}
                        <div className="relative rounded-full overflow-hidden p-2 aspect-square max-w-[400px] border-4 border-indigo-50 shadow-2xl group">
                            <div className="absolute inset-0 bg-indigo-600 mix-blend-soft-light opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
                            <img
                                src={bg_img}
                                alt="Dixit Desai"
                                className="w-full h-full object-cover rounded-full transition-all duration-1000 group-hover:scale-105"
                            />

                            {/* Overlay Badge */}
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 glass-navbar border border-white/40 rounded-full md:opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-xl whitespace-nowrap">
                                <p className="text-slate-900 font-extrabold text-sm uppercase tracking-widest text-center">Software Engineer</p>
                            </div>
                        </div>

                        {/* Background Decorative Shapes */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600 rounded-full -z-10 blur-2xl opacity-20 animate-pulse" />
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-violet-600 rounded-full -z-10 blur-3xl opacity-20 animate-pulse delay-700" />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
