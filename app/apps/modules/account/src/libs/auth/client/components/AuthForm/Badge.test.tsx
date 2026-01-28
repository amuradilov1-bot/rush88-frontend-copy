import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Badge } from './Badge';

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => <img {...props} />,
}));

describe('Badge', () => {
  describe('Image render with fallback', () => {
    it('renders Image with correct src, alt, width, height', () => {
      render(
        <Badge
          fallback="/test-fallback.png"
          alt="Test badge"
          width={100}
          height={80}
        />,
      );

      const img = screen.getByRole('img', { name: 'Test badge' });
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('src', '/test-fallback.png');
      expect(img).toHaveAttribute('alt', 'Test badge');
      expect(img).toHaveAttribute('width', '100');
      expect(img).toHaveAttribute('height', '80');
    });

    it('uses default width/height when not provided', () => {
      render(<Badge fallback="/test-fallback.png" alt="Default size badge" />);

      const img = screen.getByRole('img', { name: 'Default size badge' });
      expect(img).toHaveAttribute('width', '45');
      expect(img).toHaveAttribute('height', '45');
    });
  });

  describe('avif source conditionally rendered', () => {
    it('does not render source element when avif is undefined', () => {
      const { container } = render(
        <Badge fallback="/test-fallback.png" alt="No avif badge" />,
      );

      const source = container.querySelector('source');
      expect(source).not.toBeInTheDocument();
    });

    it('renders source element with avif string', () => {
      const { container } = render(
        <Badge
          fallback="/test-fallback.png"
          avif="/test-image.avif"
          alt="Avif string badge"
        />,
      );

      const source = container.querySelector('source');
      expect(source).toBeInTheDocument();
      expect(source).toHaveAttribute('srcSet', '/test-image.avif');
      expect(source).toHaveAttribute('type', 'image/avif');
    });

    it('renders source element with avif StaticImageData (uses .src)', () => {
      const staticImageData = {
        src: '/static-avif.avif',
        height: 100,
        width: 100,
      };

      const { container } = render(
        <Badge
          fallback="/test-fallback.png"
          avif={staticImageData}
          alt="Avif static badge"
        />,
      );

      const source = container.querySelector('source');
      expect(source).toBeInTheDocument();
      expect(source).toHaveAttribute('srcSet', '/static-avif.avif');
      expect(source).toHaveAttribute('type', 'image/avif');
    });
  });
});
