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
              subtitle="An engineer who connects hardware thinking with modern software development."
            />
            <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
              <p>
                I am Yosef Birhanu, an Electrical and Computer Engineering graduate from Addis Ababa University,
                where I completed my BSc from 03/2022 to 07/2026 with Great Distinction in the Computer Engineering stream.
                My work sits at the intersection of software engineering, embedded systems, and practical problem solving.
              </p>
              <p>
                I enjoy building full-stack applications with technologies like Spring Boot, React, Node.js, React Native,
                MySQL, and MongoDB, while also staying close to the hardware side through embedded systems, microcomputers,
                and interfacing.
              </p>
              <p>
                From smart transport systems to library software and game development in Godot 4, I like turning ideas
                into useful and engaging products that solve real needs.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="text-2xl font-bold text-blue-600">2026</h4>
                <p className="text-slate-600 text-sm">Graduation Year</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="text-2xl font-bold text-blue-600">2</h4>
                <p className="text-slate-600 text-sm">Languages</p>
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
                  "I build with both engineering precision and developer curiosity, always aiming for useful, reliable products."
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
