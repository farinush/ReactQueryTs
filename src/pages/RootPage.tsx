import type React from "react";
import carblack from "../assets/carblack.png";
import carsvg from "../assets/car-with-luggage-svgrepo-com.png";
import { NavLink, useSearchParams } from "react-router-dom";
import { useLogin, useSignup } from "../Hooks/useAuth";

const RootPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") === "signup" ? "signup" : "login";
  const { mutate } = useLogin();
  const { mutate: signupmutate } = useSignup();
  function handleSubmitLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const username = fd.get("username") as string;
    const password = fd.get("password") as string;
    mutate({ username, password });
  }
  function handleSubmitSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = fd.get("email") as string;
    const username = fd.get("username") as string;
    const password = fd.get("password") as string;
    signupmutate({ email, username, password });
  }
  return (
    <div
      style={{ backgroundImage: `url(${carblack})` }}
      className="w-full h-screen bg-cover  bg-center p-2"
    >
      <div className="w-full h-[900px] flex justify-end bg-zinc-800/50 p-3">
        <div className="border font-byekan  border-white w-[30%] mx-25 h-125 rounded-[10px] bg-zinc-700/65 p-5 mt-[170px]">
          <h1 className="text-white text-center text-[25px]">
            ورود به داشبورد
          </h1>
          {mode === "login" && (
            <form className="mt-5" onSubmit={handleSubmitLogin}>
              <div className="flex flex-col justify-center items-center gap-y-[10px] text-white">
                <label htmlFor="username">نام کاربری</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="border border-white rounded-[8px] w-[70%]"
                />
              </div>
              <div className="flex flex-col justify-center items-center gap-y-[10px] text-white mt-[20px]">
                <label htmlFor="password">پسوورد</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="border border-white rounded-[8px] w-[70%]"
                />
              </div>
              <div className="flex gap-x-[20px] justify-center text-[20px] mt-[50px] text-zinc-900">
                <NavLink
                  to="/?mode=signup"
                  className="w-fit h-fit px-12 border border-white bg-white/80 rounded-[8px]"
                >
                  ثبت نام
                </NavLink>
                <button
                  type="submit"
                  className="w-fit h-fit px-5 border border-white bg-white/50 rounded-[8px]"
                >
                  ورود
                </button>
              </div>
              <div className="text-yellow-100 text-center mt-[7px]">
                آیا قبلا ثبت نام نکرده اید؟ دکمه{" "}
                <span className="text-red-400">ثبت نام</span> را کلیک کنید.
              </div>
              <img
                src={carsvg}
                alt=""
                className="w-[100px] h-[100px] block mx-auto mt-[15px]"
              />
            </form>
          )}
          {mode === "signup" && (
            <form className="mt-5" onSubmit={handleSubmitSignup}>
              <div className="flex flex-col justify-center items-center gap-y-[10px] text-white">
                <label htmlFor="email">ایمیل</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="border border-white rounded-[8px] w-[70%]"
                />
              </div>
              <div className="flex flex-col justify-center items-center gap-y-[10px] text-white">
                <label htmlFor="username">نام کاربری</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="border border-white rounded-[8px] w-[70%]"
                />
              </div>
              <div className="flex flex-col justify-center items-center gap-y-[10px] text-white mt-[20px]">
                <label htmlFor="password">پسوورد</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="border border-white rounded-[8px] w-[70%]"
                />
              </div>
              <div className="flex gap-x-[20px] justify-center text-[20px] mt-[50px] text-zinc-900">
                <NavLink
                  to="/?mode=login"
                  className="w-fit h-fit px-12 border border-white bg-white/80 rounded-[8px]"
                >
                  صفحه لاگین
                </NavLink>
                <button
                  type="submit"
                  className="w-fit h-fit px-2 border border-white bg-white/50 rounded-[8px]"
                >
                  تایید اطلاعات
                </button>
              </div>
              <img
                src={carsvg}
                alt=""
                className="w-[100px] h-[100px] block mx-auto mt-[15px]"
              />
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default RootPage;
