import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { CheckCircle2, Code, ShieldCheck, Database, Laptop, Smartphone, Cpu, Globe, Layers } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: <Code className="text-blue-400" />,
      iconBg: 'bg-blue-500/10',
      skills: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript', 'GDScript'],
    },
    {
      title: 'Full-Stack Development',
      icon: <Globe className="text-blue-400" />,
      iconBg: 'bg-blue-500/10',
      skills: ['React', 'Node.js', 'RESTful APIs', 'React Native', 'MySQL', 'MongoDB', 'Git', 'Docker','PostgresSQL','Next.js','Prisma','Flutter'],
    },
    {
      title: 'Embedded & Engineering',
      icon: <Cpu className="text-blue-400" />,
      iconBg: 'bg-blue-500/10',
      skills: ['Embedded Systems', 'Microcomputers', 'Interfacing', 'Electrical Circuits', 'Godot 4', 'PCB Design'],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-slate-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-800 to-slate-800 -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
      
      {/* Floating skill orbs */}
      <div className="absolute top-20 left-20 w-3 h-3 bg-blue-400 rounded-full blur-sm animate-pulse" />
      <div className="absolute top-40 right-32 w-2 h-2 bg-blue-500 rounded-full blur-sm animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-blue-400 rounded-full blur-sm animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="My Skills"
          subtitle="A mix of software, systems, and engineering skills shaped by my studies and project work."
          centered
        />

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              
              {/* Icon with animated background */}
              <motion.div 
                className={`w-14 h-14 ${category.iconBg} rounded-xl flex items-center justify-center mb-6 relative overflow-hidden`}
                whileHover={{ rotate: 10, scale: 1.1 }}
              >
                <div className="absolute inset-0 bg-blue-500/10 rounded-xl transform scale-0 group-hover:scale-100 transition-transform duration-300" />
                <div className="relative z-10">
                  {category.icon}
                </div>
              </motion.div>
              
              <h3 className="text-xl font-bold text-white mb-6 group-hover:text-blue-400 transition-colors">
                {category.title}
              </h3>
              
              <ul className="space-y-3">
                {category.skills.map((skill, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="flex items-center gap-3 text-slate-300 group-hover:text-slate-200 transition-colors"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0"
                    >
                      <CheckCircle2 size={12} className="text-blue-400" />
                    </motion.div>
                    <span className="text-sm">{skill}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Corner decoration */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-blue-500/20 rounded-tr-lg group-hover:border-blue-500/40 transition-colors" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-blue-500/20 rounded-bl-lg group-hover:border-blue-500/40 transition-colors" />
            </motion.div>
          ))}
        </div>

        {/* Additional skills section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <h3 className="text-lg font-semibold text-slate-300 mb-6">Also experienced with</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            {['Git & GitHub', 'CI/CD', 'Agile/Scrum', 'Linux', 'Windows', 'VS Code', 'IntelliJ', 'Figma', 'Postman'].map((tool, index) => (
              <motion.span
                key={index}
                whileHover={{ scale: 1.05, y: -2 }}
                className="px-4 py-2 bg-slate-900/50 border border-slate-700/50 rounded-full text-slate-400 text-sm hover:border-blue-500/50 hover:text-blue-400 transition-colors cursor-default"
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;