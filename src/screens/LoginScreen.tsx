import React, { useState } from "react";
import { Layout, Input, Button, Text } from "@ui-kitten/components";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Dummy login → langsung ke Home
    navigation.replace("Home");
  };

  return (
    <Layout style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text category="h4" style={{ marginBottom: 20 }}>
        Login
      </Text>
      <Input
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ marginBottom: 10 }}
      />
      <Input
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
        style={{ marginBottom: 10 }}
      />
      <Button onPress={handleLogin} style={{ marginBottom: 10 }}>
        Login
      </Button>
      <Button appearance="ghost" onPress={() => navigation.navigate("Register")}>
        Belum punya akun? Register
      </Button>
    </Layout>
  );
}
