'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/libs/redux/store';
import { fetchCurrentUserThunk } from '@/libs/redux/slices/user';

interface CurrentUserProviderProps {
  children: ReactNode;
}

export const CurrentUserProvider = ({ children }: CurrentUserProviderProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const { currentUser, loading } = useSelector((state: RootState) => state.user);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (!currentUser && !loading && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(fetchCurrentUserThunk());
    }
  }, [dispatch, currentUser, loading]);

  return <>{children}</>;
};
