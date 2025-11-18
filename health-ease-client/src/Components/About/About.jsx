import React from 'react';
import { 
  FaUsers, 
  FaNotesMedical, 
  FaCalendarCheck, 
  FaLinkedin, 
  FaGithub,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa';

// A reusable card component for team members
const TeamMemberCard = ({ name, title, imageUrl, linkedin, github }) => (
  <div className="bg-gradient-to-b from-blue-50 via-blue-200 to-blue-50 p-6 rounded-lg shadow-lg text-center transform transition-all duration-300 hover:shadow-2xl hover:scale-105">
    <img 
      src={imageUrl || 'https://via.placeholder.com/150'} 
      alt={name}
      className="w-32 h-32 rounded-full mx-auto mb-4 bg-gray-200 object-cover" 
    />
    <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
    <p className="text-blue-600 mb-4">{title}</p>
    <div className="flex justify-center space-x-4 text-gray-500">
      {linkedin && (
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-gray-900">
          <FaLinkedin size={24} />
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" className= "text-black hover:text-gray-900">
          <FaGithub size={24} />
        </a>
      )}
    </div>
  </div>
);

const AboutPage = () => {
  return (
    <div className="bg-gray-50 text-gray-800">

      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-700 to-teal-600 text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl font-extrabold mb-4">
            About HealthEase
          </h1>
          <p className="text-xl font-light text-blue-100">
            Our mission is to make healthcare simple, fast, and effective through smart technology.
          </p>
        </div>
      </header>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-right">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Our Mission
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            At HealthEase, our primary goal is to eliminate long waiting times at hospitals and clinics by providing a seamless smart queue system. We are also dedicated to digitizing health records, making them secure, easily accessible, and efficient for both patients and healthcare providers. We believe in creating a healthcare environment where technology works for people.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl  font-bold text-left text-gray-900 mb-12">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            <div className="bg-gradient-to-t from-blue-300 via-blue-200 to-blue-50  p-8 rounded-xl shadow-lg text-center transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <FaUsers className="text-blue-600 text-5xl mb-5 mx-auto" />
              <h3 className="text-2xl font-semibold mb-3">Smart Queue Management</h3>
              <p className="text-gray-600">
                Remotely get in line and track your real-time position, reducing physical waiting times.
              </p>
            </div>
            
            <div className="bg-gradient-to-b from-blue-300 via-blue-200 to-blue-50 p-8 rounded-xl shadow-lg text-center transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <FaNotesMedical className="text-blue-600 text-5xl mb-5 mx-auto" />
              <h3 className="text-2xl font-semibold mb-3">Digital Health Records (EHR)</h3>
              <p className="text-gray-600">
                Securely store and access all your medical records online, anytime, anywhere.
              </p>
            </div>

            <div className="bg-gradient-to-t from-blue-300 via-blue-200 to-blue-50 p-8 rounded-xl shadow-lg text-center transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <FaCalendarCheck className="text-blue-600 text-5xl mb-5 mx-auto" />
              <h3 className="text-2xl font-semibold mb-3">Easy Appointments</h3>
              <p className="text-gray-600">
                Easily book, manage, and get reminders for your appointments with preferred doctors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 ">
        <div className="max-w-6xl mx-auto px-6 ">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 ">
            <TeamMemberCard 
              name="Eshtiaque" 
              title="Developer"
              imageUrl="./assets/sajid.jpeg"
              linkedin="https://www.linkedin.com/in/eshtiaque-ahmed/"
              github="https://github.com/Eshtiaque"
            />
            <TeamMemberCard 
              name="Tasnia" 
              title="Developer"
              imageUrl="./assets/tasniaaaaaa.jpeg"
              linkedin="https://www.linkedin.com/in/tasnia-washim-111831336/"
              github="https://github.com/tasniawashim"
            />
            <TeamMemberCard 
              name="Mushfiq" 
              title="Developer"
              imageUrl="./assets/muafiq.jpeg"
              linkedin="https://www.linkedin.com/in/mushfiq525?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              github="https://github.com/mushfiq525"
            />
            <TeamMemberCard 
              name="Ruhit" 
              title="Developer"
              imageUrl="./assets/ruhit.jpeg"
              linkedin="https://www.linkedin.com/in/md-tanvir-islam-120699206/"
              github="https://github.com/Tanvir284"
            />
          </div>
        </div>
      </section>

      {/* Location & Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Visit Our Office
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <FaMapMarkerAlt className="text-blue-600 text-3xl mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold">Address</h3>
                  <p className="text-gray-600">BUBT, Mirpur-2, Dhaka, Bangladesh</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <FaPhone className="text-blue-600 text-2xl" />
                <div>
                  <h3 className="text-xl font-semibold">Phone</h3>
                  <p className="text-gray-600">+880 1234 567890</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <FaEnvelope className="text-blue-600 text-2xl" />
                <div>
                  <h3 className="text-xl font-semibold">Email</h3>
                  <p className="text-gray-600">contact@healthease.com</p>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-xl shadow-2xl overflow-hidden h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.1897417379255!2d90.3545385747938!3d23.811850986415457!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c12015382851%3A0x3ceca92fcf1a72d2!2sBangladesh%20University%20of%20Business%20and%20Technology%20(BUBT)!5e0!3m2!1sen!2sbd!4v1763379779933!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;