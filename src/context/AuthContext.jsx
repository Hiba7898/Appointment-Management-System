import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../api/auth';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const userData = await authAPI.login(email, password);
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      toast.success(`Bienvenue ${userData.name}!`);
      return { success: true };
    } catch (error) {
      toast.error(error.message || 'Email ou mot de passe incorrect');
      return { success: false, error: error.message };
    }
  };

  const register = async (name, email, password) => {
    try {
      const userData = await authAPI.register(name, email, password);
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      toast.success('Compte créé avec succès!');
      return { success: true };
    } catch (error) {
      toast.error(error.message || 'Erreur lors de l\'inscription');
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    toast.success('Déconnecté avec succès');
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};