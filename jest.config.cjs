/** Configuración de Jest para pruebas unitarias con React Testing Library y MSW */
module.exports = {
  // jest-fixed-jsdom: entorno jsdom con fetch/Response/TextEncoder nativos de Node (requerido por MSW 2)
  testEnvironment: 'jest-fixed-jsdom',
  testEnvironmentOptions: {
    customExportConditions: [''],
  },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  moduleNameMapper: {
    '\\.(css|less|scss)$': 'identity-obj-proxy',
  },
  // MSW 2 depende de paquetes publicados solo como ESM: se transforman con Babel
  transform: { '^.+\\.(js|jsx|mjs)$': 'babel-jest' },
  transformIgnorePatterns: ['/node_modules/(?!(rettime|until-async|@mswjs|@open-draft|msw|outvariant|strict-event-emitter|headers-polyfill|is-node-process|statuses|cookie|graphql|path-to-regexp|tough-cookie|type-fest)/)'],
  testMatch: ['<rootDir>/src/**/*.test.{js,jsx}'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/main.jsx',
    '!src/mocks/browser.js',
    '!src/setupTests.js',
    '!src/test-utils.jsx',
    '!src/**/*.test.{js,jsx}',
  ],
  coverageReporters: ['text', 'lcov', 'html'],
  coverageThreshold: {
    global: {
      statements: 70,
      functions: 70,
      lines: 70,
    },
  },
};
