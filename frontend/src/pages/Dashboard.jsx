import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    ShoppingBag,
    Bell,
    Settings,
    DollarSign,
    Clock,
    CheckCircle,
    MapPin,
    ChevronRight,
    Briefcase
} from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Skeleton from '../components/ui/Skeleton';
import { Link, useNavigate } from 'react-router-dom';
import TipModal from '../components/payment/TipModal';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [userRole, setUserRole] = useState(user?.role || 'requester');
    const [isLoading, setIsLoading] = useState(true);
    const [isTipModalOpen, setIsTipModalOpen] = useState(false);
    const [bookings, setBookings] = useState([]);
    const [wallet, setWallet] = useState(null);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            setIsLoading(true);
            try {
                const [bookingsRes, walletRes] = await Promise.all([
                    api.get('/bookings'),
                    api.get('/wallet')
                ]);
                setBookings(bookingsRes.data);
                setWallet(walletRes.data);
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [user, navigate]);

    // Calculate dynamic stats
    const filteredBookings = bookings.filter(b =>
        userRole === 'provider' ? b.provider?._id === user?._id : b.requester?._id === user?._id
    );

    const completedBookings = filteredBookings.filter(b => b.status === 'completed');

    // Revenue of the month (simplified: total balance for providers, total spent for requesters)
    const revenueValue = userRole === 'provider'
        ? `${wallet?.balance?.toLocaleString() || 0} GNF`
        : `${(completedBookings.reduce((acc, b) => acc + b.totalPrice, 0)).toLocaleString()} GNF`;

    const providerStats = [
        { label: 'Revenus total', value: revenueValue, icon: DollarSign, color: 'text-green-500', bg: 'bg-green-500/10' },
        { label: 'Missions terminées', value: completedBookings.length.toString(), icon: CheckCircle, color: 'text-primary-500', bg: 'bg-primary-500/10' },
        { label: 'Missions en cours', value: filteredBookings.filter(b => b.status !== 'completed' && b.status !== 'cancelled').length.toString(), icon: Clock, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    ];

    const requesterStats = [
        { label: 'Dépenses totales', value: revenueValue, icon: DollarSign, color: 'text-orange-500', bg: 'bg-orange-500/10' },
        { label: 'Services actifs', value: filteredBookings.filter(b => b.status !== 'completed' && b.status !== 'cancelled').length.toString(), icon: Clock, color: 'text-primary-500', bg: 'bg-primary-500/10' },
    ];

    const StatsLoader = () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((n) => (
                <Card key={n} className="flex items-center gap-4">
                    <Skeleton circle className="w-12 h-12 shrink-0" />
                    <div className="space-y-2 flex-1">
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-8 w-3/4" />
                    </div>
                </Card>
            ))}
        </div>
    );

    const JobLoader = () => (
        <Card className="p-0 overflow-hidden">
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                    <div className="space-y-2 flex-1">
                        <Skeleton className="h-6 w-1/3" />
                        <Skeleton className="h-4 w-1/4" />
                    </div>
                    <Skeleton className="h-6 w-20 rounded-full" />
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <Skeleton circle className="w-8 h-8" />
                        <Skeleton className="h-4 w-24" />
                    </div>
                    <Skeleton className="h-6 w-24" />
                </div>
                <div className="flex gap-2 pt-2">
                    <Skeleton className="h-10 flex-1" />
                    <Skeleton className="h-10 flex-1" />
                </div>
            </div>
        </Card>
    );

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Welcome Banner */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 mb-8 relative overflow-hidden"
            >
                <div className="relative z-10 flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl font-black text-white mb-3">
                            Bienvenue sur votre tableau de bord
                        </h1>
                        <p className="text-white/90 text-lg font-medium max-w-2xl">
                            Gérez vos services, suivez vos missions et développez votre activité.
                            Toutes vos données sont mises à jour en temps réel.
                        </p>
                        <div className="flex gap-3 mt-6">
                            <Button className="bg-white text-primary-600 hover:bg-white/90 font-bold px-6 h-12 rounded-xl shadow-lg">
                                <LayoutDashboard className="w-5 h-5 mr-2" />
                                Voir mes missions
                            </Button>
                            <Button variant="secondary" className="bg-white/10 border-white/20 text-white hover:bg-white/20 font-bold px-6 h-12 rounded-xl backdrop-blur-sm">
                                <Settings className="w-5 h-5 mr-2" />
                                Paramètres
                            </Button>
                        </div>
                    </div>
                    <div className="hidden lg:block">
                        <div className="w-48 h-48 bg-white/10 rounded-3xl backdrop-blur-sm flex items-center justify-center">
                            <Briefcase className="w-24 h-24 text-white/80" />
                        </div>
                    </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-48 -mt-48" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -ml-32 -mb-32" />
            </motion.div>

            {/* Role Toggler */}
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <p className="text-slate-600 dark:text-slate-400 font-medium">Connecté en tant que {user?.name}</p>
                </div>
                <div className="flex bg-slate-100 dark:bg-white/5 p-1.5 rounded-2xl border border-slate-200 dark:border-white/10 backdrop-blur-xl">
                    <button
                        onClick={() => setUserRole('provider')}
                        className={`px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${userRole === 'provider' ? 'bg-white dark:bg-secondary-500 text-secondary-600 dark:text-white shadow-xl' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                        <Briefcase className="w-4 h-4" /> Prestataire
                    </button>
                    <button
                        onClick={() => setUserRole('requester')}
                        className={`px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2 ${userRole === 'requester' ? 'bg-white dark:bg-secondary-500 text-secondary-600 dark:text-white shadow-xl' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                    >
                        <ShoppingBag className="w-4 h-4" /> Client
                    </button>
                </div>
            </div>

            {/* Stats Grid - 4 columns */}
            <AnimatePresence mode="wait">
                {isLoading ? (
                    <motion.div key="loader" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            {[1, 2, 3, 4].map((n) => (
                                <Card key={n} className="p-6">
                                    <Skeleton circle className="w-12 h-12 mb-4" />
                                    <Skeleton className="h-4 w-1/2 mb-2" />
                                    <Skeleton className="h-8 w-3/4" />
                                </Card>
                            ))}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                    >
                        {(userRole === 'provider' ? [
                            ...providerStats,
                            { label: 'Taux de satisfaction', value: '98%', icon: CheckCircle, color: 'text-primary-500', bg: 'bg-primary-500/10' }
                        ] : [
                            ...requesterStats,
                            { label: 'Services favoris', value: '12', icon: CheckCircle, color: 'text-primary-500', bg: 'bg-primary-500/10' },
                            { label: 'Avis laissés', value: '8', icon: CheckCircle, color: 'text-purple-500', bg: 'bg-purple-500/10' }
                        ]).map((stat, i) => (
                            <Card key={i} className="p-6 hover:scale-[1.02] transition-transform duration-300 border-slate-100 dark:border-white/5">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} shadow-sm mb-4`}>
                                    <stat.icon className="w-7 h-7" />
                                </div>
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                                <p className="text-3xl font-black text-slate-900 dark:text-slate-100">{stat.value}</p>
                            </Card>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Activity Chart & Recent Bookings (2/3 width) */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Activity Chart */}
                    <Card className="p-6">
                        <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
                            <div className="p-2 bg-primary-500/10 rounded-lg">
                                <LayoutDashboard className="w-6 h-6 text-primary-500" />
                            </div>
                            Activité des 30 derniers jours
                        </h2>
                        <div className="h-64 flex items-center justify-center bg-slate-50 dark:bg-white/[0.02] rounded-2xl border border-slate-100 dark:border-white/5">
                            <div className="text-center">
                                <Clock className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                                <p className="text-slate-400 dark:text-slate-600 font-medium">Graphique d'activité</p>
                            </div>
                        </div>
                    </Card>

                    {/* Recent Bookings */}
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-black flex items-center gap-3">
                                <div className="p-2 bg-primary-500/10 rounded-lg">
                                    <ShoppingBag className="w-6 h-6 text-primary-500" />
                                </div>
                                {userRole === 'provider' ? 'Missions récentes' : 'Mes réservations'}
                            </h2>
                            <Button variant="ghost" size="sm" className="text-primary-500">
                                Voir tout <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                        </div>

                        <AnimatePresence mode="wait">
                            {isLoading ? (
                                <div className="space-y-4">
                                    <JobLoader />
                                    <JobLoader />
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="space-y-4"
                                >
                                    {filteredBookings.length === 0 ? (
                                        <Card className="text-center py-12">
                                            <p className="text-slate-500">Aucune mission trouvée.</p>
                                        </Card>
                                    ) : (
                                        filteredBookings.slice(0, 3).map((job) => (
                                            <Card key={job._id} className="group hover:border-primary-500/40 hover:shadow-xl transition-all duration-300 p-6">
                                                <div className="flex justify-between items-start mb-4">
                                                    <div>
                                                        <h3 className="font-black text-lg text-slate-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors">{job.service?.title}</h3>
                                                    </div>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${job.status === 'pending'
                                                        ? 'bg-yellow-400/10 text-yellow-600'
                                                        : job.status === 'quotation_requested'
                                                            ? 'bg-purple-400/10 text-purple-600'
                                                            : job.status === 'completed'
                                                                ? 'bg-green-400/10 text-green-600'
                                                                : 'bg-blue-400/10 text-blue-600'
                                                        }`}>
                                                        {job.status === 'quotation_requested' ? 'Devis demandé' : job.status}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-4 text-sm font-medium text-slate-500 mb-4">
                                                    <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary-500" /> {job.location}</span>
                                                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary-500" /> {new Date(job.date).toLocaleDateString()} {job.scheduledTime && `à ${job.scheduledTime}`}</span>
                                                </div>
                                                <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-white/5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-white/10 dark:to-white/5 flex items-center justify-center font-black text-slate-600 dark:text-slate-300">
                                                            {(userRole === 'provider' ? job.requester?.name : job.provider?.name)?.[0]}
                                                        </div>
                                                        <div>
                                                            <p className="text-xs uppercase font-black text-slate-400">{userRole === 'provider' ? 'Client' : 'Prestataire'}</p>
                                                            <span className="text-sm font-bold text-slate-900 dark:text-white">{userRole === 'provider' ? job.requester?.name : job.provider?.name}</span>
                                                        </div>
                                                    </div>
                                                    <p className="font-black text-primary-600 dark:text-primary-400 text-xl">{job.totalPrice.toLocaleString()} GNF</p>
                                                </div>
                                            </Card>
                                        ))
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Right Column - Recent Users & Quick Actions (1/3 width) */}
                <div className="space-y-6">
                    {/* Recent Users/Reviews */}
                    <div>
                        <h2 className="text-2xl font-black flex items-center gap-3 mb-4">
                            <div className="p-2 bg-primary-500/10 rounded-lg">
                                <Bell className="w-6 h-6 text-primary-500" />
                            </div>
                            Activité récente
                        </h2>
                        <Card className="p-0 overflow-hidden">
                            <div className="p-6 space-y-4">
                                {[
                                    { name: 'Tod Hettinger', action: 'A laissé un avis 5★', time: '2 min' },
                                    { name: 'Trenton Schultz', action: 'Nouvelle réservation', time: '15 min' },
                                    { name: 'Nakia Monahan', action: 'Mission terminée', time: '1h' },
                                    { name: 'Rigoberto Littel', action: 'Paiement reçu', time: '2h' },
                                    { name: 'Thurman Abbott', action: 'A laissé un avis 4★', time: '3h' },
                                ].map((user, i) => (
                                    <div key={i} className="flex gap-3 group cursor-pointer pb-4 border-b border-slate-100 dark:border-white/5 last:border-0 last:pb-0">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center font-black text-white shrink-0">
                                            {user.name[0]}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.action}</p>
                                            <p className="text-xs font-black uppercase text-slate-400 mt-1">Il y a {user.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full py-3 text-xs font-black uppercase bg-slate-50 dark:bg-white/[0.02] text-primary-500 hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors">
                                Voir tout
                            </button>
                        </Card>
                    </div>

                    {/* Quick Actions */}
                    <div>
                        <h2 className="text-2xl font-black flex items-center gap-3 mb-4">
                            <div className="p-2 bg-green-500/10 rounded-lg">
                                <Settings className="w-6 h-6 text-green-500" />
                            </div>
                            Actions rapides
                        </h2>
                        <div className="space-y-3">
                            <Link to="/wallet">
                                <Button className="w-full justify-start h-12 px-5 rounded-xl shadow-lg shadow-primary-500/10">
                                    <DollarSign className="w-5 h-5 mr-3" /> Mon Portefeuille
                                </Button>
                            </Link>
                            <Button variant="secondary" className="w-full justify-start h-12 px-5 rounded-xl">
                                <Settings className="w-5 h-5 mr-3" /> Paramètres
                            </Button>
                            <Button variant="secondary" className="w-full justify-start h-12 px-5 rounded-xl text-red-500 hover:bg-red-500/10 border-red-500/20">
                                Se déconnecter
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <TipModal isOpen={isTipModalOpen} onClose={() => setIsTipModalOpen(false)} />
        </div>
    );
};

export default Dashboard;
