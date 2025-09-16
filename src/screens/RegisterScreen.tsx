import React from "react";
import { Layout, Button, Text } from "@ui-kitten/components";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useRegister } from "../hooks/useAuth";
import HookForm, { FieldConfig } from "../components/form/HookForm";
import { UserType } from "../interfaces/user.type";
import * as yup from "yup";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

export default function RegisterScreen({ navigation }: Props) {
  const registerMutation = useRegister();

  const schema = yup.object({
    name: yup.string().required(),
    username: yup.string().required(),
    email: yup.string().email().required(),
    password: yup.string().required()
  });

  const fields: FieldConfig[] = [
    { type: "text", name: "name", label: "Name", placeholder: "Name" },
    { type: "text", name: "username", label: "Username", placeholder: "Username" },
    { type: "email", name: "email", label: "Email", placeholder: "Email" },
    { type: "password", name: "password", label: "Password", placeholder: "password" },
  ];

  const onSubmit = (data: UserType) => {
    const payload = {
      ...data,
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
      <Text category="h4" style={{ marginBottom: 20, textAlign: "center" }}>
        Register
      </Text>
      <HookForm
        fields={fields}
        schema={schema}
        defaultValues={{ username: "", password: "" }}
        onSubmit={onSubmit}
        // onCancel={() => console.log("Cancel")}
        submitLabel="Register"
        cancelLabel="Cancel"
        disabled={false}
        loading={registerMutation.isPending}
      />
      <Button appearance="ghost" onPress={() => navigation.goBack()}>
        Sudah punya akun? Login
      </Button>
    </Layout>
  );
}
