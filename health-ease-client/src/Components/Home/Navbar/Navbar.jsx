import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaUserCircle } from 'react-icons/fa'; 

function Navbar() {
  // State for toggling the mobile menu
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'About', path: '/about' }, 
    { title: 'Dashboard', path: '/dashboard' }, 
    { title: 'guest', path: '/guest' },
  ];

  return (
    <nav className=" backdrop-blur-xl bg-gradient-to-r from-blue-100 via-white to-purple-100  w-full sticky top-0 z-50 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              HealthEase
            </Link>
          </div>

     
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.title}
                to={link.path}
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                {link.title}
              </Link>
            ))}
          </div>

        
          <div className="hidden md:flex items-center space-x-4">
            
            
            <Link
              to="/login"
            >
                <button className=" bg-blue-600 text-white 
                 px-4 py-1 text-center items-center rounded-md border-none text-sm font-medium"> Sign In</button>
             
            </Link>

            <FaUserCircle className="text-gray-400" size={38} />
            
           
          </div>

         
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
          
        </div>
      </div>


      <div className={`${isOpen ? 'block' : 'hidden'} md:hidden`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          

          {navLinks.map((link) => (
            <Link
              key={link.title}
              to={link.path}
              className="text-gray-700 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)} 
            >
              {link.title}
            </Link>
          ))}

          {/* Mobile Auth Buttons */}
          <Link
            to="/login"
            className="btn text-gray-700 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium"
            onClick={() => setIsOpen(false)}
          >
            Sign In
          </Link>

          <div className="flex items-center space-x-3 px-3 py-2 border-b mb-2">
            <FaUserCircle className="text-gray-400" size={32} />
            <div className="text-base font-medium text-gray-800">
              Guest
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;