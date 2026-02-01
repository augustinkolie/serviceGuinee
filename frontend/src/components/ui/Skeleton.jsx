import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const Skeleton = ({ className, circle = false }) => {
    return (
        <motion.div
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            className={clsx(
                "bg-slate-200 dark:bg-white/5 relative overflow-hidden",
                circle ? "rounded-full" : "rounded-lg",
                className
            )}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 dark:via-white/[0.05] to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
        </motion.div>
    );
};

export default Skeleton;
