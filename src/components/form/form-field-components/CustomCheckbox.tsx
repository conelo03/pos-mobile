import React from "react";
import { Controller, Control } from "react-hook-form";
import { CheckBox, Text } from "@ui-kitten/components";
import { View } from "react-native";

type Props = {
  control: Control<any>;
  name: string;
  label: string;
};

export const CustomCheckbox = ({ control, name, label }: Props) => (
  <Controller
    control={control}
    name={name}
    render={({ field: { onChange, value }, fieldState: { error } }) => (
      <View style={{ marginBottom: 16 }}>
        <CheckBox checked={!!value} onChange={onChange}>
          {label}
        </CheckBox>
        {error && <Text status="danger">{error.message}</Text>}
      </View>
    )}
  />
);
