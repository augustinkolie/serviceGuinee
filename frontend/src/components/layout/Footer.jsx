import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ExternalLink, ShieldCheck, ArrowRight } from 'lucide-react';
import logo from '../../assets/images/logo2.png';

const Footer = () => {
    return (
        <footer className="bg-[#0f172a] text-slate-300 pt-24 pb-12 border-t border-slate-800/50 relative overflow-hidden font-sans">
            {/* Background decorative elements - Subtle and refined */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-900/10 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none opacity-60" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-900/10 rounded-full blur-[100px] -ml-40 -mb-40 pointer-events-none opacity-40" />

            <div className="container mx-auto px-6 relative z-10 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 mb-20">
                    {/* Brand Section */}
                    <div className="lg:col-span-4 space-y-8">
                        <Link to="/" className="inline-block group">
                            <img
                                src={logo}
                                alt="ServeGuinée Logo"
                                className="h-10 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                            />
                        </Link>
                        <p className="text-slate-400 text-[15px] leading-7 max-w-sm font-light">
                            La référence guinéenne pour vos services à domicile.
                            Nous connectons compétence et besoin avec une exigence de qualité absolue.
                        </p>

                        {/* Social Networks - Minimalist */}
                        <div className="flex gap-4">
                            {[
                                { icon: Facebook, label: 'Facebook' },
                                { icon: Twitter, label: 'Twitter' },
                                { icon: Instagram, label: 'Instagram' },
                                { icon: Linkedin, label: 'LinkedIn' }
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center text-slate-400 hover:bg-white hover:text-slate-900 transition-all duration-300 transform hover:-translate-y-1"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div className="lg:col-span-2 lg:col-start-6 flex flex-col pt-2">
                        <h4 className="text-base font-semibold text-white mb-8 tracking-wide">
                            Navigation
                        </h4>
                        <ul className="space-y-4">
                            {[
                                { name: "À propos de nous", path: "/about" },
                                { name: "Comment ça marche", path: "/how-it-works" },
                                { name: "Devenir Prestataire", path: "/register" },
                                { name: "Nos Tarifs", path: "/pricing" },
                                { name: "Blog & Actualités", path: "/blog" }
                            ].map((link, i) => (
                                <li key={i}>
                                    <Link to={link.path} className="text-slate-400 hover:text-white text-[15px] transition-colors inline-flex items-center gap-2 group decoration-current">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="lg:col-span-2 flex flex-col pt-2">
                        <h4 className="text-base font-semibold text-white mb-8 tracking-wide">
                            Populaires
                        </h4>
                        <ul className="space-y-4">
                            {[
                                { name: "Plomberie & Dépannage", path: "/search?category=Dépannage" },
                                { name: "Ménage Résidentiel", path: "/search?category=Ménage" },
                                { name: "Assistance Personnelle", path: "/search?category=Aide" },
                                { name: "Travaux & Rénovation", path: "/search?category=Bricolage" },
                                { name: "Jardin & Extérieur", path: "/search?category=Jardinage" }
                            ].map((service, i) => (
                                <li key={i}>
                                    <Link to={service.path} className="text-slate-400 hover:text-white text-[15px] transition-colors inline-block">
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info - Refined */}
                    <div className="lg:col-span-3 lg:col-start-10 flex flex-col pt-2">
                        <h4 className="text-base font-semibold text-white mb-8 tracking-wide">
                            Nous contacter
                        </h4>
                        <div className="space-y-6">
                            <div className="flex flex-col gap-1">
                                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Service Client</span>
                                <a href="tel:+224620000000" className="text-lg font-medium text-slate-200 hover:text-white transition-colors">
                                    +224 620 00 00 00
                                </a>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Email</span>
                                <a href="mailto:contact@serveguinee.com" className="text-[15px] text-slate-400 hover:text-white transition-colors">
                                    contact@serveguinee.com
                                </a>
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Siège Social</span>
                                <p className="text-[15px] text-slate-400 leading-relaxed">
                                    Kaloum, Conakry, République de Guinée
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar: Legal Mentions */}
                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
                    <p className="text-slate-500 text-center md:text-left">
                        © 2025 ServeGuinée. Tous droits réservés.
                    </p>

                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
                        {[
                            { name: "Mentions légales", path: "/mentions-legales" },
                            { name: "Confidentialité", path: "/politique-confidentialite" },
                            { name: "Conditions", path: "/cgv" },
                            { name: "Cookies", path: "/cookies" }
                        ].map((item, i) => (
                            <Link key={i} to={item.path} className="text-slate-500 hover:text-slate-300 transition-colors">
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
