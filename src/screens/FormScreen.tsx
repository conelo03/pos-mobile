import React from "react";
import HookForm, { FieldConfig } from "../components/form/HookForm";
import { RootStackParamList } from "../../App";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type Props = NativeStackScreenProps<RootStackParamList, "Form">;

const fields: FieldConfig[] = [
  { type: "text", name: "name", label: "Nama", placeholder: "Masukkan nama" },
  { type: "email", name: "email", label: "Email", placeholder: "Masukkan email" },
  { type: "password", name: "password", label: "Password", placeholder: "Masukkan password" },
  { type: "date", name: "birthdate", label: "Tanggal Lahir" },
  {
    type: "select", name: "role", label: "Role", options: [
      { label: "Admin", value: "admin" },
      { label: "Kasir", value: "kasir" },
      { label: "Manager", value: "manager" },
    ]
  },
  { type: "checkbox", name: "terms", label: "Setuju syarat & ketentuan" },
];

export default function FormScreen({ navigation }: Props) {
  return (
    <HookForm
      fields={fields}
      defaultValues={{ name: "John Doe", terms: true }}
      onSubmit={(data) => console.log("Submit data:", data)}
      onCancel={() => console.log("Cancel")}
      submitLabel="Save"
      cancelLabel="Cancel"
      disabled={false}
      loading={false}
    />
  );
}
