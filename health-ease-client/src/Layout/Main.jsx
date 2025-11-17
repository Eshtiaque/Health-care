import React from 'react';
import { Outlet } from "react-router-dom";
import Footer from '../Components/Home/Footer/Footer';
import Navbar from '../Components/Home/Navbar/Navbar';


const Main = () => {
    return (
        <div className='flex flex-col min-h-screen bg-white text-black'>
            <Navbar/>
            <main className='flex-grow'>
                <Outlet/>   
            </main>
            <div className=''>
                <Footer/>
            </div>
        </div>
    );
};

export default Main;