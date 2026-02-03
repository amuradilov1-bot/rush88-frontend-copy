import { z } from 'zod';
import { getRequiredVerificationCodeValidator } from '../../../common/shared/utils';

type VerificationCodeMessages = {
  required: string;
  invalid: string;
};

export const getVerificationCodeSchema = (
  length: number,
  messages?: VerificationCodeMessages,
) =>
  z.object({
    code: getRequiredVerificationCodeValidator(length, messages),
  });

export type VerificationCodeSchema = z.infer<
  ReturnType<typeof getVerificationCodeSchema>
>;
