import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../components/AuthContext";
import { storage } from "../utils/storage";
import { useNavigate } from "react-router-dom";
import { paymentMethods as initialMethods } from "../data/mockData";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { CreditCard, Check, X, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const AdminPayments = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [methods, setMethods] = useState([]);
    const [newMethod, setNewMethod] = useState("");

    useEffect(() => {
        if (user?.role !== "Admin") { navigate("/"); return; }
        setMethods(storage.get("paymentMethods", initialMethods));
    }, [user, navigate]);

    const saveMethods = (updated) => {
        setMethods(updated);
        storage.set("paymentMethods", updated);
    };

    const toggle = (id) => {
        saveMethods(methods.map(m => m.id === id ? { ...m, active: !m.active } : m));
    };

    const add = (e) => {
        e.preventDefault();
        if (!newMethod.trim()) return;
        saveMethods([...methods, { id: Date.now(), name: newMethod, active: true }]);
        setNewMethod("");
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900 flex items-center gap-3">
                <CreditCard className="text-primary-600" /> Payment Methods
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <Card className="p-6 mb-8">
                        <h3 className="font-bold text-lg mb-4">Add New Method</h3>
                        <form onSubmit={add} className="flex gap-4">
                            <Input
                                placeholder="Method Name (e.g. Bitcoin)"
                                value={newMethod}
                                onChange={e => setNewMethod(e.target.value)}
                                className="flex-1"
                            />
                            <Button type="submit"><Plus size={18} /> Add</Button>
                        </form>
                    </Card>

                    <div className="space-y-4">
                        <AnimatePresence>
                            {methods.map(m => (
                                <motion.div
                                    key={m.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                >
                                    <Card className="p-4 flex justify-between items-center group">
                                        <span className={`font-medium ${m.active ? 'text-gray-900' : 'text-gray-400 line-through'}`}>
                                            {m.name}
                                        </span>

                                        <div className="flex items-center gap-3">
                                            <span className={`text-xs px-2 py-1 rounded-full ${m.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                                                {m.active ? 'Active' : 'Inactive'}
                                            </span>
                                            <button
                                                onClick={() => toggle(m.id)}
                                                className={`p-2 rounded-full transition-colors ${m.active ? 'hover:bg-red-50 text-gray-400 hover:text-red-500' : 'hover:bg-green-50 text-gray-400 hover:text-green-500'}`}
                                            >
                                                {m.active ? <X size={18} /> : <Check size={18} />}
                                            </button>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="hidden md:block">
                    <Card className="p-6 bg-gradient-to-br from-primary-600 to-primary-800 text-white border-none">
                        <h3 className="font-bold text-xl mb-4">Admin Controls</h3>
                        <p className="opacity-90 leading-relaxed mb-6">
                            Manage the accepted payment gateways for the {user?.country} region.
                            Active methods will be displayed to customers during checkout.
                        </p>
                        <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                            <div className="text-sm font-semibold opacity-75 mb-1">Current Active Methods</div>
                            <div className="text-3xl font-bold">{methods.filter(m => m.active).length}</div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default AdminPayments;
