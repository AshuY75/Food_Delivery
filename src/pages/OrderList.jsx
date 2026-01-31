import { useContext, useState, useEffect } from "react";
import { AuthContext } from "../components/AuthContext";
import { Link } from "react-router-dom";
import { storage } from "../utils/storage";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Calendar, Package } from "lucide-react";

const OrderList = () => {
    const { user } = useContext(AuthContext);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const all = storage.get("orders", []);
        setOrders(all.filter(o => o.country === user.country).reverse());
    }, [user]);

    const handleCancel = (orderId) => {
        if (user.role === "Member") return;

        if (confirm("Are you sure you want to cancel this order?")) {
            const all = storage.get("orders", []);
            const updated = all.map(o => o.id === orderId ? { ...o, status: "Cancelled" } : o);
            storage.set("orders", updated);
            setOrders(updated.filter(o => o.country === user.country).reverse());
        }
    };

    const getStatusVariant = (status) => {
        switch (status) {
            case 'Ordered': return 'success';
            case 'Cancelled': return 'danger';
            default: return 'default';
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Order History ({user.country})</h1>

            {orders.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
                    <div className="bg-gray-50 p-6 rounded-full mb-4">
                        <Package size={48} className="text-gray-300" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">No orders yet</h2>
                    <p className="text-gray-500 mb-6 font-medium">You haven't placed any orders in {user.country} yet.</p>
                    <Link to="/restaurants">
                        <Button>Browse Restaurants</Button>
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map(order => (
                        <Card key={order.id} className="p-6">
                            <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-lg font-bold text-gray-900">Order #{order.id}</h3>
                                        <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Calendar size={14} /> {order.date}
                                    </div>
                                </div>

                                {order.status !== 'Cancelled' && user.role !== "Member" && (
                                    <Button variant="danger" className="text-sm py-1" onClick={() => handleCancel(order.id)}>
                                        Cancel Order
                                    </Button>
                                )}
                            </div>

                            <div className="border-t border-gray-100 pt-4">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center py-2 text-sm">
                                        <div className="flex items-center gap-3">
                                            <span className="font-medium text-gray-900">{item.quantity}x</span>
                                            <span className="text-gray-700">{item.name}</span>
                                        </div>
                                        <span className="text-gray-900 font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                                <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center font-bold text-lg">
                                    <span>Total</span>
                                    <span>${order.total.toFixed(2)}</span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderList;
