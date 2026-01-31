export const users = [
    {
        id: 1,
        name: "India Admin",
        email: "admin.in@foos.com",
        password: "password123",
        role: "Admin",
        country: "India",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&auto=format&fit=crop&q=60"
    },
    {
        id: 2,
        name: "India Manager",
        email: "manager.in@foos.com",
        password: "password123",
        role: "Manager",
        country: "India",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=60"
    },
    {
        id: 3,
        name: "India Member",
        email: "member.in@foos.com",
        password: "password123",
        role: "Member",
        country: "India",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60"
    },
    {
        id: 4,
        name: "USA Admin",
        email: "admin.us@foos.com",
        password: "password123",
        role: "Admin",
        country: "America",
        avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&auto=format&fit=crop&q=60"
    },
    {
        id: 5,
        name: "USA Manager",
        email: "manager.us@foos.com",
        password: "password123",
        role: "Manager",
        country: "America",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=60"
    },
    {
        id: 6,
        name: "USA Member",
        email: "member.us@foos.com",
        password: "password123",
        role: "Member",
        country: "America",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=60"
    },
];

export const restaurants = [
    // India
    {
        id: 1,
        name: "Spice Symphony",
        country: "India",
        rating: 4.8,
        deliveryTime: "30-40 min",
        description: "Authentic North Indian fine dining.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=60"
    },
    {
        id: 2,
        name: "Mumbai Masala",
        country: "India",
        rating: 4.2,
        deliveryTime: "20-30 min",
        description: "Street food specials and chaats.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop&q=60"
    },
    {
        id: 3,
        name: "Dosa Plaza",
        country: "India",
        rating: 4.5,
        deliveryTime: "25-35 min",
        description: "Crispy dosas and south indian delicacies.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=60"
    },
    {
        id: 4,
        name: "Biryani Blues",
        country: "India",
        rating: 4.7,
        deliveryTime: "40-50 min",
        description: "Hyderabadi Dum Biryani specialist.",
        image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 5,
        name: "Tandoori Nights",
        country: "India",
        rating: 4.3,
        deliveryTime: "35-45 min",
        description: "Kebabs and Tandoori platters.",
        image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZvb2R8ZW58MHx8MHx8fDA%3D"
    },
    // USA
    {
        id: 6,
        name: "Burger Kingpin",
        country: "America",
        rating: 4.6,
        deliveryTime: "20-30 min",
        description: "Juicy gourmet burgers and shakes.",
        image: "https://images.unsplash.com/photo-1586190848861-99c8f3cd8eb9?w=800&auto=format&fit=crop&q=60"
    },
    {
        id: 7,
        name: "Pizza Palace",
        country: "America",
        rating: 4.4,
        deliveryTime: "30-45 min",
        description: "Authentic NY style slices.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&auto=format&fit=crop&q=60"
    },
    {
        id: 8,
        name: "Smokehouse BBQ",
        country: "America",
        rating: 4.8,
        deliveryTime: "45-60 min",
        description: "Low and slow smoked brisket.",
        image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&auto=format&fit=crop&q=60"
    },
    {
        id: 9,
        name: "Taco Fiesta",
        country: "America",
        rating: 4.3,
        deliveryTime: "15-25 min",
        description: "Fresh mexican tacos and burritos.",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&auto=format&fit=crop&q=60"
    },
    {
        id: 10,
        name: "Sushi Central",
        country: "America",
        rating: 4.9,
        deliveryTime: "30-50 min",
        description: "Fresh premium sushi rolls.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&auto=format&fit=crop&q=60"
    },
];

export const menuItems = [
    // India Rest 1
    { id: 101, restaurantId: 1, name: "Butter Chicken", price: 350, image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&auto=format&fit=crop&q=60", description: "Rich buttery tomato gravy" },
    { id: 102, restaurantId: 1, name: "Garlic Naan", price: 40, image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400&auto=format&fit=crop&q=60", description: "Oven baked flatbread" },
    { id: 103, restaurantId: 1, name: "Paneer Tikka", price: 280, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&auto=format&fit=crop&q=60", description: "Grilled cottage cheese cubes" },
    { id: 104, restaurantId: 1, name: "Dal Makhani", price: 250, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&auto=format&fit=crop&q=60", description: "Creamy black lentils" },
    { id: 105, restaurantId: 1, name: "Gulab Jamun", price: 80, image: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?w=400&auto=format&fit=crop&q=60", description: "Sweet milk dumplings" },

    // USA Rest 6 (Burger Kingpin)
    { id: 601, restaurantId: 6, name: "Classic Cheeseburger", price: 12, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop&q=60", description: "Beef patty with cheddar" },
    { id: 602, restaurantId: 6, name: "Baconator", price: 15, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&auto=format&fit=crop&q=60", description: "Double bacon feast" },
    { id: 603, restaurantId: 6, name: "Crispy Fries", price: 5, image: "https://images.unsplash.com/photo-1573080496987-a2267f8e8154?w=400&auto=format&fit=crop&q=60", description: "Golden salted fries" },
    { id: 604, restaurantId: 6, name: "Vanilla Shake", price: 6, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&auto=format&fit=crop&q=60", description: "Thick creamy shake" },
    { id: 605, restaurantId: 6, name: "Onion Rings", price: 7, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&auto=format&fit=crop&q=60", description: "Beer battered rings" },
    // Adding minimum items for compatibility with logic, but in prod we'd fill all.
];

export const paymentMethods = [
    { id: 1, name: "Credit Card (Visa/Master)", active: true },
    { id: 2, name: "Cash on Delivery", active: true },
    { id: 3, name: "UPI", active: true },
    { id: 4, name: "Apple Pay", active: true },
];
