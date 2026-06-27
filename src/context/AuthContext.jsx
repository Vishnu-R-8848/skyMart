/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const USERS_KEY = "skymart_users";
const CURRENT_USER_KEY = "skymart_current_user";

const getStoredUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
};

const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY)) || null;
  } catch {
    return null;
  }
};

const removePassword = (user) => {
  const safeUser = { ...user };
  delete safeUser.password;
  return safeUser;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  const registerUser = ({ name, email, password }) => {
    const users = getStoredUsers();

    const emailAlreadyExists = users.some(
      (item) => item.email.toLowerCase() === email.toLowerCase()
    );

    if (emailAlreadyExists) {
      return {
        success: false,
        message: "Email already registered!",
      };
    }

    const newUser = {
      id: Date.now(),
      name,
      email: email.toLowerCase(),
      password,
      createdAt: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];

    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

    const safeUser = removePassword(newUser);

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    setUser(safeUser);

    return {
      success: true,
      message: "Account created successfully!",
      user: safeUser,
    };
  };

  const loginUser = ({ email, password }) => {
    const users = getStoredUsers();

    const existingUser = users.find(
      (item) => item.email.toLowerCase() === email.toLowerCase()
    );

    if (!existingUser) {
      return {
        success: false,
        message: "No account found with this email.",
      };
    }

    if (existingUser.password !== password) {
      return {
        success: false,
        message: "Incorrect password. Please try again.",
      };
    }

    const safeUser = removePassword(existingUser);

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    setUser(safeUser);

    return {
      success: true,
      message: "Login successful!",
      user: safeUser,
    };
  };

  const logoutUser = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        registerUser,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
