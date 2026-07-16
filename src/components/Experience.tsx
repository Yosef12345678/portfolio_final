import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { Calendar, MapPin, Briefcase, ArrowRight } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Intern (Junior Software Engineer)',
      company: 'Phoenixopia',
      location: 'Addis Ababa, Ethiopia',
      period: 'July 2025 - Jan 2026',
      description:
        'Worked as a Systems Developer and Tester, contributing to the development and testing of a full-stack microservices-based authentication system and other enterprise systems.',
      responsibilities: [
        'Supported development and testing across a full-stack microservices-based authentication system.',
        'Contributed as both a Systems Developer and Tester on enterprise software solutions.',
        'Worked on improving reliability, functionality, and integration across system components.',
        'Collaborated with the team to help deliver production-focused features and fixes.',
      ],
    },
    {
      title: 'Laravel Developer (Optimization, Database Design & UI Integration Specialist)',
      company: 'Omishtu JTS',
      companyUrl: 'https://www.linkedin.com/company/omishtu-jts/',
      location: 'Ethiopia',
      period: 'June 2024 - Oct 2024',
      description:
        'Focused on Laravel development with an emphasis on performance optimization, database design, and seamless UI integration.',
      responsibilities: [
        'Improved application performance through caching, efficient queries, and targeted optimization work.',
        'Designed and refined database structures to support clean relationships and reliable data handling.',
        'Integrated backend functionality with user interfaces to deliver smooth application workflows.',
        'Applied industry best practices to build scalable web solutions that were easier to maintain and extend.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-900 to-slate-900 -z-10" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Professional Experience"
          subtitle="Selected professional work focused on backend optimization and full-stack delivery."
          centered
        />

        <div className="mt-16 relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-blue-600 to-transparent opacity-50" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'} pl-12 md:pl-0`}
              >
                {/* Timeline dot */}
                <motion.div 
                  className="absolute left-0 md:left-1/2 top-8 w-4 h-4 rounded-full bg-blue-500 border-4 border-slate-900 -translate-x-1/2 md:-translate-x-1/2 z-10"
                  whileHover={{ scale: 1.5 }}
                >
                  <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-50" />
                </motion.div>

                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="relative bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 group"
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                  
                  <div className="relative">
                    <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Briefcase size={16} className="text-blue-400" />
                          <span className="text-sm text-blue-400 font-medium">
                            {exp.period}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                          {exp.title}
                        </h3>
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 text-blue-400 font-semibold hover:text-blue-300 transition-colors mt-1"
                          >
                            {exp.company}
                            <ArrowRight size={14} />
                          </a>
                        ) : (
                          <p className="text-blue-400 font-semibold mt-1">{exp.company}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 text-sm bg-slate-700/30 px-3 py-1 rounded-full">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <p className="text-slate-300 mb-6 italic border-l-2 border-blue-500/30 pl-4">
                      {exp.description}
                    </p>

                    <h4 className="font-bold text-slate-200 mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-500" />
                      Key Responsibilities:
                    </h4>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {exp.responsibilities.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: i * 0.05 }}
                          className="flex gap-2 text-slate-400 text-sm hover:text-slate-300 transition-colors"
                        >
                          <span className="text-blue-500 font-bold flex-shrink-0">›</span>
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl">
                    <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-transparent rounded-full blur-xl group-hover:from-blue-500/30 transition-colors" />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;