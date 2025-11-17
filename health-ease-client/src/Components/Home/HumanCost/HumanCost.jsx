import React from 'react';
import { motion } from 'framer-motion';

const IconFrustration = () => (
  <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
  </svg>
);


const IconBurnout = () => (
  <svg className="w-12 h-12 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.967l-1.58.913a2 2 0 01-1.89 0l-1.58-.914a6 6 0 00-3.86-.967l-2.387.477a2 2 0 00-1.022.547H3V6a2 2 0 012-2h14a2 2 0 012 2v9.428h-2.572zM10 12h4"></path>
  </svg>
);

function HumanCost() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl  mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="text-end mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">The Human Cost</p>
          <p className="mt-2 text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
            The Human Cost of Inefficiency
          </p>
          <p className="mt-4  text-end  text-xl text-gray-500">
            Beyond the financial implications, these inefficiencies take a heavy toll on both patients and healthcare providers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <motion.div
            className="bg-blue-50 p-6 rounded-xl shadow-lg border-l-4 border-blue-500 flex items-start space-x-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 100 }}
          >
            <div className="flex-shrink-0">
              <IconFrustration />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Patient Frustration</h3>
              <p className="text-base text-gray-600">
                Extended wait times and disorganized records lead to patient dissatisfaction and, at times, delayed care.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="bg-blue-50 p-6 rounded-xl shadow-lg border-l-4 border-blue-500 flex items-start space-x-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 100 }}
          >
            <div className="flex-shrink-0">
              <IconBurnout />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Staff Burnout</h3>
              <p className="text-base text-gray-600">
                Manual processes and the hunt for misplaced files contribute to increased stress and burnout among clinic staff.
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

export default HumanCost;
