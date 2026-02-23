export const SidebarPromoAltStyles = {
  desktop: {
    container:
      'relative flex items-center justify-between px-5.5 pt-2 pb-2 h-13.5 max-w-66 mx-auto w-full',
    wrapper: 'flex items-center justify-between gap-4 w-full',
    bg: 'absolute inset-0 pointer-events-none',
    textSection: 'flex flex-col gap-1 z-10',
    label: 'text-white font-bold text-[10px] flex items-end gap-1 font-bold',
    coinIcon: 'flex items-center justify-center absolute right-0 -bottom-3',
  },
  laptop: {
    container:
      'relative flex items-center justify-between px-5.5 pt-1 pb-2 max-w-41.5 mx-auto w-full h-13.5',
    wrapper: 'flex items-center justify-between gap-4 w-full',
    bg: 'absolute inset-0 pointer-events-none',
    textSection: 'flex flex-col gap-1 z-10',
    label:
      'text-white font-bold text-[10px] flex items-center flex-col font-bold',
    coinIcon: 'flex items-center justify-center absolute -right-1 -bottom-2',
  },
  mobile: {
    container:
      'relative flex items-start justify-between px-3 pt-1 max-w-16 w-full h-15.5 mx-auto overflow-hidden',
    wrapper: 'flex items-center justify-center gap-4 w-full',
    bg: 'absolute inset-0 pointer-events-none',
    textSection: 'flex flex-col gap-1 z-10',
    label: 'text-white text-[10px] flex items-center flex-col font-bold',
    coinIcon:
      'flex items-center justify-center absolute -bottom-4 w-14 h-14 z-10',
  },
};
