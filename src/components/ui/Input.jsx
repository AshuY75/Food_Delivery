import { cn } from "../../utils/cn";

export const Input = ({ label, type = "text", value, onChange, placeholder, className, error }) => {
    return (
        <div className={cn("flex flex-col gap-1", className)}>
            {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={cn(
                    "px-4 py-2 rounded-lg border border-gray-300 focus:outline-primary-500 focus:ring-2 focus:ring-primary-100 transition-all",
                    error && "border-red-500 focus:outline-red-500 focus:ring-red-100"
                )}
            />
            {error && <span className="text-xs text-red-500">{error}</span>}
        </div>
    );
};
