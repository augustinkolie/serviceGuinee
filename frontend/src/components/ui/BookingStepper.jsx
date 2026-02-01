import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar, Clock, Bell, CheckCircle, Calculator,
    MessageSquare, Zap, Smartphone, ArrowRight, ArrowLeft
} from 'lucide-react';
import Button from './Button';

const BookingStepper = ({
    service,
    onClose,
    onComplete,
    distance,
    kmRate,
    totalPrice
}) => {
    const [step, setStep] = useState(1);
    const [bookingType, setBookingType] = useState('instant');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [notifs, setNotifs] = useState({
        sms: false,
        whatsapp: true,
        push: true
    });

    const steps = [
        { id: 1, title: 'Estimation', icon: Calculator },
        { id: 2, title: 'Planification', icon: Calendar },
        { id: 3, title: 'Notifications', icon: Bell },
        { id: 4, title: 'Confirmation', icon: CheckCircle }
    ];

    const nextStep = () => setStep(s => Math.min(s + 1, 4));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-2xl border border-slate-100 dark:border-white/10">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <Calculator className="w-5 h-5 text-primary-500" />
                                Devis Rapide
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Service: {service.name}</span>
                                    <span className="font-bold">{service.basePrice.toLocaleString()} GNF</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Déplacement ({distance} km)</span>
                                    <span className="font-bold">{(distance * kmRate).toLocaleString()} GNF</span>
                                </div>
                                <div className="h-px bg-slate-200 dark:bg-white/10 my-2" />
                                <div className="flex justify-between text-lg font-black text-primary-600 dark:text-primary-400">
                                    <span>Total Estimé</span>
                                    <span>{totalPrice.toLocaleString()} GNF</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                            <button
                                onClick={() => setBookingType('instant')}
                                className={`p-4 rounded-2xl border-2 transition-all text-left flex items-start gap-4 ${bookingType === 'instant' ? 'border-primary-500 bg-primary-500/5' : 'border-slate-100 dark:border-white/5 bg-white dark:bg-slate-800'}`}
                            >
                                <div className={`p-2 rounded-lg ${bookingType === 'instant' ? 'bg-primary-500 text-white' : 'bg-slate-100 dark:bg-white/10 text-slate-500'}`}>
                                    <Zap className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-black text-sm">Réserver & Payer</p>
                                    <p className="text-xs text-slate-500 mt-1">Estimation automatique & confirmation instantanée</p>
                                </div>
                            </button>
                            <button
                                onClick={() => setBookingType('quotation')}
                                className={`p-4 rounded-2xl border-2 transition-all text-left flex items-start gap-4 ${bookingType === 'quotation' ? 'border-primary-500 bg-primary-500/5' : 'border-slate-100 dark:border-white/5 bg-white dark:bg-slate-800'}`}
                            >
                                <div className={`p-2 rounded-lg ${bookingType === 'quotation' ? 'bg-primary-500 text-white' : 'bg-slate-100 dark:bg-white/10 text-slate-500'}`}>
                                    <MessageSquare className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-black text-sm">Demander un devis manuel</p>
                                    <p className="text-xs text-slate-500 mt-1">Le prestataire valide le prix après discussion</p>
                                </div>
                            </button>
                        </div>
                    </motion.div>
                );
            case 2:
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-bold text-slate-500 mb-2 block uppercase tracking-wider">Date de l'intervention</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-500" />
                                    <input
                                        type="date"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        className="w-full h-14 pl-12 pr-4 rounded-2xl bg-slate-50 dark:bg-white/5 border-2 border-transparent focus:border-primary-500 outline-none transition-all font-bold dark:text-white"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-bold text-slate-500 mb-2 block uppercase tracking-wider">Heure précise</label>
                                <div className="relative">
                                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-500" />
                                    <input
                                        type="time"
                                        value={time}
                                        onChange={(e) => setTime(e.target.value)}
                                        className="w-full h-14 pl-12 pr-4 rounded-2xl bg-slate-50 dark:bg-white/5 border-2 border-transparent focus:border-primary-500 outline-none transition-all font-bold dark:text-white"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="p-4 bg-green-500/10 rounded-2xl border border-green-500/20 flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                            <p className="text-xs text-green-700 dark:text-green-400 font-medium leading-relaxed">
                                Confirmation instantanée disponible pour cet horaire. Le prestataire sera notifié immédiatement.
                            </p>
                        </div>
                    </motion.div>
                );
            case 3:
                return (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <h3 className="text-lg font-bold mb-2">Restez informé</h3>
                        <p className="text-sm text-slate-500 mb-6">Choisissez comment vous souhaitez recevoir vos rappels avant l'intervention.</p>

                        <div className="space-y-3">
                            {[
                                { id: 'sms', label: 'SMS Classique', icon: MessageSquare, color: 'text-primary-500' },
                                { id: 'whatsapp', label: 'WhatsApp Messenger', icon: Smartphone, color: 'text-green-500' },
                                { id: 'push', label: 'Notifications Push', icon: Bell, color: 'text-primary-500' }
                            ].map(pref => (
                                <button
                                    key={pref.id}
                                    onClick={() => setNotifs(n => ({ ...n, [pref.id]: !n[pref.id] }))}
                                    className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${notifs[pref.id] ? 'border-primary-500 bg-primary-500/5' : 'border-slate-100 dark:border-white/5'}`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm ${pref.color}`}>
                                            <pref.icon className="w-5 h-5" />
                                        </div>
                                        <span className="font-bold text-sm">{pref.label}</span>
                                    </div>
                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${notifs[pref.id] ? 'bg-primary-500 border-primary-500' : 'border-slate-300'}`}>
                                        {notifs[pref.id] && <CheckCircle className="w-4 h-4 text-white" />}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                );
            case 4:
                return (
                    <motion.div
                        initial={{ opacity: 1, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-6"
                    >
                        <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary-500/20">
                            <Zap className="w-10 h-10 text-white" />
                        </div>
                        <h3 className="text-2xl font-black">Prêt pour l'intervention ?</h3>
                        <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-3xl text-left space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-slate-500 uppercase tracking-widest font-bold">Type</span>
                                <span className="font-bold text-primary-600">{bookingType === 'instant' ? 'Réservation Instantanée' : 'Demande de Devis'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-slate-500 uppercase tracking-widest font-bold">Rendez-vous</span>
                                <span className="font-bold text-slate-900 dark:text-white">{date} à {time}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-slate-500 uppercase tracking-widest font-bold">Estimation</span>
                                <span className="text-xl font-black text-slate-900 dark:text-white">{totalPrice.toLocaleString()} GNF</span>
                            </div>
                        </div>
                        <p className="text-xs text-slate-500 italic">Un rappel sera envoyé {notifs.whatsapp ? 'sur WhatsApp' : ''} {notifs.sms ? 'et par SMS' : ''} 1 heure avant l'intervention.</p>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="flex flex-col h-full min-h-[500px]">
            {/* Header / Stepper UI */}
            <div className="flex items-center justify-between mb-8">
                {steps.map((s, idx) => (
                    <React.Fragment key={s.id}>
                        <div className="flex flex-col items-center gap-2">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${step >= s.id ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' : 'bg-slate-100 dark:bg-white/10 text-slate-400'}`}>
                                <s.icon className="w-5 h-5" />
                            </div>
                            <span className={`text-[10px] font-black uppercase tracking-tighter ${step >= s.id ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400'}`}>
                                {s.title}
                            </span>
                        </div>
                        {idx < steps.length - 1 && (
                            <div className={`flex-1 h-0.5 mx-2 rounded-full transition-all duration-500 ${step > s.id ? 'bg-primary-600' : 'bg-slate-100 dark:bg-white/10'}`} />
                        )}
                    </React.Fragment>
                ))}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto min-h-[300px] py-4">
                <AnimatePresence mode="wait">
                    {renderStep()}
                </AnimatePresence>
            </div>

            {/* Footer Buttons */}
            <div className="mt-8 flex gap-3 pt-6 border-t border-slate-100 dark:border-white/5">
                {step > 1 && (
                    <Button
                        variant="secondary"
                        onClick={prevStep}
                        className="flex-1 h-14 rounded-2xl font-bold"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Précédent
                    </Button>
                )}
                <Button
                    onClick={step === 4 ? () => onComplete({
                        bookingType,
                        date,
                        scheduledTime: time,
                        notificationPrefs: notifs,
                        totalPrice
                    }) : nextStep}
                    className="flex-[2] h-14 rounded-2xl font-black text-lg"
                >
                    {step === 4 ? 'Confirmer Maintenant' : 'Continuer'}
                    {step < 4 && <ArrowRight className="w-5 h-5 ml-2" />}
                </Button>
            </div>
        </div>
    );
};

export default BookingStepper;
