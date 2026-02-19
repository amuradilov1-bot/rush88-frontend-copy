const nextJest = require('next/jest.js');

const createJestConfig = nextJest({
  dir: './',
});

const config = {
  displayName: '@rush88/user',
  preset: '../../../jest.preset.js',
  transform: {
    '^(?!.*\\.(js|jsx|ts|tsx|css|json)$)': '@nx/react/plugins/jest',
  },
  moduleNameMapper: {
    'next-auth/react': '<rootDir>/../../../__mocks__/next-auth-react.js',
    '^@rush88/error-handling$':
      '<rootDir>/../../../libs/error-handling/src/index.ts',
    '^@rush88/error-handling/(.*)$':
      '<rootDir>/../../../libs/error-handling/src/$1',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  coverageDirectory: '../../../coverage/apps/modules/user',
  testEnvironment: 'jsdom',
  forceExit: true,
};

module.exports = createJestConfig(config);
