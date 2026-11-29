import { TextEncoder, TextDecoder } from 'util';
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

global.scrollTo = jest.fn();

// Ensure fetch exists so tests can spyOn it
if (typeof global.fetch !== 'function') {
  global.fetch = jest.fn(() => Promise.reject(new Error('fetch not mocked in this test')));
}

// Polyfill IntersectionObserver for components using scroll-reveal
class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback;
  }
  observe(target) {
    if (this.callback && typeof this.callback === 'function') {
      this.callback([{ isIntersecting: true, target }], this);
    }
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
global.IntersectionObserver = MockIntersectionObserver;
