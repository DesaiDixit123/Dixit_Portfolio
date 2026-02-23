import { motion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";

const services = [
    {
        id: "01",
        category: "Development",
        title: "Website Development",
        description:
            "Expert in website development, creating responsive and visually appealing sites, integrating cutting-edge technologies for optimal performance.",
    },
    {
        id: "02",
        category: "Security",
        title: "Secure Software",
        description:
            "Ensuring secure software development with robust coding practices, rigorous testing, and continuous monitoring against vulnerabilities.",
    },
    {
        id: "03",
        category: "UI/UX Design",
        title: "Web UI/UX",
        description:
            "Designing compelling and user-centric interfaces, prioritizing seamless navigation, and enhancing experience through intuitive elements.",
    },
    {
        id: "04",
        category: "Web Design",
        title: "Application Design",
        description:
            "Crafting intuitive application designs, focusing on user experience, and implementing innovative solutions for engaging interaction.",
    },
    {
        id: "05",
        category: "SEO Analytics",
        title: "Digital Marketing",
        description:
            "Strategize digital marketing, optimize SEO for enhanced online visibility, and drive results with data-driven techniques.",
    },
];

export default function ServicesProvider() {
    return (
        <section className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden bg-white">
            {/* Background Accent */}
            <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-500/5 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto max-w-7xl">
                <motion.div
                    className="space-y-4 mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">Services That I Provide</span>
                    <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
                        Specialized Solutions For Your <br />
                        <span className="text-gradient">Business Growth</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            className="glass p-8 rounded-[2.5rem] border border-slate-200/60 hover:border-blue-500/30 transition-all duration-500 group flex items-start gap-8 shadow-xl shadow-blue-500/5"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="hidden sm:flex flex-col items-center gap-2">
                                <span className="text-4xl font-black text-slate-100 group-hover:text-blue-600/10 transition-colors duration-500 leading-none">
                                    {service.id}
                                </span>
                                <div className="w-px h-12 bg-gradient-to-b from-slate-200 to-transparent" />
                            </div>

                            <div className="flex-1 space-y-4">
                                <div className="space-y-1">
                                    <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">{service.category}</span>
                                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                        {service.title}
                                    </h3>
                                </div>
                                <p className="text-slate-600 leading-relaxed text-sm md:text-base font-medium">
                                    {service.description}
                                </p>
                            </div>

                            <button className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-900 hover:bg-blue-600 hover:text-white transition-all group-hover:scale-110 active:scale-95 shrink-0 shadow-sm">
                                <LuArrowRight size={20} />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
