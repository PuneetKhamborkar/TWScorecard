'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { pb } from './pocketbase';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check initial auth state
    setUser(pb.authStore.isValid ? pb.authStore.model : null);
    setLoading(false);

    // Listen to auth state changes
    const unsubscribe = pb.authStore.onChange((token, model) => {
      setUser(pb.authStore.isValid ? model : null);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    return await pb.collection('users').authWithPassword(email, password);
  };

  const logout = () => {
    pb.authStore.clear();
  };

  const signup = async (email, password, passwordConfirm, name) => {
    const data = {
      email,
      emailVisibility: true,
      password,
      passwordConfirm,
      name,
    };
    const record = await pb.collection('users').create(data);
    
    // Auto-login after signup
    if (record) {
      await login(email, password);
    }
    return record;
  };

  const value = {
    user,
    loading,
    login,
    logout,
    signup
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
