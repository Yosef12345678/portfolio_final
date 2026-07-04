import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'BSc in Electrical and Computer Engineering',
      institution: 'Addis Ababa University',
      period: '03/2022 - 07/2026',
      description:
        'Graduated with Great Distinction in the Computer Engineering stream, with a focus on electrical engineering fundamentals and modern computing systems.',
    },
    {
      degree: 'Diploma',
      institution: 'KMU Science Shared Campus',
      period: '2018 - 2021',
      location: 'Ethiopia',
      description:
        'Completed four years of secondary education at KMU Secondary School and built a strong foundation in science and technology.',
    },
  ];

  return (
    <section id="education" className="py-24 bg-white">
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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-6 p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center text-blue-600">
                  <GraduationCap size={24} />
                </div>
              </div>
              <div>
                <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                    <Calendar size={14} />
                    <span>{edu.period}</span>
                  </div>
                </div>
                <p className="text-blue-600 font-semibold mb-3">
                  {edu.institution}
                  {edu.location ? `, ${edu.location}` : ''}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">{edu.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
