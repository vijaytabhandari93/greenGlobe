import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  email?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  restoreSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({ 
  user: null, 
  loading: true,
  restoreSession: async () => {}
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const restoreSession = async () => {
    try {
      setLoading(true);
      // Get the stored token
      const token = await AsyncStorage.getItem('userToken');
      
      if (token) {
        // Set the session using the stored token
        const { data: { session }, error } = await supabase.auth.setSession({
          access_token: token,
          refresh_token: token
        });
        
        if (error) {
          console.error('Error restoring session:', error);
          // Clear invalid token
          await AsyncStorage.removeItem('userToken');
          setUser(null);
        } else {
          setUser(session?.user ?? null);
        }
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Error in restoreSession:', error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial session check
    restoreSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session) {
        // Store the new token when session changes
        await AsyncStorage.setItem('userToken', session.access_token);
      } else {
        // Clear token when session is removed
        await AsyncStorage.removeItem('userToken');
      }
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, restoreSession }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 