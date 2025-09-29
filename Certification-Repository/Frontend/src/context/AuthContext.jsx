import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { currentUser } from '../data/mockUsers';

const AuthContext = createContext();

/**
 * Authentication context provider for managing user authentication state
 * In a real app, this would handle login/logout, token management, etc.
 * For this demo, we'll use mock authentication
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          const response = await axios.get('/api/auth/me');
          setUser(response.data.user);
          setIsAuthenticated(true);
        } else {
          // Fallback to mock user for demo
          setUser(currentUser);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.log('Backend not available, using mock user');
        // Fallback to mock user
        setUser(currentUser);
        setIsAuthenticated(true);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  /**
   * Login function
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<boolean>} Success status
   */
  const login = async (email, password) => {
    setIsLoading(true);
    
    try {
      // Try backend API first
      const response = await axios.post('/api/auth/login', { email, password });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(user);
      setIsAuthenticated(true);
      
      return true;
    } catch (err) {
      console.log('Backend not available, using mock login');
      // Fallback to mock login
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // For demo, accept any email/password combination
      setUser(currentUser);
      setIsAuthenticated(true);
      
      return true;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Logout function
   */
  const logout = async () => {
    setIsLoading(true);
    
    try {
      // Clear token and auth headers
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
      
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Update user profile
   * @param {object} updates - Profile updates
   */
  const updateProfile = async (updates) => {
    if (!user) return false;
    
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      
      return true;
    } catch (error) {
      console.error('Profile update failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Check if user has specific permission
   * @param {string} permission - Permission to check
   * @returns {boolean} Has permission
   */
  const hasPermission = (permission) => {
    if (!user) return false;
    
    switch (permission) {
      case 'manage_unit_certs':
        return user.isManager;
      case 'export_data':
        return user.isManager;
      case 'view_analytics':
        return true; // All authenticated users can view analytics
      case 'add_certificate':
        return true; // All authenticated users can add certificates
      default:
        return false;
    }
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    updateProfile,
    hasPermission
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Hook to use authentication context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

export default AuthContext;

