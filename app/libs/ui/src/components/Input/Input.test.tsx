import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Input } from './Input';

describe('Input.Text', () => {
  it('sets disabled attribute when disabled is true', () => {
    render(
      <div>
        <Input.Text placeholder="Email" disabled />
      </div>,
    );

    const input = screen.getByPlaceholderText('Email') as HTMLInputElement;
    expect(input).toBeDisabled();
  });
});
