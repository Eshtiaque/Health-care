import React, { Suspense } from 'react';
import { Canvas } from "@react-three/fiber";
import Hero3DObject from './Hero3DObject'; 

function Hero() {

  return (
    <div className=" bg-gradient-to-r from-blue-50 via-blue-100 to-blue-500 relative w-full h-[calc(100vh-64px)] overflow-hidden 
                     flex items-center justify-center animate-backgroundPan" 
      style={{ backgroundSize: '200% 200%' }}
    >
      {/* Background blobs */}
      <div className="absolute top-0 -left-1/4 w-72 h-72 bg-blue-200 rounded-full opacity-50 blur-3xl animate-blob"></div>
      <div className="absolute bottom-0 -right-1/4 w-72 h-72 bg-purple-200 rounded-full opacity-50 blur-3xl animate-blob animation-delay-4000"></div>

      {/* 3D Canvas container */}
      <div className="absolute blur-xs top-0 right-0 w-full h-full z-0 ">
        <Canvas>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} />
            
            <Hero3DObject />
          </Suspense>
        </Canvas>
      </div>

      {/* Text Content - Centered */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 relative z-10 text-center"> {/* grid-cols-1 ebong text-center add kora hoyeche */}

        <div className="py-8 p-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight">

            <span className="block">HealthEase:  </span>
            <span
              className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-500 
                           transition-all duration-500 hover:tracking-wide"
            >
             Smart Queue & Record System
            </span>
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto"> {/* max-w-3xl ebong mx-auto add kora hoyeche */}
            Transforming healthcare with efficiency and simplicity. Say goodbye to long queues and lost records.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-6 justify-center"> {/* justify-center add kora hoyeche */}
            <button
             href="/dashboard"
              onClick={(e) => e.preventDefault()}
              className="px-8 py-3 text-lg font-medium text-white bg-blue-600 rounded-xl border-none
                         transform transition-all duration-200 
                         hover:shadow-2xl hover:-translate-y-1.5 
                         active:translate-y-0"
            >
              Get Started
            </button>

            <button
            href="/login"
              onClick={(e) => e.preventDefault()}
              className="px-8 py-3 text-lg font-medium text-blue-700 bg-white rounded-xl border-none 
                         transform transition-all duration-200 
                         hover:shadow-2xl hover:-translate-y-1.5 
                          active:translate-y-0"
            >
              Patient Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;