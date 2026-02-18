import '@testing-library/jest-dom';

import { render } from '@testing-library/react';
import Page from './page';

describe('Page [locale]', () => {
  it('renders with locale from params (en)', async () => {
    const jsx = await Page({ params: Promise.resolve({ locale: 'en' }) });
    render(jsx);
  });
});
