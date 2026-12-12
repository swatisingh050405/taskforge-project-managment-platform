
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  login as loginRequest,
  logout as logoutRequest,
  refreshSession,
} from "../services/authService";

import { apiRequest } from "../services/api";

interface User {
  id: number;
  name: string;
  email: string;
  is_active: boolean;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore the session when the application starts or reloads.
  useEffect(() => {
    async function restoreSession() {
      try {
        const authData = await refreshSession();

        setAccessToken(authData.access_token);

        const profile = await apiRequest("/users/me", {
          headers: {
            Authorization: `Bearer ${authData.access_token}`,
          },
        });

        setUser(profile as User);
      } catch {
        setUser(null);
        setAccessToken(null);
      } finally {
        setLoading(false);
      }
    }

    restoreSession();
  }, []);

  async function login(email: string, password: string): Promise<void> {
    setLoading(true);

    try {
      const authData = await loginRequest(email, password);

      setAccessToken(authData.access_token);

      const profile = await apiRequest("/users/me", {
        headers: {
          Authorization: `Bearer ${authData.access_token}`,
        },
      });

      setUser(profile as User);
    } catch (error) {
      setUser(null);
      setAccessToken(null);
      throw error;
    } finally {
      setLoading(false);
    }
  }

  async function logout(): Promise<void> {
    setLoading(true);

    try {
      await logoutRequest();
    } finally {
      setUser(null);
      setAccessToken(null);
      setLoading(false);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
