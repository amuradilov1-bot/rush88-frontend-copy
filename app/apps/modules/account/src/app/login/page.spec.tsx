import { render } from '@testing-library/react';

import Login from './page';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

describe('Index', () => {
  it('should render successfully', async () => {
    const LoginResolved = await Login();
    const { baseElement } = render(LoginResolved);
    expect(baseElement).toBeTruthy();
  });
});
