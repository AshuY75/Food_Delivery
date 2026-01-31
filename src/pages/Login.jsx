import { useState, useContext } from "react";
import { AuthContext } from "../components/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

const Login = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!formData.email || !formData.password) {
            setError("Please fill in all fields");
            return;
        }

        const result = login(formData.email, formData.password);
        if (result.success) {
            navigate("/restaurants");
        } else {
            setError(result.message);
        }
    };

    // Helper to fill demo credentials
    const fillDemo = (role) => {
        const creds = {
            admin: { email: "admin.in@foos.com", password: "password123" },
            manager: { email: "manager.in@foos.com", password: "password123" },
            member: { email: "member.in@foos.com", password: "password123" },
        };
        setFormData(creds[role]);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-md"
            >
                <Card className="p-8">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Sign In</h2>
                        <p className="text-gray-500">Access your account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="name@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="text-red-500 text-sm bg-red-50 p-2 rounded"
                            >
                                {error}
                            </motion.div>
                        )}

                        <Button type="submit" className="w-full">
                            Sign In
                        </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-gray-100 bg-blue-50 p-4 rounded-lg">
                        <h3 className="text-sm font-bold text-blue-900 mb-2 uppercase tracking-wider">Demo Credentials</h3>
                        <div className="grid grid-cols-1 gap-2 text-xs text-blue-800">
                            <div className="flex justify-between items-center group cursor-pointer" onClick={() => fillDemo('admin')}>
                                <span><strong>Admin (IN):</strong> admin.in@foos.com / password123</span>
                                <span className="opacity-0 group-hover:opacity-100 bg-blue-200 px-1 rounded">Click to fill</span>
                            </div>
                            <div className="flex justify-between items-center group cursor-pointer" onClick={() => fillDemo('manager')}>
                                <span><strong>Manager (IN):</strong> manager.in@foos.com / password123</span>
                                <span className="opacity-0 group-hover:opacity-100 bg-blue-200 px-1 rounded">Click to fill</span>
                            </div>
                            <div className="flex justify-between items-center group cursor-pointer" onClick={() => fillDemo('member')}>
                                <span><strong>Member (IN):</strong> member.in@foos.com / password123</span>
                                <span className="opacity-0 group-hover:opacity-100 bg-blue-200 px-1 rounded">Click to fill</span>
                            </div>
                            <div className="mt-2 text-blue-600 italic border-t border-blue-100 pt-1">
                                * USA accounts also available (e.g., admin.us@foos.com)
                            </div>
                        </div>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
};

export default Login;
