import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUser = useCallback(async () => {
    const token = localStorage.getItem('netlify_token');
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const [meRes, wlRes] = await Promise.all([
        api.get('/auth/me'),
        api.get('/watchlist'),
      ]);
      setUser(meRes.data.user);
      setWatchlist(wlRes.data.watchlist || []);
    } catch {
      localStorage.removeItem('netlify_token');
      setUser(null);
      setWatchlist([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('netlify_token', data.token);
    setUser(data.user);
    const wlRes = await api.get('/watchlist');
    setWatchlist(wlRes.data.watchlist || []);
    return data.user;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    localStorage.setItem('netlify_token', data.token);
    setUser(data.user);
    setWatchlist([]);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('netlify_token');
    setUser(null);
    setWatchlist([]);
  };

  const isInWatchlist = useCallback(
    (movieId) => watchlist.some((item) => (item._id || item) === movieId),
    [watchlist]
  );

  const toggleWatchlist = async (movieId) => {
    if (!user) return;
    if (isInWatchlist(movieId)) {
      const { data } = await api.delete(`/watchlist/${movieId}`);
      setWatchlist(data.watchlist || []);
    } else {
      const { data } = await api.post(`/watchlist/${movieId}`);
      setWatchlist(data.watchlist || []);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        watchlist,
        loading,
        login,
        register,
        logout,
        isInWatchlist,
        toggleWatchlist,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
