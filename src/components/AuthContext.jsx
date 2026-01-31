import { createContext, useState, useEffect, useContext } from "react";
import { getStoredUser, loginUser, logoutUser } from "../utils/auth";
import { users } from "../data/mockData";


export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const stored = getStoredUser();
        if (stored) {
            setUser(stored);
        }
    }, []);

    const login = (email, password) => {
        const foundUser = users.find(u => u.email === email && u.password === password);
        if (foundUser) {
            loginUser(foundUser);
            setUser(foundUser);
            return { success: true };
        }
        return { success: false, message: "Invalid credentials" };
    };

    const logout = () => {
        logoutUser();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
