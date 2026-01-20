import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const userData = {
        username: "John",
        avatar: "https://placedog.net/100/100",
        level: "platinum",
    };
    return (
        <UserContext.Provider value={{ user, setUser, userData }}>
            {children}
        </UserContext.Provider>
    );
};