import React from 'react';
import { render, screen } from '@testing-library/react';

import { ReferralTab } from './ReferralTab';

describe('ReferralTab (client)', () => {
  it('renders referral dashboard content', () => {
    render(<ReferralTab />);

    expect(screen.getByText('Referral dasboard component')).toBeTruthy();
  });
});
