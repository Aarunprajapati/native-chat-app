import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(undefined);

  useEffect(() => {
    // Check if the user is authenticated on app load

    setIsAuthenticated(false);
  }, []);

  const login = (email, password) => {
    try {
    } catch (e) {}
  };

  const logout = () => {
    try {
    } catch (e) {}
  };

  const register = (email, password, username, photoUrl) => {
    try {
    } catch (e) {}
  };

  const props = {
    user,
    isAuthenticated,
    login,
    logout,
    register,
  };

  return <AuthContext.Provider value={props}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
