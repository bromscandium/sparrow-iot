'use client';

import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { AuthForm, AuthFieldConfig } from '@/components/common/forms/AuthForm';
import { validateAuthForm, AuthFieldType } from '@/helpers/validators';
import {
  setRegisterEmail,
  setRegisterPassword,
  setRegisterConfirmPassword,
  setRegisterName,
  setRegisterErrors,
  registerThunk,
} from '@/libs/redux/slices/auth';
import { setUser } from '@/libs/redux/slices/user';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { Routes } from '@/constants';

const REGISTER_FIELDS: AuthFieldConfig[] = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
  { name: 'confirmPassword', label: 'Confirm Password', type: 'password', autoComplete: 'new-password' },
];

const VALIDATE_FIELDS: AuthFieldType[] = ['name', 'email', 'password', 'confirmPassword'];

export default function RegisterPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const { email, password, confirmPassword, name, errors, isLoading } = useSelector(
    (state: RootState) => state.auth.register
  );

  const handleFieldChange = (field: AuthFieldType, value: string) => {
    if (field === 'name') dispatch(setRegisterName(value));
    if (field === 'email') dispatch(setRegisterEmail(value));
    if (field === 'password') dispatch(setRegisterPassword(value));
    if (field === 'confirmPassword') dispatch(setRegisterConfirmPassword(value));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateAuthForm(
      { name, email, password, confirmPassword },
      VALIDATE_FIELDS
    );

    if (Object.keys(validationErrors).length > 0) {
      dispatch(setRegisterErrors(validationErrors));
      return;
    }

    const result = await dispatch(registerThunk({ email, password, name }));

    if (registerThunk.fulfilled.match(result)) {
      dispatch(setUser(result.payload));
      router.push(Routes.Devices.href);
    }
  };

  return (
    <AuthForm
      title="Create your account"
      subtitle="Sign up to start managing your devices."
      fields={REGISTER_FIELDS}
      values={{ name, email, password, confirmPassword }}
      errors={errors}
      generalError={errors.general}
      isLoading={isLoading}
      submitLabel="Register"
      onFieldChange={handleFieldChange}
      onSubmit={handleSubmit}
      footerText="Already have an account?"
      footerLinkText="Log in"
      footerLinkHref={Routes.Login.href}
    />
  );
}
