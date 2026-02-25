'use client';

import { Spinner } from '@rush88/ui';

export const InfoModalLoading = () => (
  <div className="absolute inset-0 flex w-full items-center justify-center">
    <Spinner />
  </div>
);
