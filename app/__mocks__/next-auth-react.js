module.exports = {
  useSession: jest.fn(() => ({ data: null, status: 'unauthenticated' })),
  getSession: jest.fn(() => Promise.resolve(null)),
  signIn: jest.fn(() => Promise.resolve({ ok: true })),
  signOut: jest.fn(() => Promise.resolve()),
  SessionProvider: ({ children }) => children,
};
