import React from "react";
import { NavLink } from "react-router";
import { Zap } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white bg-[#090909] px-5 py-8 font-sans text-white">
      <div className="mx-auto flex flex-col max-w-[1260px]  items-center justify-center gap-5 text-center  md:text-left">
        <p className="text-primary">skyMart</p>
        <p className="text-[13px] text-white/30 text-center ">
          © {currentYear} SkyMart • Built with React + Context API
        </p>
      </div>
    </footer>
  );
};

export default Footer;
