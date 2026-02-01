import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Zap,
    Shield,
    Heart,
    Info,
    ArrowLeft,
    CheckCircle
} from 'lucide-react';
import api from '../utils/api';

const OFFERS_DATA = {
    "Dépannage Rapide": {
        icon: Zap,
        image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=1200",
        services: [
            { id: 1, name: "Plomberie d'urgence", basePrice: 150000, unit: "intervention", desc: "Réparation de fuites et débouchage rapide.", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400" },
            { id: 2, name: "Réparation Électrique", basePrice: 100000, unit: "heure", desc: "Diagnostic et dépannage de circuits électriques.", image: "https://images.unsplash.com/photo-1558402529-d2638a7023e9?auto=format&fit=crop&q=80&w=400" },
            { id: 3, name: "Serrurerie", basePrice: 125000, unit: "intervention", desc: "Ouverture de porte et remplacement de serrures.", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400" },
            { id: 10, name: "Maintenance Climatisation", basePrice: 75000, unit: "unité", desc: "Nettoyage filtre et vérification gaz.", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400" },
            { id: 11, name: "Vitrerie Express", basePrice: 200000, unit: "m²", desc: "Remplacement de vitres cassées ou fissurées.", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400" },
            { id: 12, name: "Menuiserie (Réparation)", basePrice: 150000, unit: "intervention", desc: "Réparation de meubles et portes bloquées.", image: "https://images.unsplash.com/photo-1581141849291-1125c7b692b5?auto=format&fit=crop&q=80&w=400" }
        ]
    },
    "Services Ménagers": {
        icon: Shield,
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=1200",
        services: [
            { id: 4, name: "Nettoyage Standard", basePrice: 50000, unit: "heure", desc: "Dépoussiérage et nettoyage complet des sols.", image: "/cleaning_service.png" },
            { id: 5, name: "Lessive & Repassage", basePrice: 75000, unit: "sac", desc: "Lavage professionnel et repassage soigné.", image: "/laundry_service.png" },
            { id: 6, name: "Cuisine à domicile", basePrice: 120000, unit: "repas", desc: "Préparation de plats locaux et internationaux.", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400" },
            { id: 13, name: "Nettoyage Canapé", basePrice: 60000, unit: "place", desc: "Détachage et nettoyage en profondeur de tissus.", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400" },
            { id: 14, name: "Désinfection & Fumigation", basePrice: 300000, unit: "intervention", desc: "Traitement contre nuisibles et virus.", image: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&q=80&w=400" },
            { id: 15, name: "Jardinage & Entretien", basePrice: 50000, unit: "heure", desc: "Tonte pelouse et entretien plantes.", image: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&q=80&w=400" }
        ]
    },
    "Aide à la personne": {
        icon: Heart,
        image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=1200",
        services: [
            { id: 7, name: "Garde d'enfants", basePrice: 40000, unit: "heure", desc: "Garde à domicile par des nounous qualifiées.", image: "https://images.unsplash.com/photo-1502086223501-7ea2443054f3?auto=format&fit=crop&q=80&w=400" },
            { id: 8, name: "Assistance Seniors", basePrice: 45000, unit: "heure", desc: "Accompagnement quotidien pour personnes âgées.", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=400" },
            { id: 9, name: "Cours de Soutien", basePrice: 60000, unit: "heure", desc: "Aide scolaire pour tous les niveaux.", image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=400" },
            { id: 16, name: "Cours de Cuisine", basePrice: 80000, unit: "séance", desc: "Apprenez à cuisiner chez vous avec un chef.", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400" },
            { id: 17, name: "Coiffure à Domicile", basePrice: 50000, unit: "service", desc: "Coupes et tresses pour hommes et femmes.", image: "https://images.unsplash.com/photo-1560066984-12186d3cab49?auto=format&fit=crop&q=80&w=400" },
            { id: 18, name: "Massage Thérapeutique", basePrice: 150000, unit: "heure", desc: "Relaxation et bien-être à domicile.", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=400" }
        ]
    }
};

const Offers = () => {
    const [searchParams] = useSearchParams();
    const categoryName = searchParams.get('category') || "Dépannage Rapide";
    const [selectedService, setSelectedService] = useState(null);
    const [apiServices, setApiServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                // Try to fetch from API, but don't block render if it fails
                const { data } = await api.get('/services');
                if (Array.isArray(data)) {
                    setApiServices(data);
                }
            } catch (error) {
                console.error("Error fetching services:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchServices();
    }, []);

    // 1. Get configuration for current category
    const categoryConfig = OFFERS_DATA[categoryName];

    if (!categoryConfig) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Catégorie non trouvée</h2>
                    <Link to="/" className="text-primary-600 hover:underline">Retour à l'accueil</Link>
                </div>
            </div>
        );
    }

    const Icon = categoryConfig.icon;

    // 2. Filter API services for this category
    const dbServices = apiServices
        .filter(s => s.category === categoryName)
        .map(s => ({
            id: s._id,
            name: s.title || "Service sans nom",
            basePrice: s.price || 0,
            unit: s.unit || 'h',
            desc: s.description || "Pas de description",
            image: (s.images && s.images[0]) || categoryConfig.image
        }));

    // 3. Merge: Show both static (templates) and dynamic (real) services
    const displayServices = [...categoryConfig.services, ...dbServices];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-noir-leger pb-20">
            {/* Hero Section */}
            <div className="relative h-[40vh] min-h-[300px] flex items-end bg-slate-200 dark:bg-slate-800">
                <img
                    src={categoryConfig.image}
                    alt={categoryName}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1454165833767-027ffcb70310?auto=format&fit=crop&q=80&w=1200";
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="container mx-auto px-4 relative z-10 pb-12">
                    <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 text-sm font-medium transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Retour à l'accueil
                    </Link>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
                            <Icon className="w-6 h-6" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-white">{categoryName}</h1>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-10 relative z-20">
                <div className="mb-6">
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
                        Nos services disponibles
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 font-medium">
                        Sélectionnez un service pour calculer votre devis personnalisé
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayServices.map((service) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -8 }}
                            onClick={() => setSelectedService(service)}
                            className={`group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-2 cursor-pointer flex flex-col h-full ${selectedService?.id === service.id
                                ? 'border-primary-500 ring-4 ring-primary-500/20'
                                : 'border-slate-200 dark:border-white/10 hover:border-primary-500/50'
                                }`}
                        >
                            <div className="relative h-48 overflow-hidden shrink-0">
                                <img
                                    src={service.image}
                                    alt={service.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    onError={(e) => {
                                        e.target.src = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400";
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                {selectedService?.id === service.id && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute top-4 right-4 w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white shadow-lg"
                                    >
                                        <CheckCircle className="w-6 h-6" />
                                    </motion.div>
                                )}
                            </div>

                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary-500/10 dark:bg-primary-500/20 flex items-center justify-center text-primary-600 dark:text-primary-400">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div className="text-right">
                                        {service.basePrice !== undefined && (
                                            <div className="text-2xl font-black text-primary-600 dark:text-primary-400">
                                                {service.basePrice.toLocaleString()} GNF
                                            </div>
                                        )}
                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                            /{service.unit}
                                        </div>
                                    </div>
                                </div>

                                <h4 className="font-black text-xl text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                    {service.name}
                                </h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-1">
                                    {service.desc}
                                </p>

                                <Link to={`/service/${service.id}`} className="block">
                                    <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all font-bold bg-white dark:bg-white/5 border-2 border-primary-100 dark:border-white/10 hover:border-primary-600 dark:hover:border-primary-500 text-primary-600 dark:text-primary-400 hover:bg-primary-600 hover:border-primary-600 hover:text-white">
                                        <Info className="w-5 h-5" />
                                        Voir les détails
                                    </button>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Offers;
