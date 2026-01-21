import React from 'react';

type StaticPageProps = {
  title: string;
  children: React.ReactNode;
};

export const StaticPage = ({ title, children }: StaticPageProps) => {
  return (
    <div>
      <h1 className="mb-5 font-semibold text-body-lg uppercase text-white">
        {title}
      </h1>
      {children}
    </div>
  );
};
