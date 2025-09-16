import React from "react";
import { Layout, Text, Button } from "@ui-kitten/components";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  return (
    <Layout style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text category="h3" style={{ marginBottom: 20 }}>
        Selamat Datang di Home 🎉
      </Text>
      <Button onPress={() => navigation.replace("Login")}>Logout</Button>
    </Layout>
  );
}
