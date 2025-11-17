import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IconReducedWaitTime = () => (
  <svg className="w-10 h-10 text-white p-2 bg-blue-600 rounded-lg shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconEnhancedCare = () => (
  <svg className="w-10 h-10 text-white p-2 bg-blue-600 rounded-lg shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const IconOptimizedOps = () => (
  <svg className="w-10 h-10 text-white p-2 bg-blue-600 rounded-lg shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
  </svg>
);

const IconImprovedExp = () => (
  <svg className="w-10 h-10 text-white p-2 bg-blue-600 rounded-lg shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
// --- End of Vision Icons ---

const visionItems = [
  {
    icon: <IconReducedWaitTime />,
    title: "Reduced Wait Times",
    desc: "Seamless patient flow from check-in to consultation, drastically cutting down on waiting periods."
  },
  {
    icon: <IconEnhancedCare />,
    title: "Enhanced Care",
    desc: "Freeing up staff to focus on patients, not paperwork, leading to better healthcare outcomes."
  },
  {
    icon: <IconOptimizedOps />,
    title: "Optimized Operations",
    desc: "Using data-driven insights to manage resources, scheduling, and clinic performance efficiently."
  },
  {
    icon: <IconImprovedExp />,
    title: "Improved Experience",
    desc: "Creating a stress-free and transparent environment for both patients and clinic staff."
  }
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, 
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 }, 
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { type: 'spring', stiffness: 100 }
  },
};
// --- End of Variants ---


function OurVision() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Our Vision</p>
          <p className="mt-2 text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            A Smarter Clinic Ecosystem
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Imagine a healthcare environment where efficiency and patient well-being are paramount.
          </p>
        </motion.div>

        <motion.div 
          className="max-w-7xl mx-auto grid grid-cols-2 gap-4 "
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          
          {visionItems.map((item, index) => (
            <motion.div
              key={index}
              className="flex items-start space-x-6 p-6 bg-gradient-to-t from-blue-300 via-white to-blue-50 rounded-lg shadow-md" 
              variants={itemVariants}
              whileHover={{ scale: 1.03, shadow: "0px 10px 20px rgba(0, 0, 0, 0.1)" }}
            >
              <div className="flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-base text-gray-600">{item.desc}</p>
              </div>
            </motion.div>
          ))}
          
        </motion.div>

      </div>
    </section>
  );
}

export default OurVision;