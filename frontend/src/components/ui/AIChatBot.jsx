import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MessageSquare,
    X,
    Send,
    Bot,
    User,
    Sparkles,
    Briefcase,
    Search,
    ChevronRight,
    Loader2
} from 'lucide-react';
import Button from './Button';

const INITIAL_MESSAGES = [
    {
        id: 1,
        type: 'ai',
        text: "Bonjour ! Je suis votre assistant carrière IA. Je suis là pour vous aider à trouver les meilleures opportunités sur notre plateforme.",
        timestamp: new Date()
    },
    {
        id: 2,
        type: 'ai',
        text: "Que cherchez-vous aujourd'hui ? Je peux vous aider à optimiser votre profil, trouver des missions de dépannage, ou vous expliquer comment devenir prestataire.",
        timestamp: new Date()
    }
];

const SUGGESTIONS = [
    { id: 'find', text: 'Trouver un job', icon: Search },
    { id: 'profile', text: 'Optimiser mon profil', icon: User },
    { id: 'provider', text: 'Devenir prestataire', icon: Briefcase },
];

const AIChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = async (text) => {
        if (!text.trim()) return;

        const userMsg = {
            id: Date.now(),
            type: 'user',
            text: text,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI Thinking
        setTimeout(() => {
            let responseText = "C'est une excellente question ! Pour cela, je vous recommande de consulter notre section dédiée aux offres. Souhaitez-vous que je vous guide vers les catégories les plus demandées en ce moment ?";

            if (text.toLowerCase().includes('job') || text.toLowerCase().includes('travail')) {
                responseText = "Nous avons actuellement de nombreuses demandes en plomberie et nettoyage. Avez-vous déjà complété votre profil de prestataire ? Un profil complet augmente vos chances de 80% !";
            } else if (text.toLowerCase().includes('profil')) {
                responseText = "Pour optimiser votre profil, assurez-vous d'ajouter une photo professionnelle et de bien lister toutes vos compétences techniques. Voulez-vous que je vous montre où faire cela ?";
            } else if (text.toLowerCase().includes('prestataire') || text.toLowerCase().includes('inscrire')) {
                responseText = "C'est très simple ! Cliquez sur l'onglet 'Inscription' et choisissez le rôle 'Prestataire'. Vous pourrez ensuite définir vos tarifs et votre zone d'intervention.";
            }

            const aiMsg = {
                id: Date.now() + 1,
                type: 'ai',
                text: responseText,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiMsg]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[49]"
                    />
                )}
            </AnimatePresence>

            <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end text-slate-900 dark:text-white">
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            className="mb-4 w-[380px] h-[550px] bg-white dark:bg-slate-900 rounded-[32px] shadow-2xl border border-slate-200 dark:border-white/10 flex flex-col overflow-hidden backdrop-blur-xl"
                        >
                            {/* Header */}
                            <div className="p-6 bg-gradient-to-r from-primary-600 to-primary-500 text-white flex justify-between items-center shrink-0">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/20 rounded-xl">
                                        <Bot className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold">Assistant Carrière IA</h3>
                                        <div className="flex items-center gap-1.5">
                                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                                            <span className="text-[10px] opacity-80 uppercase tracking-widest font-bold">En ligne</span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Messages Area */}
                            <div
                                ref={scrollRef}
                                className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth"
                            >
                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-[85%] flex gap-2 ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                                            <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.type === 'user' ? 'bg-primary-500' : 'bg-slate-100 dark:bg-white/5'
                                                }`}>
                                                {msg.type === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-primary-500" />}
                                            </div>
                                            <div className={`p-4 rounded-2xl text-sm ${msg.type === 'user'
                                                ? 'bg-primary-600 text-white rounded-tr-none'
                                                : 'bg-slate-100 dark:bg-white/5 dark:text-slate-300 rounded-tl-none'
                                                }`}>
                                                {msg.text}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {isTyping && (
                                    <div className="flex justify-start">
                                        <div className="flex gap-2">
                                            <div className="shrink-0 w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                                                <Bot className="w-4 h-4 text-primary-500" />
                                            </div>
                                            <div className="p-4 bg-slate-100 dark:bg-white/5 rounded-2xl rounded-tl-none text-slate-900 dark:text-white">
                                                <div className="flex gap-1">
                                                    <div className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full animate-bounce" />
                                                    <div className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full animate-bounce [animation-delay:0.2s]" />
                                                    <div className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full animate-bounce [animation-delay:0.4s]" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Footer / Input */}
                            <div className="p-6 border-t border-slate-100 dark:border-white/5 shrink-0">
                                {messages.length < 5 && (
                                    <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
                                        {SUGGESTIONS.map((s) => (
                                            <button
                                                key={s.id}
                                                onClick={() => handleSend(s.text)}
                                                className="px-4 py-2 bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 rounded-full text-xs font-semibold whitespace-nowrap hover:border-primary-500 transition-colors flex items-center gap-2 dark:text-slate-300"
                                            >
                                                <s.icon className="w-3 h-3 text-primary-500" />
                                                {s.text}
                                            </button>
                                        ))}
                                    </div>
                                )}
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        handleSend(inputValue);
                                    }}
                                    className="relative"
                                >
                                    <input
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        placeholder="Posez votre question..."
                                        className="w-full h-12 pl-4 pr-12 rounded-xl bg-slate-50 dark:bg-white/5 border-2 border-slate-100 dark:border-white/5 focus:border-primary-500 outline-none transition-all dark:text-white text-sm"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!inputValue.trim()}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-secondary-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary-600 transition-colors"
                                    >
                                        <Send className="w-4 h-4" />
                                    </button>
                                </form>
                                <p className="text-[10px] text-center text-slate-400 mt-4 flex items-center justify-center gap-1">
                                    Propulsé par <Sparkles className="w-2.5 h-2.5 text-primary-500" /> TINASOUMAH AI
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Toggle Button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className={`w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl transition-colors duration-500 relative ${isOpen ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' : 'bg-secondary-500'
                        }`}
                >
                    {isOpen ? <X className="w-7 h-7" /> : <MessageSquare className="w-7 h-7" />}

                    {!isOpen && (
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 border-4 border-white dark:border-noir-leger rounded-full"
                        />
                    )}
                </motion.button>
            </div>
        </>
    );
};

export default AIChatBot;
