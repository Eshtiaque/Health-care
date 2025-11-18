import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  FaStethoscope, 
  FaMapMarkerAlt, 
  FaCalendarAlt, 
  FaClock, 
  FaHeartbeat,
  FaArrowLeft
} from 'react-icons/fa';

const timeSlots = [
  "10:00 AM - 10:15 AM",
  "10:15 AM - 10:30 AM",
  "10:30 AM - 10:45 AM",
  "11:00 AM - 11:15 AM",
  "11:15 AM - 11:30 AM",
  "11:30 AM - 11:45 AM"
];

const formatDate = (date) => {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const DoctorProfilePage = () => {
  const { id } = useParams(); 
  const navigate = useNavigate(); 

  const [doctor, setDoctor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(today.getDate() + 2);

  const availableDates = [
    formatDate(today), 
    formatDate(tomorrow), 
    formatDate(dayAfter)  
  ];

  useEffect(() => {
    const fetchDoctorDetails = async () => {
      try {
        const response = await fetch(`https://health-care-server-eta.vercel.app/doctors/${id}`);
        const data = await response.json();
        const foundDoctor = data.find(doc => doc.id === parseInt(id));
        
        if (foundDoctor) {
          setDoctor(foundDoctor);
        } else {
          console.error("Doctor not found!");
        }
      } catch (error) {
        console.error("Failed to fetch doctor details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDoctorDetails();
  }, [id]); 

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      alert("Please select a date and time slot.");
      return;
    }


    
    console.log("Booking Confirmed:", {
      doctorId: doctor.id,
      doctorName: doctor.name,
      date: selectedDate,
      time: selectedTime,
    });


    navigate('/queue/q123');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <FaHeartbeat className="text-5xl text-blue-600 animate-pulse" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center text-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Doctor Not Found</h2>
          <Link to="/doctors" className="text-blue-600 hover:underline mt-4 inline-block">
            &larr; Back to Doctors List
          </Link>
        </div>
      </div>
    );
  }

  
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          
          <div className="md:w-1/2 p-8 bg-gradient-to-b from-blue-50 to-gray-50 border-r border-gray-200">
            <Link to="/doctors" className="flex items-center gap-2 text-blue-600 hover:underline mb-6">
              <FaArrowLeft /> Back to list
            </Link>
            <img 
              src={doctor.image} 
              alt={doctor.name}
              className="w-40 h-40 rounded-full object-cover mx-auto shadow-lg border-4 border-white"
            />
            <h1 className="text-4xl font-extrabold text-gray-900 text-center mt-6">{doctor.name}</h1>
            <p className="text-2xl font-semibold text-blue-600 text-center mt-2">{doctor.specialty}</p>
            
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3 text-gray-700">
                <FaStethoscope className="text-2xl text-blue-500 flex-shrink-0" />
                <span>
                  <h3 className="font-semibold">About Me (Demo)</h3>
                  <p className="text-gray-600">Dr. {doctor.name} is a leading {doctor.specialty} with 10+ years of experience in managing complex patient cases.</p>
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FaMapMarkerAlt className="text-xl text-blue-500 flex-shrink-0" />
                <span>{doctor.hospital}</span>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <FaCalendarAlt /> Book Appointment
            </h2>

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-700 mb-3">Select Date</h3>
              <div className="flex gap-3">
                {availableDates.map(date => (
                  <button 
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`py-3 px-6 rounded-lg font-semibold border-2 transition
                      ${selectedDate === date 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                  >
                    {date}
                  </button>
                ))}
              </div>
            </div>

            {selectedDate && (
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-700 mb-3">Select Time Slot</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {timeSlots.map(time => (
                    <button 
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 px-4 rounded-lg font-medium border-2 transition text-sm
                        ${selectedTime === time 
                          ? 'bg-blue-600 text-white border-blue-600' 
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                        }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleBooking}
              disabled={!selectedDate || !selectedTime}
              className="w-full bg-blue-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg text-lg
                        transition duration-300 ease-in-out transform hover:scale-105
                        disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none"
            >
              Confirm & Join Queue 
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfilePage;