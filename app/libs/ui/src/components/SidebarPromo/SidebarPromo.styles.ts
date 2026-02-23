export const SidebarPromoStyles = {
  desktop: {
    container:
      'relative inline-flex items-center justify-between px-5.5 pt-2 pb-4 max-w-66 h-13.5 mx-auto w-full',
    wrapper: 'flex items-center justify-between gap-4 w-full',
    bg: 'absolute inset-0 pointer-events-none',
    textSection: 'flex flex-col gap-1 z-10',
    label: 'text-white font-bold text-[10px] flex items-end gap-1 font-bold',
    balance:
      'text-white font-bold text-[10px] bg-[rgba(192,48,8,0.39)] pr-5.5 pl-5.5 h-4 tracking-wider absolute bottom-0 -left-1 [clip-path:polygon(0_0,80%_1%,100%_100%,15%_100%)]',
    coinIcon:
      'flex items-center justify-center absolute -right-2 bottom-0 w-26 h-17',
  },
  laptop: {
    container:
      'relative inline-flex items-center justify-between px-5.5 pt-1 pb-4.5 max-w-41.5 mx-auto w-full h-13.5',
    bg: 'absolute inset-0 pointer-events-none',
    wrapper: 'flex items-center justify-between gap-4 w-full',
    textSection: 'flex flex-col gap-1 z-10',
    label:
      'text-white font-bold text-[10px] flex items-center flex-col font-bold',
    balance:
      'text-white font-bold text-[10px] bg-[rgba(192,48,8,0.39)] pr-5.5 pl-5.5 h-4 tracking-wider absolute bottom-0 left-0 [clip-path:polygon(0_0,80%_1%,100%_100%,15%_100%)]',
    coinIcon:
      'flex items-center justify-center absolute -right-2 bottom-0 w-23 h-16',
  },
  mobile: {
    container:
      'relative flex items-start justify-between px-3 pt-1 max-w-16 h-15.5 mx-auto overflow-hidden ',
    wrapper: 'flex items-center justify-center gap-4 w-full',
    bg: 'absolute inset-0 pointer-events-none',
    textSection: 'flex flex-col gap-1 z-10',
    label:
      'text-white font-bold text-[10px] flex items-center flex-col font-bold [clip-path:polygon(0_0,10.7%_100%,100%_100%,86.9%_0)]',
    balance:
      'text-white font-bold flex items-center justify-center text-[10px] bg-[rgba(192,48,8,0.39)] px-2 h-3 tracking-wider ',
    coinIcon:
      'flex items-center justify-center absolute -bottom-3 w-16.5 h-11.5 z-10',
    coinIconsmall:
      'flex items-center justify-center absolute -bottom-3 w-16.5 h-11.5 z-10',
  },
};
