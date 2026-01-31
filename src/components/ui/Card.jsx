import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export const Card = ({ children, className, hover = false }) => {
    return (
        <motion.div
            whileHover={hover ? { y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" } : {}}
            className={cn("bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden", className)}
        >
            {children}
        </motion.div>
    );
};
