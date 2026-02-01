import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import teamImg from '../../assets/images/carousel-team.png';
import digitalImg from '../../assets/images/carousel-digital.png';
import artisanImg from '../../assets/images/carousel-artisan-2.png';

// Professional Black woman cleaning service expert
const cleaningImg = "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=1200";
// Professional technician visual
const workerImg = "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=1200";

const Carousel = ({ images = [], onSlideChange }) => {
    const defaultImages = [
        "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=1200", // cleaning
        "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=1200", // worker
    ];

    // Use passed images or defaults (defaults are just a fallback to prevent crash)
    const displayImages = images.length > 0 ? images : defaultImages;

    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        setCurrentIndex((prevIndex) => {
            const newIndex = (prevIndex + 1) % displayImages.length;
            return newIndex;
        });
    }, [displayImages.length]);

    const prevSlide = useCallback(() => {
        setCurrentIndex((prevIndex) => {
            const newIndex = (prevIndex - 1 + displayImages.length) % displayImages.length;
            return newIndex;
        });
    }, [displayImages.length]);

    useEffect(() => {
        if (onSlideChange) {
            onSlideChange(currentIndex);
        }
    }, [currentIndex, onSlideChange]);

    useEffect(() => {
        const timer = setInterval(nextSlide, 8000);
        return () => clearInterval(timer);
    }, [nextSlide]);

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <AnimatePresence initial={false}>
                <motion.div
                    key={currentIndex}
                    initial={{ x: "100%", opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: "-100%", opacity: 0 }}
                    transition={{
                        x: { type: "spring", stiffness: 100, damping: 20, mass: 0.8 },
                        opacity: { duration: 0.8 }
                    }}
                    className="absolute inset-0 w-full h-full"
                >
                    <img
                        src={displayImages[currentIndex]}
                        alt=""
                        className="w-full h-full object-cover opacity-[0.9] blur-[0.5px]"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 md:px-8 z-20">
                <button
                    onClick={prevSlide}
                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all pointer-events-auto group"
                    aria-label="Previous slide"
                >
                    <ChevronLeft className="w-8 h-8 group-hover:-translate-x-0.5 transition-transform" />
                </button>
                <button
                    onClick={nextSlide}
                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all pointer-events-auto group"
                    aria-label="Next slide"
                >
                    <ChevronRight className="w-8 h-8 group-hover:translate-x-0.5 transition-transform" />
                </button>
            </div>

            {/* Pagination Dots */}
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-3 z-20 pointer-events-auto">
                {displayImages.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`transition-all duration-300 rounded-full ${currentIndex === index
                            ? 'w-8 h-2 bg-primary-500'
                            : 'w-2 h-2 bg-white/50 hover:bg-white'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/80"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
                <div className="flex flex-col items-center gap-2">
                    <ChevronDown className="w-6 h-6" />
                </div>
            </motion.div>
        </div>
    );
};

export default Carousel;
