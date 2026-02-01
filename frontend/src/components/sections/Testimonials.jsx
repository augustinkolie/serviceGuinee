import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Mamadou Diallo",
        role: "Client - Conakry",
        content: "Service impeccable ! J'ai trouvé un électricien qualifié en moins de 30 minutes pour une urgence à kaloum. La plateforme est intuitive et sécurisée. Je recommande vivement !",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop",
        verified: true
    },
    {
        id: 2,
        name: "Fatoumata Barry",
        role: "Cliente - Kindia",
        content: "Idéal pour trouver des cours de soutien pour mes enfants. Les professeurs sont vérifiés et le suivi est excellent. Un vrai gain de temps et de sérénité au quotidien.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop",
        verified: true
    },
    {
        id: 3,
        name: "Amadou Sylla",
        role: "Prestataire - Informaticien",
        content: "En tant que prestataire, cette plateforme m'a permis de doubler mon chiffre d'affaires. Le système de paiement est fiable et les clients sont sérieux. Une révolution pour nous !",
        rating: 4,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop",
        verified: true
    },
    {
        id: 4,
        name: "Aissatou Keita",
        role: "Cliente - Ratoma",
        content: "J'utilise ServeGuinée pour tous mes besoins de ménage. La qualité des services est constante et j'apprécie beaucoup de pouvoir lire les avis avant de réserver.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&h=200&auto=format&fit=crop",
        verified: true
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            next();
        }, 5000);
        return () => clearInterval(timer);
    }, [currentIndex]);

    const next = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 100 : -100,
            opacity: 0,
            scale: 0.9
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1
        },
        exit: (direction) => ({
            zIndex: 0,
            x: direction < 0 ? 100 : -100,
            opacity: 0,
            scale: 0.9
        })
    };

    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary-500/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-secondary-500/5 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block py-1.5 px-4 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-600 dark:text-primary-400 text-xs font-black uppercase tracking-[0.2em] mb-4"
                    >
                        Témoignages
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight mb-4"
                    >
                        Ils nous font <span className="text-primary-600">confiance</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium"
                    >
                        Découvrez pourquoi des milliers d'utilisateurs en Guinée choisissent ServeGuinée pour leurs besoins quotidiens.
                    </motion.p>
                </div>

                <div className="max-w-4xl mx-auto relative px-12">
                    <div className="relative h-[400px] md:h-[350px] flex items-center justify-center">
                        <AnimatePresence initial={false} custom={direction}>
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: "spring", stiffness: 300, damping: 30 },
                                    opacity: { duration: 0.4 },
                                    scale: { duration: 0.4 }
                                }}
                                className="absolute inset-0 flex items-center justify-center p-4"
                            >
                                <div className="w-full bg-white dark:bg-slate-800 rounded-[32px] p-8 md:p-12 shadow-2xl shadow-slate-200/50 dark:shadow-black/20 border border-slate-100 dark:border-white/5 relative">
                                    <Quote className="absolute top-8 right-8 w-16 h-16 text-slate-100 dark:text-white/[0.03] rotate-180" />

                                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                                        <div className="shrink-0 relative">
                                            <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-primary-500/10 shadow-xl">
                                                <img
                                                    src={testimonials[currentIndex].image}
                                                    alt={testimonials[currentIndex].name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            {testimonials[currentIndex].verified && (
                                                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-1 rounded-full border-4 border-white dark:border-slate-800 shadow-lg">
                                                    <CheckCircle2 className="w-4 h-4" />
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-1 space-y-4">
                                            <div className="flex items-center justify-center md:justify-start gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`w-5 h-5 ${i < testimonials[currentIndex].rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300 dark:text-slate-700'}`}
                                                    />
                                                ))}
                                            </div>

                                            <p className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-200 italic leading-relaxed">
                                                "{testimonials[currentIndex].content}"
                                            </p>

                                            <div>
                                                <h4 className="text-lg font-black text-slate-900 dark:text-white">
                                                    {testimonials[currentIndex].name}
                                                </h4>
                                                <p className="text-sm font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest">
                                                    {testimonials[currentIndex].role}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-500 hover:text-white transition-all shadow-lg z-20 group"
                    >
                        <ChevronLeft className="w-6 h-6 group-active:scale-90 transition-transform" />
                    </button>
                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-500 hover:text-white transition-all shadow-lg z-20 group"
                    >
                        <ChevronRight className="w-6 h-6 group-active:scale-90 transition-transform" />
                    </button>
                </div>

                {/* Dots indicators */}
                <div className="flex justify-center gap-3 mt-12">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => {
                                setDirection(i > currentIndex ? 1 : -1);
                                setCurrentIndex(i);
                            }}
                            className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-8 bg-primary-500 shadow-lg shadow-primary-500/30' : 'w-2 bg-slate-300 dark:bg-slate-700'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
