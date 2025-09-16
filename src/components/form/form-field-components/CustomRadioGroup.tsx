import React from "react";
import { Controller, Control } from "react-hook-form";
import { Radio, RadioGroup, Text } from "@ui-kitten/components";
import { View } from "react-native";

type Props = {
  control: Control<any>;
  name: string;
  label?: string;
  options: string[];
};

export const CustomRadioGroup = ({ control, name, label, options }: Props) => (
  <Controller
    control={control}
    name={name}
    render={({ field: { onChange, value }, fieldState: { error } }) => (
      <View style={{ marginBottom: 16 }}>
        {label && <Text category="label">{label}</Text>}
        <RadioGroup
          selectedIndex={options.indexOf(value)}
          onChange={(index) => onChange(options[index])}
        >
          {options.map((opt, i) => (
            <Radio key={i}>{opt}</Radio>
          ))}
        </RadioGroup>
        {error && <Text status="danger">{error.message}</Text>}
      </View>
    )}
  />
);
