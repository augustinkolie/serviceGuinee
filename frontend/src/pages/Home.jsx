import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { Search, MapPin, ArrowRight, Shield, Zap, Heart, Users, Book, Briefcase, BookOpen, Wrench, Sparkles, CheckCircle, Lightbulb, Trophy, Smile } from 'lucide-react';
import trioProfessionals from '../assets/images/trio_professionals.png';
import officeTeamSuits from '../assets/images/office_team_suits.png';
import teamImg from '../assets/images/carousel-team.png';
import digitalImg from '../assets/images/carousel-digital.png';
import artisanImg from '../assets/images/carousel-artisan-2.png';
import cleaningLaundryImg from '../assets/images/carousel-cleaning-laundry.png';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Carousel from '../components/ui/Carousel';
import AIChatBot from '../components/ui/AIChatBot';

// Slide Configuration
const cleaningImg = "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=1200";
const workerImg = "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=1200";

const HERO_SLIDES = [
    {
        image: cleaningLaundryImg,
        title: <>La propreté éclatante, <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-secondary-300">sans effort.</span></>,
        description: "Ménage professionnel et soin du linge : une maison impeccable grâce à nos expertes qualifiées."
    },
    {
        image: digitalImg,
        title: <>L'expertise numérique <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300">à portée de main.</span></>,
        description: "Développement web, design, assistance IT... Trouvez les talents digitaux pour propulser vos projets."
    },
    {
        image: artisanImg,
        title: <>L'artisanat qualifié <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-red-300">en toute confiance.</span></>,
        description: "Plombiers, électriciens, menuisiers... Des experts vérifiés pour tous vos travaux de rénovation et réparation."
    },
    {
        image: teamImg,
        title: <>Une communauté <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">à votre service.</span></>,
        description: "Rejoignez le réseau qui connecte les compétences locales aux besoins quotidiens des Guinéens."
    },
    {
        image: workerImg,
        title: <>L'excellence technique <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-300">pour votre habitat.</span></>,
        description: "Maintenance, installation, dépannage... Des solutions techniques fiables et rapides."
    }
];

const AnimatedCounter = ({ value, label, icon: Icon, color, suffix = "+" }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.floor(latest));
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            const controls = animate(count, value, {
                duration: 2,
                ease: "easeOut",
                type: "spring",
                bounce: 0,
            });
            return controls.stop;
        }
    }, [isInView, value, count]);

    useEffect(() => {
        return rounded.on("change", (latest) => setDisplayValue(latest));
    }, [rounded]);

    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
            }}
            ref={ref}
            className="flex flex-col items-center text-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-[0_4px_25px_rgb(0,0,0,0.03)] dark:shadow-none border border-slate-100 dark:border-white/5 hover:-translate-y-1 transition-all duration-300"
        >
            <div className={`w-14 h-14 rounded-xl ${color} flex items-center justify-center mb-3 shadow-sm`}>
                <Icon className="w-7 h-7 text-primary-500" />
            </div>
            <div className="text-3xl font-black text-heading-dark dark:text-white mb-1 tracking-tight">
                {displayValue}{suffix}
            </div>
            <div className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-tight">
                {label}
            </div>
        </motion.div>
    );
};

