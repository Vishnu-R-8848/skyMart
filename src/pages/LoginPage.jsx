import React, { useState } from "react";
import {
  Zap,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  Star,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const handleFormSubmit = (data) => {
    setAuthError("");
    const result = loginUser(data);

    if (!result.success) {
      setAuthError(result.message);
      return;
    }

    navigate("/home", { replace: true });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white font-sans">
      <section className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
        {/* LEFT SIDE */}
        <aside className="relative hidden overflow-hidden border-r border-white/50 lg:block">
          <div className="absolute left-[-160px] top-[250px] h-[470px] w-[470px] rounded-full bg-primary/10 blur-[140px]" />
          <div className="absolute right-[40px] bottom-[90px] h-[280px] w-[280px] rounded-full bg-primary/5 blur-[105px]" />

          {/* Logo */}
          <div className="absolute left-[90px] top-[55px] z-10 flex items-center gap-[13px]">
            <div className="flex h-[43px] w-[43px] items-center justify-center rounded-[15px] bg-primary text-black shadow-[0_0_28px_rgba(200,244,1,0.25)]">
              <Zap size={23} fill="currentColor" strokeWidth={2.2} />
            </div>

            <h1 className="text-[28px] font-bold tracking-[-0.04em]">
              Sky<span className="text-primary">Mart</span>
            </h1>
          </div>

          {/* Hero */}
          <div className="absolute left-[90px] top-[240px] z-10 w-[640px] max-w-[calc(100%-120px)]">
            <p className="mb-[25px] text-[14px] font-medium uppercase tracking-[0.22em] text-primary">
              Welcome Back
            </p>

            <h2 className="mb-[27px] text-[48px] font-semibold leading-[1.13] tracking-[-0.04em] xl:text-[52px]">
              Shop the future.
              <br />
              <span className="text-primary">Today.</span>
            </h2>

            <p className="mb-[51px] max-w-[500px] text-[17px] font-normal leading-[1.75] text-white/35">
              Thousands of products, lightning-fast delivery, and prices that
              make your wallet happy.
            </p>

            <div className="grid w-full grid-cols-3 gap-[16px]">
              <div className="flex h-[87px] flex-col items-center justify-center rounded-[17px] border border-white/70 bg-white/[0.015]">
                <h3 className="text-[22px] font-bold leading-none tracking-[-0.02em] text-primary">
                  20K+
                </h3>
                <p className="mt-[13px] text-[13px] text-white/35">
                  Products
                </p>
              </div>

              <div className="flex h-[87px] flex-col items-center justify-center rounded-[17px] border border-white/70 bg-white/[0.015]">
                <h3 className="text-[22px] font-bold leading-none tracking-[-0.02em] text-primary">
                  50K+
                </h3>
                <p className="mt-[13px] text-[13px] text-white/35">Users</p>
              </div>

              <div className="flex h-[87px] flex-col items-center justify-center rounded-[17px] border border-white/70 bg-white/[0.015]">
                <h3 className="flex items-center gap-[2px] text-[22px] font-bold leading-none tracking-[-0.02em] text-primary">
                  4.9
                  <Star size={19} fill="currentColor" strokeWidth={0} />
                </h3>
                <p className="mt-[13px] text-[13px] text-white/35">Rating</p>
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT SIDE */}
        <section className="relative flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
          <div className="absolute right-[24%] top-[24%] h-[230px] w-[230px] rounded-full bg-primary/[0.025] blur-[100px]" />

          {/* LOGIN CARD */}
          <div className="relative w-full max-w-[462px] rounded-[26px] border border-white/10 bg-[#111111]/95 px-[22px] py-[30px] shadow-[0_28px_80px_rgba(0,0,0,0.52)] sm:px-[34px] sm:py-[36px]">
            {/* Mobile Logo */}
            <div className="mb-[34px] flex items-center justify-center gap-[12px] lg:hidden">
              <div className="flex h-[43px] w-[43px] items-center justify-center rounded-[15px] bg-primary text-black shadow-[0_0_28px_rgba(200,244,1,0.22)]">
                <Zap size={23} fill="currentColor" strokeWidth={2.2} />
              </div>

              <h1 className="text-[27px] font-bold tracking-[-0.04em]">
                Sky<span className="text-primary">Mart</span>
              </h1>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <div className="mb-[34px]">
                <h2 className="mb-[10px] text-[26px] font-semibold leading-none tracking-[-0.035em] text-white sm:text-[27px]">
                  Sign in
                </h2>

                <p className="text-[15px] leading-none text-white/35">
                  Enter your credentials to continue
                </p>
              </div>

              <div className="flex flex-col gap-[15px]">
                {authError && (
                  <p
                    role="alert"
                    className="rounded-[14px] border border-red-400/20 bg-red-400/10 px-4 py-3 text-[13px] text-red-300"
                  >
                    {authError}
                  </p>
                )}

                {/* Email */}
                <div>
                  <div className="relative flex h-[49px] items-center rounded-[16px] border border-white/10 bg-[#202020] transition-all duration-300 focus-within:border-primary/80 focus-within:bg-[#242424]">
                    <Mail
                      size={18}
                      className="absolute left-[15px] text-white/25"
                    />

                    <input
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value:
                            /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Enter a valid email address",
                        },
                      })}
                      type="email"
                      placeholder="Email address"
                      className="h-full w-full rounded-[16px] bg-transparent pl-[43px] pr-[44px] text-[15px] font-normal text-white outline-none placeholder:text-white/25"
                    />
                  </div>

                  {errors.email && (
                    <p className="mt-[6px] pl-[6px] text-[12px] font-medium text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <div className="relative flex h-[49px] items-center rounded-[16px] border border-white/10 bg-[#202020] transition-all duration-300 focus-within:border-primary/80 focus-within:bg-[#242424]">
                    <Lock
                      size={18}
                      className="absolute left-[15px] text-white/25"
                    />

                    <input
                      {...register("password", {
                        required: "Password is required",
                        minLength: {
                          value: 6,
                          message: "Password must be at least 6 characters",
                        },
                      })}
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      className="h-full w-full rounded-[16px] bg-transparent pl-[43px] pr-[44px] text-[15px] font-normal text-white outline-none placeholder:text-white/25"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-[15px] flex items-center justify-center text-white/30 transition hover:text-white"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="mt-[6px] pl-[6px] text-[12px] font-medium text-red-400">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="mt-[2px] flex h-[55px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-[16px] bg-primary text-[15.5px] font-semibold text-black shadow-[0_0_24px_rgba(200,244,1,0.17)] transition-all duration-200 hover:bg-[#b8ec00] active:scale-[0.985]"
                >
                  Sign in
                  <ArrowRight size={19} strokeWidth={2.4} />
                </button>
              </div>

              <div className="mt-[26px] text-center text-[14px] text-white/35">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="cursor-pointer font-semibold text-primary transition hover:underline"
                >
                  Create one
                </button>
              </div>
            </form>
          </div>
        </section>
      </section>
    </main>
  );
};

export default LoginPage;
