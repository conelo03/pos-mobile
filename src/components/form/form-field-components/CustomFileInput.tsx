import React from "react";
import { Controller, Control } from "react-hook-form";
import { Button, Text } from "@ui-kitten/components";
import { View, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";

type Props = {
  control: Control<any>;
  name: string;
  label?: string;
};

export const CustomFileInput = ({ control, name, label }: Props) => (
  <Controller
    control={control}
    name={name}
    render={({ field: { onChange, value }, fieldState: { error } }) => (
      <View style={{ marginBottom: 16 }}>
        {label && <Text category="label">{label}</Text>}
        <Button
          onPress={async () => {
            const result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              quality: 1,
            });
            if (!result.canceled) {
              onChange(result.assets[0].uri);
            }
          }}
        >
          Pilih File
        </Button>
        {value && (
          <Image source={{ uri: value }} style={{ width: 100, height: 100, marginTop: 10 }} />
        )}
        {error && <Text status="danger">{error.message}</Text>}
      </View>
    )}
  />
);
