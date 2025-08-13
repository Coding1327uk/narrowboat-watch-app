module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['expo'],
    plugins: [
      // keep any other plugins you already had
      'react-native-reanimated/plugin', // must be last
    ],
  };
};

