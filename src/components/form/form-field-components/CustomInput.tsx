import React from "react";
import { Controller, Control } from "react-hook-form";
import { Input, Text } from "@ui-kitten/components";
import { View } from "react-native";

type CustomInputProps = {
  control: Control<any>;         // control dari RHF
  name: string;                  // nama field
  label?: string;                // label di atas input
  placeholder?: string;          // placeholder
  secureTextEntry?: boolean;     // buat password
  defaultValue?: string;
};

export const CustomInput = ({
  control,
  name,
  label,
  placeholder,
  secureTextEntry = false,
  defaultValue = "",
}: CustomInputProps) => {
  return (
    <Controller
      control={control}
      name={name}
      defaultValue={defaultValue}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <View style={{ marginBottom: 16 }}>
          {label && <Text category="label" style={{ marginBottom: 4 }}>{label}</Text>}

          <Input
            placeholder={placeholder}
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            secureTextEntry={secureTextEntry}
            status={error ? "danger" : "basic"}
          />

          {error && (
            <Text status="danger" category="c1" style={{ marginTop: 4 }}>
              {error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
};
