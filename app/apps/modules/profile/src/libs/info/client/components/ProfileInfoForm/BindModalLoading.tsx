'use client';

import { Spinner } from '@rush88/ui';

export const BindModalLoading = () => (
  <div className="absolute inset-0 flex w-full items-center justify-center">
    <Spinner />
  </div>
);
