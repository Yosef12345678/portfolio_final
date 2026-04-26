import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { CheckCircle2, Code, ShieldCheck, Database, Laptop, Smartphone } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming & Game Dev',
      icon: <Code className="text-blue-600" />,
      skills: ['Java', 'GDScript', 'Godot 4', 'C++', 'Basic Full-stack Dev'],
    },
    {
      title: 'Quality Assurance',
      icon: <ShieldCheck className="text-blue-600" />,
      skills: ['Manual Testing', 'Functional Testing', 'Regression Testing', 'Usability Testing', 'Bug Documentation'],
    },
    {
      title: 'Engineering & Tools',
      icon: <Laptop className="text-blue-600" />,
      skills: ['Electrical Circuits', 'Microservices', 'Git/GitHub', 'Cross-browser Testing'],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="My Skills"
          subtitle="Technical expertise and tools I've mastered during my studies and professional internship."
          centered
        />

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-6">{category.title}</h3>
              <ul className="space-y-4">
                {category.skills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600">
                    <CheckCircle2 size={18} className="text-green-500 flex-shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;