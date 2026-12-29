import { useForm } from '@tanstack/react-form';
import { router } from 'expo-router';
import { View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { FormTextField } from '@/shared/components/fields/bound';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Text } from '@/shared/components/Text';
import { TextButton } from '@/components/TextButton';
import { useTheme } from '@/shared/constants/theme';
import { OtpSheet } from '@/features/auth/components/OtpSheet';
import { useState } from 'react';
import { Schema } from 'effect';
import { API, HTTPMethod, SigninRequestSchema, TokenResponseSchema, type SigninRequest } from '@invoice/shared';
import { API_BASE_URL } from '@/lib/env';
import { useAuthStore } from '@/stores/auth-store';

export default function SignInScreen() {
  const { colors } = useTheme();
  const [otpVisible, setOtpVisible] = useState(false)

  const signinFormValidator = Schema.toStandardSchemaV1(SigninRequestSchema)

  const defaultValues: SigninRequest = { email: '' };
  const form = useForm({
    defaultValues,
    validators: { onChange: signinFormValidator, onSubmit: signinFormValidator },
    onSubmit: async ({ value }) => {
      try {
        const api = new API(`${API_BASE_URL}/api/v1`)
        const result = await api.fetch({
          path: "/auth/signin",
          method: HTTPMethod.POST,
          schema: TokenResponseSchema,
          body: value
        })

        useAuthStore.getState().beginOtp(result.data.accessToken)
        setOtpVisible(true)

      } catch (error) {
        setOtpVisible(false)
        console.log(error)
      }
    },
  });

  return (
    <>
      <KeyboardAwareScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={{ paddingHorizontal: 24, gap: 24, paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text weight="700" style={{ fontSize: 28, lineHeight: 34, paddingTop: 20 }}>
          Sign In
        </Text>

        <form.Field name="email">
          {(field) => (
            <FormTextField
              field={field}
              testID="sign-in-email"
              label="Email Address"
              placeholder="name@example.com"
              padding={16}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="go"
              onSubmitEditing={() => form.handleSubmit()}
            />
          )}
        </form.Field>

        <form.Subscribe selector={(s) => s.isSubmitting}>
          {(isSubmitting) => (
            <PrimaryButton
              testID="sign-in-submit"
              title="Sign In"
              loading={isSubmitting}
              onPress={() => form.handleSubmit()}
              style={{ marginTop: 10 }}
            />
          )}
        </form.Subscribe>

        <View style={{ alignItems: 'flex-start' }}>
          <TextButton title="Don't have an account? Sign Up" onPress={() => router.replace('/sign-up')} />
        </View>
      </KeyboardAwareScrollView>
      <OtpSheet visible={otpVisible} onClose={() => setOtpVisible(false)} />
    </>
  );
}
