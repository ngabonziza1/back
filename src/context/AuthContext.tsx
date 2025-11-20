// // // // import React, { createContext, useContext, useEffect, useState } from "react";
// // // // import axios from "../lib/axios";

// // // // interface User {
// // // //   id: string;
// // // //   email: string;
// // // //   role: string;
// // // //   name?: string;
// // // // }

// // // // interface AuthCtx {
// // // //   user: User | null;
// // // //   loading: boolean;
// // // //   login: (token: string) => Promise<void>;
// // // //   logout: () => void;
// // // // }

// // // // const AuthContext = createContext<AuthCtx>({} as AuthCtx);

// // // // export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
// // // //   const [user, setUser] = useState<User | null>(null);
// // // //   const [loading, setLoading] = useState(true);

// // // //   const login = async (token: string) => {
// // // //     localStorage.setItem("token", token);
// // // //     const { data } = await axios.get("/user/me"); // new endpoint (see below)
// // // //     setUser(data);
// // // //   };

// // // //   const logout = () => {
// // // //     localStorage.removeItem("token");
// // // //     setUser(null);
// // // //   };

// // // //   useEffect(() => {
// // // //     const token = localStorage.getItem("token");
// // // //     if (token) login(token).finally(() => setLoading(false));
// // // //     else setLoading(false);
// // // //   }, []);

// // // //   return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
// // // // };

// // // // export const useAuth = () => useContext(AuthContext);

// // // import React, { createContext, useContext, useEffect, useState } from "react";
// // // import axios from "../lib/axios";

// // // interface User {
// // //   id: string;
// // //   email: string;
// // //   role: string;
// // //   name?: string;
// // // }

// // // interface AuthCtx {
// // //   user: User | null;
// // //   loading: boolean;
// // //   login: (token: string) => Promise<void>;
// // //   logout: () => void;
// // // }

// // // const AuthContext = createContext<AuthCtx>({} as AuthCtx);

// // // export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
// // //   const [user, setUser] = useState<User | null>(null);
// // //   const [loading, setLoading] = useState(true);

// // //   const login = async (token: string) => {
// // //     localStorage.setItem("token", token);
// // //     const { data } = await axios.get("/user/me");
// // //     setUser(data);
// // //   };

// // //   const logout = () => {
// // //     localStorage.removeItem("token");
// // //     setUser(null);
// // //   };

// // //   useEffect(() => {
// // //     const token = localStorage.getItem("token");
// // //     if (token) login(token).finally(() => setLoading(false));
// // //     else setLoading(false);
// // //   }, []);

// // //   return <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>;
// // // };

// // // export const useAuth = () => useContext(AuthContext);

// // // src/context/AuthContext.tsx
// // import React, { createContext, useContext, useEffect, useState } from "react";

// // interface User {
// //   id: string;
// //   name: string;
// //   email: string;
// //   role: string;
// // }

// // interface AuthContextType {
// //   user: User | null;
// //   login: (email: string, password: string) => Promise<void>;
// //   logout: () => void;
// //   isLoading: boolean;
// // }

// // const AuthContext = createContext<AuthContextType | undefined>(undefined);

// // export const useAuth = () => {
// //   const context = useContext(AuthContext);
// //   if (context === undefined) {
// //     throw new Error("useAuth must be used within an AuthProvider");
// //   }
// //   return context;
// // };

// // export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
// //   const [user, setUser] = useState<User | null>(null);
// //   const [isLoading, setIsLoading] = useState(true);

// //   useEffect(() => {
// //     const token = localStorage.getItem("token");
// //     if (token) {
// //       // In a real app, you'd validate the token with your API
// //       // For demo purposes, we'll just check if token exists
// //       try {
// //         // Mock user data - in a real app, you'd fetch this from your API
// //         const mockUser: User = {
// //           id: "1",
// //           name: "John Doe",
// //           email: "john@example.com",
// //           role: "academic-student", // This would come from your API
// //         };
// //         setUser(mockUser);
// //       } catch (error) {
// //         console.error("Failed to authenticate user:", error);
// //         localStorage.removeItem("token");
// //       }
// //     }
// //     setIsLoading(false);
// //   }, []);

// //   const login = async (email: string, password: string) => {
// //     // In a real app, you'd make an API call here
// //     // For demo purposes, we'll just set a mock user
// //     const mockUser: User = {
// //       id: "1",
// //       name: "John Doe",
// //       email,
// //       role: "academic-student", // This would come from your API
// //     };
// //     setUser(mockUser);
// //   };

// //   const logout = () => {
// //     setUser(null);
// //     localStorage.removeItem("token");
// //   };

// //   return (
// //     <AuthContext.Provider value={{ user, login, logout, isLoading }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };



// // src/context/AuthContext.tsx
// import React, { createContext, useContext, useEffect, useState } from "react";

// interface User {
//   id: string;
//   name: string;
//   email: string;
//   role: string;
// }

// interface AuthContextType {
//   user: User | null;
//   login: (email: string, password: string, role: string) => Promise<boolean>;
//   logout: () => void;
//   isLoading: boolean;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error("useAuth must be used within an AuthProvider");
//   }
//   return context;
// };

// export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const storedUser = localStorage.getItem("user");
//     if (token && storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//     setIsLoading(false);
//   }, []);

//   const login = async (email: string, password: string, role: string): Promise<boolean> => {
//     setIsLoading(true);
//     // Mock authentication
//     await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

//     // Check for hardcoded admin credentials
//     if (email === "EliabMab@150" && password === "admin123" && role === "administrator") {
//       const adminUser: User = {
//         id: "admin-01",
//         name: "Super Admin",
//         email: "EliabMab@150",
//         role: "administrator",
//       };
//       setUser(adminUser);
//       localStorage.setItem("token", "mock-admin-token");
//       localStorage.setItem("user", JSON.stringify(adminUser));
//       setIsLoading(false);
//       return true;
//     }

//     // Mock other users (for demonstration)
//     if (email && password) {
//       const mockUser: User = {
//         id: "user-01",
//         name: "John Doe",
//         email,
//         role,
//       };
//       setUser(mockUser);
//       localStorage.setItem("token", "mock-user-token");
//       localStorage.setItem("user", JSON.stringify(mockUser));
//       setIsLoading(false);
//       return true;
//     }

//     setIsLoading(false);
//     return false; // Login failed
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("userRole");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout, isLoading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// src/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user database - in a real app, this would be on a server
const mockUsers: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@edutvet.com', role: 'admin' },
  { id: '2', name: 'John Student', email: 'john@student.com', role: 'academic-student' },
  { id: '3', name: 'Jane TVET', email: 'jane@tvet.com', role: 'tvet-student' },
];

// Mock credentials for demo
const mockCredentials: Record<string, string> = {
  'admin@edutvet.com': 'admin123',
  'john@student.com': 'student123',
  'jane@tvet.com': 'tvet123',
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved user in localStorage on app load
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check credentials against mock data
    if (mockCredentials[email] === password) {
      const loggedInUser = mockUsers.find(u => u.email === email);
      if (loggedInUser) {
        setUser(loggedInUser);
        localStorage.setItem('user', JSON.stringify(loggedInUser));
        return true;
      }
    }
    return false;
  };

  const register = async (name: string, email: string, password: string, role: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    if (mockUsers.find(u => u.email === email)) {
      return false;
    }
    
    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role
    };
    
    // In a real app, you would save the user and password to a database
    mockUsers.push(newUser);
    mockCredentials[email] = password;
    
    // Auto-login after registration
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthProvider;