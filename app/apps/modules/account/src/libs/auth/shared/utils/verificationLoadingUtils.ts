import { AuthFlowState, AuthMode, VerificationLoadingTexts } from '../types';

export const sendingCodeStates: readonly AuthFlowState[] = [
  AuthFlowState.sending_code,
  AuthFlowState.registering,
];

export const signingInStates: readonly AuthFlowState[] = [
  AuthFlowState.signing_in,
  AuthFlowState.verifying_registration,
];

export const verificationLoadingStates: readonly AuthFlowState[] = [
  ...sendingCodeStates,
  ...signingInStates,
];

export const getVerificationLoadingText = (
  flowState: AuthFlowState,
  mode: AuthMode,
  texts: VerificationLoadingTexts,
): string | undefined => {
  if (sendingCodeStates.includes(flowState)) {
    return texts.sendingVerificationCodeText ?? 'Sending verification code';
  }

  if (signingInStates.includes(flowState)) {
    return mode === AuthMode.signUp
      ? (texts.signingUpText ?? 'Signing Up')
      : (texts.signingInText ?? 'Signing In');
  }

  return undefined;
};
