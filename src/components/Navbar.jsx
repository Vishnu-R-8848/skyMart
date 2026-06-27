import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import {
  LogOut,
  Menu,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();

  const {
    cartItems,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const navLinks = [
    { title: "Home", link: "/home" },
    { title: "Shop", link: "/shop" },
    { title: "About", link: "/about" },
  ];

  const handleLogout = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  const desktopLinkClass = ({ isActive }) =>
    `text-[14px] font-medium transition ${
      isActive ? "text-primary" : "text-white/45 hover:text-white"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-xl px-4 py-3 text-[16px] font-medium transition ${
      isActive ? "text-primary" : "text-white/45 hover:text-white"
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#090909] font-sans">
        <nav className="relative mx-auto flex h-[64px] max-w-[1260px] items-center justify-between px-5">
          {/* LOGO */}
          <NavLink
            to="/home"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[11px] bg-primary text-black shadow-[0_0_18px_rgba(200,244,1,0.22)]">
              <Zap size={19} fill="currentColor" strokeWidth={2.2} />
            </div>

            <span className="text-[21px] font-bold tracking-[-0.04em] text-white">
              Sky<span className="text-primary">Mart</span>
            </span>
          </NavLink>

          {/* DESKTOP CENTER NAV */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex">
            {navLinks.map((item) => (
              <NavLink key={item.link} to={item.link} className={desktopLinkClass}>
                {item.title}
              </NavLink>
            ))}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-2">
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `hidden h-[36px] items-center gap-2 rounded-[10px] border px-2.5 transition sm:flex ${
                  isActive
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-white/10 bg-white/[0.03] text-white/65 hover:border-white/20 hover:text-white"
                }`
              }
            >
              <div className="flex h-[24px] w-[24px] items-center justify-center rounded-[8px] bg-primary text-[12px] font-bold text-black">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <span className="max-w-[80px] truncate text-[13px]">
                {user?.name || "User"}
              </span>
            </NavLink>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-[36px] w-[36px] items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-white/20 hover:text-white"
            >
              <ShoppingCart size={17} />

              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-black">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={handleLogout}
              className="flex h-[36px] w-[36px] items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-red-400/40 hover:text-red-300"
              title="Logout"
            >
              <LogOut size={17} />
            </button>

            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="flex h-[36px] w-[36px] items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.03] text-white/70 transition hover:border-primary/40 hover:text-primary md:hidden"
            >
              {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className="border-t border-white/20 bg-[#090909] px-5 py-5 md:hidden">
            <div className="mx-auto flex max-w-[1260px] flex-col gap-2">
              {navLinks.map((item) => (
                <NavLink
                  key={item.link}
                  to={item.link}
                  onClick={() => setIsMenuOpen(false)}
                  className={mobileLinkClass}
                >
                  {item.title}
                </NavLink>
              ))}

              <button
                onClick={handleLogout}
                className="mt-2 flex items-center gap-2 rounded-xl px-4 py-3 text-left text-[15px] font-medium text-red-300 transition hover:bg-red-500/10"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        )}
      </header>

      {/* CART SIDEBAR */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] font-sans">
          <button
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <aside className="absolute right-0 top-0 flex h-full w-full max-w-[430px] flex-col border-l border-white/20 bg-[#0d0d0d] text-white">
            <div className="flex h-[78px] items-center justify-between border-b border-white/20 px-6">
              <div className="flex items-center gap-3">
                <ShoppingBag size={21} className="text-primary" />

                <h2 className="text-[22px] font-semibold tracking-[-0.04em]">
                  Cart
                </h2>

                {cartCount > 0 && (
                  <span className="rounded-full bg-primary/20 px-2 py-1 text-[12px] font-medium text-primary">
                    {cartCount} items
                  </span>
                )}
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                className="text-white/40 transition hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="mb-6 flex h-[82px] w-[82px] items-center justify-center rounded-[24px] border border-white/10 bg-white/[0.03] text-white/25">
                  <ShoppingBag size={38} />
                </div>

                <h3 className="text-[20px] font-semibold text-white/80">
                  Cart is empty
                </h3>

                <p className="mt-2 text-[14px] text-white/30">
                  Go shop something cool!
                </p>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsMenuOpen(false);
                    navigate("/shop");
                  }}
                  className="mt-7 rounded-[15px] bg-primary px-7 py-3 text-[15px] font-semibold text-black transition hover:bg-[#b8ec00]"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  <div className="flex flex-col gap-4">
                    {cartItems.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-[18px] border border-white/40 p-3"
                      >
                        <div className="flex gap-4">
                          <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[12px] bg-white p-2">
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              className="h-full w-full object-contain"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="line-clamp-1 text-[15px] font-medium text-white/85">
                              {item.title}
                            </h3>

                            <p className="mt-2 text-[18px] font-semibold text-primary">
                              ${item.price}
                            </p>

                            <p className="text-[12px] text-white/30">
                              ${item.price} each
                            </p>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <button
                                  onClick={() => decreaseQuantity(item.id)}
                                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 text-white/70"
                                >
                                  -
                                </button>

                                <span className="text-[14px] text-white">
                                  {item.quantity}
                                </span>

                                <button
                                  onClick={() => increaseQuantity(item.id)}
                                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 text-white/70"
                                >
                                  +
                                </button>
                              </div>

                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-400 transition hover:text-red-300"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/30 px-6 py-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-[15px] text-white/40">Total</span>

                    <span className="text-[24px] font-semibold text-white">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>

                  <button className="flex h-[56px] w-full items-center justify-center gap-2 rounded-[16px] bg-primary text-[17px] font-semibold text-black transition hover:bg-[#b8ec00]">
                    Checkout
                    <span>→</span>
                  </button>

                  <button
                    onClick={clearCart}
                    className="mt-5 w-full text-center text-[13px] text-white/25 transition hover:text-red-300"
                  >
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
};

export default Navbar;