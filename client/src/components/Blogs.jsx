import { motion } from "framer-motion";
import { useState } from "react";
import { FaCalendarAlt, FaUserAlt, FaArrowRight } from "react-icons/fa";
import mern_stack from "../assets/MERN-stack-blog.jpg";
import python_django from "../assets/python-django.jpg";
import sql_nosql from "../assets/sql-nosql.jpg";
import { Link } from "react-router-dom";

export default function Blog() {
  const [blogs] = useState([
    {
      id: 1,
      title: "Mastering the MERN Stack",
      author: "Dixit Desai",
      date: "August 2024",
      summary: "Learn how to build scalable applications using MongoDB, Express, React, and Node.js.",
      image: mern_stack,
      tags: ["Full Stack", "MERN"]
    },
    {
      id: 2,
      title: "Introduction to Python with Django",
      author: "Dixit Desai",
      date: "July 2024",
      summary: "Get started with backend development using Python and Django framework.",
      image: python_django,
      tags: ["Backend", "Python"]
    },
    {
      id: 3,
      title: "SQL vs NoSQL Databases",
      author: "Dixit Desai",
      date: "June 2024",
      summary: "Understand the key differences between SQL and NoSQL databases for modern applications.",
      image: sql_nosql,
      tags: ["Databases", "Architecture"]
    },
  ]);

  return (
    <main className="min-h-screen pt-40 pb-24 px-6 relative overflow-hidden bg-white">
      {/* Decorative background glows */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-indigo-500/5 rounded-full blur-[140px] -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-violet-500/5 rounded-full blur-[140px] -z-10" />

      <div className="container mx-auto max-w-7xl">
        <motion.div
          className="flex flex-col items-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-indigo-600 font-extrabold tracking-[0.2em] text-xs uppercase mb-4">Blog</span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 text-center tracking-tight mb-6">
            Latest <span className="text-gradient">Insights</span>
          </h1>
          <div className="w-20 h-1.5 bg-slate-900 rounded-full mb-10" />
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl text-center font-medium leading-relaxed mb-6">
            Exploring the world of software development through technical articles and personal experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              className="glass-card rounded-[2.5rem] overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-6 left-6 flex gap-2">
                  {blog.tags.map(tag => (
                    <span key={tag} className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-[10px] uppercase tracking-widest font-black text-white shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-10">
                <div className="flex items-center gap-6 text-slate-400 text-[10px] font-extrabold uppercase tracking-[0.2em] mb-6">
                  <div className="flex items-center gap-2"><FaUserAlt className="text-indigo-600" /> {blog.author}</div>
                  <div className="flex items-center gap-2"><FaCalendarAlt className="text-indigo-600" /> {blog.date}</div>
                </div>

                <h2 className="text-2xl font-extrabold text-slate-900 mb-6 group-hover:text-indigo-600 transition-colors tracking-tight line-clamp-2">
                  {blog.title}
                </h2>

                <p className="text-slate-500 leading-relaxed mb-10 font-medium line-clamp-3">
                  {blog.summary}
                </p>

                <Link
                  to={`/blog/${blog.id}`}
                  className="inline-flex items-center gap-3 text-slate-900 font-extrabold text-xs uppercase tracking-widest hover:text-indigo-600 transition-colors group/link"
                >
                  Read Full Article
                  <FaArrowRight className="text-sm group-hover/link:translate-x-2 transition-transform duration-300 text-indigo-600" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
