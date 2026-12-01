import { createContext, useState, type ReactNode } from "react";
import type { User } from "../types/auth";

export interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  register: (user: User, accessToken: string) => void;
  login: (user: User, accessToken: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [accessToken, setAccessToken] = useState<string | null>(() =>
    localStorage.getItem("accessToken"),
  );

  const register = (user: User, accessToken: string) => {
    setUser(user);
    setAccessToken(accessToken);

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("accessToken", accessToken);
  };

  const login = (user: User, accessToken: string) => {
    setUser(user);
    setAccessToken(accessToken);

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("accessToken", accessToken);
  };

 const logout = () => {
   setUser(null);
   setAccessToken(null);

   localStorage.removeItem("user");
   localStorage.removeItem("accessToken");
 };

  return (
    <AuthContext.Provider
      value={{ user, accessToken, login, logout, register }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
