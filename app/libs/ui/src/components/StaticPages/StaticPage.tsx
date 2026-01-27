import React from 'react';

type StaticPageProps = {
  title?: string;
  children: React.ReactNode;
};

export const StaticPage = ({ title, children }: StaticPageProps) => {
  return (
    <div>
      {title && (
        <h1 className="text-body-lg mb-5 font-semibold text-white uppercase">
          {title}
        </h1>
      )}
      {children}
    </div>
  );
};
