import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { Loader2 } from 'lucide-react';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className,
    isLoading,
    disabled,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center font-bold rounded-xl transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-secondary-500 text-white hover:bg-secondary-600 shadow-lg shadow-secondary-500/20 hover:shadow-secondary-500/30",
        secondary: "bg-slate-200 text-slate-900 hover:bg-slate-300 border border-slate-300 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/20 dark:border-white/5",
        outline: "bg-transparent border border-slate-300 text-slate-600 hover:border-slate-400 hover:text-slate-900 dark:border-white/20 dark:text-slate-300 dark:hover:border-white/40 dark:hover:text-white",
        ghost: "bg-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5",
        danger: "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/20"
    };

    const sizes = {
        sm: "text-sm px-3 py-1.5",
        md: "text-sm px-5 py-2.5",
        lg: "text-base px-6 py-3"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            className={clsx(baseStyles, variants[variant], sizes[size], className)}
            disabled={isLoading || disabled}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {children}
        </motion.button>
    );
};

export default Button;
