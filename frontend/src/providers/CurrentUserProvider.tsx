'use client';

import { ReactNode, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/libs/redux/store';
import { fetchCurrentUserThunk } from '@/libs/redux/slices/users';
import { refreshThunk } from '@/libs/redux/slices/auth';

interface CurrentUserProviderProps {
  children: ReactNode;
}

export const CurrentUserProvider = ({ children }: CurrentUserProviderProps) => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(refreshThunk()).then(() => {
      dispatch(fetchCurrentUserThunk());
    });
  }, [dispatch]);

  return children;
};
