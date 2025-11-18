import React, { useState, useEffect } from 'react';
import { FaUserPlus, FaUsers, FaTrashAlt, FaEdit, FaTimes, FaSpinner, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const API_BASE_URL = 'https://health-care-server-eta.vercel.app/guest-bookings'; 

const doctorList = [
    "Dr. Alim Rahman", "Dr. Selina Hayat", "Dr. Baren Mondol", "Dr. Asif Iqbal", "Dr. Farzana Ahmed"
];

const GuestPage = () => {
    const [guestData, setGuestData] = useState([]);
    const [formState, setFormState] = useState({
        patientName: '',
        age: '',
        number: '',
        doctorName: doctorList[0],
    });
    const [editingId, setEditingId] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');
    console.log(API_BASE_URL);

    const fetchGuests = async () => {
        setIsLoading(true);
        setError('');
        try {
            const response = await fetch(API_BASE_URL);
            if (!response.ok) {
                 throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            setGuestData(data);
        } catch (err) {
            setError('Failed to fetch data. Check server logs or CORS setup.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchGuests();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        const method = editingId ? 'PATCH' : 'POST';
        const url = editingId ? `${API_BASE_URL}/${editingId}` : API_BASE_URL;

        try {
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formState),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || `Failed to ${method === 'POST' ? 'create' : 'update'} entry.`);
            }

            
            await fetchGuests(); 
            handleReset(); 

        } catch (err) {
            setError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this guest entry?")) return;

        try {
            const response = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
            if (!response.ok) throw new Error("Deletion failed.");

            
            setGuestData(guestData.filter(guest => guest._id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEdit = (entry) => {
        setEditingId(entry._id);
        setFormState({
            patientName: entry.patientName,
            age: entry.age,
            number: entry.number,
            doctorName: entry.doctorName,
        });
        setError('');
    };

    const handleReset = () => {
        setEditingId(null);
        setFormState({ patientName: '', age: '', number: '', doctorName: doctorList[0] || '' });
    };


    return (
        <div className="flex flex-col lg:flex-row h-screen bg-gray-50 overflow-hidden">
            
            <div className="w-full lg:w-1/3 p-6 md:p-8 bg-white shadow-xl flex flex-col overflow-y-auto max-h-screen lg:max-h-full">
                
                <Link to="/admin/dashboard" className="flex items-center gap-2 text-blue-600 hover:underline mb-4 w-fit">
                    <FaArrowLeft /> Back to Admin
                </Link>

                <h1 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <FaUserPlus className="text-blue-600" /> 
                    {editingId ? 'Edit Guest Details' : 'New Walk-in Patient'}
                </h1>
                
                {editingId && (
                    <div className="mb-4 text-sm text-yellow-600 font-semibold bg-yellow-50 p-3 rounded-lg">
                        Editing ID: {editingId.substring(0, 10)}...
                    </div>
                )}
                
                {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Patient Name</label>
                        <input
                            type="text"
                            value={formState.patientName}
                            onChange={(e) => setFormState({ ...formState, patientName: e.target.value })}
                            required
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    
                    <div className="flex gap-4">
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700">Age</label>
                            <input
                                type="number"
                                value={formState.age}
                                onChange={(e) => setFormState({ ...formState, age: e.target.value })}
                                required
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input
                                type="text"
                                value={formState.number}
                                onChange={(e) => setFormState({ ...formState, number: e.target.value })}
                                required
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Select Doctor</label>
                        <select
                            value={formState.doctorName}
                            onChange={(e) => setFormState({ ...formState, doctorName: e.target.value })}
                            required
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        >
                            {doctorList.map(doc => (
                                <option key={doc} value={doc}>{doc}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting || isLoading}
                            className={`flex-grow py-3 px-4 rounded-md text-white font-semibold transition ${
                                editingId ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
                            } disabled:bg-gray-400`}
                        >
                            {isSubmitting ? <FaSpinner className="animate-spin mx-auto" /> : (editingId ? 'Save Changes (U)' : 'Check In (C)')}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                onClick={handleReset}
                                className="w-24 flex items-center justify-center py-3 px-4 rounded-md bg-red-500 hover:bg-red-600 text-white font-semibold transition"
                            >
                                <FaTimes />
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="w-full lg:w-2/3 p-6 md:p-8 overflow-y-auto">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <FaUsers className="text-blue-600" /> 
                    Current Walk-in Queue ({guestData.length})
                </h2>
                
                {isLoading && <p className="text-center text-gray-500"><FaSpinner className="animate-spin inline mr-2" /> Loading queue...</p>}

                {!isLoading && guestData.length === 0 && (
                    <p className="text-center text-gray-500 mt-10">No walk-in patients currently checked in.</p>
                )}

                <div className="space-y-4">
                    {guestData.map(guest => (
                        <div 
                            key={guest._id} 
                            className={`bg-white p-4 rounded-lg shadow-md border-l-4 ${editingId === guest._id ? 'border-yellow-500' : 'border-blue-500'}`}
                        >
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800">{guest.patientName} ({guest.age})</h3>
                                    <p className="text-sm text-gray-500 mt-1">Dr. {guest.doctorName} | Phone: {guest.number}</p>
                                    <p className="text-xs text-gray-400">ID: {guest._id.substring(0, 10)}... | In at: {new Date(guest.checkInTime).toLocaleTimeString()}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEdit(guest)}
                                        className="text-yellow-600 hover:text-yellow-700 p-2 rounded-full hover:bg-yellow-50 transition"
                                        title="Edit"
                                    >
                                        <FaEdit />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(guest._id)}
                                        className="text-red-600 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition"
                                        title="Delete"
                                    >
                                        <FaTrashAlt />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GuestPage;