import React, { createContext, useContext, useState, useCallback } from "react";
import { clinics, type Clinic } from "@/lib/demo-data";

interface AuthState {
  isAuthenticated: boolean;
  clinic: Clinic | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clinic, setClinic] = useState<Clinic | null>(() => {
    const saved = sessionStorage.getItem("clinic");
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback((email: string, password: string) => {
    const found = clinics.find(c => c.email === email && c.password === password);
    if (found) {
      setClinic(found);
      sessionStorage.setItem("clinic", JSON.stringify(found));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setClinic(null);
    sessionStorage.removeItem("clinic");
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!clinic, clinic, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