const Home = () => {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    return (
        <div className="pb-20">
            {/* Hero Section - Shifted up to be behind the transparent Navbar */}
            <section className="relative pt-36 pb-32 overflow-hidden min-h-[85vh] flex items-center -mt-20">
                {/* Visual Carousel Background */}
                <Carousel
                    images={HERO_SLIDES.map(s => s.image)}
                    onSlideChange={setCurrentSlideIndex}
                />
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
                            👋 Le premier réseau de services en Guinée
                        </span>

                        <div className="min-h-[200px] mb-8">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentSlideIndex}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-white drop-shadow-md">
                                        {HERO_SLIDES[currentSlideIndex].title}
                                    </h1>
                                    <p className="text-2xl text-white/90 max-w-3xl mx-auto drop-shadow-md font-normal leading-relaxed">
                                        {HERO_SLIDES[currentSlideIndex].description}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Top Services Icons */}
                        <div className="flex flex-wrap justify-center gap-8 mb-10">
                            {[
                                { name: "Ménage", icon: Sparkles },
                                { name: "Électricité", icon: Zap },
                                { name: "Plomberie", icon: Wrench },
                                { name: "Cours", icon: Book },
                                { name: "Nounou", icon: Heart },
                                { name: "Informatique", icon: Briefcase },
                            ].map((service, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                    className="flex flex-col items-center gap-2 group cursor-pointer"
                                >
                                    <div className="p-3 rounded-full bg-black/5 backdrop-blur-md border border-white/10 group-hover:bg-black/10 transition-all duration-300 group-hover:scale-110">
                                        <service.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <span className="text-white font-semibold text-sm drop-shadow-md">{service.name}</span>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button
                                variant="outline"
                                size="lg"
                                className="w-full sm:w-auto text-lg font-semibold px-8 text-white border-white hover:bg-white/10 rounded-xl"
                            >
                                Trouver un service
                                <Search className="ml-2 w-5 h-5" />
                            </Button>
                            <Link to="/register">
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="w-full sm:w-auto text-lg font-semibold px-8 text-white border-white hover:bg-white/10 rounded-xl"
                                >
                                    Devenir prestataire
                                </Button>
                            </Link>
                        </div>
                    </motion.div>


                </div>
            </section>


            {/* Stats Section - Animated */}
            <section className="py-12 mt-6 relative z-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={{
                            visible: {
                                transition: {
                                    staggerChildren: 0.1
                                }
                            }
                        }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-6"
                    >
                        <AnimatedCounter
                            value={388}
                            label="Utilisateurs Actifs"
                            icon={Users}
                            color="bg-black/5 shadow-black/10"
                        />
                        <AnimatedCounter
                            value={9}
                            label="Services Disponibles"
                            icon={Briefcase}
                            color="bg-black/5 shadow-black/10"
                        />
                        <AnimatedCounter
                            value={7}
                            label="Satisfaction Client"
                            icon={Smile}
                            color="bg-black/5 shadow-black/10"
                            suffix="%"
                        />
                        <AnimatedCounter
                            value={188}
                            label="Missions Réalisées"
                            icon={Trophy}
                            color="bg-black/5 shadow-black/10"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-slate-50 dark:bg-white/[0.02]">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4 text-heading-dark dark:text-white">Des services pour chaque besoin</h2>
                        <p className="text-text-main dark:text-slate-400">Découvrez les catégories les plus populaires</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                title: "Dépannage Rapide",
                                desc: "Plomberie, électricité, réparations diverses d'urgence.",
                                image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
                                icon: Wrench,
                                badge: "50+ experts",
                                color: "text-primary-600 bg-primary-100 dark:bg-primary-900/30 dark:text-primary-400",
                                badgeColor: "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400"
                            },
                            {
                                title: "Services Ménagers",
                                desc: "Nettoyage, lessive, cuisine et entretien de la maison.",
                                image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=800",
                                icon: Sparkles,
                                badge: "35+ disponibles",
                                color: "text-primary-600 bg-primary-100 dark:bg-primary-900/30 dark:text-primary-400",
                                badgeColor: "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400"
                            },
                            {
                                title: "Aide à la personne",
                                desc: "Garde d'enfants, assistance seniors et cours de soutien.",
                                image: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=800",
                                icon: Heart,
                                badge: "20+ disponibles",
                                color: "text-rose-600 bg-rose-100 dark:bg-rose-900/30 dark:text-rose-400",
                                badgeColor: "bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400"
                            }
                        ].map((service, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-white/10 flex flex-col h-full text-heading-dark"
                            >
                                {/* Image */}
                                <div className="relative h-48 overflow-hidden shrink-0">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                </div>

                                {/* Content */}
                                <div className="p-6 flex flex-col flex-1">
                                    {/* Icon & Badge Row */}
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${service.color}`}>
                                            <service.icon className="w-5 h-5" />
                                        </div>
                                        <div className={`px-3 py-1 rounded-full text-xs font-bold ${service.badgeColor}`}>
                                            {service.badge}
                                        </div>
                                    </div>

                                    <h4 className="font-black text-xl text-heading-dark dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                        {service.title}
                                    </h4>
                                    <p className="text-sm text-text-main dark:text-slate-400 leading-relaxed mb-6 flex-1">
                                        {service.desc}
                                    </p>

                                    {/* CTA Button */}
                                    <Link
                                        to={`/offers?category=${encodeURIComponent(service.title)}`}
                                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white dark:bg-white/5 border-2 border-primary-100 dark:border-white/10 hover:border-secondary-500 dark:hover:border-secondary-400 text-primary-600 dark:text-primary-400 font-bold rounded-xl transition-all group-hover:bg-secondary-500 group-hover:border-secondary-500 group-hover:text-white"
                                    >
                                        Explorez les offres
                                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            {/* How It Works Section */}
            <section className="bg-white dark:bg-slate-900 overflow-hidden border-b border-slate-100 dark:border-white/5">
                <div className="flex flex-col lg:flex-row min-h-[600px]">
                    {/* Content Left */}
                    <div className="lg:w-1/2 p-8 lg:p-20 flex flex-col justify-center bg-slate-50 dark:bg-white/[0.02]">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-start justify-between mb-8">
                                <div>
                                    <h2 className="text-4xl lg:text-5xl font-bold text-heading-dark dark:text-white leading-tight mb-2">
                                        UNE PLATEFORME <br />
                                        INTELLIGENTE
                                    </h2>
                                    <h3 className="text-4xl lg:text-5xl font-black text-secondary-500 font-handwriting italic">
                                        Pour l'Excellence
                                    </h3>
                                </div>
                                <Lightbulb className="w-12 h-12 text-cyan-600 hidden sm:block" />
                            </div>

                            <div className="mb-8 flex items-center gap-3">
                                <span className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Une initiative de</span>
                                <div className="font-black text-slate-900 dark:text-white text-lg">SERVEGUINEE</div>
                            </div>

                            <div className="space-y-6 text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-10 text-lg">
                                <p>
                                    <strong className="text-slate-900 dark:text-white">ServeGuinée</strong> s'engage à transformer l'accès aux services en Guinée en connectant l'excellence locale aux meilleures opportunités de missions.
                                </p>
                                <p>
                                    Notre plateforme représente notre vision d'un avenir où chaque talent guinéen peut accéder aux ressources et opportunités nécessaires pour exceller et développer son activité.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <Link to="/register">
                                    <Button
                                        size="lg"
                                        className="bg-secondary-500 hover:bg-secondary-600 text-white font-bold px-8 text-lg border-0 rounded-full"
                                    >
                                        S'inscrire maintenant
                                    </Button>
                                </Link>
                                <Link to="/faq">
                                    <Button
                                        variant="outline"
                                        size="lg"
                                        className="text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 font-bold px-8 text-lg hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
                                    >
                                        Questions fréquentes
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    {/* Image Right */}
                    <div className="lg:w-1/2 relative bg-slate-200 dark:bg-slate-800 min-h-[400px] lg:min-h-full">
                        <img
                            src={trioProfessionals}
                            alt="Équipe de professionnels : Électricien, Agent d'entretien, Enseignant"
                            className="absolute inset-0 w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-slate-50/10 dark:to-slate-900/10" />
                    </div>
                </div>

                {/* Features Grid (Overlapping or below) */}
                <div className="container mx-auto px-4 py-20 border-t border-slate-100 dark:border-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                        {[
                            {
                                title: "Sélection d'Excellence",
                                icon: CheckCircle,
                                desc: "Processus rigoureux de sélection pour identifier et accompagner les meilleurs talents.",
                                points: ["Critères stricts", "Évaluation par IA", "Experts vérifiés"],
                                color: "bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400"
                            },
                            {
                                title: "Opportunités Premium",
                                icon: Briefcase,
                                desc: "Accès exclusif aux meilleures offres de missions, stages et collaborations.",
                                points: ["Missions régulières", "Dirigeants d'entreprises", "Revenus garantis"],
                                color: "bg-cyan-100 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400"
                            },
                            {
                                title: "IA Personnalisée",
                                icon: Lightbulb,
                                desc: "Assistant intelligent pour l'orientation, les conseils et les recommandations.",
                                points: ["Analyse de profil", "Conseils sur mesure", "Assistance 24h/24 et 7j/7"],
                                color: "bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                            }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="text-center px-4"
                            >
                                <div className={`w-20 h-20 mx-auto rounded-3xl ${item.color} flex items-center justify-center mb-6 shadow-lg transform rotate-3 hover:rotate-6 transition-transform`}>
                                    <item.icon className="w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-bold text-heading-dark dark:text-white mb-4">{item.title}</h3>
                                <p className="text-text-main dark:text-slate-400 font-medium leading-relaxed mb-6">
                                    {item.desc}
                                </p>
                                <ul className="space-y-2 inline-block text-left">
                                    {item.points.map((point, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-500">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Us Section */}
            <section className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        {/* Image Column */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="lg:w-1/2 relative"
                        >
                            <div className="relative rounded-[40px] overflow-hidden shadow-2xl border-8 border-slate-50 dark:border-white/5">
                                <img
                                    src={officeTeamSuits}
                                    alt="Notre équipe"
                                    className="w-full h-[500px] object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />
                            </div>

                            {/* Floating Stats Card */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4, duration: 0.6 }}
                                className="absolute -bottom-6 -right-6 md:right-10 bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-100 dark:border-white/10 z-20"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 bg-primary-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-500/30">
                                        <Users className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <p className="text-3xl font-black text-heading-dark dark:text-white">1,500+</p>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Experts vérifiés</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Decorative Elements */}
                            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl" />
                        </motion.div>

                        {/* Content Column */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="lg:w-1/2 space-y-8"
                        >
                            <div>
                                <span className="inline-block py-1.5 px-4 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-500 text-xs font-black uppercase tracking-[0.2em] mb-6">
                                    À propos de nous
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold text-heading-dark dark:text-white leading-tight mb-6">
                                    Plus qu'une plateforme, une <span className="text-primary-600">communauté</span> de confiance.
                                </h2>
                                <p className="text-lg text-text-main dark:text-slate-400 leading-relaxed font-medium">
                                    Fondée avec la mission de moderniser l'accès aux services en Guinée, notre plateforme connecte les meilleurs talents locaux avec ceux qui en ont le plus besoin.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <div className="w-2 h-2 bg-primary-500 rounded-full" />
                                        Notre Vision
                                    </h4>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                                        Devenir le réflexe numéro un pour tout besoin de service, tout en créant des opportunités économiques durables.
                                    </p>
                                </div>
                                <div className="space-y-3">
                                    <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                        <div className="w-2 h-2 bg-primary-500 rounded-full" />
                                        Nos Valeurs
                                    </h4>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                                        La transparence, la sécurité et l'excellence du service sont au cœur de chaque mise en relation.
                                    </p>
                                </div>
                            </div>

                            <div className="pt-6">
                                <Link to="/about">
                                    <Button variant="outline" className="px-8 py-3.5 border-2 border-primary-500 text-primary-600 dark:text-primary-400 hover:bg-primary-500 hover:text-white shadow-lg shadow-primary-500/10 group rounded-xl">
                                        Découvrez notre histoire
                                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>




            {/* AI Assistant Chatbot */}
            <AIChatBot />
        </div >
    );
};

export default Home;
