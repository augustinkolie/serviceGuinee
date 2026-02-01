import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, DollarSign, X, Check } from 'lucide-react';
import Button from '../ui/Button';

const TipModal = ({ isOpen, onClose, providerName = "le prestataire" }) => {
    const [rating, setRating] = useState(0);
    const [selectedTip, setSelectedTip] = useState(null);
    const [step, setStep] = useState(1); // 1: Rating, 2: Tipping

    const TIPS = [5000, 10000, 20000];

    const handleSubmit = () => {
        // Logic to process tip would go here
        onClose();
        // Reset state
        setTimeout(() => {
            setStep(1);
            setRating(0);
            setSelectedTip(null);
        }, 500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose} />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-sm bg-white dark:bg-slate-900 rounded-3xl shadow-2xl z-50 overflow-hidden"
                    >
                        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full transition-colors z-10">
                            <X className="w-5 h-5 text-slate-500" />
                        </button>

                        <div className="p-8 text-center">
                            {step === 1 ? (
                                <div className="space-y-6">
                                    <div className="w-20 h-20 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center mx-auto text-yellow-500 mb-4 animate-bounce">
                                        <Star className="w-10 h-10 fill-current" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                                        Comment s'est passé le service avec {providerName} ?
                                    </h2>
                                    <div className="flex justify-center gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                onMouseEnter={() => setRating(star)}
                                                onClick={() => setRating(star)}
                                                className="transition-transform hover:scale-110 focus:outline-none"
                                            >
                                                <Star
                                                    className={`w-8 h-8 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300 dark:text-slate-600'}`}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                    <Button
                                        disabled={rating === 0}
                                        onClick={() => setStep(2)}
                                        className="w-full py-4 text-lg rounded-xl"
                                    >
                                        Continuer
                                    </Button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-600 mb-4">
                                        <DollarSign className="w-10 h-10" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                            Laisser un pourboire ?
                                        </h2>
                                        <p className="text-slate-500 text-sm">
                                            100% du montant est reversé au prestataire.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-3 gap-3">
                                        {TIPS.map((amount) => (
                                            <button
                                                key={amount}
                                                onClick={() => setSelectedTip(amount)}
                                                className={`py-3 rounded-xl border-2 text-sm font-bold transition-all ${selectedTip === amount
                                                        ? 'border-green-500 bg-green-50 dark:bg-green-900/10 text-green-600 dark:text-green-400'
                                                        : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 text-slate-600 dark:text-slate-400'
                                                    }`}
                                            >
                                                {amount.toLocaleString()}
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        className="text-primary-600 font-bold text-sm hover:underline"
                                    >
                                        Entrer un montant personnalisé
                                    </button>

                                    <div className="space-y-3 pt-2">
                                        <Button
                                            onClick={handleSubmit}
                                            className="w-full py-4 text-lg rounded-xl bg-green-600 hover:bg-green-700 shadow-green-600/20"
                                        >
                                            {selectedTip ? `Verser ${selectedTip.toLocaleString()} GNF` : 'Envoyer juste mon avis'}
                                        </Button>
                                        <button
                                            onClick={onClose}
                                            className="text-slate-400 text-sm font-medium hover:text-slate-600 transition-colors"
                                        >
                                            Non merci
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default TipModal;
