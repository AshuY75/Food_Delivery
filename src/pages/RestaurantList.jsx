import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../components/AuthContext";
import { restaurants } from "../data/mockData";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { Star, Clock, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const RestaurantList = () => {
    const { user } = useContext(AuthContext);
    const [searchTerm, setSearchTerm] = useState("");

    const filteredRestaurants = restaurants.filter(
        (r) =>
            r.country === user?.country &&
            r.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Restaurants in <span className="text-primary-600">{user?.country}</span>
                    </h1>
                    <p className="text-gray-500 mt-1">Found {filteredRestaurants.length} places near you</p>
                </div>

                <div className="w-full md:w-72">
                    <Input
                        placeholder="Search restaurants..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {filteredRestaurants.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-lg">No restaurants found matching your search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRestaurants.map((r, index) => (
                        <motion.div
                            key={r.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card hover className="h-full flex flex-col group">
                                <div className="relative w-full aspect-[16/9] overflow-hidden">
                                    <img
                                        src={r.image}
                                        alt={r.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-3 right-3">
                                        <Badge variant="success" className="flex items-center gap-1 shadow-md bg-white">
                                            <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                            {r.rating}
                                        </Badge>
                                    </div>
                                </div>

                                <div className="p-5 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                                            {r.name}
                                        </h3>
                                    </div>

                                    <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">
                                        {r.description}
                                    </p>

                                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-4 border-t pt-4">
                                        <div className="flex items-center gap-1">
                                            <Clock size={14} />
                                            {r.deliveryTime}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <MapPin size={14} />
                                            {r.country}
                                        </div>
                                    </div>

                                    <Link
                                        to={`/restaurant/${r.id}`}
                                        className="w-full mt-auto"
                                    >
                                        <button className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
                                            View Menu <ArrowRight size={16} />
                                        </button>
                                    </Link>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default RestaurantList;
