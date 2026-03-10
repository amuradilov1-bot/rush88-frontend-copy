const baseSidebarStyles =
  'flex flex-col bg-gradient-sidebar-primary-100 text-white text-left overflow-y-auto overflow-x-hidden border-r border-slate-700 transition-all duration-300 relative sidebar-scrollbar';
export const sidebarStyles = `${baseSidebarStyles} w-15 min-w-15
  md:w-44.5 md:min-w-44.5
  lg:w-64 lg:min-w-64`;

export const contentStyles =
  'flex-1 overflow-y-auto overflow-x-hidden sidebar-scrollbar ' +
  'py-3 px-0 md:py-3.5 lg:py-4 lg:px-2.5';

export const menuSectionStyles = 'space-y-1';

export const bottomContentStyles =
  'max-w-24 mx-auto grid grid-cols-1 gap-x-9 gap-y-3 pt-3 pb-14.5 py-3.5 place-items-center ' +
  'md:grid-cols-2 md:pt-5 md:pb-27 md:py-3.5 ' +
  'lg:max-w-none lg:mx-0 lg:flex lg:w-auto lg:items-center lg:justify-center lg:flex-shrink-0 lg:gap-3 lg:px-3 lg:py-4';

export const promoIconStyles =
  'flex flex-col gap-2.5 md:flex-row md:justify-center md:gap-2.5 md:gap-0 lg:flex-col lg:gap-4.5';

export const iconStyles = 'w-4.5 h-4.5 text-primary';
