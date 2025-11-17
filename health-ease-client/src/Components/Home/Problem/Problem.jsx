import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

const PerspectiveImage = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateY = useTransform(x, [-0.5, 0.5], [10, -10]);
  const rotateX = useTransform(y, [-0.5, 0.5], [-10, 10]);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) / (rect.width / 2));
    y.set((event.clientY - rect.top - rect.height / 2) / (rect.height / 2));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className="w-full h-full relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1200px" }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="w-full h-full rounded-lg"
      >
        <img
          src="https://placehold.co/600x400/1e40af/ffffff?text=Smart+Clinic+Illustration"
          alt="Smart Clinic 3D Illustration"
          className="w-full h-auto rounded-lg shadow-2xl"
        />
      </motion.div>
    </motion.div>
  );
};


const IconQueue = () => (
  <svg className="w-12 h-12 text-blue-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 016-6h6m6 3h-3v-3m0 3v3m0-3h3m-6 0h3m-3 3h3" />
  </svg>
);

const IconPaper = () => (
  <svg className="w-12 h-12 text-blue-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
  </svg>
);

const IconCost = () => (
  <svg className="w-12 h-12 text-blue-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0c-1.657 0-3-.895-3-2s1.343-2 3-2 3-.895 3-2-1.343-2-3-2m-9 4a9 9 0 1118 0 9 9 0 0118 0z" />
  </svg>
);



const problems = [
  {
    icon: <IconQueue />,
    title: "Inefficient Queues",
    desc: "Long patient wait times and manual queue management lead to frustration and decreased patient satisfaction."
  },
  {
    icon: <IconPaper />,
    title: "Paper-Based Records",
    desc: "Reliance on physical documents results in data loss, confusion, and inadequate patient tracking."
  },
  {
    icon: <IconCost />,
    title: "Costly Digital Systems",
    desc: "Many existing digital solutions are prohibitively expensive or overly complex for small community clinics."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 100 }
  },
};

const cardContentVariants = {
  rest: { 
    translateZ: 0, 
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 20 }
  },
  hover: {
    translateZ: 40,
    scale: 1.05,
    transition: { type: 'spring', stiffness: 300, damping: 20 }
  }
};


function Problem() {
  return (
    <>
      

      <section className="py-24 bg-gray-50">
        <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div 
            className="text-left mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="mt-2  text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Long Queues, Lost Records, Low Efficiency
            </p>
            <p className="mt-4    text-xl text-gray-500">
              Small community clinics often grapple with significant operational challenges that directly impact patient care.
            </p>
          </motion.div>

          <motion.div 
            className="grid  grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {problems.map((problem, index) => (
              <motion.div 
                key={index} 
                className="bg-slate-50 p-8 border-b-4 border-blue-400  rounded-xl shadow-lg text-center"
                variants={cardVariants}
                
                style={{ perspective: "800px", transformStyle: "preserve-3d" }}
                initial="rest"
                whileHover="hover"
                animate="rest"
              >
                <motion.div variants={cardContentVariants}>
                  {problem.icon}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{problem.title}</h3>
                  <p className="text-base text-gray-500">{problem.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>
    </>
  );
}

export default Problem;