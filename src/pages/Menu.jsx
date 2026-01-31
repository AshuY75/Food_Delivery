import { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";
import { restaurants, menuItems } from "../data/mockData";
import { motion } from "framer-motion";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { ShoppingCart, Plus, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/Button";
import { storage } from "../utils/storage";

const Menu = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [restaurant, setRestaurant] = useState(null);
    const [items, setItems] = useState([]);
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        const r = restaurants.find((dev) => dev.id === parseInt(id));
        if (!r) {
            navigate("/restaurants");
            return;
        }
        if (r.country !== user.country) {
            alert("Access Denied: This restaurant is not in your region.");
            navigate("/restaurants");
            return;
        }
        setRestaurant(r);
        setItems(menuItems.filter((item) => item.restaurantId === r.id));

        // Init cart count
        const cart = storage.get("cart", []);
        setCartCount(cart.reduce((acc, item) => acc + item.quantity, 0));
    }, [id, user, navigate]);

    const addToCart = (item) => {
        const currentCart = storage.get("cart", []);
        const existing = currentCart.find(i => i.id === item.id);

        if (existing) {
            existing.quantity += 1;
        } else {
            currentCart.push({ ...item, quantity: 1, restaurantName: restaurant.name });
        }

        storage.set("cart", currentCart);
        setCartCount(currentCart.reduce((acc, i) => acc + i.quantity, 0));
        // Optional: Toast notification
    };

    if (!restaurant) return null;

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Hero Header */}
            <div className="relative h-64 md:h-80 w-full bg-gray-900">
                <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 md:p-8">
                    <div className="container mx-auto">
                        <button onClick={() => navigate("/restaurants")} className="text-white mb-4 flex items-center gap-2 hover:underline">
                            <ArrowLeft size={16} /> Back to Restaurants
                        </button>
                        <h1 className="text-4xl font-bold text-white mb-2">{restaurant.name}</h1>
                        <div className="flex items-center gap-4 text-white/90">
                            <Badge variant="success">★ {restaurant.rating}</Badge>
                            <span>{restaurant.description}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
                {/* Menu Items */}
                <div className="flex-1 space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800">Menu items</h2>
                    {items.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <Card className="flex flex-row overflow-hidden hover:border-primary-200 transition-colors p-4 gap-4 items-center">
                                <div className="w-24 md:w-32 aspect-square rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                                    <p className="text-gray-500 text-sm line-clamp-2 mb-2">{item.description}</p>
                                    <div className="font-semibold text-gray-900">${item.price}</div>
                                </div>
                                <Button variant="secondary" onClick={() => addToCart(item)} className="h-10 w-10 p-0 rounded-full flex items-center justify-center shrink-0">
                                    <Plus size={20} />
                                </Button>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Sticky Cart Summary (Desktop) */}
                <div className="hidden lg:block w-80">
                    <div className="sticky top-24">
                        <Card className="p-6">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <ShoppingCart size={20} /> Cart
                            </h3>
                            <div className="text-gray-500 mb-6">
                                {cartCount} items in your cart
                            </div>
                            <Button variant="primary" className="w-full" onClick={() => navigate("/cart")}>
                                View Cart
                            </Button>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Floating Cart Button (Mobile) */}
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="fixed bottom-6 left-0 right-0 px-4 lg:hidden z-40"
            >
                <Button onClick={() => navigate("/cart")} className="w-full shadow-xl py-4 flex justify-between items-center bg-gray-900 text-white hover:bg-black">
                    <span className="flex items-center gap-2"><ShoppingCart size={18} /> {cartCount} Items</span>
                    <span>View Cart</span>
                </Button>
            </motion.div>
        </div>
    );
};

export default Menu;
