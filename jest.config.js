module.exports = {
    preset: 'react-native',
    setupFilesAfterEnv: ['@testing-library/react-native', './node_modules/react-native-gesture-handler/jestSetup.js'],
    transformIgnorePatterns: [
      'node_modules/(?!(react-native|@react-native|expo|@expo|@testing-library/react-native)/)',
    ],
  };
  