import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaFilter, FaHeartbeat, FaMapMarkerAlt, FaStethoscope } from 'react-icons/fa';

// একটি কার্ড কম্পোনেন্ট (প্রতিটি ডাক্তারের জন্য)
const DoctorCard = ({ doctor }) => (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-1">
    <div className="h-48 overflow-hidden">
      <img 
        src={doctor.image} 
        alt={doctor.name}
        className="w-full h-full object-cover" 
      />
    </div>
    <div className="p-5">
      <h3 className="text-2xl font-bold text-gray-900 mb-1">{doctor.name}</h3>
      <p className="text-lg font-semibold text-blue-600 mb-3">{doctor.specialty}</p>
      <div className="flex items-start gap-2 text-gray-600 mb-4">
        <FaMapMarkerAlt className="text-gray-400 mt-1 flex-shrink-0" />
        <span>{doctor.hospital}</span>
      </div>
      <Link 
        to={`/doctors/${doctor.id}`}
        className="w-full block text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
      >
        View Profile & Book
      </Link>
    </div>
  </div>
);

// প্রধান পেজ কম্পোনেন্ট
const DoctorsPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // 1. doctors.json থেকে ডেটা ফেচ
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch('/doctors.json');
        const data = await response.json();
        setDoctors(data);
        setFilteredDoctors(data);
        
        // সব ইউনিক স্পেশালিটি বের করা
        const uniqueSpecialties = [...new Set(data.map(doc => doc.specialty))];
        setSpecialties(uniqueSpecialties);
        
      } catch (error) {
        console.error("Failed to fetch doctors:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  // 2. সার্চ এবং ফিল্টার লজিক
  useEffect(() => {
    let result = doctors;

    // সার্চ টার্ম দিয়ে ফিল্টার
    if (searchTerm) {
      result = result.filter(doc => 
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.hospital.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // স্পেশালিটি দিয়ে ফিল্টার
    if (selectedSpecialty) {
      result = result.filter(doc => doc.specialty === selectedSpecialty);
    }

    setFilteredDoctors(result);
  }, [searchTerm, selectedSpecialty, doctors]);


  // লোডিং UI
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <FaHeartbeat className="text-5xl text-blue-600 animate-pulse mx-auto" />
          <p className="text-xl text-gray-700 mt-4">Finding Doctors...</p>
        </div>
      </div>
    );
  }

  // প্রধান UI
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-3">Find Your Doctor</h1>
          <p className="text-lg text-gray-600">Book appointments with the best doctors.</p>
        </header>

        {/* Search & Filter Bar */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8 flex flex-col md:flex-row gap-4">
          
          {/* Search Input */}
          <div className="relative flex-grow">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <FaSearch />
            </span>
            <input
              type="text"
              placeholder="Search by doctor name or hospital..."
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          {/* Specialty Filter */}
          <div className="relative flex-shrink-0 w-full md:w-64">
             <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <FaStethoscope />
            </span>
            <select
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-800 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
            >
              <option value="">All Specialties</option>
              {specialties.map(specialty => (
                <option key={specialty} value={specialty}>{specialty}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        ) : (
          <div className="text-center bg-white p-12 rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold text-gray-800">No Doctors Found</h2>
            <p className="text-gray-600 mt-2">Try adjusting your search or filter criteria.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default DoctorsPage;