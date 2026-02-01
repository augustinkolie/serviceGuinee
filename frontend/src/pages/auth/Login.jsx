import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AuthLayout from '../../layouts/AuthLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import SocialAuth from '../../components/auth/SocialAuth';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [isRecovered, setIsRecovered] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { data } = await api.post('/auth/login', { email, password });
            login(data);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const handleRecoverySubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate Recovery API call
        setTimeout(() => {
            setLoading(false);
            setIsRecovered(true);
        }, 1500);
    };

    const [showCodeEntry, setShowCodeEntry] = useState(false);

    if (showForgotPassword) {
        return (
            <AuthLayout
                title={isRecovered ? "Email envoyé !" : (showCodeEntry ? "Vérification" : "Mot de passe oublié")}
                subtitle={isRecovered
                    ? "Consultez votre boîte mail pour réinitialiser votre mot de passe."
                    : (showCodeEntry ? "Saisissez le code reçu par email" : "Saisissez votre email pour recevoir un code de réinitialisation")}
                leftHeading="Récupérez votre compte facilement"
                leftDescription="Saisissez votre email et nous vous enverrons un code de réinitialisation sécurisé."
            >
                {!isRecovered ? (
                    <form onSubmit={handleRecoverySubmit} className="space-y-6">
                        {!showCodeEntry ? (
                            <>
                                <Input
                                    label="Adresse e-mail"
                                    type="email"
                                    placeholder="exemple@email.com"
                                    required
                                />
                                <Button
                                    type="submit"
                                    className="w-full bg-secondary-500 hover:bg-secondary-600 shadow-lg shadow-secondary-500/20"
                                    size="lg"
                                    isLoading={loading}
                                >
                                    Envoyer le code
                                </Button>

                                <div className="relative py-4">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-white dark:bg-noir-leger px-2 text-slate-500 font-bold">ou</span>
                                    </div>
                                </div>

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowCodeEntry(true)}
                                    className="w-full border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5"
                                    size="lg"
                                >
                                    J'ai déjà un code
                                </Button>
                            </>
                        ) : (
                            <>
                                <Input
                                    label="Code de réinitialisation"
                                    type="text"
                                    placeholder="Entrez le code à 6 chiffres"
                                    required
                                />
                                <Button
                                    type="submit"
                                    className="w-full bg-secondary-500 hover:bg-secondary-600 shadow-lg shadow-secondary-500/20"
                                    size="lg"
                                    isLoading={loading}
                                >
                                    Vérifier le code
                                </Button>
                                <button
                                    type="button"
                                    onClick={() => setShowCodeEntry(false)}
                                    className="w-full text-center text-sm text-slate-500 hover:text-primary-600 transition-colors"
                                >
                                    Retour à l'étape précédente
                                </button>
                            </>
                        )}

                        <div className="mt-8 text-center text-slate-600 dark:text-slate-400 text-sm">
                            Vous vous souvenez de votre mot de passe ?{' '}
                            <button
                                type="button"
                                onClick={() => {
                                    setShowForgotPassword(false);
                                    setShowCodeEntry(false);
                                }}
                                className="text-primary-600 dark:text-primary-400 hover:text-primary-700 font-bold ml-1"
                            >
                                Se connecter
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="space-y-6">
                        <div className="p-4 bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 rounded-xl text-green-700 dark:text-green-400 text-sm text-center">
                            Un lien de récupération a été envoyé à votre adresse email.
                        </div>
                        <Button
                            onClick={() => {
                                setShowForgotPassword(false);
                                setIsRecovered(false);
                                setShowCodeEntry(false);
                            }}
                            variant="outline"
                            className="w-full"
                        >
                            Retour à la connexion
                        </Button>
                    </div>
                )}
            </AuthLayout>
        );
    }

    return (
        <AnimatePresence mode="wait">
            {loading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-white/60 dark:bg-noir-leger/60 backdrop-blur-md"
                >
                    <div className="flex flex-col items-center gap-4">
                        <div className="relative w-24 h-24">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 border-4 border-primary-500/20 border-t-primary-600 rounded-full"
                            />
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                                className="absolute inset-4 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600"
                            >
                                <Lock className="w-8 h-8" />
                            </motion.div>
                        </div>
                        <motion.p
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="text-primary-600 dark:text-primary-400 font-black uppercase tracking-widest text-xs"
                        >
                            Vérification sécurisée...
                        </motion.p>
                    </div>
                </motion.div>
            )}
            {showForgotPassword ? (
                <motion.div
                    key="forgot-password"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                >
                    <AuthLayout
                        title={isRecovered ? "Email envoyé !" : (showCodeEntry ? "Vérification" : "Mot de passe oublié")}
                        subtitle={isRecovered
                            ? "Consultez votre boîte mail pour réinitialiser votre mot de passe."
                            : (showCodeEntry ? "Saisissez le code reçu par email" : "Saisissez votre email pour recevoir un code de réinitialisation")}
                        leftHeading="Récupérez votre compte facilement"
                        leftDescription="Saisissez votre email et nous vous enverrons un code de réinitialisation sécurisé."
                    >
                        {!isRecovered ? (
                            <motion.form
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.1
                                        }
                                    }
                                }}
                                onSubmit={handleRecoverySubmit}
                                className="space-y-6"
                            >
                                {!showCodeEntry ? (
                                    <>
                                        <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                                            <Input
                                                label="Adresse e-mail"
                                                type="email"
                                                placeholder="jean@exemple.com"
                                                required
                                            />
                                        </motion.div>
                                        <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                                            <Button
                                                type="submit"
                                                className="w-full bg-primary-600 hover:bg-primary-700 shadow-lg shadow-primary-600/20"
                                                size="lg"
                                                isLoading={loading}
                                            >
                                                Envoyer le code
                                            </Button>
                                        </motion.div>

                                        <motion.div
                                            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                                            className="relative py-4"
                                        >
                                            <div className="absolute inset-0 flex items-center">
                                                <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
                                            </div>
                                            <div className="relative flex justify-center text-xs uppercase">
                                                <span className="bg-white dark:bg-noir-leger px-2 text-slate-500 font-bold">ou</span>
                                            </div>
                                        </motion.div>

                                        <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => setShowCodeEntry(true)}
                                                className="w-full border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5"
                                                size="lg"
                                            >
                                                J'ai déjà un code
                                            </Button>
                                        </motion.div>
                                    </>
                                ) : (
                                    <>
                                        <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                                            <Input
                                                label="Code de réinitialisation"
                                                type="text"
                                                placeholder="123456"
                                                required
                                            />
                                        </motion.div>
                                        <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                                            <Button
                                                type="submit"
                                                className="w-full bg-primary-600 hover:bg-primary-700 shadow-lg shadow-primary-600/20"
                                                size="lg"
                                                isLoading={loading}
                                            >
                                                Vérifier le code
                                            </Button>
                                        </motion.div>
                                        <motion.button
                                            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                                            type="button"
                                            onClick={() => setShowCodeEntry(false)}
                                            className="w-full text-center text-sm text-slate-500 hover:text-primary-600 transition-colors"
                                        >
                                            Retour à l'étape précédente
                                        </motion.button>
                                    </>
                                )}

                                <motion.div
                                    variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                                    className="mt-8 text-center text-slate-600 dark:text-slate-400 text-sm"
                                >
                                    Vous vous souvenez de votre mot de passe ?{' '}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowForgotPassword(false);
                                            setShowCodeEntry(false);
                                        }}
                                        className="text-primary-600 dark:text-primary-400 hover:text-primary-700 font-bold ml-1"
                                    >
                                        Se connecter
                                    </button>
                                </motion.div>
                            </motion.form>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="space-y-6"
                            >
                                <div className="p-4 bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 rounded-xl text-green-700 dark:text-green-400 text-sm text-center">
                                    Un lien de récupération a été envoyé à votre adresse email.
                                </div>
                                <Button
                                    onClick={() => {
                                        setShowForgotPassword(false);
                                        setIsRecovered(false);
                                        setShowCodeEntry(false);
                                    }}
                                    variant="outline"
                                    className="w-full"
                                >
                                    Retour à la connexion
                                </Button>
                            </motion.div>
                        )}
                    </AuthLayout>
                </motion.div>
            ) : (
                <motion.div
                    key="login"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                >
                    <AuthLayout
                        title="Bienvenue"
                        subtitle="Connectez-vous pour continuer"
                    >
                        <motion.form
                            initial="hidden"
                            animate="visible"
                            variants={{
                                visible: {
                                    transition: {
                                        staggerChildren: 0.08,
                                        delayChildren: 0.1
                                    }
                                }
                            }}
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >
                            {error && (
                                <motion.div
                                    variants={{ hidden: { opacity: 0, y: -10 }, visible: { opacity: 1, y: 0 } }}
                                    className="p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-red-700 dark:text-red-400 text-sm text-center"
                                >
                                    {error}
                                </motion.div>
                            )}
                            <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
                                <Input
                                    label="Adresse e-mail"
                                    type="email"
                                    placeholder="jean@exemple.com"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </motion.div>
                            <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
                                <Input
                                    label="Mot de passe"
                                    type="password"
                                    placeholder="••••••••"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </motion.div>

                            <motion.div
                                variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                                className="flex items-center justify-between"
                            >
                                <label className="flex items-center gap-2 cursor-pointer group">
                                    <div className="relative flex items-center">
                                        <input
                                            type="checkbox"
                                            className="peer h-5 w-5 cursor-pointer appearance-none rounded border-2 border-slate-300 dark:border-slate-600 checked:bg-primary-600 checked:border-primary-600 transition-all"
                                        />
                                        <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        </span>
                                    </div>
                                    <span className="text-sm text-slate-600 dark:text-slate-400 font-medium select-none">Se souvenir de moi</span>
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setShowForgotPassword(true)}
                                    className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 font-bold transition-colors"
                                >
                                    Mot de passe oublié ?
                                </button>
                            </motion.div>

                            <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
                                <Button
                                    type="submit"
                                    className="w-full bg-secondary-500 hover:bg-secondary-600 shadow-lg shadow-secondary-500/20 py-4"
                                    size="lg"
                                    isLoading={loading}
                                >
                                    Se connecter
                                </Button>
                            </motion.div>

                            <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
                                <SocialAuth type="connexion" />
                            </motion.div>

                            <motion.div
                                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                                className="mt-8 text-center text-slate-600 dark:text-slate-400 text-sm"
                            >
                                Pas encore de compte ?{' '}
                                <Link to="/register" className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 font-medium">
                                    Créer un compte
                                </Link>
                            </motion.div>
                        </motion.form>
                    </AuthLayout>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Login;
