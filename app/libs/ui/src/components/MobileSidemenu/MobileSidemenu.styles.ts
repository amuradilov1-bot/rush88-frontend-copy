const baseSidebar =
  'flex flex-col bg-mobilemenu-bg min-h-screen overflow-y-auto overflow-x-hidden ' +
  'border-r border-slate-700 transition-all duration-300 relative sidebar-scrollbar';

export const sidebarStyles =
  `${baseSidebar} w-15 ` +
  `md:w-67 md:rounded-lg md:right-0 md:top-0 ` +
  `lg:w-90`;

export const collapsedSidebarStyles = `${baseSidebar} w-16`;

export const AuthWrapStyles =
  'grid grid-cols-2 border-[#54CE23] border bg-[linear-gradient(90deg,#06101C_0%,#18813D_86.66%)] ' +
  'mx-7 mb-5.5 after:absolute after:bg-[#54CE234A] after:w-[1px] after:h-full after:top-0 after:left-[50%] ' +
  'relative rounded-sm ';

export const userLevelStyles =
  'mx-3 mb-2 ' + 'md:mx-4 md:mb-3 ' + 'lg:mx-7 lg:mb-3';

export const userLevelTopLabelsStyles =
  'flex justify-between text-white font-semibold mb-1 text-[10px] ' +
  'md:text-[11px] ' +
  'lg:text-xs';

export const userLevelBarStyles =
  'relative w-full rounded-full bg-gradient-to-b from-[#0b1626] to-[#050a14] shadow-inner overflow-hidden ' +
  'h-1 ' +
  'md:h-1.5';

export const userLevelProgressStyles =
  'h-full rounded-full bg-gradient-to-r from-green-700 via-green-500 to-lime-400 transition-all duration-500';

export const userLevelBottomLabelsStyles =
  'flex justify-between text-[#868B94] font-semibold mt-1 text-[9px] ' +
  'md:text-[10px]';

export const AuthBtnStyles =
  'flex items-center justify-center gap-2 text-white font-bold text-xs h-8 hover:bg-[#5DBC55] transition-all duration-200';

export const contentStyles =
  'flex-1 py-3 px-0 overflow-y-auto overflow-x-hidden sidebar-scrollbar ' +
  'md:pt-10.5 md:pb-3.5 md:px-0 ' +
  'lg:pt-14.5 lg:pb-6';

export const menuSectionStyles = 'space-y-1';

export const bottomContentStyles =
  'max-w-24 mx-auto grid grid-cols-1 gap-x-9 gap-y-3 pt-3 pb-14.5 py-3.5 place-items-center ' +
  'md:grid-cols-2 md:gap-y-3 md:pt-5 md:pb-27 ' +
  'lg:w-auto lg:max-w-none lg:mx-0 lg:flex lg:items-center lg:justify-center lg:flex-shrink-0 lg:gap-3 lg:px-3 lg:py-4';

export const promoIconStyles =
  'flex flex-col gap-2.5 ' + 'md:flex-row md:gap-0 ' + 'lg:flex-col lg:gap-4.5';

export const iconStyles =
  'w-4 h-4 text-primary ' + 'md:w-4.5 md:h-4.5 ' + 'lg:w-5 lg:h-5';

export const logoutBtnStyles =
  'mx-6 mb-4 h-10 flex items-center justify-center gap-2 text-white font-bold text-xs bg-tertiary-400 rounded-sm ' +
  'md:mx-10 md:mb-5 md:h-10 ' +
  'lg:mx-12 lg:mb-6 lg:h-11';
