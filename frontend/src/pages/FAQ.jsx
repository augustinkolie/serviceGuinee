import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden bg-white dark:bg-slate-800 mb-4 transition-all duration-300 hover:shadow-md">
            <button
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                onClick={onClick}
            >
                <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-orange-100 text-orange-600 dark:bg-orange-900/30' : 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400'}`}>
                        <HelpCircle className="w-5 h-5" />
                    </div>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">{question}</span>
                </div>
                <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    {isOpen ? <Minus className="w-5 h-5 text-orange-500" /> : <Plus className="w-5 h-5 text-slate-400" />}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="p-6 pt-0 text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/50">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const questions = [
        {
            question: "Qu'est-ce que ServeGuinée ?",
            answer: "ServeGuinée est la première plateforme numérique en Guinée qui connecte directement les particuliers et entreprises avec des prestataires de services qualifiés (plombiers, électriciens, tuteurs, etc.). Notre mission est de simplifier l'accès aux services tout en valorisant l'excellence locale."
        },
        {
            question: "Qui peut s'inscrire sur la plateforme ?",
            answer: "Tout le monde ! Si vous cherchez un service, vous pouvez vous inscrire comme Client. Si vous avez une compétence à offrir (technique, académique, ou autre), vous pouvez vous inscrire comme Prestataire après vérification de votre profil."
        },
        {
            question: "Comment trouver un professionnel fiable ?",
            answer: "Il suffit d'utiliser notre moteur de recherche pour sélectionner le service souhaité et votre localisation. Vous verrez une liste de professionnels vérifiés avec leurs notes et avis. Tous nos 'Experts Vérifiés' ont passé un processus de sélection rigoureux."
        },
        {
            question: "Est-ce que l'inscription est payante ?",
            answer: "L'inscription est totalement gratuite pour les clients. Pour les prestataires, l'inscription est également gratuite, mais une commission peut être appliquée sur les missions réalisées via la plateforme."
        },
        {
            question: "Comment garantir la qualité du travail ?",
            answer: "Nous mettons en place un système de notation et d'avis transparent. De plus, notre service client est disponible pour intervenir en cas de litige. Pour les gros travaux, nous recommandons de passer par nos prestataires 'Premium' ou 'Vérifiés'."
        },
        {
            question: "Quels sont les modes de paiement acceptés ?",
            answer: "ServeGuinée intègre les solutions de paiement mobile locales (Orange Money, MTN Mobile Money) ainsi que les paiements par carte bancaire pour faciliter et sécuriser toutes les transactions."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-20">
            <div className="container mx-auto px-4">
                {/* Header Section */}
                <div className="text-center mb-16 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-2 flex flex-col md:flex-row items-center justify-center gap-3">
                        QUESTIONS <span className="font-handwriting text-orange-500 font-normal">Fréquentes</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium mb-6">
                        Tout ce que vous devez savoir sur la plateforme ServeGuinée
                    </p>

                    <div className="flex items-center justify-center gap-3 text-sm font-bold text-slate-400 uppercase tracking-widest">
                        <span>Une initiative de</span>
                        <span className="text-slate-900 dark:text-white border-b-2 border-orange-500">SERVEGUINEE</span>
                    </div>
                </div>

                {/* FAQ List */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mx-auto"
                >
                    {questions.map((q, idx) => (
                        <FAQItem
                            key={idx}
                            question={q.question}
                            answer={q.answer}
                            isOpen={openIndex === idx}
                            onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                        />
                    ))}
                </motion.div>

                {/* CTA Gradient Section */}
                <div className="mt-12 w-full relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 to-primary-600 shadow-2xl p-10 md:p-14 text-center">
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                            Prêt à rejoindre <span className="font-handwriting text-orange-200 font-normal">l'excellence</span> ?
                        </h2>
                        <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto font-medium">
                            Ne manquez pas cette opportunité unique de trouver les meilleurs services ou de développer votre activité avec ServeGuinée.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button className="bg-white text-primary-600 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors shadow-lg w-full sm:w-auto">
                                S'inscrire maintenant
                            </button>
                            <button className="border-2 border-white/30 text-white px-8 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors w-full sm:w-auto">
                                En savoir plus
                            </button>
                        </div>
                    </div>
                    {/* Decorative Background Blur */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl -mr-16 -mt-16" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -ml-16 -mb-16" />
                </div>
            </div>
        </div>
    );
};

export default FAQ;
