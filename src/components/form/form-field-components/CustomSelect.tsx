import React from "react";
import { Controller, Control } from "react-hook-form";
import { Select, SelectItem, IndexPath, Text } from "@ui-kitten/components";
import { View } from "react-native";

type Option = { label: string; value: string };

type Props = {
  control: Control<any>;
  name: string;
  label?: string;
  options: Option[];
};

export const CustomSelect = ({ control, name, label, options }: Props) => (
  <Controller
    control={control}
    name={name}
    render={({ field: { onChange, value }, fieldState: { error } }) => {
      const selectedIndex = options.findIndex((o) => o.value === value);

      const handleSelect = (index: IndexPath | IndexPath[]) => {
        // pastikan single select → ambil IndexPath saja
        const selected = Array.isArray(index) ? index[0] : index;
        onChange(options[selected.row].value);
      };

      return (
        <View style={{ marginBottom: 16 }}>
          {label && <Text category="label">{label}</Text>}
          <Select
            selectedIndex={new IndexPath(selectedIndex >= 0 ? selectedIndex : 0)}
            value={options[selectedIndex]?.label}
            onSelect={handleSelect}
          >
            {options.map((o, i) => (
              <SelectItem key={i} title={o.label} />
            ))}
          </Select>
          {error && <Text status="danger">{error.message}</Text>}
        </View>
      );
    }}
  />
);
