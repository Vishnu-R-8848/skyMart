import React, { useEffect, useMemo, useState } from "react";
import { Check, Search, ShoppingCart, Star, X } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";
import { useProducts } from "../context/ProductContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const SHOP_CATEGORIES = [
  { slug: "electronics", name: "Electronics" },
  { slug: "clothing", name: "Clothing" },
  { slug: "furniture", name: "Furniture" },
  { slug: "home", name: "Home" },
  { slug: "sports", name: "Sports" },
  { slug: "accessories", name: "Accessories" },
];

const formatCategoryTitle = (slug = "") => {
  if (!slug) return "";

  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const ShopPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const categorySlug = searchParams.get("category") || "";
  const sortFromUrl = searchParams.get("sort") || "featured";

  const [searchValue, setSearchValue] = useState("");
  const [sortType, setSortType] = useState(sortFromUrl);

  const { addToCart, cartItems } = useCart();

  const {
    products = [],
    categoryProducts = [],
    fetchProductsByCategory,
    isProductLoading,
    isCategoryLoading,
    productError,
  } = useProducts();

  useEffect(() => {
    setSortType(sortFromUrl);
  }, [sortFromUrl]);

  useEffect(() => {
    if (!categorySlug) return;

    const controller = new AbortController();

    fetchProductsByCategory(categorySlug, controller.signal);

    return () => controller.abort();
  }, [categorySlug, fetchProductsByCategory]);

  const baseProducts = categorySlug ? categoryProducts : products;

  const finalProducts = useMemo(() => {
    let result = [...baseProducts];

    if (searchValue.trim()) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    if (sortType === "newest") {
      result.sort((a, b) => b.id - a.id);
    }

    if (sortType === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortType === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortType === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [baseProducts, searchValue, sortType]);

  const isLoading = categorySlug ? isCategoryLoading : isProductLoading;

  const isProductAdded = (productId) => {
    return cartItems.some((item) => item.id === productId);
  };

  const updateParams = ({ category = categorySlug, sort = sortType }) => {
    const nextParams = {};

    if (category) nextParams.category = category;
    if (sort && sort !== "featured") nextParams.sort = sort;

    setSearchParams(nextParams);
  };

  const handleCategoryChange = (event) => {
    updateParams({ category: event.target.value });
  };

  const handleSortChange = (event) => {
    const value = event.target.value;
    setSortType(value);
    updateParams({ sort: value });
  };

  const handleClearFilters = () => {
    setSearchValue("");
    setSortType("featured");
    setSearchParams({});
  };

  return (
    <main className="min-h-screen bg-[#090909] text-white font-sans">
      <section className="mx-auto max-w-[1260px] px-5 py-10">
        <div className="mb-9">
          <h1 className="text-[42px] font-semibold leading-none tracking-[-0.045em] text-white">
            All Products
          </h1>

          <p className="mt-4 text-[15px] text-white/35">
            {finalProducts.length} products found{" "}
            {categorySlug && (
              <>
                in{" "}
                <span className="font-medium text-primary">
                  {formatCategoryTitle(categorySlug)}
                </span>
              </>
            )}
          </p>
        </div>

        <section className="mb-7 rounded-[22px] border border-white/70 bg-[#0d0d0d] p-4">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25"
              />

              <input
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search products..."
                className="h-[46px] w-full rounded-[16px] border border-white/10 bg-white/[0.05] pl-11 pr-4 text-[15px] text-white outline-none transition placeholder:text-white/25 focus:border-primary/50"
              />
            </div>

            <select
              value={categorySlug}
              onChange={handleCategoryChange}
              className="h-[46px] rounded-[16px] border border-white/10 bg-white/[0.05] px-4 text-[15px] text-white outline-none transition focus:border-primary/50 lg:w-[180px]"
            >
              <option className="bg-[#111] text-white" value="">
                All Categories
              </option>

              {SHOP_CATEGORIES.map((category) => (
                <option
                  key={category.slug}
                  className="bg-[#111] text-white"
                  value={category.slug}
                >
                  {category.name}
                </option>
              ))}
            </select>

            <select
              value={sortType}
              onChange={handleSortChange}
              className="h-[46px] rounded-[16px] border border-white/10 bg-white/[0.05] px-4 text-[15px] text-white outline-none transition focus:border-primary/50 lg:w-[190px]"
            >
              <option className="bg-[#111] text-white" value="featured">
                Featured
              </option>
              <option className="bg-[#111] text-white" value="newest">
                Newest
              </option>
              <option className="bg-[#111] text-white" value="price-low">
                Price: Low to High
              </option>
              <option className="bg-[#111] text-white" value="price-high">
                Price: High to Low
              </option>
              <option className="bg-[#111] text-white" value="rating">
                Highest Rated
              </option>
            </select>

            <button
              onClick={handleClearFilters}
              className="flex h-[46px] items-center justify-center gap-2 rounded-[16px] border border-red-500/20 bg-red-500/10 px-5 text-[15px] font-medium text-red-300 transition hover:bg-red-500/15"
            >
              <X size={16} />
              Clear
            </button>
          </div>

          {(categorySlug || sortType !== "featured") && (
            <>
              <div className="my-4 h-px w-full bg-white/20" />

              <div className="flex flex-wrap gap-2">
                {categorySlug && (
                  <button
                    onClick={() => updateParams({ category: "" })}
                    className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[13px] text-primary"
                  >
                    {categorySlug}
                    <X size={13} />
                  </button>
                )}

                {sortType !== "featured" && (
                  <button
                    onClick={() => updateParams({ sort: "featured" })}
                    className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[13px] text-primary"
                  >
                    {sortType}
                    <X size={13} />
                  </button>
                )}
              </div>
            </>
          )}
        </section>

        {productError && (
          <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-300">
            {productError}
          </div>
        )}

        {isLoading ? (
          <div className="flex min-h-[360px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              <p className="text-white/45">Loading products...</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {finalProducts.map((product) => {
              const isAdded = isProductAdded(product.id);

              return (
                <article
                  key={product.id}
                  onClick={() => navigate(`/products/${product.id}`)}
                  className="cursor-pointer overflow-hidden rounded-[24px] border border-white/10 bg-[#0d0d0d] transition duration-300 hover:-translate-y-1 hover:border-primary/40"
                >
                  <div className="relative flex h-[220px] items-center justify-center rounded-t-[24px] bg-white p-6">
                    <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white">
                      {formatCategoryTitle(product.category)}
                    </span>

                    <img
                      src={product.thumbnail || product.image}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="p-5">
                    <p className="mb-3 text-[12px] uppercase tracking-[0.14em] text-white/20">
                      {formatCategoryTitle(product.category)}
                    </p>

                    <h2 className="min-h-[44px] text-[16px] font-medium leading-6 text-white">
                      {product.title}
                    </h2>

                    <div className="mt-5 flex items-center gap-2">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          size={13}
                          fill={
                            index < Math.round(product.rating || 0)
                              ? "currentColor"
                              : "none"
                          }
                          className={
                            index < Math.round(product.rating || 0)
                              ? "text-yellow-400"
                              : "text-white/20"
                          }
                          strokeWidth={1.5}
                        />
                      ))}

                      <span className="text-[12px] text-white/45">
                        {product.rating || 0}
                      </span>
                    </div>

                    <div className="my-4 h-px w-full bg-white/30" />

                    <div className="flex items-center justify-between">
                      <p className="text-[22px] font-semibold tracking-[-0.04em] text-primary">
                        ${product.price}
                      </p>

                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          addToCart(product);
                        }}
                        className={`flex h-[34px] items-center gap-1.5 rounded-[12px] px-3 text-[13px] font-semibold transition ${
                          isAdded
                            ? "bg-green-500/20 text-green-300"
                            : "bg-primary text-black hover:bg-[#b8ec00]"
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check size={14} />
                            Added
                          </>
                        ) : (
                          <>
                            <ShoppingCart size={14} />
                            Add
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};

export default ShopPage;