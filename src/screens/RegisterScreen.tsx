import React, { useState } from "react";
import { Layout, Input, Button, Text } from "@ui-kitten/components";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useRegister } from "../hooks/useAuth";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const registerMutation = useRegister();

  const onRegister = () => {
    const payload = {
      name,
      email,
      username,
      password,
      role: 'customer'
    }
    registerMutation.mutate(payload, {
      onSuccess: () => {
        navigation.replace("Login");
      },
    });
  };

  return (
    <Layout style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text category="h4" style={{ marginBottom: 20 }}>
        Register
      </Text>
      <Input
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ marginBottom: 10 }}
      />
      <Input
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={{ marginBottom: 10 }}
      />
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
      <Button onPress={onRegister} disabled={registerMutation.isPending} style={{ marginBottom: 10 }}>
        {registerMutation.isPending ? "Loading..." : "Register"}
      </Button>
      <Button appearance="ghost" onPress={() => navigation.goBack()}>
        Sudah punya akun? Login
      </Button>
    </Layout>
  );
}
