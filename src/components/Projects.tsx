import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { ExternalLink, Github } from 'lucide-react';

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
    <section id="projects" className="py-24 bg-slate-50">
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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a href={project.link} className="p-3 bg-white rounded-full text-slate-900 hover:bg-blue-600 hover:text-white transition-colors">
                    <Github size={20} />
                  </a>
                  <a href={project.link} className="p-3 bg-white rounded-full text-slate-900 hover:bg-blue-600 hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {project.name}
                  </h3>
                </div>
                <p className="text-sm text-slate-500 mb-4">{project.period}</p>
                <p className="text-slate-600 text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
