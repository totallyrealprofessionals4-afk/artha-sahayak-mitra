module.exports = {
  preset: "jest-expo/android",
  moduleNameMapper: {
    "^@shared/(.*)$": "<rootDir>/../src/lib/$1",
    "^~/(.*)$": "<rootDir>/src/$1",
    "^zod$": "<rootDir>/node_modules/zod",
  },
  // Shared files live outside this folder but use this app's packages.
  modulePaths: ["<rootDir>/node_modules"],
  roots: ["<rootDir>/__tests__"],
  setupFiles: ["<rootDir>/jest.setup.js"],
};
