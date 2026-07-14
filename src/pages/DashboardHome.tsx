import type React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const DashboardHome: React.FC = () => {
  return (
    <>
      <div className="w-[50%] p-3 mx-auto font-byekan mt-[200px] gap-x-[50px] grid grid-cols-2 text-center ">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-green-300/60 p-18  rounded-[10px] border-2 border-olive-900 hover:-translate-y-1.5 duration-150 ease-in-out transition-all hover:bg-olive-600/65 cursor-pointer"
        >
          <Link to="/dashboard/brands">
            <h1 className="text-[60px]">برند ها</h1>
          </Link>
        </motion.div>
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="bg-green-300/60 p-18  rounded-[10px] border-2 border-olive-900 hover:-translate-y-1.5 duration-150 ease-in-out transition-all hover:bg-olive-600/65 cursor-pointer"
        >
          <Link to="/dashboard/cars">
            <h1 className="text-[60px]">ماشین ها</h1>
          </Link>
        </motion.div>
      </div>
    </>
  );
};

export default DashboardHome;
