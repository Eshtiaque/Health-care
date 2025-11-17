import React from 'react';
import { motion } from 'framer-motion';


const IconClock = () => (
  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconEfficiency = () => (
  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0h6" />
  </svg>
);

const IconCost = () => (
  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m0 0l3 3m-3-3l-3 3m3-3v7.5a.75.75 0 001.5 0V12m4.5 4h.75a.75.75 0 00.75-.75v-2.25a.75.75 0 00-.75-.75h-3.75a.75.75 0 00-.75.75V12a.75.75 0 00.75.75h1.5m3.75-7.5V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m0 0l3 3m-3-3l-3 3m3-3v7.5a.75.75 0 001.5 0V12m4.5 4h.75a.75.75 0 00.75-.75v-2.25a.75.75 0 00-.75-.75h-3.75a.75.75 0 00-.75.75V12a.75.75 0 00.75.75h1.5" />
  </svg>
);
// --- End of Impact Icons ---

const impactItems = [
  {
    icon: <IconClock />,
    stat: "40-60%",
    title: "Reduced Wait Time",
    desc: "Significantly cutting patient waiting periods and improving clinic flow."
  },
  {
    icon: <IconEfficiency />,
    stat: "95%+",
    title: "Boosted Staff Efficiency",
    desc: "Boosting staff productivity and patient satisfaction through streamlined digital processes."
  },
  {
    icon: <IconCost />,
    stat: "Low-Cost",
    title: "Easy Deployment",
    desc: "Built using cost-effective technologies for maximum affordability and portability."
  }
];

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, 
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

function Impact() {
  return (
    <section className="py-24 text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-base font-semibold  uppercase tracking-wide">Impact Metrics</p>
          <p className="mt-2 text-4xl md:text-5xl font-bold  tracking-tight">
            Results That Speak for Themselves
          </p>
          <p className="mt-4 max-w-3xl mx-auto text-xl ">
            HealthEase delivers tangible benefits, revolutionizing how clinics operate from day one.
          </p>
        </motion.div>

        <div className="">
          <motion.div 
            className="relative space-y-12" 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Animated Vertical Line */}
            <motion.div 
              className="absolute left-8 top-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-600"
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              transition={{ duration: 1, delay: 0.2, type: 'spring' }}
              viewport={{ once: true }}
              style={{ originY: 0 }} 
              aria-hidden="true"
            />

            {impactItems.map((item, index) => (
              <motion.div
                key={index}
                className="relative pl-24"
                variants={itemVariants}
              >
                <div className="absolute left-0  flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center z-10 shadow-lg
                                 ">
                  {item.icon}
                </div>
                
                <div className="relative p-8 rounded-2xl border border-white/10 
                                bg-white/5 backdrop-blur-lg shadow-xl
                                transform transition-all duration-300 hover:bg-white/10 hover:border-white/20">
                  <div className='flex justify-between'>
                 <div>
                   <h3 className="text-2xl font-bold  mt-3">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-lg ">
                    {item.desc}
                  </p>
                 </div>
                   <div>
                              <h4 className="text-4xl font-bold bg-clip-text text-transparent 
                                 bg-gradient-to-r from-blue-400 to-indigo-600">
                    {item.stat}
                  </h4>
                  </div>
                  </div>
                </div>
              </motion.div>
            ))}
            
          </motion.div>
        </div>

      </div>
    </section>
  );
}

export default Impact;