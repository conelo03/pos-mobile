import React, { useState } from "react";
import { Layout, Input, Button, Text } from "@ui-kitten/components";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    // Dummy register → langsung ke Home
    navigation.replace("Home");
  };

  return (
    <Layout style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text category="h4" style={{ marginBottom: 20 }}>
        Register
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
      <Button onPress={handleRegister} style={{ marginBottom: 10 }}>
        Register
      </Button>
      <Button appearance="ghost" onPress={() => navigation.goBack()}>
        Sudah punya akun? Login
      </Button>
    </Layout>
  );
}
