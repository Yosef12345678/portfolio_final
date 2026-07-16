import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      name: 'Smart Transport Management System (STMS)',
      period: '01/2026 - 06/2026',
      description: 'Technology-driven solution designed to improve the safety, efficiency, and reliability of school transportation. It supports real-time student check-in and check-out monitoring while automating transport management workflows.',
      image: '/stms-project.webp',
      tags: ['Safety', 'Management', 'Automation', 'Real-time Monitoring'],
      link: '#'
    },
    {
      name: 'Menkorakure (Moon Mishap)',
      period: '2025',
      description: 'A 2D lunar lander-style game developed with Godot 4 and GDScript. It focuses on smooth spaceship movement, precise landing mechanics, and physics-based motion.',
      image: '/lunar-lander-project.webp',
      tags: ['Godot 4', 'GDScript', 'Physics', 'Game Design'],
      link: '#'
    },
    {
      name: 'Library Management System (LMS)',
      period: '10/2024 - 01/2025',
      description: 'Java-based desktop application designed to simplify the work of librarians. Tracks book availability and location within the library efficiently.',
      image: '/lms-project.webp',
      tags: ['Java', 'Desktop App', 'Database', 'Inventory'],
      link: '#'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-800 to-slate-800 -z-10" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
      
      {/* Floating particles */}
      <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-blue-400 rounded-full animate-pulse" />
      <div className="absolute top-3/4 left-1/3 w-1 h-1 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.7s' }} />
      <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '1.4s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Featured Projects"
          subtitle="A selection of software and engineering projects that reflect my interests and experience."
          centered
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300"
            >
              {/* Image container with overlay */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                
                {/* Hover action buttons */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.a
                    href={project.link}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-blue-600/90 backdrop-blur-sm rounded-full text-white hover:bg-blue-500 transition-colors shadow-lg"
                  >
                    <Github size={20} />
                  </motion.a>
                  <motion.a
                    href={project.link}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-blue-600/90 backdrop-blur-sm rounded-full text-white hover:bg-blue-500 transition-colors shadow-lg"
                  >
                    <ExternalLink size={20} />
                  </motion.a>
                </div>

                {/* Top-right arrow icon */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-slate-900/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight size={18} className="text-blue-400" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                    {project.name}
                  </h3>
                </div>
                <p className="text-sm text-blue-400 mb-4 font-medium">{project.period}</p>
                <p className="text-slate-400 text-sm mb-6 line-clamp-3">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium rounded-full hover:bg-blue-500/20 transition-colors cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom border glow on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>

        {/* View more button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/Yosef12345678"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30"
          >
            View More on GitHub
            <ArrowUpRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;