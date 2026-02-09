import { useState, useCallback } from 'react';
import type { AuthResponse } from '@rush88/api';
import { AuthFlowState } from '../types/AuthFlowState';

export type useAuthFlowStateProps = {
  flowState: AuthFlowState;
  registrationAuthData: AuthResponse | undefined;
  setFlowState: (state: AuthFlowState) => void;
  setRegistrationAuthData: (data: AuthResponse | undefined) => void;
  resetFlow: () => void;
};

export const useAuthFlowState = (): useAuthFlowStateProps => {
  const [flowState, setFlowState] = useState<AuthFlowState>(AuthFlowState.form);
  const [registrationAuthData, setRegistrationAuthData] = useState<
    AuthResponse | undefined
  >(undefined);

  const resetFlow = useCallback(() => {
    setFlowState(AuthFlowState.form);
    setRegistrationAuthData(undefined);
  }, []);

  return {
    flowState,
    registrationAuthData,
    setFlowState,
    setRegistrationAuthData,
    resetFlow,
  };
};
