import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUserCircle, 
  FaCalendarCheck, 
  FaUsers, 
  FaClock, 
  FaNotesMedical, 
  FaArrowRight, 
  FaBookMedical ,
  FaHeartbeat
} from 'react-icons/fa';


const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [appointment, setAppointment] = useState(null);
  const [queue, setQueue] = useState(null);
  const [visits, setVisits] = useState([]);
  const [isLoading, setIsLoading] = useState(true); 

  useEffect(() => {
    
    const fetchData = async () => {
      try {
        const response = await fetch('/data.json'); 
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        
      
        setUserData(data.user);
        setAppointment(data.upcomingAppointment);
        setQueue(data.liveQueue);
        setVisits(data.pastVisits);
        
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []); 

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <FaHeartbeat className="text-5xl text-blue-600 animate-pulse mx-auto" />
          <p className="text-xl text-gray-700 mt-4">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Welcome back, {userData ? userData.name : 'Guest'}! 
          </h1>
          <p className="text-lg text-gray-600">Here's your health summary.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 space-y-6">

            {/* 1. Upcoming Appointment Card */}
            {appointment && ( 
              <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold">Upcoming Appointment</h2>
                  <FaCalendarCheck className="text-3xl opacity-80" />
                </div>
                <div className="border-t border-blue-400 pt-4">
                  <h3 className="text-3xl font-bold">{appointment.doctor}</h3>
                  <p className="text-lg text-blue-100">{appointment.specialty}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-blue-50">
                    <span className="flex items-center gap-2">
                      <FaClock /> {appointment.date} at {appointment.time}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Live Queue Status Card */}
            {queue && (
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold text-gray-800">Live Queue Status</h2>
                  <FaUsers className="text-3xl text-red-500 animate-pulse" />
                </div>
                <div className="flex flex-col md:flex-row justify-around items-center text-center gap-4">
                  <div>
                    <p className="text-gray-500">Your Number</p>
                    <p className="text-5xl font-extrabold text-blue-600">{queue.yourNumber}</p>
                  </div>
                  <div className="hidden md:block border-l h-16 border-gray-300"></div>
                  <div>
                    <p className="text-gray-500">Now Serving</p>
                    <p className="text-5xl font-extrabold text-gray-700">{queue.currentNumber}</p>
                  </div>
                  <div className="hidden md:block border-l h-16 border-gray-300"></div>
                  <div>
                    <p className="text-gray-500">Est. Wait Time</p>
                    <p className="text-3xl font-bold text-gray-700">~{queue.estimatedTime} min</p>
                  </div>
                </div>
                <Link to={`/queue/${queue.id}`} className="mt-6 block text-center text-blue-600 font-semibold hover:underline">
                  View Live Queue Details &rarr;
                </Link>
              </div>
            )}

          
            {!appointment && !queue && (
              <div className="bg-white p-8 rounded-xl shadow-lg text-center">
                <h2 className="text-2xl font-semibold text-gray-800">No appointments scheduled</h2>
                <p className="text-gray-600 mt-2 mb-4">You have no upcoming appointments or active queues.</p>
                <Link to="/doctors" className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition">
                  Book an Appointment
                </Link>
              </div>
            )}

          </div>

         
          <div className="lg:col-span-1 space-y-6">
            
            {/* 3. Quick Actions Cards */}
            <div className="space-y-4">
              <Link to="/doctors" className="flex items-center justify-between p-6 bg-white rounded-xl shadow-lg transition duration-300 hover:shadow-xl hover:bg-blue-50 transform hover:-translate-y-1">
                <div>
                  <FaBookMedical className="text-3xl text-blue-600 mb-2" />
                  <h3 className="text-xl font-semibold text-gray-800">Book New Appointment</h3>
                  <p className="text-gray-500">Find doctors and book a slot</p>
                </div>
                <FaArrowRight className="text-gray-400 text-2xl" />
              </Link>
              
              <Link to="/records" className="flex items-center justify-between p-6 bg-white rounded-xl shadow-lg transition duration-300 hover:shadow-xl hover:bg-blue-50 transform hover:-translate-y-1">
                <div>
                  <FaNotesMedical className="text-3xl text-teal-600 mb-2" />
                  <h3 className="text-xl font-semibold text-gray-800">View Medical Records</h3>
                  <p className="text-gray-500">See your past prescriptions</p>
                </div>
                <FaArrowRight className="text-gray-400 text-2xl" />
              </Link>
            </div>

            {/* 4. Past Visits */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Past Visits</h3>
              {visits.length > 0 ? (
                <ul className="space-y-3">
                  {visits.map((visit) => ( 
                    <li key={visit.id} className="flex justify-between items-center text-gray-700 border-b pb-2">
                      <span>
                        <p className="font-semibold">{visit.doctor}</p>
                        <p className="text-sm text-gray-500">{visit.date}</p>
                      </span>
                      <Link to={`/records/${visit.id}`} className="text-sm text-blue-600 hover:underline">View</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No past visits found.</p>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;