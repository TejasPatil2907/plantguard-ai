import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [activities, setActivities] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('plantguard_user');
    const storedActivities = localStorage.getItem('plantguard_activities');
    
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedActivities) setActivities(JSON.parse(storedActivities));
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('plantguard_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setActivities([]);
    localStorage.removeItem('plantguard_user');
    localStorage.removeItem('plantguard_activities');
  };

  const addActivity = (type, title, description) => {
    if (!user) return;
    const newActivity = {
      id: Date.now().toString(),
      type, // 'chat', 'detection', 'weather', 'treatment'
      title,
      description,
      timestamp: new Date().toISOString()
    };
    
    const updated = [newActivity, ...activities];
    setActivities(updated);
    localStorage.setItem('plantguard_activities', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, activities, addActivity }}>
      {children}
    </AuthContext.Provider>
  );
};
