import React, { useState } from 'react';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

const Input = ({ label, type = 'text', error, icon: Icon, className, ...props }) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    const handleBlur = (e) => {
        setIsFocused(false);
        setHasValue(e.target.value.length > 0);
        if (props.onBlur) props.onBlur(e);
    };

    return (
        <div className={clsx("relative mb-6", className)}>
            <label
                className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2"
            >
                {label}
            </label>
            <div className="relative">
                <input
                    type={inputType}
                    className={clsx(
                        "block w-full px-4 py-3 text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 border-2 rounded-xl appearance-none focus:outline-none transition-all",
                        error
                            ? "border-red-500 focus:border-red-500"
                            : "border-slate-100 dark:border-slate-700 focus:border-primary-500 focus:bg-white dark:focus:bg-slate-900",
                        isPassword && "pr-12"
                    )}
                    placeholder={props.placeholder || `Entrez votre ${label.toLowerCase()}`}
                    onFocus={() => setIsFocused(true)}
                    onBlur={handleBlur}
                    onChange={(e) => {
                        setHasValue(e.target.value.length > 0);
                        if (props.onChange) props.onChange(e);
                    }}
                    {...props}
                />

                <div className="absolute right-3 top-3.5 flex items-center gap-2">
                    {isPassword && (
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-slate-400 hover:text-primary-500 transition-colors p-0.5"
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    )}
                    {Icon && (
                        <div className="text-slate-500">
                            <Icon className="w-5 h-5" />
                        </div>
                    )}
                </div>
            </div>
            {error && (
                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-red-500 mt-1 ml-1"
                >
                    {error}
                </motion.p>
            )}
        </div>
    );
};

export default Input;
