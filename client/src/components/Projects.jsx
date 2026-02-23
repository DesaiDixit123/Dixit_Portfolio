import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { fetchProjects } from "./api/projectsApi";
import { useNavigate } from "react-router-dom";
import { LuArrowRight, LuExternalLink, LuGithub } from "react-icons/lu";

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const getProducts = async () => {
            try {
                const response = await fetchProjects();
                if (response && response.data) {
                    setProjects(response.data);
                } else {
                    console.error("Invalid API response structure:", response);
                }
            } catch (error) {
                console.error("Error fetching projects:", error.message);
            }
        };
        getProducts();
    }, []);

    const truncateText = (text, wordLimit) => {
        if (!text) return "";
        const words = text.split(" ");
        return words.length > wordLimit ? words.slice(0, wordLimit).join(" ") + "..." : text;
    };

    return (
        <div className="w-full section-container -mt-24">
            <motion.div
                className="flex flex-col items-center mb-20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <span className="text-indigo-600 font-extrabold tracking-[0.2em] text-xs uppercase mb-4">My Showcase</span>
                <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 text-center tracking-tight">
                    Creative <span className="text-gradient">Portfolio</span>
                </h2>
                <div className="w-20 h-1.5 bg-indigo-600 rounded-full" />
            </motion.div>

            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {projects.map((project, index) => (
                    <motion.div
                        key={project._id}
                        className="bg-white rounded-3xl p-4 md:p-5 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        viewport={{ once: true }}
                        onClick={() => navigate(`/project/${project._id}`)}
                    >
                        {/* Image Container */}
                        <div className="w-full h-40 md:h-52 rounded-2xl overflow-hidden mb-6 relative">
                            <img
                                src={project.image1}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                            />
                        </div>

                        {/* Content Container */}
                        <div className="flex-1 flex flex-col px-2 md:px-1">
                            <h3 className="text-xl md:text-[22px] font-bold text-slate-900 mb-3 leading-tight tracking-tight">
                                {project.title}
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed mb-8 line-clamp-3">
                                {project.description}
                            </p>

                            {/* Footer Actions */}
                            <div className="flex items-center justify-between pt-5 border-t border-slate-100 mt-auto">
                                <a
                                    href={project.githubLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors text-xs font-bold uppercase tracking-widest"
                                >
                                    <LuGithub size={18} />
                                    Source
                                </a>
                                <button className="flex items-center gap-1.5 text-slate-900 font-extrabold text-xs uppercase tracking-widest hover:gap-2 transition-all">
                                    Explore
                                    <LuExternalLink size={16} className="text-slate-900" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
