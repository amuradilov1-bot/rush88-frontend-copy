const nextJest = require('next/jest.js');

const createJestConfig = nextJest({
  dir: './',
});

const config = {
  displayName: '@casino/profile',
  preset: '../../../jest.preset.js',
  transform: {
    '^(?!.*\\.(js|jsx|ts|tsx|css|json)$)': '@nx/react/plugins/jest',
  },
  moduleNameMapper: {
    'next-auth/react': '<rootDir>/../../../__mocks__/next-auth-react.js',
    '^swiper/react$': '<rootDir>/../../../__mocks__/swiper-react.js',
    '^swiper$': '<rootDir>/../../../__mocks__/swiper.js',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  coverageDirectory: '../../../coverage/apps/modules/profile',
  testEnvironment: 'jsdom',
  forceExit: true,
};

module.exports = createJestConfig(config);
