import { useEffect, useState } from "react";
import authService from "../services/auth.service";
import { setAccessToken as setApiAccessToken } from "../services/api";
import AuthContext from "./AuthContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessTokenState] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Automatically refresh access token before expiry
  useEffect(() => {
    if (!accessToken) return;

    try {
      const payload = JSON.parse(
        atob(accessToken.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")),
      );

      const currentTime = Date.now();
      const expiryTime = payload.exp * 1000;
      const tokenLifetime = (payload.exp - payload.iat) * 1000;

      // Refresh 60 seconds before expiry, or 20% of
      // token lifetime for shorter-lived test tokens.
      const refreshBeforeExpiry = Math.min(60 * 1000, tokenLifetime * 0.2);

      const delay = Math.max(expiryTime - currentTime - refreshBeforeExpiry, 0);

      const timer = setTimeout(async () => {
        try {
          const response = await authService.refresh();
          const { user: refreshedUser, accessToken: newAccessToken } =
            response.data.data;

          setUser(refreshedUser);
          setAccessTokenState(newAccessToken);
          setApiAccessToken(newAccessToken);
        } catch (error) {
          setUser(null);
          setAccessTokenState(null);
          setApiAccessToken(null);
        }
      }, delay);

      return () => clearTimeout(timer);
    } catch (error) {
      console.error("Unable to schedule token refresh:", error);
    }
  }, [accessToken]);

  // Restore authentication session on application startup
  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      try {
        const response = await authService.refresh();
        const { user, accessToken } = response.data.data;

        if (isMounted) {
          setUser(user);
          setAccessTokenState(accessToken);
          setApiAccessToken(accessToken);
        }
      } catch (error) {
        if (isMounted) {
          setUser(null);
          setAccessTokenState(null);
          setApiAccessToken(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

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

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout API failed:", error);
    } finally {
      setUser(null);
      setAccessTokenState(null);
      setApiAccessToken(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: Boolean(accessToken),
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
