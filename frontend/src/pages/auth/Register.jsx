import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, MapPin, Briefcase } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AuthLayout from '../../layouts/AuthLayout';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import SocialAuth from '../../components/auth/SocialAuth';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const Register = () => {
    const navigate = useNavigate();
    const { user, login } = useAuth();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);
    const [role, setRole] = useState('requester'); // backend uses 'requester' or 'provider'
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        phone: '',
        speciality: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const payload = {
                name: `${formData.firstName} ${formData.lastName}`,
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
                role: role,
                speciality: role === 'provider' ? formData.speciality : undefined
            };
            const { data } = await api.post('/auth/register', payload);
            login(data);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Créer un compte"
            subtitle="Rejoignez la communauté ServeGuinée dès aujourd'hui."
        >
            <motion.div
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
            >
                {error && (
                    <motion.div
                        variants={{ hidden: { opacity: 0, y: -10 }, visible: { opacity: 1, y: 0 } }}
                        className="mb-6 p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-red-700 dark:text-red-400 text-sm text-center"
                    >
                        {error}
                    </motion.div>
                )}
                {/* Role Selection */}
                <motion.div
                    variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                    className="grid grid-cols-2 gap-4 mb-8"
                >
                    <button
                        type="button"
                        onClick={() => setRole('requester')}
                        className={`p-4 rounded-xl border-2 transition-all text-center ${role === 'requester'
                            ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-white'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-primary-300 dark:hover:border-slate-600'
                            }`}
                    >
                        <span className="block font-medium">Je cherche</span>
                        <span className="text-xs opacity-70">un service</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => setRole('provider')}
                        className={`p-4 rounded-xl border-2 transition-all text-center ${role === 'provider'
                            ? 'border-primary-500 bg-primary-500/10 text-primary-600 dark:text-white'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-primary-300 dark:hover:border-slate-600'
                            }`}
                    >
                        <span className="block font-medium">Je propose</span>
                        <span className="text-xs opacity-70">mes services</span>
                    </button>
                </motion.div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <motion.div
                        variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                        className="grid grid-cols-2 gap-4"
                    >
                        <Input label="Prénom" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Jean" required />
                        <Input label="Nom" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Dupont" required />
                    </motion.div>

                    <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
                        <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="jean@exemple.com" required />
                    </motion.div>

                    <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
                        <Input label="Téléphone" type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="6XX XX XX XX" required />
                    </motion.div>

                    <AnimatePresence>
                        {role === 'provider' && (
                            <motion.div
                                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                                animate={{ opacity: 1, height: 'auto', marginBottom: 16 }}
                                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                            >
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Spécialité</label>
                                    <select
                                        name="speciality"
                                        value={formData.speciality}
                                        onChange={handleChange}
                                        className="w-full h-12 px-4 rounded-xl bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 focus:border-primary-500 outline-none transition-all dark:text-white"
                                        required
                                    >
                                        <option value="" disabled>Sélectionnez votre service</option>
                                        <optgroup label="Dépannage Rapide">
                                            <option value="Plomberie d'urgence">Plomberie d'urgence</option>
                                            <option value="Réparation Électrique">Réparation Électrique</option>
                                            <option value="Serrurerie">Serrurerie</option>
                                            <option value="Maintenance Climatisation">Maintenance Climatisation</option>
                                            <option value="Vitrerie Express">Vitrerie Express</option>
                                            <option value="Menuiserie (Réparation)">Menuiserie (Réparation)</option>
                                        </optgroup>
                                        <optgroup label="Services Ménagers">
                                            <option value="Nettoyage Standard">Nettoyage Standard</option>
                                            <option value="Lessive & Repassage">Lessive & Repassage</option>
                                            <option value="Cuisine à domicile">Cuisine à domicile</option>
                                            <option value="Nettoyage Canapé">Nettoyage Canapé</option>
                                            <option value="Désinfection & Fumigation">Désinfection & Fumigation</option>
                                            <option value="Jardinage & Entretien">Jardinage & Entretien</option>
                                        </optgroup>
                                        <optgroup label="Aide à la personne">
                                            <option value="Garde d'enfants">Garde d'enfants</option>
                                            <option value="Assistance Seniors">Assistance Seniors</option>
                                            <option value="Cours de Soutien">Cours de Soutien</option>
                                            <option value="Cours de Cuisine">Cours de Cuisine</option>
                                            <option value="Coiffure à Domicile">Coiffure à Domicile</option>
                                            <option value="Massage Thérapeutique">Massage Thérapeutique</option>
                                        </optgroup>
                                    </select>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
                        <Input label="Mot de passe" type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" required />
                    </motion.div>

                    <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
                        <Button
                            type="submit"
                            className="w-full mt-4 bg-secondary-500 hover:bg-secondary-600 shadow-lg shadow-secondary-500/20 py-4"
                            size="lg"
                            isLoading={loading}
                        >
                            S'inscrire
                        </Button>
                    </motion.div>
                </form>

                <motion.div
                    variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                    className="mt-8"
                >
                    <SocialAuth type="inscription" />
                </motion.div>

                <motion.div
                    variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                    className="mt-8 text-center text-slate-600 dark:text-slate-400 text-sm"
                >
                    Déjà un compte ?{' '}
                    <Link to="/login" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 font-bold transition-colors ml-1">
                        Se connecter
                    </Link>
                </motion.div>
            </motion.div>
        </AuthLayout>
    );
};

export default Register;
