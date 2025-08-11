// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');
const exclusionList = require('metro-config/src/defaults/exclusionList');

const config = getDefaultConfig(__dirname);

// ❌ Completely block Metro from loading 'ws' package
config.resolver.blockList = exclusionList([
  /node_modules\/ws\/.*/
]);

// If you still need to shim 'ws' for RN code that tries to import it
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  ws: require.resolve('./wsEmptyShim.js'),
};

module.exports = config;
