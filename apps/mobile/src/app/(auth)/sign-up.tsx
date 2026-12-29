import { useState } from "react"
import { Schema } from "effect";
import { useForm } from "@tanstack/react-form";
import { router } from "expo-router";
import { View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { FormTextField } from "@/shared/components/fields/bound";
import { useFieldError } from "@/shared/components/fields/errors";
import { SelectField } from "@/shared/components/fields/SelectField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Text } from "@/shared/components/Text";
import { TextButton } from "@/components/TextButton";
import { COUNTRIES, getCountryNames, toCountrySelectOptions } from "@invoice/shared";
import { useTheme } from "@/shared/constants/theme";
import { OtpSheet } from "@/features/auth/components/OtpSheet";
import { API, HTTPMethod, SignupRequestSchema, TokenResponseSchema, type SignupRequest } from "@invoice/shared";
import type { AnyFieldApi } from "@tanstack/react-form";
import { API_BASE_URL } from "@/lib/env";
import { useAuthStore } from "@/stores/auth-store";

export default function SignUpScreen() {
  const { colors } = useTheme();
  const [otpVisible, setOtpVisible] = useState(false);


  const signupFormValidator = Schema.toStandardSchemaV1(SignupRequestSchema)

  const defaultValues: SignupRequest = {
    firstname: "",
    lastname: "",
    email: "",
    businessName: "",
    country: "Canada",
    referral: "",
  };

  const form = useForm({
    defaultValues,
    validators: { onChange: signupFormValidator, onSubmit: signupFormValidator },
    onSubmit: async ({ value }) => {
      try {
        const api = new API(`${API_BASE_URL}/api/v1`)
        const result = await api.fetch({
          path: "/auth/signup",
          method: HTTPMethod.POST,
          schema: TokenResponseSchema,
          body: value
        })

        useAuthStore.getState().beginOtp(result.data.accessToken)
        setOtpVisible(true)

      } catch (error) {
        console.log(error)
      }
    },
  });

  return (
    <>
      <KeyboardAwareScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={{ paddingHorizontal: 24, gap: 16, paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text weight="700" style={{ fontSize: 28, lineHeight: 34, paddingTop: 20 }}>
          Create your account
        </Text>

        <View style={{ gap: 12 }}>
          <form.Field name="firstname">
            {(field) => (
              <FormTextField
                field={field}
                testID="sign-up-first-name"
                label="First Name"
                required
                placeholder="John"
                autoComplete="given-name"
                textContentType="givenName"
              />
            )}
          </form.Field>
          <form.Field name="lastname">
            {(field) => (
              <FormTextField
                field={field}
                testID="sign-up-last-name"
                label="Last Name"
                required
                placeholder="Doe"
                autoComplete="family-name"
                textContentType="familyName"
              />
            )}
          </form.Field>
          <form.Field name="email">
            {(field) => (
              <FormTextField
                field={field}
                testID="sign-up-email"
                label="Email Address"
                required
                placeholder="name@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="emailAddress"
              />
            )}
          </form.Field>
          <form.Field name="businessName">
            {(field) => (
              <FormTextField
                field={field}
                testID="sign-up-business"
                label="Business Name"
                required
                placeholder="Acme Corp"
                autoComplete="organization"
                textContentType="organizationName"
              />
            )}
          </form.Field>
          <form.Field name="country">{(field) => <CountryField field={field} />}</form.Field>
          <form.Field name="referral">
            {(field) => (
              <FormTextField
                field={field}
                testID="sign-up-referral"
                label="Referral Code"
                autoCapitalize="characters"
                autoCorrect={false}
              />
            )}
          </form.Field>
        </View>

        <form.Subscribe selector={(s) => s.isSubmitting}>
          {(isSubmitting) => (
            <PrimaryButton
              testID="sign-up-submit"
              title="Sign Up"
              loading={isSubmitting}
              onPress={() => form.handleSubmit()}
              style={{ marginTop: 10 }}
            />
          )}
        </form.Subscribe>

        <View style={{ alignItems: "flex-start" }}>
          <TextButton title="Already have an account? Sign In" onPress={() => router.replace("/sign-in")} />
        </View>
      </KeyboardAwareScrollView>
      <OtpSheet visible={otpVisible} onClose={() => setOtpVisible(false)} />
    </>
  );
}

function CountryField({ field }: { field: AnyFieldApi }) {
  const countryNames = getCountryNames(COUNTRIES)
  const countryOptions = toCountrySelectOptions(countryNames)

  const error = useFieldError(field);
  return (
    <SelectField
      variant="boxed"
      label="Country"
      required
      title="Select Country"
      options={countryOptions}
      value={field.state.value as string}
      onChange={(v) => {
        field.handleChange(v);
        field.handleBlur();
      }}
      searchable
      error={error}
      testID="sign-up-country"
    />
  );
}
