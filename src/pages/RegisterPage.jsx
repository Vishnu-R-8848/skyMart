import React, { useMemo, useState } from "react";
import {
  Zap,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  User,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const navigate = useNavigate();
  const { registerUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    mode: "onChange",
  });

  const passwordValue = watch("password") || "";

  const passwordStrength = useMemo(() => {
    let score = 0;

    if (passwordValue.length >= 6) score++;
    if (/[A-Z]/.test(passwordValue)) score++;
    if (/[0-9]/.test(passwordValue)) score++;
    if (/[^A-Za-z0-9]/.test(passwordValue)) score++;

    if (!passwordValue) {
      return {
        label: "",
        level: 0,
        color: "bg-white/10",
        textColor: "text-white/20",
      };
    }

    if (score <= 1) {
      return {
        label: "Weak",
        level: 1,
        color: "bg-red-400",
        textColor: "text-red-400",
      };
    }

    if (score <= 3) {
      return {
        label: "Medium",
        level: 2,
        color: "bg-yellow-400",
        textColor: "text-yellow-400",
      };
    }

    return {
      label: "Strong",
      level: 3,
      color: "bg-primary",
      textColor: "text-primary",
    };
  }, [passwordValue]);

  const handleFormSubmit = (data) => {
    setFormError("");

    const result = registerUser({
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      password: data.password,
    });

    if (!result.success) {
      setFormError(result.message);
      return;
    }

    reset();
    navigate("/home");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#090909] text-white font-sans">
      {/* Background Glows */}
      <div className="absolute left-[-120px] top-[140px] h-[360px] w-[360px] rounded-full bg-primary/10 blur-[130px]" />
      <div className="absolute right-[-80px] bottom-[100px] h-[300px] w-[300px] rounded-full bg-primary/5 blur-[110px]" />

      <section className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">
        <div className="relative w-full max-w-[462px] rounded-[26px] border border-white/10 bg-[#111111]/95 px-[22px] py-[30px] shadow-[0_28px_80px_rgba(0,0,0,0.52)] sm:px-[34px] sm:py-[36px]">
          {/* Logo */}
          <div className="mb-[34px] flex items-center justify-center gap-[12px]">
            <div className="flex h-[43px] w-[43px] items-center justify-center rounded-[15px] bg-primary text-black shadow-[0_0_28px_rgba(200,244,1,0.22)]">
              <Zap size={23} fill="currentColor" strokeWidth={2.2} />
            </div>

            <h1 className="text-[27px] font-bold tracking-[-0.04em]">
              Sky<span className="text-primary">Mart</span>
            </h1>
          </div>

          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="mb-[30px]">
              <h2 className="mb-[10px] text-[26px] font-semibold leading-none tracking-[-0.035em] text-white sm:text-[27px]">
                Create account
              </h2>

              <p className="text-[15px] leading-none text-white/35">
                Enter your details to get started
              </p>
            </div>

            {formError && (
              <div className="mb-[18px] rounded-[14px] border border-red-500/35 bg-red-500/10 px-4 py-3 text-[13px] font-medium text-red-300">
                {formError}
              </div>
            )}

            <div className="flex flex-col gap-[15px]">
              {/* Name */}
              <div>
                <div className="relative flex h-[49px] items-center rounded-[16px] border border-white/10 bg-[#202020] transition-all duration-300 focus-within:border-primary/80 focus-within:bg-[#242424]">
                  <User
                    size={18}
                    className="absolute left-[15px] text-white/25"
                  />

                  <input
                    {...register("name", {
                      required: "Name is required",
                      minLength: {
                        value: 2,
                        message: "Name must be at least 2 characters",
                      },
                    })}
                    type="text"
                    placeholder="Full name"
                    className="h-full w-full rounded-[16px] bg-transparent pl-[43px] pr-[44px] text-[15px] font-normal text-white outline-none placeholder:text-white/25"
                  />
                </div>

                {errors.name && (
                  <p className="mt-[6px] pl-[6px] text-[12px] font-medium text-red-400">
                    {errors.name.message}
                  </p>
                )}
              </div>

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

                {passwordValue && (
                  <div className="mt-[10px] flex items-center gap-[10px]">
                    <div className="grid flex-1 grid-cols-3 gap-[7px]">
                      <span
                        className={`h-[4px] rounded-full ${
                          passwordStrength.level >= 1
                            ? passwordStrength.color
                            : "bg-white/10"
                        }`}
                      />
                      <span
                        className={`h-[4px] rounded-full ${
                          passwordStrength.level >= 2
                            ? passwordStrength.color
                            : "bg-white/10"
                        }`}
                      />
                      <span
                        className={`h-[4px] rounded-full ${
                          passwordStrength.level >= 3
                            ? passwordStrength.color
                            : "bg-white/10"
                        }`}
                      />
                    </div>

                    <p
                      className={`min-w-[48px] text-right text-[12px] ${passwordStrength.textColor}`}
                    >
                      {passwordStrength.label}
                    </p>
                  </div>
                )}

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
                Create Account
                <ArrowRight size={19} strokeWidth={2.4} />
              </button>
            </div>

            <div className="mt-[26px] text-center text-[14px] text-white/35">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="cursor-pointer font-semibold text-primary transition hover:underline"
              >
                Sign in
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
};

export default RegisterPage;