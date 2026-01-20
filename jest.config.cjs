module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  transform: {
    // Transforme les fichiers .ts et .tsx avec ts-jest
    '^.+\\.tsx?$': ['ts-jest', {
      tsconfig: 'tsconfig.app.json', // On pointe vers votre config app qui contient le JSX
    }],
  },
  moduleNameMapper: {
    // Gère les imports de CSS/Assets pour éviter les erreurs de syntaxe
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$': '<rootDir>/__mocks__/fileMock.js',
  },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
};