module.exports = {
  moduleNameMapper: {
    // Asset extensions first so files resolved via the @/ alias still get mocked
    '\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga|pdf)$': '<rootDir>/__mocks__/fileMock.js',
    '\.(css|less)$': '<rootDir>/__mocks__/styleMock.js',
    '^@/(.*)$': '<rootDir>/src/$1',
    'react-pdf': '<rootDir>/__mocks__/react-pdf.js',
    'tsparticles': '<rootDir>/__mocks__/tsparticles.js',
    'rehype-highlight': '<rootDir>/__mocks__/rehype-highlight.js',
    '@vercel/analytics/react': '<rootDir>/__mocks__/@vercel/analytics/react.js',
  },
  testEnvironment: 'jsdom',
  testEnvironmentOptions: {
    url: 'http://localhost/',
  },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts', '<rootDir>/jest.setup.js'],
  transform: {
    '^.+\.(js|jsx|ts|tsx)$': 'babel-jest',
  },
  // Transform the ESM-only markdown stack; leave the CJS world untouched
  transformIgnorePatterns: [
    '/node_modules/(?!(react-markdown|remark|rehype|unified|unist|mdast|micromark|hast|vfile|bail|trough|is-plain-obj|decode-named-character-reference|character-entities|property-information|space-separated-tokens|comma-separated-tokens|web-namespaces|zwitch|devlop|longest-streak|estree-util|estree-walker|periscopic|style-to-object|ccount|markdown-table|trim-lines|html-url-attributes|escape-string-regexp))',
  ],
};