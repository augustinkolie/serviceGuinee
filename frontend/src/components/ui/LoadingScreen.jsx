import React from 'react';
import { motion } from 'framer-motion';
import logo from '../../assets/images/logo2.png';

const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white dark:bg-noir-leger">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative"
            >
                {/* Outer Ring Animation - Extra Large */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-[450px] h-[450px] border-[8px] border-primary-600/20 border-t-primary-600 rounded-full"
                />

                {/* Logo in Center - Giant size - Reduced padding for even larger logo */}
                <div className="absolute inset-0 flex items-center justify-center p-12">
                    <motion.img
                        src={logo}
                        alt="Loading"
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.8, 1, 0.8]
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-full h-full object-contain"
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default LoadingScreen;
