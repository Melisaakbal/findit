// AUTH CONTEXT — owner: Asya. Fake draft for now (no Firebase yet).
// useAuth() -> { user, login, register, logout }. user is null when logged out.
// Asya will connect this to Firebase Auth; the names will NOT change.
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  async function login(email, password) {
    setUser({ uid: 'mock-user', email });
  }

  async function register(email, password) {
    setUser({ uid: 'mock-user', email });
  }

  async function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
