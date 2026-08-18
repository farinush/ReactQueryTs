import type React from "react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import car from "../assets/car.png";
import { motion } from "framer-motion";
import {
  CiDiscount1,
  CiLogin,
  CiMemoPad,
  CiShop,
  CiShoppingCart,
  CiUser,
  CiViewList,
} from "react-icons/ci";
import { useLogout } from "../Hooks/useAuth";

const RootDashboard: React.FC = () => {
  const logout = useLogout();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const textStroke = {
    textShadow:
      "-1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff",
  };

  const navItems = [
    { to: "/dashboard", label: "خانه", icon: CiShop },
    { to: "brands", label: "لیست برندها", icon: CiViewList },
    { to: "cars", label: "لیست ماشین ها", icon: CiShoppingCart },
    { to: "", label: "مشتریان", icon: CiUser },
    { to: "", label: "Rent", icon: CiMemoPad },
    { to: "", label: "Discount campain", icon: CiDiscount1 },
  ];

  const navContent = (
    <nav className="flex flex-col gap-3 text-[18px] font-bold text-green-800 md:mt-10 md:gap-4">
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={label}
          className="flex items-center gap-2 rounded-lg px-2 py-2 text-[16px] transition hover:bg-white/20 md:text-[18px]"
          to={to}
          onClick={() => setIsMenuOpen(false)}
        >
          <Icon />
          <span style={textStroke}>{label}</span>
        </NavLink>
      ))}

      <button
        onClick={logout}
        className="mt-2 flex items-center gap-2 rounded-lg px-2 py-2 text-[16px] text-left md:mt-auto md:text-[17px]"
      >
        <CiLogin />
        <span>خروج از حساب کاربری</span>
      </button>
    </nav>
  );

  return (
    <div
      dir="rtl"
      style={{ backgroundImage: `url(${car})` }}
      className="min-h-screen bg-cover bg-center p-3 sm:p-5"
    >
      <div className="flex min-h-screen flex-col gap-4 bg-zinc-800/50 p-3 md:flex-row md:p-4">
        <motion.aside
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="hidden w-72 rounded-xl border-2 border-white/80 bg-green-200/80 p-4 shadow-lg md:block md:mt-12 md:p-5"
        >
          {navContent}
        </motion.aside>

        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="mb-3 w-full rounded-xl border border-white/70 bg-green-200/80 px-4 py-3 text-right text-lg font-bold text-green-900 shadow-md"
          >
            منو داشبورد
          </button>

          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-white/70 bg-green-200/80 p-3 shadow-lg"
            >
              {navContent}
            </motion.div>
          )}
        </div>

        <main className="min-w-0 flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default RootDashboard;
