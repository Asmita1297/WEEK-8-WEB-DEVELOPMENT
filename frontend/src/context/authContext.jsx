import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

import apiClient from "../api/apiClient";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);

  const login = (newToken) => {
    setToken(newToken);

    apiClient.defaults.headers.common.Authorization =
      `Bearer ${newToken}`;
  };

  const logout = useCallback(() => {
    setToken(null);

    delete apiClient.defaults.headers.common.Authorization;
  }, []);

  useEffect(() => {
    const interceptor = apiClient.interceptors.response.use(
      (response) => response,
      (error) => {
        if (
          error.response?.status === 401 &&
          !error.config?.url?.startsWith("/auth/")
        ) {
          logout();
        }

        return Promise.reject(error);
      }
    );

    return () => {
      apiClient.interceptors.response.eject(interceptor);
    };
  }, [logout]);

  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        logout,
        isAuthenticated: Boolean(token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthProvider;