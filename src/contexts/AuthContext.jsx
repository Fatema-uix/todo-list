import { useState } from 'react';
import { AuthContext } from './AuthContext.js';


export function AuthProvider({ children }) {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');

  const login = (userEmail, userToken) => {
    setEmail(userEmail);
    setToken(userToken);
  };

  const logout = () => {
    setEmail('');
    setToken('');
  };

  const isAuthenticated = Boolean(token);

  return (
    <AuthContext.Provider
      value={{
        email,
        token,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
