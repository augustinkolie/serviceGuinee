import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Bell, User, LayoutDashboard, Search, Home, Sun, Moon, LogOut, MessageSquare, ChevronDown, HelpCircle, Settings, BarChart2, Clock, CreditCard, RefreshCw, ChevronRight } from 'lucide-react';
import Button from '../ui/Button';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/images/logo2.png';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isOnline, setIsOnline] = useState(true);
    const [scrolled, setScrolled] = useState(false);

    const location = useLocation();
    const isHomePage = location.pathname === '/';
    const isAuth = !!user;

    const handleLogout = () => {
        logout();
        setIsOpen(false);
    };

    const navLinks = [
        { name: 'Accueil', path: '/', icon: Home },
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Transparent only on home page when not scrolled
    const isTransparent = isHomePage && !scrolled;

    return (
        <header className={`sticky top-0 z-50 transition-all duration-500 ${isTransparent
            ? 'bg-transparent border-transparent'
            : 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-sm'
            }`}>
            <div className="w-full px-6 lg:px-12 h-20 flex items-center justify-start">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 transition-transform hover:scale-105 duration-300">
                    <img
                        src={logo}
                        alt="ServeGuinée Logo"
                        className="h-48 w-auto object-contain"
                    />

                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-5 ml-10">
                    {['Trouver du travail', 'Livrez des travaux', 'Gérer les finances'].map((text) => (
                        <button key={text} className={`flex items-center gap-1 text-sm font-semibold transition-colors whitespace-nowrap ${isTransparent
                            ? 'text-white hover:text-white/80'
                            : 'text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-white'
                            }`}>
                            {text}
                            <ChevronDown className="w-4 h-4" />
                        </button>
                    ))}
                    <Link
                        to="/messages"
                        className={`text-sm font-semibold transition-colors whitespace-nowrap ${isTransparent
                            ? 'text-white hover:text-white/80'
                            : 'text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-white'
                            }`}
                    >
                        Messages
                    </Link>
                </nav>

                {/* Search Bar & Desktop Actions */}
                <div className="hidden lg:flex items-center gap-6 ml-auto">
                    {/* Search Bar */}
                    <div className={`flex items-center pl-4 pr-1 py-1.5 rounded-lg border transition-all w-[340px] group focus-within:ring-2 focus-within:ring-primary-500/20 ${isTransparent
                        ? 'bg-white/10 border-white/20 text-white'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white shadow-sm hover:border-slate-400 dark:hover:border-slate-600'
                        }`}>
                        <Search className={`w-5 h-5 mr-3 flex-shrink-0 ${isTransparent ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'}`} />
                        <input
                            type="text"
                            placeholder="Rechercher"
                            className={`flex-1 bg-transparent border-none outline-none text-[15px] ${isTransparent ? 'placeholder:text-white/70' : 'placeholder:text-slate-500 dark:placeholder:text-slate-400'}`}
                        />
                        <div className={`w-px h-6 mx-1 flex-shrink-0 ${isTransparent ? 'bg-white/20' : 'bg-slate-200 dark:bg-slate-700'}`}></div>
                        <button className={`flex items-center gap-0.5 px-1.5 py-1.5 rounded-md text-sm font-bold transition-colors flex-shrink-0 whitespace-nowrap ${isTransparent
                            ? 'hover:bg-white/10 text-white'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                            Emplois
                            <ChevronDown className={`w-4 h-4 ${isTransparent ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} strokeWidth={2.5} />
                        </button>
                    </div>

                    {/* Actions Icons */}
                    <div className="flex items-center gap-4">
                        <button className={`p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${isTransparent ? 'text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                            <HelpCircle className="w-6 h-6" strokeWidth={2} />
                        </button>

                        <button className={`p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors relative ${isTransparent ? 'text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                            <Bell className="w-6 h-6" strokeWidth={2} />
                            {/* Notification Dot */}
                            {user && <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900" />}
                        </button>

                        <button className={`p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors ${isTransparent ? 'text-white' : 'text-slate-600 dark:text-slate-300'}`}>
                            <Settings className="w-6 h-6" strokeWidth={2} />
                        </button>

                        {/* User Avatar */}
                        {!isAuth ? (
                            <div className="flex items-center gap-3 ml-2">
                                <Link to="/login" className={`font-semibold text-sm ${isTransparent ? 'text-white' : 'text-slate-700 dark:text-white'}`}>Se connecter</Link>
                                <Link to="/register">
                                    <Button size="sm" className="px-5 rounded-full">S'inscrire</Button>
                                </Link>
                            </div>
                        ) : (
                            <div className="relative ml-2">
                                <button
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm hover:ring-2 hover:ring-primary-500 transition-all"
                                >
                                    {user?.image ? (
                                        <img src={user.image} alt="User" className="w-full h-full object-cover" />
                                    ) : (
                                        <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100" alt="Default User" className="w-full h-full object-cover" />
                                    )}
                                </button>

                                {/* User Dropdown */}
                                <AnimatePresence>
                                    {isUserMenuOpen && (
                                        <>
                                            <div className="fixed inset-0 z-10" onClick={() => setIsUserMenuOpen(false)} />
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute right-0 mt-3 w-72 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-white/10 overflow-hidden z-20 py-2"
                                            >
                                                {/* User Info Header */}
                                                <div className="px-5 pb-3 pt-2">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        {user?.avatar ? (
                                                            <img
                                                                src={user.avatar}
                                                                alt={user.name}
                                                                className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                                                            />
                                                        ) : (
                                                            <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 font-bold border border-slate-200 dark:border-slate-600">
                                                                {user?.name?.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                                                            </div>
                                                        )}
                                                        <div>
                                                            <p className="text-sm font-bold text-slate-900 dark:text-white">{user?.name}</p>
                                                            <p className="text-xs text-slate-500 font-medium">Freelancer</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">En ligne pour les messages</span>
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); setIsOnline(!isOnline); }}
                                                            className={`w-10 h-6 rounded-full relative transition-colors ${isOnline ? 'bg-green-600' : 'bg-slate-300 dark:bg-slate-600'}`}
                                                        >
                                                            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${isOnline ? 'left-[1.35rem]' : 'left-1'}`} />
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="h-px bg-slate-100 dark:bg-slate-700 my-1" />

                                                {/* Section 1 */}
                                                <div className="py-1">
                                                    <Link
                                                        to="/profile"
                                                        onClick={() => setIsUserMenuOpen(false)}
                                                        className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                                                    >
                                                        <User className="w-[18px] h-[18px] text-slate-400" strokeWidth={1.8} />
                                                        Votre profil
                                                    </Link>
                                                    <Link
                                                        to="/stats"
                                                        onClick={() => setIsUserMenuOpen(false)}
                                                        className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                                                    >
                                                        <BarChart2 className="w-[18px] h-[18px] text-slate-400" strokeWidth={1.8} />
                                                        Statistiques et tendances...
                                                    </Link>
                                                </div>

                                                <div className="h-px bg-slate-100 dark:bg-slate-700 my-1" />

                                                {/* Section 2 */}
                                                <div className="py-1">
                                                    <Link
                                                        to="/account-health"
                                                        onClick={() => setIsUserMenuOpen(false)}
                                                        className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                                                    >
                                                        <Clock className="w-[18px] h-[18px] text-slate-400" strokeWidth={1.8} />
                                                        Santé du compte
                                                    </Link>
                                                    <Link
                                                        to="/membership"
                                                        onClick={() => setIsUserMenuOpen(false)}
                                                        className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                                                    >
                                                        <CreditCard className="w-[18px] h-[18px] text-slate-400" strokeWidth={1.8} />
                                                        Plan d'adhésion
                                                    </Link>
                                                    <Link
                                                        to="/connections"
                                                        onClick={() => setIsUserMenuOpen(false)}
                                                        className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                                                    >
                                                        <RefreshCw className="w-[18px] h-[18px] text-slate-400" strokeWidth={1.8} />
                                                        Connexions
                                                    </Link>

                                                    {/* Theme Toggle in Menu */}
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); toggleTheme(); }}
                                                        className="w-full flex items-center justify-between px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <Sun className="w-[18px] h-[18px] text-slate-400" strokeWidth={1.8} />
                                                            <span>Thème : {theme === 'dark' ? 'Sombre' : 'Lumière'}</span>
                                                        </div>
                                                        <ChevronDown className="w-4 h-4 text-slate-400" />
                                                    </button>

                                                    <Link
                                                        to="/settings"
                                                        onClick={() => setIsUserMenuOpen(false)}
                                                        className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                                                    >
                                                        <Settings className="w-[18px] h-[18px] text-slate-400" strokeWidth={1.8} />
                                                        Paramètres du compte
                                                    </Link>
                                                </div>

                                                <div className="h-px bg-slate-100 dark:bg-slate-700 my-1" />

                                                {/* Logout */}
                                                <button
                                                    onClick={() => { handleLogout(); setIsUserMenuOpen(false); }}
                                                    className="w-full flex items-center gap-3 px-5 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-red-500 dark:hover:text-red-400 transition-colors text-left"
                                                >
                                                    <LogOut className="w-[18px] h-[18px] text-slate-400" strokeWidth={1.8} />
                                                    Déconnexion
                                                </button>
                                            </motion.div>
                                        </>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={`md:hidden p-2 transition-colors ${isTransparent
                        ? 'text-white'
                        : 'text-slate-600 dark:text-slate-400'
                        }`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden overflow-hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-white/5"
                    >
                        <div className="px-4 py-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-white p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5"
                                >
                                    <link.icon className="w-5 h-5" />
                                    {link.name}
                                </Link>
                            ))}
                            {isAuth && (
                                <Link
                                    to="/messages"
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-white p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5"
                                >
                                    <MessageSquare className="w-5 h-5" />
                                    Messages
                                </Link>
                            )}
                            <div className="pt-4 border-t border-slate-200 dark:border-white/5 grid grid-cols-2 gap-3">
                                <button
                                    onClick={toggleTheme}
                                    className="flex items-center justify-center gap-2 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 col-span-2"
                                >
                                    {theme === 'dark' ? (
                                        <><Sun className="w-4 h-4" /> Mode Clair</>
                                    ) : (
                                        <><Moon className="w-4 h-4" /> Mode Sombre</>
                                    )}
                                </button>
                                {isAuth ? (
                                    <>
                                        <Link to="/dashboard" onClick={() => setIsOpen(false)} className="col-span-1">
                                            <Button variant="secondary" className="w-full justify-center">Dashboard</Button>
                                        </Link>
                                        <Button variant="ghost" onClick={handleLogout} className="w-full justify-center text-red-500 col-span-1">Déconnexion</Button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" onClick={() => setIsOpen(false)}>
                                            <Button variant="secondary" className="w-full justify-center">Connexion</Button>
                                        </Link>
                                        <Link to="/register" onClick={() => setIsOpen(false)}>
                                            <Button variant="primary" className="w-full justify-center">S'inscrire</Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
