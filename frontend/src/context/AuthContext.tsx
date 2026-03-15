import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren
} from "react";
import { getProfile, signIn, signUp } from "../services/api";
import { currentUser } from "../services/mockData";
import type { AppUser } from "../utils/types";

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const STORAGE_KEY = "neon-stream-user";

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setUser(JSON.parse(stored));
      setLoading(false);
      return;
    }

    getProfile()
      .then((profile) => {
        setUser(profile ?? currentUser);
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      async login(email, password) {
        const response = await signIn(email, password);
        setUser(response.user);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(response.user));
      },
      async register(username, email, password) {
        const response = await signUp(username, email, password);
        setUser(response.user);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(response.user));
      },
      logout() {
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
      }
    }),
    [loading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
