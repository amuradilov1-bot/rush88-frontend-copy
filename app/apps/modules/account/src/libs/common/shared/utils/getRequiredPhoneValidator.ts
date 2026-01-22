import { z } from 'zod';

export function getRequiredPhoneValidator() {
  return z.string().optional();
}
