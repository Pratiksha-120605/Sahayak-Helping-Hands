import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { toast } from "react-toastify";
import api, { TOKEN_KEY, ROLE_KEY } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [role, setRole] = useState(() => localStorage.getItem(ROLE_KEY));
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(
    Boolean(localStorage.getItem(TOKEN_KEY))
  );

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
    setToken(null);
    setRole(null);
    setAccount(null);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      clearSession();
      toast.error("Your session has expired. Please log in again.");
    };

    window.addEventListener("sahayak:unauthorized", handleUnauthorized);
    return () =>
      window.removeEventListener("sahayak:unauthorized", handleUnauthorized);
  }, [clearSession]);

  useEffect(() => {
    let isMounted = true;

    const verifySession = async () => {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      const storedRole = localStorage.getItem(ROLE_KEY);

      if (!storedToken || !["user", "volunteer"].includes(storedRole)) {
        if (isMounted) {
          clearSession();
          setLoading(false);
        }
        return;
      }

      try {
        const endpoint =
          storedRole === "volunteer" ? "/volunteers/me" : "/users/me";
        const res = await api.get(endpoint);
        const profile =
          storedRole === "volunteer" ? res.data.volunteer : res.data.user;

        if (isMounted) {
          if (profile) {
            setToken(storedToken);
            setRole(storedRole);
            setAccount(profile);
          } else {
            clearSession();
          }
        }
      } catch {
        if (isMounted) {
          clearSession();
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    verifySession();

    return () => {
      isMounted = false;
    };
  }, [clearSession]);

  const login = (newToken, accountData) => {
    const accountRole = accountData?.role;
    if (!newToken || !["user", "volunteer"].includes(accountRole)) {
      return;
    }
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(ROLE_KEY, accountRole);
    setToken(newToken);
    setRole(accountRole);
    setAccount(accountData);
    setLoading(false);
  };

  const updateAccount = (updatedAccount) => {
    if (updatedAccount) {
      setAccount((prev) => ({ ...prev, ...updatedAccount }));
    }
  };

  const logout = () => {
    clearSession();
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        account,
        loading,
        isAuthenticated: Boolean(token && role && account),
        login,
        updateAccount,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};
