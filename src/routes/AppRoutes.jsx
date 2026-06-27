import React from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";

import { AuthProvider } from "../context/AuthContext.jsx";
import { ProductProvider } from "../context/ProductContext.jsx";
import { CartProvider } from "../context/CartContext.jsx";

import MainLayout from "../layouts/MainLayout.jsx";
import AuthLayout from "../layouts/AuthLayout.jsx";

import ProtectedRoutes from "./ProtectedRoutes.jsx";
import PublicRoutes from "./PublicRoutes.jsx";

import HomePage from "../pages/HomePage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import ShopPage from "../pages/ShopPage.jsx";
import ProductDetailsPage from "../pages/ProductDetailsPage.jsx";
import AboutPage from "../pages/AboutPage.jsx";

const router = createBrowserRouter([
  {
    element: <ProtectedRoutes />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "/",
            element: <Navigate to="/home" replace />,
          },
          {
            path: "/home",
            element: <HomePage />,
          },
          {
            path: "/shop",
            element: <ShopPage />,
          },
          {
            path: "about",
            element: <AboutPage/>
          },
          {
            path: "/products/:productId",
            element: <ProductDetailsPage />,
          },
        ],
      },
    ],
  },

  {
    element: <PublicRoutes />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: "/login",
            element: <LoginPage />,
          },
          {
            path: "/register",
            element: <RegisterPage />,
          },
        ],
      },
    ],
  },

  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);

const AppRoutes = () => {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <RouterProvider router={router} />
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
};

export default AppRoutes;