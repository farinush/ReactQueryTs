import axios, { AxiosError } from "axios";
import { apiTs } from "./apiClient";
import { deleteCookie, getCookie, setCookie } from "./cookie";

type LoginPayload = {
  username: string;
  password: string;
};
type AuthResponse = {
  id: number;
  email: string;
  username: string;
  access: string;
  refresh: string;
};
export async function authLoginFetch({
  username,
  password,
}: LoginPayload): Promise<AuthResponse> {
  try {
    const { data } = await apiTs.post<AuthResponse>("/auth/login/", {
      username,
      password,
    });
    saveTokens(data.access, data.refresh);
    console.log(data.access)
    return data;
  } catch (error) {
    const axiosError = error as AxiosError;
    throw axiosError;
  }
}

type RegisterPayload = {
  email: string;
  username: string;
  password: string;
};
export async function authRegisterFetch({
  email,
  username,
  password,
}: RegisterPayload): Promise<AuthResponse> {
  try {
    const { data } = await apiTs.post<AuthResponse>("/auth/register/", {
      email,
      username,
      password,
    });
    saveTokens(data.access, data.refresh);
    return data;
  } catch (error) {
    const axiosError = error as AxiosError;
    throw axiosError;
  }
}

type RefreshResponse = {
  access: string;
};
export async function refreshTokenPost(): Promise<string> {
  const refreshToken = getCookie("refreshToken");
  if (!refreshToken) {
    throw new Error("No refresh token found");
  }
  try {
    const { data } = await axios.post<RefreshResponse>(
      `${import.meta.env.VITE_API_URL}/auth/token/refresh/`,
      { refresh: refreshToken },
    );
    setCookie("token", data.access);
    return data.access;
  } catch (error) {
    deleteCookie("token");
    deleteCookie("refreshToken");
    throw error;
  }
}

function saveTokens(access: string, refresh: string) {
 setCookie("token", access);
 setCookie("refreshToken", refresh);
}
