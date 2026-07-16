import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { User, Code, Zap, Award } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Award className="text-blue-400" size={24} />, value: "2026", label: "Graduation Year" },
    { icon: <Code className="text-blue-400" size={24} />, value: "10+", label: "Projects" },
    { icon: <Zap className="text-blue-400" size={24} />, value: "4+", label: "Years Coding" },
    { icon: <User className="text-blue-400" size={24} />, value: "2", label: "Languages" },
  ];

  return (
    <section id="about" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-900 -z-10" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader
              title="About Me"
              subtitle="An engineer who connects hardware thinking with modern software development."
            />
            <div className="space-y-6 text-slate-300 leading-relaxed text-lg">
              <p>
                I am Yosef Birhanu, an Electrical and Computer Engineering graduate from Addis Ababa University,
                where I completed my BSc from 03/2022 to 07/2026 with Very Great Distinction in the Computer Engineering stream.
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

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mt-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-blue-500/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                      {stat.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">{stat.value}</h4>
                      <p className="text-slate-400 text-sm">{stat.label}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Glass card effect */}
            <div className="relative bg-slate-800/30 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/50 shadow-2xl">
              {/* Animated glow border */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl opacity-20 blur-sm" />
              
              <div className="relative">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-1 h-6 bg-blue-500 rounded-full" />
                  Personal Details
                </h3>
                <ul className="space-y-4">
                  {[
                    { label: 'Birthdate', value: 'March 16, 2003' },
                    { label: 'Location', value: 'Addis Ababa, Ethiopia' },
                    { label: 'Email', value: 'ybirhanu525@gmail.com' },
                    { label: 'Languages', value: 'English, Amharic' },
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex justify-between items-center p-3 rounded-lg hover:bg-slate-700/30 transition-colors border-b border-slate-700/50 last:border-0"
                    >
                      <span className="font-semibold text-slate-300">{item.label}:</span>
                      <span className="text-slate-400">{item.value}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-slate-700/50">
                  <p className="italic text-slate-400 text-sm flex items-center gap-2">
                    <span className="text-blue-400 text-lg">"</span>
                    I build with both engineering precision and developer curiosity, always aiming for useful, reliable products.
                    <span className="text-blue-400 text-lg">"</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;