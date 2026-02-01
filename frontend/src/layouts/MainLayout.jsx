import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';




const MainLayout = ({ children, hideFooter = false, hideNavbar = false }) => {


    return (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 transition-colors duration-300">
            {/* Navbar */}
            {!hideNavbar && <Navbar />}

            {/* Main Content */}
            <main className="flex-grow relative">
                {children || <Outlet />}
            </main>
            {!hideFooter && <Footer />}


        </div>
    );
};

export default MainLayout;
