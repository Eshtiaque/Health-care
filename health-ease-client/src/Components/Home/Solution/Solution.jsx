import React from 'react';
import { motion } from 'framer-motion';


const IconWebPlatform = () => (
  <svg className="w-10 h-10 text-white p-2 bg-blue-600 rounded-lg shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const IconSmartQueue = () => (
  <svg className="w-10 h-10 text-white p-2 bg-blue-600 rounded-lg shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H20" />
  </svg>
);

const IconDigitalRecords = () => (
  <svg className="w-10 h-10 text-white p-2 bg-blue-600 rounded-lg shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
  </svg>
);

const solutions = [
  {
    icon: <IconWebPlatform />,
    title: "Web-Based Platform",
    desc: "Accessible anywhere, anytime, with minimal infrastructure. No complex installations needed.",
    image: "./assets/1.webp",
    imageSide: "right"
  },
  {
    icon: <IconSmartQueue />,
    title: "Smart Queue Management",
    desc: "Automated patient flow from registration to consultation, reducing wait times significantly.",
    image: "./assets/2.jpeg",
    imageSide: "left"
  },
  {
    icon: <IconDigitalRecords />,
    title: "Digital Health Records",
    desc: "Secure, centralized, and easy-to-access patient information. No more lost paper records.",
    image: "./assets/4.avif",
    imageSide: "right"
  }
];

// --- Animation Variants ---
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 100, delay: 0.2 }
  },
};
// --- End of Variants ---

function Solution() {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="text-left mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">Our Solution</p>
          <p className="mt-2 text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            Introducing HealthEase
          </p>
          <p className="mt-4  text-xl text-gray-500">
            A lightweight, intuitive web application designed to modernize clinic operations.
          </p>
        </motion.div>

        <div className="space-y-24">
          
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              className={`grid grid-cols-1 md:grid-cols-2 gap-24 items-center 
                ${solution.imageSide === 'left' ? 'md:grid-flow-col-dense' : ''}`}
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              
              {/* --- Text Column --- */}
              <div className={`space-y-4 ${solution.imageSide === 'left' ? 'md:col-start-2' : ''}`}>
                <div className="flex items-center space-x-4">
                  {solution.icon}
                  <h3 className="text-2xl font-bold text-gray-900">{solution.title}</h3>
                </div>
                <p className="text-lg text-gray-600">
                  {solution.desc}
                </p>
              </div>

            {/* --- Image Column --- */}
              <motion.div 
                className={`
                  ${solution.imageSide === 'left' ? 'md:col-start-1' : ''}`}
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img 
                  src={solution?.image} 
                  alt={solution.title}
                  className=" h-72 w-96  object-cover" 
                />
              </motion.div>

            </motion.div>
          ))}
          
        </div>

      </div>
    </section>
  );
}

export default Solution;