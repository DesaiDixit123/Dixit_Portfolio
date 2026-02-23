import { NavLink } from "react-router-dom";
import { FaLinkedin, FaInstagram, FaGithub, FaFacebook, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="relative pt-32 pb-12 overflow-hidden bg-white border-t border-slate-100">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[30%] bg-indigo-500/5 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    {/* Brand Section */}
                    <div className="space-y-8">
                        <NavLink to="/" className="text-3xl font-extrabold tracking-tighter text-slate-900">
                            D.IXIT<span className="text-indigo-600">.</span>
                        </NavLink>
                        <p className="text-slate-500 leading-relaxed font-medium text-base">
                            Crafting premium digital experiences with modern web technologies. Specialized in Full Stack development and scalable architectures.
                        </p>
                        <div className="flex items-center gap-3 text-slate-900 group">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform shadow-sm">
                                <FaMapMarkerAlt size={16} />
                            </div>
                            <span className="font-extrabold text-sm uppercase tracking-widest">Ahmedabad, India</span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-slate-900 font-extrabold text-sm uppercase tracking-[0.2em] mb-8">Navigation</h4>
                        <ul className="space-y-5">
                            {[
                                { name: "About Me", path: "/about" },
                                { name: "Projects", path: "/projects" },
                                { name: "Skills", path: "/skills" },
                                { name: "Success Story", path: "/story" }
                            ].map((link) => (
                                <li key={link.name}>
                                    <NavLink to={link.path} className="text-slate-500 hover:text-indigo-600 transition-all font-bold text-sm hover:translate-x-2 inline-block">
                                        {link.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-slate-900 font-extrabold text-sm uppercase tracking-[0.2em] mb-8">Expertise</h4>
                        <ul className="space-y-5">
                            {["Frontend Systems", "Backend Architecture", "Cloud Integration", "UI/UX Strategy"].map((item) => (
                                <li key={item} className="text-slate-500 cursor-default hover:text-indigo-600 transition-colors font-bold text-sm">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h4 className="text-slate-900 font-extrabold text-sm uppercase tracking-[0.2em] mb-8">Presence</h4>
                        <div className="flex flex-wrap gap-4">
                            {[
                                { icon: <FaLinkedin />, url: "https://www.linkedin.com/in/dixit-desai-b636072a5/", color: "hover:bg-indigo-600" },
                                { icon: <FaGithub />, url: "https://github.com/DesaiDixit123/", color: "hover:bg-slate-900" },
                                { icon: <FaInstagram />, url: "https://www.instagram.com/dixit_official_0503/", color: "hover:bg-pink-600" },
                                { icon: <FaFacebook />, url: "https://www.facebook.com/dixit.desai.9822?mibextid=rS40aB7S9Ucbxw6v", color: "hover:bg-indigo-700" }
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-slate-800 bg-slate-50 border border-slate-100 ${social.color} hover:text-white shadow-sm hover:scale-110 hover:-translate-y-1 transition-all duration-500`}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-slate-400 font-extrabold uppercase tracking-[0.2em]">
                    <p>© 2026 DIXIT DESAI. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-8">
                        <NavLink to="/privacy" className="hover:text-indigo-600 transition-colors">Privacy Policy</NavLink>
                        <NavLink to="/terms" className="hover:text-indigo-600 transition-colors">Terms of Service</NavLink>
                    </div>
                </div>
            </div>
        </footer>
    );
}
