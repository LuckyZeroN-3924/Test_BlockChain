import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { token, name, role, walletAddress }

  useEffect(() => {
    const raw = localStorage.getItem("sf_auth");
    if (raw) {
      setUser(JSON.parse(raw));
    }
  }, []);

  const login = (payload) => {
    // payload dự kiến: { token, user: { name, role, walletAddress, _id } }
    const u = {
      token: payload.token,
      name: payload.user?.name,
      role: payload.user?.role,
      walletAddress: payload.user?.walletAddress,
    };
    setUser(u);
    localStorage.setItem("sf_auth", JSON.stringify(u));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sf_auth");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  return useContext(AuthContext);
}
