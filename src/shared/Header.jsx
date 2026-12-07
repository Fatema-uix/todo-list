import { useState } from 'react';
import { useAuth } from '../contexts/useAuth.js';

function Header() {
  const { token, logout } = useAuth();
  const [logoutError, setLogoutError] = useState('');

  async function handleLogout() {
    const result = await logout();

    if (!result.success) {
      setLogoutError(result.error);
    }
  }

  return (
    <header>
      <h1>Todo List</h1>
      {token && (
        <button onClick={handleLogout}>
          Log Out
        </button>
      )}
      {logoutError && <p role="alert">{logoutError}</p>}
    </header>
  );
}

export default Header;