import { useState, useEffect } from "react";
import { fetchProjectLanguages, createProject } from "./api/projectsApi";
import { motion } from "framer-motion";

export default function AdminProjectSubmit() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [projectLanguage, setProjectLanguage] = useState("");
    const [githubLink, setGithubLink] = useState("");
    const [files, setFiles] = useState({
        image1: null,
        image2: null,
        image3: null,
        image4: null,
        image5: null,
    });

    const [languages, setLanguages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    useEffect(() => {
        const loadLanguages = async () => {
            try {
                const response = await fetchProjectLanguages();
                if (response && response.data) {
                    setLanguages(response.data);
                }
            } catch (error) {
                console.error("Failed to load languages");
            }
        };
        loadLanguages();
    }, []);

    const handleFileChange = (e, imageName) => {
        setFiles({
            ...files,
            [imageName]: e.target.files[0]
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: "", text: "" });

        if (!title || !description || !projectLanguage || !githubLink || !files.image1) {
            setMessage({ type: "error", text: "Please fill all required fields, including at least Image 1." });
            return;
        }

        setIsLoading(true);

        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description", description);
            formData.append("projectLanguage", projectLanguage);
            formData.append("githubLink", githubLink);

            if (files.image1) formData.append("image1", files.image1);
            if (files.image2) formData.append("image2", files.image2);
            if (files.image3) formData.append("image3", files.image3);
            if (files.image4) formData.append("image4", files.image4);
            if (files.image5) formData.append("image5", files.image5);

            const response = await createProject(formData);

            if (response.process) {
                setMessage({ type: "success", text: "Project submitted successfully!" });
                // Reset form
                setTitle("");
                setDescription("");
                setProjectLanguage("");
                setGithubLink("");
                setFiles({ image1: null, image2: null, image3: null, image4: null, image5: null });
                // Reset file inputs manually
                document.querySelectorAll('input[type="file"]').forEach(input => input.value = "");
            } else {
                setMessage({ type: "error", text: response.message || "Something went wrong." });
            }
        } catch (error) {
            setMessage({ type: "error", text: "Failed to submit project. See console for details." });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
            <motion.div
                className="max-w-3xl mx-auto glass-card p-10 rounded-[2.5rem] shadow-xl border-white/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="mb-10 border-b border-slate-200 pb-6">
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Add New Project</h1>
                    <p className="text-slate-500 mt-2">Submit a new project to your portfolio database.</p>
                </div>

                {message.text && (
                    <div className={`p-4 rounded-2xl mb-8 border font-medium ${message.type === 'success' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 tracking-wide">Project Title <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-5 py-3 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                placeholder="E.g., E-Commerce Platform"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-700 tracking-wide">Primary Language/Tech <span className="text-red-500">*</span></label>
                            <select
                                value={projectLanguage}
                                onChange={(e) => setProjectLanguage(e.target.value)}
                                className="w-full px-5 py-3 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-700 font-medium"
                            >
                                <option value="">Select a language...</option>
                                {languages.map((lang) => (
                                    <option key={lang._id} value={lang.name}>{lang.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 tracking-wide">GitHub Repository Link <span className="text-red-500">*</span></label>
                        <input
                            type="url"
                            value={githubLink}
                            onChange={(e) => setGithubLink(e.target.value)}
                            className="w-full px-5 py-3 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                            placeholder="https://github.com/yourusername/repo"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 tracking-wide">Project Description <span className="text-red-500">*</span></label>
                        <textarea
                            rows={4}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full px-5 py-3 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none font-medium"
                            placeholder="Describe your project, its features, and the problem it solves..."
                        />
                    </div>

                    <div className="space-y-4 pt-4 border-t border-slate-200">
                        <label className="text-sm font-bold text-slate-700 tracking-wide">Project Images <span className="text-red-500">*</span></label>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Image 1 (Cover) *</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, 'image1')}
                                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 transition-colors cursor-pointer"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Image 2 (Optional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, 'image2')}
                                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 transition-colors cursor-pointer"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Image 3 (Optional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, 'image3')}
                                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 transition-colors cursor-pointer"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Image 4 (Optional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, 'image4')}
                                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 transition-colors cursor-pointer"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Image 5 (Optional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleFileChange(e, 'image5')}
                                    className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 transition-colors cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-8">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full py-4 rounded-2xl bg-slate-900 text-white font-extrabold text-lg transition-all ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-slate-800 active:scale-[0.98]'}`}
                        >
                            {isLoading ? "Submitting Project..." : "Submit Project"}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
