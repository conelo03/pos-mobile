import React, { useState } from "react";
import { Layout, Input, Button, Text } from "@ui-kitten/components";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useAuth, useLogin } from "../hooks/useAuth";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const loginMutation = useLogin();

  const onLogin = () => {
    loginMutation.mutate({ username, password }, {
      onSuccess: () => {
        navigation.replace("Home");
      },
    });
  };

  return (
    <Layout style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text category="h4" style={{ marginBottom: 20 }}>
        Login
      </Text>
      <Input
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={{ marginBottom: 10 }}
      />
      <Input
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
        style={{ marginBottom: 10 }}
      />
      <Button onPress={onLogin} disabled={loginMutation.isPending} style={{ marginBottom: 10 }}>
        {loginMutation.isPending ? "Loading..." : "Login"}
      </Button>
      <Button appearance="ghost" onPress={() => navigation.navigate("Register")}>
        Belum punya akun? Register
      </Button>
    </Layout>
  );
}
