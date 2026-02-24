'use client';

import { useState } from 'react';
import type { FieldValues, UseFormReturn } from 'react-hook-form';
import type { TFunction } from 'i18next';

export const CommunicationBindStep = {
  ENTER_DETAILS: 'enterDetails',
  VERIFICATION: 'verification',
} as const;

export type CommunicationBindStepType =
  (typeof CommunicationBindStep)[keyof typeof CommunicationBindStep];

type UseCommunicationBindFlowParams<TFormValues extends FieldValues> = {
  form: UseFormReturn<TFormValues>;
  codeFieldName: keyof TFormValues;
  codeRequiredKey:
    | 'emailCodeRequired'
    | 'gmailCodeRequired'
    | 'whatsappCodeRequired';
  t: TFunction<'info'>;
  /** Called after successful verification submit. */
  onConfirm: (values: TFormValues) => void;
};

export const useCommunicationBindFlow = <TFormValues extends FieldValues>({
  form,
  codeFieldName,
  codeRequiredKey,
  t,
  onConfirm,
}: UseCommunicationBindFlowParams<TFormValues>) => {
  const [step, setStep] = useState<CommunicationBindStepType>(
    CommunicationBindStep.ENTER_DETAILS,
  );

  const handleSubmitDetails = () => {
    setStep(CommunicationBindStep.VERIFICATION);
  };

  const handleSubmitVerification = (values: TFormValues) => {
    const rawCode = values[codeFieldName];
    const code = rawCode !== null ? String(rawCode) : '';

    if (!code.trim()) {
      form.setError(codeFieldName as any, {
        message: t(codeRequiredKey),
      });
      return;
    }

    onConfirm(values);
  };

  return { step, handleSubmitDetails, handleSubmitVerification };
};
