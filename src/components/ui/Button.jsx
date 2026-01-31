import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export const Button = ({ children, onClick, variant = "primary", className, type = "button", disabled }) => {
    const baseStyles = "px-4 py-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center";
    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg",
        secondary: "bg-white text-gray-800 border border-gray-200 hover:bg-gray-50 shadow-sm hover:shadow",
        danger: "bg-red-500 text-white hover:bg-red-600 shadow-md",
        ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
    };

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            whileHover={{ scale: disabled ? 1 : 1.02 }}
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={cn(baseStyles, variants[variant], className)}
        >
            {children}
        </motion.button>
    );
};
