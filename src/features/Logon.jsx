import { useState } from 'react';
import { useAuth } from '../contexts/useAuth.js';

function Logon() {
  const { login } = useAuth();
 const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [authError, setAuthError] = useState('');
const [isLoggingOn, setIsLoggingOn] = useState(false);
 
async function handleSubmit(event) {
  event.preventDefault();
  setIsLoggingOn(true);
  setAuthError('');

  try {
    const response = await fetch('/api/users/logon', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.status === 200 && data.email && data.csrfToken) {
     login(data.email, data.csrfToken);
    } else {
      setAuthError(data.message || 'Unable to log in. Please try again.');
    }
  } catch {
    setAuthError('Login failed. Please try again.');
  } finally {
    setIsLoggingOn(false);
  }
}
    return (
    <div>
  {authError && <p role="alert">{authError}</p>}
  <form onSubmit={handleSubmit}>
    <label htmlFor="email">Email:</label>
    <input
      type="email"
      id="email"
      value={email}
      onChange={(event) => setEmail(event.target.value)}
      required
    />

    <label htmlFor="password">Password:</label>
    <input
      type="password"
      id="password"
      value={password}
      onChange={(event) => setPassword(event.target.value)}
      required
    />

    <button type="submit" disabled={isLoggingOn}>
      {isLoggingOn ? 'Logging in...' : 'Log On'}
    </button>
  </form>
</div>

  );
}

export default Logon;