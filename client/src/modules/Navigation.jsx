import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import dixitLogo from "../assets/dixitsir_logo1.png";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Projects", path: "/projects" },
        { name: "Skills", path: "/skills" },
        { name: "Success Story", path: "/story" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
            <div className="container mx-auto px-6">
                <div className={`glass-navbar rounded-full px-8 py-3 flex items-center justify-between transition-all duration-500 ${scrolled ? "shadow-lg shadow-indigo-500/5 border-slate-200/50" : "bg-white/20 border-transparent shadow-none"}`}>
                    <NavLink to="/" className="group flex items-center gap-1">
                        <img src={dixitLogo} alt="Dixit Logo" className="h-12 w-auto group-hover:scale-105 transition-transform" />
                    </NavLink>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `text-sm font-bold tracking-tight transition-all duration-300 hover:text-indigo-600 ${isActive ? "nav-link-active" : "text-slate-500"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:block">
                        <NavLink to="/contact">
                            <button className="px-6 py-2 rounded-full bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-all active:scale-95">
                                Say Hello
                            </button>
                        </NavLink>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-slate-900 text-white shadow-lg"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="md:hidden absolute top-full left-0 right-0 p-6"
                    >
                        <div className="glass-card rounded-[2.5rem] p-10 flex flex-col gap-8 items-center shadow-2xl border-white/50">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) =>
                                        `text-2xl font-extrabold transition-all ${isActive ? "text-indigo-600 scale-110" : "text-slate-900 hover:text-indigo-600"
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}

                            <NavLink to="/contact" onClick={() => setIsOpen(false)} className="w-full">
                                <button className="w-full btn-premium py-5 text-xl">
                                    Get In Touch
                                </button>
                            </NavLink>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
