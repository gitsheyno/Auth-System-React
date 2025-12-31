import { createContext, useState, type ReactNode } from "react";

const AuthContext = createContext({});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuth] = useState({});
  const [persist, setPersist] = useState(
    JSON.parse(localStorage.getItem("persist") || "false")
  );

  return (
    <AuthContext.Provider value={{ auth, setAuth, setPersist, persist }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
