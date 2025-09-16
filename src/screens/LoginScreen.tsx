import React from "react";
import { Layout, Button, Text } from "@ui-kitten/components";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useLogin } from "../hooks/useAuth";
import HookForm, { FieldConfig } from "../components/form/HookForm";
import * as yup from "yup";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const loginMutation = useLogin();

  const schema = yup.object({
    username: yup.string().required(),
    password: yup.string().required(),
  });

  const fields: FieldConfig[] = [
    { type: "text", name: "username", label: "Username", placeholder: "Username" },
    { type: "password", name: "password", label: "Password", placeholder: "password" },
  ];

  const onSubmit = (data: any) => {
    loginMutation.mutate(data, {
      onSuccess: () => {
        navigation.replace("Home");
      },
    });
  };

  return (
    <Layout style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text category="h4" style={{ marginBottom: 20, textAlign: "center" }}>
        Login
      </Text>
      <HookForm
        fields={fields}
        schema={schema}
        defaultValues={{ username: "", password: "" }}
        onSubmit={onSubmit}
        // onCancel={() => console.log("Cancel")}
        submitLabel="Login"
        cancelLabel="Cancel"
        disabled={false}
        loading={loginMutation.isPending}
      />
      <Button appearance="ghost" onPress={() => navigation.navigate("Register")}>
        Belum punya akun? Register
      </Button>
    </Layout>
  );
}
