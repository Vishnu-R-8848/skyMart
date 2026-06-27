import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Heart,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useProducts } from "../context/ProductContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const formatCategoryTitle = (slug = "") => {
  if (!slug) return "Product";

  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const ProductDetailsPage = () => {
  const navigate = useNavigate();
  const { productId } = useParams();

  const { products = [], getProductById } = useProducts();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [isDetailsLoading, setIsDetailsLoading] = useState(true);
  const [detailsError, setDetailsError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadProduct = async () => {
      try {
        setIsDetailsLoading(true);
        setDetailsError("");

        const data = await getProductById(productId, controller.signal);

        if (!data) {
          throw new Error("Product not found");
        }

        setProduct(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setDetailsError(error.message || "Unable to load product.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsDetailsLoading(false);
        }
      }
    };

    loadProduct();

    return () => controller.abort();
  }, [productId, getProductById]);

  const nextProductId = useMemo(() => {
    if (!products.length) {
      return Number(productId) + 1;
    }

    const currentIndex = products.findIndex(
      (item) => Number(item.id) === Number(productId)
    );

    if (currentIndex === -1) {
      return products[0]?.id || Number(productId) + 1;
    }

    return products[currentIndex + 1]?.id || products[0]?.id;
  }, [products, productId]);

  if (isDetailsLoading) {
    return (
      <main className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-[#090909] text-white font-sans">
        <div className="text-center">
          <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-white/45">Loading product details...</p>
        </div>
      </main>
    );
  }

  if (detailsError || !product) {
    return (
      <main className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-[#090909] text-white font-sans">
        <div className="text-center">
          <h1 className="text-3xl font-semibold">Product not found</h1>

          <p className="mt-3 text-white/40">
            {detailsError || "Unable to load this product."}
          </p>

          <button
            onClick={() => navigate("/shop")}
            className="mt-6 rounded-2xl bg-primary px-6 py-3 font-semibold text-black"
          >
            Back to Shop
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#090909] text-white font-sans">
      <section className="mx-auto max-w-[1260px] px-5 py-10">
        <div className="mb-9 flex items-center gap-3 text-[15px] text-white/35">
          <button
            onClick={() => navigate("/shop")}
            className="flex items-center gap-2 transition hover:text-primary"
          >
            <ArrowLeft size={16} />
            Products
          </button>

          <span>/</span>
          <span>{formatCategoryTitle(product.category)}</span>
          <span>/</span>

          <span className="max-w-[240px] truncate text-white/60">
            {product.title}
          </span>
        </div>

        <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
          <div className="flex min-h-[520px] items-center justify-center rounded-[26px] bg-white p-10">
            <img
              src={product.thumbnail || product.image}
              alt={product.title}
              className="max-h-[390px] w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="mb-6 w-fit rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[13px] font-medium text-primary">
              {formatCategoryTitle(product.category)}
            </span>

            <h1 className="max-w-[620px] text-[42px] font-semibold leading-[1.15] tracking-[-0.045em] text-white">
              {product.title}
            </h1>

            <div className="mt-6 flex items-center gap-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={17}
                  fill={
                    index < Math.round(product.rating)
                      ? "currentColor"
                      : "none"
                  }
                  className={
                    index < Math.round(product.rating)
                      ? "text-yellow-400"
                      : "text-white/20"
                  }
                  strokeWidth={1.5}
                />
              ))}

              <span className="text-[15px] text-white">
                {product.rating || 4.5}
              </span>

              <span className="text-[15px] text-white/30">
                ({product.stock || 80} reviews)
              </span>
            </div>

            <div className="my-7 h-px w-full bg-white/40" />

            <h2 className="text-[42px] font-bold tracking-[-0.05em] text-primary">
              ${product.price}
            </h2>

            <div className="my-7 h-px w-full bg-white/40" />

            <p className="max-w-[620px] text-[16px] leading-8 text-white/45">
              {product.description}
            </p>

            <div className="mt-8 flex gap-3">
              <button
                onClick={() => addToCart(product)}
                className="flex h-[58px] flex-1 items-center justify-center gap-2 rounded-[16px] bg-primary text-[18px] font-semibold text-black transition hover:bg-[#b8ec00]"
              >
                <ShoppingCart size={21} />
                Add to Cart
              </button>

              <button className="flex h-[58px] w-[64px] items-center justify-center rounded-[16px] border border-white/15 text-white/45 transition hover:border-primary/40 hover:text-primary">
                <Heart size={23} />
              </button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[16px] border border-white/20 p-5 text-center">
                <Truck className="mx-auto text-primary" size={20} />
                <h3 className="mt-3 text-[13px] font-medium text-white/70">
                  Free Delivery
                </h3>
                <p className="mt-1 text-[12px] text-white/25">
                  On orders $50+
                </p>
              </div>

              <div className="rounded-[16px] border border-white/20 p-5 text-center">
                <ShieldCheck className="mx-auto text-primary" size={20} />
                <h3 className="mt-3 text-[13px] font-medium text-white/70">
                  Secure Pay
                </h3>
                <p className="mt-1 text-[12px] text-white/25">256-bit SSL</p>
              </div>

              <div className="rounded-[16px] border border-white/20 p-5 text-center">
                <RotateCcw className="mx-auto text-primary" size={20} />
                <h3 className="mt-3 text-[13px] font-medium text-white/70">
                  Easy Returns
                </h3>
                <p className="mt-1 text-[12px] text-white/25">30-day policy</p>
              </div>
            </div>

            <button
              onClick={() => navigate(`/products/${nextProductId}`)}
              className="mt-10 flex h-[52px] items-center justify-center gap-2 rounded-[16px] bg-primary text-[15px] font-semibold text-black transition hover:bg-[#b8ec00]"
            >
              Next
              <ArrowLeft size={17} className="rotate-180" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductDetailsPage;