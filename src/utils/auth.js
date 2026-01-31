export const loginUser = (user) => {
    localStorage.setItem("user", JSON.stringify(user));
};

export const logoutUser = () => {
    localStorage.removeItem("user");
};

export const getStoredUser = () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
};
