import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Navigation, Calculator, Send, CheckCircle } from 'lucide-react';
import Button from './Button';
import Card from './Card';
import Input from './Input';

const SERVICE_DATA = {
    "Dépannage Rapide": [
        { id: 1, name: "Plomberie d'urgence", basePrice: 150000, unit: "intervention", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400" },
        { id: 2, name: "Réparation Électrique", basePrice: 100000, unit: "heure", image: "https://images.unsplash.com/photo-1558402529-d2638a7023e9?auto=format&fit=crop&q=80&w=400" },
        { id: 3, name: "Serrurerie / Ouverture", basePrice: 125000, unit: "intervention", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400" }
    ],
    "Services Ménagers": [
        { id: 4, name: "Nettoyage Standard", basePrice: 50000, unit: "heure", image: "https://images.unsplash.com/photo-1581578731522-f0b1719602e3?auto=format&fit=crop&q=80&w=400" },
        { id: 5, name: "Lessive & Repassage", basePrice: 75000, unit: "sac", image: "https://images.unsplash.com/photo-1545173168-9f18782d66b5?auto=format&fit=crop&q=80&w=400" },
        { id: 6, name: "Cuisine à domicile", basePrice: 120000, unit: "repas", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400" }
    ],
    "Aide à la personne": [
        { id: 7, name: "Garde d'enfants", basePrice: 40000, unit: "heure", image: "https://images.unsplash.com/photo-1502086223501-7ea2443054f3?auto=format&fit=crop&q=80&w=400" },
        { id: 8, name: "Assistance Seniors", basePrice: 45000, unit: "heure", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=400" },
        { id: 9, name: "Cours de Soutien", basePrice: 60000, unit: "heure", image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=400" }
    ]
};

const KM_RATE = 5000; // 5000 GNF per km

const ServiceOffersModal = ({ isOpen, onClose, category }) => {
    const [distance, setDistance] = useState('');
    const [email, setEmail] = useState('');
    const [selectedService, setSelectedService] = useState(null);
    const [status, setStatus] = useState('idle'); // idle, sending, success

    const services = SERVICE_DATA[category] || [];

    const calculateTotal = (base) => {
        const d = parseFloat(distance) || 0;
        return base + (d * KM_RATE);
    };

    const handleSendEmail = (e) => {
        e.preventDefault();
        if (!selectedService) return;

        setStatus('sending');
        setTimeout(() => {
            setStatus('success');
            setTimeout(() => {
                setStatus('idle');
                onClose();
            }, 2500);
        }, 1500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[32px] shadow-2xl overflow-hidden border border-slate-200 dark:border-white/10"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-slate-100 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-white/[0.02]">
                            <div>
                                <h2 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{category}</h2>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Consultez nos tarifs et obtenez un devis immédiat</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-3 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full transition-colors group"
                            >
                                <X className="w-6 h-6 text-slate-500 group-hover:rotate-90 transition-transform" />
                            </button>
                        </div>

                        <div className="p-8 max-h-[75vh] overflow-y-auto">
                            {status === 'success' ? (
                                <div className="py-12 text-center space-y-4">
                                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto mb-6 animate-bounce">
                                        <CheckCircle className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-2xl font-black dark:text-white">Devis envoyé !</h3>
                                    <p className="text-slate-600 dark:text-slate-400 max-w-xs mx-auto">
                                        Votre devis personnalisé pour **{selectedService?.name}** a été envoyé avec succès à **{email}**.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-8">
                                    {/* Services List */}
                                    <div className="space-y-4">
                                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                                            <Calculator className="w-4 h-4 text-primary-500" /> Sélectionnez votre service
                                        </h3>
                                        <div className="grid gap-4">
                                            {services.map((s) => (
                                                <div
                                                    key={s.id}
                                                    onClick={() => setSelectedService(s)}
                                                    className={`relative flex items-center gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer group ${selectedService?.id === s.id
                                                        ? 'border-primary-500 bg-primary-500/5 shadow-xl shadow-primary-500/10'
                                                        : 'border-slate-100 dark:border-white/5 hover:border-primary-500/30 bg-slate-50 dark:bg-white/[0.02]'
                                                        }`}
                                                >
                                                    {/* Thumbnail */}
                                                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-sm bg-white">
                                                        <img
                                                            src={s.image}
                                                            alt={s.name}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                        />
                                                    </div>

                                                    {/* Content */}
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-bold text-slate-900 dark:text-white truncate">{s.name}</p>
                                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Par {s.unit}</p>
                                                    </div>

                                                    {/* Pricing */}
                                                    <div className="text-right">
                                                        <p className="font-black text-primary-600 dark:text-primary-400 text-lg">
                                                            {s.basePrice.toLocaleString()} <span className="text-xs">GNF</span>
                                                        </p>
                                                    </div>

                                                    {/* Checkmark */}
                                                    {selectedService?.id === s.id && (
                                                        <div className="absolute -right-2 -top-2 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white dark:border-slate-900">
                                                            <CheckCircle className="w-3 h-3" />
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Dynamic Section */}
                                    {selectedService && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="p-6 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-6"
                                        >
                                            <div className="flex flex-col md:flex-row gap-6">
                                                <div className="flex-1 space-y-2">
                                                    <label className="text-sm font-medium text-slate-600 dark:text-slate-300 flex items-center gap-2">
                                                        <Navigation className="w-4 h-4" /> Kilométrage (km)
                                                    </label>
                                                    <input
                                                        type="number"
                                                        value={distance}
                                                        onChange={(e) => setDistance(e.target.value)}
                                                        placeholder="Ex: 5"
                                                        className="w-full h-12 px-4 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-white/5 focus:border-primary-500 outline-none transition-all dark:text-white"
                                                    />
                                                    <p className="text-[10px] text-slate-400">Frais de déplacement : {KM_RATE.toLocaleString()} GNF / km</p>
                                                </div>
                                                <div className="flex-1 bg-primary-600 rounded-xl p-4 text-white shadow-lg shadow-primary-500/20 flex flex-col justify-center">
                                                    <p className="text-xs font-medium opacity-80 mb-1">Total estimé</p>
                                                    <p className="text-3xl font-black">
                                                        {calculateTotal(selectedService.basePrice).toLocaleString()} GNF
                                                    </p>
                                                </div>
                                            </div>

                                            <form onSubmit={handleSendEmail} className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-3">
                                                <label className="text-sm font-medium text-slate-600 dark:text-slate-300 flex items-center gap-2">
                                                    <Mail className="w-4 h-4" /> Recevoir ce devis par email
                                                </label>
                                                <div className="flex gap-2">
                                                    <input
                                                        type="email"
                                                        required
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        placeholder="votre@email.com"
                                                        className="flex-1 h-12 px-4 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-white/5 focus:border-primary-500 outline-none transition-all dark:text-white"
                                                    />
                                                    <Button
                                                        type="submit"
                                                        isLoading={status === 'sending'}
                                                        className="px-6 h-12"
                                                    >
                                                        <Send className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </form>
                                        </motion.div>
                                    )}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ServiceOffersModal;
