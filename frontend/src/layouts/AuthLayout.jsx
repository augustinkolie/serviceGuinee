import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import authBg from '../assets/images/auth-bg.png';
import logo from '../assets/images/logo2.png';

const AuthLayout = ({ children, title, subtitle, logoText = "ServeGuinée", leftHeading, leftDescription }) => {
    return (
        <div className="min-h-screen flex w-full bg-white dark:bg-noir-leger transition-colors duration-300">
            {/* Left Side - Visuals */}
            <div className="hidden lg:flex lg:w-3/5 relative overflow-hidden bg-primary-600">
                {/* Background Image with Parallax-like feel */}
                <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0 z-0"
                    style={{
                        backgroundImage: `url(${authBg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                />
                <div className="absolute inset-0 bg-primary-600/40 mix-blend-multiply z-[1]" />
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.2,
                                delayChildren: 0.3
                            }
                        }
                    }}
                    className="relative z-10 w-full h-full flex flex-col items-center justify-center p-12 text-white text-center"
                >
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: -20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        className="flex flex-col items-center gap-6 mb-2"
                    >
                        <div className="h-48 flex items-center justify-center p-4">
                            <img src={logo} alt="Logo" className="h-full w-auto object-contain" />
                        </div>

                    </motion.div>

                    <motion.h2
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        className="text-5xl font-bold mb-6 leading-tight max-w-xl"
                    >
                        {leftHeading || "Trouvez le bon expert, au bon moment."}
                    </motion.h2>

                    <motion.p
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        className="text-xl text-primary-100 font-medium leading-relaxed max-w-md"
                    >
                        {leftDescription || "Connectez-vous à l'avenir des services locaux en Guinée, intelligemment et durablement."}
                    </motion.p>

                    {/* Stats Section at bottom */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0 },
                            visible: { opacity: 1 }
                        }}
                        className="absolute bottom-12 left-0 w-full px-12"
                    >
                        <motion.div
                            variants={{
                                visible: {
                                    transition: {
                                        staggerChildren: 0.1,
                                        delayChildren: 0.8
                                    }
                                }
                            }}
                            className="grid grid-cols-3 gap-8 pt-12 border-t border-white/10"
                        >
                            {[
                                { val: "388 +", label: "Utilisateurs" },
                                { val: "150 +", label: "Entreprises" },
                                { val: "12 +", label: "Villes" }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    variants={{
                                        hidden: { opacity: 0, scale: 0.8 },
                                        visible: { opacity: 1, scale: 1 }
                                    }}
                                >
                                    <div className="text-2xl font-black">{stat.val}</div>
                                    <div className="text-xs font-bold text-primary-200 uppercase tracking-widest mt-1">{stat.label}</div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Animated Background Shapes */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-1/2 -right-1/2 w-full h-full bg-primary-400/20 blur-3xl rounded-full"
                />
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-2/5 flex items-center justify-center p-8 bg-white dark:bg-noir-leger">
                <div className="w-full max-w-md">
                    <div className="mb-8 text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{title}</h2>
                        <p className="text-slate-600 dark:text-slate-400">{subtitle}</p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
