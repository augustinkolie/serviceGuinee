import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, CreditCard, History, Plus, Smartphone, DollarSign, Check } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Wallet = () => {
    const { user } = useAuth();
    const [balance, setBalance] = useState(0);
    const [transactions, setTransactions] = useState([]);
    const [activeTab, setActiveTab] = useState('transactions'); // transactions | topup
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [customAmount, setCustomAmount] = useState('');
    const [showCustomInput, setShowCustomInput] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const monthlyStats = useMemo(() => {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        return transactions.reduce((acc, tx) => {
            const txDate = new Date(tx.date || tx.createdAt);
            if (txDate >= startOfMonth) {
                if (tx.type === 'topup' || tx.type === 'income') {
                    acc.income += tx.amount;
                } else if (tx.type === 'withdrawal' || tx.type === 'payment') {
                    acc.expenses += tx.amount;
                }
            }
            return acc;
        }, { income: 0, expenses: 0 });
    }, [transactions]);

    useEffect(() => {
        const fetchWallet = async () => {
            setIsLoading(true);
            try {
                const { data } = await api.get('/wallet');
                setBalance(data.balance);
                setTransactions(data.transactions);
            } catch (err) {
                console.error('Error fetching wallet:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchWallet();
    }, []);

    const TOPUP_METHODS = [
        { id: 'Orange Money', name: 'Orange Money', icon: Smartphone, color: 'bg-orange-500' },
        { id: 'MTN Mobile Money', name: 'MTN Mobile Money', icon: Smartphone, color: 'bg-yellow-400' },
        { id: 'PayPal', name: 'PayPal', icon: DollarSign, color: 'bg-blue-600' },
        { id: 'Carte Bancaire', name: 'Carte Bancaire', icon: CreditCard, color: 'bg-slate-800' },
    ];

    const handleTopUp = async () => {
        const finalAmount = showCustomInput ? Number(customAmount) : selectedAmount;
        if (!finalAmount || finalAmount <= 0 || !selectedMethod) return;

        setIsProcessing(true);
        try {
            const { data } = await api.post('/wallet/topup', {
                amount: finalAmount,
                method: selectedMethod
            });
            setBalance(data.balance);
            setTransactions(data.transactions);
            setActiveTab('transactions');
            setSelectedAmount(null);
            setCustomAmount('');
            setShowCustomInput(false);
            setSelectedMethod(null);
        } catch (err) {
            console.error('Error topping up:', err);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleWithdraw = async () => {
        const finalAmount = showCustomInput ? Number(customAmount) : selectedAmount;
        if (!finalAmount || finalAmount <= 0 || !selectedMethod) return;

        if (finalAmount > balance) {
            alert('Solde insuffisant');
            return;
        }

        setIsProcessing(true);
        try {
            const { data } = await api.post('/wallet/withdraw', {
                amount: finalAmount,
                method: selectedMethod
            });
            setBalance(data.balance);
            setTransactions(data.transactions);
            setActiveTab('transactions');
            setSelectedAmount(null);
            setCustomAmount('');
            setShowCustomInput(false);
            setSelectedMethod(null);
        } catch (err) {
            console.error('Error withdrawing:', err);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-noir-leger">
            <div className="container mx-auto px-6 py-6 max-w-[1600px]">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 relative"
                >
                    <div className="flex items-center gap-4 mb-2">
                        <span className="inline-block py-1.5 px-4 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-500 text-xs font-black uppercase tracking-[0.2em]">
                            Finances & Paiements
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
                        Mon <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">Portefeuille</span>
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 text-lg font-medium max-w-2xl">
                        Gérez vos transactions, rechargez votre compte et retirez vos gains en toute simplicité et sécurité.
                    </p>

                    {/* Decorative blurred element behind header */}
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary-500/5 rounded-full blur-[100px] pointer-events-none" />
                </motion.div>

                {/* Split Layout - Left: Balance & Stats | Right: Transactions/Forms */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* LEFT SIDE - Balance Card & Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-5 xl:col-span-4 space-y-6"
                    >
                        {/* Balance Card */}
                        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden border border-white/5">
                            {/* Animated Background Elements */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.3, 0.5, 0.3]
                                }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-0 right-0 w-40 h-40 bg-primary-500/20 rounded-full blur-3xl -mr-20 -mt-20"
                            />
                            <motion.div
                                animate={{
                                    scale: [1, 1.3, 1],
                                    opacity: [0.2, 0.4, 0.2]
                                }}
                                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -ml-16 -mb-16"
                            />

                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                                        <WalletIcon className="w-6 h-6 text-primary-400" />
                                    </div>
                                    <div>
                                        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Solde disponible</p>
                                        <p className="text-white/60 text-xs">Mis à jour maintenant</p>
                                    </div>
                                </div>

                                <motion.h2
                                    key={balance}
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-5xl font-black mb-8 tracking-tight"
                                >
                                    {balance.toLocaleString()} <span className="text-xl font-normal text-slate-400">GNF</span>
                                </motion.h2>

                                <div className="flex gap-3">
                                    <Button
                                        onClick={() => setActiveTab('topup')}
                                        className="flex-1 bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-sm transition-all hover:scale-105"
                                    >
                                        <Plus className="w-4 h-4 mr-2" /> Recharger
                                    </Button>
                                    <Button
                                        onClick={() => { setActiveTab('withdraw'); setShowCustomInput(false); }}
                                        className="flex-1 bg-primary-600 hover:bg-primary-500 border-0 shadow-lg shadow-primary-600/30 transition-all hover:scale-105"
                                    >
                                        <ArrowUpRight className="w-4 h-4 mr-2" /> Retirer
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Monthly Stats */}
                        <div className="grid grid-cols-1 gap-4">
                            <Card className="p-6 hover:shadow-lg transition-all border-l-4 border-green-500">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/20 text-green-600 flex items-center justify-center">
                                            <ArrowDownLeft className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Revenus ce mois</p>
                                            <p className="text-2xl font-black text-slate-900 dark:text-white">{monthlyStats.income.toLocaleString()} <span className="text-sm font-normal text-slate-500">GNF</span></p>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            <Card className="p-6 hover:shadow-lg transition-all border-l-4 border-red-500">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/20 text-red-600 flex items-center justify-center">
                                            <ArrowUpRight className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Dépenses ce mois</p>
                                            <p className="text-2xl font-black text-slate-900 dark:text-white">{monthlyStats.expenses.toLocaleString()} <span className="text-sm font-normal text-slate-500">GNF</span></p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </motion.div>

                    {/* RIGHT SIDE - Transactions/Forms */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-7 xl:col-span-8"
                    >
                        <Card className="min-h-[600px] shadow-xl">
                            {/* Tabs */}
                            <div className="flex border-b border-slate-200 dark:border-white/5">
                                <button
                                    onClick={() => setActiveTab('transactions')}
                                    className={`px-8 py-5 text-sm font-bold border-b-3 transition-all relative ${activeTab === 'transactions'
                                        ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                                        : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                                        }`}
                                >
                                    <History className="w-4 h-4 inline mr-2" />
                                    Historique
                                    {activeTab === 'transactions' && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                                        />
                                    )}
                                </button>
                                <button
                                    onClick={() => { setActiveTab('topup'); setShowCustomInput(false); }}
                                    className={`px-8 py-5 text-sm font-bold border-b-3 transition-all relative ${activeTab === 'topup'
                                        ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                                        : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                                        }`}
                                >
                                    <Plus className="w-4 h-4 inline mr-2" />
                                    Recharge
                                    {activeTab === 'topup' && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                                        />
                                    )}
                                </button>
                                <button
                                    onClick={() => { setActiveTab('withdraw'); setShowCustomInput(false); }}
                                    className={`px-8 py-5 text-sm font-bold border-b-3 transition-all relative ${activeTab === 'withdraw'
                                        ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                                        : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5'
                                        }`}
                                >
                                    <ArrowUpRight className="w-4 h-4 inline mr-2" />
                                    Retrait
                                    {activeTab === 'withdraw' && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                                        />
                                    )}
                                </button>
                            </div>

                            {/* Tab Content */}
                            <div className="p-8">
                                <AnimatePresence mode="wait">
                                    {activeTab === 'transactions' ? (
                                        <motion.div
                                            key="transactions"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={{ duration: 0.3 }}
                                            className="space-y-4"
                                        >
                                            {transactions.length === 0 ? (
                                                <div className="text-center py-20">
                                                    <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center mx-auto mb-4">
                                                        <History className="w-10 h-10 text-slate-400" />
                                                    </div>
                                                    <p className="text-slate-500 text-lg font-medium">Aucune transaction trouvée</p>
                                                    <p className="text-slate-400 text-sm mt-2">Vos transactions apparaîtront ici</p>
                                                </div>
                                            ) : (
                                                transactions.map((tx, idx) => (
                                                    <motion.div
                                                        key={idx}
                                                        initial={{ opacity: 0, x: -20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: idx * 0.05 }}
                                                        className="flex items-center justify-between p-5 rounded-2xl bg-white dark:bg-white/5 border-2 border-slate-100 dark:border-white/5 hover:border-primary-500/30 hover:shadow-md transition-all group"
                                                    >
                                                        <div className="flex items-center gap-4">
                                                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 ${tx.type === 'topup'
                                                                ? 'bg-gradient-to-br from-green-400 to-green-600 text-white'
                                                                : 'bg-gradient-to-br from-slate-400 to-slate-600 text-white'
                                                                }`}>
                                                                {tx.type === 'topup' ? <ArrowDownLeft className="w-6 h-6" /> : <ArrowUpRight className="w-6 h-6" />}
                                                            </div>
                                                            <div>
                                                                <h4 className="font-bold text-slate-900 dark:text-white text-base mb-1">{tx.description || tx.title}</h4>
                                                                <p className="text-xs text-slate-500 font-medium">{new Date(tx.date || tx.createdAt).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })}</p>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <span className={`text-2xl font-black ${tx.type === 'topup' ? 'text-green-600 dark:text-green-400' : 'text-slate-900 dark:text-white'}`}>
                                                                {tx.type === 'topup' ? '+' : '-'}{tx.amount.toLocaleString()}
                                                            </span>
                                                            <p className="text-xs text-slate-500 font-medium mt-1">GNF</p>
                                                        </div>
                                                    </motion.div>
                                                ))
                                            )}
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="form"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={{ duration: 0.3 }}
                                            className="space-y-8"
                                        >
                                            {/* Amount Selection */}
                                            <div>
                                                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-5 flex items-center gap-2">
                                                    <span className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex items-center justify-center text-sm font-bold">1</span>
                                                    Choisissez un montant
                                                </h3>
                                                <div className="grid grid-cols-3 gap-4">
                                                    {[20000, 50000, 100000, 200000, 500000].map((amount) => (
                                                        <motion.button
                                                            key={amount}
                                                            whileHover={{ scale: 1.05 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            onClick={() => { setSelectedAmount(amount); setShowCustomInput(false); }}
                                                            className={`py-4 px-4 rounded-2xl border-2 text-sm font-bold transition-all shadow-sm ${selectedAmount === amount && !showCustomInput
                                                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 shadow-lg shadow-primary-500/20'
                                                                : 'border-slate-200 dark:border-white/10 hover:border-primary-300 dark:hover:border-primary-500/50 text-slate-700 dark:text-slate-300 bg-white dark:bg-white/5'
                                                                }`}
                                                        >
                                                            {amount.toLocaleString()} <span className="text-xs opacity-70">GNF</span>
                                                        </motion.button>
                                                    ))}
                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        onClick={() => { setShowCustomInput(true); setSelectedAmount(null); }}
                                                        className={`py-4 px-4 rounded-2xl border-2 border-dashed transition-all text-sm font-bold ${showCustomInput
                                                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                                                            : 'border-slate-300 dark:border-white/20 text-slate-500 hover:border-primary-400 hover:text-primary-600 bg-white dark:bg-white/5'}`}
                                                    >
                                                        C'est
                                                    </motion.button>
                                                </div>
                                                <AnimatePresence>
                                                    {showCustomInput && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: 'auto' }}
                                                            exit={{ opacity: 0, height: 0 }}
                                                            className="mt-4"
                                                        >
                                                            <input
                                                                type="number"
                                                                value={customAmount}
                                                                onChange={(e) => setCustomAmount(e.target.value)}
                                                                placeholder="Entrez le montant en GNF"
                                                                className="w-full h-14 px-5 rounded-2xl bg-white dark:bg-white/5 border-2 border-primary-500/50 focus:border-primary-500 outline-none transition-all dark:text-white font-bold text-lg shadow-lg"
                                                                autoFocus
                                                            />
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>

                                            {/* Method Selection */}
                                            <div>
                                                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-5 flex items-center gap-2">
                                                    <span className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 flex items-center justify-center text-sm font-bold">2</span>
                                                    Moyen de paiement
                                                </h3>
                                                <div className="grid grid-cols-2 gap-4">
                                                    {TOPUP_METHODS.map((method) => (
                                                        <motion.button
                                                            key={method.id}
                                                            whileHover={{ scale: 1.03 }}
                                                            whileTap={{ scale: 0.97 }}
                                                            onClick={() => setSelectedMethod(method.id)}
                                                            className={`p-5 rounded-2xl border-2 text-left transition-all flex items-center gap-4 ${selectedMethod === method.id
                                                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-lg shadow-primary-500/20'
                                                                : 'border-slate-200 dark:border-white/10 hover:border-primary-300 dark:hover:border-primary-500/50 bg-white dark:bg-white/5'
                                                                }`}
                                                        >
                                                            <div className={`w-12 h-12 rounded-xl ${method.color} text-white flex items-center justify-center shadow-lg`}>
                                                                <method.icon className="w-6 h-6" />
                                                            </div>
                                                            <span className="font-bold text-sm text-slate-900 dark:text-white flex-1">{method.name}</span>
                                                            {selectedMethod === method.id && (
                                                                <motion.div
                                                                    initial={{ scale: 0 }}
                                                                    animate={{ scale: 1 }}
                                                                    className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center"
                                                                >
                                                                    <Check className="w-4 h-4 text-white" />
                                                                </motion.div>
                                                            )}
                                                        </motion.button>
                                                    ))}
                                                </div>
                                            </div>

                                            <motion.div
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <Button
                                                    onClick={activeTab === 'topup' ? handleTopUp : handleWithdraw}
                                                    isLoading={isProcessing}
                                                    disabled={(!selectedAmount && !customAmount) || !selectedMethod}
                                                    size="lg"
                                                    className="w-full py-5 text-lg font-bold shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40 transition-all"
                                                >
                                                    {activeTab === 'topup' ? 'Confirmer le rechargement' : 'Confirmer le retrait'}
                                                </Button>
                                            </motion.div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Wallet;
