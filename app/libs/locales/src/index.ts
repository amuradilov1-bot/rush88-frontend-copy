import type shellEn from './shell/en.json';

export type ShellResources = {
  shell: typeof shellEn;
};

export { loadShellLocale } from './shell';
