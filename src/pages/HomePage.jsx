import React from "react";
import {
  ArrowRight,
  Box,
  ChartNoAxesCombined,
  Check,
  ShieldCheck,
  ShoppingBag,
  Star,
  Tag,
  Truck,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import { useProducts } from "../context/ProductContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const HOME_CATEGORIES = [
  { slug: "electronics", name: "Electronics", icon: "💻" },
  { slug: "clothing", name: "Clothing", icon: "👕" },
  { slug: "furniture", name: "Furniture", icon: "🪑" },
  { slug: "home", name: "Home", icon: "🏠" },
  { slug: "sports", name: "Sports", icon: "🏀" },
  { slug: "accessories", name: "Accessories", icon: "⌚" },
];

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return { label: "Good morning", emoji: "☀️" };
  if (hour >= 12 && hour < 17) return { label: "Good afternoon", emoji: "👋" };
  if (hour >= 17 && hour < 21) return { label: "Good evening", emoji: "🌙" };

  return { label: "Good night", emoji: "✨" };
};

const StatCard = ({ icon, value, title, subtitle, color }) => {
  const Icon = icon;

  return (
    <article className="rounded-[24px] border border-white bg-white/[0.015] p-6 transition hover:border-primary/70">
      <div className="flex items-center gap-4">
        <div
          className={`flex h-[50px] w-[50px] items-center justify-center rounded-2xl ${color}`}
        >
          <Icon size={22} />
        </div>

        <div>
          <h3 className="text-[25px] font-semibold leading-none tracking-[-0.04em]">
            {value}
          </h3>
          <p className="mt-2 text-[15px] text-white/45">{title}</p>
          <p className="mt-1 text-[13px] text-white/25">{subtitle}</p>
        </div>
      </div>
    </article>
  );
};

