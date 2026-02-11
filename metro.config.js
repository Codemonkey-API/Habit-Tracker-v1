const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Enable CSS support for NativeWind global styles
config.resolver.sourceExts.push('css'); // Allow .css as source
config.resolver.assetExts = config.resolver.assetExts.filter(ext => ext !== 'css'); // Remove css from assets (treat as source)

module.exports = config;