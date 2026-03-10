import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { useScrollOverflow } from './useScrollOverflow';

let resizeObserverCallback: ResizeObserverCallback;
let resizeObserverDisconnect: jest.Mock;
let resizeObserverObserve: jest.Mock;

beforeEach(() => {
  resizeObserverDisconnect = jest.fn();
  resizeObserverObserve = jest.fn();

  global.ResizeObserver = jest.fn((callback: ResizeObserverCallback) => {
    resizeObserverCallback = callback;
    return {
      observe: resizeObserverObserve,
      unobserve: jest.fn(),
      disconnect: resizeObserverDisconnect,
    };
  }) as unknown as typeof ResizeObserver;
});

afterEach(() => {
  jest.restoreAllMocks();
});

const setElementScroll = (
  element: HTMLElement,
  scrollLeft: number,
  clientWidth: number,
  scrollWidth: number,
) => {
  Object.defineProperty(element, 'scrollLeft', {
    get: () => scrollLeft,
    configurable: true,
  });
  Object.defineProperty(element, 'clientWidth', {
    get: () => clientWidth,
    configurable: true,
  });
  Object.defineProperty(element, 'scrollWidth', {
    get: () => scrollWidth,
    configurable: true,
  });
};

// Test component that uses the hook and exposes state via data attributes
const TestComponent = () => {
  const { scrollRef, canScrollLeft, canScrollRight } =
    useScrollOverflow<HTMLDivElement>();
  return React.createElement(
    'div',
    {
      'data-testid': 'scroll-container',
      ref: scrollRef,
      'data-can-scroll-left': String(canScrollLeft),
      'data-can-scroll-right': String(canScrollRight),
    },
    'content',
  );
};

const getState = () => {
  const el = screen.getByTestId('scroll-container');
  return {
    element: el,
    canScrollLeft: el.getAttribute('data-can-scroll-left') === 'true',
    canScrollRight: el.getAttribute('data-can-scroll-right') === 'true',
  };
};

describe('useScrollOverflow', () => {
  it('should initialize with no overflow', () => {
    render(React.createElement(TestComponent));
    const { canScrollLeft, canScrollRight } = getState();

    expect(canScrollLeft).toBe(false);
    expect(canScrollRight).toBe(false);
  });

  it('should set up ResizeObserver on the element', () => {
    render(React.createElement(TestComponent));
    const { element } = getState();

    expect(resizeObserverObserve).toHaveBeenCalledWith(element);
  });

  it('should detect right overflow when content exceeds container', () => {
    render(React.createElement(TestComponent));
    const { element } = getState();

    setElementScroll(element, 0, 100, 300);

    act(() => {
      resizeObserverCallback([], {} as ResizeObserver);
    });

    const state = getState();
    expect(state.canScrollLeft).toBe(false);
    expect(state.canScrollRight).toBe(true);
  });

  it('should detect left overflow when scrolled away from start', () => {
    render(React.createElement(TestComponent));
    const { element } = getState();

    setElementScroll(element, 50, 100, 300);

    act(() => {
      resizeObserverCallback([], {} as ResizeObserver);
    });

    const state = getState();
    expect(state.canScrollLeft).toBe(true);
    expect(state.canScrollRight).toBe(true);
  });

  it('should report no overflow when content fits container', () => {
    render(React.createElement(TestComponent));
    const { element } = getState();

    setElementScroll(element, 0, 300, 300);

    act(() => {
      resizeObserverCallback([], {} as ResizeObserver);
    });

    const state = getState();
    expect(state.canScrollLeft).toBe(false);
    expect(state.canScrollRight).toBe(false);
  });

  it('should handle the 1px tolerance for right overflow', () => {
    render(React.createElement(TestComponent));
    const { element } = getState();

    // scrollLeft(199) + clientWidth(100) = 299, scrollWidth = 300
    // 299 < 300 - 1 => 299 < 299 => false (within tolerance)
    setElementScroll(element, 199, 100, 300);

    act(() => {
      resizeObserverCallback([], {} as ResizeObserver);
    });

    expect(getState().canScrollRight).toBe(false);

    // scrollLeft(198) + clientWidth(100) = 298, scrollWidth = 300
    // 298 < 300 - 1 => 298 < 299 => true
    setElementScroll(element, 198, 100, 300);

    act(() => {
      element.dispatchEvent(new Event('scroll'));
    });

    expect(getState().canScrollRight).toBe(true);
  });

  it('should update state on scroll events', () => {
    render(React.createElement(TestComponent));
    const { element } = getState();

    // Start at left edge with overflow
    setElementScroll(element, 0, 100, 300);

    act(() => {
      resizeObserverCallback([], {} as ResizeObserver);
    });

    expect(getState().canScrollLeft).toBe(false);
    expect(getState().canScrollRight).toBe(true);

    // Scroll to the middle
    setElementScroll(element, 100, 100, 300);

    act(() => {
      element.dispatchEvent(new Event('scroll'));
    });

    expect(getState().canScrollLeft).toBe(true);
    expect(getState().canScrollRight).toBe(true);

    // Scroll to the end
    setElementScroll(element, 200, 100, 300);

    act(() => {
      element.dispatchEvent(new Event('scroll'));
    });

    expect(getState().canScrollLeft).toBe(true);
    expect(getState().canScrollRight).toBe(false);
  });

  it('should clean up event listener and observer on unmount', () => {
    const { unmount } = render(React.createElement(TestComponent));
    const { element } = getState();

    setElementScroll(element, 0, 100, 300);
    const removeEventListenerSpy = jest.spyOn(element, 'removeEventListener');

    act(() => {
      resizeObserverCallback([], {} as ResizeObserver);
    });

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'scroll',
      expect.any(Function),
    );
    expect(resizeObserverDisconnect).toHaveBeenCalled();
  });
});
