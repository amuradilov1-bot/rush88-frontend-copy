const { readFileSync } = require('fs');

const swcJestConfig = JSON.parse(
  readFileSync(`${__dirname}/.spec.swcrc`, 'utf-8'),
);
swcJestConfig.swcrc = false;

module.exports = {
  displayName: '@casino/eslint-rules',
  preset: '../../jest.preset.js',
  testEnvironment: 'node',
  transform: {
    '^.+\\.js$': ['@swc/jest', swcJestConfig],
  },
  moduleFileExtensions: ['js', 'json'],
  coverageDirectory: 'test-output/jest/coverage',
};
