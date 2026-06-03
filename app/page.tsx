"use client";

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  ExternalLink, 
  Download,
  ArrowRight,
  Sun,
  Moon,
  Code,
  Layers,
  Terminal,
  Cpu
} from 'lucide-react';
import { motion } from 'framer-motion';

// --- Custom SVG Brand Icons (To avoid library naming errors) ---
const GithubIcon = () => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const LinkedinIcon = () => (
  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

// --- Data ---
const PROJECTS = [
  {
    title: "EcoPredict AI",
    description: "A data science project using Python to forecast environmental changes based on historical climate data.",
    tags: ["Python", "Data Science"],
    link: "#"
  },
  {
    title: "SwiftHealth Mobile",
    description: "A cross-platform healthcare management application built with Kotlin and PHP for patient care.",
    tags: ["Kotlin", "PHP", "Mobile"],
    link: "#"
  },
  {
    title: "ModernCommerce",
    description: "A high-performance e-commerce engine with real-time inventory tracking using Next.js.",
    tags: ["Next.js", "Tailwind"],
    link: "#"
  }
];

const SKILLS = ["Python", "PHP", "Next.js", "Kotlin", "Data Science", "PostgreSQL"];

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  if (!mounted) return null;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-[#0f172a] text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-slate-700/30">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter italic text-[#6366f1]">KE.</div>
          <div className="hidden md:flex items-center space-x-8 text-xs font-bold uppercase tracking-widest">
            <a href="#home" className="hover:text-[#6366f1]">Home</a>
            <a href="#about" className="hover:text-[#6366f1]">About</a>
            <a href="#projects" className="hover:text-[#6366f1]">Projects</a>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 bg-slate-800/50 rounded-full">
              {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6">
        {/* HERO */}
        <section id="home" className="pt-40 pb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-[#6366f1] font-mono text-sm mb-4 uppercase tracking-[0.3em]">Full-Stack Engineer</h2>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
              I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-indigo-400">Kobumanzi Esether.</span>
            </h1>
            <p className={`max-w-2xl text-lg mb-10 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              I specialize in Python, Kotlin, and Web Technologies to build scalable solutions and data-driven applications.
            </p>
            <div className="flex gap-4">
              <a href="#projects" className="bg-[#6366f1] text-white px-8 py-4 rounded-full font-bold flex items-center group transition-all hover:bg-indigo-600">
                My Work <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </a>
              <a href="#contact" className="border border-slate-700 px-8 py-4 rounded-full font-bold transition-all hover:bg-slate-700/20">
                Contact Me
              </a>
            </div>
          </motion.div>
        </section>

        {/* ABOUT & SKILLS */}
        <section id="about" className="py-20 border-t border-slate-700/20">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl font-bold mb-6">About Me</h3>
              <p className={`mb-6 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                As a Computer Science student and Software Engineer, I am passionate about 
                backend architecture and mobile development. I bridge the gap between 
                complex data science models and user-friendly interfaces.
              </p>
              <div className="flex gap-6 text-2xl">
                <a href="#" className="hover:text-[#6366f1] transition-colors"><GithubIcon /></a>
                <a href="#" className="hover:text-[#6366f1] transition-colors"><LinkedinIcon /></a>
                <a href="#" className="hover:text-[#6366f1] transition-colors"><Mail /></a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {SKILLS.map((skill) => (
                <div key={skill} className={`p-4 rounded-xl border ${darkMode ? 'border-slate-800 bg-slate-800/30' : 'border-slate-200 bg-white'}`}>
                  <span className="font-semibold">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-20">
          <h3 className="text-3xl font-bold mb-12">Featured Work</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {PROJECTS.map((proj, i) => (
              <div key={i} className={`p-8 rounded-3xl border transition-all hover:-translate-y-2 ${darkMode ? 'border-slate-800 bg-slate-800/20' : 'border-slate-200 bg-white shadow-sm'}`}>
                <div className="flex gap-2 mb-6">
                  {proj.tags.map(t => <span key={t} className="text-[10px] font-bold uppercase tracking-widest text-[#6366f1] bg-[#6366f1]/10 px-2 py-1 rounded">{t}</span>)}
                </div>
                <h4 className="text-xl font-bold mb-4">{proj.title}</h4>
                <p className={`text-sm mb-8 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{proj.description}</p>
                <a href={proj.link} className="flex items-center text-sm font-bold hover:text-[#6366f1]">
                  View Project <ExternalLink size={14} className="ml-2" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20 border-t border-slate-700/20 text-center">
          <div className="max-w-xl mx-auto">
            <h3 className="text-4xl font-bold mb-6">Let us build something together.</h3>
            <p className={`mb-10 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Currently looking for new opportunities. My inbox is always open.
            </p>
            <a href="mailto:your-email@example.com" className="inline-block bg-[#6366f1] text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform">
              Get In Touch
            </a>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-slate-700/10 text-center">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">
          © 2026 Kobumanzi Esether
        </p>
      </footer>
    </div>
  );
}