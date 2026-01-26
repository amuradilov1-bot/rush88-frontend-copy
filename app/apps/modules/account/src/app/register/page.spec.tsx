import { render } from '@testing-library/react';

import Register from './page';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

describe('Index', () => {
  it('should render successfully', async () => {
    const RegisterResolved = await Register();
    const { baseElement } = render(RegisterResolved);
    expect(baseElement).toBeTruthy();
  });
});
