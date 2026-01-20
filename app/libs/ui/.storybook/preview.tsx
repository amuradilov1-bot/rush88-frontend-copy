import type { Preview, Decorator } from '@storybook/react';
import { themes } from '@storybook/theming';
import '../src/styles/globals.css';

const preview: Preview = {
  initialGlobals: {
    backgrounds: { value: '#333333' },
  },
  parameters: {
    docs: {
      theme: themes.dark,
    },
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#333333' },
        { name: 'light', value: '#ffffff' },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;

type LoadCss = () => Promise<unknown>;
type BrandDef = { title: string; importCss: LoadCss };

const brands: Record<string, BrandDef> = {
  rush88: {
    title: 'Rush88',
    importCss: () => import('virtual:brand-rush88.css'),
  },
  /*  other: {
    title: 'Other',
    importCss: () => import('virtual:brand-other.css'),
  },*/
};

export const globalTypes = {
  brand: {
    name: 'Brand',
    description: 'Select app brand theme',
    defaultValue: 'rush88',
    toolbar: {
      icon: 'paintbrush',
      items: Object.entries(brands).map(([value, { title }]) => ({
        value,
        title,
      })),
      dynamicTitle: true,
    },
  },
};

type StyleNode = HTMLStyleElement | HTMLLinkElement;

const loadedNodes: Map<string, Set<StyleNode>> = new Map();

const headStyleNodes = (): StyleNode[] => {
  if (typeof document === 'undefined') return [];
  return Array.from(
    document.head.querySelectorAll('style,link[rel="stylesheet"]'),
  ) as StyleNode[];
};

const diffNodes = (before: StyleNode[], after: StyleNode[]): StyleNode[] => {
  const beforeSet = new Set(before);
  return after.filter(n => !beforeSet.has(n));
};

const loadBrandStylesOnce = async (brand: string): Promise<void> => {
  if (typeof document === 'undefined') return;
  if (loadedNodes.has(brand)) return;
  const def = brands[brand];
  if (!def) return;

  const before = headStyleNodes();
  try {
    await def.importCss();
    const after = headStyleNodes();
    const injected = diffNodes(before, after);
    loadedNodes.set(brand, new Set(injected));
  } catch (e) {
    console.error('[storybook] Failed to load brand CSS', brand, e);
  }
};

const activateBrandStyles = (brand: string): void => {
  if (typeof document === 'undefined') return;
  loadedNodes.forEach((nodes, id) => {
    const isActive = id === brand;
    nodes.forEach(node => {
      node.setAttribute('data-brand-owner', id);

      if (isActive) {
        node.parentNode?.appendChild(node);
      }
    });
  });
};

const setBrand = async (brand: string): Promise<void> => {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.brand = brand;
  }
  await loadBrandStylesOnce(brand);
  activateBrandStyles(brand);
};

const withBrand: Decorator = (Story, context) => {
  const brand = (context.globals as { brand?: string }).brand || 'rush88';
  void setBrand(brand);

  if (typeof document !== 'undefined') {
    document.documentElement.classList.add('dark');
  }
  return <Story />;
};

export const decorators = [withBrand];
