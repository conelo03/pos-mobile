import React, { useEffect, useRef } from "react";
import { Layout } from "@ui-kitten/components";
import { useForm, FieldValues, DefaultValues } from "react-hook-form";
import { View, ScrollView } from "react-native";
import { CustomInput } from "./form-field-components/CustomInput";
import { CustomDatePicker } from "./form-field-components/CustomDatePicker";
import { CustomSelect } from "./form-field-components/CustomSelect";
import { CustomCheckbox } from "./form-field-components/CustomCheckbox";
import { CustomRadioGroup } from "./form-field-components/CustomRadioGroup";
import { CustomFileInput } from "./form-field-components/CustomFileInput";
import { CustomButton } from "../ui/CustomButton";
import { yupResolver } from "@hookform/resolvers/yup";

export type FieldOption = { label: string; value: string };

export type FieldConfig = {
  type: "text" | "email" | "password" | "date" | "select" | "checkbox" | "radio" | "file";
  name: string;
  label?: string;
  placeholder?: string;
  options?: FieldOption[] | string[];
};

type DynamicFormProps<T extends FieldValues> = {
  fields: FieldConfig[];
  onSubmit: (data: T) => void;
  onCancel?: () => void;
  submitLabel?: string;
  cancelLabel?: string;
  disabled?: boolean;
  loading?: boolean;
  defaultValues?: DefaultValues<T>;
  schema?: any;
};

const HookForm = <T extends FieldValues>({
  fields,
  onSubmit,
  onCancel,
  submitLabel = "Submit",
  cancelLabel = "Cancel",
  disabled = false,
  loading = false,
  defaultValues,
  schema,
}: DynamicFormProps<T>) => {
  const { control, handleSubmit, reset } = useForm<any>({
    resolver: schema ? yupResolver(schema) : undefined,
    defaultValues
  });

  const prevDefaults = useRef<DefaultValues<T> | null>(null);

  useEffect(() => {
    if (defaultValues && JSON.stringify(prevDefaults.current) !== JSON.stringify(defaultValues)) {
      reset(defaultValues);
      prevDefaults.current = defaultValues;
    }
  }, [defaultValues, reset])

  const renderField = (field: FieldConfig) => {
    switch (field.type) {
      case "text":
      case "email":
      case "password":
        return (
          <CustomInput
            key={field.name}
            control={control}
            name={field.name}
            label={field.label}
            placeholder={field.placeholder}
            secureTextEntry={field.type === "password"}
          />
        );
      case "date":
        return <CustomDatePicker key={field.name} control={control} name={field.name} label={field.label} />;
      case "select":
        return (
          <CustomSelect
            key={field.name}
            control={control}
            name={field.name}
            label={field.label}
            options={field.options as FieldOption[]}
          />
        );
      case "checkbox":
        return <CustomCheckbox key={field.name} control={control} name={field.name} label={field.label || ""} />;
      case "radio":
        return (
          <CustomRadioGroup
            key={field.name}
            control={control}
            name={field.name}
            label={field.label}
            options={field.options as string[]}
          />
        );
      case "file":
        return <CustomFileInput key={field.name} control={control} name={field.name} label={field.label} />;
      default:
        return null;
    }
  };

  return (
    <Layout>
      {/* {loading && (
        <Layout
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: "rgba(0,0,0,0.1)",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          <Spinner size="giant" />
        </Layout>
      )} */}

      <ScrollView showsVerticalScrollIndicator={false}>
        {fields.map((f) => renderField(f))}

        <View style={{ flex: 1, justifyContent: "center" }}>
          <CustomButton
            label={submitLabel}
            loading={loading}
            disabled={disabled}
            onPress={handleSubmit(onSubmit)}
          />
          {onCancel && (
            <CustomButton
              status="basic"
              label={cancelLabel}
              loading={loading}
              disabled={disabled}
              onPress={onCancel}
            />
          )}
        </View>
      </ScrollView>
    </Layout>
  );
}

export default HookForm;