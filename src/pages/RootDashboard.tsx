import type React from "react";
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
  const textStroke = {
    textShadow:
      "-1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff",
  };
  return (
    <div
      dir="rtl"
      style={{ backgroundImage: `url(${car})` }}
      className="p-3 h-screen bg-center"
    >
      <div className="bg-zinc-800/50 p-2 flex h-[880px]">
        <motion.aside
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 300 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-64 mt-[50px] rounded-[10px] h-[600px] border border-2 border-white-900 bg-green-200/80 p-5"
        >
          <nav className="flex flex-col gap-y-8 mt-12.5 text-[18px] text-green-800 font-bold font-byekan">
            <NavLink
              className="flex gap-x-[10px] text-[20px] items-center"
              to="/dashboard"
            >
              <CiShop />
              <span className="text-[18px]" style={textStroke}>
                خانه
              </span>
            </NavLink>
            <NavLink
              className="flex gap-x-[10px] text-[20px] items-center"
              to="brands"
            >
              <CiViewList />
              <span className="text-[18px]" style={textStroke}>
                لیست برندها
              </span>
            </NavLink>
            <NavLink
              className="flex gap-x-[10px] text-[20px] items-center"
              to="cars"
            >
              <CiShoppingCart />
              <span className="text-[18px]" style={textStroke}>
                لیست ماشین ها
              </span>
            </NavLink>
            <NavLink
              className="flex gap-x-[10px] text-[20px] items-center"
              to=""
            >
              <CiUser />
              <span className="text-[18px]" style={textStroke}>
                مشتریان
              </span>
            </NavLink>
            <NavLink
              className="flex gap-x-[10px] text-[20px] items-center"
              to=""
            >
              <CiMemoPad />
              <span className="text-[18px]" style={textStroke}>
                Rent
              </span>
            </NavLink>
            <NavLink
              className="flex gap-x-[10px] text-[20px] items-center"
              to=""
            >
              <CiDiscount1 />
              <span className="text-[18px]" style={textStroke}>
                Discount campain
              </span>
            </NavLink>
            <button
              onClick={logout}
              className="flex gap-x-[10px] text-[20px] mt-[100px] items-center"
            >
              <CiLogin />
              <span className="text-[17px]">خروج از حساب کاربری</span>
            </button>
          </nav>
        </motion.aside>
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default RootDashboard;
