import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeader = ({ title, subtitle, centered = false }: SectionHeaderProps) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{title}</h2>
        {subtitle && (
          <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0">
            {subtitle}
          </p>
        )}
        <div className={`h-1.5 w-20 bg-blue-600 mt-2 ${centered ? 'mx-auto' : ''} rounded-full`} />
      </motion.div>
    </div>
  );
};

export default SectionHeader;