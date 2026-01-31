import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../components/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, ArrowRight } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { storage } from "../utils/storage";

const Cart = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    useEffect(() => {
        setCartItems(storage.get("cart", []));
    }, []);

    const updateCart = (newCart) => {
        storage.set("cart", newCart);
        setCartItems(newCart);
    };

    const removeItem = (index) => {
        const newCart = [...cartItems];
        newCart.splice(index, 1);
        updateCart(newCart);
    };

    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = total * 0.1;
    const finalTotal = total + tax;

    const handleCheckout = () => {
        if (user.role === "Member") {
            alert("Checkout is restricted to Managers and Admins.");
            return;
        }

        setIsCheckingOut(true);

        // Simulate API call
        setTimeout(() => {
            const newOrder = {
                id: Date.now(),
                userId: user.id,
                country: user.country,
                items: cartItems,
                total: finalTotal,
                status: "Ordered",
                date: new Date().toISOString().split("T")[0],
            };

            const currentOrders = storage.get("orders", []);
            currentOrders.push(newOrder);
            storage.set("orders", currentOrders);

            updateCart([]);
            setIsCheckingOut(false);
            navigate("/orders");
        }, 1500);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Your Cart</h1>

            {cartItems.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
                    <div className="bg-gray-50 p-6 rounded-full mb-4">
                        <ShoppingBag size={48} className="text-gray-300" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                    <p className="text-gray-500 mb-6 max-w-sm">Looks like you haven't added any delicious food yet.</p>
                    <Button onClick={() => navigate("/restaurants")}>Browse Restaurants</Button>
                </div>
            ) : (
                <div className="flex flex-col lg:flex-row gap-8">
                    <div className="flex-1 space-y-4">
                        <AnimatePresence>
                            {cartItems.map((item, index) => (
                                <motion.div
                                    key={`${item.id}-${index}`}
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Card className="p-4 flex items-center gap-4">
                                        <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-gray-900">{item.name}</h3>
                                            <p className="text-sm text-gray-500">{item.restaurantName}</p>
                                            <div className="text-sm mt-1">Qty: {item.quantity} × ${item.price}</div>
                                        </div>
                                        <div className="font-bold text-lg">${item.price * item.quantity}</div>
                                        <button
                                            onClick={() => removeItem(index)}
                                            className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="lg:w-96">
                        <Card className="p-6 sticky top-24">
                            <h3 className="text-xl font-bold mb-6">Order Summary</h3>
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Tax (10%)</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>
                                <div className="border-t pt-3 flex justify-between font-bold text-lg text-gray-900">
                                    <span>Total</span>
                                    <span>${finalTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            {user.role === "Member" ? (
                                <div className="bg-yellow-50 text-yellow-800 p-3 rounded text-sm mb-4">
                                    Checkout is restricted to Managers and Admins. Please ask a Manager to complete this order.
                                </div>
                            ) : (
                                <Button
                                    className="w-full h-12 text-lg"
                                    onClick={handleCheckout}
                                    disabled={isCheckingOut}
                                >
                                    {isCheckingOut ? "Processing..." : (
                                        <span className="flex items-center gap-2">Checkout <ArrowRight size={18} /></span>
                                    )}
                                </Button>
                            )}
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
