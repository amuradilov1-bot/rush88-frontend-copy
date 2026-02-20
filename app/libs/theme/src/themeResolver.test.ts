jest.mock('next/server');

import type { NextRequest } from 'next/server';
import { resolveTheme } from './themeResolver';

describe('resolveTheme', () => {
  let mockRequest: Partial<NextRequest>;
  let mockHeaders: { get: jest.Mock; set: jest.Mock };
  let mockNextUrl: { pathname: string; clone: jest.Mock };

  beforeEach(() => {
    process.env.APP_THEMES = JSON.stringify({
      'rush88.com': 'rush88',
      localhost: 'themeB',
    });

    mockHeaders = {
      get: jest.fn(),
      set: jest.fn(),
    };
    mockNextUrl = {
      pathname: '/test',
      clone: jest.fn(function () {
        return { pathname: this.pathname };
      }),
    };
    mockRequest = {
      headers: mockHeaders as any,
      nextUrl: mockNextUrl as any,
    };
  });

  afterEach(() => {
    delete process.env.APP_THEMES;
  });

  describe('rush88.com routing', () => {
    it('should rewrite pathname and set theme header for rush88.com', () => {
      mockHeaders.get.mockReturnValue('rush88.com');
      mockNextUrl.pathname = '/';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/rush88/');
      expect(mockHeaders.set).toHaveBeenCalledWith('x-theme', 'rush88');
    });

    it('should handle rush88.com with port', () => {
      mockHeaders.get.mockReturnValue('rush88.com:3000');
      mockNextUrl.pathname = '/login';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/rush88/login');
      expect(mockHeaders.set).toHaveBeenCalledWith('x-theme', 'rush88');
    });

    it('should handle rush88.com subdomain', () => {
      mockHeaders.get.mockReturnValue('www.rush88.com');
      mockNextUrl.pathname = '/en/register';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/rush88/en/register');
      expect(mockHeaders.set).toHaveBeenCalledWith('x-theme', 'rush88');
    });

    it('should preserve pathname with nested routes', () => {
      mockHeaders.get.mockReturnValue('rush88.com');
      mockNextUrl.pathname = '/en/account/profile';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/rush88/en/account/profile');
      expect(mockHeaders.set).toHaveBeenCalledWith('x-theme', 'rush88');
    });

    it('should handle rush88.com with query parameters', () => {
      mockHeaders.get.mockReturnValue('rush88.com');
      mockNextUrl.pathname = '/search';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/rush88/search');
      expect(mockHeaders.set).toHaveBeenCalledWith('x-theme', 'rush88');
    });
  });

  describe('localhost routing', () => {
    it('should rewrite pathname and set theme header for localhost', () => {
      mockHeaders.get.mockReturnValue('localhost');
      mockNextUrl.pathname = '/';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/themeB/');
      expect(mockHeaders.set).toHaveBeenCalledWith('x-theme', 'themeB');
    });

    it('should handle localhost with port', () => {
      mockHeaders.get.mockReturnValue('localhost:3000');
      mockNextUrl.pathname = '/login';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/themeB/login');
      expect(mockHeaders.set).toHaveBeenCalledWith('x-theme', 'themeB');
    });

    it('should preserve pathname for localhost', () => {
      mockHeaders.get.mockReturnValue('localhost:3000');
      mockNextUrl.pathname = '/en/register';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/themeB/en/register');
      expect(mockHeaders.set).toHaveBeenCalledWith('x-theme', 'themeB');
    });
  });

  describe('edge cases', () => {
    it('should not modify request when host is null', () => {
      mockHeaders.get.mockReturnValue(null);
      mockNextUrl.pathname = '/test';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/test');
      expect(mockHeaders.set).not.toHaveBeenCalled();
    });

    it('should not modify request when host is empty string', () => {
      mockHeaders.get.mockReturnValue('');
      mockNextUrl.pathname = '/test';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/test');
      expect(mockHeaders.set).not.toHaveBeenCalled();
    });

    it('should not modify request for unmatched host', () => {
      mockHeaders.get.mockReturnValue('example.com');
      mockNextUrl.pathname = '/test';

      resolveTheme(mockRequest as NextRequest);

      expect(mockRequest.nextUrl?.pathname).toBe('/test');
      expect(mockHeaders.set).not.toHaveBeenCalled();
    });
  });
});
