import React from "react";
import { Layout, Text, Button } from "@ui-kitten/components";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useAuth } from "../hooks/useAuth";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { user, logout } = useAuth();

  const onLogout = async () => {
    try {
      await logout();
      navigation.replace("Login");
    } catch (err) {
      console.log("Login error:", err);
    }
  };

  return (
    <Layout style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text category="h3" style={{ marginBottom: 20 }}>
        Selamat Datang, {user?.name}
      </Text>
      <Button onPress={onLogout}>Logout</Button>
    </Layout>
  );
}
