import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Briefcase, User } from "lucide-react";
import { Card } from "../components/ui/Card";

const Landing = () => {
    const navigate = useNavigate();

    const roles = [
        {
            id: "admin",
            title: "Admin Portal",
            icon: Shield,
            description: "Manage specific country operations, payments, and overrides.",
            color: "text-blue-600",
            bg: "bg-blue-50",
        },
        {
            id: "manager",
            title: "Restaurant Manager",
            icon: Briefcase,
            description: "Oversee restaurant orders, menu availability, and fulfillment.",
            color: "text-purple-600",
            bg: "bg-purple-50",
        },
        {
            id: "member",
            title: "Hungry Member",
            icon: User,
            description: "Browse top-rated restaurants and order your favorite meals.",
            color: "text-green-600",
            bg: "bg-green-50",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                    Welcome to <span className="text-primary-600">Slooz</span>
                </h1>
                <p className="text-lg text-gray-600 max-w-lg mx-auto">
                    The premium food ordering experience for international teams.
                    Select your role to continue.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
                {roles.map((role, index) => (
                    <motion.div
                        key={role.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2, duration: 0.5 }}
                        onClick={() => navigate("/login")} // In a real app, might pass role state
                        className="cursor-pointer"
                    >
                        <Card className="h-full p-8 flex flex-col items-center text-center hover:border-primary-200 transition-colors" hover>
                            <div className={`p-4 rounded-full mb-6 ${role.bg}`}>
                                <role.icon className={`w-10 h-10 ${role.color}`} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3">{role.title}</h3>
                            <p className="text-gray-500">{role.description}</p>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Landing;
