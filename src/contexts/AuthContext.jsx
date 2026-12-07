import { useState } from 'react';
import { AuthContext } from './AuthContext.js';


export function AuthProvider({ children }) {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');

  const login = async (userEmail, password) => {
  try {
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: userEmail, password }),
      credentials: 'include',
    };

    const res = await fetch('/api/users/logon', options);
    const data = await res.json();

    if (res.status === 200 && data.email && data.csrfToken) {
      setEmail(data.email);
      setToken(data.csrfToken);
      return { success: true };
    } else {
      return {
        success: false,
        error: `Authentication failed: ${data?.message}`,
      };
    }
  } catch {
    return {
      success: false,
      error: 'Network error during login',
    };
  }
};

 const logout = async () => {
  if (!token) {
    setEmail('');
    setToken('');
    return { success: true };
  }

  try {
    const res = await fetch('/api/users/logoff', {
      method: 'POST',
      headers: {
        'X-CSRF-TOKEN': token,
      },
      credentials: 'include',
    });

    if (res.ok) {
      return { success: true };
    }

    return {
      success: false,
      error: 'Logout failed. Please try again.',
    };
  } catch {
    return {
      success: false,
      error: 'Network error during logout',
    };
  } finally {
    setEmail('');
    setToken('');
  }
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
