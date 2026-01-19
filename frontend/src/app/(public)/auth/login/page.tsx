'use client';

import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { AuthForm, AuthFieldConfig } from '@/components/common/forms/AuthForm';
import { validateAuthForm, AuthFieldType } from '@/helpers/validators';
import {
  setLoginEmail,
  setLoginPassword,
  setLoginErrors,
  loginThunk,
} from '@/libs/redux/slices/auth';
import { setUser } from '@/libs/redux/slices/user';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { Routes } from '@/constants';

const LOGIN_FIELDS: AuthFieldConfig[] = [
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
];

const VALIDATE_FIELDS: AuthFieldType[] = ['email', 'password'];

export default function LoginPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { email, password, errors, isLoading } = useSelector(
    (state: RootState) => state.auth.login
  );

  const handleFieldChange = (field: AuthFieldType, value: string) => {
    if (field === 'email') dispatch(setLoginEmail(value));
    if (field === 'password') dispatch(setLoginPassword(value));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateAuthForm({ email, password }, VALIDATE_FIELDS);

    if (Object.keys(validationErrors).length > 0) {
      dispatch(setLoginErrors(validationErrors));
      return;
    }

    const result = await dispatch(loginThunk({ email, password }));

    if (loginThunk.fulfilled.match(result)) {
      dispatch(setUser(result.payload));
      router.push(Routes.Devices.href);
    }
  };

  return (
    <AuthForm
      title="Log in to your account"
      subtitle="Enter your credentials to access your devices."
      fields={LOGIN_FIELDS}
      values={{ email, password }}
      errors={errors}
      generalError={errors.general}
      isLoading={isLoading}
      submitLabel="Log in"
      onFieldChange={handleFieldChange}
      onSubmit={handleSubmit}
      footerText="Not registered yet?"
      footerLinkText="Create an account"
      footerLinkHref={Routes.Register.href}
    />
  );
}
