import { createContext, useContext, useState } from "react";
import authService from "../services/auth.service";
import { setAccessToken as setApiAccessToken } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessTokenState] = useState(null);

  const login = async (credentials) => {
    const response = await authService.login(credentials);

    const { user, accessToken } = response.data;

    setUser(user);
    setAccessTokenState(accessToken);
    setApiAccessToken(accessToken);

    return response;
  };

  const register = async (userData) => {
    return await authService.register(userData);
  };

  const logout = () => {
    setUser(null);
    setAccessTokenState(null);
    setApiAccessToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: Boolean(accessToken),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
