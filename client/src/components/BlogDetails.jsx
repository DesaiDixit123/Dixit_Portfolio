import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LuChevronLeft, LuUser, LuCalendar } from "react-icons/lu";
import mern_stack1 from "../assets/MERN-stack-blog.jpg";
import mern_stack2 from "../assets/MERN-Stack-blog1.jpg";
import mern_stack3 from "../assets/MERN-Stack-blog2.jpg";
import mern_stack4 from "../assets/MERN-Stack-blog3.jpg";

const blogsData = [
  {
    id: 1,
    title: "Mastering the MERN Stack",
    author: "Dixit Desai",
    date: "August 2024",
    content: `The MERN stack (MongoDB, Express.js, React, Node.js) is a powerful and popular JavaScript stack for building full-stack web applications. 

I started exploring the MERN stack in early 2023, driven by my passion for developing scalable and interactive web applications. Over the months, I have gained expertise in integrating MongoDB for flexible data storage, Express.js for handling server-side logic, React for crafting dynamic user interfaces, and Node.js for efficient backend operations.

This comprehensive journey through the MERN stack has helped me build real-world applications like Hollybooks, which focuses on book reviews and e-commerce. By continuously learning and implementing new features, I have strengthened my skills in deploying and managing full-stack projects.`,
    images: [mern_stack1, mern_stack2, mern_stack3, mern_stack4],
  }
];

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const selectedBlog = blogsData.find((blog) => blog.id === parseInt(id));
    setBlog(selectedBlog);
  }, [id]);

  if (!blog) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );

  return (
    <main className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden bg-white">
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-500/5 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors group font-bold"
          >
            <LuChevronLeft className="group-hover:-translate-x-1 transition-transform" />
            Back to Blogs
          </Link>
        </motion.div>

        <div className="glass border border-slate-200/60 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-500/5">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Content Section */}
            <div className="p-8 md:p-12 lg:p-16 space-y-8 bg-white">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex flex-wrap gap-4 text-slate-500 text-[10px] font-black uppercase tracking-widest mb-6">
                  <div className="flex items-center gap-1.5"><LuUser className="text-blue-600" /> {blog.author}</div>
                  <div className="flex items-center gap-1.5"><LuCalendar className="text-blue-600" /> {blog.date}</div>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-8">
                  {blog.title}
                </h1>
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-600 text-lg leading-relaxed whitespace-pre-line font-medium">
                    {blog.content}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Image Gallery */}
            <div className="bg-slate-50/50 p-8 md:p-12 flex flex-col justify-center border-l border-slate-100">
              <div className="grid grid-cols-2 gap-4">
                {blog.images.map((image, index) => (
                  <motion.div
                    key={index}
                    className="relative group rounded-2xl overflow-hidden bg-white shadow-xl shadow-blue-500/5 border border-slate-100 p-2"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <img
                      src={image}
                      alt={`${blog.title} screenshot ${index + 1}`}
                      className="w-full aspect-square object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <p className="text-sm text-slate-500 font-bold italic text-center">
                  Showcasing technical milestones and development snapshots.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
