import React from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaHeartbeat } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { IoIosArrowBack } from "react-icons/io";


const InputWithIcon = ({ icon, type, placeholder, id }) => (
  <div className="relative mb-4">
    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
      {icon}
    </span>
    <input
      type={type}
      id={id}
      placeholder={placeholder}
      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
      required
    />
  </div>
);

const SignIn = () => {
  return (
    <div className="min-h-screen bg-white relative">
      
      <svg className="absolute w-0 h-0">
        <defs>
          <clipPath id="waveClipPathRight" clipPathUnits="objectBoundingBox">
            <path d="M 0.5,0 Q 0.45,0.25 0.5,0.5 Q 0.55,0.75 0.5,1 L 1,1 L 1,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div 
        className="hidden lg:block absolute inset-0 text-white p-12"
        style={{
          clipPath: 'url(#waveClipPathRight)', 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-bl from-blue-700 via-blue-500 to-blue-300 overflow-hidden">
          <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-teal-800 rounded-full opacity-30 blur-2xl"></div>
          <div className="absolute -top-32 -right-20 w-96 h-96 bg-blue-500 rounded-full opacity-30 blur-2xl"></div>
        </div>


        <div className="relative z-10 flex flex-col justify-center items-end h-full ml-[50%] max-w-[45%]"> 
          
          <h1 className="text-5xl  font-extrabold mb-4 text-shadow-lg">
            <FaHeartbeat className="text-7xl  mb-6 mx-auto animate-pulse " />
            Welcome Back!
          </h1>
          <p className="text-xl text-teal-100 text-center">
            Access your smart queue and digital health records instantly.
          </p>
        </div>
      </div>

  
      <div className="w-full lg:w-1/2 relative z-20 flex items-center justify-center min-h-screen p-8 md:p-12">
        <div className="w-full max-w-md">
       
          <div className="lg:hidden text-center mb-8">
            <FaHeartbeat className="text-5xl text-blue-600 mx-auto" />
            <h1 className="text-3xl font-bold text-gray-900">HealthEase</h1>
          </div>
          <div className='flex gap-2 flex-row items-center'>
           <Link to={"/"}> <IoIosArrowBack  className='text-black text-3xl mb-6'/></Link>
          <h2 className="text-4xl  font-bold text-gray-900 mb-8 text-left">
              Sign In
          </h2>
          </div>
          
          <form>
            <InputWithIcon 
              icon={<FaEnvelope />} 
              type="email" 
              id="email" 
              placeholder="Email Address" 
            />
            <InputWithIcon 
              icon={<FaLock />} 
              type="password" 
              id="password" 
              placeholder="Password" 
            />

            <div className="text-left mb-6">
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
            >
              Sign In
            </button>
          </form>
          
          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-4 text-gray-500">OR</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
          
          <button
            className="w-full flex justify-center items-center bg-white border border-gray-300 hover:bg-gray-100 text-gray-800 font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300 ease-in-out"
          >
            <FcGoogle className="text-2xl mr-3" />
            Sign In with Google
          </button>
          
          <p className="text-left text-gray-600 mt-8">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-600 hover:underline font-semibold">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;