import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'BSc in Electrical and Computer Engineering',
      institution: 'Addis Ababa University',
      period: '03/2022 - 07/2026',
      description:
        'Graduated with Very Great Distinction in the Computer Engineering stream, with a focus on electrical engineering fundamentals and modern computing systems.',
      icon: <GraduationCap size={24} />,
      highlight: 'Very Great Distinction',
    },
    {
      degree: 'Diploma',
      institution: 'KMU Science Shared Campus',
      period: '2018 - 2021',
      description:
        'Completed four years of secondary education at KMU Secondary School and built a strong foundation in science and technology.',
      icon: <BookOpen size={24} />,
      highlight: 'Science & Technology Focus',
    },
  ];

  return (
    <section id="education" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-900 to-slate-900 -z-10" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Education"
          subtitle="Academic background that shaped my engineering and software journey."
          centered
        />

        <div className="mt-12 space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group relative bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              
              <div className="flex gap-6 relative">
                {/* Icon with animated background */}
                <motion.div 
                  className="flex-shrink-0 relative"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <div className="w-14 h-14 bg-blue-500/10 rounded-xl shadow-lg flex items-center justify-center text-blue-400 border border-blue-500/20 group-hover:border-blue-500/40 transition-colors">
                    {edu.icon}
                  </div>
                  {/* Animated ring */}
                  <div className="absolute inset-0 rounded-xl border border-blue-500/30 animate-ping opacity-20" />
                </motion.div>

                <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {edu.degree}
                    </h3>
                    <div className="flex items-center gap-2 bg-slate-700/30 px-4 py-2 rounded-full">
                      <Calendar size={14} className="text-blue-400" />
                      <span className="text-slate-300 text-sm font-medium">{edu.period}</span>
                    </div>
                  </div>
                  
                  <p className="text-blue-400 font-semibold mb-3 flex items-center gap-2">
                    {edu.institution}
                  </p>
                  
                  {/* Highlight badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full mb-4">
                    <Award size={14} className="text-blue-400" />
                    <span className="text-blue-400 text-sm font-medium">{edu.highlight}</span>
                  </div>
                  
                  <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
                    {edu.description}
                  </p>
                </div>
              </div>

              {/* Corner decoration */}
              <div className="absolute top-4 right-4 w-20 h-20 overflow-hidden rounded-tr-2xl">
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-xl group-hover:from-blue-500/20 transition-colors" />
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Achievements section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-lg font-semibold text-white text-center mb-6">Recognition</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
              { label: 'Great Distinction', icon: '🏆' },
              { label: 'Dean\'s List', icon: '📜' },
              { label: 'Research Award', icon: '🔬' },
              { label: 'Team Leader', icon: '👥' },
            ].map((achievement, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -2 }}
                className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-xl text-center hover:border-blue-500/50 transition-colors"
              >
                <div className="text-2xl mb-2">{achievement.icon}</div>
                <p className="text-slate-400 text-sm">{achievement.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;