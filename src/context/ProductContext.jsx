/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  fetchCategoriesApi,
  fetchProductByIdApi,
  fetchProductsApi,
  fetchProductsByCategoryApi,
} from "../api/productApi.js";

const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [categoryProducts, setCategoryProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [isProductLoading, setIsProductLoading] = useState(true);
  const [isCategoryLoading, setIsCategoryLoading] = useState(false);

  const [productError, setProductError] = useState("");

  const fetchProducts = useCallback(async (signal) => {
    setIsProductLoading(true);
    setProductError("");

    try {
      const productList = await fetchProductsApi(signal);
      setProducts(productList);
      return productList;
    } catch (error) {
      if (error.name !== "AbortError") {
        setProductError(error.message);
      }

      return [];
    } finally {
      if (!signal?.aborted) {
        setIsProductLoading(false);
      }
    }
  }, []);

  const fetchCategories = useCallback(async (signal) => {
    try {
      const categoryList = await fetchCategoriesApi(signal);
      setCategories(categoryList);
      return categoryList;
    } catch (error) {
      if (error.name !== "AbortError") {
        setProductError(error.message);
      }

      return [];
    }
  }, []);

  const fetchProductsByCategory = useCallback(async (categorySlug, signal) => {
    setIsCategoryLoading(true);
    setProductError("");

    try {
      const productList = await fetchProductsByCategoryApi(
        categorySlug,
        signal
      );

      setCategoryProducts(productList);
      return productList;
    } catch (error) {
      if (error.name !== "AbortError") {
        setProductError(error.message);
      }

      return [];
    } finally {
      if (!signal?.aborted) {
        setIsCategoryLoading(false);
      }
    }
  }, []);

  const getProductById = useCallback(async (productId, signal) => {
    setProductError("");

    try {
      const product = await fetchProductByIdApi(productId, signal);
      setSelectedProduct(product);
      return product;
    } catch (error) {
      if (error.name !== "AbortError") {
        setProductError(error.message);
      }

      return null;
    }
  }, []);

  const refetchProducts = useCallback(() => {
    return Promise.all([fetchProducts(), fetchCategories()]);
  }, [fetchProducts, fetchCategories]);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      fetchProducts(controller.signal),
      fetchCategories(controller.signal),
    ]);

    return () => controller.abort();
  }, [fetchProducts, fetchCategories]);

  const topRatedProducts = useMemo(() => {
    return [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
  }, [products]);

  const newArrivals = useMemo(() => {
    return [...products].sort((a, b) => b.id - a.id).slice(0, 4);
  }, [products]);

  const value = useMemo(
    () => ({
      products,
      categories,
      categoryProducts,
      selectedProduct,

      isProductLoading,
      isCategoryLoading,
      productError,

      topRatedProducts,
      newArrivals,

      totalProducts: products.length,
      totalCategories: categories.length,

      fetchProducts,
      fetchCategories,
      fetchProductsByCategory,
      getProductById,
      refetchProducts,
    }),
    [
      products,
      categories,
      categoryProducts,
      selectedProduct,
      isProductLoading,
      isCategoryLoading,
      productError,
      topRatedProducts,
      newArrivals,
      fetchProducts,
      fetchCategories,
      fetchProductsByCategory,
      getProductById,
      refetchProducts,
    ]
  );

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error("useProducts must be used inside ProductProvider");
  }

  return context;
};