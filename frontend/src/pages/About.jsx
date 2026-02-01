import React from 'react';
import { motion } from 'framer-motion';
import {
    Clock,
    Award,
    Users,
    Shield,
    Target,
    Zap,
    ArrowRight,
    CheckCircle
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import MainLayout from '../layouts/MainLayout';
import aboutHero from '../assets/images/about-hero.png';

const About = () => {
    const timeline = [
        {
            year: "2023",
            title: "La Genèse",
            description: "Une observation simple : la difficulté pour les Guinéens de trouver des prestataires de confiance rapidement. L'idée de ServeGuinée est née.",
            icon: Zap
        },
        {
            year: "2024",
            title: "Le Lancement",
            description: "Développement de la plateforme et sélection rigoureuse des premiers partenaires. Lancement officiel à Conakry.",
            icon: Target
        },
        {
            year: "2025",
            title: "L'Expansion",
            description: "Une communauté grandissante de plus de 500 prestataires vérifiés et des milliers de services rendus avec excellence.",
            icon: Users
        }
    ];

    const values = [
        {
            icon: Shield,
            title: "Confiance Absolue",
            desc: "Chaque prestataire est vérifié manuellement. Nous ne tolérons aucun compromis sur la sécurité."
        },
        {
            icon: Award,
            title: "Excellence",
            desc: "Nous visons l'impeccable. Seuls les meilleurs artisans et professionnels rejoignent notre réseau."
        },
        {
            icon: Clock,
            title: "Rapidité",
            desc: "Votre temps est précieux. Notre technologie vous connecte au prestataire le plus proche en quelques minutes."
        }
    ];

    return (
        <MainLayout>
            <div className="min-h-screen bg-slate-50 dark:bg-noir-leger pb-20">
                {/* Hero Section */}
                <div className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0">
                        <img
                            src={aboutHero}
                            alt="Notre équipe"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 to-slate-900/20" />
                    </div>

                    <div className="container mx-auto px-4 relative z-10 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-600/20 border border-primary-500 text-primary-400 font-bold mb-6 backdrop-blur-sm">
                                Notre Vision
                            </span>
                            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                                L'Excellence au service <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">
                                    de la Guinée
                                </span>
                            </h1>
                            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                                Nous redéfinissons les standards du service à domicile en connectant l'expertise locale avec une technologie de pointe.
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* Mission Section */}
                <div className="container mx-auto px-4 py-24">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl font-bold text-heading-dark dark:text-white mb-6">
                                Plus qu'une plateforme, <br />
                                <span className="text-primary-600">une révolution.</span>
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                                À ServeGuinée, nous croyons que la qualité de service ne doit pas être un luxe, mais un standard. Notre mission est simple : simplifier votre quotidien en vous donnant accès aux talents les plus qualifiés de votre région.
                            </p>
                            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                                Nous bâtissons un écosystème de confiance où chaque intervention est une promesse de satisfaction, et où chaque artisan trouve la reconnaissance qu'il mérite.
                            </p>

                            <ul className="space-y-4">
                                {['Support client 24/7', 'Assurance satisfaction', 'Prix transparents'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-slate-900 dark:text-white font-bold">
                                        <CheckCircle className="w-6 h-6 text-primary-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-3xl opacity-20 blur-2xl animate-pulse" />
                            <img
                                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=1200"
                                alt="Notre mission"
                                className="relative rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800"
                            />
                        </div>
                    </div>
                </div>

                {/* Values Section */}
                <div className="bg-slate-900 py-24 text-white">
                    <div className="container mx-auto px-4">
                        <div className="text-center max-w-3xl mx-auto mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">Nos Valeurs Fondamentales</h2>
                            <p className="text-slate-400 text-lg">
                                Des principes inébranlables qui guident chacune de nos actions et décisions pour vous offrir le meilleur.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {values.map((val, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.2 }}
                                    className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors"
                                >
                                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mb-6">
                                        <val.icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4">{val.title}</h3>
                                    <p className="text-slate-400 leading-relaxed">
                                        {val.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Timeline Section */}
                <div className="container mx-auto px-4 py-24">
                    <h2 className="text-4xl font-bold text-center text-heading-dark dark:text-white mb-16">Notre Parcours</h2>

                    <div className="max-w-4xl mx-auto space-y-8">
                        {timeline.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-8 group"
                            >
                                <div className="hidden md:block w-24 text-right font-black text-3xl text-slate-200 dark:text-slate-700 group-hover:text-primary-500 transition-colors">
                                    {item.year}
                                </div>
                                <div className="relative shrink-0">
                                    <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full border-4 border-slate-100 dark:border-slate-700 flex items-center justify-center z-10 relative group-hover:border-primary-500 transition-colors">
                                        <item.icon className="w-6 h-6 text-slate-400 group-hover:text-primary-600 transition-colors" />
                                    </div>
                                    {idx !== timeline.length - 1 && (
                                        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-0.5 h-24 bg-slate-200 dark:bg-slate-800" />
                                    )}
                                </div>
                                <Card className="flex-1 p-6 md:p-8 hover:shadow-xl transition-shadow border-l-4 border-l-transparent hover:border-l-primary-500">
                                    <div className="md:hidden text-2xl font-black text-primary-500 mb-2">{item.year}</div>
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="container mx-auto px-4 mb-20">
                    <div className="bg-gradient-to-r from-primary-900 to-slate-900 rounded-3xl p-12 md:p-24 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500 rounded-full blur-[100px] opacity-20" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-500 rounded-full blur-[100px] opacity-20" />

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Prêt à vivre l'expérience ?</h2>
                            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                                Rejoignez dès aujourd'hui la plateforme qui change la vie des Guinéens.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button size="lg" className="h-14 px-8 text-lg bg-secondary-500 hover:bg-secondary-600 text-white">
                                    Trouver un prestataire
                                </Button>
                                <Button variant="outline" size="lg" className="h-14 px-8 text-lg border-white text-white hover:bg-white hover:text-slate-900">
                                    Devenir partenaire
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default About;
