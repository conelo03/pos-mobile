import React, { useEffect } from "react";
import { Layout, Spinner } from "@ui-kitten/components";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AuthLoadingScreen({ navigation }: any) {
  useEffect(() => {
    const checkAuth = async () => {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        navigation.replace("Home");
      } else {
        navigation.replace("Login");
      }
    };
    checkAuth();
  }, []);

  return (
    <Layout style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Spinner />
    </Layout>
  );
}
