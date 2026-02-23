import { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { fetchProjectsById } from "./api/projectsApi";
import { LuGithub, LuChevronLeft, LuExternalLink } from "react-icons/lu";

export default function ProjectDetail() {
    const { id } = useParams();
    const [project, setProject] = useState(null);

    useEffect(() => {
        const getProject = async () => {
            try {
                const response = await fetchProjectsById(id);
                if (response && response.data) {
                    setProject(response.data);
                } else {
                    console.error("Invalid API response structure:", response);
                }
            } catch (error) {
                console.error("Error fetching project:", error.message);
            }
        };

        getProject();
    }, [id]);

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        pauseOnHover: true,
        arrows: false,
        customPaging: () => (
            <div className="w-2.5 h-2.5 mx-1.5 rounded-full bg-slate-200 transition-all hover:bg-indigo-600 slick-active:bg-indigo-600 slick-active:scale-125" />
        )
    };

    if (!project) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin" />
        </div>
    );

    return (
        <main className="min-h-screen pt-32 pb-24 px-6 bg-slate-50">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-10"
                >
                    <NavLink
                        to="/projects"
                        className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors group font-semibold text-sm uppercase tracking-widest"
                    >
                        <LuChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Portfolio
                    </NavLink>
                </motion.div>

                <div className="space-y-12">
                    {/* Project Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <div className="flex flex-wrap gap-3">
                            <span className="px-5 py-2 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-widest shadow-sm border border-indigo-100">
                                {project.projectLanguage}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
                            {project.title}
                        </h1>
                    </motion.div>

                    {/* Image Carousel */}
                    <motion.div
                        className="bg-white p-4 md:p-6 rounded-[2rem] shadow-sm border border-slate-200"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <Slider {...sliderSettings} className="project-slider rounded-[1.5rem] overflow-hidden">
                            {[project.image1, project.image2, project.image3, project.image4, project.image5].filter(Boolean).map((img, index) => (
                                <div key={index} className="aspect-[16/9] md:aspect-[21/9] relative bg-slate-100">
                                    <img
                                        src={img}
                                        alt={`${project.title} screenshot ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                    {/* Subtle inner shadow overlay for depth */}
                                    <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10 rounded-[1.5rem]" />
                                </div>
                            ))}
                        </Slider>
                    </motion.div>

                    {/* Project Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
                        <motion.div
                            className="lg:col-span-2 space-y-6 bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-slate-200"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-4">
                                Project Overview
                            </h2>
                            <div className="w-12 h-1 bg-indigo-600 rounded-full" />
                            <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-wrap">
                                {project.description}
                            </p>
                        </motion.div>

                        <motion.div
                            className="lg:col-span-1 space-y-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-8">
                                <h3 className="text-slate-900 font-bold text-xl border-b border-slate-100 pb-4">Resources</h3>

                                <div className="space-y-4">
                                    <a
                                        href={project.githubLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full flex items-center justify-center gap-3 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5"
                                    >
                                        <LuGithub size={20} />
                                        View Source
                                    </a>

                                    {project.liveLink && (
                                        <a
                                            href={project.liveLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full flex items-center justify-center gap-3 py-4 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-2xl font-bold hover:bg-indigo-100 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                                        >
                                            Live Demo
                                            <LuExternalLink size={20} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </main>
    );
}
