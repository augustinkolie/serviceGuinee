import React, { useState } from 'react';
import {
    Pencil,
    Link as LinkIcon,
    Plus,
    ChevronRight,
    Share2,
    CheckCircle2,
    ArrowUpRight,
    Trash2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const EditIcon = ({ className = "" }) => (
    <div className={`w-8 h-8 rounded-full border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-[#f2f7fe] transition-colors ${className}`}>
        <Pencil className="w-4 h-4" />
    </div>
);

const Profile = () => {
    const { user } = useAuth();
    const [portfolioTab, setPortfolioTab] = useState('published');

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 bg-white dark:bg-slate-950 min-h-screen font-sans">
            {/* Main Profile Container */}
            <div className="border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm">

                {/* Header Section */}
                <div className="p-8 border-b border-slate-200 dark:border-white/10">
                    <div className="flex flex-col md:flex-row items-start justify-between gap-6">
                        <div className="flex items-start gap-6">
                            {/* Avatar */}
                            <div className="relative">
                                <div className="w-24 h-24 rounded-full overflow-hidden border border-slate-100">
                                    <img
                                        src={user?.image || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100"}
                                        alt="Avatar"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="absolute top-1 left-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                                <div className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full border border-slate-200 flex items-center justify-center text-[#14a800] cursor-pointer shadow-sm">
                                    <Pencil className="w-4 h-4" />
                                </div>
                            </div>

                            {/* Info */}
                            <div className="pt-2">
                                <div className="flex items-center gap-2 mb-1">
                                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Augustin K.</h1>
                                    <CheckCircle2 className="w-5 h-5 text-slate-400 fill-current" />
                                    <a href="#" className="text-sm font-medium text-[#14a800] hover:underline">Vérifiez votre identité</a>
                                </div>
                                <div className="flex items-center gap-2 text-slate-500 text-[15px]">
                                    <span className="flex items-center gap-1">
                                        <svg viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4"><path d="M8 0a5.53 5.53 0 0 0-5.5 5.5c0 3.84 4.14 9.16 4.6 9.71a1.2 1.2 0 0 0 1.8 0c.46-.55 4.6-5.87 4.6-9.71A5.53 5.53 0 0 0 8 0zm0 8.5a3 3 0 1 1 3-3 3 3 0 0 1-3 3z" /></svg>
                                        Nzerekore, Guinée
                                    </span>
                                    <span>– 8h51 heure locale</span>
                                </div>
                            </div>
                        </div>

                        {/* Top Actions */}
                        <div className="flex flex-col items-end gap-6">
                            <div className="flex items-center gap-3">
                                <button className="px-6 py-2 rounded-full border border-[#14a800] text-[#14a800] font-bold text-[15px] hover:bg-green-50 transition-colors">
                                    Voir la vue publique
                                </button>
                                <button className="px-6 py-2 rounded-full bg-[#14a800] text-white font-bold text-[15px] hover:bg-[#118d00] transition-colors">
                                    Paramètres du profil
                                </button>
                            </div>
                            <button className="flex items-center gap-2 text-[#14a800] font-bold text-[15px] hover:underline">
                                Partager <Share2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content Section (Two Columns) */}
                <div className="grid grid-cols-1 md:grid-cols-12">

                    {/* Sidebar (Left) */}
                    <aside className="md:col-span-4 border-r border-slate-200 dark:border-white/10 p-8 space-y-6 bg-white dark:bg-slate-900/50">

                        {/* Freelancer Plus Card */}
                        <div className="bg-[#e4f1dc] p-6 rounded-xl relative group cursor-pointer transition-transform hover:scale-[1.01]">
                            <div className="flex items-center gap-2 text-[10px] font-black tracking-widest text-slate-600 mb-3">
                                <span className="p-1 rounded bg-white shadow-sm">
                                    <svg viewBox="0 0 14 14" width="10" height="10" fill="currentColor"><path d="M7 0l2.16 4.38L14 5.06l-3.33 3.25.79 4.6L7 11.25l-4.46 2.66.79-4.6L0 5.06l4.84-.68L7 0z" /></svg>
                                </span>
                                OFFRE FREELANCER PLUS
                                <ArrowUpRight className="ml-auto w-5 h-5 text-slate-800" />
                            </div>
                            <p className="text-[15px] text-slate-800 leading-snug">
                                Obtenez Freelancer Plus pour 50 % de réduction un mois et gardez votre profil visible pendant les pauses. Durée limitée seulement.
                            </p>
                        </div>

                        {/* Ads & Promotion Card */}
                        <div className="bg-[#f2f7fe] p-6 rounded-xl space-y-4">
                            <h3 className="text-[17px] font-bold text-slate-800 mb-2">Promouvoir avec des publicités</h3>

                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-[15px] font-bold text-slate-800">Insigne de disponibilité</div>
                                    <div className="text-sm text-slate-500">Off</div>
                                </div>
                                <div className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-white transition-colors cursor-pointer">
                                    <Pencil className="w-3.5 h-3.5" />
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <div className="text-[15px] font-bold text-slate-800">Boostez votre profil</div>
                                    <div className="text-sm text-slate-500">Off</div>
                                </div>
                                <div className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-white transition-colors cursor-pointer">
                                    <Pencil className="w-3.5 h-3.5" />
                                </div>
                            </div>
                        </div>

                        {/* Connexion Section */}
                        <div className="bg-[#f2f7fe] p-6 rounded-xl space-y-4">
                            <h3 className="text-[17px] font-bold text-slate-800">Connexion : 0</h3>
                            <div className="flex items-center gap-4 text-sm font-bold">
                                <a href="#" className="underline text-[#14a800]">Voir les détails</a>
                                <span className="text-slate-300">|</span>
                                <a href="#" className="underline text-[#14a800]">Buy Connects</a>
                            </div>
                        </div>

                        {/* Video Intro Section */}
                        <div className="flex items-center justify-between py-2 border-t border-slate-100 mt-6 pt-6">
                            <h3 className="text-[17px] font-bold text-slate-800">Introduction vidéo</h3>
                            <div className="w-8 h-8 rounded-full border border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50 transition-colors">
                                <Plus className="w-5 h-5" />
                            </div>
                        </div>

                        {/* Hours per Week Section */}
                        <div className="space-y-3 pt-4 border-t border-slate-100">
                            <div className="flex items-center justify-between">
                                <h3 className="text-[17px] font-bold text-slate-800">Heures par semaine</h3>
                                <div className="w-8 h-8 rounded-full border border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50 transition-colors">
                                    <Pencil className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[15px] text-slate-700 font-medium">Plus de 30 heures/semaine</p>
                                <p className="text-sm text-slate-500 leading-relaxed">Pas de préférence pour contrat avec option de location</p>
                            </div>
                        </div>

                        {/* Traduction Section */}
                        <div className="space-y-3 pt-4 border-t border-slate-100">
                            <div className="flex items-center justify-between">
                                <h3 className="text-[17px] font-bold text-slate-800">Traduction</h3>
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50">
                                        <Plus className="w-5 h-5" />
                                    </div>
                                    <div className="w-8 h-8 rounded-full border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50">
                                        <Pencil className="w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                            <div className="text-[15px] text-slate-700 space-y-1">
                                <p><span className="font-medium text-slate-500">Anglais:</span> Conversationnel</p>
                                <p><span className="font-medium text-slate-500">Français:</span> Fluent</p>
                            </div>
                        </div>

                        {/* Vérifications Section */}
                        <div className="space-y-4 pt-4 border-t border-slate-100">
                            <h3 className="text-[17px] font-bold text-slate-800">Vérifications</h3>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-[15px]">
                                    <span className="text-slate-700">ID : Non vérifié</span>
                                    <CheckCircle2 className="w-4 h-4 text-slate-300 fill-current" />
                                    <a href="#" className="text-[#14a800] font-medium hover:underline text-sm">Vérifiez votre identité</a>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-[15px] text-slate-700">Vétéran militaire</span>
                                    <div className="w-8 h-8 rounded-full border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50">
                                        <Plus className="w-5 h-5" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Licences Section */}
                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                            <h3 className="text-[17px] font-bold text-slate-800">Licences</h3>
                            <div className="w-8 h-8 rounded-full border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50">
                                <Plus className="w-5 h-5" />
                            </div>
                        </div>

                        {/* Éducation Section */}
                        <div className="space-y-4 pt-4 border-t border-slate-100">
                            <div className="flex items-center justify-between">
                                <h3 className="text-[17px] font-bold text-slate-800">Éducation</h3>
                                <div className="w-8 h-8 rounded-full border border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50">
                                    <Plus className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <div className="text-[15px] font-bold text-slate-800 mb-1">LABE</div>
                                    <div className="text-sm text-slate-500">Licence en informatique</div>
                                    <div className="text-sm text-slate-500">2023-2026</div>
                                    <div className="flex gap-2 mt-3">
                                        <div className="w-8 h-8 rounded-full border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50">
                                            <Pencil className="w-4 h-4" />
                                        </div>
                                        <div className="w-8 h-8 rounded-full border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50">
                                            <Trash2 className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Comptes liés Section */}
                        <div className="space-y-4 pt-4 border-t border-slate-100">
                            <h3 className="text-[17px] font-bold text-slate-800">Comptes liés</h3>
                            <div className="bg-[#f2f7fe]/50 border border-slate-100 rounded-xl p-4 space-y-3">
                                <button className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-[#14a800] bg-white text-[#14a800] font-bold text-sm hover:bg-green-50 transition-colors">
                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                    GitHub
                                </button>
                                <button className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-[#14a800] bg-white text-[#14a800] font-bold text-sm hover:bg-green-50 transition-colors">
                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M18.986 21.865v-6.404h2.134V24H1.844v-8.539h2.13v6.404h15.012zM6.111 19.731H15.01v-2.135H6.111v2.135zm.958-5.351l8.556 1.83 1.077-2.133-8.556-1.831-.677 2.134zm2.391-6.221l7.305 4.312 1.097-1.86-7.306-4.312-1.096 1.86zm4.005-5.857l5.417 6.554 1.63-1.347-5.418-6.553-1.629 1.346zM21.69 5.093l-1.629-1.346-5.418 6.554 1.629 1.346 5.418-6.554z" /></svg>
                                    StackOverflow
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Main Body (Right) */}
                    <main className="md:col-span-8 p-8 space-y-8">

                        {/* Title & Rate Row */}
                        <div className="flex items-start justify-between border-b pb-8 border-slate-100 dark:border-white/5">
                            <div className="flex-1 space-y-8">
                                <div className="flex items-center gap-4">
                                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Je suis un développeur hors web professionnel</h2>
                                    <EditIcon />
                                </div>

                                <div className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                                    <p className="mb-4">e suis un développeur web et porteur de projets numériques, orienté vers la création de solutions utiles, accessibles et adaptées au contexte africain, en particulier en Guinée.</p>
                                    <p>Je travaille surtout sur la conception de plateformes web modernes : sites e-commerce, plateformes éducatives, applications de services et projets digitaux à impact social. Mon point fort est de transformer une idée simple en un produit structuré, fonctionnel et évolutif, en tenant compte des réalités locales... <span className="text-[#14a800] font-bold cursor-pointer hover:underline">plus</span></p>
                                </div>
                            </div>

                            <div className="flex flex-col items-end shrink-0 pl-10">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="text-xl font-bold text-slate-800">10,00 $/h</div>
                                    <EditIcon />
                                    <div className="w-8 h-8 rounded-full border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-[#f2f7fe]">
                                        <LinkIcon className="w-4 h-4" />
                                    </div>
                                </div>
                                <div className="w-8 h-8 rounded-full border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-[#f2f7fe]">
                                    <Pencil className="w-4 h-4" />
                                </div>
                            </div>
                        </div>

                        {/* Portfolio Section */}
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Portefeuille</h3>
                                <div className="w-8 h-8 rounded-full border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50 transition-colors">
                                    <Plus className="w-5 h-5" />
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="flex items-center gap-6 border-b border-slate-200 dark:border-white/10 mb-8">
                                <button
                                    onClick={() => setPortfolioTab('published')}
                                    className={`pb-3 text-[15px] font-bold transition-colors relative ${portfolioTab === 'published' ? 'text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    Publié
                                    {portfolioTab === 'published' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-800"></div>}
                                </button>
                                <button
                                    onClick={() => setPortfolioTab('drafts')}
                                    className={`pb-3 text-[15px] font-bold transition-colors relative ${portfolioTab === 'drafts' ? 'text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
                                >
                                    Drafts
                                    {portfolioTab === 'drafts' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-800"></div>}
                                </button>
                            </div>

                            {/* Empty State placeholder matching color scheme */}
                            <div className="py-12 flex flex-col items-center text-center">
                                <div className="mb-6">
                                    {/* Briefcase Illustration SVG */}
                                    <svg viewBox="0 0 160 120" width="160" height="120" className="opacity-80">
                                        <rect x="20" y="40" width="120" height="70" rx="4" fill="#8d4925" />
                                        <path d="M40 40 L40 30 Q40 20 50 20 L110 20 Q120 20 120 30 L120 40" fill="none" stroke="#8d4925" strokeWidth="8" />
                                        <rect x="25" y="45" width="110" height="60" rx="4" fill="#a0522d" />
                                        <path d="M75 75 L85 75 L85 85 L75 85 Z" fill="#daa520" />
                                        {/* Sparkles */}
                                        <path d="M60 55 L65 55 M62 52 L62 58" stroke="#00d084" strokeWidth="2" strokeLinecap="round" />
                                        <path d="M95 55 L100 55 M97 52 L97 58" stroke="#00d084" strokeWidth="2" strokeLinecap="round" />
                                        <path d="M77 45 L80 45 M78 42 L78 48" stroke="#00d084" strokeWidth="2" strokeLinecap="round" />
                                    </svg>
                                </div>
                                <p className="text-[15px] text-slate-600 max-w-lg leading-relaxed">
                                    <span className="text-[#14a800] font-bold hover:underline cursor-pointer">Ajoutez un projet.</span> Les talents sont embauchés 9 fois plus souvent s'ils ont publié un portfolio.
                                </p>
                            </div>
                        </div>

                        {/* Employment History Section */}
                        <div className="pt-8 border-t border-slate-100 dark:border-white/5">
                            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Historique professionnel</h3>
                            <p className="text-[15px] text-slate-500">Aucun objet</p>
                        </div>

                        {/* Compétences Section */}
                        <div className="pt-8 border-t border-slate-100 dark:border-white/5">
                            <div className="flex items-center gap-4 mb-6">
                                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Compétences</h3>
                                <div className="w-8 h-8 rounded-full border border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50">
                                    <Pencil className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[15px] rounded-full">
                                    Développement Web
                                </span>
                            </div>
                        </div>

                        {/* Project Catalog Section */}
                        <div className="pt-8 border-t border-slate-100 dark:border-white/5 space-y-4">
                            <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Votre catalogue de projets</h3>
                            <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed max-w-4xl">
                                Les projets sont une nouvelle façon de gagner de l'argent sur Upwork qui vous aide à faire davantage de travail que vous aimez. Créez des offres de projets qui mettent en avant vos points forts et attirent davantage de clients.
                            </p>
                        </div>

                        {/* Témoignages Section */}
                        <div className="pt-8 border-t border-slate-100 dark:border-white/5 space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Témoignages</h3>
                                    <p className="text-[15px] text-slate-500">Recommandations d'anciens clients</p>
                                </div>
                                <div className="w-8 h-8 rounded-full border border border-[#14a800] flex items-center justify-center text-[#14a800] cursor-pointer hover:bg-green-50 transition-colors">
                                    <Plus className="w-5 h-5" />
                                </div>
                            </div>

                            <div className="py-12 flex flex-col items-center text-center">
                                <div className="mb-6">
                                    {/* Illustration: Magnifying glass over documents */}
                                    <svg viewBox="0 0 160 120" width="160" height="120">
                                        <rect x="50" y="20" width="60" height="80" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
                                        <circle cx="80" cy="45" r="8" fill="#ecfdf5" />
                                        <circle cx="80" cy="45" r="4" fill="#10b981" />
                                        <rect x="65" y="65" width="30" height="2" rx="1" fill="#e2e8f0" />
                                        <rect x="65" y="75" width="30" height="2" rx="1" fill="#e2e8f0" />

                                        <rect x="30" y="50" width="40" height="25" rx="2" fill="white" stroke="#e2e8f0" strokeWidth="1" />
                                        <text x="35" y="67" className="text-[10px]" fill="#cbd5e1">&lt;/&gt;</text>

                                        <circle cx="100" cy="80" r="18" fill="white" stroke="#14a800" strokeWidth="2" />
                                        <rect x="90" y="75" width="20" height="2" rx="1" fill="#e2e8f0" />
                                        <rect x="90" y="80" width="20" height="2" rx="1" fill="#e2e8f0" />
                                        <rect x="90" y="85" width="15" height="2" rx="1" fill="#e2e8f0" />

                                        <path d="M115 95 L140 120" stroke="#8d4925" strokeWidth="6" strokeLinecap="round" />
                                    </svg>
                                </div>
                                <p className="text-[15px] text-slate-800 font-medium mb-4">
                                    Mettez vos compétences en valeur avec des témoignages clients non-Upwork
                                </p>
                                <button className="text-[#14a800] font-bold text-[15px] hover:underline">
                                    Demandez un témoignage
                                </button>
                            </div>
                        </div>

                    </main>
                </div>
            </div>
        </div>
    );
};

export default Profile;
