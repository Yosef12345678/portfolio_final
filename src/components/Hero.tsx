import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-slate-900">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-slate-900 -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-900 -z-10" />

      {/* Animated background shapes */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse -z-10" />
      <div
        className="absolute bottom-20 left-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse -z-10"
        style={{ animationDelay: '1s' }}
      />
      <div
        className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-400/5 rounded-full blur-3xl animate-pulse -z-10"
        style={{ animationDelay: '2s' }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxncm91cCBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiPjxwYXRoIGQ9Ik0zNiAzNHYySDI0di0yaDEyek0zNCAzMnYySDI2di0yaDh6Ii8+PC9ncm91cD48L2c+PC9zdmc+')] opacity-30 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            Available for opportunities
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Hi, I'm <br />
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Yosef Birhanu
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
            An Electrical and Computer Engineering graduate from Addis Ababa
            University with Very great distinction, building practical software
            across full-stack applications, embedded systems, and interactive
            projects.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-600/30"
            >
              View My Work
              <ArrowRight size={18} />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-lg font-semibold hover:bg-white/10 transition-colors flex items-center gap-2 backdrop-blur-sm"
            >
              Get in Touch
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex gap-8 mt-12"
          >
            <div>
              <div className="text-3xl font-bold text-white">4+</div>
              <div className="text-sm text-slate-400">Years Experience</div>
            </div>

            <div>
              <div className="text-3xl font-bold text-white">10+</div>
              <div className="text-sm text-slate-400">Projects Completed</div>
            </div>

            <div>
              <div className="text-3xl font-bold text-white">5+</div>
              <div className="text-sm text-slate-400">Technologies</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative justify-self-center lg:justify-self-end"
        >
          <motion.div
            className="relative inline-block max-w-xs md:max-w-sm lg:max-w-md"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-blue-500/15 rounded-3xl blur-2xl" />

            {/* Image Frame */}
            <div className="relative rounded-3xl overflow-hidden border border-blue-500/30 shadow-2xl shadow-blue-900/50 bg-slate-800/30 backdrop-blur-xl">
              <img
                src="/profile.png"
                alt="Yosef Birhanu"
                className="block w-full h-auto rounded-3xl"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;