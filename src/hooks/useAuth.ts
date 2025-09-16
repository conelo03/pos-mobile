import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthResponse, login, register } from "../service/auth.service";
import { UserType } from "../interfaces/user.type";
import { useMutation } from "@tanstack/react-query";

export const useLogin = () =>
  useMutation({
    mutationFn: (payload: { username: string; password: string }) =>
      login(payload),
    onSuccess: async (data: AuthResponse) => {
      await AsyncStorage.setItem("token", data.token);
      await AsyncStorage.setItem("user", JSON.stringify(data.user));
    },
  });

export const useRegister = () =>
  useMutation({
    mutationFn: (payload: UserType) => register(payload),
    // onSuccess: async (data: AuthResponse) => {
    //   await AsyncStorage.setItem("token", data.token);
    //   await AsyncStorage.setItem("user", JSON.stringify(data.user));
    // },
  });

export const useAuth = () => {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const token = await AsyncStorage.getItem("token");
      const userData = await AsyncStorage.getItem("user");
      if (token && userData) {
        setUser(JSON.parse(userData));
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const handleLogin = async (username: string, password: string) => {
    const payload = {
      username,
      password,
    };
    const res = await login(payload);
    await AsyncStorage.setItem("token", res.token);
    await AsyncStorage.setItem("user", JSON.stringify(res.user));
    setUser(res.user);
  };

  const handleRegister = async (payload: UserType) => {
    await register(payload);
  };

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
    setUser(null);
  };

  return { user, loading, handleLogin, handleRegister, logout };
};
