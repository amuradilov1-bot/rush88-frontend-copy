import { render } from '@testing-library/react';

import Index from './page';

jest.mock('@/libs/i18n/getTranslation', () => ({
  getTranslation: jest.fn().mockResolvedValue({
    t: (key: string) => key,
  }),
}));

describe('Index', () => {
  it('should render successfully', async () => {
    const IndexResolved = await Index();
    const { baseElement } = render(IndexResolved);
    expect(baseElement).toBeTruthy();
  });
});
