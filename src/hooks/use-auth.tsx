"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Role = 'user' | 'admin';

interface AuthContextType {
  role: Role;
  setRole: (role: Role) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('user');

  useEffect(() => {
    const storedRole = localStorage.getItem('demoRole') as Role;
    if (storedRole && ['user', 'admin'].includes(storedRole)) {
      setRole(storedRole);
    }
  }, []);

  const handleSetRole = (newRole: Role) => {
    setRole(newRole);
    localStorage.setItem('demoRole', newRole);
  };
  
  return (
    <AuthContext.Provider value={{ role, setRole: handleSetRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
