import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { Calendar, MapPin } from 'lucide-react';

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
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Professional Experience"
          subtitle="Selected professional work focused on backend optimization and full-stack delivery."
          centered
        />

        <div className="mt-12 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative pl-8 border-l-2 border-blue-200 pb-4"
            >
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600" />

              <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{exp.title}</h3>
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 font-semibold hover:underline"
                      >
                        {exp.company}
                      </a>
                    ) : (
                      <p className="text-blue-600 font-semibold">{exp.company}</p>
                    )}
                  </div>
                  <div className="space-y-1 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={14} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <p className="text-slate-600 mb-6 italic">{exp.description}</p>

                <h4 className="font-bold text-slate-800 mb-3 text-sm uppercase tracking-wider">Key Responsibilities:</h4>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {exp.responsibilities.map((item, i) => (
                    <li key={i} className="flex gap-2 text-slate-600 text-sm">
                      <span className="text-blue-600 font-bold">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
