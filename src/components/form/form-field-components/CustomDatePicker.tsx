import React, { useState } from "react";
import { Controller, Control } from "react-hook-form";
import { View, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Input, Text } from "@ui-kitten/components";

type Props = {
  control: Control<any>;
  name: string;
  label?: string;
  mode?: "date" | "time";
};

export const CustomDatePicker = ({ control, name, label, mode = "date" }: Props) => {
  const [show, setShow] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={{ marginBottom: 16 }}>
          {label && <Text category="label">{label}</Text>}
          <Input
            value={value ? new Date(value).toLocaleString() : ""}
            placeholder={`Pilih ${mode}`}
            onFocus={() => setShow(true)}
          />
          {show && (
            <DateTimePicker
              value={value ? new Date(value) : new Date()}
              mode={mode}
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={(_, selectedDate) => {
                setShow(Platform.OS === "ios");
                if (selectedDate) {
                  onChange(selectedDate.toISOString());
                }
              }}
            />
          )}
          {error && <Text status="danger">{error.message}</Text>}
        </View>
      )}
    />
  );
};
