export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string, minLength = 4): boolean => {
  return password.length >= minLength;
};

export const validatePasswordMatch = (password: string, confirmPassword: string): boolean => {
  return password === confirmPassword;
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export type AuthFieldType = 'name' | 'email' | 'password' | 'confirmPassword';

export interface AuthFormData {
  name?: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export type AuthErrors = Partial<Record<AuthFieldType, string>>;

export const validateAuthForm = (
  data: AuthFormData,
  fields: AuthFieldType[]
): AuthErrors => {
  const errors: AuthErrors = {};

  if (fields.includes('name') && data.name !== undefined) {
    if (!validateRequired(data.name)) {
      errors.name = 'Name is required';
    }
  }

  if (fields.includes('email')) {
    if (!validateRequired(data.email)) {
      errors.email = 'Email is required';
    } else if (!validateEmail(data.email)) {
      errors.email = 'Please enter a valid email address';
    }
  }

  if (fields.includes('password')) {
    if (!validateRequired(data.password)) {
      errors.password = 'Password is required';
    } else if (!validatePassword(data.password)) {
      errors.password = 'Password must be at least 4 characters';
    }
  }

  if (fields.includes('confirmPassword') && data.confirmPassword !== undefined) {
    if (!validateRequired(data.confirmPassword)) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (!validatePasswordMatch(data.password, data.confirmPassword)) {
      errors.confirmPassword = 'Passwords do not match';
    }
  }

  return errors;
};
