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
      className="min-h-screen w-full bg-cover bg-center p-3 sm:p-5"
    >
      <div className="flex min-h-screen items-center justify-center bg-zinc-800/50 p-3 sm:p-6">
        <div className="w-full max-w-md rounded-[16px] border border-white/70 bg-zinc-700/70 p-4 shadow-2xl backdrop-blur-sm sm:p-6">
          <h1 className="text-center text-2xl font-bold text-white">
            ورود به داشبورد
          </h1>

          {mode === "login" && (
            <form className="mt-5" onSubmit={handleSubmitLogin}>
              <div className="flex flex-col items-center gap-y-2 text-white">
                <label htmlFor="username">نام کاربری</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="w-full rounded-[8px] border border-white bg-white/10 px-3 py-2 text-white outline-none transition focus:border-cyan-300"
                />
              </div>

              <div className="mt-5 flex flex-col items-center gap-y-2 text-white">
                <label htmlFor="password">پسوورد</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="w-full rounded-[8px] border border-white bg-white/10 px-3 py-2 text-white outline-none transition focus:border-cyan-300"
                />
              </div>

              <div className="mt-8 flex flex-col gap-3 text-[18px] text-zinc-900 sm:flex-row sm:justify-center">
                <NavLink
                  to="/?mode=signup"
                  className="rounded-[8px] border border-white bg-white/80 px-5 py-2 text-center"
                >
                  ثبت نام
                </NavLink>
                <button
                  type="submit"
                  className="rounded-[8px] border border-white bg-white/50 px-5 py-2"
                >
                  ورود
                </button>
              </div>

              <div className="mt-4 text-center text-sm text-yellow-100">
                آیا قبلا ثبت نام نکرده اید؟ دکمه{" "}
                <span className="text-red-400">ثبت نام</span> را کلیک کنید.
              </div>

              <img src={carsvg} alt="" className="mx-auto mt-5 h-20 w-20" />
            </form>
          )}

          {mode === "signup" && (
            <form className="mt-5" onSubmit={handleSubmitSignup}>
              <div className="flex flex-col items-center gap-y-2 text-white">
                <label htmlFor="email">ایمیل</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full rounded-[8px] border border-white bg-white/10 px-3 py-2 text-white outline-none transition focus:border-cyan-300"
                />
              </div>

              <div className="mt-4 flex flex-col items-center gap-y-2 text-white">
                <label htmlFor="username">نام کاربری</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="w-full rounded-[8px] border border-white bg-white/10 px-3 py-2 text-white outline-none transition focus:border-cyan-300"
                />
              </div>

              <div className="mt-4 flex flex-col items-center gap-y-2 text-white">
                <label htmlFor="password">پسوورد</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="w-full rounded-[8px] border border-white bg-white/10 px-3 py-2 text-white outline-none transition focus:border-cyan-300"
                />
              </div>

              <div className="mt-8 flex flex-col gap-3 text-[18px] text-zinc-900 sm:flex-row sm:justify-center">
                <NavLink
                  to="/?mode=login"
                  className="rounded-[8px] border border-white bg-white/80 px-5 py-2 text-center"
                >
                  صفحه لاگین
                </NavLink>
                <button
                  type="submit"
                  className="rounded-[8px] border border-white bg-white/50 px-5 py-2"
                >
                  تایید اطلاعات
                </button>
              </div>

              <img src={carsvg} alt="" className="mx-auto mt-5 h-20 w-20" />
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default RootPage;
