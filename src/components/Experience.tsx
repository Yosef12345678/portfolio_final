import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Intern (Software Quality Assurance & Development)',
      company: 'Phoenixopia',
      location: 'Addis Ababa, Ethiopia',
      period: '10/2025 - 01/2026',
      description: 'Four-month internship focused on software quality assurance and exposure to full-stack development.',
      responsibilities: [
        'Conducted manual, functional, regression, and usability testing for production-level web and mobile applications.',
        'Identified, documented, and reported bugs systematically.',
        'Performed cross-browser and cross-device compatibility testing.',
        'Gained hands-on exposure to modern development frameworks and workflows.',
        'Contributed to the development and testing of a microservice-based authentication system.',
        'Collaborated closely with developers, testers, and project managers.'
      ]
    },
    {
      title: 'Laravel Developer (Optimization, Database Design & UI Integration Specialist)',
      company: 'Omishtu JTS',
      companyUrl: 'https://www.linkedin.com/company/omishtu-jts/',
      location: 'Ethiopia',
      period: '2025',
      description:
        'Specialized in Laravel development with a strong focus on performance optimization, efficient database design, and seamless UI integration.',
      responsibilities: [
        'Applied caching strategies such as route, config, view, and query caching with Redis or Memcached to reduce load times and server overhead.',
        'Eliminated N+1 query issues using eager loading, selective column retrieval, and indexing on frequently queried fields.',
        'Used queues for heavy background tasks, Laravel Octane for high-throughput serving, and asset optimization with Vite bundling, image compression, and minification.',
        'Upgraded to the latest PHP and Laravel versions while optimizing Composer autoloading for faster boot times.',
        'Designed normalized, performant schemas with proper relationships, foreign keys, timestamps, and soft deletes.',
        'Created efficient migrations with indexes, unique constraints, and appropriate data types to ensure integrity and reduce redundancy.',
        'Integrated modern frontends with Laravel using Inertia.js or Livewire for dynamic, SPA-like experiences.',
        'Built responsive and accessible UIs with Tailwind CSS and component libraries such as shadcn/ui or Flux.',
        'Handled state management, authentication with Sanctum or Passport, and real-time features where required.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Professional Experience"
          subtitle="My journey in the professional software industry."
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
