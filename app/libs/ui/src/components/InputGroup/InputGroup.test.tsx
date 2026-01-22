import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { InputGroup } from './InputGroup';

describe('InputGroup', () => {
  it('renders input and addon', () => {
    render(
      <InputGroup.Root>
        <InputGroup.Input placeholder="Search" />
        <InputGroup.Addon>Addon</InputGroup.Addon>
      </InputGroup.Root>,
    );

    expect(screen.getByPlaceholderText('Search')).toBeInTheDocument();
    expect(screen.getByText('Addon')).toBeInTheDocument();
  });
});
