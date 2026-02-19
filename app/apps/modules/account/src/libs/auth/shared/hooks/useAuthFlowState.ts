import { useState, useCallback } from 'react';
import type { AuthResponse } from '@rush88/api';
import { useStateWithSessionStorage } from '@rush88/hooks';
import { AuthFlowState } from '../types/AuthFlowState';

const REGISTRATION_AUTH_DATA_KEY = 'registrationAuthData';

export type useAuthFlowStateProps = {
  flowState: AuthFlowState;
  registrationAuthData: AuthResponse | undefined;
  setFlowState: (state: AuthFlowState) => void;
  setRegistrationAuthData: (data: AuthResponse | undefined) => void;
  resetFlow: () => void;
};

export const useAuthFlowState = (): useAuthFlowStateProps => {
  const [flowState, setFlowState] = useState<AuthFlowState>(AuthFlowState.form);
  const [
    registrationAuthData,
    setRegistrationAuthData,
    removeRegistrationAuthData,
  ] = useStateWithSessionStorage<AuthResponse | undefined>(
    REGISTRATION_AUTH_DATA_KEY,
    undefined,
  );

  const resetFlow = useCallback(() => {
    setFlowState(AuthFlowState.form);
    removeRegistrationAuthData();
  }, [removeRegistrationAuthData]);

  return {
    flowState,
    registrationAuthData,
    setFlowState,
    setRegistrationAuthData,
    resetFlow,
  };
};
