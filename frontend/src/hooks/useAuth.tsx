import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('sonic_user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = async (email: string, _password: string) => {
    await new Promise(r => setTimeout(r, 800));
    const u = { id: '1', name: email.split('@')[0], email };
    setUser(u);
    localStorage.setItem('sonic_user', JSON.stringify(u));
  };

  const signup = async (name: string, email: string, _password: string) => {
    await new Promise(r => setTimeout(r, 800));
    const u = { id: '1', name, email };
    setUser(u);
    localStorage.setItem('sonic_user', JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sonic_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
