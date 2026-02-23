/* eslint-disable react/prop-types */
import { motion } from 'framer-motion';

const SkillCard = ({ title, skills, icon, color, delay }) => {
    const colorClasses = {
        blue: "bg-indigo-50 text-indigo-600",
        violet: "bg-violet-50 text-violet-600",
        emerald: "bg-emerald-50 text-emerald-600"
    };

    return (
        <motion.div
            className="glass-card p-10 rounded-[2.5rem] group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.6 }}
            viewport={{ once: true }}
        >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${colorClasses[color] || "bg-slate-50 text-slate-600"} group-hover:scale-110 transition-all duration-500 shadow-sm`}>
                {icon}
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-8">{title}</h3>
            <div className="flex flex-wrap gap-4 mb-8">
                {skills.map((skill, idx) => (
                    <motion.div
                        key={idx}
                        className="p-2 rounded-xl bg-white shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors"
                        whileHover={{ y: -5 }}
                    >
                        <img src={skill.logo} alt={skill.name} className="w-8 h-8 object-contain" title={skill.name} />
                    </motion.div>
                ))}
            </div>
            <ul className="space-y-4">
                {skills.map((skill, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-600 text-sm font-bold">
                        <div className="w-2 h-2 rounded-full bg-indigo-500" />
                        {skill.name}
                    </li>
                ))}
            </ul>
        </motion.div>
    );
};

export default function Skills() {
    const skillGroups = [
        {
            title: "Frontend Development",
            color: "blue",
            icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
            skills: [
                { name: "React.js", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" },
                { name: "JavaScript", logo: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
                { name: "Redux", logo: "https://raw.githubusercontent.com/reduxjs/redux/master/logo/logo.png" },
                { name: "Tailwind CSS", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg" },
                { name: "HTML5/CSS3", logo: "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg" }
            ]
        },
        {
            title: "Backend Development",
            color: "violet",
            icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" /></svg>,
            skills: [
                { name: "Node.js", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg" },
                { name: "Python", logo: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg" },
                { name: "Django", logo: "https://upload.wikimedia.org/wikipedia/commons/7/75/Django_logo.svg" },
                { name: "Express.js", logo: "https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png" },
                { name: "JWT/OAuth", logo: "https://i.ytimg.com/vi/EMcPGLeDmeE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD5RLZ06ATPV_jC9BKl44se6FiaRA" }
            ]
        },
        {
            title: "Database & Architecture",
            color: "emerald",
            icon: <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>,
            skills: [
                { name: "MongoDB", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwuqWn7rCVhqZ_pSlxwVUzlZtFWaOMdbm28A&s" },
                { name: "MySQL", logo: "https://upload.wikimedia.org/wikipedia/en/d/dd/MySQL_logo.svg" },
                { name: "Cloudinary", logo: "https://appexchange.salesforce.com/image_host/2b53bb52-3256-4cdb-860b-cbe896427aeb.png" },
                { name: "MVC Architecture", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/MVC-Process.svg/1200px-MVC-Process.svg.png" }
            ]
        }
    ];

    return (
        <section id="skills" className="w-full section-container">
            <motion.div
                className="flex flex-col items-center mb-20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <span className="text-indigo-600 font-extrabold tracking-[0.2em] text-xs uppercase mb-4">Stack</span>
                <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 text-center tracking-tight">
                    Technical <span className="text-gradient">Proficiency</span>
                </h2>
                <div className="w-20 h-1.5 bg-slate-900 rounded-full" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {skillGroups.map((group, index) => (
                    <SkillCard
                        key={index}
                        {...group}
                        delay={index * 0.15}
                    />
                ))}
            </div>

            {/* Other Tools Row */}
            <motion.div
                className="mt-16 glass-card p-10 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <div>
                    <h4 className="text-slate-900 font-extrabold text-xl mb-2">Tools & Workflow</h4>
                    <p className="text-slate-500 font-medium">Modern tooling for high-end delivery.</p>
                </div>
                <div className="flex flex-wrap justify-center gap-6">
                    {["GitHub", "Postman", "VS Code", "Responsive Web Design", "RESTful APIs", "Problem Solving"].map((tool, i) => (
                        <span key={i} className="px-5 py-2.5 rounded-xl bg-slate-50 text-slate-700 text-sm font-extrabold border border-slate-100">{tool}</span>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
