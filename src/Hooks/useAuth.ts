import { useMutation } from "@tanstack/react-query";
import { authLoginFetch, authRegisterFetch } from "../Api/auth";
import { useNavigate } from "react-router-dom";
import { queryClient } from "../utils/queryClient";
import { deleteCookie } from "../Api/cookie";
interface TypeLogin {
  username: string;
  password: string;
}
interface TypeSignup {
  email: string;
  username: string;
  password: string;
}
export function useLogin() {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: ({ username, password }: TypeLogin) =>
      authLoginFetch({ username, password }),
    onSuccess: () => {
      navigate("/dashboard");
    },
  });
}
export function useSignup() {
  const navigate = useNavigate();
  return useMutation({
    mutationFn: ({ email, username, password }: TypeSignup) =>
      authRegisterFetch({ email, username, password }),
    onSuccess: () => {
      navigate("/dashboard");
    },
  });
}
export function useLogout() {
  const navigate = useNavigate();
   return () => {
     deleteCookie("token");
     deleteCookie("refreshToken");
     queryClient.clear();
     navigate("/");
   };
}
