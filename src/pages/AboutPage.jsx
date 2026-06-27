import React from "react";
import {
  ArrowRight,
  HeartHandshake,
  Package,
  ShieldCheck,
  Star,
  Truck,
  UsersRound,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router";
import { useProducts } from "../context/ProductContext.jsx";

const stats = [
  {
    icon: Package,
    value: "20K+",
    label: "Products",
  },
  {
    icon: UsersRound,
    value: "50K+",
    label: "Happy Customers",
  },
  {
    icon: Star,
    value: "4.9",
    label: "Avg. Rating",
  },
  {
    icon: Truck,
    value: "99%",
    label: "On-time Delivery",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Trust",
    description:
      "Every product is verified for quality and authenticity before listing.",
  },
  {
    icon: Truck,
    title: "Speed",
    description:
      "We obsess over delivery times so your orders arrive when promised.",
  },
  {
    icon: HeartHandshake,
    title: "Community",
    description:
      "Built around real customer feedback, not just business metrics.",
  },
  {
    icon: Star,
    title: "Quality",
    description:
      "We curate the best — no filler, no junk, just great products.",
  },
];

const team = [
  {
    name: "Aryan Shah",
    role: "Founder & CEO",
    initial: "A",
    color: "bg-primary text-black",
  },
  {
    name: "Priya Mehta",
    role: "Head of Product",
    initial: "P",
    color: "bg-blue-500 text-white",
  },
  {
    name: "Rohan Verma",
    role: "Lead Engineer",
    initial: "R",
    color: "bg-purple-500 text-white",
  },
  {
    name: "Sneha Kapoor",
    role: "Design Director",
    initial: "S",
    color: "bg-rose-500 text-white",
  },
];

const AboutPage = () => {
  const navigate = useNavigate();
  const { totalProducts = 0 } = useProducts();

  return (
    <main className="min-h-screen bg-[#090909] text-white font-sans">
      <section className="mx-auto max-w-[1260px] px-5 py-14">
        {/* HERO */}
        <section className="flex flex-col items-center text-center">
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-[22px] bg-primary text-black shadow-[0_0_35px_rgba(200,244,1,0.25)]">
            <Zap size={36} fill="currentColor" strokeWidth={2.3} />
          </div>

          <h1 className="mt-9 text-[50px] font-semibold leading-none tracking-[-0.055em] sm:text-[60px]">
            About <span className="text-primary">SkyMart</span>
          </h1>

          <p className="mt-8 max-w-[720px] text-[18px] leading-8 text-white/35">
            SkyMart is a next-generation e-commerce platform built to make
            online shopping fast, fair, and enjoyable — for everyone.
          </p>
        </section>

        {/* STATS */}
        <section className="mx-auto mt-16 grid max-w-[920px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.label}
                className="rounded-[18px] border border-white/70 bg-white/[0.015] px-6 py-6 text-center transition hover:border-primary/60"
              >
                <Icon className="mx-auto text-primary" size={23} />

                <h2 className="mt-5 text-[28px] font-semibold leading-none tracking-[-0.05em]">
                  {item.label === "Products" && totalProducts > 0
                    ? `${totalProducts}+`
                    : item.value}
                </h2>

                <p className="mt-3 text-[13px] text-white/30">{item.label}</p>
              </article>
            );
          })}
        </section>

        {/* STORY */}
        <section className="mx-auto mt-16 max-w-[920px] rounded-[24px] border border-white/70 bg-white/[0.015] p-8 sm:p-10">
          <h2 className="text-[28px] font-semibold tracking-[-0.045em]">
            Our Story
          </h2>

          <div className="mt-7 space-y-6 text-[15px] leading-8 text-white/42">
            <p>
              SkyMart started in 2022 as a small side project — two engineers
              tired of bloated, slow e-commerce experiences. We asked ourselves:
              what if shopping online was actually{" "}
              <span className="italic text-white/60">enjoyable?</span>
            </p>

            <p>
              Three years later, SkyMart serves over 50,000 customers across the
              country. We stock electronics, fashion, jewelry, and everyday
              essentials — all at prices that don&apos;t require a second
              mortgage.
            </p>

            <p>
              We&apos;re still the same team at heart: obsessed with speed,
              transparency, and making you feel good about every purchase you
              make here.
            </p>
          </div>
        </section>

        {/* VALUES */}
        <section className="mx-auto mt-16 max-w-[920px]">
          <h2 className="text-center text-[30px] font-semibold tracking-[-0.045em]">
            What We Stand For
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-[18px] border border-white/70 bg-white/[0.015] p-6 transition hover:border-primary/60"
                >
                  <div className="flex gap-5">
                    <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[13px] bg-primary/10 text-primary">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="text-[18px] font-semibold tracking-[-0.025em]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-[15px] leading-7 text-white/35">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* TEAM */}
        <section className="mx-auto mt-16 max-w-[920px]">
          <h2 className="text-center text-[30px] font-semibold tracking-[-0.045em]">
            Meet the Team
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <article
                key={member.name}
                className="rounded-[18px] border border-white/70 bg-white/[0.015] p-6 text-center transition hover:border-primary/60"
              >
                <div
                  className={`mx-auto flex h-[52px] w-[52px] items-center justify-center rounded-[14px] text-[22px] font-semibold ${member.color}`}
                >
                  {member.initial}
                </div>

                <h3 className="mt-5 text-[16px] font-semibold text-white/80">
                  {member.name}
                </h3>

                <p className="mt-1 text-[13px] text-white/28">{member.role}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto mt-16 max-w-[920px] rounded-[24px] border border-primary/25 bg-white/[0.015] px-6 py-10 text-center">
          <h2 className="text-[30px] font-semibold tracking-[-0.045em]">
            Ready to shop?
          </h2>

          <p className="mt-5 text-[15px] text-white/35">
            Explore thousands of products at unbeatable prices.
          </p>

          <button
            onClick={() => navigate("/shop")}
            className="mt-8 inline-flex h-[56px] items-center gap-3 rounded-[16px] bg-primary px-9 text-[17px] font-semibold text-black transition hover:bg-[#b8ec00] active:scale-[0.98]"
          >
            Browse Products
            <ArrowRight size={19} />
          </button>
        </section>
      </section>
    </main>
  );
};

export default AboutPage;
