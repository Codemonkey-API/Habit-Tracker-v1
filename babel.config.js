module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        'babel-preset-expo',
        {
          jsxImportSource: 'nativewind'  // Required for className processing
        }
      ],
      'nativewind/babel'  // This is what exports styled() at runtime
    ],
    plugins: []
  };
};