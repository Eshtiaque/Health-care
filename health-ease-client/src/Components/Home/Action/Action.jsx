import React from 'react';
import { motion } from 'framer-motion';

function Action() {
  return (
    <section className="py-24  overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-medium text-black tracking-tight leading-tight">
            Ready to Revolutionize Your Clinic?
          </h2>
          <p className="mt-4 text-xl text-blue-500 max-w-3xl mx-auto">
            Join the HealthEase ecosystem today and start delivering smarter, faster, and simpler patient care.
          </p>
        </motion.div>

        {/* Buttons */}
        <motion.div 
          className="mt-10 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          
          <motion.a
            href="/register"
            className="w-full btn sm:w-auto px-8 border-none py-6 text-lg font-bold text-blue-700 bg-white rounded-lg shadow-3xl"
            // Prominent hover effect for the main CTA
            whileHover={{ scale: 1.1, boxShadow: "0px 10px 30px rgba(255, 255, 255, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Register Your Clinic Now
          </motion.a>
          
          <motion.a
            href="/login"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <button className="w-full btn sm:w-auto px-8 py-6 border-none text-lg font-bold text-white bg-blue-600  rounded-lg hover:bg-white hover:text-blue-700 transition duration-300"
>
            Patient Login
            </button>
          </motion.a>
          
        </motion.div>

      </div>
    </section>
  );
}

export default Action;