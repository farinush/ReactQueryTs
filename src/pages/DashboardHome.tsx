import type React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const DashboardHome: React.FC = () => {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4 md:p-8">
      <div className="grid w-full max-w-4xl grid-cols-1 gap-5 text-center md:grid-cols-2 md:gap-10">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="cursor-pointer rounded-[14px] border-2 border-olive-900 bg-green-300/60 p-8 shadow-lg transition-all duration-150 hover:-translate-y-1.5 hover:bg-olive-600/65 md:p-12"
        >
          <Link to="/dashboard/brands">
            <h1 className="text-3xl md:text-5xl">برند ها</h1>
          </Link>
        </motion.div>

        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="cursor-pointer rounded-[14px] border-2 border-olive-900 bg-green-300/60 p-8 shadow-lg transition-all duration-150 hover:-translate-y-1.5 hover:bg-olive-600/65 md:p-12"
        >
          <Link to="/dashboard/cars">
            <h1 className="text-3xl md:text-5xl">ماشین ها</h1>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardHome;