const ProductWhitePanel = ({
  title,
  subtitle,
  icon,
  products = [],
  seeAllPath,
  onOpenProduct,
  onAddProduct,
  isProductAdded,
}) => {
  const navigate = useNavigate();
  const Icon = icon;

  return (
    <section className="overflow-hidden rounded-[28px] bg-white p-6 text-black shadow-[0_28px_90px_rgba(0,0,0,0.28)]">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-primary/15 text-primary">
            <Icon size={21} fill="currentColor" />
          </div>

          <div>
            <h2 className="text-[24px] font-semibold tracking-[-0.045em] text-black">
              {title}
            </h2>
            <p className="mt-1 text-[13px] text-black/35">{subtitle}</p>
          </div>
        </div>

        <button
          onClick={() => navigate(seeAllPath)}
          className="flex items-center gap-2 text-[13px] font-semibold text-primary"
        >
          See all
          <ArrowRight size={14} />
        </button>
      </div>

      <div className="flex flex-col gap-[10px]">
        {products.map((product) => {
          const isAdded = isProductAdded(product.id);

          return (
            <article
              key={product.id}
              onClick={() => onOpenProduct(product.id)}
              className="group flex h-[76px] cursor-pointer items-center justify-between rounded-[18px] border border-black/10 bg-white px-5 transition hover:border-primary hover:bg-primary/[0.03]"
            >
              <div className="flex min-w-0 items-center gap-5">
                <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-black/[0.035] p-1.5">
                  <img
                    src={product.thumbnail || product.image}
                    alt={product.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0">
                  <p className="max-w-[220px] truncate text-[13px] font-medium text-black/45">
                    {product.title}
                  </p>

                  <p className="mt-1 text-[17px] font-semibold tracking-[-0.04em] text-primary">
                    ${product.price}
                  </p>
                </div>
              </div>

              <button
                onClick={(event) => {
                  event.stopPropagation();
                  onAddProduct(product);
                }}
                className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[12px] transition ${
                  isAdded
                    ? "bg-green-500/15 text-green-600"
                    : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black"
                }`}
              >
                {isAdded ? <Check size={16} /> : <ShoppingBag size={16} />}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};

const FeatureCard = ({ icon, title, subtitle, color }) => {
  const Icon = icon;

  return (
    <article className="rounded-[20px] border border-white bg-white/[0.015] p-6">
      <div className="flex items-center gap-4">
        <Icon size={25} className={color} />

        <div>
          <h3 className="text-[16px] font-semibold text-white/80">{title}</h3>
          <p className="mt-1 text-[13px] text-white/25">{subtitle}</p>
        </div>
      </div>
    </article>
  );
};

const HomePage = () => {
  const navigate = useNavigate();

  const { user } = useAuth();
  const greeting = getGreeting();

  const {
    topRatedProducts = [],
    newArrivals = [],
    isProductLoading,
    productError,
    totalProducts = 0,
    refetchProducts,
  } = useProducts();

  const { cartItems, cartCount, cartTotal, addToCart } = useCart();

  const isProductAdded = (productId) => {
    return cartItems.some((item) => item.id === productId);
  };

  const handleOpenProduct = (productId) => {
    navigate(`/products/${productId}`);
  };

  const handleAddProduct = (product) => {
    addToCart(product);
  };

  if (isProductLoading) {
    return (
      <main className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-[#090909] text-white font-sans">
        <div className="text-center">
          <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-white/45">Loading SkyMart products...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090909] text-white font-sans">
      <div className="absolute left-[6%] top-[10%] h-[420px] w-[420px] rounded-full bg-primary/[0.08] blur-[150px]" />
      <div className="absolute bottom-[10%] right-[8%] h-[350px] w-[350px] rounded-full bg-primary/5 blur-[140px]" />

      <div className="relative mx-auto max-w-[1260px] px-5 py-[38px]">
        {productError && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-300">
            <span>{productError}</span>

            <button
              onClick={refetchProducts}
              className="rounded-xl bg-red-500/20 px-4 py-2 text-red-200 transition hover:bg-red-500/30"
            >
              Retry
            </button>
          </div>
        )}

        <section className="relative overflow-hidden rounded-[26px] border border-white bg-[#0d0d0d] px-6 py-10 sm:px-[50px] sm:py-[48px]">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:42px_42px]" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="mb-5 text-[14px] font-medium uppercase tracking-[0.22em] text-primary">
                {greeting.label} {greeting.emoji}
              </p>

              <h1 className="max-w-xl text-[44px] font-semibold leading-[1.04] tracking-wide sm:text-[54px]">
                Welcome back,
                <br />
                <span className="text-primary">{user?.name || "User"}!</span>
              </h1>

              <p className="mt-6 max-w-[520px] text-[17px] leading-8 text-white/38">
                Discover today&apos;s picks — dynamic products ranked from API,
                categories, top rated, and new arrivals.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate("/shop")}
                  className="flex h-[51px] items-center gap-2 rounded-[16px] bg-primary px-6 text-[15px] font-semibold text-black transition hover:bg-[#b8ec00] active:scale-[0.98]"
                >
                  Shop Now
                  <ArrowRight size={18} />
                </button>

                <button
                  onClick={() => navigate("/shop?sort=rating")}
                  className="h-[51px] rounded-[16px] border border-white/15 px-6 text-[15px] font-medium text-white/65 transition hover:border-primary/50 hover:text-primary"
                >
                  View Top Rated
                </button>
              </div>
            </div>

            <div className="hidden flex-col items-end gap-4 lg:flex">
              <div className="flex h-[96px] w-[160px] flex-col items-center justify-center rounded-[18px] border border-primary/35 bg-primary/10">
                <h2 className="text-[34px] font-bold leading-none text-primary">
                  {totalProducts}+
                </h2>
                <p className="mt-3 text-[13px] text-white/35">
                  Products Available
                </p>
              </div>

              <div className="flex h-[92px] w-[160px] flex-col items-center justify-center rounded-[18px] border border-white/10 bg-white/[0.015]">
                <h2 className="text-[28px] font-semibold leading-none text-white">
                  Free
                </h2>
                <p className="mt-3 text-[13px] text-white/35">
                  Delivery on ₹999+
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Box}
            value={cartCount}
            title="Cart Items"
            subtitle="In your bag"
            color="bg-primary/10 text-primary"
          />

          <StatCard
            icon={ChartNoAxesCombined}
            value={`$${cartTotal.toFixed(2)}`}
            title="Cart Value"
            subtitle="Ready to checkout"
            color="bg-blue-500/10 text-blue-400"
          />

          <StatCard
            icon={Star}
            value={topRatedProducts.length}
            title="Top Products"
            subtitle="Highly rated"
            color="bg-yellow-500/10 text-yellow-400"
          />

          <StatCard
            icon={Tag}
            value={HOME_CATEGORIES.length}
            title="Categories"
            subtitle="To explore"
            color="bg-purple-500/10 text-purple-400"
          />
        </section>

        <section className="mt-11">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-[25px] font-semibold tracking-[-0.04em]">
              Shop by Category
            </h2>

            <button
              onClick={() => navigate("/shop")}
              className="flex items-center gap-2 text-[15px] font-medium text-primary"
            >
              View All
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {HOME_CATEGORIES.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => navigate(`/shop?category=${category.slug}`)}
                className="group flex h-[135px] flex-col items-center justify-center rounded-[16px] bg-white text-black transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(200,244,1,0.15)]"
              >
                <div className="text-3xl transition group-hover:scale-110">
                  {category.icon}
                </div>

                <h3 className="mt-4 text-center text-[15px] font-semibold text-black/75">
                  {category.name}
                </h3>

                <p className="mt-2 text-[13px] text-black/40">
                  {category.slug}
                </p>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <ProductWhitePanel
            title="Top Rated"
            subtitle="Highest ranked products"
            icon={Star}
            products={topRatedProducts}
            seeAllPath="/shop?sort=rating"
            onOpenProduct={handleOpenProduct}
            onAddProduct={handleAddProduct}
            isProductAdded={isProductAdded}
          />

          <ProductWhitePanel
            title="New Arrivals"
            subtitle="Latest products from API"
            icon={Zap}
            products={newArrivals}
            seeAllPath="/shop?sort=newest"
            onOpenProduct={handleOpenProduct}
            onAddProduct={handleAddProduct}
            isProductAdded={isProductAdded}
          />
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          <FeatureCard
            icon={Zap}
            title="Fast Delivery"
            subtitle="Same-day on select items"
            color="text-primary"
          />

          <FeatureCard
            icon={ShieldCheck}
            title="Secure Payments"
            subtitle="100% encrypted checkout"
            color="text-blue-400"
          />

          <FeatureCard
            icon={Truck}
            title="Best Prices"
            subtitle="Price-match guarantee"
            color="text-green-400"
          />
        </section>
      </div>
    </main>
  );
};

export default HomePage;
