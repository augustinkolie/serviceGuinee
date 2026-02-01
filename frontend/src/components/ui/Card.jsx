import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const Card = ({ children, className, hover = false, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={clsx(
                "bg-white dark:bg-slate-800/40 backdrop-blur-md border border-slate-200 dark:border-white/5 rounded-xl p-6 shadow-xl dark:shadow-none text-heading-dark",
                hover && "hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer",
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
