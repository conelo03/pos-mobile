import React from "react";
import { Button, Spinner } from "@ui-kitten/components";
import { View, StyleSheet } from "react-native";

type CustomButtonProps = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  status?: "basic" | "primary" | "success" | "danger" | "warning";
  style?: any;
};

export const CustomButton: React.FC<CustomButtonProps> = ({
  label,
  onPress,
  disabled = false,
  loading = false,
  status = "primary",
  style,
}) => {
  return (
    <Button
      onPress={onPress}
      disabled={disabled || loading}
      status={status}
      accessoryLeft={loading ? LoadingIndicator : undefined}
      style={style}
    >
      {!loading ? label : ""}
    </Button>
  );
};

const LoadingIndicator = (): React.ReactElement => (
  <View style={styles.indicator}>
    <Spinner size="small" />
  </View>
);

const styles = StyleSheet.create({
  indicator: {
    justifyContent: "center",
    alignItems: "center",
  },
});
