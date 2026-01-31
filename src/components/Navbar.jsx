import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import { motion } from "framer-motion";
import { ShoppingBag, MapPin, User, LogOut, Utensils, CreditCard } from "lucide-react";
import { Badge } from "./ui/Badge";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    if (!user) return null;

    const navLinks = [
        { name: "Restaurants", path: "/restaurants", icon: Utensils },
        { name: "Orders", path: "/orders", icon: ShoppingBag },
        {
            name: "Admin",
            path: "/admin/payments",
            icon: CreditCard,
            disabled: user.role !== "Admin",
            tooltip: "Restricted to Admin"
        },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/restaurants" className="flex items-center gap-2">
                    <div className="bg-primary-600 p-2 rounded-lg text-white">
                        <Utensils size={20} />
                    </div>
                    <span className="font-bold text-xl text-gray-800">Slooz</span>
                </Link>

                <div className="hidden md:flex gap-6">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path;

                        if (link.disabled) {
                            return (
                                <div
                                    key={link.name}
                                    className="flex items-center gap-2 text-sm font-medium text-gray-300 cursor-not-allowed group relative"
                                    title={link.tooltip}
                                >
                                    <link.icon size={16} />
                                    {link.name}
                                </div>
                            )
                        }

                        return (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`flex items-center gap-2 text-sm font-medium transition-colors ${isActive ? 'text-primary-600' : 'text-gray-500 hover:text-gray-900'}`}
                            >
                                <link.icon size={16} />
                                {link.name}
                                {isActive && (
                                    <motion.div
                                        layoutId="navbar-indicator"
                                        className="absolute bottom-0 h-0.5 bg-primary-600 w-full"
                                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>

                <div className="flex items-center gap-4">
                    <Badge variant="primary" className="flex items-center gap-1 font-mono">
                        {user.role} • {user.country}
                    </Badge>

                    <div className="h-8 w-[1px] bg-gray-200 mx-1"></div>

                    <div className="flex items-center gap-3">
                        <img src={user.avatar || "https://ui-avatars.com/api/?name=" + user.name} alt="avatar" className="w-8 h-8 rounded-full border border-gray-200" />
                        <div className="hidden sm:block text-right leading-tight">
                            <div className="text-sm font-semibold text-gray-900">{user.name}</div>
                            <div className="text-xs text-gray-500">{user.role}</div>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="ml-2 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                            title="Logout"
                        >
                            <LogOut size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
