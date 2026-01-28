'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '../Button';
import { Close } from '../../icons';

type ErrorPageProps = {
  children: React.ReactNode;
  image?: string | React.ReactNode;
  onClose: () => void;
};

export const ErrorPage = ({ children, image, onClose }: ErrorPageProps) => {
  const renderImage = () => {
    const src =
      image && typeof image === 'string' ? image : '/images/error.png';

    if (image) {
      if (typeof image !== 'string') return image;
    }

    return (
      <Image
        width={300}
        height={500}
        src={src}
        alt="Error"
        className="absolute top-1/2 left-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2"
      />
    );
  };

  return (
    <div className="bg-tertiary-700 relative flex min-h-150 max-w-97 grow flex-col items-end justify-end rounded-md">
      <Button
        onClick={onClose}
        className="absolute top-5 right-5 z-2 bg-transparent p-1 text-white hover:bg-transparent hover:opacity-50"
      >
        <Close />
      </Button>
      <div className="before:bg-gradient-backdrop absolute top-0 left-0 flex w-full items-center justify-center [padding-bottom:100%] before:absolute before:bottom-0 before:left-0 before:z-1 before:h-[40px] before:w-full before:content-['']">
        {renderImage()}
      </div>
      {children && (
        <div className="z-1 px-7 py-5 text-center text-white">{children}</div>
      )}
    </div>
  );
};
