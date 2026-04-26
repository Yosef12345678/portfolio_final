import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeader
              title="About Me"
              subtitle="A dedicated student with a blend of engineering logic and software creativity."
            />
            <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
              <p>
                I am a BSc student in Electrical and Computer Engineering at Addis Ababa University, graduating in 2026. My journey in technology is driven by a curiosity for how complex systems work together to solve real-world problems.
              </p>
              <p>
                During my four-month internship at Phoenixopia, I gained invaluable experience in Software Quality Assurance and full-stack development. I contributed to testing production-level applications and worked on microservice-based authentication systems, which solidified my interest in scalable web technologies.
              </p>
              <p>
                Whether it's developing a library management system or a 2D lunar lander game, I enjoy the challenge of learning new tools like Godot 4 and GDScript to bring ideas to life.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="text-2xl font-bold text-blue-600">4+</h4>
                <p className="text-slate-600 text-sm">Months Internship</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="text-2xl font-bold text-blue-600">3+</h4>
                <p className="text-slate-600 text-sm">Key Projects</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative"
          >
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900">Personal Details</h3>
              <ul className="space-y-4">
                <li className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="font-semibold text-slate-700">Birthdate:</span>
                  <span className="text-slate-600">March 16, 2003</span>
                </li>
                <li className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="font-semibold text-slate-700">Location:</span>
                  <span className="text-slate-600">Addis Ababa, Ethiopia</span>
                </li>
                <li className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="font-semibold text-slate-700">Email:</span>
                  <span className="text-slate-600">ybirhanu525@gmail.com</span>
                </li>
                <li className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="font-semibold text-slate-700">Languages:</span>
                  <span className="text-slate-600">English, Amharic</span>
                </li>
              </ul>
              <div className="pt-4">
                 <p className="italic text-slate-500 text-sm">
                  "Currently pursuing my degree and looking for opportunities to grow in computer engineering."
                 </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
